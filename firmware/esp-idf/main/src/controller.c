#include "controller.h"
#include "board.h"
#include <ctype.h>
#include <stdarg.h>
#include <stdio.h>
#include <string.h>
static VehicleState state = STOPPED;
static const char* stopReason = "BOOT";
static uint32_t lastValidCommandMs = 0;
static uint32_t lastBatterySampleMs = 0;
static uint32_t batteryMv = 0;   // Moving average of periodic samples.
static bool outputsReady = false;
static bool adcOk = false;
static char serialLine[SERIAL_LINE_SIZE];
// Diagnostics for REJECTed serial lines: why, and the first bytes seen (hex).
static const char* rejectWhy = "unknown";
static uint8_t seenBytes[8];
static uint8_t seenCount;
static uint16_t seenTotal;
static size_t serialLength = 0;
static bool discardLine = false;
static bool discardPendingRx = false;
static uint32_t owner, currentSource, currentSequence, lastSequence, stopCount;
static bool commandAccepted;
static int steerTarget = 90, gasTarget, escTarget;
// Pulse widths in microseconds: applied (on the pin) vs goal (last command).
static int steerUs, gasUs, escUs, steerGoalUs, gasGoalUs, escGoalUs;
static uint32_t lastSlewMs;
// Field-tuned limits: changed only by SET while STOPPED, reset by vehicle_init().
static int escMaxUs = ESC_MAX_TEST_US;
static unsigned escSlew = ESC_SLEW_UP_US_PER_MS, steerSlew = STEER_SLEW_US_PER_MS, gasSlew = GAS_SLEW_US_PER_MS;
// Battery filter: ring of periodic samples plus the latest instantaneous reading.
static uint32_t batteryRing[BATTERY_FILTER_SAMPLES], batterySum, batteryInstMv, lowSinceMs;
static unsigned batteryCount, batteryHead;
static bool lowTiming, lowRunTripped;
static char lastReply[128];

// Never wait for TX space: a flooded monitor must not block failsafe.
// Diagnostic replies may be dropped under load; control state remains valid.
static void reply(const char* format, ...) {
  char message[128];
  va_list args;
  va_start(args, format);
  const int length = vsnprintf(message, sizeof(message), format, args);
  va_end(args);
  if (length > 0 && length < (int)sizeof(message)) {
    memcpy(lastReply, message, (size_t)length + 1);
    board_tx_try(message, (size_t)length);
  }
}

static const char* stateName(void) {
  if (state == ARMED) return "ARMED";
  if (state == RUNNING) return "RUNNING";
  return "STOPPED";
}

static void resetBatteryFilter(void) {
  batterySum = batteryInstMv = batteryMv = 0;
  batteryCount = batteryHead = 0;
  lowTiming = lowRunTripped = false;
}

// One raw reading of the pack voltage. False means that reading is unusable.
static bool readBatteryOnce(uint32_t* mv) {
#if BATTERY_SENSE_DIVIDER
  const int pinMv = board_adc_mv();  // Calibrated millivolts on the divider tap.
  if (pinMv < 0 || (uint32_t)pinMv > BATTERY_PIN_MAX_MV) return false;
  *mv = vehicle_divider_pack_mv((uint32_t)pinMv);
#else
  // WOKWI POT ONLY: raw 0..4095 => simulated pack 0..12.6 V.
  // VCC = 3V3, GND = GND. Never connect a real 3S pack to GPIO34 in this mode.
  const int raw = board_adc_raw();
  if (raw < 0 || raw > 4095) return false;
  *mv = (uint32_t)raw * 12600U / 4095U;
#endif
  return true;
}

// Three back-to-back readings, median taken: one glitch (EMI burst shorter than
// about three ADC conversions) is rejected. All three valid -> median; exactly two
// valid -> the lower (conservative); fewer -> the ADC is treated as failed. A burst
// that corrupts all three reads is NOT filtered here; the moving average and the
// RUN debounce limit its effect.
static bool readBatteryInstant(uint32_t* mv) {
  uint32_t v[3];
  unsigned valid = 0;
  for (unsigned i = 0; i < 3; ++i) {
    uint32_t sample = 0;
    if (readBatteryOnce(&sample)) v[valid++] = sample;
  }
  if (valid == 3) { *mv = vehicle_median3(v[0], v[1], v[2]); return true; }
  if (valid == 2) { *mv = v[0] < v[1] ? v[0] : v[1]; return true; }
  return false;
}

