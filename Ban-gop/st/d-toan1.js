/* Sổ tay Toán 1 – nội dung tự biên soạn, bám mục lục SGK Toán 1 (Kết nối tri thức với cuộc sống); chỉ dùng tên bài để đối chiếu. */
SOTAY_TOAN({grade:1,key:'sotay-toan1',title:'Sổ tay Toán 1',sub:'Kết nối tri thức với cuộc sống',read:true,nq:8,loi:'Chọn một hòn đảo, học thẻ kiến thức rồi luyện tập nhé!',cd:[
['Các số từ 0 đến 10','t3w01','Tập một',[
 [1,'Các số 0, 1, 2, 3, 4, 5',[
  ['Đếm từ 1 đến 5','<p>Muốn biết có bao nhiêu đồ vật, em đếm lần lượt: <b>một, hai, ba, bốn, năm</b>.</p><p>Số cuối cùng em đếm được chính là số đồ vật.</p>',{k:'objs',e:'🍎',n:5}],
  ['Số 0','<p>Trong đĩa không còn quả táo nào. Ta nói: có <b>0</b> quả táo.</p><p>Số 0 đọc là <b>không</b>. Số 0 đứng trước số 1.</p>',{k:'row',nums:[0,1,2,3,4,5]}]],
  [['dem',{max:5}],['dem',{max:5,min:0}],['dayso',{max:5}]]],
 [2,'Các số 6, 7, 8, 9, 10',[
  ['Đếm từ 6 đến 10','<p>Đếm tiếp sau 5 là: <b>sáu, bảy, tám, chín, mười</b>.</p><p>Số 10 viết bằng hai chữ số: chữ số 1 và chữ số 0.</p>',{k:'tf',n:10}],
  ['Dãy số từ 0 đến 10','<p>Đếm xuôi: 0, 1, 2, …, 10.</p><p>Đếm ngược: 10, 9, 8, …, 0.</p>',{k:'nl',from:0,to:10,step:1}]],
  [['dem',{max:10,min:6}],['dem',{max:10,min:0}],['dayso',{max:10}],['dayso',{max:10,desc:1}]]],
 [3,'Nhiều hơn, ít hơn, bằng nhau',[
  ['So sánh số lượng','<p>Ghép mỗi bạn thỏ với một củ cà rốt. Bên nào còn <b>thừa ra</b> thì bên đó <b>nhiều hơn</b>, bên kia <b>ít hơn</b>.</p><p>Nếu không bên nào thừa thì hai bên <b>bằng nhau</b>.</p>',{k:'objs2',a:{e:'🐰',n:4},b:{e:'🥕',n:3},la:'Thỏ',lb:'Cà rốt'}]],
  [['nhieuIt',{}]]],
 [4,'So sánh số',[
  ['Dấu lớn hơn, bé hơn, bằng','<p><b>4 &gt; 3</b> đọc là: bốn lớn hơn ba.</p><p><b>3 &lt; 4</b> đọc là: ba bé hơn bốn.</p><p><b>4 = 4</b> đọc là: bốn bằng bốn.</p><p>Mẹo nhỏ: đầu nhọn của dấu luôn quay về phía số <b>bé hơn</b>.</p>',{k:'cmp',a:4,b:3}]],
  [['soSanh',{max:10}],['lonNhat',{max:10}],['xepThuTu',{max:10}]]],
 [5,'Mấy và mấy',[
  ['Tách một số thành hai phần','<p>5 gồm <b>3 và 2</b>. Ta cũng nói: 3 và 2 được 5.</p><p>Một số có thể tách theo nhiều cách: 5 gồm 4 và 1, 5 gồm 3 và 2, …</p>',{k:'bond',w:5,a:3,b:2}]],
  [['mayVaMay',{max:10}]]],
 [6,'Luyện tập chung',[],[],[1,5]]]],
['Làm quen với một số hình phẳng','t3w06','Tập một',[
 [7,'Hình vuông, hình tròn, hình tam giác, hình chữ nhật',[
  ['Bốn hình em cần nhớ','<p><b>Hình vuông</b>: 4 cạnh dài bằng nhau.</p><p><b>Hình chữ nhật</b>: 2 cạnh dài, 2 cạnh ngắn.</p><p><b>Hình tam giác</b>: có 3 cạnh.</p><p><b>Hình tròn</b>: tròn đều, không có cạnh.</p>',{k:'shapes',items:['sq','rect','tri','ci'],names:['vuông','chữ nhật','tam giác','tròn']}]],
  [['hinhPhang',{}],['doVatHinh',{}]]],
 [8,'Thực hành lắp ghép, xếp hình',[
  ['Ghép hình','<p>Từ các hình đã học, em ghép được nhiều hình mới: ngôi nhà, con cá, chiếc thuyền…</p><p>Ví dụ: 1 hình vuông và 1 hình tam giác ghép thành <b>ngôi nhà</b>. Hai hình vuông giống nhau đặt cạnh nhau ghép thành <b>một hình chữ nhật</b>.</p>',{k:'shapes',items:['tri','sq','sq','rect'],num:false}]],
  [['demHinh',{}],['hinhPhang',{}]]],
 [9,'Luyện tập chung',[],[],[7,8]]]],
['Phép cộng, phép trừ trong phạm vi 10','t3w02','Tập một',[
 [10,'Phép cộng trong phạm vi 10',[
  ['Gộp lại thì làm phép cộng','<p>Có 3 quả bóng đỏ, <b>thêm</b> 2 quả bóng xanh. Có tất cả mấy quả?</p><p>Ta viết: <b>3 + 2 = 5</b>, đọc là: ba cộng hai bằng năm.</p><p>Dấu <b>+</b> là dấu cộng.</p>',{k:'objs2',a:{e:'🔴',n:3},b:{e:'🔵',n:2},op:'+'}],
  ['Đếm thêm','<p>Tính 6 + 3: bắt đầu từ 6, đếm thêm 3 bước: <b>7, 8, 9</b>. Vậy 6 + 3 = 9.</p><p>Số nào cộng với 0 cũng bằng chính số đó: 4 + 0 = 4.</p>',{k:'nl',from:0,to:10,step:1,jump:[6,9]}]],
  [['tinh',{kind:'c5',pic:1}],['tinh',{kind:'c10',pic:1}],['tinh',{kind:'c10'}],['tinh',{kind:'c10z'}],['loiVan',{kind:'c10'}]]],
 [11,'Phép trừ trong phạm vi 10',[
  ['Bớt đi thì làm phép trừ','<p>Có 5 quả chuối, ăn <b>bớt</b> 2 quả. Còn lại mấy quả?</p><p>Ta viết: <b>5 − 2 = 3</b>, đọc là: năm trừ hai bằng ba.</p><p>Dấu <b>−</b> là dấu trừ.</p>',{k:'objs',e:'🍌',n:5,cross:2}],
  ['Đếm lùi','<p>Tính 9 − 3: bắt đầu từ 9, đếm lùi 3 bước: <b>8, 7, 6</b>. Vậy 9 − 3 = 6.</p><p>Một số trừ đi 0 thì bằng chính nó: 7 − 0 = 7.</p><p>Một số trừ đi chính nó thì bằng 0: 7 − 7 = 0.</p>',{k:'nl',from:0,to:10,step:1,jump:[9,6]}]],
  [['tinh',{kind:'t5',pic:1}],['tinh',{kind:'t10',pic:1}],['tinh',{kind:'t10'}],['tinh',{kind:'t10z'}],['loiVan',{kind:'t10'}]]],
 [12,'Bảng cộng, bảng trừ trong phạm vi 10',[
  ['Cộng và trừ là đôi bạn thân','<p>Từ <b>6 + 4 = 10</b> em biết ngay:</p><p>4 + 6 = 10 &nbsp;·&nbsp; 10 − 6 = 4 &nbsp;·&nbsp; 10 − 4 = 6</p><p>Đổi chỗ hai số trong phép cộng thì kết quả <b>không đổi</b>.</p>',{k:'tf',n:6,n2:4}]],
  [['dienSo',{kind:'c10'}],['dienSo',{kind:'t10'}],['tinhDay',{max:10}],['phepTinhDung',{max:10}]]],
 [13,'Luyện tập chung',[],[],[10,12]]]],
['Làm quen với một số hình khối','t5w08','Tập một',[
 [14,'Khối lập phương, khối hộp chữ nhật',[
  ['Hai khối em cần nhớ','<p><b>Khối lập phương</b>: 6 mặt đều là hình vuông, giống con xúc xắc.</p><p><b>Khối hộp chữ nhật</b>: giống hộp sữa, viên gạch, hộp bánh.</p>',{k:'solids',items:['cube','box']}]],
  [['khoi',{}],['doVatKhoi',{}]]],
 [15,'Vị trí, định hướng trong không gian',[
  ['Trên – dưới, trái – phải, ở giữa','<p>Em dùng các từ này để nói một vật <b>ở đâu</b>: trên, dưới, trước, sau, bên trái, bên phải, ở giữa.</p><p>Trong hàng dưới đây: bạn chó ở <b>bên trái</b>, bạn mèo ở <b>giữa</b>, bạn thỏ ở <b>bên phải</b>.</p>',{k:'pos',mode:'row',items:['🐶','🐱','🐰']}]],
  [['viTri',{}],['viTri2',{}]]],
 [16,'Luyện tập chung',[],[],[14,15]]]],
['Ôn tập học kì 1','t3w09','Tập một',[
 [17,'Ôn tập các số trong phạm vi 10',[],[],[1,5]],
 [18,'Ôn tập phép cộng, phép trừ trong phạm vi 10',[],[],[10,12]],
 [19,'Ôn tập hình học',[],[],[[7,8],[14,15]]],
 [20,'Ôn tập chung',[],[],[1,15]]]],
['Các số đến 100','t4w01','Tập hai',[
 [21,'Số có hai chữ số',[
  ['Chục và đơn vị','<p>10 đơn vị gộp lại thành <b>1 chục</b>.</p><p>Số <b>34</b> gồm <b>3 chục</b> và <b>4 đơn vị</b>. Đọc là: ba mươi tư.</p>',{k:'pv',t:3,o:4}],
  ['Đọc số có hai chữ số','<p>21: hai mươi <b>mốt</b> &nbsp;·&nbsp; 24: hai mươi <b>tư</b> &nbsp;·&nbsp; 25: hai mươi <b>lăm</b></p><p>11: mười một &nbsp;·&nbsp; 14: mười bốn &nbsp;·&nbsp; 15: mười lăm</p><p>Các số tròn chục: 10, 20, 30, 40, 50, 60, 70, 80, 90.</p>']],
  [['chucDonVi',{}],['docSo',{}],['vietSo',{}],['tronChuc',{}]]],
 [22,'So sánh số có hai chữ số',[
  ['So sánh số chục trước','<p>Số nào có <b>số chục lớn hơn</b> thì lớn hơn: 52 &gt; 38 vì 5 chục lớn hơn 3 chục.</p><p>Nếu số chục bằng nhau thì so sánh <b>số đơn vị</b>: 46 &lt; 49 vì 6 bé hơn 9.</p>',{k:'cmp',a:52,b:38}]],
  [['soSanh',{min:10,max:100}],['lonNhat',{min:10,max:100}],['xepThuTu',{min:10,max:100}]]],
 [23,'Bảng các số từ 1 đến 100',[
  ['Bảng 100 số','<p>Số <b>100</b> đọc là <b>một trăm</b>. 100 gồm 10 chục.</p><p>Trong bảng các số từ 1 đến 100: đi <b>sang phải 1 ô</b> thì thêm 1, đi <b>xuống 1 ô</b> thì thêm 10.</p><p>Đếm tiếp sau 99 là 100.</p>',{k:'row',nums:[95,96,97,98,99,100]}]],
  [['dayso',{min:10,max:100}],['dayso',{min:10,max:100,desc:1}],['xepThuTu',{min:10,max:100}],['docSo',{}]]],
 [24,'Luyện tập chung',[],[],[21,23]]]],
['Độ dài và đo độ dài','t4w07','Tập hai',[
 [25,'Dài hơn, ngắn hơn',[
  ['So sánh độ dài','<p>Đặt hai vật sao cho <b>một đầu bằng nhau</b>. Vật nào <b>thừa ra</b> ở đầu kia thì <b>dài hơn</b>, vật còn lại <b>ngắn hơn</b>.</p><p>Với chiều cao, ta nói: <b>cao hơn</b>, <b>thấp hơn</b>.</p>',{k:'len',items:[['Bút chì',9,'#fde047'],['Bút mực',6,'#93c5fd']]}]],
  [['daiNgan',{}]]],
 [26,'Đơn vị đo độ dài',[
  ['Xăng-ti-mét','<p><b>Xăng-ti-mét</b> là một đơn vị đo độ dài, viết tắt là <b>cm</b>.</p><p>Cách đo: đặt một đầu của vật trùng với <b>vạch số 0</b> của thước. Đầu kia trùng vạch nào thì vật dài bấy nhiêu xăng-ti-mét.</p><p>Em cũng có thể đo bằng gang tay, sải tay, bước chân.</p>',{k:'ruler',len:7,max:10}]],
  [['doCm',{}]]],
 [27,'Thực hành ước lượng và đo độ dài',[
  ['Ước lượng rồi đo','<p><b>Ước lượng</b> là đoán gần đúng bằng mắt: “Chiếc bút chì dài khoảng 15 cm.”</p><p>Sau đó em dùng thước đo lại để kiểm tra. Nhớ đặt vật thẳng theo mép thước và bắt đầu từ vạch số 0.</p>',{k:'ruler',len:5,max:10}]],
  [['doCm',{}],['daiNgan',{}],['tinhDonVi',{u:'cm',kind:'c21',topic:'Tính với xăng-ti-mét'}]]],
 [28,'Luyện tập chung',[],[],[25,27]]]],
['Phép cộng, phép trừ (không nhớ) trong phạm vi 100','t4w02','Tập hai',[
 [29,'Phép cộng số có hai chữ số với số có một chữ số',[
  ['Đặt tính rồi tính','<p>Tính 41 + 5:</p><ul><li>Viết 5 thẳng cột với 1 (cột <b>đơn vị</b>).</li><li>1 cộng 5 bằng 6, viết 6.</li><li>Hạ 4, viết 4.</li></ul><p>Vậy <b>41 + 5 = 46</b>.</p>',{k:'vert',a:41,b:5,op:'+',r:46}]],
  [['tinh',{kind:'c21'}]]],
 [30,'Phép cộng số có hai chữ số với số có hai chữ số',[
  ['Cộng từ hàng đơn vị','<p>Tính 32 + 15:</p><ul><li>Viết các chữ số <b>cùng hàng thẳng cột</b> với nhau.</li><li>2 cộng 5 bằng 7, viết 7.</li><li>3 cộng 1 bằng 4, viết 4.</li></ul><p>Vậy <b>32 + 15 = 47</b>.</p>',{k:'vert',a:32,b:15,op:'+',r:47}],
  ['Cộng các số tròn chục','<p>30 + 20: ta lấy <b>3 chục + 2 chục = 5 chục</b>.</p><p>Vậy 30 + 20 = 50.</p>',{k:'pv',t:5,o:0}]],
  [['tinh',{kind:'c22'}],['tinh',{kind:'tc'}],['loiVan',{kind:'c22'}]]],
 [31,'Phép trừ số có hai chữ số cho số có một chữ số',[
  ['Đặt tính rồi tính','<p>Tính 57 − 4:</p><ul><li>Viết 4 thẳng cột với 7 (cột <b>đơn vị</b>).</li><li>7 trừ 4 bằng 3, viết 3.</li><li>Hạ 5, viết 5.</li></ul><p>Vậy <b>57 − 4 = 53</b>.</p>',{k:'vert',a:57,b:4,op:'−',r:53}]],
  [['tinh',{kind:'t21'}]]],
 [32,'Phép trừ số có hai chữ số cho số có hai chữ số',[
  ['Trừ từ hàng đơn vị','<p>Tính 68 − 25:</p><ul><li>8 trừ 5 bằng 3, viết 3.</li><li>6 trừ 2 bằng 4, viết 4.</li></ul><p>Vậy <b>68 − 25 = 43</b>.</p>',{k:'vert',a:68,b:25,op:'−',r:43}],
  ['Trừ các số tròn chục','<p>70 − 30: ta lấy <b>7 chục − 3 chục = 4 chục</b>.</p><p>Vậy 70 − 30 = 40.</p>',{k:'pv',t:4,o:0}]],
  [['tinh',{kind:'t22'}],['tinh',{kind:'ttc'}],['loiVan',{kind:'t22'}]]],
 [33,'Luyện tập chung',[],[],[29,32]]]],
['Thời gian, giờ và lịch','t3w08','Tập hai',[
 [34,'Xem giờ đúng trên đồng hồ',[
  ['Kim ngắn và kim dài','<p>Mặt đồng hồ có 12 số. <b>Kim ngắn</b> chỉ giờ, <b>kim dài</b> chỉ phút.</p><p>Khi kim dài chỉ đúng <b>số 12</b>, kim ngắn chỉ số nào thì là <b>bấy nhiêu giờ</b>.</p><p>Đồng hồ dưới đây chỉ <b>3 giờ</b>.</p>',{k:'clock',h:3,m:0}]],
  [['gioDung',{}],['gioKim',{}]]],
 [35,'Các ngày trong tuần',[
  ['Một tuần có 7 ngày','<p>Thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.</p><p><b>Hôm qua</b> là ngày ngay trước hôm nay. <b>Ngày mai</b> là ngày ngay sau hôm nay.</p>',{k:'week',today:2}]],
  [['ngayTuan',{}]]],
 [36,'Thực hành xem lịch và giờ',[
  ['Đọc tờ lịch','<p>Tờ lịch cho em biết: <b>tháng</b> mấy, <b>ngày</b> bao nhiêu và là <b>thứ</b> mấy.</p>',{k:'leaf',thu:'THỨ BA',ngay:15,thang:3}]],
  [['toLich',{}],['gioDung',{}],['ngayTuan',{}]]],
 [37,'Luyện tập chung',[],[],[34,36]]]],
['Ôn tập cuối năm','t3w11','Tập hai',[
 [38,'Ôn tập các số và phép tính trong phạm vi 10',[],[],[[1,5],[10,12]]],
 [39,'Ôn tập các số và phép tính trong phạm vi 100',[],[],[[21,23],[29,32]]],
 [40,'Ôn tập hình học và đo lường',[],[],[[7,8],[14,15],[25,27],[34,36]]],
 [41,'Ôn tập chung',[],[],[1,37]]]]
]});
