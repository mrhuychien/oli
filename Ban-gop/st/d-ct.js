/* Sổ tay Chính tả (mở rộng, lớp 2 – 5) – nội dung tự biên soạn: quy tắc c/k, g/gh, ng/ngh; các cặp dễ lẫn l – n, ch – tr, s – x, r – d – gi;
   dấu hỏi – dấu ngã; vần iu – iêu, ưu – ươu; vị trí dấu thanh; cặp từ chọn theo nghĩa; từ hay viết sai; quy tắc viết hoa.
   Chính tả theo sách giáo khoa hiện hành (kĩ, lí, khoẻ, hoà). Câu luyện tập do gen-mr-ct.js sinh từ kho hơn 500 từ và câu. */
(function(){
const P1='Phần 1 · Quy tắc e, ê, i',P2='Phần 2 · l hay n',P3='Phần 3 · ch – tr, s – x',P4='Phần 4 · r, d, gi',P5='Phần 5 · Dấu thanh và vần',P6='Phần 6 · Từ dễ lẫn, viết hoa';
const L2='Từ lớp 2',L3='Từ lớp 3',L4='Từ lớp 4';
const G=(k,...ten)=>ten.map(t=>[t,{k:k}]);
SOTAY_MR({grade:0,key:'sotay-ct',title:'Sổ tay Chính tả',sub:'Mở rộng · lớp 2 đến lớp 5',read:false,nq:8,loi:'Viết đúng l – n, ch – tr, s – x, r – d – gi, dấu hỏi – dấu ngã và viết hoa. Mỗi bài có mẹo nhớ, mỗi lần luyện là một bộ từ khác.',cd:[
['Quy tắc e, ê, i','t4w04',P1,[
 [1,'c, k hay q?',[
  ['Nhìn chữ đứng sau','<p>Trước <b>i, e, ê</b> em viết <b>k</b>: kính, kẻ, kể.</p><p>Trước các nguyên âm còn lại (a, ă, â, o, ô, ơ, u, ư) em viết <b>c</b>: cá, cò, cô, củ.</p>','🔑'],
  ['Chữ q luôn đi với u','<p>Chữ <b>q</b> không đứng một mình. Nó luôn đi cùng <b>u</b> thành <b>qu</b>: quả, quê, quạt, quyển.</p>','🍐']],
  [['Trước các chữ i, e, ê, em viết chữ nào?','k','c','q'],
   ['Trước các chữ a, o, u, em viết chữ nào?','c','k','gh'],
   ['+','Chữ q luôn đi cùng chữ u.'],
   ['-','Trước chữ a, em viết k: «ká».','Trước a viết c: «cá». Chữ k chỉ đứng trước i, e, ê.']],null,G('ck','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [2,'g hay gh?',[
  ['Cùng một quy tắc','<p>Trước <b>i, e, ê</b> em viết <b>gh</b>: ghi, ghế, ghé.</p><p>Trước các nguyên âm còn lại em viết <b>g</b>: gà, gỗ, gương, gần.</p>','🪑'],
  ['Từ có cả g và gh','<p>Mỗi tiếng tự xét chữ đứng sau nó: <b>gồ ghề</b>, <b>gập ghềnh</b>, <b>ghê gớm</b>.</p>','⛰️']],
  [['Tiếng nào viết đúng quy tắc g – gh?','ghế','gế','ghà'],
   ['+','Trước e, ê, i em viết gh.'],
   ['-','«gh» đứng được trước chữ a, như «ghà».','Trước a viết g: «gà».']],null,G('ggh','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [3,'ng hay ngh?',[
  ['Vẫn là e, ê, i','<p>Trước <b>i, e, ê</b> em viết <b>ngh</b>: nghỉ, nghe, nghề.</p><p>Trước các nguyên âm còn lại em viết <b>ng</b>: ngà, ngô, ngủ, ngày.</p>','👂'],
  ['Ba anh em k, gh, ngh','<p><b>k, gh, ngh</b> chỉ đứng trước <b>i, e, ê</b>.</p><p><b>c, g, ng</b> đứng trước các nguyên âm còn lại. Nhớ một quy tắc là viết đúng cả ba cặp.</p>','👨‍👩‍👦']],
  [['Ba chữ nào chỉ đứng trước i, e, ê?','k, gh, ngh','c, g, ng','l, m, n'],
   ['+','«nghỉ ngơi»: tiếng thứ nhất viết ngh, tiếng thứ hai viết ng.'],
   ['-','«ngh» đứng được trước chữ o, như «nghon».','Trước o viết ng: «ngon».']],null,G('ngngh','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [4,'Ôn tập: c – k, g – gh, ng – ngh',[],[],[1,3]]]],
['l hay n','t4w05',P2,[
 [5,'l hay n: từ quen thuộc',[
  ['Đọc cho đúng thì viết đúng','<p>Đọc <b>l</b>: đầu lưỡi cong lên chạm lợi trên rồi bật xuống, hơi thoát ra ở hai bên lưỡi.</p><p>Đọc <b>n</b>: đầu lưỡi chạm lợi trên, hơi đi lên mũi.</p><p>Thử bịt mũi: nói «na» thấy nghẹt tiếng, nói «la» vẫn rõ.</p>','👃'],
  ['Nhớ theo từng nhóm','<p><b>l</b>: lá, lúa, làng, lớp, lời, lắng nghe, lo lắng.</p><p><b>n</b>: nước, núi, nắng, nón, năm, nấu, nóng nực.</p>','🌾']],
  [['Khi bịt mũi, âm nào bị nghẹt tiếng?','n','l','cả hai'],
   ['+','Đọc âm n thì hơi đi lên mũi.']],null,G('ln','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [6,'l hay n: mẹo từ láy',[
  ['Láy âm đầu thì giống nhau','<p>Hai tiếng láy lại âm đầu thì <b>cùng l</b> hoặc <b>cùng n</b>.</p><p>lung linh, lấp lánh, long lanh, lặng lẽ.</p><p>no nê, nô nức, nườm nượp, nâng niu.</p>','✨'],
  ['Gặp oa, oe, uâ, uy thì viết l','<p>Chữ <b>n</b> hầu như không đi với các vần <b>oa, oă, oe, uâ, uy</b>.</p><p>Gặp những vần này em viết <b>l</b>: cái loa, loay hoay, loé sáng, luân phiên, luyện tập, luỹ tre.</p>','📢']],
  [['Hai tiếng của từ láy «…ung …inh» cùng bắt đầu bằng chữ nào?','l','n','một l, một n'],
   ['+','Trước vần «uyên» em viết l: luyện tập.'],
   ['-','«nung ninh» là cách viết đúng của từ tả ánh sáng lấp lánh.','Viết đúng là «lung linh».']],null,G('ln2','ct_dien','ct_dung','ct_sai','ct_dien'),null,L3],
 [7,'l hay n: trong câu',[
  ['Đọc cả câu rồi mới chọn','<p>Nhiều tiếng có cả hai cách viết, mỗi cách một nghĩa: <b>lắng</b> nghe – trời <b>nắng</b>, đi <b>lên</b> – <b>nên</b> làm, <b>lo</b> lắng – ăn <b>no</b>.</p><p>Em đọc cả câu, hiểu nghĩa rồi mới chọn chữ.</p>','🔍'],
  ['Mười lăm, hai mươi lăm','<p>Số 5 đứng sau hàng chục đọc và viết là <b>lăm</b>: mười lăm, hai mươi lăm.</p><p>Còn <b>năm</b> học, <b>năm</b> ngón tay thì viết n.</p>','5️⃣']],
  [['Số 15 viết bằng chữ là gì?','mười lăm','mười năm','mười nhăm'],
   ['-','«Em nắng nghe cô giảng bài» viết đúng chính tả.','Viết đúng là «lắng nghe». «Nắng» là ánh mặt trời.']],null,G('lnc','ct_dien','ct_dien'),null,L2],
 [8,'Ôn tập: l – n',[],[],[5,7]]]],
['ch – tr, s – x','t3w09',P3,[
 [9,'ch hay tr: từ quen thuộc',[
  ['Hai nhóm từ nên thuộc','<p><b>tr</b>: trường, trăng, tre, trâu, tranh, trẻ em, trung thu, trả lời, trồng cây, trò chơi.</p><p><b>ch</b>: chăm chỉ, chào hỏi, chạy, chim, chiều, chờ đợi, chuẩn bị, chúc mừng.</p>','🏫'],
  ['Giọng miền Bắc đọc giống nhau','<p>Ở nhiều nơi, «ch» và «tr» đọc giống nhau nên không nghe mà đoán được.</p><p>Em nhớ mặt chữ của từng từ và tra từ điển khi chưa chắc.</p>','📖']],
  [['+','«trường học» và «chăm chỉ» đều viết đúng chính tả.'],
   ['-','«chung thu» là cách viết đúng tên Tết của thiếu nhi.','Viết đúng là «Trung thu».']],null,G('chtr','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [10,'ch hay tr: mẹo nhớ',[
  ['Đồ dùng trong nhà, người thân: viết ch','<p>Tên nhiều đồ dùng trong nhà viết <b>ch</b>: chăn, chiếu, chảo, chổi, chén, chai, chậu.</p><p>Từ gọi người thân cũng viết <b>ch</b>: cha, chú, cháu, chị, chồng, chắt.</p>','🏠'],
  ['Gặp oa, oă, oe, uê thì viết ch','<p>Chữ <b>tr</b> không đi với các vần <b>oa, oă, oe, uê</b>.</p><p>Gặp những vần này em viết <b>ch</b>: choáng váng, loắt choắt, sáng choang, choàng áo.</p>','💡']],
  [['Tên đồ dùng trong nhà như chăn, chổi, chén thường viết bằng chữ nào?','ch','tr','cả hai đều được'],
   ['+','Từ gọi người thân như cha, chú, chị, cháu đều viết ch.'],
   ['-','Trước vần «oang» em viết tr: «troáng váng».','Chữ tr không đi với vần có oa. Viết đúng là «choáng váng».']],null,G('chtr2','ct_dien','ct_dien','ct_dung'),null,L3],
 [11,'s hay x: từ quen thuộc',[
  ['Hai nhóm từ nên thuộc','<p><b>s</b>: sách, sáng, sông, sao, sạch sẽ, sẵn sàng, suy nghĩ, sức khoẻ, học sinh.</p><p><b>x</b>: xe, xanh, xa, xem, xin lỗi, xếp hàng, mùa xuân, xinh xắn.</p>','⭐'],
  ['Từ có cả s và x','<p>Có những từ mỗi tiếng một chữ. Em nhớ nguyên cả từ: <b>xuất sắc</b>, <b>sắp xếp</b>, <b>sản xuất</b>, <b>xứ sở</b>.</p>','🏅']],
  [['+','«xuất sắc»: tiếng đầu viết x, tiếng sau viết s.'],
   ['-','«xắp sếp» là cách viết đúng.','Viết đúng là «sắp xếp».']],null,G('sx','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [12,'s hay x: mẹo nhớ',[
  ['Gặp oa, oă, oe, uê thường viết x','<p>Các vần <b>oa, oă, oe, uê</b> thường đi với <b>x</b>: xoa, xoay, xoăn, xoè, xuề xoà, xoá.</p><p>Nhớ riêng mấy từ viết <b>s</b>: soạn bài, kiểm soát, suất cơm, suýt ngã.</p>','🌀'],
  ['Cây và con vật: nhiều tên viết s','<p>Tên nhiều loài cây và con vật viết <b>s</b>: sen, sim, sung, sả, sắn; sáo, sâu, sên, sò, sóc, sói, sư tử.</p><p>Vẫn có tên viết <b>x</b> cần nhớ riêng: xoài, xoan, xương rồng.</p>','🦁']],
  [['Tiếng nào viết đúng?','xoay','soay','soăn'],
   ['+','«soạn bài» và «kiểm soát» viết s dù có vần oan, oat.'],
   ['-','Tên cây, tên con vật lúc nào cũng viết s.','Phần lớn viết s, nhưng vẫn có xoài, xoan, xương rồng viết x.']],null,G('sx2','ct_dien','ct_dien','ct_dung'),null,L3],
 [13,'Ôn tập: ch – tr, s – x',[],[],[9,12]]]],
['r, d hay gi','t4w09',P4,[
 [14,'r, d hay gi: từ quen thuộc',[
  ['Ba nhóm từ nên thuộc','<p><b>r</b>: rõ ràng, rực rỡ, rung rinh, rủ rê, rừng, rau, rửa.</p><p><b>d</b>: dễ dàng, dịu dàng, dạy dỗ, dọn dẹp, dũng cảm, du lịch.</p><p><b>gi</b>: giúp đỡ, giữ gìn, gia đình, giáo dục, giải thích, giờ học.</p>','📚'],
  ['Chữ r rung đầu lưỡi','<p>Khi đọc đúng, <b>r</b> làm đầu lưỡi rung nhẹ. Nhiều từ tả tiếng động và sự rung viết <b>r</b>: róc rách, rì rào, rầm rầm, rung rinh.</p>','🌊']],
  [['+','Nhiều từ tả tiếng động như «rì rào», «róc rách» viết r.'],
   ['-','«dúp đỡ» là cách viết đúng.','Viết đúng là «giúp đỡ».']],null,G('rdgi','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [15,'r, d hay gi: mẹo nhớ',[
  ['Gặp oa, oe, uê, uy thì viết d','<p>Chữ <b>r</b> và <b>gi</b> không đi với các vần <b>oa, oe, uê, uy</b>.</p><p>Gặp những vần này em viết <b>d</b>: doạ nạt, doanh trại, duyệt binh, duy nhất, duyên dáng.</p>','🎖️'],
  ['Từ láy giữ nguyên âm đầu','<p>Láy âm đầu thì hai tiếng viết giống nhau: <b>r</b>ì <b>r</b>ào, <b>r</b>ung <b>r</b>inh; <b>d</b>ịu <b>d</b>àng, <b>d</b>ễ <b>d</b>ãi; <b>gi</b>òn <b>gi</b>ã, <b>gi</b>ục <b>gi</b>ã.</p>','🔁']],
  [['Trước vần «uyên», em viết chữ nào?','d','r','gi'],
   ['+','«dịu dàng»: hai tiếng cùng viết d.'],
   ['-','«roanh trại» là cách viết đúng.','Chữ r không đi với vần có oa. Viết đúng là «doanh trại».']],null,G('rdgi2','ct_dien','ct_dien','ct_dung'),null,L3],
 [16,'r, d hay gi: chọn theo nghĩa',[
  ['Khác chữ là khác nghĩa','<p><b>dành</b> tiền, để dành – tranh <b>giành</b>.</p><p><b>rán</b> trứng – <b>dán</b> tranh – con <b>gián</b>.</p><p>sợi <b>dây</b> – một <b>giây</b>. Quyển sách <b>dày</b> – đôi <b>giày</b>.</p>','⚖️'],
  ['Đọc cả câu rồi mới chọn','<p>Con <b>dao</b> để cắt. Cô <b>giao</b> bài. Người bán hàng <b>rao</b>.</p><p>Gặp tiếng có nhiều cách viết, em đọc cả câu để hiểu nghĩa trước.</p>','🔍']],
  [['Tiếng nào chỉ việc cất tiền lại để dùng sau?','dành','giành','rành'],
   ['Tiếng nào là tên một đơn vị đo thời gian?','giây','dây','rây'],
   ['Đồ vật nào để đi vào chân?','giày','dày','rày']],null,G('rdgi3','ct_dien','ct_dien'),null,L3],
 [17,'Ôn tập: r – d – gi',[],[],[14,16]]]],
['Dấu thanh và vần','t4w02',P5,[
 [18,'Dấu hỏi hay dấu ngã: từ quen thuộc',[
  ['Đọc chậm, nghe kĩ','<p>Thanh <b>hỏi</b> đi xuống rồi vòng lên nhẹ: cỏ, củ, vở, hỏi.</p><p>Thanh <b>ngã</b> gãy ở giữa rồi vút lên cao: cũ, vỡ, ngã, mũ.</p>','🎵'],
  ['Khác dấu là khác nghĩa','<p><b>nghỉ</b> ngơi – suy <b>nghĩ</b>. <b>vẽ</b> tranh – vui <b>vẻ</b>. <b>sữa</b> chua – <b>sửa</b> chữa.</p><p><b>nỗi</b> buồn – <b>nổi</b> tiếng. <b>bão</b> to – <b>bảo</b> vệ.</p>','⚖️']],
  [['Tiếng nào chỉ việc dùng bút màu tạo ra bức tranh?','vẽ','vẻ','vé'],
   ['+','«nghỉ ngơi» viết dấu hỏi, «suy nghĩ» viết dấu ngã.'],
   ['-','«sữa chữa» là cách viết đúng khi nói về việc làm cho hết hỏng.','Viết đúng là «sửa chữa». «Sữa» là thức uống.']],null,G('hoinga','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [19,'Dấu hỏi hay dấu ngã: mẹo từ láy',[
  ['Hai nhóm dấu trong từ láy','<p>Trong từ láy, dấu của hai tiếng thường cùng một nhóm.</p><p><b>Nhóm 1: ngang – sắc – hỏi.</b> vui vẻ, mát mẻ, sáng sủa, nhỏ nhắn.</p><p><b>Nhóm 2: huyền – nặng – ngã.</b> sạch sẽ, buồn bã, đẹp đẽ, sẵn sàng.</p>','👫'],
  ['Cách dùng mẹo','<p>Tiếng kia mang thanh <b>ngang hoặc sắc</b> thì em chọn <b>dấu hỏi</b>: vất vả, trong trẻo.</p><p>Tiếng kia mang thanh <b>huyền hoặc nặng</b> thì em chọn <b>dấu ngã</b>: vội vã, dễ dàng.</p><p>Vài từ không theo mẹo, cần nhớ riêng: ngoan ngoãn, khe khẽ, niềm nở, bền bỉ.</p>','🧩']],
  [['Trong từ láy, dấu hỏi cùng nhóm với hai thanh nào?','ngang và sắc','huyền và nặng','huyền và ngã'],
   ['Tiếng kia mang dấu nặng thì em chọn dấu nào?','dấu ngã','dấu hỏi','dấu sắc'],
   ['+','«mạnh mẽ»: «mạnh» mang dấu nặng nên «mẽ» viết dấu ngã.'],
   ['-','«ngoan ngoãn» viết theo đúng mẹo hai nhóm dấu.','«Ngoan» mang thanh ngang nhưng «ngoãn» lại viết dấu ngã. Đây là từ cần nhớ riêng.']],null,G('hoinga2','ct_dien','ct_dien','ct_dung'),null,L3],
 [20,'iu – iêu, ưu – ươu',[
  ['iu và iêu','<p><b>iu</b>: chịu khó, dịu dàng, nhỏ xíu, líu lo, ríu rít, trĩu quả.</p><p><b>iêu</b>: buổi chiều, nhiều, hiểu bài, kì diệu, yêu quý, cánh diều.</p>','🪁'],
  ['ưu và ươu','<p>Vần <b>ươu</b> chỉ có trong ít tiếng: con hươu, ốc bươu, chim khướu, cái bướu.</p><p>Còn lại thường là <b>ưu</b>: con cừu, cứu giúp, mưu trí, bưu điện, lưu ý, quả lựu.</p>','🦌']],
  [['Con vật nào có tên viết bằng vần «ươu»?','con hươu','con cừu','con cua'],
   ['+','«bưu điện» viết vần ưu.'],
   ['-','«con hưu» là cách viết đúng tên con vật có sừng nhiều nhánh.','Viết đúng là «con hươu». «Hưu» có trong «nghỉ hưu».']],null,G('iuuu','ct_dien','ct_dung','ct_sai','ct_dien'),null,L2],
 [21,'Đặt dấu thanh ở đâu?',[
  ['Dấu thanh đặt ở âm chính','<p>Tiếng có <b>iê, yê, uô, ươ</b> và có âm cuối: dấu đặt ở <b>chữ cái thứ hai</b> của âm chính.</p><p>ti<b>ế</b>ng, chuy<b>ệ</b>n, mu<b>ố</b>n, nư<b>ớ</b>c, đư<b>ờ</b>ng.</p>','📍'],
  ['ia, ua, ưa','<p>Tiếng có <b>ia, ua, ưa</b> (không có âm cuối): dấu đặt ở <b>chữ cái thứ nhất</b>.</p><p>m<b>í</b>a, m<b>ú</b>a, l<b>ử</b>a, c<b>ủ</b>a, b<b>ữ</b>a.</p><p>Riêng «qu» và «gi» là âm đầu nên viết: qu<b>ả</b>, gi<b>á</b>.</p>','🎯']],
  [['Trong tiếng «nước», dấu sắc đặt trên chữ nào?','ơ','ư','c'],
   ['Trong tiếng «múa», dấu sắc đặt trên chữ nào?','u','a','m'],
   ['+','Tiếng «muốn» có âm cuối n nên dấu sắc đặt trên chữ ô.'],
   ['-','Tiếng «mía» đặt dấu sắc trên chữ a.','Tiếng «mía» không có âm cuối nên dấu đặt ở chữ cái thứ nhất của âm chính: chữ i.']],null,G('dau','ct_dien','ct_dien','ct_dung'),null,L4],
 [22,'Ôn tập: dấu thanh và vần',[],[],[18,21]]]],
['Từ dễ lẫn và viết hoa','t5w05',P6,[
 [23,'Cặp từ dễ lẫn',[
  ['chuyện và truyện','<p><b>chuyện</b> là việc được kể bằng lời: kể chuyện, câu chuyện, nói chuyện, trò chuyện.</p><p><b>truyện</b> là tác phẩm được viết ra, in thành sách: truyện tranh, truyện cổ tích, quyển truyện.</p>','📖'],
  ['Thêm vài cặp nữa','<p>học <b>sinh</b>, <b>sinh</b> nhật – <b>xinh</b> đẹp. Con <b>sâu</b>, giếng <b>sâu</b> – <b>xâu</b> kim.</p><p>tập <b>trung</b>, <b>trung</b> thu – <b>chung</b> sức, của <b>chung</b>. <b>truyền</b> hình – bóng <b>chuyền</b>.</p>','👯']],
  [['Sách có tranh vẽ kể một câu chuyện gọi là gì?','truyện tranh','chuyện tranh','truyện chanh'],
   ['+','«kể chuyện» và «nói chuyện» đều viết ch.'],
   ['-','«học xinh» là cách viết đúng.','Viết đúng là «học sinh». «Xinh» có trong «xinh đẹp».']],null,G('cap','ct_dien','ct_dien'),null,L3],
 [24,'Những từ hay viết sai',[
  ['Nhìn kĩ từng tiếng','<p>Nhiều từ quen miệng nhưng dễ viết nhầm: <b>xuất sắc</b>, <b>sắp xếp</b>, <b>chia sẻ</b>, <b>sử dụng</b>, <b>tham quan</b>, <b>giữ gìn</b>.</p><p>Em đọc chậm từng tiếng, che đi rồi tự viết lại.</p>','👀'],
  ['Sổ từ của riêng em','<p>Mỗi lần viết sai một từ, em chép lại từ đó ba lần vào một trang riêng.</p><p>Cuối tuần mở ra đọc lại. Từ nào viết đúng ba lần liền thì gạch đi.</p>','📒']],
  [['+','Chép lại từ mình hay viết sai là một cách sửa lỗi chính tả.'],
   ['-','Viết sai chính tả thì người đọc vẫn luôn hiểu đúng ý.','Sai một chữ có thể thành nghĩa khác, như «tranh giành» và «để dành».']],null,G('sai','ct_dien','ct_sai','ct_dien'),null,L3],
 [25,'Viết hoa tên người, tên địa lí Việt Nam',[
  ['Mỗi tiếng một chữ hoa','<p>Tên người và tên địa lí Việt Nam: viết hoa <b>chữ cái đầu của mỗi tiếng</b>.</p><p>Nguyễn Văn An, Võ Thị Sáu, Hà Nội, Hải Phòng, Trường Sa.</p>','✍️'],
  ['Từ gọi chung không viết hoa','<p>Từ đứng trước tên riêng để gọi chung (sông, núi, hồ, đảo, bạn, cô) <b>không viết hoa</b>.</p><p>sông Hồng, núi Ba Vì, hồ Gươm, bạn Minh Anh.</p>','🏞️']],
  [['+','Tên người Việt Nam viết hoa chữ cái đầu của mỗi tiếng.'],
   ['-','Trong «sông Hồng», cả hai tiếng đều phải viết hoa.','«Sông» là từ gọi chung, chỉ viết hoa tên riêng «Hồng».']],null,[['ct_hoa',{loai:'nguoi'}],['ct_hoa',{loai:'dia'}],['ct_hoa',{loai:'loai'}]],null,L2],
 [26,'Viết hoa tên nước ngoài, tên cơ quan',[
  ['Tên nước ngoài','<p>Tên phiên âm: viết hoa chữ cái đầu của <b>mỗi bộ phận</b>, các tiếng trong một bộ phận nối bằng gạch nối: Lu-i Pa-xtơ, Mát-xcơ-va, Pa-ri.</p><p>Tên đọc theo âm Hán Việt viết như tên Việt Nam: Bắc Kinh, Nhật Bản, Hàn Quốc.</p>','🌍'],
  ['Tên cơ quan, tổ chức','<p>Viết hoa chữ cái đầu của <b>mỗi bộ phận tạo thành tên</b>.</p><p>Trường Tiểu học Kim Đồng, Bộ Giáo dục và Đào tạo, Đội Thiếu niên Tiền phong Hồ Chí Minh.</p>','🏛️']],
  [['+','Tên nước ngoài phiên âm dùng gạch nối giữa các tiếng trong một bộ phận.'],
   ['-','Tên «Nhật Bản» phải viết có gạch nối: «Nhật-bản».','«Nhật Bản» đọc theo âm Hán Việt nên viết như tên Việt Nam.']],null,[['ct_hoa',{loai:'ngoai'}],['ct_hoa',{loai:'hanviet'}],['ct_hoa',{loai:'coquan'}]],null,L4],
 [27,'Ôn tập cuối sổ',[],[],[[1,3],[5,7],[9,12],[14,16],[18,21],[23,26]]]]]
]});
})();
