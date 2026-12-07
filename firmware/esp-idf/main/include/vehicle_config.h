#pragma once
#include <stddef.h>
#include <stdint.h>
#include <stdbool.h>

// Fixed GPIO map. D0/D1 refer to Logic Analyzer channels, not ESP32 flash pins.
#define PIN_STEER 18
#define PIN_GAS 19
#define PIN_ESC 23
#define PIN_RCEXL_KILL 26 // RCEXL Opto Kill signal (S+G): 2nd, independent ignition cut.
#define PIN_ESTOP 27
#define PIN_KILL_RELAY 21 // SRD-05VDC relay module IN, jumper H (active-high), 10k IN->GND.
#define PIN_BATTERY 34
#define LED_ARMED 25
#define LED_FAILSAFE 32
#define LED_RUNNING 33

// Compile-time pin audit (ESP32-WROOM-32). A map change that lands on a
// strapping, flash, UART0 or input-only pin now fails the build.
#define PIN_IS_STRAPPING(p) ((p) == 0 || (p) == 2 || (p) == 5 || (p) == 12 || (p) == 15)
#define PIN_IS_FLASH(p) ((p) >= 6 && (p) <= 11)
#define PIN_IS_UART0(p) ((p) == 1 || (p) == 3)
#define PIN_IS_INPUT_ONLY(p) ((p) >= 34 && (p) <= 39) // no output driver, no internal pull
// Usable as output, or as input with an internal pull-up (E-Stop).
#define PIN_IO_OK(p) (!PIN_IS_STRAPPING(p) && !PIN_IS_FLASH(p) && !PIN_IS_UART0(p) && !PIN_IS_INPUT_ONLY(p) && (p) <= 33)
_Static_assert(PIN_IO_OK(PIN_STEER), "PIN_STEER: strapping/flash/UART0/input-only pin");
_Static_assert(PIN_IO_OK(PIN_GAS), "PIN_GAS: strapping/flash/UART0/input-only pin");
_Static_assert(PIN_IO_OK(PIN_ESC), "PIN_ESC: strapping/flash/UART0/input-only pin");
_Static_assert(PIN_IO_OK(PIN_RCEXL_KILL), "PIN_RCEXL_KILL: strapping/flash/UART0/input-only pin");
_Static_assert(PIN_IO_OK(PIN_KILL_RELAY), "PIN_KILL_RELAY: strapping/flash/UART0/input-only pin");
_Static_assert(PIN_IO_OK(PIN_ESTOP), "PIN_ESTOP needs an internal pull-up: not input-only/strapping");
_Static_assert(PIN_IO_OK(LED_ARMED) && PIN_IO_OK(LED_FAILSAFE) && PIN_IO_OK(LED_RUNNING), "LED pin is strapping/flash/UART0/input-only");
_Static_assert(PIN_BATTERY == 34, "board.c reads ADC1 channel 6, which is GPIO34");
#define LOW 0
#define HIGH 1
// Kill relay is energize-to-RUN: coil driven only while RUNNING, so a reset, crash,
// brownout or unpowered ESP32 (high-Z pin + pulldown) drops it. Set 0 for an
// active-low driver stage; the safe (de-energized) level then becomes HIGH.
#ifndef KILL_RELAY_ACTIVE_HIGH
#define KILL_RELAY_ACTIVE_HIGH 1
#endif
#define KILL_RELAY_RUN_LEVEL (KILL_RELAY_ACTIVE_HIGH ? HIGH : LOW)
#define KILL_RELAY_SAFE_LEVEL (KILL_RELAY_ACTIVE_HIGH ? LOW : HIGH)
#define TIMEOUT_MS 500U // Bench setting requested by user; Wokwi remains 5000 ms.
#define BATTERY_SAMPLE_MS 20U
// Battery sensing. 0 (default) = bench potentiometer on GPIO34 (raw 0..4095 maps to
// 0..12.6 V); NEVER connect a real pack. 1 = real 3S pack through the resistor divider
// below into GPIO34, read as calibrated millivolts (adc_cali).
#ifndef BATTERY_SENSE_DIVIDER
#define BATTERY_SENSE_DIVIDER 0
#endif
#define BATTERY_DIVIDER_TOP_OHM 100000U    // pack+ to GPIO34
#define BATTERY_DIVIDER_BOTTOM_OHM 22000U  // GPIO34 to GND (12.6 V -> 2.27 V)
#define BATTERY_PIN_MAX_MV 3100U           // ADC 12 dB range; above it the reading is invalid
#define BATTERY_FILTER_SAMPLES 16U         // moving average: 16 x 20 ms = 320 ms
#define LOW_BATTERY_MV 10200U              // ARM/RUN gate at rest (3.4 V/cell)
#define LOW_BATTERY_RUN_MV 9600U           // while RUNNING under load (3.2 V/cell)
#define LOW_BATTERY_DEBOUNCE_MS 500U       // RUNNING must stay below the run limit this long
// Bidirectional car ESC (forward/brake/reverse): 1500 us is neutral, lower pulses
// mean brake/reverse. Stop = neutral and commands only go forward, so no command,
// STOP or fault can request brake/reverse. 1700 us is a bench-test cap (about 40 %
// forward), not a calibrated limit; calibrate the ESC neutral/endpoints first.
#define ESC_STOP_US 1500
#define ESC_MAX_TEST_US 1700
// Ignition chain: ignition battery+ -> RCEXL Opto Kill -> relay COM -> NO -> CDI+.
// Either layer releasing cuts CDI power. Pulse widths are placeholders: the real
// ON/OFF thresholds of the Opto Kill must come from its manual and be measured.
#define RCEXL_KILL_STOP_US 1000
#define RCEXL_KILL_RUN_US 1500
#define STEER_CENTER_DEG 90
#define GAS_CLOSED_DEG 0
#define GAS_MAX_TEST_DEG 135
#define SERIAL_LINE_SIZE 48U
#define SERIAL_BYTES_PER_LOOP 32U
#define PWM_PERIOD_US 20000U
#define PWM_FREQUENCY_HZ 50U
#define PWM_RESOLUTION_BITS 16U
// Slew-rate limits (microseconds of pulse width per millisecond). A command only
// moves the goal; vehicle_poll() walks the output toward it. STOP and every
// fault jump straight to the safe pulse, and ESC deceleration is not limited.
#define STEER_SLEW_US_PER_MS 4U   // 1000 us end to end in 250 ms
#define GAS_SLEW_US_PER_MS 4U
#define ESC_SLEW_UP_US_PER_MS 1U  // 1500 -> 1700 us in 200 ms
#define SLEW_MAX_DT_MS 50U        // Cap one step after a stalled loop.
// Field tuning ("SET ..." while STOPPED, RAM only: every reboot restores the
// conservative defaults above). Ceilings bound what a typo or a phone can set.
#define ESC_MAX_LIMIT_US 2000      // Full forward of a bidirectional ESC.
#define ESC_MAX_MIN_US (ESC_STOP_US + 50)
#define ESC_SLEW_SET_MAX 20U       // us per ms
#define SERVO_SLEW_SET_MAX 40U     // us per ms (steer / gas)
_Static_assert(ESC_STOP_US >= 1500 && ESC_MAX_TEST_US > ESC_STOP_US && ESC_MAX_TEST_US <= 2000,
               "ESC must stop at neutral and only command forward");
_Static_assert(ESC_MAX_LIMIT_US <= 2000 && ESC_MAX_TEST_US >= ESC_MAX_MIN_US && ESC_MAX_TEST_US <= ESC_MAX_LIMIT_US,
               "ESC field-tuning bounds");
_Static_assert(ESC_SLEW_UP_US_PER_MS >= 1U && ESC_SLEW_UP_US_PER_MS <= ESC_SLEW_SET_MAX &&
               STEER_SLEW_US_PER_MS <= SERVO_SLEW_SET_MAX && GAS_SLEW_US_PER_MS <= SERVO_SLEW_SET_MAX,
               "default slew rates must be settable values");