// Periodic samples (>= BATTERY_SAMPLE_MS apart) feed the moving average. A forced
// read only refreshes the instantaneous value, so command floods cannot dominate it.
static void sampleBattery(bool force) {
  const uint32_t now = board_millis();
  const bool periodic = batteryCount == 0 ||
      (uint32_t)(now - lastBatterySampleMs) >= BATTERY_SAMPLE_MS;
  if (!force && !periodic) return;
  uint32_t mv = 0;
  adcOk = readBatteryInstant(&mv);
  if (!adcOk) { resetBatteryFilter(); return; }  // Re-prime after the ADC recovers.
  batteryInstMv = mv;
  if (!periodic) return;
  lastBatterySampleMs = now;
  if (batteryCount == BATTERY_FILTER_SAMPLES) batterySum -= batteryRing[batteryHead];
  else ++batteryCount;
  batteryRing[batteryHead] = mv;
  batterySum += mv;
  batteryHead = (batteryHead + 1U) % BATTERY_FILTER_SAMPLES;
  batteryMv = batterySum / batteryCount;
  // While RUNNING, a sag below the (lower) under-load limit must persist before STOP.
  if (state == RUNNING && batteryMv < LOW_BATTERY_RUN_MV) {
    if (!lowTiming) { lowTiming = true; lowSinceMs = now; }
    else if ((uint32_t)(now - lowSinceMs) >= LOW_BATTERY_DEBOUNCE_MS) lowRunTripped = true;
  } else {
    lowTiming = lowRunTripped = false;
  }
}

static void updateLeds(void) {
  board_gpio_write(LED_ARMED, state == ARMED ? HIGH : LOW);
  board_gpio_write(LED_RUNNING, state == RUNNING ? HIGH : LOW);
  board_gpio_write(LED_FAILSAFE, state == STOPPED ? HIGH : LOW);
}

// Safe outputs are applied immediately: slew limiting never delays a STOP.
static void safeOutputs(void) {
  board_kill_relay(false);              // Cut the independent kill path before anything else.
  steerTarget = 90; gasTarget = escTarget = 0;
  gasGoalUs = gasUs = (int)vehicle_angle_us(GAS_CLOSED_DEG);
  escGoalUs = escUs = ESC_STOP_US;
  steerGoalUs = steerUs = (int)vehicle_angle_us(STEER_CENTER_DEG);
  board_pulse(PIN_GAS, (unsigned)gasUs);
  board_pulse(PIN_ESC, (unsigned)escUs);
  board_pulse(PIN_RCEXL_KILL, RCEXL_KILL_STOP_US);
  board_pulse(PIN_STEER, (unsigned)steerUs);
  updateLeds();
}

// Walks each applied pulse toward its goal; called once per control loop.
static void slewTick(void) {
  const uint32_t now = board_millis();
  uint32_t dt = (uint32_t)(now - lastSlewMs);
  if (dt == 0) return;
  lastSlewMs = now;
  if (state != RUNNING) return;
  if (dt > SLEW_MAX_DT_MS) dt = SLEW_MAX_DT_MS;
  const int steerStep = (int)(steerSlew * dt);
  const int gasStep = (int)(gasSlew * dt);
  const int escUpStep = (int)(escSlew * dt);
  int next = vehicle_slew_step(steerUs, steerGoalUs, steerStep, steerStep);
  if (next != steerUs) { steerUs = next; board_pulse(PIN_STEER, (unsigned)next); }
  next = vehicle_slew_step(gasUs, gasGoalUs, gasStep, gasStep);
  if (next != gasUs) { gasUs = next; board_pulse(PIN_GAS, (unsigned)next); }
  next = vehicle_slew_step(escUs, escGoalUs, escUpStep, ESC_MAX_LIMIT_US);
  if (next != escUs) { escUs = next; board_pulse(PIN_ESC, (unsigned)next); }
}

static void forceStop(const char* reason) {
  ++stopCount;
  owner = lastSequence = 0;
  state = STOPPED;
  stopReason = reason;
  safeOutputs();                        // Apply outputs before diagnostics.
  if (!discardLine && serialLength != 0) rejectWhy = "interlock_mid_line";
  discardLine = discardLine || serialLength != 0;
  serialLength = 0;
  discardPendingRx = board_rx_available() > 0; // Drop commands queued before stop.
  reply("STOPPED: %s\n", reason);
}

