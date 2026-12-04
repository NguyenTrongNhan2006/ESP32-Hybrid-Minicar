#include <assert.h>
#include <stdio.h>
#include <string.h>
#include "../firmware/esp-idf/main/src/diag.c"
#include "../firmware/esp-idf/main/include/vehicle_math.h"

static unsigned checks;
#define CHECK(x) do { ++checks; if (!(x)) { printf("FAIL line %d: %s\n", __LINE__, #x); return 1; } } while (0)

int main(void) {
    // Garbage in RTC memory after power loss: cleared on cold start.
    diag_log_t log; memset(&log, 0xA5, sizeof(log));
    diag_note_reset(&log, DIAG_RESET_POWERON);
    CHECK(log.magic == DIAG_MAGIC && log.total == 0 && log.brownout == 0 && log.other == 0);

    // User resets are not counted; abnormal ones are, by class and in total.
    diag_note_reset(&log, DIAG_RESET_USER); CHECK(log.total == 0);
    diag_note_reset(&log, DIAG_RESET_BROWNOUT); diag_note_reset(&log, DIAG_RESET_BROWNOUT);
    diag_note_reset(&log, DIAG_RESET_TASK_WDT); diag_note_reset(&log, DIAG_RESET_INT_WDT);
    diag_note_reset(&log, DIAG_RESET_PANIC); diag_note_reset(&log, DIAG_RESET_OTHER);
    CHECK(log.total == 6 && log.brownout == 2 && log.task_wdt == 1 && log.int_wdt == 1);
    CHECK(log.panic == 1 && log.other == 1);

    // Corrupt magic without a cold start (RTC lost during a brownout): restart, but count this reset.
    log.magic = 0x12345678u; log.total = 99;
    diag_note_reset(&log, DIAG_RESET_BROWNOUT);
    CHECK(log.magic == DIAG_MAGIC && log.total == 1 && log.brownout == 1 && log.task_wdt == 0);

    // A cold start wipes the counters even if the magic is valid.
    diag_note_reset(&log, DIAG_RESET_POWERON); CHECK(log.total == 0 && log.brownout == 0);

    // Saturation: never wraps to zero.
    log.total = UINT32_MAX; log.panic = UINT32_MAX;
    diag_note_reset(&log, DIAG_RESET_PANIC); CHECK(log.total == UINT32_MAX && log.panic == UINT32_MAX);

    // Formatting, truncation and NULL safety.
    memset(&log, 0, sizeof(log)); log.magic = DIAG_MAGIC; log.total = 3; log.brownout = 2; log.task_wdt = 1;
    char text[128]; CHECK(diag_format(&log, text, sizeof(text)) > 0);
    CHECK(strstr(text, "total=3") && strstr(text, "brownout=2") && strstr(text, "task_wdt=1"));
    char tiny[8]; diag_format(&log, tiny, sizeof(tiny)); CHECK(strlen(tiny) == 7);
    CHECK(diag_format(NULL, text, sizeof(text)) == 0 && diag_format(&log, NULL, 4) == 0 && diag_format(&log, text, 0) == 0);
    diag_note_reset(NULL, DIAG_RESET_PANIC);

    // Median of three: every permutation, ties, and a single outlier on either side.
    const uint32_t p[6][3] = {{1,2,3},{1,3,2},{2,1,3},{2,3,1},{3,1,2},{3,2,1}};
    for (unsigned i = 0; i < 6; ++i) CHECK(vehicle_median3(p[i][0], p[i][1], p[i][2]) == 2);
    CHECK(vehicle_median3(5,5,9) == 5 && vehicle_median3(9,5,5) == 5 && vehicle_median3(7,7,7) == 7);
    CHECK(vehicle_median3(12000, 0, 12000) == 12000 && vehicle_median3(0, 12000, 0) == 0);

    printf("PASS diag: reset counters, saturation, formatting, median3 (%u checks)\n", checks);
    return 0;
}
