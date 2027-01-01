/* Board giả lập: cung cấp đúng các hàm trong board.h cho controller.c gốc. Không đổi firmware. */
#include "board.h"
#include "controller.h"
#include <string.h>
#define X(n) __attribute__((export_name(#n)))
static uint32_t now_ms; static int estop, adc_mv=2270, ready=1, relay, pulse[40], level[40];
static char tx[512]; static unsigned txn; static char rx[64]; static unsigned rxh, rxt; static char line[64];
bool board_init(void){return true;} bool board_is_ready(void){return ready;} uint32_t board_millis(void){return now_ms;}
bool board_estop_pressed(void){return estop;} int board_adc_raw(void){return -1;} int board_adc_mv(void){return adc_mv;}
void board_kill_relay(bool run){relay=run&&ready;} void board_gpio_write(unsigned p,int v){if(p<40)level[p]=v;}
void board_angle(unsigned p,unsigned a){if(p<40)pulse[p]=(int)vehicle_angle_us(a);} void board_pulse(unsigned p,unsigned us){if(p<40)pulse[p]=(int)us;}
size_t board_rx_available(void){return rxh-rxt;} int board_rx_read(void){return rx[rxt++%64];}
void board_tx_try(const char*d,size_t n){if(n>=sizeof tx)n=sizeof tx-1;memcpy(tx,d,n);tx[n]=0;txn++;} void board_service_tx(void){}
X(boot) void boot(uint32_t t){now_ms=t;estop=0;rxh=rxt=0;relay=0;vehicle_init();}
X(tick) void tick(uint32_t t){now_ms=t;vehicle_poll();}
X(buf) char* buf(void){return line;} X(txbuf) char* txbuf(void){return tx;} X(txcount) unsigned txcount(void){return txn;}
X(exec) int exec(uint32_t src,uint32_t seq){return vehicle_execute(line,src,seq);} X(stop) void stop(void){static char r[64];strcpy(r,line);vehicle_stop(strcmp(r,"PHONE_STOP")?"PHONE_DISCONNECTED":"PHONE_STOP");}
X(set_adc) void set_adc(int v){adc_mv=v;} X(set_estop) void set_estop(int v){estop=v;}
X(get_relay) int get_relay(void){return relay;} X(get_pulse) int get_pulse(int p){return pulse[p];} X(get_level) int get_level(int p){return level[p];}
static vehicle_status_t st;
X(sync) void sync_(void){st=vehicle_status();}
X(get) int get(int i){switch(i){case 0:return st.state;case 1:return (int)st.battery_mv;case 2:return (int)st.owner;case 3:return (int)st.stop_count;case 4:return st.steer_deg;case 5:return st.gas_percent;case 6:return st.esc_percent;case 7:return st.esc_max_us;case 8:return st.esc_slew;case 9:return st.steer_slew;case 10:return st.gas_slew;}return 0;}
X(last_stop) const char* last_stop(void){return st.last_stop;}
