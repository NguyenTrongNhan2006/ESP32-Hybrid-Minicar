#pragma once
// Pure, side-effect-free helpers (no hardware access). Constants live in vehicle_config.h.
#include "vehicle_config.h"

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
// Median of three samples: rejects one outlier.
static inline uint32_t vehicle_median3(uint32_t a, uint32_t b, uint32_t c) {
    const uint32_t lo = a < b ? a : b, hi = a < b ? b : a;
    return c <= lo ? lo : (c >= hi ? hi : c);
}
