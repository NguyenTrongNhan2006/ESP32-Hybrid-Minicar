// Thông số và mô tả linh kiện. t: 'doc' lấy từ repo, 'ds' theo datasheet sản phẩm cùng loại, 'est' là đề xuất chưa chốt.
export const INFO={
engine:['est',null,['26 cc (25,4 cm³), đường kính × hành trình 34 × 28 mm, làm mát bằng quạt bánh đà','Các te, xi lanh và nắp máy phay CNC 6061-T6; lòng xi lanh mạ Nikasil hoặc ép sơ mi thép','Trục khuỷu 4140, thanh truyền 7075 hoặc thép rèn, piston hợp kim 4032, một xéc măng','Máy cùng cỡ trên thị trường: 1,82 kW tại 12500 vòng/phút, 1,6 Nm tại 9000, nặng 2,07 kg','Khởi động bằng giật dây, ly hợp ly tâm bám ở khoảng 6000 vòng/phút']],
motor:['doc','motor',['Surpass C3542, 1000 KV theo ảnh đấu dây trong repo','Datasheet cùng mã: tối đa 55 A, 0,039 Ω, 132 g, 7–15 V','ABOUT.md còn ghi 1250/1450 KV, cần đọc lại nhãn motor thật','Ăn khớp 18 : 40 với trục trung gian qua bạc đạn một chiều']],
trans:['est',null,['Trục trung gian nhận lực từ cả hai phía: bánh 64 răng của máy xăng, bánh 40 răng của motor','Bạc đạn một chiều trong bánh 40 răng: khi chạy xăng motor đứng yên, không phát điện ngược về ESC','Hệ quả: ESC không phanh và không lùi được xe','Bánh răng thép 20CrMo thấm carbon, trục 4140']],
gear:['est',null,['Vỏ 6061 phay CNC, chứa cặp bánh răng cuối 14 : 63 và vi sai','Tổng tỉ số truyền: máy xăng 18 : 1, motor điện 10 : 1']],
brake:['est',null,['Đĩa phanh trên trục trung gian, kéo bằng cáp từ servo ga, không thêm servo','Ga 0 % là bóp phanh, 12 % là nhả phanh và bướm ga vẫn đóng, trên 13 % mới mở ga','Chạy điện thì điện thoại giữ ga ở 12 % để nhả phanh','Không sửa firmware: STOP đưa servo ga về 0° nên xe tự phanh']],
susp:['est',null,['Bốn bánh treo độc lập, tay đòn kép, giảm chấn dầu và lò xo thép','Hành trình bánh khoảng ±24 mm, tần số riêng khoảng 2,7 Hz','Tay đòn 7075-T6 phay CNC, rô tuyn M5']],
steer:['est',null,['Hai bell crank, thanh kéo ngang và hai rô tuyn lái','Hình học Ackermann: bánh trong quay nhiều hơn bánh ngoài','STEER 45 đến 135 ứng với bánh dẫn hướng ±28°']],
shaft:['est',null,['Bán trục thép với khớp CV hai đầu, cho bánh sau lên xuống 24 mm mà vẫn truyền lực']],
frame:['est',null,['Tấm đáy 6061-T6 dày 5 mm, hai tháp giảm xóc 5 mm, hai vách dọc 4 mm','Phay CNC 2D từ phôi tấm, góc trong bo tối thiểu 3 mm','Gối tay đòn tháo được để chỉnh khoảng cách']],
hoop:['est',null,['Ống nhôm hoặc thép 10 mm uốn nguội, che nắp máy và bình xăng khi lật','Mang E-Stop ở điểm cao nhất, xa nắp máy nóng']],
exhaust:['est',null,['Cổ pô và bầu pô thép không gỉ, thổi ra phía sau bên phải','Nóng trên 200 °C, cách pin 3S và dây tín hiệu hơn 15 cm']],
tank:['est',null,['Bình nhựa chịu xăng khoảng 250 ml, xăng pha nhớt 25 : 1','Đặt trước bên phải, xa bugi và cổ pô']],
cord:['est',null,['Kéo khi xe đang RUNNING vì CDI chỉ có điện ở trạng thái này','Lúc đó ga 0 % nên phanh đang bóp, ly hợp chưa bám']],
lipo:['doc','lipo',['LiPo 3S 2200 mAh 45C, 11,1 V, đầy 12,6 V','Nguồn duy nhất cho ESC, servo và ESP32, thay cho cặp 3S + 2S trước đây','Chặn ARM khi dưới 10,2 V, dừng khi đang chạy dưới 9,6 V trong 500 ms']],
fuse:['doc',null,['Cầu chì và công tắc chính ngay sau XT60']],
esc:['doc','esc',['ESC xe 120 A hai chiều, trung tính 1500 µs','Firmware chỉ ra lệnh tiến, mặc định tối đa 1700 µs','Rút chân đỏ BEC khỏi jack tín hiệu']],
buck1:['doc','buck',['Hạ 3S xuống 5,05 V cho ESP32 và relay, qua diode Schottky']],
buck2:['doc','buck',['Hạ 3S xuống 6,9 V cho hai servo, giới hạn khoảng 8 A']],
esp:['doc','devkit',['ESP32 NodeMCU 38 chân trên đế mở rộng, phát Wi-Fi và trang điều khiển','control_task chạy 1 ms trên Core 1, timeout 500 ms, watchdog 1000 ms','Hộp kín ở góc trước trái, xa bugi khoảng 36 cm']],
servoS:['doc','servo',['DROYUKE 20 kg·cm, 4,8–7,4 V, GPIO18','Nguồn 6,9 V lấy thẳng từ Buck 2']],
servoG:['doc','servo',['DROYUKE 20 kg·cm, GPIO19','Một servo cho hai việc: bướm ga và phanh đĩa']],
relay:['doc','relay',['Chỉ hút khi RUNNING. ESP32 treo, reset hay mất nguồn là nhả','Tiếp điểm COM–NO nối tiếp nguồn dương của CDI']],
opto:['doc',null,['Lớp ngắt thứ hai, nối tiếp trước relay','1500 µs khi chạy, 1000 µs khi dừng; ngưỡng thật chưa xác minh']],
cdi:['doc',null,['Bộ đánh lửa RCEXL, cấp điện qua Opto Kill rồi relay','Dây cao áp bọc kim ra bugi loại R']],
ibat:['doc',null,['Diagram vẫn vẽ một pin nhỏ riêng cho CDI, không chung GND với pin 3S','Pin này không cấp cho ESP32, servo hay motor']],
div:['doc',null,['12,6 V xuống 2,27 V cho GPIO34, cần build BATTERY_SENSE_DIVIDER=1']],
estop:['doc',null,['Nút thường hở về GND, LOW là dừng','Nhả nút không tự chạy lại, phải ARM rồi RUN']],
led:['doc',null,['Đỏ STOPPED GPIO32, xanh ARMED GPIO25, vàng RUNNING GPIO33']],
ant:['doc',null,['Sơ đồ bố trí yêu cầu đưa anten lên cao, không để dưới kim loại','DevKit trong ảnh dùng anten trên mạch; muốn nối anten rời phải dùng module loại U có cổng IPEX']]};
export const ORDER=[['Nguồn lực',['engine','motor','trans','gear','brake','exhaust','tank','cord']],['Khung gầm',['frame','hoop','susp','steer','shaft']],['Điện',['lipo','fuse','esc','buck1','buck2','esp','servoS','servoG','relay','opto','cdi','ibat','div','estop','led','ant']]];
/* khối lượng ước tính (kg); khung và tay đòn tính từ diện tích tấm trong mô hình */
export const WEIGHT=m=>[['Máy xăng, pô, bình và 250 ml xăng',2.07+.38+.32],['Khung nhôm phay CNC',m['khung']/1000+.35],['Khung ống bảo vệ, cản',1.15],['Treo, lái, ngỗng trục',m['treo']/1000+1.95],['Bốn bánh',2.6],['Hộp số, bánh răng, trục, phanh',1.75],['Motor điện, ESC, pin 3S',.132+.22+.19],['ESP32, servo, buck, relay, CDI',.62],['Dây điện, ốc vít',.55]];
export const TWO=[['Nổ, giãn nở','Bugi đánh lửa, khí cháy đẩy piston xuống. Mặt dưới piston nén hoà khí trong các te.'],['Mở cửa thải','Piston đi qua cửa thải, khí cháy thoát ra pô.'],['Quét','Cửa quét mở, hoà khí từ các te tràn lên đẩy nốt khí thải.'],['Đóng cửa quét','Piston đi lên, cửa quét đã đóng, cửa thải sắp đóng.'],['Nén và hút','Piston nén hoà khí phía trên, đồng thời hút hoà khí mới vào các te qua cửa nạp.']];
export const ESPEC=[['Dung tích','25,4 cm³'],['Đường kính × hành trình','34 × 28 mm'],['Nhiên liệu','Xăng pha nhớt 25 : 1'],['Đánh lửa','CDI RCEXL, sớm khoảng 30°'],['Khởi động','Giật dây'],['Làm mát','Cánh nhôm, quạt bánh đà'],['Cầm chừng','khoảng 3000–4000 vòng/phút'],['Ly hợp bám','6000 vòng/phút'],['Công suất tham khảo','1,82 kW tại 12500 vòng/phút'],['Mô men tham khảo','1,60 Nm tại 9000 vòng/phút'],['Khối lượng tham khảo','2,07 kg']];
export const ECNC=[['Các te hai nửa','6061-T6, phay 3 trục, doa lỗ bạc đạn'],['Xi lanh và cánh tản nhiệt','6061-T6, phay cánh 1,7 mm bước 4,3 mm, lòng mạ Nikasil'],['Nắp máy','6061-T6, buồng cháy hình bán cầu'],['Trục khuỷu','Thép 4140, tiện và mài, ép chốt'],['Piston','Nhôm 4032, tiện, khe hở theo nhiệt']];
export const GPIO=[['STEER','18','Servo lái','µs'],['GAS','19','Servo ga và phanh','µs'],['ESC','23','ESC motor điện','µs'],['KILL','26','Opto Kill','µs'],['RELAY','21','Relay kill',''],['ESTOP','27','E-Stop',''],['BAT','34','Cầu chia áp','V'],['R','32','Đèn đỏ',''],['G','25','Đèn xanh',''],['Y','33','Đèn vàng','']];
