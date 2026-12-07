# ESP32 Hybrid Minicar

Firmware **C thuần trên ESP-IDF** cho ESP32-WROOM/DevKit, điều khiển thử bàn bằng điện thoại hoặc USB Serial. FSM STOPPED → ARMED → RUNNING; giữ nguyên toàn bộ GPIO đã thống nhất.

**Đã kiểm tra logic và biên dịch; chưa xác nhận xe thật hoặc khả năng chịu nhiễu khi thi.** BAT mặc định là biến trở mô phỏng (chế độ cầu chia cho pack 3S thật là tùy chọn, chưa đo); GPIO26 chỉ là PWM test; relay kill độc lập ở GPIO21 mới điều khiển cuộn, chưa kiểm chứng trên phần cứng.

## Bắt đầu

1. [Mở VS Code, build và nạp ESP-IDF](docs/ESP32_WROOM.md).
2. [Đấu chân, nguồn và hai servo](docs/PINOUT.md).
3. [Điện thoại](docs/PHONE.md): nối Wi-Fi `ESP32-Hybrid-XXXX`, mật khẩu ở USB Serial, mở `http://192.168.4.1`.
4. [FSM, flowchart và sơ đồ hệ thống](schematic_and_FSM/README.md).
5. [Test nhiễu và failsafe trước khi chạy xe](docs/HARDWARE_TESTS.md).
6. [Sơ đồ đấu dây bằng ảnh linh kiện thật](schematic_and_FSM/wiring/wiring_photo_parts.pdf): đọc trước khi nối dây hoặc sửa code.
7. [Nhật ký thay đổi](docs/CHANGELOG.md): những gì đã đổi trong firmware, test và tài liệu.

| Thư mục | Nội dung |
|---|---|
| `firmware/esp-idf/` | Firmware chính bằng C, ESP-IDF 6.0.2; `control_task` ghim Core 1, timeout **500 ms**, TWDT **1000 ms**, PING mỗi 100 ms khi giữ RUN |
| `firmware/wokwi/` | Arduino/Wokwi, timeout **5 giây**, Serial giả lập điện thoại |
| `docs/` | [About/phạm vi](docs/ABOUT.md), hướng dẫn, pinout, review và test |
| `schematic_and_FSM/` | FSM, flowchart, sơ đồ khối (SVG) và sơ đồ đấu dây (PDF) |
| `measurement/` | Kết quả đo thật (ảnh logic analyzer, log, bảng số) — để trống, điền khi đo |
| `media/` | `images/` ảnh và `videos/` video demo |
| `tests/` | Test C, Arduino, logic giao diện và đối chiếu GPIO |
| `scripts/` | Build hỗ trợ |

Mở `ESP32-Hybrid-Minicar-IDF.code-workspace` để VS Code chọn đúng project C. Trên Windows nên clone vào đường dẫn ngắn không dấu, ví dụ `N:\ESP32-Hybrid-Minicar`; toolchain trên máy hiện tại đã lỗi khi build trong đường dẫn OneDrive có dấu.

## Lệnh chung

Serial **115200**, kết thúc newline. `ARM`, `RUN`, `PING`, `STOP`, `STEER 45..135`, `GAS 0..100`, `ESC 0..100`, `BAT`, `HELP`, `CFG`, `SET ESCMAX 1550..2000`, `SET ESCSLEW 1..20`, `SET STEERSLEW 1..40`, `SET GASSLEW 1..40`, `SET DEFAULT`. `SET` chỉ nhận khi STOPPED và chỉ lưu trong RAM (khởi động lại về mặc định 1700 µs, slew 1/4/4 µs/ms). RUN chỉ sau ARM; điều khiển chỉ khi RUNNING. Lệnh sai không gia hạn timeout. Sau STOP/failsafe phải ARM rồi RUN lại. IDF khóa quyền điều khiển theo nguồn đã ARM; nguồn khác vẫn được STOP.

Đích dừng: relay kill nhả (GPIO21 LOW), ga 0°, lái 90°, ESC 1500 µs (neutral của ESC 2 chiều, không lệnh nào xuống dưới), GPIO26 test 1000 µs, LED đỏ. Servo/ESC chuyển động theo giới hạn slew; STOP và mọi lỗi nhảy thẳng về đích dừng. Các góc/xung là cấu hình thử, cần hiệu chuẩn cơ khí và kiểm tra manual ESC/servo trước khi ghép tải.

## Kiểm tra tự động

GitHub Actions build Arduino và ESP-IDF, chạy test logic, xuất firmware cùng ZIP Wokwi. Test host dùng phần cứng giả lập, không đo nhiễu hay dạng sóng thực.

```sh
mkdir -p .build
gcc -std=c11 -Wall -Wextra -Werror -pedantic -Ifirmware/esp-idf/main/include tests/controller_test.c -o .build/controller_test
.build/controller_test
gcc -std=c11 -Wall -Wextra -Werror -pedantic -DBATTERY_SENSE_DIVIDER=1 -Ifirmware/esp-idf/main/include tests/battery_divider_test.c -o .build/battery_divider_test
.build/battery_divider_test
gcc -std=c11 -Wall -Wextra -Werror -pedantic -Ifirmware/esp-idf/main/include tests/diag_test.c -o .build/diag_test
.build/diag_test
g++ -std=c++17 -Wall -Wextra -Werror -pedantic -Itests/stubs tests/firmware_test.cpp -o .build/firmware_test
.build/firmware_test
node tests/check_wiring.mjs
node tests/phone_ui_test.mjs
```

Windows: tạo `.build` bằng PowerShell, thêm `.exe` cho hai executable test. [Test Wokwi](docs/WOKWI_TESTS.md). Ảnh/tài liệu gốc giữ riêng tại máy trong `references/`, không nằm trong repo công khai.
