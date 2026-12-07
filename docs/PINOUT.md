# Pinout và đấu dây thử bàn

Giữ nguyên GPIO đã thống nhất. Dùng tên GPIO in trên DevKit, không dùng số thứ tự chân WROOM/đế 38 chân làm số GPIO.

| Chức năng | GPIO | Nối đến | Ghi chú |
|---|---:|---|---|
| Servo lái | 18 | Signal servo lái | Nguồn ngoài phù hợp |
| Servo ga xăng | 19 | Signal servo ga | 0° chưa chứng minh bướm ga đóng |
| ESC BLDC | 23 | Analyzer D0 trước; sau xác minh mới nối signal ESC | ESC 2 chiều: 50 Hz, neutral/dừng 1500 µs, chỉ tiến 1500–1700 µs (giới hạn thử) |
| Relay kill | 21 | Module relay SRD-05VDC: IN (jumper H), 10 kΩ IN → GND, DC+/DC− ← Buck 1 5 V | Active-high, energize-to-RUN; xem mục Relay kill |
| RCEXL Opto Kill | 26 | Jack tín hiệu Opto Kill (S + G); Analyzer D1 khi thử bàn | `PIN_RCEXL_KILL`: 1500 µs khi RUNNING, 1000 µs còn lại; ngưỡng chưa xác minh |
| E-Stop | 27 | Nút thường hở về GND | INPUT_PULLUP; LOW = dừng |
| BAT | 34 | Mặc định: SIG/wiper biến trở; tùy chọn: điểm giữa cầu chia 100k/22k | Biến trở 3V3/GND (SIM) hoặc cầu chia khi `BATTERY_SENSE_DIVIDER=1`; ADC1 channel 6 |
| LED xanh ARMED | 25 | 220–330 Ω → anode; cathode → GND | Sáng ở ARMED |
| LED đỏ STOPPED | 32 | 220–330 Ω → anode; cathode → GND | Sáng khi STOPPED/failsafe |
| LED vàng RUNNING | 33 | 220–330 Ω → anode; cathode → GND | Sáng ở RUNNING |
| USB Serial | UART0 GPIO1/3 | USB bridge có sẵn | 115200; không thêm tải |

## Mỗi servo có ba dây

1. **Signal** → GPIO18 hoặc GPIO19.
2. **V+** → đầu dương buck/BEC riêng đúng điện áp servo. Ảnh ghi 6.0–7.4 V; đối chiếu nhãn/manual thật trước khi chỉnh buck.
3. **GND** → âm nguồn servo, có tham chiếu về GND điều khiển tại điểm phân phối phù hợp. Dòng lớn servo về nguồn qua dây nguồn của nó, không đi xuyên dây GND nhỏ/board ESP32.

Màu thường gặp: đỏ V+, nâu/đen GND, cam/vàng/trắng signal; **không xác định pinout chỉ bằng màu**. Kiểm tra connector/manual. Đo nguồn trước khi cắm. Không cấp LiPo 3S trực tiếp, không nuôi hai servo tải lớn từ 3V3/5V DevKit. Dòng stall cả hai servo và sụt áp thực quyết định nguồn, không chỉ nhãn 20 A trên buck.

Lần đầu tháo linkage/đòn truyền và hạn chế hành trình. Xung ga 0° hiện là **500 µs**, có thể ngoài dải servo thật; hiệu chuẩn giới hạn trước khi kéo cơ cấu. Cần hồi ga cơ khí phù hợp khi mất nguồn.

## Nguồn ESP32, ESC, pin và đánh lửa

- Thử tín hiệu: cấp DevKit bằng USB. Khi lắp xe có thể dùng buck 5 V riêng vào 5V/GND của **đúng board hỗ trợ**, sau khi đối chiếu board/đo nguồn. Không song song USB/5V/3V3; [DevKitC V4 quy định chọn một đường cấp](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/user_guide.html).
- ESC: xác minh connector signal/GND, mức 3.3 V, BEC, dải xung và mất tín hiệu. Không chập đầu dương BEC với đầu ra buck khác. Chọn một nguồn servo, cách điện đầu dương nguồn còn lại theo thiết kế.
- 3S đầy có thể 12.6 V. Mặc định GPIO34 **chỉ nối biến trở**, không nối pack/5 V trực tiếp. Đo pin thật cần cầu chia áp, lọc/bảo vệ và bật `BATTERY_SENSE_DIVIDER=1` (xem mục dưới); ở chế độ mặc định BAT không bảo vệ pin thật.
- RCEXL và đường nối tiếp điểm relay vào ignition chưa chốt nguồn, pinout, logic. GPIO21 chỉ điều khiển transistor, không cấp cuộn relay trực tiếp từ GPIO. Không nối tắt đầu đánh lửa xuống GND nếu chưa rõ DC/magneto và hướng dẫn hãng.
- Cần mạch dừng độc lập MCU. GPIO27 là E-Stop phần mềm; nút thường hở có thể không phát hiện đứt dây. Chưa tự đổi chân hoặc đổi loại tiếp điểm trong firmware.

