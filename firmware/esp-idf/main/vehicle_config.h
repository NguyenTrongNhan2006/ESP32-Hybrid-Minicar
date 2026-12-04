#pragma once
#include <stddef.h>
#include <stdint.h>
#include <stdbool.h>

// Fixed GPIO map. D0/D1 refer to Logic Analyzer channels, not ESP32 flash pins.
#define PIN_STEER 18
#define PIN_GAS 19
#define PIN_ESC 23
#define PIN_RCEXL_TEST 26
#define PIN_ESTOP 27
#define PIN_KILL_RELAY 21 // Independent kill relay: NPN driver, 10k pulldown on the base.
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
_Static_assert(PIN_IO_OK(PIN_RCEXL_TEST), "PIN_RCEXL_TEST: strapping/flash/UART0/input-only pin");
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
#define ESC_STOP_US 1000
#define ESC_MAX_TEST_US 1600
// Test markers only: not verified real RCEXL ON/OFF pulse widths.
#define RCEXL_STOP_TEST_US 1000
#define RCEXL_RUN_TEST_US 1500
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
#define ESC_SLEW_UP_US_PER_MS 3U  // 1000 -> 1600 us in 200 ms
#define SLEW_MAX_DT_MS 50U        // Cap one step after a stalled loop.

// Pack millivolts from the calibrated voltage on the divider tap (rounded).
static inline uint32_t vehicle_divider_pack_mv(uint32_t pin_mv) {
    return (pin_mv * (BATTERY_DIVIDER_TOP_OHM + BATTERY_DIVIDER_BOTTOM_OHM) +
            BATTERY_DIVIDER_BOTTOM_OHM / 2U) / BATTERY_DIVIDER_BOTTOM_OHM;
}
static inline uint32_t vehicle_pulse_duty(unsigned pulse_us) {
    return (pulse_us * (1U << PWM_RESOLUTION_BITS) + PWM_PERIOD_US / 2U) / PWM_PERIOD_US;
}
// Moves cur toward goal by at most max_up (rising) or max_down (falling).
static inline int vehicle_slew_step(int cur, int goal, int max_up, int max_down) {
    if (goal > cur) return goal - cur > max_up ? cur + max_up : goal;
    if (goal < cur) return cur - goal > max_down ? cur - max_down : goal;
    return cur;
}
static inline unsigned vehicle_angle_us(unsigned degrees) {
    return 500U + degrees * 2000U / 180U;
}
