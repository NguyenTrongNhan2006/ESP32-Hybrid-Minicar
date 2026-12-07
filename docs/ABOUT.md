# About — phạm vi và mức xác nhận

Project điều khiển thử xe hybrid mini: hai servo lái/ga xăng, ESC BLDC, E-Stop, báo trạng thái và điện áp pin mô phỏng. Người dùng chọn C/ESP-IDF, điện thoại và timeout thử bàn 500 ms. Wokwi giữ yêu cầu gốc 5 giây.

## Vì sao dùng FreeRTOS?

ESP-IDF khởi động scheduler và gọi `app_main` trong main task; `app_main` tạo một `control_task` ghim Core 1 rồi trả về. Wi-Fi/HTTP chạy ở Core 0 trong các task của SDK. Project không tự thêm luồng riêng cho từng cơ cấu. [Espressif mô tả cơ chế này](https://docs.espressif.com/projects/esp-idf/en/release-v5.5/esp32/api-reference/system/freertos.html); API đã đối chiếu với SDK 6.0.2 cài tại máy.

**Chỉ `control_task` (Core 1) gọi FSM và ghi đích PWM.** HTTP đưa lệnh vào queue; Wi-Fi callback báo sự kiện; ISR E-Stop chỉ đặt cờ. HTTP đọc bản sao trạng thái có khóa ngắn. Cách này tránh cập nhật ga/ESC từ nhiều task, nhưng không biến Wi-Fi hay FreeRTOS thành hệ thống đã chứng nhận an toàn.

| Cơ chế | Đã triển khai | Giới hạn |
|---|---|---|
| Timeout | ≥500 ms từ lệnh hợp lệ cuối khi RUNNING; PING muộn không cứu timeout | Còn chờ task chạy, chu kỳ PWM và đáp ứng cơ khí |
| E-Stop | Mức LOW + chốt cạnh xuống; nhả không tự chạy | Chỉ chốt cạnh ISR quan sát được; MCU treo/mất điện cần kill độc lập |
| Watchdog | TWDT 1000 ms theo dõi `control_task` và hai idle task, panic/reset | Khác timeout 500 ms; LEDC có thể phát xung cũ tới reset nếu task treo; reset không tự chứng minh động cơ dừng |
| Serial | Parser chặt, 32 byte/lần, log TX không chờ | ASCII không CRC/xác thực; dùng USB thử bàn, chưa là bus chống nhiễu |
| Điện thoại | Một owner, sequence tăng, epoch đổi khi STOP; loại lệnh nằm queue >100 ms | Cần đo mất gói/độ trễ thực |
| Pin thấp | Median 3 lần đọc + trung bình trượt 16 mẫu (320 ms). Nghỉ: <10.2 V không cho ARM/RUN. Đang RUNNING: dừng khi trung bình <9.6 V liên tục 500 ms. Chế độ cầu chia 100k/22k + `adc_cali` là tùy chọn | Mặc định vẫn là biến trở mô phỏng; ngưỡng và nội trở pack là ước lượng, chưa đo trên pack thật |
| Slew | Lái/ga 4 µs/ms, ESC tăng 1 µs/ms (1500→1700 µs trong 200 ms); giảm ESC và STOP là tức thì | Giá trị chọn theo ước lượng, chưa hiệu chuẩn trên cơ cấu thật |
| Relay kill | GPIO21, energize-to-RUN: chỉ hút khi RUNNING, nhả ở mọi trạng thái khác và khi reset/treo (pin high-Z + pulldown) | Mới điều khiển cuộn; chưa kiểm chứng phần cứng, chưa chốt tiếp điểm vào ignition |
| Chẩn đoán reset | Log lý do reset và bộ đếm brownout/TWDT/panic trong RTC no-init | Chưa kiểm chứng RTC memory giữ được qua brownout thật |
| RCEXL | Test 1000/1500 µs GPIO26 | Chưa chứng minh ngắt đánh lửa |

## Đã kiểm tra trên máy

- C native: **8159 phép kiểm tra** controller (gồm vòng lặp dữ liệu/PWM), 14 kiểm tra chế độ cầu chia pin thật, 19 kiểm tra bộ đếm reset và median. Đây là phép kiểm tra, không phải số tình huống phần cứng.
- Arduino/Wokwi: **453 assertions** trên sketch thật với GPIO/ADC/Servo/Serial giả lập.
- Logic JavaScript giao diện và đối chiếu GPIO hai firmware.
- ESP-IDF 6.0.2 build ESP32; Arduino ESP32 build CI. Xem kết quả từng commit ở GitHub Actions.

Đã nạp và chạy firmware trên một DevKit ESP32 (boot, Wi-Fi SoftAP, log `STACK`, lệnh serial `ARM`). Chưa đo xung bằng logic analyzer, chưa thử relay, chưa đo pack thật, chưa đo nhiễu khi đánh lửa, chưa ghi VCD Wokwi tương tác cho bộ test. Không đánh dấu đủ điều kiện thi từ các kiểm tra phần mềm này.

## Phần cứng còn thiếu dữ liệu

Ảnh ghi servo >15 kg·cm, **6.0–7.4 V**, chưa có model/dòng stall. Pin 3S 2200 mAh 45C. Buck quảng cáo 300 W/20 A (liên tục 15 A), chưa đo tải/nhiệt. Motor có thông tin mâu thuẫn 1250/1450 KV. Relay có biến thể 5/12/24 V, High/Low; chưa biết board thật. Nhãn 30 A chưa chứng minh khả năng cắt tải DC/cảm ứng cụ thể.

Đã biết động cơ xăng 2 kỳ có đánh lửa; thiếu loại DC/magneto, model ESC và RCEXL. Repo chốt dây tín hiệu đã biết, đánh dấu nguồn/kill cần manual; không tự nối relay hay GPIO26 vào đánh lửa.
