# Kiểm thử trước khi cho xe chuyển động

**Chưa thực hiện trên xe thật.** Thử từng mức tải trên giá thử phù hợp, có người vận hành kill độc lập. Ghi model, dây nguồn, commit, điện thoại, khoảng cách và tải. Không tự tạo tia lửa cao áp/chập nguồn để thử nhiễu.

Timeout logic 500 ms còn cộng chờ task, chu kỳ PWM 20 ms và đáp ứng cơ khí. Chưa đo cực đại, **không cam kết xe dừng trong 500 ms**. TWDT 1000 ms là cơ chế riêng khi task treo.

| Ca | Thao tác / số đo | Kết quả cần đạt |
|---|---|---|
| Boot/reset | Analyzer 18/19/23/26 từ lúc cấp nguồn | Không có đích ga ngoài ý muốn; đo cả giai đoạn trước app |
| FSM | RUN chưa ARM; điều khiển lúc STOPPED/ARMED | Từ chối, giữ idle |
| Timeout | Lệnh hợp lệ mỗi 100 ms rồi ngừng, ghi mốc cuối và PWM | Logic ≥500 ms; đo độ trễ đầu ra, không tự chạy lại |
| Lệnh rác | Sai cú pháp, dòng tràn/binary/PING lặp sequence | Không gia hạn heartbeat/đổi đích |
| E-Stop | Nhấn giữ khi có ga; ARM/RUN khi giữ; nhả | Dừng; giữ chặn ARM/RUN; nhả không tự chạy |
| E-Stop ngắn | Bộ phát thử mức 3.3 V đúng giới hạn | Ghi xung ngắn nhất bắt được và trễ dừng |
| Đứt dây E-Stop | Chỉ thử bàn không công suất | Ghi hạn chế nút NO/pull-up: không bảo đảm phát hiện |
| BAT SIM | Qua ngưỡng 10.2 V ở nghỉ; ở RUNNING hạ xuống 9.6 V | Nghỉ: không ARM khi thấp. RUNNING: dừng sau 500 ms dưới 9.6 V; hồi cao không tự chạy |
| Cài đặt sân | `SET ESCMAX 1800` khi STOPPED rồi chạy; thử `SET` khi RUNNING; bấm EN | Xung ESC tối đa đổi theo; `SET` khi RUNNING bị REJECT; sau reset `CFG` về 1700 µs |
| ESC 2 chiều | Trước khi gắn motor: hiệu chuẩn neutral/điểm cuối ESC theo manual, rồi analyzer GPIO23 qua boot, STOP, timeout, E-Stop | GPIO23 luôn 1500 µs khi không RUNNING, không bao giờ dưới 1500 µs; motor không quay lùi/phanh khi STOP |
| Relay GPIO21 | LED hoặc analyzer trên GPIO21: ARM, RUN, STOP, timeout, E-Stop, reset (EN) | HIGH chỉ khi RUNNING; LOW ở mọi trạng thái khác, kể cả lúc boot |
| Slew | Analyzer GPIO18/19/23: kéo thanh lái/ga/ESC từ đầu này sang đầu kia | Xung đổi dần (lái/ga 4 µs/ms, ESC tăng 1 µs/ms); STOP nhảy ngay về đích dừng |
| Pin thật | Chỉ khi bật `BATTERY_SENSE_DIVIDER=1`: nguồn lab, so số firmware với đồng hồ vạn năng | Sai lệch ghi lại; sag tải không gây STOP giả ở trên 9.6 V |
| Reset | Bấm EN, rút cáp, thử brownout có kiểm soát | `RESET_LOG`: EN không tăng bộ đếm; brownout/TWDT/panic tăng đúng loại; rút nguồn đưa về 0 |
| Stack | Dùng giao diện điện thoại vài phút, đọc `STACK control_free_bytes` | Còn trống đủ rộng; nếu gần 0 thì tăng stack `control_task` |
| Serial | Gõ `ARM` bằng bộ gõ tiếng Anh; thử thêm ký tự có dấu | Lệnh ASCII hợp lệ được nhận; dòng có byte lạ bị `REJECT: bad line why=... hex=...` |
| Phone | Nhả RUN, pointer cancel, chuyển app, khóa màn hình | STOP/timeout, không phát lại ga cũ |
| Mất Wi-Fi | Tắt Wi-Fi/ra vùng phủ | Disconnect hoặc timeout; không tự ARM |
| HTTP chậm | Trì hoãn GET/POST có kiểm soát | Ngừng PING khi trạng thái cũ; timeout; queue không phát vô hạn |
| Hai nguồn | Phone ARM, Serial ESC/PING/STOP và ngược lại | ESC/PING từ nguồn khác bị từ chối; STOP có hiệu lực |
| Treo task | Bản thử riêng cách ly tải, watchdog/reset | Ghi PWM và ESC/ignition thực; reset không tự đồng nghĩa kill |
| Nguồn servo | Hai servo di chuyển với tải cho phép; đo Vservo/5V/3V3 tại tải | Không brownout/reset/ga ngoài ý muốn; xác minh nguồn và dây |
| Nhiễu BLDC | Tăng tải trong giới hạn thiết bị | Ghi PWM/nguồn/mất gói/reset; không chuyển động ngoài ý muốn |
| Nhiễu ignition | Sau khi chốt manual/mạch kill, vận hành bình thường có kiểm soát | Ghi như trên; kill tác dụng độc lập MCU/Wi-Fi |
| MCU mất nguồn | Mô hình thử an toàn | ESC/ignition/hồi ga về an toàn bằng phần cứng đã xác minh |

Đích dừng firmware: relay nhả (GPIO21 LOW), lái 90°, ga 0°, ESC 1500 µs (neutral), GPIO26 test 1000 µs, LED đỏ. Đo riêng thời gian ga đóng/động cơ ngừng lực. GPIO26 test không chứng minh ignition đã tắt.

| Commit / ca | Model & nguồn | Tải / vị trí dây | Max trễ PWM / nguồn min-max | Mất gói / reset | PASS/FAIL / file đo |
|---|---|---|---|---|---|
| Chưa đo | | | | | |

Khi BAT còn SIM, RCEXL còn test, relay kill chưa nối vào ignition và chưa được đo thì hệ thống vẫn là bản thử bàn. Cần manual ESC/servo/ignition và đo EMI toàn xe trước khi chốt cấu hình thi.