// Level-sensitive: holding E-Stop prevents both ARM and RUN.
static const char* activeInterlock(void) {
  if (board_estop_pressed()) return "E_STOP";
  if (!outputsReady) return "HARDWARE_FAULT";
  if (!adcOk) return "ADC_READ_FAILED";
  if (state == RUNNING) {
    if (lowRunTripped) return "LOW_BATTERY";
  } else if ((batteryMv < batteryInstMv ? batteryMv : batteryInstMv) < LOW_BATTERY_MV) {
    return "LOW_BATTERY";  // ARM/RUN gate at rest uses the lower of average and latest.
  }
  return NULL;
}

static const char* enforceSafety(void) {
  outputsReady = board_is_ready();
  sampleBattery(false);
  const char* fault = activeInterlock();
  if (fault != NULL) {
    if (state != STOPPED || strcmp(stopReason, fault) != 0) forceStop(fault);
    return fault;
  }
  // Unsigned subtraction also handles board_millis() wraparound.
  if (state == RUNNING &&
      (uint32_t)(board_millis() - lastValidCommandMs) >= TIMEOUT_MS) {
    forceStop("TIMEOUT");
    return "TIMEOUT";
  }
  return NULL;
}

static void acceptedCommand(void) {
  commandAccepted = true;
  if (currentSource && owner == currentSource) lastSequence = currentSequence;
  if (state == RUNNING) lastValidCommandMs = board_millis();
}

static bool parseNumberN(const char* text, int minimum, int maximum, unsigned maxDigits, int* value) {
  if (text == NULL || *text == '\0') return false;
  int result = 0;
  unsigned digits = 0;
  for (const char* p = text; *p; ++p) {
    if (*p < '0' || *p > '9' || ++digits > maxDigits) return false;
    result = result * 10 + (*p - '0');
    if (result > maximum) return false;
  }
  if (result < minimum) return false;
  *value = result;
  return true;
}
static bool parseNumber(const char* text, int minimum, int maximum, int* value) {
  return parseNumberN(text, minimum, maximum, 3, value);
}

static void replyConfig(void) {
  reply("CFG ESCMAX=%d (%d%% fwd) ESCSLEW=%u STEERSLEW=%u GASSLEW=%u\n", escMaxUs,
        (escMaxUs - ESC_STOP_US) * 100 / (ESC_MAX_LIMIT_US - ESC_STOP_US), escSlew, steerSlew, gasSlew);
}

static void defaultConfig(void) {
  escMaxUs = ESC_MAX_TEST_US;
  escSlew = ESC_SLEW_UP_US_PER_MS; steerSlew = STEER_SLEW_US_PER_MS; gasSlew = GAS_SLEW_US_PER_MS;
}

// SET <key> <value> | SET DEFAULT. Only while STOPPED, so a limit never changes
// under a moving vehicle; values are bounded by vehicle_config.h ceilings.
static void processSet(char* argument) {
  char* value = argument ? strpbrk(argument, " \t") : NULL;
  if (value) {
    *value++ = '\0';
    while (*value == ' ' || *value == '\t') ++value;
  }
  if (state != STOPPED) {
    reply("REJECT: SET requires STOPPED\n");
    return;
  }
  int n = 0;
  bool ok = false;
  if (argument && strcmp(argument, "DEFAULT") == 0 && (value == NULL || *value == '\0')) {
    defaultConfig(); ok = true;
  } else if (argument && strcmp(argument, "ESCMAX") == 0) {
    ok = parseNumberN(value, ESC_MAX_MIN_US, ESC_MAX_LIMIT_US, 4, &n);
    if (ok) escMaxUs = n;
  } else if (argument && strcmp(argument, "ESCSLEW") == 0) {
    ok = parseNumber(value, 1, (int)ESC_SLEW_SET_MAX, &n);
    if (ok) escSlew = (unsigned)n;
  } else if (argument && strcmp(argument, "STEERSLEW") == 0) {
    ok = parseNumber(value, 1, (int)SERVO_SLEW_SET_MAX, &n);
    if (ok) steerSlew = (unsigned)n;
  } else if (argument && strcmp(argument, "GASSLEW") == 0) {
    ok = parseNumber(value, 1, (int)SERVO_SLEW_SET_MAX, &n);
    if (ok) gasSlew = (unsigned)n;
  }
  if (!ok) {
    reply("REJECT: SET ESCMAX %d..%d|ESCSLEW 1..%u|STEERSLEW 1..%u|GASSLEW 1..%u|DEFAULT\n",
          ESC_MAX_MIN_US, ESC_MAX_LIMIT_US, ESC_SLEW_SET_MAX, SERVO_SLEW_SET_MAX, SERVO_SLEW_SET_MAX);
    return;
  }
  acceptedCommand();
  replyConfig();
}

