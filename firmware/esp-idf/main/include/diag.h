#pragma once
// Reset diagnostics: counts abnormal resets so a bench or vehicle run can show
// whether brownouts or watchdogs are happening. Pure logic; main.c owns the storage
// (RTC no-init memory) and maps ESP-IDF reset reasons to diag_reset_t.
#include <stddef.h>
#include <stdint.h>

typedef enum {
    DIAG_RESET_POWERON,   // Cold start: counters restart from zero.
    DIAG_RESET_USER,      // EN button, software restart, deep sleep: not counted.
    DIAG_RESET_BROWNOUT,
    DIAG_RESET_TASK_WDT,
    DIAG_RESET_INT_WDT,
    DIAG_RESET_PANIC,
    DIAG_RESET_OTHER      // Other watchdogs and unknown reasons.
} diag_reset_t;

#define DIAG_MAGIC 0xD1A60001u

typedef struct {
    uint32_t magic;       // DIAG_MAGIC when the counters are valid.
    uint32_t total, brownout, task_wdt, int_wdt, panic, other;
} diag_log_t;

// Records one reset. Uninitialised or corrupt storage (wrong magic) is cleared
// first; a cold start clears it too. Counters saturate at UINT32_MAX.
void diag_note_reset(diag_log_t* log, diag_reset_t kind);
// Writes "RESET_LOG total=.. brownout=.. ..." and returns the snprintf length.
size_t diag_format(const diag_log_t* log, char* out, size_t size);
