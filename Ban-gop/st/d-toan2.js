/* Sổ tay Toán 2 – nội dung tự biên soạn, bám mục lục SGK Toán 2 (Kết nối tri thức với cuộc sống); chỉ dùng tên bài để đối chiếu. */
SOTAY_TOAN({grade:2,key:'sotay-toan2',title:'Sổ tay Toán 2',sub:'Kết nối tri thức với cuộc sống',read:false,nq:10,loi:'Chọn một hòn đảo, đọc thẻ kiến thức rồi luyện tập nhé!',cd:[
['Ôn tập và bổ sung','t5w01','Tập một',[
 [1,'Ôn tập các số đến 100',[
  ['Chục và đơn vị','<p>Số <b>78</b> gồm <b>7 chục</b> và <b>8 đơn vị</b>. Ta viết: 78 = 70 + 8.</p><p>Số lớn nhất có hai chữ số là 99. Số bé nhất có hai chữ số là 10.</p>',{k:'pv',t:7,o:8}]],
  [['chucDonVi',{}],['docSo',{}],['vietSo',{}],['soSanh',{min:10,max:100}],['xepThuTu',{min:10,max:100}]]],
 [2,'Tia số. Số liền trước, số liền sau',[
  ['Tia số','<p>Trên <b>tia số</b>, các số được xếp theo thứ tự từ bé đến lớn. Số ở <b>bên trái</b> bé hơn số ở <b>bên phải</b>.</p>',{k:'nl',from:0,to:10,step:1}],
  ['Số liền trước, số liền sau','<p><b>Số liền trước</b> của 15 là 14 (bớt đi 1).</p><p><b>Số liền sau</b> của 15 là 16 (thêm 1).</p>',{k:'nl',from:10,to:20,step:1,mark:[15]}]],
  [['tiaSo',{max:100}],['lienTruocSau',{max:99}]]],
 [3,'Các thành phần của phép cộng, phép trừ',[
  ['Tên gọi trong phép cộng','<p>Trong phép cộng <b>14 + 5 = 19</b>:</p><ul><li>14 và 5 là các <b>số hạng</b>.</li><li>19 là <b>tổng</b>. (14 + 5 cũng gọi là tổng.)</li></ul>'],
  ['Tên gọi trong phép trừ','<p>Trong phép trừ <b>19 − 5 = 14</b>:</p><ul><li>19 là <b>số bị trừ</b>.</li><li>5 là <b>số trừ</b>.</li><li>14 là <b>hiệu</b>. (19 − 5 cũng gọi là hiệu.)</li></ul>']],
  [['tenGoiCongTru',{}]]],
 [4,'Hơn, kém nhau bao nhiêu',[
  ['Tìm phần hơn, phần kém','<p>Mai có 8 cái kẹo, Nam có 5 cái kẹo. Mai <b>hơn</b> Nam mấy cái?</p><p>Ta lấy số lớn <b>trừ</b> số bé: 8 − 5 = 3.</p><p>Mai hơn Nam 3 cái kẹo. Cũng có nghĩa là: Nam <b>kém</b> Mai 3 cái kẹo.</p>',{k:'objs2',a:{e:'🍬',n:8},b:{e:'🍬',n:5},la:'Mai',lb:'Nam'}]],
  [['honKem',{}],['honKem',{max:100}]]],
 [5,'Ôn tập phép cộng, phép trừ (không nhớ) trong phạm vi 100',[
  ['Đặt tính thẳng cột','<p>Viết các chữ số cùng hàng <b>thẳng cột</b> với nhau, rồi tính từ <b>phải sang trái</b>: hàng đơn vị trước, hàng chục sau.</p>',{k:'vert',a:43,b:25,op:'+',r:68}]],
  [['tinh',{kind:'c22'}],['tinh',{kind:'t22'}],['tinh',{kind:'c21'}],['tinh',{kind:'t21'}]]],
 [6,'Luyện tập chung',[],[],[1,5]]]],
['Phép cộng, phép trừ trong phạm vi 20','t3w02','Tập một',[
 [7,'Phép cộng (qua 10) trong phạm vi 20',[
  ['Tách để được 10','<p>Tính 9 + 5:</p><ul><li>Tách 5 = 1 + 4.</li><li>9 + 1 = 10.</li><li>10 + 4 = 14.</li></ul><p>Vậy <b>9 + 5 = 14</b>.</p>',{k:'tf',n:9,n2:5}],
  ['Đếm thêm','<p>Tính 8 + 3: đếm tiếp từ 8 thêm 3 bước: <b>9, 10, 11</b>.</p><p>Vậy 8 + 3 = 11.</p>',{k:'nl',from:5,to:15,step:1,jump:[8,11]}]],
  [['tinh',{kind:'c20q'}]]],
 [8,'Bảng cộng (qua 10)',[
  ['Bảng cộng qua 10','<p>9 + 2 = 11 &nbsp;·&nbsp; 9 + 3 = 12 &nbsp;·&nbsp; … &nbsp;·&nbsp; 9 + 9 = 18</p><p>8 + 3 = 11 &nbsp;·&nbsp; 8 + 4 = 12 &nbsp;·&nbsp; … &nbsp;·&nbsp; 8 + 8 = 16</p><p>7 + 4 = 11 &nbsp;·&nbsp; 7 + 5 = 12 &nbsp;·&nbsp; 6 + 5 = 11 &nbsp;·&nbsp; 6 + 6 = 12</p><p>Đổi chỗ hai số hạng thì tổng không đổi: 3 + 9 = 9 + 3.</p>']],
  [['tinh',{kind:'c20q'}],['dienSo',{kind:'c20q'}],['phepTinhDung',{max:20}]]],
 [9,'Bài toán về thêm, bớt một số đơn vị',[
  ['Thêm thì cộng, bớt thì trừ','<p>Có 9 bông hoa, cắm <b>thêm</b> 4 bông. Có tất cả: 9 + 4 = 13 (bông).</p><p>Có 12 quả trứng, dùng <b>bớt</b> 5 quả. Còn lại: 12 − 5 = 7 (quả).</p>'],
  ['Trình bày bài giải','<p>Bài giải gồm 3 phần:</p><ul><li><b>Câu lời giải</b>: trả lời câu hỏi của bài.</li><li><b>Phép tính</b>, có ghi đơn vị trong ngoặc.</li><li><b>Đáp số</b>.</li></ul>']],
  [['loiVan',{kind:'c20q'}],['loiVan',{kind:'t20q'}]]],
 [10,'Luyện tập chung',[],[],[7,9]],
 [11,'Phép trừ (qua 10) trong phạm vi 20',[
  ['Tách để trừ về 10','<p>Tính 13 − 5:</p><ul><li>Tách 5 = 3 + 2.</li><li>13 − 3 = 10.</li><li>10 − 2 = 8.</li></ul><p>Vậy <b>13 − 5 = 8</b>.</p>',{k:'nl',from:5,to:15,step:1,jump:[13,8]}]],
  [['tinh',{kind:'t20q'}]]],
 [12,'Bảng trừ (qua 10)',[
  ['Dùng bảng cộng để trừ','<p>Vì <b>7 + 5 = 12</b> nên 12 − 7 = 5 và 12 − 5 = 7.</p><p>11 − 2 = 9 &nbsp;·&nbsp; 11 − 3 = 8 &nbsp;·&nbsp; … &nbsp;·&nbsp; 11 − 9 = 2</p><p>18 − 9 = 9 &nbsp;·&nbsp; 17 − 8 = 9 &nbsp;·&nbsp; 16 − 7 = 9 &nbsp;·&nbsp; 15 − 6 = 9</p>']],
  [['tinh',{kind:'t20q'}],['dienSo',{kind:'t20q'}],['tinhDay',{max:20}]]],
 [13,'Bài toán về nhiều hơn, ít hơn một số đơn vị',[
  ['Nhiều hơn thì cộng, ít hơn thì trừ','<p>Tổ 1 có 8 bạn. Tổ 2 <b>nhiều hơn</b> tổ 1 là 3 bạn. Tổ 2 có: 8 + 3 = 11 (bạn).</p><p>Lan có 14 quyển vở. Hà có <b>ít hơn</b> Lan 5 quyển. Hà có: 14 − 5 = 9 (quyển).</p>',{k:'seg3',mode:'more',a:8,b:3,lb:['Tổ 1','Tổ 2']}]],
  [['nhieuHonItHon',{}]]],
 [14,'Luyện tập chung',[],[],[11,13]]]],
['Làm quen với khối lượng, dung tích','t3w07','Tập một',[
 [15,'Ki-lô-gam',[
  ['Nặng hơn, nhẹ hơn','<p>Trên cân đĩa, bên nào <b>thấp xuống</b> thì bên đó <b>nặng hơn</b>. Hai đĩa cân ngang nhau thì hai bên <b>nặng bằng nhau</b>.</p><p>Quả dưa dưới đây nặng bằng hai quả cân: 2 kg + 1 kg = 3 kg.</p>',{k:'bal',e:'🍉',ws:[2,1]}],
  ['Ki-lô-gam','<p><b>Ki-lô-gam</b> là một đơn vị đo khối lượng, viết tắt là <b>kg</b>.</p><p>Một túi đường, một túi muối thường nặng 1 kg.</p><p>Em có thể cộng, trừ các số đo cùng đơn vị: 5 kg + 3 kg = 8 kg.</p>',{k:'scale',kg:3,max:10,e:'🍍'}]],
  [['kg',{}],['tinhDonVi',{u:'kg',kind:'c22n',topic:'Ki-lô-gam'}]]],
 [16,'Lít',[
  ['Lít','<p><b>Lít</b> là một đơn vị đo dung tích (sức chứa), viết tắt là <b>l</b>.</p><p>Chai nước lớn thường chứa khoảng 1 lít nước.</p><p>3 l + 5 l = 8 l.</p>',{k:'jug',ls:[3,5],op:'+'}]],
  [['lit',{}],['tinhDonVi',{u:'l',kind:'t22n',topic:'Lít'}]]],
 [17,'Thực hành và trải nghiệm với các đơn vị ki-lô-gam, lít',[
  ['Cân và đong','<p>Muốn biết vật nặng bao nhiêu, em dùng <b>cân</b> rồi đọc số mà kim chỉ.</p><p>Muốn biết bình chứa bao nhiêu nước, em dùng <b>ca 1 lít</b> để đong.</p>',{k:'scale',kg:5,max:10,e:'🎒'}]],
  [['kg',{}],['lit',{}]]],
 [18,'Luyện tập chung',[],[],[15,17]]]],
['Phép cộng, phép trừ (có nhớ) trong phạm vi 100','t4w02','Tập một',[
 [19,'Phép cộng (có nhớ) số có hai chữ số với số có một chữ số',[
  ['Cộng có nhớ','<p>Tính 35 + 7:</p><ul><li>5 cộng 7 bằng 12, <b>viết 2 nhớ 1</b>.</li><li>3 thêm 1 bằng 4, viết 4.</li></ul><p>Vậy <b>35 + 7 = 42</b>.</p>',{k:'vert',a:35,b:7,op:'+',r:42}]],
  [['tinh',{kind:'c21n'}]]],
 [20,'Phép cộng (có nhớ) số có hai chữ số với số có hai chữ số',[
  ['Nhớ sang hàng chục','<p>Tính 36 + 57:</p><ul><li>6 cộng 7 bằng 13, <b>viết 3 nhớ 1</b>.</li><li>3 cộng 5 bằng 8, thêm 1 bằng 9, viết 9.</li></ul><p>Vậy <b>36 + 57 = 93</b>.</p>',{k:'vert',a:36,b:57,op:'+',r:93}]],
  [['tinh',{kind:'c22n'}]]],
 [21,'Luyện tập chung',[],[['loiVan',{kind:'c22n'}]],[19,20]],
 [22,'Phép trừ (có nhớ) số có hai chữ số cho số có một chữ số',[
  ['Trừ có nhớ','<p>Tính 42 − 5:</p><ul><li>2 không trừ được 5, lấy <b>12 trừ 5 bằng 7</b>, viết 7 nhớ 1.</li><li>4 trừ 1 bằng 3, viết 3.</li></ul><p>Vậy <b>42 − 5 = 37</b>.</p>',{k:'vert',a:42,b:5,op:'−',r:37}]],
  [['tinh',{kind:'t21n'}]]],
 [23,'Phép trừ (có nhớ) số có hai chữ số cho số có hai chữ số',[
  ['Mượn 1 chục','<p>Tính 63 − 28:</p><ul><li>3 không trừ được 8, lấy <b>13 trừ 8 bằng 5</b>, viết 5 nhớ 1.</li><li>2 thêm 1 bằng 3; 6 trừ 3 bằng 3, viết 3.</li></ul><p>Vậy <b>63 − 28 = 35</b>.</p>',{k:'vert',a:63,b:28,op:'−',r:35}]],
  [['tinh',{kind:'t22n'}]]],
 [24,'Luyện tập chung',[],[['loiVan',{kind:'t22n'}]],[22,23]]]],
['Làm quen với hình phẳng','t5w04','Tập một',[
 [25,'Điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng',[
  ['Điểm, đoạn thẳng, đường thẳng','<p><b>Điểm</b> là một dấu chấm, đặt tên bằng chữ in hoa: A, B, C.</p><p><b>Đoạn thẳng</b> nối hai điểm, có hai đầu.</p><p><b>Đường thẳng</b> kéo dài mãi về hai phía. <b>Đường cong</b> thì uốn lượn.</p>',{k:'geos',items:['seg','line','curve'],names:['đoạn thẳng','đường thẳng','đường cong']}],
  ['Ba điểm thẳng hàng','<p>Ba điểm cùng nằm trên <b>một đường thẳng</b> là ba điểm thẳng hàng.</p><p>Ở hình dưới: A, B, C thẳng hàng. Em có thể đặt thước để kiểm tra.</p>',{k:'pts',pts:[[40,120,'A'],[150,85,'B'],[260,50,'C'],[205,135,'D']],segs:[[0,2]],h:160}]],
  [['duong',{}],['thangHang',{}]]],
 [26,'Đường gấp khúc. Hình tứ giác',[
  ['Đường gấp khúc','<p><b>Đường gấp khúc</b> gồm nhiều đoạn thẳng nối tiếp nhau.</p><p><b>Độ dài đường gấp khúc</b> bằng <b>tổng độ dài</b> các đoạn thẳng của nó: 3 cm + 4 cm + 2 cm = 9 cm.</p>',{k:'line',sides:[3,4,2],u:'cm'}],
  ['Hình tứ giác','<p><b>Hình tứ giác</b> có <b>4 cạnh</b> và 4 đỉnh.</p><p>Hình vuông và hình chữ nhật cũng là hình tứ giác.</p>',{k:'shapes',items:['quad','quad2','rect','sq'],num:false}]],
  [['gapKhuc',{}],['tuGiac',{}]]],
 [27,'Thực hành gấp, cắt, ghép, xếp hình. Vẽ đoạn thẳng',[
  ['Vẽ đoạn thẳng có độ dài cho trước','<p>Vẽ đoạn thẳng AB dài 5 cm:</p><ul><li>Đặt thước, chấm điểm A ở <b>vạch 0</b>.</li><li>Chấm điểm B ở <b>vạch 5</b>.</li><li>Nối A với B theo mép thước.</li></ul>',{k:'ruler',len:5,max:10}]],
  [['doCm',{}],['gapKhuc',{}],['demHinh',{}]]],
 [28,'Luyện tập chung',[],[],[25,27]]]],
['Ngày – giờ, giờ – phút, ngày – tháng','t3w08','Tập một',[
 [29,'Ngày – giờ, giờ – phút',[
  ['Một ngày có 24 giờ','<p>Một ngày có <b>24 giờ</b>, tính từ 12 giờ đêm hôm trước đến 12 giờ đêm hôm sau.</p><p>1 giờ chiều còn gọi là <b>13 giờ</b>, 5 giờ chiều là <b>17 giờ</b>, 8 giờ tối là <b>20 giờ</b>.</p>'],
  ['Giờ và phút','<p><b>1 giờ = 60 phút.</b></p><p>Kim dài chỉ số 3 là <b>15 phút</b>, chỉ số 6 là <b>30 phút</b> (còn gọi là “rưỡi”).</p><p>Đồng hồ dưới đây chỉ <b>8 giờ 30 phút</b>, hay 8 giờ rưỡi.</p>',{k:'clock',h:8,m:30}]],
  [['gioPhut',{}],['doiGio',{}]]],
 [30,'Ngày – tháng',[
  ['Xem lịch tháng','<p>Tờ lịch tháng cho biết các ngày trong tháng và mỗi ngày là thứ mấy.</p><p>Tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12.</p><p>Tháng có 30 ngày: 4, 6, 9, 11. Tháng 2 có 28 hoặc 29 ngày.</p>',{k:'cal',title:'Tháng 5',days:31,start:3}]],
  [['lichThang',{}],['soNgayThang',{}]]],
 [31,'Thực hành và trải nghiệm xem đồng hồ, xem lịch',[
  ['Giờ nào việc nấy','<p>Em xem đồng hồ để biết lúc nào đi học, lúc nào đi ngủ.</p><p>Em xem lịch để biết sinh nhật, ngày lễ rơi vào thứ mấy.</p><p>Đồng hồ dưới đây chỉ <b>7 giờ 15 phút</b>.</p>',{k:'clock',h:7,m:15}]],
  [['gioPhut',{}],['lichThang',{}],['ngayTuan',{}]]],
 [32,'Luyện tập chung',[],[],[29,31]]]],
['Ôn tập học kì 1','t4w09','Tập một',[
 [33,'Ôn tập phép cộng, phép trừ trong phạm vi 20, 100',[],[],[[7,8],[11,12],[19,20],[22,23]]],
 [34,'Ôn tập hình phẳng',[],[],[25,27]],
 [35,'Ôn tập đo lường',[],[],[[15,17],[29,31]]],
 [36,'Ôn tập chung',[],[],[1,31]]]],
['Phép nhân, phép chia','t4w03','Tập hai',[
 [37,'Phép nhân',[
  ['Cộng nhiều số bằng nhau','<p>Mỗi đĩa có 2 quả cam, có 4 đĩa như thế. 2 được lấy <b>4 lần</b>:</p><p>2 + 2 + 2 + 2 = 8, ta viết <b>2 × 4 = 8</b>.</p><p>Đọc là: hai nhân bốn bằng tám. Dấu <b>×</b> là dấu nhân.</p>',{k:'groups',g:4,n:2,e:'🍊'}]],
  [['yNghiaNhan',{}]]],
 [38,'Thừa số, tích',[
  ['Tên gọi trong phép nhân','<p>Trong phép nhân <b>2 × 5 = 10</b>:</p><ul><li>2 và 5 là các <b>thừa số</b>.</li><li>10 là <b>tích</b>. (2 × 5 cũng gọi là tích.)</li></ul>']],
  [['tenGoiNhanChia',{only:'nhan'}],['yNghiaNhan',{}]]],
 [39,'Bảng nhân 2',[
  ['Bảng nhân 2','<p>2 × 1 = 2 &nbsp;·&nbsp; 2 × 2 = 4 &nbsp;·&nbsp; 2 × 3 = 6 &nbsp;·&nbsp; 2 × 4 = 8 &nbsp;·&nbsp; 2 × 5 = 10</p><p>2 × 6 = 12 &nbsp;·&nbsp; 2 × 7 = 14 &nbsp;·&nbsp; 2 × 8 = 16 &nbsp;·&nbsp; 2 × 9 = 18 &nbsp;·&nbsp; 2 × 10 = 20</p><p>Mẹo: mỗi lần thêm 2. Đếm cách 2: 2, 4, 6, 8, 10, …</p>',{k:'nl',from:0,to:20,step:2}]],
  [['bangNhan',{t:[2]}],['dayso',{step:2,max:20,align:1}]]],
 [40,'Bảng nhân 5',[
  ['Bảng nhân 5','<p>5 × 1 = 5 &nbsp;·&nbsp; 5 × 2 = 10 &nbsp;·&nbsp; 5 × 3 = 15 &nbsp;·&nbsp; 5 × 4 = 20 &nbsp;·&nbsp; 5 × 5 = 25</p><p>5 × 6 = 30 &nbsp;·&nbsp; 5 × 7 = 35 &nbsp;·&nbsp; 5 × 8 = 40 &nbsp;·&nbsp; 5 × 9 = 45 &nbsp;·&nbsp; 5 × 10 = 50</p><p>Mẹo: các tích trong bảng nhân 5 có chữ số cuối là <b>0 hoặc 5</b>.</p>',{k:'nl',from:0,to:50,step:5}]],
  [['bangNhan',{t:[5]}],['dayso',{step:5,max:50,align:1}]]],
 [41,'Phép chia',[
  ['Chia đều','<p>Có 6 cái bánh, chia đều cho 2 bạn. Mỗi bạn được 3 cái.</p><p>Ta viết <b>6 : 2 = 3</b>, đọc là: sáu chia hai bằng ba. Dấu <b>:</b> là dấu chia.</p><p>Từ phép nhân 2 × 3 = 6 ta có hai phép chia: 6 : 2 = 3 và 6 : 3 = 2.</p>',{k:'groups',g:2,n:3,e:'🍪'}]],
  [['yNghiaChia',{}]]],
 [42,'Số bị chia, số chia, thương',[
  ['Tên gọi trong phép chia','<p>Trong phép chia <b>10 : 2 = 5</b>:</p><ul><li>10 là <b>số bị chia</b>.</li><li>2 là <b>số chia</b>.</li><li>5 là <b>thương</b>. (10 : 2 cũng gọi là thương.)</li></ul>']],
  [['tenGoiNhanChia',{only:'chia'}],['yNghiaChia',{}]]],
 [43,'Bảng chia 2',[
  ['Bảng chia 2','<p>2 : 2 = 1 &nbsp;·&nbsp; 4 : 2 = 2 &nbsp;·&nbsp; 6 : 2 = 3 &nbsp;·&nbsp; 8 : 2 = 4 &nbsp;·&nbsp; 10 : 2 = 5</p><p>12 : 2 = 6 &nbsp;·&nbsp; 14 : 2 = 7 &nbsp;·&nbsp; 16 : 2 = 8 &nbsp;·&nbsp; 18 : 2 = 9 &nbsp;·&nbsp; 20 : 2 = 10</p><p>Mẹo: dựa vào bảng nhân 2. Vì 2 × 7 = 14 nên 14 : 2 = 7.</p>']],
  [['bangChia',{t:[2]}],['bangNhan',{t:[2]}]]],
 [44,'Bảng chia 5',[
  ['Bảng chia 5','<p>5 : 5 = 1 &nbsp;·&nbsp; 10 : 5 = 2 &nbsp;·&nbsp; 15 : 5 = 3 &nbsp;·&nbsp; 20 : 5 = 4 &nbsp;·&nbsp; 25 : 5 = 5</p><p>30 : 5 = 6 &nbsp;·&nbsp; 35 : 5 = 7 &nbsp;·&nbsp; 40 : 5 = 8 &nbsp;·&nbsp; 45 : 5 = 9 &nbsp;·&nbsp; 50 : 5 = 10</p><p>Mẹo: dựa vào bảng nhân 5. Vì 5 × 6 = 30 nên 30 : 5 = 6.</p>']],
  [['bangChia',{t:[5]}],['bangNhan',{t:[5]}]]],
 [45,'Luyện tập chung',[],[['loiVanNhanChia',{}]],[37,44]]]],
['Làm quen với hình khối','t5w08','Tập hai',[
 [46,'Khối trụ, khối cầu',[
  ['Khối trụ, khối cầu','<p><b>Khối trụ</b>: giống hộp sữa đặc, lon nước. Hai đầu là hai hình tròn bằng nhau.</p><p><b>Khối cầu</b>: giống quả bóng, viên bi. Lăn được theo mọi phía.</p>',{k:'solids',items:['cyl','sph']}]],
  [['khoi',{set:['cube','box','cyl','sph']}],['doVatKhoi',{set:['cube','box','cyl','sph']}]]],
 [47,'Luyện tập chung',[],[],[46,46]]]],
['Các số trong phạm vi 1000','t4w01','Tập hai',[
 [48,'Đơn vị, chục, trăm, nghìn',[
  ['Đơn vị, chục, trăm, nghìn','<p>10 đơn vị = <b>1 chục</b>.</p><p>10 chục = <b>1 trăm</b> (100).</p><p>10 trăm = <b>1 nghìn</b> (1000).</p>',{k:'pv',h:1,t:1,o:1,cap:false}]],
  [['doiHang',{}],['tronChuc',{tram:1}],['tronChuc',{}],['dayso',{step:100,max:900,align:1}]]],
 [49,'Các số tròn trăm, tròn chục',[
  ['Số tròn trăm, số tròn chục','<p><b>Số tròn trăm</b>: 100, 200, 300, …, 900. Hai chữ số cuối đều là 0.</p><p><b>Số tròn chục</b>: 10, 20, …, 110, 120, … Chữ số cuối là 0.</p><p>Số tròn trăm cũng là số tròn chục.</p>',{k:'pv',h:3,t:0,o:0}]],
  [['tronChuc',{}],['tronChuc',{tram:1}],['dayso',{step:10,max:100,align:1}]]],
 [50,'So sánh các số tròn trăm, tròn chục',[
  ['So sánh số tròn trăm, tròn chục','<p>Số tròn trăm nào có <b>số trăm lớn hơn</b> thì lớn hơn: 500 &gt; 300.</p><p>Với số tròn chục có ba chữ số: so sánh số trăm trước, rồi đến số chục: 240 &lt; 270.</p>',{k:'cmp',a:500,b:300}]],
  [['soSanh',{min:100,max:1000,step:100,topic:'So sánh số tròn trăm'}],['soSanh',{min:100,max:1000,step:10,topic:'So sánh số tròn chục'}]]],
 [51,'Số có ba chữ số',[
  ['Trăm, chục, đơn vị','<p>Số <b>243</b> gồm <b>2 trăm, 4 chục, 3 đơn vị</b>. Đọc là: hai trăm bốn mươi ba.</p><p>Chú ý cách đọc:</p><p>205: hai trăm <b>linh</b> năm &nbsp;·&nbsp; 215: hai trăm mười lăm &nbsp;·&nbsp; 241: hai trăm bốn mươi <b>mốt</b></p>',{k:'pv',h:2,t:4,o:3}]],
  [['tramChucDonVi',{}],['docSo',{min:100,max:999}],['vietSo',{min:100,max:999}]]],
 [52,'Viết số thành tổng các trăm, chục, đơn vị',[
  ['Viết số thành tổng','<p>357 = <b>300 + 50 + 7</b></p><p>408 = 400 + 8 &nbsp;·&nbsp; 690 = 600 + 90</p>',{k:'pv',h:3,t:5,o:7}]],
  [['vietTong',{}]]],
 [53,'So sánh các số có ba chữ số',[
  ['So sánh từ hàng trăm','<p>So sánh lần lượt: <b>hàng trăm</b> → <b>hàng chục</b> → <b>hàng đơn vị</b>.</p><p>425 &gt; 398 vì 4 trăm lớn hơn 3 trăm.</p><p>352 &lt; 361 vì cùng 3 trăm, 5 chục bé hơn 6 chục.</p>',{k:'cmp',a:352,b:361}]],
  [['soSanh',{min:100,max:1000}],['lonNhat',{min:100,max:999}],['xepThuTu',{min:100,max:999}],['lienTruocSau',{min:100,max:999}]]],
 [54,'Luyện tập chung',[],[],[48,53]]]],
['Độ dài và đơn vị đo độ dài. Tiền Việt Nam','t5w09','Tập hai',[
 [55,'Đề-xi-mét. Mét. Ki-lô-mét',[
  ['Đề-xi-mét, mét','<p><b>1 dm = 10 cm.</b> Một gang tay của em dài khoảng 1 dm.</p><p><b>1 m = 10 dm = 100 cm.</b> Một sải tay của em dài khoảng 1 m.</p>'],
  ['Ki-lô-mét','<p><b>1 km = 1000 m.</b></p><p>Ki-lô-mét dùng để đo quãng đường dài, ví dụ quãng đường giữa hai tỉnh.</p>']],
  [['doiDoDai',{}],['chonDonVi',{}],['tinhDonVi',{u:'dm',kind:'c22',topic:'Đề-xi-mét, mét, ki-lô-mét'}],['tinhDonVi',{u:'m',kind:'t22n',topic:'Đề-xi-mét, mét, ki-lô-mét'}]]],
 [56,'Giới thiệu tiền Việt Nam',[
  ['Tiền Việt Nam','<p>Đơn vị tiền Việt Nam là <b>đồng</b>.</p><p>Em làm quen với các tờ tiền: 100 đồng, 200 đồng, 500 đồng, 1000 đồng.</p>',{k:'money',notes:[100,200,500,1000]}]],
  [['tien',{}]]],
 [57,'Thực hành và trải nghiệm đo độ dài',[
  ['Chọn đơn vị đo phù hợp','<p>Vật nhỏ (bút chì, quyển vở): đo bằng <b>cm</b>.</p><p>Bàn học, bảng lớp: đo bằng <b>dm</b> hoặc <b>m</b>.</p><p>Quãng đường dài: đo bằng <b>km</b>.</p>']],
  [['chonDonVi',{}],['doiDoDai',{}],['doCm',{}]]],
 [58,'Luyện tập chung',[],[],[55,57]]]],
['Phép cộng, phép trừ trong phạm vi 1000','t5w03','Tập hai',[
 [59,'Phép cộng (không nhớ) trong phạm vi 1000',[
  ['Cộng ba hàng','<p>Tính 243 + 325, cộng từ phải sang trái:</p><ul><li>3 cộng 5 bằng 8, viết 8.</li><li>4 cộng 2 bằng 6, viết 6.</li><li>2 cộng 3 bằng 5, viết 5.</li></ul><p>Vậy <b>243 + 325 = 568</b>.</p>',{k:'vert',a:243,b:325,op:'+',r:568}]],
  [['tinh',{kind:'c3'}],['tinh',{kind:'tt'}]]],
 [60,'Phép cộng (có nhớ) trong phạm vi 1000',[
  ['Cộng có nhớ','<p>Tính 247 + 135:</p><ul><li>7 cộng 5 bằng 12, viết 2 nhớ 1.</li><li>4 cộng 3 bằng 7, thêm 1 bằng 8, viết 8.</li><li>2 cộng 1 bằng 3, viết 3.</li></ul><p>Vậy <b>247 + 135 = 382</b>.</p>',{k:'vert',a:247,b:135,op:'+',r:382}]],
  [['tinh',{kind:'c3n'}]]],
 [61,'Phép trừ (không nhớ) trong phạm vi 1000',[
  ['Trừ ba hàng','<p>Tính 586 − 243:</p><ul><li>6 trừ 3 bằng 3, viết 3.</li><li>8 trừ 4 bằng 4, viết 4.</li><li>5 trừ 2 bằng 3, viết 3.</li></ul><p>Vậy <b>586 − 243 = 343</b>.</p>',{k:'vert',a:586,b:243,op:'−',r:343}]],
  [['tinh',{kind:'t3'}],['tinh',{kind:'ttt'}]]],
 [62,'Phép trừ (có nhớ) trong phạm vi 1000',[
  ['Trừ có nhớ','<p>Tính 462 − 137:</p><ul><li>2 không trừ được 7, lấy 12 trừ 7 bằng 5, viết 5 nhớ 1.</li><li>3 thêm 1 bằng 4; 6 trừ 4 bằng 2, viết 2.</li><li>4 trừ 1 bằng 3, viết 3.</li></ul><p>Vậy <b>462 − 137 = 325</b>.</p>',{k:'vert',a:462,b:137,op:'−',r:325}]],
  [['tinh',{kind:'t3n'}]]],
 [63,'Luyện tập chung',[],[['loiVan',{kind:'c3'}],['loiVan',{kind:'t3'}]],[59,62]]]],
['Làm quen với yếu tố thống kê, xác suất','t3w10','Tập hai',[
 [64,'Thu thập, phân loại, kiểm đếm số liệu',[
  ['Kiểm đếm bằng vạch','<p>Mỗi lần đếm được một vật, em gạch <b>một vạch</b>. Cứ đủ 5 thì vạch thứ năm gạch <b>chéo ngang</b> thành một bó.</p><p>Sau đó em đếm các bó 5 cho nhanh.</p>',{k:'tally',title:'Số con vật em đếm được',rows:[['Gà',7],['Vịt',5],['Ngỗng',3]]}]],
  [['kiemDem',{}]]],
 [65,'Biểu đồ tranh',[
  ['Đọc biểu đồ tranh','<p><b>Biểu đồ tranh</b> dùng hình vẽ để cho biết số lượng.</p><p>Em đếm số hình ở mỗi hàng rồi so sánh: hàng nào nhiều nhất, ít nhất, hơn kém nhau bao nhiêu.</p>',{k:'pict',icon:'🍎',unit:1,thing:'quả táo',rows:[['Mai',4],['Nam',6],['Việt',3]],title:'Số quả táo mỗi bạn hái được'}]],
  [['bieuDoTranh',{}]]],
 [66,'Chắc chắn, có thể, không thể',[
  ['Chắc chắn, có thể, không thể','<p>Hộp chỉ có bóng đỏ: lấy ra một quả, <b>chắc chắn</b> là bóng đỏ, <b>không thể</b> là bóng xanh.</p><p>Hộp có cả bóng đỏ và bóng xanh: lấy ra một quả, <b>có thể</b> là bóng đỏ, cũng có thể là bóng xanh.</p>',{k:'bags',items:['🔴','🔴','🔵','🔴']}]],
  [['khaNang',{}]]],
 [67,'Thực hành và trải nghiệm thu thập, phân loại, kiểm đếm số liệu',[
  ['Em làm thống kê','<p>Bốn bước: <b>thu thập</b> (hỏi, quan sát) → <b>phân loại</b> (xếp theo nhóm) → <b>kiểm đếm</b> (gạch vạch) → <b>nêu nhận xét</b>.</p>']],
  [['kiemDem',{}],['bieuDoTranh',{}]]]]],
['Ôn tập cuối năm','t5w11','Tập hai',[
 [68,'Ôn tập các số trong phạm vi 1000',[],[],[48,53]],
 [69,'Ôn tập phép cộng, phép trừ trong phạm vi 100',[],[],[[5,5],[19,20],[22,23]]],
 [70,'Ôn tập phép cộng, phép trừ trong phạm vi 1000',[],[],[59,62]],
 [71,'Ôn tập phép nhân, phép chia',[],[['loiVanNhanChia',{}]],[37,44]],
 [72,'Ôn tập hình học',[],[],[[25,27],[46,46]]],
 [73,'Ôn tập đo lường',[],[],[[15,17],[29,31],[55,57]]],
 [74,'Ôn tập kiểm đếm số liệu và lựa chọn khả năng',[],[],[64,67]],
 [75,'Ôn tập chung',[],[],[1,67]]]]
]});
