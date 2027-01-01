# Mô phỏng 3D xe hybrid mini

Xe chạy một vòng 50 m bằng máy xăng 2 kỳ, chuyển an toàn sang điện, rồi chạy một vòng 50 m bằng motor BLDC. Phần điều khiển là chính `controller.c` trong repo, biên dịch sang JavaScript.

## Chạy

```sh
cd simulation
python serve.py
```

Mở địa chỉ hiện trong terminal. Không cần Internet, không cần cài gói.

## Nội dung

| Tab | Xem được gì |
|---|---|
| Chạy | Hai vòng tự động hoặc tự lái, điện thoại ảo, thử fail-safe, nhật ký có mốc thời gian |
| Xe | Lắp xong, tách cụm, khung gầm, truyền động; kích thước, khối lượng, 29 linh kiện |
| Máy xăng | Máy 26 cc cắt bổ, năm pha trong một vòng quay, thông số và vật liệu CNC |
| Điện | Một pin 3S chia ba đường nguồn, tín hiệu từng chân ESP32, chỉnh `SET ESCMAX` |

## Cái gì là thật, cái gì là mô phỏng

| Phần | Nguồn |
|---|---|
| FSM, timeout 500 ms, slew, lọc pin, lệnh `ARM/RUN/STEER/GAS/ESC/SET` | `firmware/esp-idf/main/src/controller.c`, không sửa, build với `BATTERY_SENSE_DIVIDER=1` |
| Hàng đợi lệnh, epoch, sequence, tuổi lệnh 100 ms | Viết lại bằng JS theo `phone.c` |
| PING 100 ms, huỷ request sau 250 ms, nhả RUN là STOP | Viết lại bằng JS theo `web.html` |
| Chân GPIO, nguồn 3S, relay, Opto Kill, CDI | `docs/PINOUT.md` và `schematic_and_FSM/wiring/` |
| Kích thước khung, khối lượng, tỉ số truyền, phanh, treo | **Estimated**, repo chưa chốt |
| Đặc tính máy xăng | Tham khảo máy Zenoah G260RC 34 × 28 mm |
| Motor | Theo datasheet Surpass C3542 1000 KV |
| Quãng dừng, nhiễu Wi-Fi, thời gian một vòng | Kết quả mô phỏng, không phải số đo |

Chuỗi chuyển xăng sang điện và phanh đĩa ghép servo ga là đề xuất, chưa có trong firmware hay BOM.

## Khi sửa firmware

Chạy `firmware-sim/build.sh` để biên dịch lại `controller.c` thành `src/fwcore.js`. `shim.c` chỉ giả lập các hàm trong `board.h`.

## Cấu trúc

- `src/esp.js`, `src/phone.js`: ESP32 và điện thoại.
- `src/phys.js`: máy xăng, ly hợp, motor, pin, xe.
- `src/ops.js`: người lái tự động, hai vòng, fail-safe.
- `src/car.js`, `src/engine.js`: hình học xe và máy, đơn vị cm.
- `src/view.js`, `src/ui.js`, `src/data.js`: góc nhìn, bảng, dữ liệu linh kiện.

Thêm `?debug` vào địa chỉ để có biến `__a` trong console.
