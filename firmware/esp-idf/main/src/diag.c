#include "diag.h"
#include <stdio.h>
#include <string.h>

static void bump(uint32_t* counter) {
    if (*counter != UINT32_MAX) ++*counter;
}

void diag_note_reset(diag_log_t* log, diag_reset_t kind) {
    if (log == NULL) return;
    if (log->magic != DIAG_MAGIC || kind == DIAG_RESET_POWERON) {
        memset(log, 0, sizeof(*log));
        log->magic = DIAG_MAGIC;
    }
    switch (kind) {
        case DIAG_RESET_POWERON:
        case DIAG_RESET_USER: return;
        case DIAG_RESET_BROWNOUT: bump(&log->brownout); break;
        case DIAG_RESET_TASK_WDT: bump(&log->task_wdt); break;
        case DIAG_RESET_INT_WDT: bump(&log->int_wdt); break;
        case DIAG_RESET_PANIC: bump(&log->panic); break;
        case DIAG_RESET_OTHER: bump(&log->other); break;
    }
    bump(&log->total);
}

size_t diag_format(const diag_log_t* log, char* out, size_t size) {
    if (log == NULL || out == NULL || size == 0) return 0;
    const int length = snprintf(out, size,
        "RESET_LOG since_poweron total=%lu brownout=%lu task_wdt=%lu int_wdt=%lu panic=%lu other=%lu",
        (unsigned long)log->total, (unsigned long)log->brownout, (unsigned long)log->task_wdt,
        (unsigned long)log->int_wdt, (unsigned long)log->panic, (unsigned long)log->other);
    return length > 0 ? (size_t)length : 0;
}
