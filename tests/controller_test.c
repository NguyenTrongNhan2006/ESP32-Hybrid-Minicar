#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "../firmware/esp-idf/main/src/controller.c"

static uint32_t now_ms;
static bool estop, estop_edge, hardware_ok = true, tx_blocked;
static int adc_raw = 4095, angles[40], pulses[40], levels[40];
static unsigned char rx[20000];
static size_t rx_head, rx_tail;
static unsigned checks;
#define CHECK(x) do { ++checks; if (!(x)) { fprintf(stderr,"FAIL line %d: %s\n",__LINE__,#x); exit(1); } } while (0)
bool board_init(void) { return true; }
bool board_is_ready(void) { return hardware_ok; }
uint32_t board_millis(void) { return now_ms; }
bool board_estop_pressed(void) { bool edge = estop_edge; estop_edge = false; return estop || edge; }
static unsigned adc_calls, adc_spike_period; static int adc_spike_value;
int board_adc_raw(void) {
    if (adc_spike_period && ++adc_calls % adc_spike_period == 0) return adc_spike_value;
    return adc_raw;
}
void board_gpio_write(unsigned pin, int value) { levels[pin] = value; }
static int relay_run, relay_writes;
void board_kill_relay(bool run) { relay_run = run; ++relay_writes; }
void board_angle(unsigned pin, unsigned value) { angles[pin] = (int)value; }
void board_pulse(unsigned pin, unsigned value) { pulses[pin] = (int)value; }
size_t board_rx_available(void) { return rx_tail - rx_head; }
int board_rx_read(void) { return rx_head < rx_tail ? rx[rx_head++] : -1; }
void board_tx_try(const char* data, size_t length) { (void)data; (void)length; if (tx_blocked) return; }
static void reset(void) {
    adc_spike_period = 0; adc_calls = 0;
    now_ms = 0; estop = estop_edge = false; hardware_ok = true; tx_blocked = false; adc_raw = 4095;
    rx_head = rx_tail = 0; memset(angles,0,sizeof(angles)); memset(pulses,0,sizeof(pulses));
    vehicle_init();
}
static void poll(void) { vehicle_poll(); ++now_ms; }
static void send(const char* text) {
    size_t length = strlen(text);
    CHECK(rx_tail + length <= sizeof(rx));
    memcpy(rx+rx_tail,text,length); rx_tail += length;
    while (board_rx_available()) poll();
    rx_head = rx_tail = 0;
}
// Runs the slew limiter forward on a private clock until every output reaches its goal.
static void settle(void) {
    const uint32_t saved = now_ms;
    for (unsigned i = 0; i < 400; ++i) { ++now_ms; slewTick(); }
    now_ms = saved; lastSlewMs = saved;
}
#define ESC_MID ((ESC_STOP_US + ESC_MAX_TEST_US) / 2)
static void safe(void) {
    CHECK(state == STOPPED); CHECK(pulses[18] == 1500 && pulses[19] == 500);
    CHECK(pulses[23] == ESC_STOP_US && pulses[26] == 1000);
    CHECK(levels[32] == 1 && levels[25] == 0 && levels[33] == 0);
    CHECK(!relay_run);                            // kill relay de-energized in every non-RUNNING state
}
static void run_serial(void) { send("ARM\n"); CHECK(state == ARMED); send("RUN\n"); CHECK(state == RUNNING); }
int main(void) {
    reset(); safe(); send("RUN\nGAS 100\nESC 100\nSTEER 45\n"); safe();
    send("ARM\n"); CHECK(state == ARMED && !relay_run);   // ARMED must not energize the relay
    send("RUN\n"); CHECK(state == RUNNING && relay_run);
    CHECK(pulses[26] == 1500 && levels[33] == 1);
    send("STEER 45\nGAS 100\nESC 100\n"); settle();
    CHECK(pulses[18] == 1000 && pulses[19] == 2000 && pulses[23] == ESC_MAX_TEST_US);
    send("STEER 135\nGAS 50\nESC 50\n"); settle();
    CHECK(pulses[18] == 2000 && pulses[19] == 1244 && pulses[23] == ESC_MID);
    const uint32_t good_time = lastValidCommandMs;
    const char* invalid[] = {"GAS abc\n","GAS 50xyz\n","ESC -1\n","ESC 101\n","GAS 1.5\n",
      "STEER 44\n","STEER 136\n","ESC 1 2\n","ESC 999999999\n","GAS\n","PING junk\n",
      "BAT junk\n","STOP junk\n","ARM\n","RUN\n","\n","   \n"};
    for (size_t i=0;i<sizeof(invalid)/sizeof(invalid[0]);++i) {
        send(invalid[i]); CHECK(lastValidCommandMs == good_time);
        CHECK(pulses[18] == 2000 && pulses[19] == 1244 && pulses[23] == ESC_MID);
    }
    now_ms=good_time+TIMEOUT_MS; poll(); safe(); send("RUN\n"); safe();
    puts("PASS C FSM, ranges, strict parser and timeout");

    const char* keepalives[]={"PING\n","BAT\n","STEER 90\n","GAS 0\n","ESC 0\n"};
    for(size_t i=0;i<5;++i) {
        reset(); run_serial(); now_ms=lastValidCommandMs+TIMEOUT_MS-1; send(keepalives[i]);
        uint32_t accepted=lastValidCommandMs; now_ms=accepted+TIMEOUT_MS-1; poll(); CHECK(state==RUNNING);
        now_ms=accepted+TIMEOUT_MS; poll(); safe();
    }
    reset(); run_serial(); now_ms=lastValidCommandMs+TIMEOUT_MS; send("PING\nARM\nRUN\n"); safe();
    reset(); run_serial(); estop=true; poll(); safe(); send("ARM\nRUN\n"); safe();
    estop=false; send("RUN\n"); safe(); run_serial();
    reset(); estop=true; vehicle_init(); send("ARM\nRUN\n"); safe();
    reset(); estop_edge=true; CHECK(!vehicle_execute("ARM",11,1)); safe();
    CHECK(vehicle_execute("ARM",11,2)); // A fresh operator request after release.
    CHECK(vehicle_execute("RUN",11,3)); estop_edge=true; poll(); safe();
    // RUNNING: a sag below the 9.6 V under-load limit must last the debounce window.
    reset(); run_serial(); adc_raw=3000; { const uint32_t t0=now_ms; bool stopped=false;
        for(unsigned i=0;i<300 && !stopped;++i) {
            now_ms+=20; poll(); if(i%10==9) CHECK(vehicle_execute("PING",0,0));
            stopped=state==STOPPED;
            if(!stopped) CHECK(now_ms-t0<LOW_BATTERY_DEBOUNCE_MS+BATTERY_FILTER_SAMPLES*BATTERY_SAMPLE_MS+200);
        }
        CHECK(stopped && now_ms-t0>=LOW_BATTERY_DEBOUNCE_MS); }
    safe(); CHECK(strcmp(stopReason,"LOW_BATTERY")==0); send("ARM\nRUN\n"); safe();
    adc_raw=4095; for(unsigned i=0;i<40;++i) { now_ms+=20; poll(); } safe(); run_serial();
    // Load sag to ~10.0 V (above 9.6 V) and a short dip never stop the vehicle.
    reset(); run_serial(); adc_raw=3250;
    for(unsigned i=0;i<100;++i) { now_ms+=20; poll(); if(i%10==9) CHECK(vehicle_execute("PING",0,0)); }
    CHECK(state==RUNNING && batteryMv==10000);
    adc_raw=3000; for(unsigned i=0;i<15;++i) { now_ms+=20; poll(); if(i==9) CHECK(vehicle_execute("PING",0,0)); }   // 300 ms dip
    adc_raw=4095; for(unsigned i=0;i<60;++i) { now_ms+=20; poll(); if(i%10==9) CHECK(vehicle_execute("PING",0,0)); }
    CHECK(state==RUNNING);
    // At rest the ARM gate is 10.2 V: raw 3314 (10.197 V) is rejected, 3315 accepted.
    reset(); adc_raw=3314; vehicle_init(); send("ARM\n"); CHECK(state==STOPPED);
    reset(); adc_raw=3315; vehicle_init(); send("ARM\n"); CHECK(state==ARMED);
    // Moving average: one wild sample moves it by 1/16 only; command floods do not dominate it.
    reset(); adc_raw=4095; for(unsigned i=0;i<20;++i) { now_ms+=20; poll(); }
    adc_raw=0; now_ms+=20; poll(); CHECK(batteryMv==12600U*15U/16U);
    { const uint32_t before=batteryMv; for(unsigned i=0;i<50;++i) CHECK(vehicle_execute("BAT",0,0));
      CHECK(batteryMv==before); }
    reset(); adc_raw=3315; vehicle_init(); run_serial(); CHECK(batteryMv==10200);
    reset(); send("ARM\n"); adc_raw=0; send("RUN\n"); safe();
    reset(); run_serial(); adc_raw=-1; now_ms+=20; poll(); safe(); CHECK(strcmp(stopReason,"ADC_READ_FAILED")==0);
    // One glitched read in every three is rejected by the median: no false LOW_BATTERY at rest,
    // the average stays on the true value, and RUN is not tripped.
    reset(); adc_raw=4095; adc_spike_period=3; adc_spike_value=0;
    for(unsigned i=0;i<40;++i) { now_ms+=20; poll(); }
    CHECK(batteryMv==12600 && batteryInstMv==12600); send("ARM\n"); CHECK(state==ARMED); send("RUN\n"); CHECK(state==RUNNING);
    for(unsigned i=0;i<60;++i) { now_ms+=20; poll(); if(i%10==9) CHECK(vehicle_execute("PING",0,0)); }
    CHECK(state==RUNNING && batteryMv==12600);
    // A high glitch must not hide a genuinely low pack either.
    reset(); adc_raw=3000; adc_spike_period=3; adc_spike_value=4095;
    for(unsigned i=0;i<40;++i) { now_ms+=20; poll(); }
    CHECK(batteryMv==(uint32_t)3000*12600U/4095U); send("ARM\n"); CHECK(state==STOPPED);
    // Out-of-range glitch (raw > 4095) counts as an invalid read: two valid reads still work.
    reset(); adc_raw=4095; adc_spike_period=3; adc_spike_value=9999;
    for(unsigned i=0;i<10;++i) { now_ms+=20; poll(); }
    send("ARM\n"); CHECK(state==ARMED);
    // Spikes on every read (all invalid) are an ADC fault, still fail-safe.
    reset(); adc_spike_period=1; adc_spike_value=-1; now_ms+=20; poll(); CHECK(strcmp(stopReason,"ADC_READ_FAILED")==0);
    adc_spike_period=0;
    reset(); run_serial(); hardware_ok=false; poll(); safe(); CHECK(strcmp(stopReason,"HARDWARE_FAULT")==0);
    puts("PASS C deadline, E-Stop, low battery and ADC/hardware faults");

    reset(); run_serial(); send("ESC 100"); CHECK(pulses[23]==ESC_STOP_US); estop=true; poll(); safe();
    estop=false; send("\nARM\nRUN\n"); CHECK(state==RUNNING);
    char oversized[240]; memset(oversized,'X',200); strcpy(oversized+200,"ESC 100\n"); send(oversized); CHECK(pulses[23]==ESC_STOP_US);
    send(" eSc\t50 \r\n"); settle(); CHECK(pulses[23]==ESC_MID);
    rx[0]='E'; rx[1]='S'; rx[2]='C'; rx[3]=' '; rx[4]='1'; rx[5]=0; rx[6]='\n'; rx_tail=7; rx_head=0;
    poll(); CHECK(pulses[23]==ESC_MID); rx_tail=rx_head=0;
    send("STOP\nARM\nRUN\n"); safe();
    reset(); run_serial(); tx_blocked=true;
    memset(rx,'X',10000); rx_head=0; rx_tail=10000; poll(); CHECK(rx_head<=32);
    estop=true; poll(); safe();
    reset(); run_serial(); tx_blocked=true;
    for(unsigned i=0;i<5100;++i) { send("noise\n"); }
    safe();
    reset(); now_ms=UINT32_MAX-200; run_serial(); uint32_t wrap_time=lastValidCommandMs;
    now_ms=wrap_time+TIMEOUT_MS-1; poll(); CHECK(state==RUNNING); now_ms=wrap_time+TIMEOUT_MS; poll(); safe();
    puts("PASS C partial/binary/oversized lines, floods and clock wrap");

    reset(); CHECK(vehicle_execute("ARM",11,1)); CHECK(vehicle_execute("RUN",11,2));
    CHECK(vehicle_execute("GAS 50",11,3)); settle(); CHECK(pulses[19]==1244);
    uint32_t last_phone=lastValidCommandMs; now_ms+=100;
    CHECK(!vehicle_execute("PING",11,3)); CHECK(!vehicle_execute("ESC 100",22,4));
    send("PING\nESC 100\nBAT\n"); CHECK(lastValidCommandMs==last_phone && pulses[23]==ESC_STOP_US);
    CHECK(vehicle_execute("PING",11,4)); CHECK(lastValidCommandMs==now_ms);
    CHECK(vehicle_execute("STOP",22,1)); safe(); CHECK(vehicle_status().owner==0);
    CHECK(!vehicle_execute("RUN",11,5)); safe();
    CHECK(vehicle_execute("ARM",22,6)); CHECK(vehicle_execute("RUN",22,7));
    send("STOP\n"); safe(); run_serial();
    CHECK(!vehicle_execute("PING",22,8));
    CHECK(!vehicle_execute("ESC 100\n",22,9));
    vehicle_stop("PHONE_DISCONNECTED"); safe();
    reset(); CHECK(vehicle_execute("ARM",33,1)); CHECK(vehicle_execute("RUN",33,2));
    now_ms=lastValidCommandMs+TIMEOUT_MS; CHECK(!vehicle_execute("PING",33,3)); safe();
    puts("PASS C single-owner control, session isolation and replay rejection");

    // Slew limiter: goals move at the configured rate, STOP and deceleration do not.
    CHECK(vehicle_slew_step(1000,1600,3,100)==1003 && vehicle_slew_step(1599,1600,3,100)==1600);
    CHECK(vehicle_slew_step(1600,1000,3,2000)==1000 && vehicle_slew_step(1500,1400,4,4)==1496);
    CHECK(vehicle_slew_step(1234,1234,3,4)==1234);
    reset(); run_serial(); settle(); CHECK(vehicle_execute("ESC 100",0,0)); CHECK(pulses[23]==ESC_STOP_US);
    const uint32_t t0=now_ms;
    for(unsigned i=1;i<=20;++i) poll();
    CHECK(lastSlewMs>t0 && pulses[23]==ESC_STOP_US+(int)ESC_SLEW_UP_US_PER_MS*(int)(lastSlewMs-t0));
    CHECK(pulses[23]>ESC_STOP_US && pulses[23]<=ESC_STOP_US+25*(int)ESC_SLEW_UP_US_PER_MS); // bounded rate, not a jump to max
    int previous=pulses[23];
    for(unsigned i=0;i<250;++i) {
        poll(); CHECK(pulses[23]>=previous && pulses[23]-previous<=(int)ESC_SLEW_UP_US_PER_MS && pulses[23]<=ESC_MAX_TEST_US); previous=pulses[23];
        if(i%100==99) { CHECK(vehicle_execute("PING",0,0)); }   // keep the heartbeat alive
    }
    CHECK(pulses[23]==ESC_MAX_TEST_US);
    CHECK(vehicle_execute("ESC 0",0,0)); poll(); CHECK(pulses[23]==ESC_STOP_US);   // deceleration is immediate
    CHECK(vehicle_execute("STEER 135",0,0));
    for(unsigned i=0;i<10;++i) poll();
    CHECK(pulses[18]==1540);                      // 4 us/ms
    CHECK(vehicle_execute("ESC 100",0,0)); for(unsigned i=0;i<10;++i) poll();
    CHECK(pulses[23]>ESC_STOP_US && pulses[23]<ESC_MAX_TEST_US);
    send("STOP\n"); safe();                      // STOP is never ramped
    reset(); run_serial(); settle(); CHECK(vehicle_execute("ESC 100",0,0));
    now_ms+=300; poll(); CHECK(pulses[23]==ESC_STOP_US+(int)(ESC_SLEW_UP_US_PER_MS*SLEW_MAX_DT_MS)); // stalled loop: one step capped at SLEW_MAX_DT_MS
    // Bidirectional ESC: no command reaches brake/reverse (below neutral).
    CHECK(ESC_STOP_US == 1500);
    reset(); run_serial();
    for (int v = 0; v <= 100; ++v) {
        char cmd[16]; snprintf(cmd, sizeof cmd, "ESC %d", v);
        CHECK(vehicle_execute(cmd,0,0)); settle();
        CHECK(pulses[23] >= ESC_STOP_US && pulses[23] <= ESC_MAX_TEST_US);
    }
    send("STOP\n"); safe();
    puts("PASS C slew limiter: rate bound, instant decel, instant STOP, stall cap, ESC never below neutral");

    // Field tuning: SET only while STOPPED, bounded, RAM only (vehicle_init restores defaults).
    reset();
    CHECK(vehicle_execute("CFG",0,0) && strstr(lastReply,"ESCMAX=1700") && strstr(lastReply,"ESCSLEW=1"));
    CHECK(vehicle_execute("SET ESCMAX 1800",0,0) && escMaxUs==1800 && strstr(lastReply,"CFG ESCMAX=1800 (60% fwd)"));
    const char* badSet[]={"SET","SET ESCMAX","SET ESCMAX 1549","SET ESCMAX 2001","SET ESCMAX 18000","SET ESCMAX 1x00",
      "SET ESCSLEW 0","SET ESCSLEW 21","SET STEERSLEW 41","SET GASSLEW 0","SET FOO 1","SET DEFAULT 1"};
    for (size_t i=0;i<sizeof badSet/sizeof *badSet;++i) {
        CHECK(!vehicle_execute(badSet[i],0,0)); CHECK(escMaxUs==1800 && escSlew==ESC_SLEW_UP_US_PER_MS);
        CHECK(strncmp(lastReply,"REJECT: SET",11)==0);
    }
    CHECK(vehicle_execute("set escslew 5",0,0) && escSlew==5);
    CHECK(vehicle_execute("SET STEERSLEW 10",0,0) && vehicle_execute("SET GASSLEW 8",0,0));
    run_serial(); settle();
    CHECK(!vehicle_execute("SET ESCMAX 2000",0,0) && escMaxUs==1800 && strstr(lastReply,"requires STOPPED"));
    CHECK(!vehicle_execute("SET DEFAULT",0,0) && escSlew==5);
    {
        CHECK(vehicle_execute("ESC 100",0,0)); const uint32_t s0=now_ms;
        for(unsigned i=0;i<10;++i) poll();
        CHECK(pulses[23]==ESC_STOP_US+5*(int)(lastSlewMs-s0) && pulses[23]>ESC_STOP_US);   // tuned 5 us/ms
        settle(); CHECK(pulses[23]==1800);                                             // tuned ceiling
        CHECK(vehicle_execute("ESC 50",0,0)); poll(); poll(); CHECK(pulses[23]==1650);   // decel is immediate
        CHECK(vehicle_execute("STEER 135",0,0)); const uint32_t s1=lastSlewMs;
        for(unsigned i=0;i<5;++i) poll();
        CHECK(pulses[18]==1500+10*(int)(lastSlewMs-s1));                              // tuned steer slew
    }
    send("STOP\n"); safe();
    vehicle_status_t st=vehicle_status(); CHECK(st.esc_max_us==1800 && st.esc_slew==5 && st.steer_slew==10 && st.gas_slew==8);
    CHECK(vehicle_execute("SET DEFAULT",0,0) && escMaxUs==ESC_MAX_TEST_US && escSlew==ESC_SLEW_UP_US_PER_MS &&
          steerSlew==STEER_SLEW_US_PER_MS && gasSlew==GAS_SLEW_US_PER_MS);
    CHECK(vehicle_execute("SET ESCMAX 2000",0,0)); reset(); CHECK(escMaxUs==ESC_MAX_TEST_US);       // reboot = defaults
    CHECK(vehicle_execute("SET ESCMAX 2000",0,0) && vehicle_execute("SET ESCSLEW 20",0,0)); run_serial(); settle(); CHECK(vehicle_execute("ESC 100",0,0)); settle();
    CHECK(pulses[23]==2000); send("STOP\n"); safe(); CHECK(pulses[23]==ESC_STOP_US);   // full forward reachable, STOP still neutral
    CHECK(vehicle_execute("HELP",0,0) && strncmp(lastReply,"HELP: ARM RUN STOP",18)==0);
    CHECK(!vehicle_execute("HELP ME",0,0) && strncmp(lastReply,"REJECT",6)==0);
    puts("PASS C field tuning: SET/CFG bounds, STOPPED-only, applied to mapping and slew, RAM-only defaults");

    CHECK(vehicle_angle_us(0)==500 && vehicle_angle_us(90)==1500 && vehicle_angle_us(135)==2000);
    CHECK(vehicle_pulse_duty(1000)==3277 && vehicle_pulse_duty(1500)==4915 && vehicle_pulse_duty(1600)==5243);
    for(unsigned us=500;us<=2500;++us) {
        double actual=(double)vehicle_pulse_duty(us)*20000.0/65536.0;
        CHECK(actual>us-0.153 && actual<us+0.153);
    }
    printf("All native C controller tests passed (%u checks).\n",checks);
    return 0;
}
