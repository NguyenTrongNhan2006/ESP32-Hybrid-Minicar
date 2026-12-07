# VS Code + Espressif IDF + C

Project chính ở `firmware/esp-idf/`; điểm vào là `main/src/main.c:app_main`. Dùng **ESP-IDF 6.0.2**, target **esp32**, flash 4 MB theo cấu hình DevKit dùng trong project. Kiểm tra dung lượng flash/model thật trước khi nạp. Không chọn S3/C3 cho ESP32-WROOM cổ điển.

## Mở và build

1. Clone/download repo vào đường dẫn không dấu, ví dụ `N:\ESP32-Hybrid-Minicar`. Toolchain Windows trên máy làm việc đã lỗi khi dùng đường dẫn OneDrive có dấu.
2. Mở `ESP32-Hybrid-Minicar-IDF.code-workspace` bằng VS Code; workspace chọn sẵn `firmware/esp-idf`.
3. Trong extension Espressif IDF, chọn môi trường **6.0.2** đã cài. Mở **ESP-IDF Terminal** để dùng đúng Python, CMake, Ninja và compiler.
4. Chạy `idf.py set-target esp32` một lần khi mới tạo cấu hình, rồi `idf.py build`. File app là `build/esp32_hybrid_minicar.bin`.
5. Ngắt tải truyền động/đánh lửa, cấp riêng DevKit qua USB. Chọn cổng COM thật của board, chạy `idf.py -p COMx flash monitor` trong `firmware/esp-idf`.
6. Monitor 115200; Ctrl+] để thoát. Đọc dòng `PHONE: WiFi ESP32-Hybrid-XXXX | password ... | channel N` (XXXX = 4 ký tự cuối MAC, khác nhau mỗi board). Mật khẩu đổi sau reset.

Ví dụ từ ESP-IDF Terminal, khi đang ở root repo:

```powershell
Set-Location firmware/esp-idf
idf.py build
idf.py -p COMx flash monitor
```

COMx là placeholder, phải thay bằng cổng thật. Terminal PowerShell chưa kích hoạt SDK có thể không tìm thấy idf.py. Không chép `build/` hoặc `sdkconfig` cũ từ máy khác vào bản download mới.

## Thử tín hiệu trước khi nối tải

- Đấu LED, E-Stop và biến trở theo [PINOUT](PINOUT.md). BAT SIM phải đủ 10.2 V.
- Quan sát GPIO18/19/23/26 bằng analyzer có GND tham chiếu. D0/D1 trong Wokwi là tên kênh analyzer, không phải GPIO0/1.
- ARM → RUN. Bản C timeout 500 ms nên gõ tay thường sẽ timeout: dùng phone UI hoặc bộ gửi PING mỗi 100 ms.
- Đo xung từ lúc boot/reset; trạng thái chân trước board_init và hành vi ESC khi mất PWM chưa được app bảo đảm.
- Chỉ ghép servo sau khi đo nguồn ngoài, kiểm tra connector, tháo linkage để hiệu chuẩn ga đóng.

## Log khi chạy và gõ lệnh serial

Monitor in lúc boot: `RESET_REASON=...`, `RESET_LOG ...` (bộ đếm reset bất thường, xóa khi rút nguồn), dòng `PHONE: WiFi ...`, rồi mỗi 10 giây `STACK control_free_bytes=N` (số byte còn trống của `control_task`). Lệnh lỗi in `REJECT: bad line why=... hex=...`: `hex` là các byte board nhận được. Gõ lệnh bằng **bộ gõ tiếng Anh**; Unikey/Telex biến `AR` thành `Ả` và gửi thêm mã Backspace nên dòng bị từ chối. Monitor ESP-IDF không hiện chữ bạn gõ; nếu cần, dùng `python -m serial.tools.miniterm COM12 115200 --eol LF --echo` (đóng monitor trước vì cổng chỉ một chương trình dùng).

Cấu trúc `firmware/esp-idf/main/`: `src/` chứa `.c`, `include/` chứa `.h`, `web/` chứa trang điện thoại.

| File | Trách nhiệm |
|---|---|
| `src/main.c` | `app_main`: khởi tạo, tạo `control_task` ghim Core 1, TWDT 1000 ms, log reset |
| `src/controller.c` | FSM, parser, owner, timeout 500 ms, interlock, slew, lọc pin |
| `src/board.c` | ADC1 + hiệu chuẩn, GPIO, LEDC, relay kill, UART không chờ TX, chốt cạnh E-Stop |
| `src/phone.c` | SoftAP/HTTP, queue 8 lệnh, bit STOP, snapshot trạng thái |
| `src/diag.c` | Bộ đếm reset bất thường (brownout, watchdog, panic) lưu RTC no-init |
| `web/web.html` | ARM, giữ RUN, nhả/ẩn trang thì STOP |
| `include/vehicle_config.h` | Chỉ hằng số: GPIO, ngưỡng, thời gian, dải xung thử |
| `include/vehicle_math.h` | Hàm thuần tính toán (duty, góc → µs, slew, chia áp, median) |
| `include/board.h`, `controller.h`, `phone.h`, `diag.h` | Giao diện công khai của từng module |

LEDC phát xung bằng phần cứng ở 50 Hz; chỉ `control_task` cập nhật đích. Không tạo một task riêng cho mỗi servo/ESC. Tick 1 ms không bảo đảm mỗi vòng luôn hoàn tất trong 1 ms.

## Arduino/Wokwi

Ba file nhập Wokwi ở `firmware/wokwi/`: `sketch.ino`, `diagram.json`, `libraries.txt`. ESP32Servo 3.2.1, Arduino core 3.3.12 và CLI 1.5.1. `scripts/build.ps1` hoặc `scripts/build.sh` tạo staging hợp lệ. Bản này giữ 5 giây, không chứa phone UI của bản C.
