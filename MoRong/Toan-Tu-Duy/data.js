/* Sổ tay Toán tư duy (mở rộng, lớp 1 – 5) – nội dung tự biên soạn: tính nhẩm khéo, sơ đồ đoạn thẳng, quy luật, suy luận, bài toán kinh điển.
   Thẻ ghi nhớ viết tay; câu luyện tập do bộ sinh gen-mr-toan.js tạo mới mỗi lần nên không lặp lại đề. */
(function(){
const V='#fde68a',B1='Bậc 1 · hợp với lớp 1–2',B2='Bậc 2 · hợp với lớp 3',B3='Bậc 3 · hợp với lớp 4–5';
SOTAY_MR({grade:0,key:'sotay-tdt',title:'Sổ tay Toán tư duy',sub:'Mở rộng · lớp 1 đến lớp 5',read:false,nq:8,loi:'Ba bậc từ dễ đến khó: tính nhẩm khéo, vẽ sơ đồ đoạn thẳng, tìm quy luật, suy luận và các bài toán kinh điển. Mỗi lần luyện là một bộ đề mới!',cd:[
/* ================= BẬC 1 ================= */
['Tính nhẩm khéo','t4w02',B1,[
 [1,'Tách để tròn chục',[
  ['Mẹo: làm tròn chục trước','<p>Cộng với số <b>tròn chục</b> rất dễ. Vì thế khi cộng qua 10, em <b>tách số thứ hai</b> ra để số thứ nhất tròn chục trước.</p><p>Ví dụ <em>8 + 5</em>: số 8 cần thêm <b>2</b> để thành 10, nên tách 5 = 2 + 3.</p>','🔟'],
  ['Làm từng bước','<p><em>8 + 5</em> = 8 + 2 + 3 = 10 + 3 = <b>13</b>.</p><p>Với số lớn cũng vậy: <em>28 + 7</em> = 28 + 2 + 5 = 30 + 5 = <b>35</b>.</p>',['thanh',[[{p:[[8,'8'],[2,'2',V],[3,'3',V]]}],{duoi:'13'}]]]],
  [['Để tính 9 + 6, em tách 6 thành 1 và mấy?','5','4','6','=9 + 1 = 10, còn lại 5: 10 + 5 = 15.'],['+','Khi tính 7 + 5, em có thể tách 5 thành 3 và 2 để 7 + 3 tròn 10.']],null,[['tach10',{}],['tach10',{hai:1}]]],
 [2,'Cộng với số gần tròn chục',[
  ['Cộng 9 thật nhanh','<p>9 chỉ kém 10 có 1 đơn vị. Muốn cộng 9, em <b>cộng 10 rồi bớt 1</b>.</p><p><em>27 + 9</em>: 27 + 10 = 37, bớt 1 còn <b>36</b>.</p>','⚡'],
  ['Cũng dùng được cho 19, 29, 8','<p><em>45 + 19</em>: cộng 20 được 65, bớt 1 còn <b>64</b>.</p><p><em>36 + 8</em>: cộng 10 được 46, bớt 2 còn <b>44</b>.</p><p>Cộng thừa bao nhiêu thì bớt lại bấy nhiêu.</p>','']],
  [['Muốn cộng nhẩm với 9, cách nào nhanh?','Cộng 10 rồi bớt 1','Cộng 10 rồi thêm 1','Cộng 5 hai lần'],['-','Để tính 34 + 19, em cộng 20 rồi thêm 1.','Cộng 20 là đã cộng thừa 1 nên phải bớt 1: 34 + 20 − 1 = 53.']],null,[['cong9',{so:[9,9,19,8,29]}]]],
 [3,'Trừ số gần tròn chục',[
  ['Trừ 9 thật nhanh','<p>Muốn trừ 9, em <b>trừ 10 rồi thêm lại 1</b>, vì đã trừ thừa 1.</p><p><em>43 − 9</em>: 43 − 10 = 33, thêm 1 được <b>34</b>.</p>','⚡'],
  ['Với 19, 8, 18','<p><em>65 − 19</em>: trừ 20 còn 45, thêm 1 được <b>46</b>.</p><p><em>52 − 8</em>: trừ 10 còn 42, thêm 2 được <b>44</b>.</p><p>Trừ thừa bao nhiêu thì thêm lại bấy nhiêu.</p>','']],
  [['-','Để tính 71 − 9, em trừ 10 rồi bớt thêm 1.','Trừ 10 là đã trừ thừa 1 nên phải thêm lại 1: 71 − 10 + 1 = 62.'],['Muốn trừ nhẩm 19, em làm thế nào?','Trừ 20 rồi thêm 1','Trừ 20 rồi bớt 1','Trừ 10 rồi thêm 1']],null,[['tru9',{so:[9,9,19,8,18]}]]],
 [4,'Trừ bằng cách đếm thêm',[
  ['Hai số ở gần nhau','<p>Khi hai số <b>gần nhau</b>, đừng trừ từng hàng. Hãy <b>đếm thêm</b> từ số bé lên số lớn.</p><p><em>52 − 48</em>: từ 48 đến 50 là <b>2</b>, từ 50 đến 52 là <b>2</b> nữa. Vậy 52 − 48 = <b>4</b>.</p>','🐸'],
  ['Nghỉ chân ở số tròn chục','<p><em>73 − 69</em>: từ 69 nhảy đến 70 là 1 bước, từ 70 đến 73 là 3 bước. Tổng cộng <b>4</b>.</p><p>Số tròn chục giống như hòn đá để chú ếch nghỉ chân giữa hai bờ.</p>','']],
  [['Cách đếm thêm hợp nhất với phép tính nào?','61 − 58','61 − 20','61 − 3'],['+','Hiệu của hai số cho biết từ số bé phải thêm bao nhiêu để được số lớn.']],null,[['demtoi',{}]]],
 [5,'Ghép cặp tròn chục',[
  ['Đổi chỗ các số hạng','<p>Khi cộng nhiều số, em được phép <b>đổi chỗ</b> và cộng theo thứ tự nào cũng được. Hãy tìm hai số <b>ghép lại tròn chục</b>.</p><p><em>7 + 6 + 3</em>: ghép 7 + 3 = 10 trước, rồi cộng 6 được <b>16</b>.</p>','🤝'],
  ['Các cặp bạn thân','<p>Những cặp cộng lại bằng 10: <b>1 – 9, 2 – 8, 3 – 7, 4 – 6, 5 – 5</b>.</p><p><em>14 + 8 + 6 + 2</em>: (14 + 6) + (8 + 2) = 20 + 10 = <b>30</b>.</p>','']],
  [['Số nào ghép với 6 để tròn 10?','4','5','3'],['Để tính nhanh 8 + 5 + 2, em nên cộng hai số nào trước?','8 và 2','8 và 5','5 và 2']],null,[['gopcap',{}],['gopcap',{bon:1}],['gopcap',{hai:1}]]],
 [6,'Ôn tập: tính nhẩm khéo',[],[],[1,5],[]]]],
['Tìm quy luật','t3w01',B1,[
 [7,'Dãy hình lặp lại',[
  ['Tìm nhóm lặp','<p>Nhiều dãy hình được xếp theo một <b>nhóm lặp đi lặp lại</b>. Tìm được nhóm đó là đoán được hình tiếp theo.</p><p>Dãy dưới đây có nhóm lặp là: tròn, vuông.</p>',['dayhinh',[[0,1,0,1,0,1]]]],
  ['Nhóm có thể dài hơn','<p>Nhóm lặp có thể gồm 3 hình, hoặc có hình xuất hiện hai lần liền nhau.</p><p>Mẹo: <b>đọc to tên các hình</b> theo nhịp, tai em sẽ nghe ra chỗ lặp lại.</p>',['dayhinh',[[0,0,2,0,0,2,0,'?']]]]],
  [['+','Muốn đoán hình tiếp theo, trước hết em tìm nhóm hình được lặp lại.']],null,[['ql_hinh',{de:1}],['ql_hinh',{}]]],
 [8,'Dãy số cách đều',[
  ['Bước nhảy không đổi','<p>Trong dãy số <b>cách đều</b>, số sau hơn (hoặc kém) số trước <b>cùng một số đơn vị</b>.</p><p><em>3, 7, 11, 15, …</em>: mỗi lần thêm <b>4</b>. Số tiếp theo là 15 + 4 = <b>19</b>.</p>','🦘'],
  ['Cách tìm bước nhảy','<p>Lấy <b>số sau trừ số trước</b>. Thử lại với một cặp khác để chắc chắn.</p><p>Dãy giảm cũng vậy: <em>30, 25, 20, …</em> mỗi lần bớt <b>5</b>, số tiếp theo là <b>15</b>.</p>','']],
  [['Dãy 4, 8, 12, 16 có bước nhảy là bao nhiêu?','4','8','2']],null,[['ql_deu',{dmax:5}],['ql_deu',{giam:1,dmax:5}]]],
 [9,'Tìm số còn thiếu',[
  ['Số bị che ở giữa','<p>Khi số bị che nằm <b>ở giữa</b> dãy, em tìm bước nhảy từ <b>hai số đứng cạnh nhau</b> còn nhìn thấy.</p><p><em>2, 5, …, 11, 14</em>: 5 − 2 = 3. Số bị che là 5 + 3 = <b>8</b>. Thử lại: 8 + 3 = 11, đúng rồi!</p>','🕵️'],
  ['Luôn thử lại','<p>Sau khi điền, hãy đọc cả dãy một lượt xem bước nhảy có <b>đều từ đầu đến cuối</b> không.</p><p>Người giỏi toán luôn kiểm tra lại kết quả.</p>','✅']],
  [],null,[['ql_deu',{giua:1,dmax:5}],['ql_deu',{giua:1,giam:1,d:[2,5,10]}]]],
 [10,'Chiếc máy biến số',[
  ['Máy làm gì với các số?','<p>Bỏ một số vào máy, máy trả ra một số khác theo <b>một quy tắc bí mật</b>, lần nào cũng như nhau.</p><p><em>2 → 5, 4 → 7, 8 → 11</em>: lần nào số ra cũng hơn số vào <b>3</b>. Quy tắc là <b>cộng 3</b>.</p>','⚙️'],
  ['Thử quy tắc với mọi cặp','<p>Đoán quy tắc từ một cặp số, rồi <b>thử với các cặp còn lại</b>. Đúng hết mới là quy tắc của máy.</p><p>Bỏ 10 vào máy «cộng 3» thì ra 10 + 3 = <b>13</b>.</p>','']],
  [['-','Chỉ cần nhìn một cặp số là biết chắc quy tắc của máy.','Một cặp số có thể hợp với nhiều quy tắc. Phải thử với các cặp còn lại.']],null,[['may_so',{lv:1}]]],
 [11,'Ô số 3 × 3',[
  ['Luật chơi','<p>Bảng có 3 hàng, 3 cột. <b>Mỗi hàng và mỗi cột</b> đều phải có đủ ba số <b>1, 2, 3</b>, không số nào lặp lại.</p><p>Hàng trên cùng đã có 1 và 3, vậy ô ? phải là <b>2</b>.</p>',['oso',[[1,'?',3,'',3,'','','','']]]],
  ['Nhìn theo hàng, rồi nhìn theo cột','<p>Nếu hàng chưa đủ để biết, em nhìn thêm <b>cột</b>. Số nào đã có trong hàng hoặc trong cột thì ô ? <b>không thể</b> là số đó.</p><p>Loại dần đến khi chỉ còn một số: đó là đáp án.</p>','']],
  [],null,[['latin',{}]]],
 [12,'Ôn tập: tìm quy luật',[],[],[7,11],[]]]],
['Vẽ sơ đồ đoạn thẳng','t4w07',B1,[
 [13,'Gộp lại và tách ra',[
  ['Sơ đồ đoạn thẳng là gì?','<p>Mỗi số được vẽ thành <b>một thanh</b>. Số lớn thì thanh dài. Nhìn sơ đồ, em thấy ngay phải <b>cộng hay trừ</b>.</p><p>Lan có 8 cái kẹo, Mai có 5 cái. Gộp hai thanh lại: 8 + 5 = <b>13</b>.</p>',['thanh',[[{p:[[8,'8'],[5,'5']]}],{duoi:'?'}]]],
  ['Biết tất cả, tìm một phần','<p>Cả hai bạn có 15 quyển vở, riêng Nam có 9 quyển. Phần còn lại là của Mai: 15 − 9 = <b>6</b>.</p><p><b>Biết tất cả và một phần</b> thì lấy tất cả trừ đi phần đã biết.</p>',['thanh',[[{p:[[9,'9'],[6,'?','?']]}],{duoi:'15'}]]]],
  [['Trong sơ đồ đoạn thẳng, số lớn hơn được vẽ thế nào?','Thanh dài hơn','Thanh ngắn hơn','Thanh nào cũng được']],null,[['sd_gop',{}],['sd_phan',{}]]],
 [14,'Nhiều hơn, ít hơn',[
  ['Vẽ hai thanh để so sánh','<p>Nam có 12 viên bi. Chip có <b>nhiều hơn</b> Nam 5 viên. Thanh của Chip dài bằng thanh của Nam và <b>thêm một đoạn 5</b>.</p><p>Chip có 12 + 5 = <b>17</b> viên.</p>',['thanh',[[{n:'Nam',p:[[12,'12']]},{n:'Chip',p:[[12,''],[5,'5',V]],t:'?'}]]]],
  ['Ít hơn thì thanh ngắn hơn','<p>Gấu có 14 nhãn vở. Kiến có <b>ít hơn</b> Gấu 4 cái. Thanh của Kiến <b>ngắn hơn một đoạn 4</b>.</p><p>Kiến có 14 − 4 = <b>10</b> cái.</p>',['thanh',[[{n:'Gấu',p:[[10,''],[4,'4',V]],t:'14'},{n:'Kiến',p:[[10,'?','?']]}]]]]],
  [],null,[['sd_hon',{}]]],
 [15,'Cẩn thận với chữ «hơn»',[
  ['«Nhiều hơn» chưa chắc là cộng','<p>«Nam có 12 viên bi. <b>Nam nhiều hơn Chip</b> 5 viên. Hỏi Chip có mấy viên?»</p><p>Người nhiều hơn là <b>Nam</b>, nên Chip ít hơn: 12 − 5 = <b>7</b>. Thấy chữ «nhiều hơn» mà vội cộng là sai!</p>',['thanh',[[{n:'Nam',p:[[7,''],[5,'5',V]],t:'12'},{n:'Chip',p:[[7,'?','?']]}]]]],
  ['Hỏi: ai là người nhiều hơn?','<p>Trước khi tính, em tự hỏi: <b>thanh của ai dài hơn?</b> Vẽ thanh dài, thanh ngắn cho đúng người rồi mới chọn phép tính.</p><p>«An có 9 quả táo, An <b>ít hơn</b> Bình 3 quả» nghĩa là Bình nhiều hơn: 9 + 3 = <b>12</b>.</p>','🤔']],
  [['«Hà có 10 cái kẹo, Hà nhiều hơn Vy 4 cái.» Ai có ít kẹo hơn?','Vy','Hà','Hai bạn bằng nhau']],null,[['sd_bay',{}],['sd_hon',{}]]],
 [16,'Bài toán hai bước',[
  ['Hỏi «cả hai» thì cần hai bước','<p>Gấu có 7 quả táo. Kiến có nhiều hơn Gấu 4 quả. Hỏi <b>cả hai bạn</b> có bao nhiêu quả?</p><p>Bước 1: Kiến có 7 + 4 = 11. Bước 2: cả hai có 7 + 11 = <b>18</b>.</p>',['thanh',[[{n:'Gấu',p:[[7,'7']]},{n:'Kiến',p:[[7,''],[4,'4',V]]}],{tong:'?'}]]],
  ['Đừng dừng lại giữa đường','<p>Tìm được số của bạn thứ hai mới là <b>một nửa chặng đường</b>.</p><p>Đọc lại câu hỏi xem đề hỏi <b>một bạn</b> hay <b>cả hai bạn</b>.</p>','🚩']],
  [],null,[['sd_2buoc',{}]]],
 [17,'Cho bạn để bằng nhau',[
  ['Cho đi 3 thì hơn nhau mấy?','<p>Chip có 12 viên bi. Chip <b>cho Gấu 3 viên</b> thì hai bạn bằng nhau. Lúc đầu Gấu có mấy viên?</p><p>Chip mất 3, Gấu được 3, nên lúc đầu Chip hơn Gấu <b>hai lần 3</b>, tức là 6. Gấu có 12 − 6 = <b>6</b> viên.</p>',['thanh',[[{n:'Chip',p:[[6,''],[3,'3',V],[3,'3',V]],t:'12'},{n:'Gấu',p:[[6,'?','?']]}]]]],
  ['Thử lại bằng cách làm thật','<p>Chip 12, Gấu 6. Chip cho 3: Chip còn 9, Gấu thành 9. <b>Bằng nhau</b>, đúng rồi!</p><p>Lỗi hay gặp: lấy 12 − 3 = 9. Khi đó cho xong Gấu có 12, lại nhiều hơn Chip.</p>','🔁']],
  [],null,[['sd_cho',{}]]],
 [18,'Ôn tập: sơ đồ đoạn thẳng',[],[],[13,17],[]]]],
/* ================= BẬC 2 ================= */
['Nhân chia nhẩm nhanh','t5w03',B2,[
 [19,'Nhân với 5, chia cho 5',[
  ['Nhân 5 là nhân 10 rồi chia đôi','<p>Vì 5 là <b>một nửa của 10</b>, nên muốn nhân một số với 5, em nhân số đó với 10 rồi lấy <b>một nửa</b>.</p><p><em>5 × 18</em>: 18 × 10 = 180, một nửa là <b>90</b>.</p>','✋'],
  ['Chia 5 là nhân 2 rồi chia 10','<p>Ngược lại, muốn chia cho 5, em <b>nhân đôi</b> rồi <b>chia cho 10</b>.</p><p><em>130 : 5</em>: 130 × 2 = 260, chia 10 được <b>26</b>.</p>','']],
  [['Vì sao nhân 5 có thể đổi thành «nhân 10 rồi chia đôi»?','Vì 5 là một nửa của 10','Vì 5 lớn hơn 2','Vì 5 là số lẻ']],null,[['nhan5',{}],['chia5',{}]]],
 [20,'Nhân với 9',[
  ['9 là 10 bớt 1','<p>Muốn nhân một số với 9, em nhân với 10 rồi <b>bớt đi chính số đó</b>.</p><p><em>9 × 14</em>: 14 × 10 = 140, bớt 14 còn <b>126</b>.</p>','⚡'],
  ['Vì sao đúng?','<p>9 lần của 14 ít hơn 10 lần của 14 đúng <b>một lần</b> 14. Em bớt đi <b>14</b>, không phải bớt đi 1 hay 9.</p><p>Thử: 9 × 20 = 200 − 20 = <b>180</b>.</p>','']],
  [['Tính 9 × 13 bằng mẹo: lấy 130 rồi bớt đi bao nhiêu?','13','1','9']],null,[['nhan9',{}]]],
 [21,'Nhân với 11',[
  ['Viết tổng vào giữa','<p>Nhân số có hai chữ số với 11: viết <b>chữ số đầu</b>, rồi <b>tổng hai chữ số</b> vào giữa, rồi <b>chữ số cuối</b>.</p><p><em>11 × 25</em>: 2, rồi 2 + 5 = 7, rồi 5. Kết quả <b>275</b>.</p>','✨'],
  ['Khi tổng từ 10 trở lên','<p><em>11 × 67</em>: 6 + 7 = <b>13</b>. Viết 3 vào giữa và <b>nhớ 1</b> sang chữ số đầu: 6 + 1 = 7.</p><p>Kết quả <b>737</b>.</p>','']],
  [],null,[['nhan11',{}],['nhan11',{nho:1}]]],
 [22,'Gấp đôi nhiều lần',[
  ['Nhân 4 là gấp đôi hai lần','<p>4 = 2 × 2, nên <em>4 × 16</em> là gấp đôi rồi gấp đôi lần nữa: 16 → 32 → <b>64</b>.</p>','✌️'],
  ['Nhân 8 là gấp đôi ba lần','<p>8 = 2 × 2 × 2, nên <em>8 × 15</em>: 15 → 30 → 60 → <b>120</b>.</p><p>Gấp đôi dễ nhẩm hơn nhiều so với nhân thẳng với 8.</p>','']],
  [['Nhân một số với 8 bằng cách gấp đôi mấy lần?','3 lần','2 lần','4 lần']],null,[['gapdoi',{}]]],
 [23,'Tách số để nhân',[
  ['Tách thành chục và đơn vị','<p><em>7 × 12</em>: tách 12 = 10 + 2. Nhân từng phần rồi cộng lại: 7 × 10 = 70, 7 × 2 = 14, tổng là <b>84</b>.</p>','🧩'],
  ['Nhớ nhân cả hai phần','<p>Lỗi hay gặp: chỉ nhân phần chục, quên phần đơn vị.</p><p><em>6 × 23</em> = 6 × 20 + 6 × 3 = 120 + 18 = <b>138</b>.</p>','']],
  [],null,[['nhantach',{}],['nhantach',{chuc:[2,3]}]]],
 [24,'Ôn tập: nhân chia nhẩm nhanh',[],[],[19,23],[]]]],
['Sơ đồ gấp – giảm','t4w08',B2,[
 [25,'Gấp lên, giảm đi một số lần',[
  ['Mỗi phần bằng nhau','<p>Chip có 6 nhãn vở. Số nhãn vở của Gấu <b>gấp 3 lần</b> của Chip. Vẽ Chip <b>1 phần</b>, Gấu <b>3 phần bằng nhau</b>.</p><p>Gấu có 6 × 3 = <b>18</b> nhãn vở.</p>',['thanh',[[{n:'Chip',p:[[1,'6']]},{n:'Gấu',p:[[1,''],[1,''],[1,'']],t:'?'}]]]],
  ['Giảm đi một số lần','<p>Ngược lại, «giảm đi 3 lần» là <b>chia cho 3</b>. Gấu có 18 nhãn vở, số của Chip bằng số của Gấu giảm đi 3 lần: 18 : 3 = <b>6</b>.</p><p>Đừng nhầm với «ít hơn 3», đó là phép trừ.</p>','']],
  [['«Giảm đi 4 lần» là làm phép tính gì?','Chia cho 4','Trừ đi 4','Nhân với 4'],['«Nhiều hơn 4» là làm phép tính gì?','Cộng thêm 4','Nhân với 4','Chia cho 4']],null,[['sd_gap',{v:0}],['sd_giam',{}]]],
 [26,'Cả hai có bao nhiêu? Hơn bao nhiêu?',[
  ['Đếm số phần','<p>Chip 1 phần, Gấu 3 phần. <b>Cả hai</b> có 1 + 3 = <b>4 phần</b>. Mỗi phần là 6 nên cả hai có 6 × 4 = <b>24</b>.</p>',['thanh',[[{n:'Chip',p:[[1,'6']]},{n:'Gấu',p:[[1,''],[1,''],[1,'']]}],{tong:'?'}]]],
  ['Hơn nhau mấy phần?','<p>Gấu hơn Chip 3 − 1 = <b>2 phần</b>, tức là 6 × 2 = <b>12</b>.</p><p>Tính theo phần thì không cần tìm số của Gấu trước.</p>',['thanh',[[{n:'Chip',p:[[1,'6']]},{n:'Gấu',p:[[1,''],[1,'',V],[1,'',V]]}]]]]],
  [],null,[['sd_gap',{v:1}],['sd_gap',{v:2}]]],
 [27,'Biết tổng và số lần gấp',[
  ['Tìm một phần trước','<p>Hai bạn có tất cả 24 viên bi. Số bi của Gấu gấp 3 lần của Chip. Chip 1 phần, Gấu 3 phần, <b>tất cả 4 phần</b>.</p><p>Một phần: 24 : 4 = <b>6</b>. Vậy Chip có 6 viên, Gấu có 6 × 3 = 18 viên.</p>',['thanh',[[{n:'Chip',p:[[1,'?','?']]},{n:'Gấu',p:[[1,''],[1,''],[1,'']]}],{tong:'24'}]]],
  ['Thử lại','<p>6 + 18 = 24 và 18 gấp 3 lần 6. Cả hai điều kiện đều đúng.</p><p>Lỗi hay gặp: lấy 24 : 3. Phải chia cho <b>tổng số phần</b> là 4.</p>','✅']],
  [],null,[['sd_tongti',{}]]],
 [28,'Biết hiệu và số lần gấp',[
  ['Phần hơn ứng với mấy phần?','<p>Gấu nhiều hơn Chip 12 viên bi. Số bi của Gấu gấp 3 lần của Chip. Gấu hơn Chip 3 − 1 = <b>2 phần</b>, và 2 phần đó chính là <b>12</b>.</p><p>Một phần: 12 : 2 = <b>6</b>. Chip có 6, Gấu có 18.</p>',['thanh',[[{n:'Chip',p:[[1,'?','?']]},{n:'Gấu',p:[[1,''],[1,'',V],[1,'',V]]}]]]],
  ['Thử lại','<p>18 − 6 = 12 và 18 gấp 3 lần 6. Đúng cả hai.</p><p>Nhớ: chia cho <b>hiệu số phần</b> (3 − 1 = 2), không chia cho 3.</p>','✅']],
  [],null,[['sd_hieuti',{}]]],
 [29,'Luyện sơ đồ với số đến 100',[
  ['Số lớn hơn, cách làm vẫn thế','<p>Dù số lớn hay bé, em vẫn làm ba việc: <b>vẽ thanh cho đúng người</b>, <b>ghi số đã biết</b>, <b>đánh dấu ? vào chỗ cần tìm</b>.</p><p>Sơ đồ không cần vẽ thật chính xác, chỉ cần thanh nào dài hơn thì vẽ dài hơn.</p>','📏']],
  [],null,[['sd_gop',{max:100}],['sd_phan',{max:100}],['sd_hon',{max:100}],['sd_bay',{max:100}],['sd_2buoc',{max:100}],['sd_cho',{lon:1}]]],
 [30,'Ôn tập: sơ đồ gấp – giảm',[],[],[25,29],[]]]],
['Suy luận lôgic','t3w07',B2,[
 [31,'Cân thăng bằng',[
  ['Hai bên nặng bằng nhau','<p>Khi cân thăng bằng, hai bên <b>nặng bằng nhau</b>. 2 quả cam nặng bằng 6 quả chanh, vậy 1 quả cam nặng bằng 6 : 2 = <b>3</b> quả chanh.</p>',['can',[['🍊','🍊'],['🍋','🍋','🍋','🍋','🍋','🍋']]]],
  ['Bớt cả hai bên','<p>Lấy đi <b>cùng một thứ ở cả hai bên</b> thì cân vẫn thăng bằng. Bớt 1 quả chanh ở mỗi bên: 1 quả dứa nặng bằng <b>3</b> quả chanh.</p>',['can',[['🍍','🍋'],['🍋','🍋','🍋','🍋']]]],
  ['Bắc cầu','<p>1 quả dưa hấu nặng bằng 2 quả dứa. 1 quả dứa nặng bằng 3 quả cam.</p><p>Thay mỗi quả dứa bằng 3 quả cam: 1 quả dưa hấu nặng bằng 2 × 3 = <b>6</b> quả cam.</p>','🍉']],
  [['+','Lấy đi cùng một vật ở cả hai bên thì cân vẫn thăng bằng.']],null,[['can_don',{}],['can_bot',{}],['can_baccau',{}]]],
 [32,'Ai cao hơn ai?',[
  ['Xếp thành một hàng','<p>«An cao hơn Bình. Bình cao hơn Chi.» Viết ra theo thứ tự: <b>An → Bình → Chi</b>.</p><p>Người cao nhất là An, thấp nhất là Chi.</p>','📏'],
  ['Đổi câu cho cùng một chiều','<p>«Chi thấp hơn Bình» cũng chính là «Bình cao hơn Chi».</p><p>Em <b>đổi hết về một kiểu</b> (ai cao hơn ai) rồi mới xếp hàng, sẽ không bị rối.</p>','🔄']],
  [['«Na nhẹ hơn Vy» nghĩa là gì?','Vy nặng hơn Na','Na nặng hơn Vy','Hai bạn nặng bằng nhau']],null,[['thutu',{}],['thutu',{n:4}]]],
 [33,'Xếp hàng',[
  ['Đừng quên chính bạn ấy','<p>Trước Chip có 4 bạn, sau Chip có 7 bạn. Hàng có 4 + <b>1</b> + 7 = <b>12</b> bạn. Số 1 ở giữa chính là Chip.</p>','🧍'],
  ['Đếm từ hai đầu','<p>Chip đứng thứ 5 tính từ đầu hàng và thứ 8 tính từ cuối hàng. Cộng 5 + 8 thì Chip bị <b>đếm hai lần</b>, nên phải bớt 1: 5 + 8 − 1 = <b>12</b>.</p><p>Vẽ vài chấm tròn ra giấy để kiểm tra nhé.</p>','']],
  [],null,[['xephang',{}]]],
 [34,'Loại trừ để tìm đáp án',[
  ['Gạch bỏ điều không thể','<p>Ba bạn An, Bình, Chi nuôi mèo, chó, thỏ, mỗi bạn một con. An <b>không</b> nuôi chó, <b>không</b> nuôi thỏ. Vậy An chỉ có thể nuôi <b>mèo</b>.</p>','❌'],
  ['Mỗi lần chắc chắn một điều','<p>Biết An nuôi mèo rồi thì Bình và Chi chỉ còn chó và thỏ. Bình <b>không</b> nuôi thỏ, vậy Bình nuôi <b>chó</b>, còn Chi nuôi <b>thỏ</b>.</p><p>Kẻ một cái bảng, đánh dấu ✗ vào ô không thể, em sẽ thấy ngay.</p>','']],
  [],null,[['loaitru',{}],['latin',{kho:1}]]],
 [35,'Đếm hình không sót',[
  ['Đếm có thứ tự','<p>Đếm lộn xộn rất dễ sót. Hãy đếm <b>hình đơn</b> trước, rồi <b>hình ghép 2</b>, rồi <b>hình ghép 3</b>…</p><p>Hình bên: 3 tam giác đơn, 2 tam giác ghép đôi, 1 tam giác ghép ba. Tất cả 3 + 2 + 1 = <b>6</b>.</p>',['demhinh',['tg',3]]],
  ['Đoạn thẳng và hình vuông','<p>4 điểm thẳng hàng: 3 đoạn ngắn, 2 đoạn vừa, 1 đoạn dài, tất cả <b>6</b> đoạn thẳng.</p><p>Bảng 2 × 2 ô: 4 hình vuông nhỏ và <b>1 hình vuông lớn</b>, tất cả <b>5</b>.</p>',['demhinh',['vuong',2]]]],
  [],null,[['demhinh',{}]]],
 [36,'Quy luật khó hơn',[
  ['Khoảng cách cũng có quy luật','<p><em>1, 2, 4, 7, 11, …</em>: các khoảng cách là +1, +2, +3, +4. Khoảng cách tiếp theo là <b>+5</b>, nên số tiếp theo là <b>16</b>.</p><p>Khi dãy không cách đều, hãy <b>viết các khoảng cách ra</b> và tìm quy luật của chúng.</p>','🔍'],
  ['Hình thứ 20 là hình gì?','<p>Dãy tròn, vuông, tam giác lặp lại mãi. Mỗi nhóm có 3 hình. <em>20 : 3 = 6 (dư 2)</em>, nên hình thứ 20 giống <b>hình thứ 2</b> của nhóm: hình vuông.</p><p>Chia hết thì giống hình <b>cuối</b> của nhóm.</p>',['dayhinh',[[0,1,2,0,1,2]]]]],
  [],null,[['ql_tang',{}],['ql_vitri',{}],['may_so',{lv:2}]]],
 [37,'Ôn tập: suy luận lôgic',[],[],[31,36],[]]]],
/* ================= BẬC 3 ================= */
['Bài toán kinh điển','t5w09',B3,[
 [38,'Tìm hai số khi biết tổng và hiệu',[
  ['Hai thanh và một đoạn hơn','<p>Tổng hai số là 50, hiệu là 10. Vẽ số bé một thanh, số lớn là thanh đó <b>thêm đoạn 10</b>.</p><p>Bớt đoạn 10 đi thì còn <b>hai lần số bé</b>: (50 − 10) : 2 = <b>20</b>. Số lớn: 20 + 10 = <b>30</b>.</p>',['thanh',[[{n:'Số bé',p:[[20,'']]},{n:'Số lớn',p:[[20,''],[10,'10',V]]}],{tong:'50'}]]],
  ['Hai công thức','<p><b>Số bé = (tổng − hiệu) : 2</b></p><p><b>Số lớn = (tổng + hiệu) : 2</b></p><p>Tìm được một số thì số kia lấy tổng trừ đi. Thử lại: 20 + 30 = 50, 30 − 20 = 10.</p>','']],
  [],null,[['tonghieu',{}]]],
 [39,'Tìm hai số khi biết tổng và tỉ số',[
  ['Chia thành các phần bằng nhau','<p>Tổng hai số là 35, số bé bằng 2/5 số lớn. Vẽ số bé <b>2 phần</b>, số lớn <b>5 phần</b>, tất cả <b>7 phần</b>.</p><p>Một phần: 35 : 7 = 5. Số bé: 5 × 2 = <b>10</b>. Số lớn: 5 × 5 = <b>25</b>.</p>',['thanh',[[{n:'Số bé',p:[[1,''],[1,'']]},{n:'Số lớn',p:[[1,''],[1,''],[1,''],[1,''],[1,'']]}],{tong:'35'}]]],
  ['Ba bước','<p>1. Tìm <b>tổng số phần</b> bằng nhau.</p><p>2. Tìm <b>giá trị một phần</b>: lấy tổng chia cho tổng số phần.</p><p>3. Nhân với số phần của từng số.</p>','']],
  [],null,[['tongti',{}]]],
 [40,'Tìm hai số khi biết hiệu và tỉ số',[
  ['Phần hơn là mấy phần?','<p>Hiệu hai số là 12, số bé bằng 3/5 số lớn. Số lớn hơn số bé 5 − 3 = <b>2 phần</b>, ứng với <b>12</b>.</p><p>Một phần: 12 : 2 = 6. Số bé: 6 × 3 = <b>18</b>. Số lớn: 6 × 5 = <b>30</b>.</p>',['thanh',[[{n:'Số bé',p:[[1,''],[1,''],[1,'']]},{n:'Số lớn',p:[[1,''],[1,''],[1,''],[1,'',V],[1,'',V]]}]]]],
  ['So với dạng tổng – tỉ','<p>Dạng tổng – tỉ: chia cho <b>tổng</b> số phần. Dạng hiệu – tỉ: chia cho <b>hiệu</b> số phần.</p><p>Đọc kĩ đề xem người ta cho <b>tổng</b> hay cho <b>hiệu</b>.</p>','']],
  [],null,[['hieuti',{}]]],
 [41,'Trung bình cộng',[
  ['San cho đều','<p>Trung bình cộng là số có được khi <b>san đều</b>. Ba bạn có 4, 6, 8 cái kẹo. Gom lại 18 cái, chia đều cho 3 bạn: mỗi bạn <b>6</b> cái.</p><p><b>Trung bình cộng = tổng : số các số</b>.</p>','⚖️'],
  ['Đi ngược lại','<p>Biết trung bình cộng thì tính được tổng: <b>tổng = trung bình cộng × số các số</b>.</p><p>Trung bình cộng của ba số là 15, hai số đầu là 12 và 14. Tổng là 15 × 3 = 45. Số thứ ba: 45 − 12 − 14 = <b>19</b>.</p>','']],
  [],null,[['tbc',{}]]],
 [42,'Trồng cây và những khoảng cách',[
  ['Số cây và số khoảng cách','<p>Đường dài 20 m, cứ 5 m trồng một cây. Có 20 : 5 = <b>4 khoảng cách</b>.</p><p>Trồng <b>cả hai đầu</b>: số cây = số khoảng cách + 1 = <b>5</b> cây.</p>','🌳🌳🌳🌳🌳'],
  ['Ba trường hợp','<p>Trồng cả hai đầu: <b>số cây = số khoảng cách + 1</b>.</p><p>Không trồng ở hai đầu: <b>số cây = số khoảng cách − 1</b>.</p><p>Trồng quanh hồ (đường khép kín): <b>số cây = số khoảng cách</b>.</p>',''],
  ['Cùng một ý ở chỗ khác','<p>Cưa khúc gỗ thành 5 đoạn chỉ cần <b>4 lần cưa</b>. Đi từ tầng 1 lên tầng 5 chỉ qua <b>4 đoạn cầu thang</b>.</p><p>Luôn hỏi: mình đang đếm <b>cây</b> hay đếm <b>khoảng cách</b>?</p>','🏢']],
  [],null,[['trongcay',{}]]],
 [43,'Gà và chó: giả thiết tạm',[
  ['Giả sử tất cả đều là gà','<p>Vừa gà vừa chó có 10 con, đếm được 28 chân. <b>Giả sử</b> cả 10 con đều là gà thì chỉ có 20 chân, <b>thiếu 8 chân</b>.</p><p>Đổi một con gà thành một con chó thì thêm <b>2 chân</b>. Cần đổi 8 : 2 = <b>4</b> lần. Vậy có 4 con chó, 6 con gà.</p>','🐔🐶'],
  ['Thử lại','<p>4 con chó có 16 chân, 6 con gà có 12 chân, tất cả 28 chân. Đúng!</p><p>Cách «giả sử tạm» dùng được cho nhiều bài: xe đạp và xe ba bánh, vé người lớn và vé trẻ em…</p>','']],
  [],null,[['gacho',{}]]],
 [44,'Bài toán tính tuổi',[
  ['Hiệu số tuổi không đổi','<p>Năm nay mẹ hơn con 26 tuổi. Mười năm nữa mẹ vẫn hơn con <b>26 tuổi</b>, vì mỗi năm cả hai cùng thêm 1 tuổi.</p><p>Đây là chìa khoá của mọi bài toán tính tuổi.</p>','🎂'],
  ['Khi nào tuổi mẹ gấp 3 lần tuổi con?','<p>Mẹ 32 tuổi, con 8 tuổi, hiệu là 24. Khi tuổi mẹ gấp 3 lần tuổi con thì hiệu ứng với <b>2 phần</b>, một phần là 24 : 2 = 12.</p><p>Lúc đó con 12 tuổi, tức là <b>4 năm nữa</b>.</p>',['thanh',[[{n:'Con',p:[[1,'12']]},{n:'Mẹ',p:[[1,''],[1,'',V],[1,'',V]]}]]]]],
  [['-','Năm nay bố hơn con 30 tuổi thì 5 năm nữa bố hơn con 35 tuổi.','Mỗi năm cả hai cùng thêm 1 tuổi nên bố vẫn hơn con 30 tuổi.']],null,[['tuoi',{}]]],
 [45,'Chuyển động: gặp nhau và đuổi kịp',[
  ['Đi ngược chiều để gặp nhau','<p>Hai xe đi ngược chiều thì mỗi giờ khoảng cách <b>giảm đi tổng hai vận tốc</b>.</p><p>Cách nhau 120 km, vận tốc 40 km/giờ và 20 km/giờ: mỗi giờ gần thêm 60 km. Gặp nhau sau 120 : 60 = <b>2 giờ</b>.</p>','🚗🚲'],
  ['Đi cùng chiều để đuổi kịp','<p>Hai xe đi cùng chiều thì mỗi giờ xe nhanh gần xe chậm thêm <b>hiệu hai vận tốc</b>.</p><p>Cách nhau 60 km, vận tốc 45 km/giờ và 15 km/giờ: mỗi giờ gần thêm 30 km. Đuổi kịp sau 60 : 30 = <b>2 giờ</b>.</p>','']],
  [],null,[['chuyendong',{}]]],
 [46,'Ôn tập: bài toán kinh điển',[],[],[38,45],[]]]],
['Tính nhanh nâng cao','t3w08',B3,[
 [47,'Nhân với 25, 99 và 101',[
  ['25 × 4 = 100','<p>Muốn nhân với 25, em tìm xem số kia có <b>mấy lần 4</b>.</p><p><em>25 × 16</em>: 16 = 4 × 4 nên 25 × 16 = 100 × 4 = <b>400</b>.</p>','💯'],
  ['99 và 101 ở sát 100','<p><em>99 × 7</em> = 700 − 7 = <b>693</b>.</p><p><em>101 × 23</em> = 2300 + 23 = <b>2323</b>.</p><p>Nhân với 100 trước, rồi bớt hoặc thêm chính số đó.</p>','']],
  [],null,[['nhan25',{}],['nhan99',{}],['nhan101',{}]]],
 [48,'Nhóm số cho khéo',[
  ['Đặt thừa số chung ra ngoài','<p><em>37 × 4 + 37 × 6</em>: cả hai tích đều có <b>37</b>. Gom lại: 37 × (4 + 6) = 37 × 10 = <b>370</b>.</p>','🧺'],
  ['Đổi chỗ để có số tròn','<p><em>25 × 7 × 4</em>: nhân 25 × 4 = 100 trước, được 100 × 7 = <b>700</b>.</p><p><em>125 × 3 × 8</em>: 125 × 8 = 1000, được <b>3000</b>.</p><p>Nhớ các cặp: <b>2 × 5 = 10, 4 × 25 = 100, 8 × 125 = 1000</b>.</p>','']],
  [['Cặp số nào nhân với nhau được 1000?','8 và 125','4 và 25','5 và 20']],null,[['nhom',{}]]],
 [49,'Tổng của dãy số cách đều',[
  ['Ghép đầu với cuối','<p>Tính <em>1 + 2 + 3 + … + 10</em>. Ghép 1 + 10 = 11, 2 + 9 = 11, 3 + 8 = 11… Có <b>5 cặp</b>, mỗi cặp 11.</p><p>Tổng là 11 × 5 = <b>55</b>.</p>','🔗'],
  ['Công thức','<p><b>Tổng = (số đầu + số cuối) × số các số : 2</b></p><p><em>2 + 4 + 6 + … + 20</em> có 10 số: (2 + 20) × 10 : 2 = <b>110</b>.</p>','']],
  [],null,[['gauss',{}]]],
 [50,'Bình phương số tận cùng là 5',[
  ['Mẹo cho 15 × 15, 25 × 25, 35 × 35…','<p>Lấy chữ số hàng chục nhân với <b>số liền sau nó</b>, rồi viết thêm <b>25</b> vào sau.</p><p><em>35 × 35</em>: 3 × 4 = 12, viết thêm 25 được <b>1225</b>.</p>','✨'],
  ['Thử thêm','<p><em>65 × 65</em>: 6 × 7 = 42, được <b>4225</b>.</p><p><em>95 × 95</em>: 9 × 10 = 90, được <b>9025</b>.</p><p>Mẹo này chỉ dùng khi <b>hai thừa số giống nhau</b> và tận cùng là 5.</p>','']],
  [['-','Mẹo «viết thêm 25» dùng được cho 35 × 45.','Mẹo chỉ dùng khi hai thừa số giống nhau, ví dụ 35 × 35 hay 45 × 45.']],null,[['bp5',{}]]],
 [51,'Chắc chắn lấy được',[
  ['Nghĩ đến lúc xui nhất','<p>Hộp có bi đỏ và bi xanh. Nhắm mắt lấy bao nhiêu viên thì <b>chắc chắn</b> có 2 viên cùng màu?</p><p>Xui nhất: viên đầu đỏ, viên thứ hai xanh. Viên <b>thứ ba</b> thế nào cũng trùng màu với một viên. Đáp số: <b>3</b>.</p>','🔴🔵'],
  ['«Chắc chắn» khác «có thể»','<p>Lấy 2 viên <b>có thể</b> cùng màu, nhưng chưa chắc. Bài toán hỏi <b>chắc chắn</b>, nên em tính cho trường hợp <b>xui nhất</b> rồi cộng thêm 1.</p><p>Muốn chắc chắn có 2 viên <b>khác màu</b>: xui nhất là lấy hết màu nhiều nhất, rồi thêm 1 viên.</p>','']],
  [],null,[['dirichlet',{}]]],
 [52,'Quy luật nâng cao',[
  ['Nhiều kiểu quy luật','<p><b>Gấp đôi</b>: 3, 6, 12, 24…</p><p><b>Cộng hai số trước</b>: 1, 2, 3, 5, 8, 13…</p><p><b>Số nhân với chính nó</b>: 1, 4, 9, 16, 25…</p><p>Thử kiểu cộng trước, rồi kiểu nhân, rồi mới đến kiểu khác.</p>','🧠'],
  ['Máy hai bước','<p>Máy <em>2 → 7, 3 → 10, 5 → 16</em>: số vào tăng 1 thì số ra tăng <b>3</b>, vậy máy <b>nhân với 3</b> rồi làm thêm gì đó. 2 × 3 = 6, cần thêm 1 để ra 7.</p><p>Quy tắc: <b>nhân 3 rồi cộng 1</b>.</p>','']],
  [],null,[['ql_tang',{kho:1}],['may_so',{lv:3}],['ql_vitri',{max:60}]]],
 [53,'Ôn tập: tính nhanh nâng cao',[],[],[47,52],[]]]],
['Thử thách tổng hợp','t5w11','Thử thách',[
 [54,'Thử thách bậc 1',[],[],[[1,5],[7,11],[13,17]],[],null,'Trộn các bài của bậc 1'],
 [55,'Thử thách bậc 2',[],[],[[19,23],[25,29],[31,36]],[],null,'Trộn các bài của bậc 2'],
 [56,'Thử thách bậc 3',[],[],[[38,45],[47,52]],[],null,'Trộn các bài của bậc 3']]]
]});
})();
