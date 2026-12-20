/* Sẵn sàng vào lớp 1 (tiền tiểu học, bé 5 – 6 tuổi) – nội dung tự biên soạn theo các nội dung làm quen với toán, làm quen chữ cái
   của lớp mẫu giáo 5 – 6 tuổi và nề nếp đầu lớp 1. Không dạy trước chương trình lớp 1: chỉ đếm đến 10, nhận mặt 29 chữ cái, tô nét.
   Bé chưa biết đọc nên câu hỏi do gen-mr-vl1.js sinh đều có lời đọc riêng; đáp án là số, chữ cái hoặc hình. Mỗi lượt luyện có một phần tập tô. */
(function(){
const V=MRGen.VL1;
const P1='Phần 1 · Số và đếm',P2='Phần 2 · Hình, màu, so sánh',P3='Phần 3 · Ở đâu, khi nào',P4='Phần 4 · 29 chữ cái',P5='Phần 5 · Cầm bút, tô nét',P6='Phần 6 · Em vào lớp 1';
const nut=ds=>'<div class="vl-nut">'+ds.map(x=>'<button type="button" data-say="'+x[1]+'">'+x[0]+'</button>').join('')+'</div>';
const GHI={
 'o':'Chữ <b>o</b> tròn như quả trứng. Thêm chiếc mũ thành <b>ô</b>. Thêm cái râu thành <b>ơ</b>.',
 'a':'Chữ <b>a</b> đứng đầu bảng chữ cái. Thêm dấu cong ngửa thành <b>ă</b>. Thêm chiếc mũ thành <b>â</b>.',
 'e':'Chữ <b>e</b> có một nét ngang ở giữa. Thêm chiếc mũ thành <b>ê</b>.',
 'u':'Chữ <b>u</b> như chiếc cốc để ngửa. Thêm cái râu thành <b>ư</b>.',
 'i':'Chữ <b>i</b> thấp, có dấu chấm ở trên. Chữ <b>t</b> cao hơn, có gạch ngang. Chữ <b>c</b> cong như vành trăng khuyết.',
 'b':'Chữ <b>b</b> bụng quay sang phải. Chữ <b>d</b> bụng quay sang trái. Thêm gạch ngang thành <b>đ</b>.',
 'l':'Chữ <b>l</b> là một nét thẳng cao. Chữ <b>n</b> có một cái bướu, chữ <b>m</b> có hai cái bướu.',
 'h':'Chữ <b>h</b> và chữ <b>k</b> đều có nét thẳng cao. Chữ h thêm một nét móc, chữ k thêm hai nét xiên.',
 'p':'Chữ <b>p</b> và chữ <b>q</b> đều có nét thẳng kéo xuống dưới. Bụng chữ p quay sang phải, bụng chữ q quay sang trái.',
 'g':'Chữ <b>g</b> có cái đuôi cong kéo xuống dưới. Chữ <b>y</b> có hai nét xiên, nét dài kéo xuống dưới.',
 's':'Chữ <b>s</b> uốn lượn như con rắn. Chữ <b>x</b> là hai nét xiên bắt chéo nhau.',
 'v':'Chữ <b>v</b> như mỏ chim há ra. Chữ <b>r</b> có một nét thẳng ngắn và một nét cong nhỏ ở trên.'};
/* một bài chữ cái: thẻ chữ bấm để nghe, thẻ tiếng có chữ đó, ba bộ sinh câu hỏi */
const C=(id,bo)=>{const co=bo.filter(c=>V.TU[c]);
  return [id,'Chữ '+bo.join(', '),[
   ['Chữ '+bo.join(', '),'<p>Con bấm vào từng chữ để nghe đọc.</p>'+nut(bo.map(c=>['<b>'+c.toUpperCase()+'</b> '+c,V.DOC[c]]))+'<p>'+GHI[bo[0]]+'</p>',''],
   ['Tiếng có chữ '+co.join(', '),'<p>Con bấm vào từng hình, nghe rồi nói theo.</p>'+nut(co.map(c=>{const t=V.TU[c][0];return [V.HINHTU[t]+' '+t,t]}))+'<p>'+co.map(c=>'Tiếng «'+V.TU[c][0]+'» có chữ <b>'+c+'</b>.').join(' ')+'</p>','']],
   [],null,[['v_chu',{bo:bo}],['v_chu_hoa',{bo:bo}],['v_am',{bo:bo}],['v_chu',{bo:bo}]]]};
SOTAY_MR({grade:0,key:'sotay-vl1',title:'Sẵn sàng vào lớp 1',sub:'Tiền tiểu học · bé 5 – 6 tuổi',read:true,nq:6,loi:'Dành cho bé 5 – 6 tuổi. Nghe Oli đọc câu hỏi, nhìn hình rồi chạm vào đáp án. Những bài đầu, bố mẹ ngồi cùng bé nhé!',cd:[
['Đếm và số đến 10','t3w01',P1,[
 [1,'Đếm đến 5',[
  ['Đếm từng vật','<p>Muốn biết có bao nhiêu, con chỉ tay vào <b>từng vật</b> rồi đếm: <b>một, hai, ba, bốn, năm</b>.</p><p>Số đếm cuối cùng là số vật có tất cả.</p>',['vl_hang',[['🍎','🍎','🍎','🍎','🍎']]]],
  ['Các số 1, 2, 3, 4, 5','<p>Mỗi số đếm có một <b>chữ số</b> để viết. Con bấm vào từng số để nghe đọc.</p>'+nut([['1','một'],['2','hai'],['3','ba'],['4','bốn'],['5','năm']]),'']],
  [],null,[['v_dem',{max:5}],['v_nhom',{max:5}]]],
 [2,'Đếm đến 10',[
  ['Đếm tiếp sau 5','<p>Sau năm là: <b>sáu, bảy, tám, chín, mười</b>.</p><p>Vật nào đếm rồi, con gạt sang một bên để khỏi đếm lại.</p>',['vl_hang',[['⭐','⭐','⭐','⭐','⭐','⭐','⭐','⭐','⭐','⭐']]]],
  ['Các số 6, 7, 8, 9, 10','<p>Số <b>10</b> viết bằng hai chữ số: chữ số 1 và chữ số 0.</p>'+nut([['6','sáu'],['7','bảy'],['8','tám'],['9','chín'],['10','mười']]),'']],
  [],null,[['v_dem',{min:6,max:10}],['v_dem2',{max:5}],['v_dem',{min:3,max:10}]]],
 [3,'Số nào đứng sau?',[
  ['Dãy số từ 1 đến 10','<p>Các số xếp thành hàng, số sau lớn hơn số trước <b>một</b>.</p><p>Con đọc to từ 1 đến 10 nhé.</p>',['vl_so',[[1,2,3,4,5,6,7,8,9,10]]]],
  ['Số đứng ngay sau','<p>Sau số 3 là số <b>4</b>. Sau số 7 là số <b>8</b>.</p><p>Muốn tìm số đứng sau, con đếm thêm một.</p>',['vl_so',[[3,'?']]]]],
  [],null,[['v_so_ke',{max:5}],['v_so_ke',{max:10}]]],
 [4,'Nhiều hơn, ít hơn, bằng nhau',[
  ['Ghép đôi để so sánh','<p>Mỗi bạn thỏ nhận một củ cà rốt. Còn một bạn thỏ chưa có cà rốt.</p><p>Vậy thỏ <b>nhiều hơn</b>, cà rốt <b>ít hơn</b>. Nếu không bên nào thừa thì hai bên <b>bằng nhau</b>.</p>',['vl_haihang',['🐰',4,'🥕',3]]]],
  [],null,[['v_nhieu',{}]]],
 [5,'Thêm vào',[
  ['Thêm thì nhiều lên','<p>Có 2 quả táo, mẹ cho thêm 1 quả.</p><p>Con đếm tất cả: một, hai, ba. Có <b>3</b> quả táo.</p>',['vl_gop',['🍎',2,1]]]],
  [],null,[['v_gop',{max:5}],['v_gop',{max:8}]]],
 [6,'Bớt đi',[
  ['Bớt thì ít đi','<p>Có 4 quả bóng bay, 1 quả bay mất.</p><p>Con đếm số còn lại: một, hai, ba. Còn <b>3</b> quả bóng bay.</p>',['vl_hang',[['🎈','🎈','🎈','🎈'],{mo:[3]}]]]],
  [],null,[['v_bot',{max:5}],['v_bot',{max:8}]]],
 [7,'Ôn tập: đếm và số',[],[],[1,6]]]],
['Hình, màu và so sánh','t3w06',P2,[
 [8,'Màu sắc',[
  ['Những màu quanh con','<p>Con bấm vào từng chấm màu để nghe tên.</p>'+nut(V.MAU.map(m=>[m[1],'màu '+m[0]])),''],
  ['Màu của đồ vật','<p>Quả chuối chín màu <b>vàng</b>. Lá cây màu <b>xanh</b>. Quả dâu màu <b>đỏ</b>.</p><p>Con nhìn quanh phòng và nói tên màu của ba đồ vật nhé.</p>','🍌 🍃 🍓']],
  [],null,[['v_mau',{}],['v_mau',{vat:1}]]],
 [9,'Hình tròn, hình vuông, hình tam giác, hình chữ nhật',[
  ['Bốn hình con cần biết','<p><b>Hình tròn</b> tròn như cái đĩa. <b>Hình vuông</b> có bốn cạnh dài bằng nhau.</p><p><b>Hình tam giác</b> có ba cạnh. <b>Hình chữ nhật</b> có hai cạnh dài và hai cạnh ngắn.</p>',['vl_hinh',[]]],
  ['Hình ở quanh ta','<p>Quả bóng tròn. Quyển sách có dạng hình chữ nhật. Miếng pi-da có dạng hình tam giác.</p><p>Con tìm trong nhà một vật hình tròn và một vật hình chữ nhật nhé.</p>','⚽ 📕 🍕']],
  [],null,[['v_hinh',{}],['v_dem_hinh',{}],['v_hinh_vat',{}]]],
 [10,'To hơn, nhỏ hơn',[
  ['So sánh to và nhỏ','<p>Đặt hai vật cạnh nhau rồi nhìn. Vật nào chiếm nhiều chỗ hơn là vật <b>to hơn</b>.</p><p>Con voi to hơn con chuột. Con chuột nhỏ hơn con voi.</p>','🐘 🐭']],
  [],null,[['v_to_nho',{}]]],
 [11,'Dài – ngắn, cao – thấp',[
  ['Dài hơn, ngắn hơn','<p>Đặt hai chiếc bút sát nhau, một đầu bằng nhau.</p><p>Chiếc nào thò ra ở đầu kia là chiếc <b>dài hơn</b>.</p>','✏️ 🖍️'],
  ['Cao hơn, thấp hơn','<p>Hai bạn đứng cạnh nhau trên cùng một mặt sàn.</p><p>Bạn nào đầu nhô lên trên là bạn <b>cao hơn</b>.</p>','🦒 🐕']],
  [],null,[['v_dai',{}],['v_cao',{}]]],
 [12,'Tìm hình khác loại',[
  ['Cùng loại thì giống nhau ở một điểm','<p>Táo, chuối, nho đều là <b>quả</b>.</p><p>Ô tô không phải là quả. Ô tô là hình <b>khác loại</b>.</p>','🍎 🍌 🚗 🍇']],
  [],null,[['v_khac',{}]]],
 [13,'Quy luật lặp lại',[
  ['Tìm nhóm lặp lại','<p>Tròn, vuông, tròn, vuông… Nhóm «tròn, vuông» cứ lặp lại mãi.</p><p>Sau hình vuông sẽ lại là hình <b>tròn</b>.</p>',['dayhinh',[[0,1,0,1,0,1,'?']]]]],
  [],null,[['v_quy_luat',{}],['ql_hinh',{de:1}]]],
 [14,'Ôn tập: hình, màu, so sánh',[],[],[8,13]]]],
['Vị trí và thời gian','t3w08',P3,[
 [15,'Trên – dưới, trong – ngoài',[
  ['Trên và dưới','<p>Quyển sách nằm <b>trên</b> bàn. Con mèo nằm <b>dưới</b> gầm bàn.</p><p>Con đặt một đồ chơi lên trên ghế rồi xuống dưới ghế và nói to vị trí của nó.</p>','📕 🐱'],
  ['Trong và ngoài','<p>Bút chì ở <b>trong</b> hộp bút. Cục tẩy nằm <b>ngoài</b> hộp bút.</p>','✏️ 📦']],
  [],null,[['v_tren_duoi',{}],['v_trong_ngoai',{}]]],
 [16,'Bên trái, bên phải, ở giữa',[
  ['Tay trái, tay phải','<p>Con hỏi bố mẹ xem tay nào là <b>tay phải</b> của con.</p><p>Phía tay phải là <b>bên phải</b>. Phía tay trái là <b>bên trái</b>.</p>','🤚 ✋'],
  ['Ở giữa','<p>Ba bạn đứng thành hàng ngang. Bạn có hai bạn đứng hai bên là bạn đứng <b>ở giữa</b>.</p>','🐶 🐱 🐰']],
  [['+','Khi đi bộ trên đường, em đi sát lề bên phải.'],
   ['-','Bạn đứng ở giữa là bạn đứng ngoài cùng của hàng.','Bạn đứng ở giữa có bạn khác đứng ở cả hai bên.']],null,[['v_trai_phai',{}]]],
 [17,'Sáng, trưa, chiều, tối',[
  ['Một ngày của con','<p><b>Buổi sáng</b> mặt trời mọc, con thức dậy và đi học. <b>Buổi trưa</b> con ăn cơm rồi ngủ trưa.</p><p><b>Buổi chiều</b> con tan học về nhà. <b>Buổi tối</b> trời tối, cả nhà ăn cơm rồi con đi ngủ.</p>','🌅 ☀️ 🌇 🌙']],
  [['Con thức dậy và ăn sáng vào buổi nào?','Buổi sáng','Buổi chiều','Buổi tối'],
   ['Trời tối, có trăng sao là buổi nào?','Buổi tối','Buổi trưa','Buổi sáng'],
   ['Sau buổi trưa là buổi nào?','Buổi chiều','Buổi sáng','Nửa đêm'],
   ['+','Buổi trưa đến sau buổi sáng.'],
   ['+','Buổi chiều đến trước buổi tối.'],
   ['+','Ngủ đủ giấc buổi tối giúp con khoẻ và mau lớn.'],
   ['-','Buổi tối mặt trời chiếu sáng nhất.','Buổi tối trời tối. Mặt trời chiếu sáng vào ban ngày.'],
   ['-','Con ăn bữa sáng vào buổi tối.','Bữa sáng ăn vào buổi sáng, sau khi thức dậy.'],
   ['-','Ban đêm là lúc cả nhà thức dậy đi làm, đi học.','Ban đêm là lúc đi ngủ. Buổi sáng mới thức dậy đi làm, đi học.']]],
 [18,'Hôm qua, hôm nay, ngày mai',[
  ['Ba ngày liền nhau','<p><b>Hôm nay</b> là ngày con đang sống. <b>Hôm qua</b> là ngày vừa trôi qua. <b>Ngày mai</b> là ngày sắp đến.</p>','⬅️ 📅 ➡️'],
  ['Một tuần có bảy ngày','<p>Thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.</p><p>Con đi học từ thứ Hai đến thứ Sáu.</p>','']],
  [['Một tuần có mấy ngày?','7 ngày','5 ngày','10 ngày'],
   ['Ngày đầu tiên con đi học trong tuần là thứ mấy?','Thứ Hai','Thứ Bảy','Chủ nhật'],
   ['Hôm nay là thứ Ba thì ngày mai là thứ mấy?','Thứ Tư','Thứ Hai','Thứ Sáu'],
   ['Hôm nay là thứ Năm thì hôm qua là thứ mấy?','Thứ Tư','Thứ Sáu','Thứ Hai'],
   ['+','Ngày mai là ngày đến sau hôm nay.'],
   ['-','Hôm qua là ngày sắp đến.','Hôm qua là ngày đã qua. Ngày sắp đến là ngày mai.'],
   ['-','Một tuần chỉ có năm ngày.','Một tuần có bảy ngày, từ thứ Hai đến Chủ nhật.']],null,[['v_thu',{}]]]]],
['Chữ cái: o, a, e, u, i, t, c, b, d, đ','t4w05',P4,[
 C(19,['o','ô','ơ']),C(20,['a','ă','â']),C(21,['e','ê']),C(22,['u','ư']),C(23,['i','t','c']),C(24,['b','d','đ']),
 [25,'Ôn tập: 16 chữ cái đầu',[],[],[19,24]]]],
['Chữ cái: l, m, n, h, k, p, q, g, y, s, x, v, r','t5w01',P4,[
 C(26,['l','m','n']),C(27,['h','k']),C(28,['p','q']),C(29,['g','y']),C(30,['s','x']),C(31,['v','r']),
 [32,'Ôn tập: 29 chữ cái',[],[],[[19,24],[26,31]]]]],
['Cầm bút và tô nét','t5w04',P5,[
 [33,'Ngồi đúng, cầm bút đúng',[
  ['Tư thế ngồi viết','<p><b>Lưng thẳng</b>, không tì ngực vào bàn. Hai chân để song song, thoải mái.</p><p>Mắt cách vở khoảng <b>25 đến 30 xăng-ti-mét</b>. Bố mẹ đo giúp con một lần cho quen.</p>','🪑'],
  ['Cầm bút bằng ba ngón tay','<p>Con cầm bút bằng <b>ngón cái, ngón trỏ và ngón giữa</b>. Tay kia giữ mép vở.</p><p>Cầm bút vừa phải, không nắm quá chặt.</p>','✏️']],
  [['Em cầm bút bằng mấy ngón tay?','3 ngón','1 ngón','5 ngón'],
   ['Ba ngón tay cầm bút là những ngón nào?','Ngón cái, ngón trỏ, ngón giữa','Ngón út, ngón cái, ngón áp út','Ngón trỏ, ngón út, ngón áp út'],
   ['+','Khi ngồi viết, lưng em giữ thẳng.'],
   ['+','Tay không cầm bút thì giữ mép vở cho khỏi xô lệch.'],
   ['+','Viết một lúc, em cho mắt và tay nghỉ một chút.'],
   ['-','Ngồi viết thì cúi sát mắt xuống vở cho nhìn rõ.','Cúi sát làm mỏi mắt và hại mắt. Mắt cách vở khoảng 25 đến 30 xăng-ti-mét.'],
   ['-','Nắm bút thật chặt thì viết càng đẹp.','Nắm quá chặt làm mỏi tay. Em cầm bút vừa phải.'],
   ['-','Ngồi viết ở chỗ tối cho mát mắt.','Chỗ tối làm mắt phải cố nhìn. Em ngồi viết ở nơi đủ ánh sáng.']]],
 [34,'Tô nét thẳng, nét xiên',[
  ['Nét ngang, nét thẳng đứng','<p><b>Nét ngang</b> đi từ trái sang phải. <b>Nét thẳng đứng</b> đi từ trên xuống dưới.</p>','<div class="emo" style="font-size:60px;line-height:1.1;font-weight:800">— |</div>'],
  ['Nét xiên','<p><b>Nét xiên phải</b> nghiêng về bên phải. <b>Nét xiên trái</b> nghiêng về bên trái.</p><p>Con tô chậm, đi hết nét rồi mới nhấc bút.</p>','<div class="emo" style="font-size:60px;line-height:1.1;font-weight:800">/ \\</div>']],
  [['Nét nào là nét ngang?','—','|','/'],
   ['Nét nào là nét thẳng đứng?','|','—','\\'],
   ['Nét nào là nét xiên phải?','/','\\','—'],
   ['Nét nào là nét xiên trái?','\\','/','|'],
   ['+','Nét ngang viết từ trái sang phải.'],
   ['+','Chữ «t» có một nét ngang ngắn.'],
   ['-','Nét thẳng đứng viết từ dưới lên trên.','Nét thẳng đứng viết từ trên xuống dưới.'],
   ['-','Nét xiên là nét nằm ngang.','Nét xiên là nét nằm nghiêng.']]],
 [35,'Tô nét cong',[
  ['Ba nét cong','<p><b>Nét cong hở phải</b> giống chữ c. <b>Nét cong hở trái</b> quay ngược lại.</p><p><b>Nét cong kín</b> tròn như chữ o, điểm cuối gặp điểm đầu.</p>','<div class="emo" style="font-size:60px;line-height:1.1;font-weight:800">( ) o</div>']],
  [['Chữ nào được viết bằng một nét cong kín?','o','l','t'],
   ['Nét cong hở phải giống chữ nào?','c','i','x'],
   ['+','Chữ «o» là một nét cong kín.'],
   ['+','Viết nét cong kín, em khép cho kín vòng.'],
   ['-','Chữ «l» là một nét cong tròn.','Chữ «l» là một nét thẳng cao.'],
   ['-','Chữ «c» là một nét cong khép kín.','Chữ «c» là nét cong hở, còn để hở ở bên phải.']]]]],
['Em vào lớp 1','t5w05',P6,[
 [36,'Đồ dùng học tập',[
  ['Bạn của em ở lớp','<p><b>Bút chì</b> để viết và vẽ. <b>Cục tẩy</b> để xoá chỗ viết sai. <b>Thước</b> để kẻ đường thẳng.</p><p><b>Sách</b> để đọc, <b>vở</b> để viết. <b>Cặp</b> đựng tất cả.</p>','✏️ 📏 📕 🎒'],
  ['Giữ gìn đồ dùng','<p>Dùng xong, em cất đồ vào hộp bút và cặp. Em không vẽ bậy lên sách, không bẻ gãy bút.</p><p>Tối nào em cũng <b>soạn cặp</b> cho ngày mai.</p>','🎒']],
  [['Đồ dùng nào để kẻ đường thẳng?','📏 Thước kẻ','✂️ Cái kéo','🎒 Cặp sách'],
   ['Viết sai, em dùng gì để xoá nét bút chì?','Cục tẩy','Thước kẻ','Cái kéo'],
   ['Em viết bài vào đâu?','📓 Quyển vở','📕 Sách truyện','🎒 Cặp sách'],
   ['+','Dùng xong, em cất bút vào hộp bút.'],
   ['+','Tối đến, em soạn cặp cho ngày mai.'],
   ['+','Sách vở cần được giữ sạch, không quăn mép.'],
   ['-','Em vẽ lên sách cho sách đẹp hơn.','Sách để đọc và học. Muốn vẽ, em vẽ vào vở vẽ hoặc giấy.'],
   ['-','Bút chì gãy thì em vứt ngay xuống sàn lớp.','Em nhặt lên, gọt lại hoặc bỏ vào thùng rác.']]],
 [37,'Ở lớp em làm gì?',[
  ['Nề nếp trong lớp','<p>Vào lớp em <b>chào cô giáo</b>. Trong giờ học em ngồi ngay ngắn, lắng nghe cô.</p><p>Muốn nói, em <b>giơ tay</b> và chờ cô gọi. Muốn ra ngoài, em <b>xin phép</b> cô.</p>','🙋'],
  ['Với bạn bè','<p>Em chơi cùng bạn, nhường nhịn bạn. Em nói <b>cảm ơn</b> khi được giúp và <b>xin lỗi</b> khi làm bạn buồn.</p><p>Có chuyện khó, em nói với cô giáo.</p>','🤝']],
  [['Muốn phát biểu, em làm gì?','Giơ tay chờ cô gọi','Nói thật to ngay lúc đó','Chạy lên bảng đứng'],
   ['Bạn cho em mượn bút, em nói gì?','Tớ cảm ơn bạn','Bút này xấu thế','Không nói gì cả'],
   ['Lỡ làm rơi hộp bút của bạn, em nói gì?','Tớ xin lỗi bạn','Tại bạn để đấy','Kệ bạn nhặt lấy'],
   ['+','Vào lớp, em chào cô giáo.'],
   ['+','Muốn đi vệ sinh trong giờ học, em xin phép cô.'],
   ['+','Có chuyện buồn ở lớp, em kể với cô giáo hoặc bố mẹ.'],
   ['-','Trong giờ học, em chạy quanh lớp cho vui.','Trong giờ học em ngồi ngay ngắn. Giờ ra chơi mới là lúc chạy nhảy.'],
   ['-','Bạn đang nói, em nói chen vào ngay.','Em chờ bạn nói xong rồi mới nói.'],
   ['-','Xếp hàng thì em chen lên đứng đầu.','Em đứng đúng chỗ của mình và chờ đến lượt.']]],
 [38,'Tự làm việc của mình',[
  ['Việc em tự làm được','<p>Em tự xúc cơm, tự mặc quần áo, tự đi giày. Em tự đi vệ sinh và <b>rửa tay với xà phòng</b>.</p><p>Em tự xếp sách vở vào cặp.</p>','🥄 👕 👟'],
  ['Chưa làm được thì tập','<p>Lúc đầu còn chậm, không sao cả. Mỗi ngày tập một chút là quen tay.</p><p>Việc khó quá, em nhờ người lớn chỉ cho.</p>','💪']],
  [['Đi vệ sinh xong, em làm gì?','Rửa tay xà phòng','Chạy ngay ra chơi','Lau tay vào áo'],
   ['Ai xếp sách vở vào cặp cho em?','Em tự xếp','Bạn cùng bàn','Cô bán hàng'],
   ['+','Em tự xúc cơm ăn.'],
   ['+','Tập nhiều lần thì việc khó cũng thành quen.'],
   ['+','Trước khi ăn, em rửa tay.'],
   ['-','Lên lớp 1 rồi, em vẫn chờ bố mẹ mặc quần áo cho.','Tự mặc quần áo là việc em làm được và nên tự làm.'],
   ['-','Thử một lần không được thì em bỏ luôn.','Em thử lại nhiều lần, hoặc nhờ người lớn chỉ cho.'],
   ['-','Uống nước xong, em để cốc lăn lóc dưới sàn.','Dùng xong, em cất cốc về đúng chỗ.']]],
 [39,'An toàn khi đến trường',[
  ['Nhớ những điều quan trọng','<p>Em nhớ <b>họ tên của mình</b>, <b>tên bố mẹ</b> và <b>số điện thoại</b> của bố mẹ.</p><p>Em nhớ tên trường, tên lớp và tên cô giáo.</p>','📞'],
  ['Lúc tan học','<p>Tan học em chờ ở chỗ cô dặn. Em chỉ về với <b>người nhà đến đón</b>.</p><p>Người lạ rủ đi hay cho quà: em <b>không đi theo, không nhận</b> và báo ngay cho cô giáo hoặc bác bảo vệ.</p>','🏫']],
  [['Người lạ rủ em đi chơi, em làm gì?','Không đi theo','Đi một lúc thôi','Nhận quà rồi đi'],
   ['Tan học, em chờ bố mẹ ở đâu?','Ở chỗ cô giáo dặn','Ở ngoài đường lớn','Ở quán nước xa'],
   ['+','Em nhớ số điện thoại của bố hoặc mẹ.'],
   ['+','Bị lạc, em đứng yên một chỗ và nhờ bác bảo vệ hoặc chú công an giúp.'],
   ['+','Đi qua đường, em nắm tay người lớn.'],
   ['-','Tan học, em về với bất kì ai rủ.','Em chỉ về với người nhà đến đón.'],
   ['-','Người lạ cho kẹo thì em nhận ngay cho vui.','Em không nhận quà của người lạ và báo cho người lớn.'],
   ['-','Ngồi sau xe máy, em không cần đội mũ bảo hiểm.','Ngồi trên xe máy, em luôn đội mũ bảo hiểm và cài quai.']]],
 [40,'Ôn tập: bé đã sẵn sàng',[],[],[[1,6],[8,13],[15,18],[19,24],[26,31],[33,39]]]]]
]});
/* Tập tô: mỗi lượt luyện mở đầu bằng một hình để tô (bài tô nét thì hai hình). Câu có lời đọc riêng thì sổ tay không đọc thêm các lựa chọn. */
const TO={1:['1','2','3','4','5'],2:['6','7','8','9','10'],19:['o','ô','ơ'],20:['a','ă','â'],21:['e','ê'],22:['u','ư'],23:['i','t','c'],24:['b','d','đ'],
  26:['l','m','n'],27:['h','k'],28:['p','q'],29:['g','y'],30:['s','x'],31:['v','r'],34:['—','|','/','\\'],35:['(',')','o']};
const NET={'—':'nét ngang','|':'nét thẳng đứng','/':'nét xiên phải','\\':'nét xiên trái','(':'nét cong hở phải',')':'nét cong hở trái'};
const ten=(id,g)=>id>=34?(NET[g]||'nét cong kín'):/\d/.test(g)?'số '+g:'chữ '+V.DOC[g];
const goc=SOTAY.luyen;
SOTAY.luyen=function(b,n){
  const ds=TO[b.id]||[],soTo=Math.min(ds.length,b.id>=34?2:1),to=[];
  const con=ds.slice();
  for(let i=0;i<soTo;i++){const g=con.splice(Math.floor(Math.random()*con.length),1)[0];
    to.push({type:'trace',q:'Con tô theo nét mờ nhé!',say:'Con hãy tô theo '+ten(b.id,g)+'.',glyph:g,tag:'Tập tô'})}
  return to.concat(goc(b,Math.max(3,n-soTo)).map(q=>{
    if(q.say)q.quiet=true;
    // Lựa chọn toàn là số thì xếp từ bé đến lớn và giữ nguyên thứ tự ấy trên màn hình.
    if(q.type==='mc'&&q.opts.every(o=>/^\d+$/.test(o))){const dung=q.opts[0];q.opts=q.opts.slice().sort((x,y)=>x-y);q.ans=q.opts.indexOf(dung);q.keep=true}
    return q}))};
})();