static void processCommand(char* line) {
  commandAccepted = false;
  while (*line == ' ' || *line == '\t') ++line;
  size_t length = strlen(line);
  while (length && (line[length - 1] == ' ' || line[length - 1] == '\t')) {
    line[--length] = '\0';
  }
  if (!length) return;                    // Empty lines are not heartbeat.
  for (char* p = line; *p; ++p) *p = (char)toupper((unsigned char)*p);
  char* argument = strpbrk(line, " \t");
  if (argument) {
    *argument++ = '\0';
    while (*argument == ' ' || *argument == '\t') ++argument;
  }

  // Check again at a complete frame; an overdue PING cannot rescue a timeout.
  const VehicleState stateBeforeCheck = state;
  sampleBattery(true);
  const char* frameFault = enforceSafety();
  if (stateBeforeCheck != STOPPED && state == STOPPED) return;
  if (strcmp(line, "STOP") == 0 && argument == NULL) {
    forceStop("COMMAND");
    commandAccepted = true;
    return;
  }
  if (state != STOPPED && owner != currentSource) {
    reply("REJECT: another source owns ARM; STOP first\n");
    return;
  }
  if (currentSource && (currentSequence == 0 ||
      (state != STOPPED && currentSequence <= lastSequence))) {
    reply("REJECT: stale phone sequence\n");
    return;
  }
  if (strcmp(line, "BAT") == 0 && argument == NULL) {
    acceptedCommand();
    reply("BAT=%.3f V%s | %s | LAST_STOP=%s\n", batteryMv / 1000.0,
          BATTERY_SENSE_DIVIDER ? "" : " SIM", stateName(), stopReason);
    return;
  }
  if (strcmp(line, "PING") == 0 && argument == NULL) {
    acceptedCommand();
    reply("PING OK | %s\n", stateName());
    return;
  }
  if ((strcmp(line, "ARM") == 0 || strcmp(line, "RUN") == 0) && argument == NULL) {
    // Retain an E-Stop edge consumed during this frame's safety check.
    const char* fault = frameFault ? frameFault : activeInterlock();
    if (fault) {
      reply("REJECT: %s\n", fault);
      return;
    }
    if (strcmp(line, "ARM") == 0) {
      if (state != STOPPED) {
        reply("REJECT: ARM requires STOPPED\n");
        return;
      }
      state = ARMED;
      owner = currentSource;
      lastSequence = 0;
      safeOutputs();
      acceptedCommand();
      reply("ARMED: outputs at safe idle\n");
    } else {
      if (state != ARMED) {
        reply("REJECT: RUN requires ARM\n");
        return;
      }
      state = RUNNING;
      safeOutputs();
      board_kill_relay(true);
      board_pulse(PIN_RCEXL_KILL, RCEXL_KILL_RUN_US);
      acceptedCommand();
      reply("RUNNING: send PING or valid command before %u ms\n", TIMEOUT_MS);
    }
    return;
  }

  if (strcmp(line, "HELP") == 0 && argument == NULL) {
    acceptedCommand();
    reply("HELP: ARM RUN STOP PING BAT CFG SET | STEER 45..135 GAS 0..100 ESC 0..100 (RUNNING)\n");
    return;
  }
  if (strcmp(line, "CFG") == 0 && argument == NULL) {
    acceptedCommand();
    replyConfig();
    return;
  }
  if (strcmp(line, "SET") == 0) {
    processSet(argument);
    return;
  }

  const bool steer = strcmp(line, "STEER") == 0;
  const bool gas = strcmp(line, "GAS") == 0;
  const bool esc = strcmp(line, "ESC") == 0;
  if (steer || gas || esc) {
    int value = 0;
    if (!parseNumber(argument, steer ? 45 : 0, steer ? 135 : 100, &value)) {
      reply("REJECT: %s requires integer %s\n", line, steer ? "45..135" : "0..100");
      return;
    }
    if (state != RUNNING) {
      reply("REJECT: controls require ARM then RUN\n");
      return;
    }
    // Commands set goals; slewTick() moves the pins at the configured rate.
    if (steer) { steerTarget = value; steerGoalUs = (int)vehicle_angle_us((unsigned)value); }
    if (gas) { gasTarget = value; gasGoalUs = (int)vehicle_angle_us((unsigned)(value * GAS_MAX_TEST_DEG / 100)); }
    if (esc) { escTarget = value; escGoalUs = ESC_STOP_US + value * (escMaxUs - ESC_STOP_US) / 100; }
    acceptedCommand();
    reply("OK %s %d\n", line, value);
    return;
  }
  reply("REJECT: invalid command or extra argument\n");
}

