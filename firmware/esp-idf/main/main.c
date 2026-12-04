#include "board.h"
#include "controller.h"
#include "phone.h"
#include "diag.h"
#include <stdio.h>
#include "esp_attr.h"
#include "esp_system.h"
#include "esp_task_wdt.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

// Names the cause of the last reset so a brownout, a task watchdog and a panic
// can be told apart in the boot log (they need different fixes).
static const char* reset_reason_name(esp_reset_reason_t reason) {
    switch (reason) {
        case ESP_RST_POWERON: return "POWERON";
        case ESP_RST_EXT: return "EXT_PIN";
        case ESP_RST_SW: return "SOFTWARE";
        case ESP_RST_PANIC: return "PANIC";
        case ESP_RST_INT_WDT: return "INT_WDT";
        case ESP_RST_TASK_WDT: return "TASK_WDT";
        case ESP_RST_WDT: return "OTHER_WDT";
        case ESP_RST_DEEPSLEEP: return "DEEPSLEEP";
        case ESP_RST_BROWNOUT: return "BROWNOUT";
        case ESP_RST_SDIO: return "SDIO";
        default: return "UNKNOWN";
    }
}

#define CONTROL_WDT_MS 1000
#define CONTROL_TASK_PRIO 5 // Above app_main (1); below Wi-Fi (23) which lives on the other core.
#define CONTROL_CORE 1
#define STACK_REPORT_MS 10000U

static void control_task(void* arg) {
    (void)arg;
    ESP_ERROR_CHECK(esp_task_wdt_add(NULL));
    TickType_t last_wake = xTaskGetTickCount();
    uint32_t next_report_ms = board_millis() + STACK_REPORT_MS;
    for (;;) {
        vehicle_poll();
        phone_poll();
        vehicle_poll();
        board_service_tx();
        ESP_ERROR_CHECK(esp_task_wdt_reset());
        if ((int32_t)(board_millis() - next_report_ms) >= 0) {
            next_report_ms += STACK_REPORT_MS;
            // Free stack bytes ever left; if this nears 0 raise the stack size.
            printf("STACK control_free_bytes=%u\n", (unsigned)uxTaskGetStackHighWaterMark(NULL));
        }
        vTaskDelayUntil(&last_wake, 1); // Fixed 1 ms period (CONFIG_FREERTOS_HZ=1000).
    }
}

// Survives every reset except loss of power; validity is checked via diag_log.magic.
static RTC_NOINIT_ATTR diag_log_t diag_log;

static diag_reset_t diag_class(esp_reset_reason_t reason) {
    switch (reason) {
        case ESP_RST_POWERON: return DIAG_RESET_POWERON;
        case ESP_RST_EXT:
        case ESP_RST_SW:
        case ESP_RST_DEEPSLEEP: return DIAG_RESET_USER;
        case ESP_RST_BROWNOUT: return DIAG_RESET_BROWNOUT;
        case ESP_RST_TASK_WDT: return DIAG_RESET_TASK_WDT;
        case ESP_RST_INT_WDT: return DIAG_RESET_INT_WDT;
        case ESP_RST_PANIC: return DIAG_RESET_PANIC;
        default: return DIAG_RESET_OTHER;
    }
}

void app_main(void) {
    const esp_reset_reason_t reset_reason = esp_reset_reason();
    printf("\nRESET_REASON=%s (%d)\n", reset_reason_name(reset_reason), (int)reset_reason);
    diag_note_reset(&diag_log, diag_class(reset_reason));
    char diag_text[128];
    if (diag_format(&diag_log, diag_text, sizeof(diag_text)) > 0) printf("%s\n", diag_text);
    // A failed init leaves board_is_ready() false, which the controller reports
    // as the latched HARDWARE_FAULT interlock; log it so the cause is visible.
    if (!board_init()) printf("BOARD init failed; HARDWARE_FAULT interlock stays latched.\n");
    vehicle_init();
    if (!phone_init()) printf("PHONE unavailable; USB Serial control still available.\n");
    // TWDT watches the control task (added from inside it) and both idle tasks.
    // 1000 ms = two missed 500 ms heartbeats. Reset is not proof of real ESC/ignition
    // shutdown; the kill relay drops because the pin goes high-Z with a pulldown.
    const esp_task_wdt_config_t watchdog = {
        .timeout_ms = CONTROL_WDT_MS, .idle_core_mask = (1U << portNUM_PROCESSORS) - 1U,
        .trigger_panic = true
    };
    esp_err_t result = esp_task_wdt_reconfigure(&watchdog);
    if (result == ESP_ERR_INVALID_STATE) result = esp_task_wdt_init(&watchdog);
    ESP_ERROR_CHECK(result);
    // Wi-Fi/lwIP/HTTP run on Core 0; the safety loop gets Core 1 to itself so radio
    // bursts cannot delay vehicle_poll(). Cross-task data goes through phone.c's
    // queue and spinlock only. app_main returns; outputs stay at their safe state
    // if the task cannot be created.
    if (xTaskCreatePinnedToCore(control_task, "control", 4096, NULL, CONTROL_TASK_PRIO,
                                NULL, CONTROL_CORE) != pdPASS) {
        printf("CONTROL task create failed; outputs stay safe, vehicle stays STOPPED.\n");
    }
}
