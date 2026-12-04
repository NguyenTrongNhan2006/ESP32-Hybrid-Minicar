#include "board.h"
#include "controller.h"
#include "phone.h"
#include <stdio.h>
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

void app_main(void) {
    const esp_reset_reason_t reset_reason = esp_reset_reason();
    printf("\nRESET_REASON=%s (%d)\n", reset_reason_name(reset_reason), (int)reset_reason);
    // A failed init leaves board_is_ready() false, which the controller reports
    // as the latched HARDWARE_FAULT interlock; log it so the cause is visible.
    if (!board_init()) printf("BOARD init failed; HARDWARE_FAULT interlock stays latched.\n");
    vehicle_init();
    if (!phone_init()) printf("PHONE unavailable; USB Serial control still available.\n");
    // Watchdog monitors the task that actually polls safety and applies outputs.
    // Reset is not proof of real ESC/ignition shutdown; verify hardware behavior.
    const esp_task_wdt_config_t watchdog = {
        .timeout_ms = 2000, .idle_core_mask = (1U << portNUM_PROCESSORS) - 1U,
        .trigger_panic = true
    };
    esp_err_t result = esp_task_wdt_reconfigure(&watchdog);
    if (result == ESP_ERR_INVALID_STATE) result = esp_task_wdt_init(&watchdog);
    ESP_ERROR_CHECK(result);
    ESP_ERROR_CHECK(esp_task_wdt_add(NULL));
    for (;;) {
        vehicle_poll();
        phone_poll();
        vehicle_poll();
        board_service_tx();
        ESP_ERROR_CHECK(esp_task_wdt_reset());
        vTaskDelay(1);
    }
}