## Đo áp pin 3S thật (GPIO34)

Mặc định firmware vẫn dùng biến trở thử bàn. Để đo pack thật: cầu chia **100 kΩ (pack+ → GPIO34) và 22 kΩ (GPIO34 → GND)**, tụ 100 nF từ GPIO34 xuống GND, rồi đặt `BATTERY_SENSE_DIVIDER` thành `1` trong `vehicle_config.h` (hoặc `-DBATTERY_SENSE_DIVIDER=1`). 12,6 V → 2,27 V, 9,9 V → 1,79 V. Firmware đọc mV đã hiệu chuẩn (`adc_cali`, line fitting), trung bình 16 mẫu (320 ms). Cổng ARM/RUN lúc nghỉ là 10,2 V; khi đang RUNNING chỉ STOP nếu trung bình dưới 9,6 V liên tục 500 ms (để sụt áp tải không gây STOP giả). Giá trị này là ước lượng, cần đo thực tế với pack và dây thật. Nếu hiệu chuẩn ADC không tạo được, firmware dùng thang danh định và độ chính xác kém hơn.

## Relay kill độc lập (GPIO21)

- Firmware: `PIN_KILL_RELAY = 21`, kích mức cao (`KILL_RELAY_ACTIVE_HIGH=1`). Cuộn hút chỉ được cấp khi vehicle ở **RUNNING**; ARMED, STOPPED, E-Stop, timeout, lỗi ADC/board đều hạ GPIO21 về LOW *trước* khi ghi PWM an toàn.
- Mạch đang dùng: module relay SRD-05VDC, jumper **H** (kích mức cao), IN ← GPIO21, **10 kΩ IN → GND** để relay nhả khi GPIO high-Z (boot/reset), DC+/DC− lấy Buck 1 5 V. Phải đo: module hút được với 3,3 V từ GPIO và nhả khi bấm EN. Phương án dự phòng nếu module không hút ở 3,3 V: driver NPN (1 kΩ base, 10 kΩ base → GND, diode 1N4007 song song cuộn).
- Tiếp điểm: đấu để *cắt khi nhả* (energize-to-RUN). ESP32 reset, treo, brownout hoặc mất nguồn → pin high-Z + pulldown → relay nhả → đường kill cắt. Chọn tiếp điểm theo loại ignition/ESC thật (chưa chốt trong repo).
- Phương án đang vẽ (CDI RCEXL, xem tab 6 artifact sơ đồ đấu dây): pin đánh lửa + → RCEXL Opto Kill → COM → NO → nguồn + CDI. Relay nhả hoặc Opto Kill cắt thì CDI mất điện. Không nối GND pin đánh lửa vào GND ESP32 (giữ cách ly quang). Ngưỡng xung Opto Kill (GPIO26 1000/1500 µs) chưa xác minh với module thật.
- Giới hạn: firmware chỉ điều khiển cuộn. Chưa kiểm chứng trên phần cứng, chưa đo dòng cuộn/thời gian nhả. GPIO26 (`PIN_RCEXL_KILL`) là lớp ngắt thứ hai qua Opto Kill, không phải relay; khi thử bàn có thể nối Analyzer D1 để xem xung.

## Khi nhiễu cao

Đặt ESP32/antenna và dây tín hiệu xa dây bugi/cao áp, cuộn đánh lửa, pha motor và buck. Đi signal cùng dây GND tham chiếu, giữ ngắn; tránh vòng dây lớn và dòng công suất chạy qua GND tín hiệu. GND/cách ly ignition theo đúng thiết bị, không nối tắt phần cách ly quang.

Chọn lọc nguồn, decoupling, bảo vệ và giao tiếp chịu nhiễu bằng sơ đồ/phép đo tại tải. Chưa chốt trị số RC tùy ý trên PWM/E-Stop; lọc quá mạnh có thể méo xung/trễ dừng. [Hướng dẫn Espressif](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/pcb-layout-design.html) nhấn mạnh nguồn, đường hồi GND và khoảng trống antenna; không thay cho đo EMI toàn xe.
