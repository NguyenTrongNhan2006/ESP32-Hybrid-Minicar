# Nhật ký thay đổi

Mọi mục dưới đây là thay đổi mã/tài liệu đã có test host hoặc build; mục nào cần phần cứng thật được ghi rõ là chưa kiểm chứng.

## Độ an toàn và độ tin cậy

- **Cài đặt sân (`SET`/`CFG`)**: chỉnh giới hạn ESC (1550–2000 µs) và slew ESC/lái/ga lúc chạy, qua serial hoặc mục "Cài đặt sân" trên điện thoại. Chỉ nhận khi STOPPED, có trần trong `vehicle_config.h`, chỉ lưu RAM (reboot về mặc định). Trạng thái JSON có thêm `esc_max`, `esc_slew`, `steer_slew`, `gas_slew`.
- **ESC 2 chiều (120A tiến/lùi)**: dừng ESC đổi từ 1000 µs sang **1500 µs (neutral)**; lệnh chỉ tiến 1500–1700 µs, slew 1 µs/ms. Trước đây 1000 µs với ESC 2 chiều nghĩa là phanh/lùi hết mức mỗi khi STOP. Có `_Static_assert` và test chặn mọi xung dưới neutral. Giới hạn 1700 µs là giá trị thử, chưa hiệu chuẩn với ESC thật.
- **Kill 2 lớp**: GPIO26 đổi tên `PIN_RCEXL_TEST` → `PIN_RCEXL_KILL` (`RCEXL_KILL_RUN_US`/`RCEXL_KILL_STOP_US`), là lớp ngắt RCEXL Opto Kill nối tiếp relay vào nguồn CDI; ngưỡng xung chưa xác minh. Thêm lệnh `HELP`; banner READY ghi ESC neutral và kill.
- **Relay kill GPIO21** (energize-to-RUN, module SRD-05VDC jumper H, 10 kΩ IN→GND): hút chỉ khi RUNNING, nhả ở mọi trạng thái khác. GPIO được cấu hình ở mức an toàn trước khi bật driver. Chưa kiểm chứng trên phần cứng; chưa nối tiếp điểm vào ignition.
- **`control_task` ghim Core 1** (ưu tiên 5, `vTaskDelayUntil`), Wi-Fi/HTTP ở Core 0. **TWDT 1000 ms** (trước đây 2 s), panic khi treo.
- **Lọc ADC**: median của 3 lần đọc loại spike, rồi trung bình trượt 16 mẫu.
- **Đo pin thật (tùy chọn)**: `BATTERY_SENSE_DIVIDER=1`, cầu chia 100k/22k, `adc_cali`; ngưỡng 10.2 V (nghỉ) / 9.6 V (đang chạy, debounce 500 ms). Mặc định vẫn là biến trở mô phỏng.
- **Bộ đếm reset** trong RTC no-init (brownout, TWDT, INT WDT, panic, khác); reset EN/phần mềm không tính. Chưa kiểm chứng giữ dữ liệu qua brownout thật.
- **Log chẩn đoán**: `RESET_REASON`, `RESET_LOG`, `STACK control_free_bytes` mỗi 10 s, `REJECT: bad line why=... hex=...`.

## Điện thoại

- SSID `ESP32-Hybrid-XXXX` (4 ký tự cuối MAC), mật khẩu `MC-<8 hex>` đổi mỗi lần boot, tối đa 1 client, kênh 1 (`PHONE_WIFI_CHANNEL`).
- Giao diện web mới: bố cục ngang, STOP cố định, lái tự về giữa, nút zero ga/ESC, màu theo trạng thái. Trang HTTP nên không có Wake Lock thật; tắt màn hình là mất điều khiển và xe dừng.
- JSON trạng thái có thêm `battery_real`.

## Cấu trúc repo

- `schematic_and_FSM/wiring/`: thêm `wiring_photo_parts.pdf`/`.jpg` (đấu dây bằng ảnh linh kiện thật, có RCEXL Opto Kill nối tiếp relay vào nguồn CDI, ESC 120A) và `wiring_interactive.html` (bản tương tác offline).
- `schematic_and_FSM/wiring/`: `wiring_3S_power.pdf`, `wiring_esp32_pins.pdf`, `placement_topdown.pdf` đồng bộ với bản ảnh: bỏ kiểu kill COM lốc máy/NC dây kill và driver NPN rời, thay bằng chuỗi pin đánh lửa → RCEXL Opto Kill (GPIO26) → relay SRD-05VDC COM–NO (GPIO21) → CDI; ESC 120A 2 chiều thay "ESC ≥60–80 A"; bỏ điện trở 330 Ω rời (module LED và hàng S của đế).
- `firmware/esp-idf/main/` tách `src/`, `include/`, `web/`.
- `schematic_and_FSM/`: bốn sơ đồ SVG (sinh bằng `scripts/render-schematics.mjs`) và `wiring/*.pdf`.
- Thư mục trống `media/` (ảnh/video demo) và `measurement/` (kết quả đo).
- CI chạy thêm `battery_divider_test` và `diag_test`.

## Test

controller 8159 phép kiểm tra, divider 14, diag 19, `firmware_test.cpp` 453, kiểm tra wiring và UI điện thoại bằng Node.

## Chưa kiểm chứng

Xung PWM bằng logic analyzer, relay thật, pack thật, EMI khi có bugi, cảm giác UI trên điện thoại, các ngưỡng điện áp và TWDT (đang là ước lượng).
