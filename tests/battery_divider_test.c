// Real-pack mode: GPIO34 sees pack * 22k / (100k + 22k) as calibrated millivolts.
// Build with -DBATTERY_SENSE_DIVIDER=1 (see .github/workflows/firmware.yml).
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "../firmware/esp-idf/main/src/controller.c"

#if !BATTERY_SENSE_DIVIDER
#error "compile with -DBATTERY_SENSE_DIVIDER=1"
#endif
static uint32_t now_ms;
static int pin_mv = 2272; // 12.6 V pack
static unsigned checks;
#define CHECK(x) do { ++checks; if (!(x)) { fprintf(stderr,"FAIL line %d: %s\n",__LINE__,#x); exit(1); } } while (0)
bool board_init(void) { return true; }
bool board_is_ready(void) { return true; }
uint32_t board_millis(void) { return now_ms; }
bool board_estop_pressed(void) { return false; }
int board_adc_raw(void) { CHECK(0 && "divider mode must read calibrated mV"); return 0; }
static unsigned adc_calls, spike_period; static int spike_mv;
int board_adc_mv(void) {
    if (spike_period && ++adc_calls % spike_period == 0) return spike_mv;
    return pin_mv;
}
void board_gpio_write(unsigned pin, int value) { (void)pin; (void)value; }
void board_kill_relay(bool run) { (void)run; }
void board_angle(unsigned pin, unsigned value) { (void)pin; (void)value; }
void board_pulse(unsigned pin, unsigned value) { (void)pin; (void)value; }
size_t board_rx_available(void) { return 0; }
int board_rx_read(void) { return -1; }
void board_tx_try(const char* data, size_t length) { (void)data; (void)length; }
static void run(unsigned ms) { for (unsigned i = 0; i < ms; i += 20) { now_ms += 20; vehicle_poll(); } }
// Like run(), but keeps the 500 ms heartbeat alive the way the phone does (PING every 100 ms).
static void run_alive(unsigned ms) {
    static unsigned tick;
    for (unsigned i = 0; i < ms; i += 20) { now_ms += 20; vehicle_poll(); if (++tick % 5 == 0) vehicle_execute("PING",0,0); }
}

int main(void) {
    CHECK(vehicle_divider_pack_mv(2272) == 12599 && vehicle_divider_pack_mv(1785) == 9899);
    CHECK(vehicle_divider_pack_mv(0) == 0 && vehicle_divider_pack_mv(BATTERY_PIN_MAX_MV) == 17191);
    now_ms = 0; vehicle_init(); CHECK(batteryMv == 12599 && adcOk);
    CHECK(vehicle_execute("ARM",0,0) && state == ARMED);
    CHECK(vehicle_execute("RUN",0,0) && state == RUNNING);
    // 11.1 V pack sagging to ~10.0 V under load keeps running; 9.2 V for >500 ms stops.
    pin_mv = 1803; run_alive(2200);   // 10.0 V
    CHECK(state == RUNNING && batteryMv >= 9990 && batteryMv <= 10010);
    pin_mv = 1660; const uint32_t t0 = now_ms;
    for (unsigned i = 0; i < 100 && state == RUNNING; ++i) run_alive(20);
    CHECK(state == STOPPED && strcmp(stopReason, "LOW_BATTERY") == 0);
    CHECK(now_ms - t0 >= LOW_BATTERY_DEBOUNCE_MS && now_ms - t0 <= 1200);   // not a TIMEOUT stop
    // Out-of-range or failed pin readings are an ADC fault, never a plausible voltage.
    pin_mv = (int)BATTERY_PIN_MAX_MV + 1; run(40); CHECK(strcmp(stopReason, "ADC_READ_FAILED") == 0 && batteryMv == 0);
    pin_mv = -1; run(40); CHECK(!adcOk && batteryMv == 0);
    pin_mv = 2272; run(400); CHECK(adcOk && batteryMv == 12599);
    // One glitched read in three (ESD-like spike above the ADC range) is rejected; the pack reads true.
    now_ms = 0; spike_period = 3; spike_mv = 3300; pin_mv = 2272; vehicle_init(); run(60);
    CHECK(adcOk && batteryMv == 12599 && state == STOPPED && strcmp(stopReason, "BOOT") == 0);
    CHECK(vehicle_execute("ARM",0,0) && state == ARMED);
    // A low glitch alone must not block ARM at rest either (median, not minimum).
    spike_mv = 100; run(60); CHECK(adcOk && batteryMv == 12599 && batteryInstMv == 12599);
    spike_period = 0;
    printf("PASS C real-pack divider mode: scaling, sag tolerance, debounce, invalid ADC (%u checks)\n", checks);
    return 0;
}
