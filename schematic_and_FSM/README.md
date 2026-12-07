# Sơ đồ hệ thống, FSM và flowchart

Bản SVG mở trực tiếp trên GitHub/trình duyệt, không cần Mermaid hay dịch vụ dựng hình. Sơ đồ được tạo từ firmware hiện tại; phần nguồn/ignition thiếu model được đánh dấu. [Bảng pinout và dây servo](../docs/PINOUT.md) là tài liệu đấu tín hiệu kèm theo.

## Sơ đồ nối dây (PDF)

Xuất từ artifact tương tác; ba PDF cũ (3S power, chân ESP32, bố trí) đã đồng bộ với bản đấu dây bằng ảnh (tab 6): ESC 120A 2 chiều dừng 1500 µs, relay SRD-05VDC GPIO21 (jumper H, 10 kΩ IN→GND) và RCEXL Opto Kill GPIO26 nối tiếp nguồn CDI qua COM–NO, module LED có điện trở sẵn, servo DROYUKE 20 kg, tín hiệu cắm thẳng hàng S/G của đế 38P.

| File | Nội dung |
|---|---|
| [wiring/wiring_esp32_pins.pdf](wiring/wiring_esp32_pins.pdf) | Nối dây từng chân ESP32 → module, kèm bảng chân và dòng code tham chiếu |
| [wiring/wiring_3S_power.pdf](wiring/wiring_3S_power.pdf) | Nguồn một pin 3S: ba rail (ESC, servo, logic), STAR GND, vùng cách ly kill |
| [wiring/placement_topdown.pdf](wiring/placement_topdown.pdf) | Bố trí đề xuất trên khung, nhìn từ trên xuống |
| [wiring/wiring_photo_parts.pdf](wiring/wiring_photo_parts.pdf) | **Đấu dây bằng ảnh linh kiện thật** (pin 3S, 2 buck, đế 38P + DevKit, 2 servo 20 kg, ESC 120A 2 chiều, motor C3542, relay SRD-05VDC, LED, E-Stop, cầu chia áp, RCEXL Opto Kill, CDI): hình, 12 bước đấu, bảng Fact/Suy luận/Giả định |
| [wiring/wiring_interactive.html](wiring/wiring_interactive.html) | Bản tương tác offline của cả 6 tab (tải về rồi mở bằng trình duyệt; tab 6 lọc được từng net) |

### Đấu dây bằng ảnh linh kiện thật

![Đấu dây bằng ảnh linh kiện thật](wiring/wiring_photo_parts.jpg)

Điểm phải làm trước khi cấp nguồn: rút chân đỏ BEC khỏi jack ESC (P23), không cắm cả jack servo vào S/V/G (chân V là 3.3 V), relay đặt jumper H, ESC 2 chiều dừng ở 1500 µs (neutral), cầu chia GPIO34 cần build `BATTERY_SENSE_DIVIDER=1`, không nối GND pin đánh lửa vào GND ESP32. Thứ tự vít relay, chân module LED và kiểu kill của CDI là minh họa: đọc nhãn trên linh kiện thật.

Các sơ đồ này là bản thiết kế, chưa kiểm chứng trên phần cứng. Giá trị có nhãn "giả định" là ước lượng, không phải số đo.

## FSM

![FSM STOPPED ARMED RUNNING](fsm.svg)

## Flowchart

![Luồng điều khiển một task](flowchart.svg)

## Các luồng và quyền cập nhật

![Task SDK, queue, ISR và main task](tasks.svg)

Tick 1 ms không bảo đảm mỗi vòng hoàn tất trong 1 ms. Timeout logic 500 ms còn cộng trễ lập lịch/PWM/cơ khí. TWDT 1000 ms không thay kill độc lập.

## Toàn hệ thống

![Nguồn và dây tín hiệu](system.svg)

GND ESP32/servo/ESC/analyzer cần tham chiếu đúng; dòng servo/motor đi riêng về phân phối. Không nối đầu ra buck/BEC song song. Không nối GPIO26 vào ignition chỉ vì thấy xung analyzer. Relay kill độc lập là GPIO21 (xem PINOUT.md), GPIO34 đo pin thật chỉ khi bật `BATTERY_SENSE_DIVIDER=1`; nguồn/cách ly ignition theo manual đúng model.

SVG được tạo bằng `node scripts/render-schematics.mjs`, không cần cài package. Nguồn vẽ là mã JS trong repo; mở từng SVG để phóng to hoặc in.