static void serviceSerial(void) {
  for (uint8_t count = 0; count < SERIAL_BYTES_PER_LOOP && board_rx_available(); ++count) {
    enforceSafety();
    const char c = (char)board_rx_read();
    const bool endOfLine = c == '\r' || c == '\n';
    if (!endOfLine) {
      if (seenCount < sizeof(seenBytes)) seenBytes[seenCount++] = (uint8_t)c;
      if (seenTotal < 0xFFFF) ++seenTotal;
    }
    if (discardPendingRx) {
      if (!endOfLine) rejectWhy = "dropped_after_stop";
      discardLine = !endOfLine;
      if (!board_rx_available()) discardPendingRx = false;
      continue;
    }
    if (endOfLine) {
      if (discardLine) {
        discardLine = false;
        serialLength = 0;
        char hex[2 * sizeof(seenBytes) + 1];
        for (uint8_t i = 0; i < seenCount; ++i) snprintf(hex + 2 * i, 3, "%02X", (unsigned)seenBytes[i]);
        hex[2 * seenCount] = '\0';
        reply("REJECT: bad line why=%s len=%u hex=%s\n",
              rejectWhy, (unsigned)seenTotal, hex);
        seenCount = 0; seenTotal = 0; rejectWhy = "unknown";
      } else if (serialLength) {
        seenCount = 0; seenTotal = 0; rejectWhy = "unknown";
        serialLine[serialLength] = '\0';
        serialLength = 0;
        currentSource = currentSequence = 0;
        processCommand(serialLine);
      }
      continue;
    }
    if (discardLine) continue;
    if (((uint8_t)c < 32 && c != '\t') || (uint8_t)c > 126 ||
        serialLength >= sizeof(serialLine) - 1) {
      rejectWhy = serialLength >= sizeof(serialLine) - 1 ? "oversized" : "invalid_byte";
      discardLine = true;               // Never execute a valid-looking suffix.
      serialLength = 0;
      continue;
    }
    serialLine[serialLength++] = c;
  }
}


void vehicle_init(void) {
  state = STOPPED;
  stopReason = "BOOT";
  lastValidCommandMs = lastBatterySampleMs = 0;
  resetBatteryFilter();
  serialLength = 0;
  discardLine = discardPendingRx = false;
  owner = currentSource = currentSequence = lastSequence = stopCount = 0;
  commandAccepted = false;
  outputsReady = board_is_ready();
  adcOk = false;
  lastSlewMs = board_millis();
  defaultConfig();
  safeOutputs();
  sampleBattery(true);
  reply("READY: ESP-IDF C | STOPPED | ESC %d us | KILL relay+RCEXL | HELP\n", ESC_STOP_US);
  enforceSafety();
}

void vehicle_poll(void) {
  enforceSafety();
  serviceSerial();
  enforceSafety();
  slewTick();
}

bool vehicle_execute(const char* line, uint32_t source, uint32_t sequence) {
  char copy[SERIAL_LINE_SIZE];
  size_t length = strlen(line);
  if (!length || length >= sizeof(copy)) return false;
  for (size_t i = 0; i < length; ++i) {
    if (((uint8_t)line[i] < 32 && line[i] != '\t') || (uint8_t)line[i] > 126) return false;
  }
  memcpy(copy, line, length + 1);
  currentSource = source;
  currentSequence = sequence;
  processCommand(copy);
  enforceSafety();
  return commandAccepted;
}

void vehicle_stop(const char* reason) { forceStop(reason); }

vehicle_status_t vehicle_status(void) {
  vehicle_status_t status = {
    .state = state, .battery_mv = batteryMv, .owner = owner, .stop_count = stopCount,
    .steer_deg = steerTarget, .gas_percent = gasTarget, .esc_percent = escTarget,
    .last_stop = stopReason, .esc_max_us = escMaxUs,
    .esc_slew = escSlew, .steer_slew = steerSlew, .gas_slew = gasSlew
  };
  memcpy(status.reply, lastReply, sizeof(status.reply));
  return status;
}
