/* Sổ tay Tiếng Việt 1 – nội dung tự biên soạn; chỉ dùng tên bài, tên chủ điểm của SGK Tiếng Việt 1 (Kết nối tri thức với cuộc sống) để đối chiếu. */
(function(){
const S1=n=>'SGK Tiếng Việt 1 · tập một · bài '+n;
const V=(id,ten,am,tu,cau)=>({id:id,ten:ten,am:am,tu:tu,cau:cau||'',sgk:S1(id)});
const O=(id,a,b,ten)=>({id:id,ten:ten||'Ôn tập và kể chuyện',on:[a,b],sgk:S1(id)});
const T=(n,ten,isl,bai)=>({ten:ten,isl:isl,tap:'Tập một · Học chữ, học vần',nhan:'Tuần '+n,mo:'Tuần '+n+' · '+bai.length+' bài học',bai:bai});
const C=(n,ten,isl,sgk,doc,tu,them)=>({ten:ten,isl:isl,tap:'Tập hai · Luyện đọc, luyện viết',nhan:'Chủ điểm '+n,mo:'Chủ điểm '+n+' · SGK tập hai',bai:[
  {id:100+n*2-1,no:'📖',so:'Đọc hiểu',ten:doc.ten,sgk:'Chủ điểm '+n+': '+ten,parts:[{p:'sgk',d:'Các bài đọc của chủ điểm <b>'+ten+'</b> trong SGK: '+sgk+'.'},doc]},
  {id:100+n*2,no:'✏️',so:'Luyện tập',ten:'Từ ngữ và chính tả',sgk:'Chủ điểm '+n+': '+ten,parts:[{p:'tu',ten:'Từ ngữ',tu:tu}].concat(them)}]});
SOTAY_TV({grade:1,key:'sotay-tv1',title:'Sổ tay Tiếng Việt 1',sub:'Kết nối tri thức với cuộc sống',read:true,nq:8,loi:'Mỗi hòn đảo là một tuần học. Nghe, đọc theo, tập tô rồi luyện tập nhé!',cd:[
T(1,'a, b, c, e, ê','t4w05',[
 V(1,'A a',['a'],'cá|🐟, gà|🐔, lá|🍃, bà|👵, ba ba|🐢'),
 V(2,'B b, dấu huyền',['b','huyền'],'bà|👵, bò|🐄, bé|👶, ba ba|🐢, gà|🐔, cà|🍆','A, bà!'),
 V(3,'C c, dấu sắc',['c','sắc'],'cá|🐟, cà|🍆, cua|🦀, cáo|🦊, lá|🍃, bé|👶','Bà có cá.'),
 V(4,'E e, Ê ê',['e','ê'],'bé|👶, xe|🚗, kem|🍦, bê|🐮, dê|🐐, lê|🍐','Bé bế bê.'),
 O(5,1,4)]),
T(2,'o, ô, d, đ, ơ','t5w05',[
 V(6,'O o, dấu hỏi',['o','hỏi'],'bò|🐄, ong|🐝, cỏ|🌿, thỏ|🐇, hổ|🐅, khỉ|🐒','Bò có cỏ.'),
 V(7,'Ô ô, dấu nặng',['ô','nặng'],'ô|☂️, cô|👩‍🏫, bố|👨, kẹo|🍬, vịt|🦆, ngựa|🐴','Bố bế bé.'),
 V(8,'D d, Đ đ',['d','đ'],'dê|🐐, dừa|🥥, dép|👡, đèn|💡, đàn|🎸, đá bóng|⚽','Bé có dế.'),
 V(9,'Ơ ơ, dấu ngã',['ơ','ngã'],'bơ|🥑, cờ|🚩, nơ|🎀, mũ|🧢, sữa|🥛, đũa|🥢','Bé có cờ đỏ.'),
 O(10,6,9)]),
T(3,'i, k, h, l, u, ư, ch, kh','t3w09',[
 V(11,'I i, K k',['i','k'],'kem|🍦, kẹo|🍬, kéo|✂️, kiến|🐜, khỉ|🐒, bí|🎃','Bé có kẹo.'),
 V(12,'H h, L l',['h','l'],'hổ|🐅, hoa|🌸, hề|🤡, lá|🍃, lê|🍐, lợn|🐖','Bà hái lê.'),
 V(13,'U u, Ư ư',['u','ư'],'cú|🦉, mũ|🧢, dù|🪂, thư|✉️, sư tử|🦁, đu đủ','Bé có mũ đỏ.'),
 V(14,'Ch ch, Kh kh',['ch','kh'],'chó|🐕, chim|🐦, chuối|🍌, chanh|🍋, khỉ|🐒, khăn|🧣, khoai|🍠','Chú khỉ có chuối.'),
 O(15,11,14)]),
T(4,'m, n, g, gi, gh, nh, ng, ngh','t4w09',[
 V(16,'M m, N n',['m','n'],'mèo|🐈, mẹ|👩, mưa|🌧️, nơ|🎀, nấm|🍄, núi|⛰️, nón|👒','Mẹ mua nơ.'),
 V(17,'G g, Gi gi',['g','gi'],'gà|🐔, gấu|🐻, gỗ, giỏ|🧺, giày|👟, giường|🛏️, gió|🌬️','Dì cho bé giỏ cá.'),
 V(18,'Gh gh, Nh nh',['gh','nh'],'ghế|🪑, ghẹ|🦀, ghi|✍️, nhà|🏠, nho|🍇, nhện|🕷️, nhẫn|💍','Nhà bà có ghế gỗ.'),
 V(19,'Ng ng, Ngh ngh',['ng','ngh'],'ngựa|🐴, ngô|🌽, ngỗng|🦢, ngủ|😴, nghé|🐃, nghe|👂','Bé nghe bà kể.'),
 O(20,16,19)]),
T(5,'r, s, t, tr, th, ia, ua, ưa','t5w01',[
 V(21,'R r, S s',['r','s'],'rùa|🐢, rắn|🐍, rau|🥬, sao|⭐, sóc|🐿️, sách|📚, sen','Sẻ ở tổ, rùa ở hồ.'),
 V(22,'T t, Tr tr',['t','tr'],'táo|🍎, tôm|🦐, tai|👂, tay|✋, tre|🎋, trăng|🌙, trứng|🥚, trống|🥁','Bé tô lá tre.'),
 V(23,'Th th, ia',['th','ia'],'thỏ|🐇, thư|✉️, thuyền|⛵, thước|📏, thìa|🥄, đĩa|🍽️, mía, bìa','Bé chia mía cho thỏ.'),
 V(24,'ua, ưa',['ua','ưa'],'cua|🦀, rùa|🐢, đũa|🥢, búa|🔨, dưa|🍉, mưa|🌧️, ngựa|🐴, sữa|🥛, cửa|🚪','Mẹ mua dưa.'),
 O(25,21,24)]),
T(6,'ph, qu, v, x, y','t3w04',[
 V(26,'Ph ph, Qu qu',['ph','qu'],'phở|🍜, phà|⛴️, pha trà|🍵, quà|🎁, quả cam|🍊, quần|👖','Bà cho bé quà quê.'),
 V(27,'V v, X x',['v','x'],'voi|🐘, vịt|🦆, vở|📓, ví|👛, xe|🚗, xoài|🥭, xương|🦴, xô','Bé vẽ xe.'),
 V(28,'Y y',['y'],'y tá|👩‍⚕️, yêu|❤️, tay|✋, máy bay|✈️, cây|🌳','Dì Tư là y tá.'),
 {id:29,ten:'Luyện tập chính tả',sgk:S1(29),parts:[{p:'ct',cap:'c/k'},{p:'ct',cap:'g/gh'},{p:'ct',cap:'ng/ngh'}]},
 O(30,26,28)]),
T(7,'an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm','t3w01',[
 V(31,'an, ăn, ân',['an','ăn','ân'],'đàn|🎸, bạn|👫, bàn chân|🦶, khăn|🧣, rắn|🐍, cân|⚖️, sân|🏟️','Bạn Lan có khăn.'),
 V(32,'on, ôn, ơn',['on','ôn','ơn'],'nón|👒, gà con|🐥, bốn|4️⃣, thôn, lợn|🐖, cơn mưa|🌧️','Nhà bà có bốn con lợn.'),
 V(33,'en, ên, in, un',['en','ên','in','un'],'kèn|🎺, đèn|💡, nến|🕯️, nhện|🕷️, pin|🔋, chín|9️⃣, bún|🍜, mưa phùn|🌦️, sen','Bé Sen có đèn pin.'),
 V(34,'am, ăm, âm',['am','ăm','âm'],'cam|🍊, tám|8️⃣, năm|5️⃣, tắm|🛁, nấm|🍄, đầm|👗, ấm','Mẹ mua năm quả cam.'),
 O(35,31,34)]),
T(8,'om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi','t4w01',[
 V(36,'om, ôm, ơm',['om','ôm','ơm'],'tôm|🦐, cơm|🍚, xóm|🏘️, rơm, chôm chôm, đom đóm','Bữa cơm có tôm.'),
 V(37,'em, êm, im, um',['em','êm','im','um'],'kem|🍦, em bé|👶, đêm|🌃, đếm|🔢, chim|🐦, tim|❤️, tôm hùm|🦞, chùm nho|🍇, kim','Em bé xem chim.'),
 V(38,'ai, ay, ây',['ai','ay','ây'],'tai|👂, hai|2️⃣, tay|✋, máy bay|✈️, váy|👗, cây|🌳, mây|☁️','Bé vẫy tay chào thầy.'),
 V(39,'oi, ôi, ơi',['oi','ôi','ơi'],'voi|🐘, còi|📯, nồi|🍲, môi|👄, bơi|🏊, chơi bóng|⚽','Voi con đi chơi.'),
 O(40,36,39)]),
T(9,'ui, ưi, ao, eo, au, âu, êu, iu, ưu','t3w06',[
 V(41,'ui, ưi',['ui','ưi'],'núi|⛰️, túi|👜, mũi|👃, vui|😊, gửi thư|✉️, ngửi','Bé gửi thư cho bà.'),
 V(42,'ao, eo',['ao','eo'],'sao|⭐, táo|🍎, áo|👕, cáo|🦊, mèo|🐈, kẹo|🍬, kéo|✂️','Mèo trèo cây cao.'),
 V(43,'au, âu, êu',['au','âu','êu'],'rau|🥬, tàu|🚂, sáu|6️⃣, gấu|🐻, cầu|🌉, trâu|🐃, dâu|🍓, lều|⛺, chim sếu','Gấu ở trong lều.'),
 V(44,'iu, ưu',['iu','ưu'],'rìu|🪓, líu lo|🐦, cừu|🐑, cứu hỏa|🚒, bưu điện|🏤, lựu','Chú cừu kêu be be.'),
 O(45,41,44)]),
T(10,'ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt','t5w04',[
 V(46,'ac, ăc, âc',['ac','ăc','âc'],'bác sĩ|👨‍⚕️, nhạc|🎵, lạc|🥜, tắc kè|🦎, mặc áo|👕, gấc, bậc thang','Bác sĩ khám cho bé.'),
 V(47,'oc, ôc, uc, ưc',['oc','ôc','uc','ưc'],'sóc|🐿️, tóc|💇, học|📖, ốc|🐌, cốc|🥛, hoa cúc|🌼, xúc xắc|🎲, mực|🦑, lực sĩ|🏋️','Chú sóc ở gốc cây.'),
 V(48,'at, ăt, ât',['at','ăt','ât'],'hát|🎤, bát|🥣, bãi cát|🏖️, mắt|👁️, cắt|✂️, bắt tay|🤝, trái đất|🌍, mật ong|🍯, giải nhất|🥇','Bé hát cho mẹ nghe.'),
 V(49,'ot, ôt, ơt',['ot','ôt','ơt'],'chim hót|🐦, ngọt|🍭, cà rốt|🥕, một|1️⃣, tốt|👍, ớt|🌶️, vợt|🏸','Thỏ ăn cà rốt.'),
 O(50,46,49)]),
T(11,'et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp','t3w08',[
 V(51,'et, êt, it',['et','êt','it'],'vẹt|🦜, sét|⚡, Tết|🧧, mệt|😫, vịt|🦆, thịt|🍖, mít','Tết đến, cả nhà vui.'),
 V(52,'ut, ưt',['ut','ưt'],'bút|🖊️, sút bóng|⚽, vứt rác|🗑️, mứt, nứt','Bé có bút chì.'),
 V(53,'ap, ăp, âp',['ap','ăp','âp'],'tháp|🗼, xe đạp|🚲, cặp sách|🎒, bắp ngô|🌽, cá mập|🦈, tập viết|✍️','Bé đạp xe đi học.'),
 V(54,'op, ôp, ơp',['op','ôp','ơp'],'con cọp|🐅, hộp quà|🎁, lớp học|🏫, tia chớp|⚡, họp lớp, lốp xe','Lớp em có hộp bút mới.'),
 O(55,51,54)]),
T(12,'ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng','t4w08',[
 V(56,'ep, êp, ip, up',['ep','êp','ip','up'],'dép|👡, đẹp|✨, bếp|🍳, cúp|🏆, giúp đỡ|🤝, xếp hàng, nhịp, bắt kịp, búp bê','Bé giúp mẹ dọn bếp.'),
 V(57,'anh, ênh, inh',['anh','ênh','inh'],'chanh|🍋, bánh|🍰, tranh|🖼️, bệnh viện|🏥, kính|👓, bình hoa|🏺, dòng kênh, xinh','Bé vẽ tranh tặng mẹ.'),
 V(58,'ach, êch, ich',['ach','êch','ich'],'sách|📚, gạch|🧱, ếch|🐸, lịch|📅, xích|⛓️, khách, lệch, thích','Bé thích đọc sách.'),
 V(59,'ang, ăng, âng',['ang','ăng','âng'],'cá vàng|🐠, trăng|🌙, răng|🦷, nắng|☀️, băng|🧊, nhà tầng|🏢, thang, vâng lời','Trăng sáng trên làng.'),
 O(60,56,59)]),
T(13,'ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, yên, iêt, iêu, yêu','t5w02',[
 V(61,'ong, ông, ung, ưng',['ong','ông','ung','ưng'],'ong|🐝, bóng|⚽, ông|👴, con công|🦚, trống|🥁, cung|🏹, rừng|🌲, trứng|🥚, chúc mừng|🎉, thung lũng','Ông đưa bé đi xem công.'),
 V(62,'iêc, iên, iêp',['iêc','iên','iêp'],'xiếc|🎪, tiệc|🎂, kiến|🐜, biển|🌊, cô tiên|🧚, thiếp|💌, rau diếp|🥬','Cả nhà đi biển.'),
 V(63,'iêng, iêm, yên',['iêng','iêm','yên'],'miệng|👄, tiếng nói|🗣️, tiêm|💉, chim yến|🐦, sầu riêng, que diêm, yên xe','Bé nói tiếng Việt.'),
 V(64,'iêt, iêu, yêu',['iêt','iêu','yêu'],'viết|✍️, Việt Nam|🇻🇳, thời tiết|⛅, diều|🪁, buổi chiều|🌇, yêu|❤️, yếu','Em yêu Việt Nam.'),
 O(65,61,64)]),
T(14,'uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu','t5w06',[
 V(66,'uôi, uôm',['uôi','uôm'],'chuối|🍌, muối|🧂, suối|🏞️, cánh buồm|⛵, đuôi, nhuộm','Thuyền buồm trôi theo dòng suối.'),
 V(67,'uôc, uôt',['uôc','uôt'],'thuốc|💊, cuốc|⛏️, ngọn đuốc|🔥, rau luộc|🥬, chuột|🐭, vuốt ve','Mèo đuổi chuột.'),
 V(68,'uôn, uông',['uôn','uông'],'cuộn len|🧶, chuông|🔔, ruộng lúa|🌾, xuồng|🛶, uống nước|🥤, chuồn chuồn','Chuồn chuồn bay trên ruộng lúa.'),
 V(69,'ươi, ươu',['ươi','ươu'],'cười|😄, lưỡi|👅, mười|🔟, người|🧑, đười ươi|🦧, hươu|🦌, bướu lạc đà|🐫','Hươu cao cổ ăn lá cây.'),
 O(70,66,69)]),
T(15,'ươc, ươt, ươm, ươp, ươn, ương, oa, oe','t5w09',[
 V(71,'ươc, ươt',['ươc','ươt'],'nước|💧, thước|📏, bước chân|👣, rước đèn|🏮, lướt ván|🏄, trượt tuyết|⛷️, ướt','Bé uống nước mát.'),
 V(72,'ươm, ươp',['ươm','ươp'],'bướm|🦋, hạt cườm|📿, giàn mướp|🥒, ướp cá|🐟, lượm lúa, nườm nượp','Bướm bay trên giàn mướp.'),
 V(73,'ươn, ương',['ươn','ương'],'vườn cây|🌳, đường|🛣️, trường|🏫, hoa hướng dương|🌻, con lươn, mượn sách, gương','Em yêu trường em.'),
 V(74,'oa, oe',['oa','oe'],'hoa|🌸, họa sĩ|🎨, loa|📢, ổ khóa|🔒, khỏe|💪, chích chòe|🐦, múa xòe','Vườn nhà em nhiều hoa.'),
 O(75,71,74)]),
T(16,'oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt','t3w11',[
 V(76,'oan, oăn, oat, oăt',['oan','oăn','oat','oăt'],'bé ngoan|😊, môn Toán|🔢, đoàn tàu|🚂, tóc xoăn|👩‍🦱, phim hoạt hình|🎬, soát vé|🎫, chỗ ngoặt|↪️, thoăn thoắt','Bé ngoan học Toán.'),
 V(77,'oai, uê, uy',['oai','uê','uy'],'khoai|🍠, xoài|🥭, điện thoại|📱, hoa huệ|💐, tàu thủy|🚢, huy hiệu|🎖️, lũy tre|🎋, xứ Huế','Bà gọi điện thoại cho bé.'),
 V(78,'uân, uât',['uân','uât'],'mùa xuân|🌸, tuần lễ|📅, huân chương|🎖️, luật giao thông|🚦, xuất phát|🏁, ảo thuật|🎩, nghệ thuật|🎭','Mùa xuân hoa nở.'),
 V(79,'uyên, uyêt',['uyên','uyêt'],'thuyền|⛵, kể chuyện|📖, tuyết|❄️, trăng khuyết|🌙, tuyệt vời|👍, luyện tập','Bà kể chuyện cho bé nghe.'),
 O(80,76,79),
 O(81,1,30,'Ôn tập: chữ cái và dấu thanh'),O(82,31,60,'Ôn tập: các vần đã học (1)'),O(83,61,79,'Ôn tập: các vần đã học (2)')]),
C(1,'Tôi và các bạn','t4w06','Tôi là học sinh lớp 1 · Đôi tai xấu xí · Bạn của gió · Giải thưởng tình bạn · Sinh nhật của voi con',
 {p:'doc',ten:'Bạn mới',van:'Hôm nay lớp em có bạn mới. Bạn tên là Nam. Nam có đôi mắt to và nụ cười rất tươi. Giờ ra chơi, em rủ Nam cùng đá bóng. Chúng em đã thành bạn thân.',
  hoi:[['Bạn mới của lớp tên là gì?','Nam','Minh','Hà'],['Giờ ra chơi, hai bạn cùng làm gì?','Đá bóng','Đọc sách','Nhảy dây'],['Nam có nụ cười thế nào?','Rất tươi','Rất buồn','Rất nhỏ'],['Nam có đôi mắt thế nào?','Đôi mắt to','Đôi mắt nhỏ','Đôi mắt buồn']]},
 'quả bóng|⚽, cặp sách|🎒, bút chì|✏️, quyển sách|📖, cái kéo|✂️, thước kẻ|📏',[{p:'ct',cap:'c/k'}]),
C(2,'Mái ấm gia đình','t5w08','Nụ hôn trên bàn tay · Làm anh · Cả nhà đi chơi núi · Quạt cho bà ngủ · Bữa cơm gia đình · Ngôi nhà',
 {p:'doc',ten:'Bữa cơm chiều',van:'Chiều nào cả nhà em cũng ăn cơm cùng nhau. Mẹ nấu canh rau rất ngọt. Bố kể chuyện vui ở chỗ làm. Em gắp thức ăn cho bà. Em rất yêu gia đình mình.',
  hoi:[['Cả nhà ăn cơm cùng nhau vào lúc nào?','Buổi chiều','Buổi sáng','Buổi trưa'],['Ai nấu canh rau?','Mẹ','Bố','Bà'],['Bạn nhỏ gắp thức ăn cho ai?','Cho bà','Cho bố','Cho mẹ'],['Bố làm gì trong bữa cơm?','Kể chuyện vui','Đọc báo','Xem ti vi']]},
 'ông|👴, bà|👵, bố|👨, mẹ|👩, em bé|👶, ngôi nhà|🏠',[{p:'ct',cap:'g/gh'}]),
C(3,'Mái trường mến yêu','t4w04','Tôi đi học · Đi học · Hoa yêu thương · Cây bàng và lớp học · Bác trống trường · Giờ ra chơi',
 {p:'doc',ten:'Trường em',van:'Trường em nằm bên một con đường nhỏ. Sân trường có cây bàng tỏa bóng mát. Mỗi sáng, cô giáo đón chúng em ở cửa lớp. Em thích nhất là giờ ra chơi. Em yêu trường em lắm.',
  hoi:[['Sân trường có cây gì?','Cây bàng','Cây dừa','Cây chuối'],['Ai đón các bạn ở cửa lớp?','Cô giáo','Bác bảo vệ','Mẹ'],['Bạn nhỏ thích nhất giờ nào?','Giờ ra chơi','Giờ ngủ trưa','Giờ ăn'],['Trường của bạn nhỏ nằm ở đâu?','Bên một con đường nhỏ','Trên đỉnh núi','Giữa cánh đồng']]},
 'trường học|🏫, cô giáo|👩‍🏫, cái trống|🥁, cái chuông|🔔, cây bút|🖊️, quyển vở|📓',[{p:'ct',cap:'ng/ngh'}]),
C(4,'Điều em cần biết','t3w07','Rửa tay trước khi ăn · Lời chào · Khi mẹ vắng nhà · Nếu không may bị lạc · Đèn giao thông',
 {p:'doc',ten:'Qua đường',van:'Khi qua đường, em luôn nắm tay người lớn. Em đi trên vạch kẻ dành cho người đi bộ. Đèn đỏ thì em dừng lại. Đèn xanh em mới đi. Em nhớ lời cô dặn để luôn an toàn.',
  hoi:[['Khi qua đường, bạn nhỏ làm gì?','Nắm tay người lớn','Chạy thật nhanh','Vừa đi vừa chơi'],['Gặp đèn đỏ, bạn nhỏ làm gì?','Dừng lại','Đi tiếp','Chạy sang đường'],['Bạn nhỏ đi ở đâu?','Trên vạch kẻ cho người đi bộ','Giữa lòng đường','Sát bên ô tô'],['Đèn màu gì thì bạn nhỏ mới đi?','Đèn xanh','Đèn đỏ','Đèn vàng']]},
 'đèn giao thông|🚦, xe đạp|🚲, ô tô|🚗, xe buýt|🚌, rửa tay|🧼, cảnh sát|👮',[{p:'dau',set:'.?'}]),
C(5,'Bài học từ cuộc sống','t4w02','Kiến và chim bồ câu · Câu chuyện của rễ · Câu hỏi của sói · Chú bé chăn cừu · Tiếng vọng của núi',
 {p:'doc',ten:'Thỏ con và củ cà rốt',van:'Thỏ con nhặt được một củ cà rốt to. Nó định ăn một mình. Thấy sóc nhỏ đang đói, thỏ con chia cho bạn một nửa. Hai bạn cùng ăn thật vui. Thỏ con hiểu rằng chia sẻ làm niềm vui lớn hơn.',
  hoi:[['Thỏ con nhặt được gì?','Một củ cà rốt','Một quả táo','Một hạt dẻ'],['Thỏ con chia cà rốt cho ai?','Sóc nhỏ','Gấu con','Chim sẻ'],['Câu chuyện khuyên em điều gì?','Biết chia sẻ với bạn','Ăn thật nhanh','Giữ đồ cho riêng mình'],['Lúc đầu, thỏ con định làm gì?','Ăn một mình','Đem cà rốt đi bán','Vứt cà rốt đi']]},
 'con kiến|🐜, con chim|🐦, con sói|🐺, con cừu|🐑, con thỏ|🐇, con rùa|🐢',[{p:'ct',cap:'ch/tr'}]),
C(6,'Thiên nhiên kì thú','t5w07','Loài chim của biển cả · Bảy sắc cầu vồng · Chúa tể rừng xanh · Cuộc thi tài năng rừng xanh · Cây liễu dẻo dai',
 {p:'doc',ten:'Cầu vồng',van:'Sau cơn mưa, trời lại sáng. Một chiếc cầu vồng hiện ra trên bầu trời. Cầu vồng có bảy màu rất đẹp. Bé gọi cả nhà ra xem. Một lúc sau, cầu vồng tan dần.',
  hoi:[['Cầu vồng hiện ra khi nào?','Sau cơn mưa','Lúc nửa đêm','Khi trời tối'],['Cầu vồng có mấy màu?','Bảy màu','Ba màu','Hai màu'],['Bé gọi ai ra xem cầu vồng?','Cả nhà','Cô giáo','Bạn Lan'],['Cuối cùng, cầu vồng thế nào?','Tan dần','To hơn','Rơi xuống đất']]},
 'cầu vồng|🌈, con hổ|🐅, con voi|🐘, mặt trời|☀️, đám mây|☁️, cái cây|🌳',[{p:'ct',cap:'s/x'}]),
C(7,'Thế giới trong mắt em','t4w07','Tia nắng đi đâu? · Trong giấc mơ buổi sáng · Ngày mới bắt đầu · Hỏi mẹ · Những cánh cò · Buổi trưa hè · Hoa phượng',
 {p:'doc',ten:'Buổi sáng',van:'Buổi sáng, ông mặt trời thức dậy. Những tia nắng nhảy nhót trên lá. Chú gà trống gáy vang. Mẹ gọi bé dậy đi học. Một ngày mới bắt đầu thật vui.',
  hoi:[['Con vật nào gáy vang?','Gà trống','Chim sâu','Mèo con'],['Ai gọi bé dậy đi học?','Mẹ','Bà','Bố'],['Tia nắng nhảy nhót ở đâu?','Trên lá','Dưới nước','Trong tủ'],['Buổi sáng, ai thức dậy?','Ông mặt trời','Ông trăng','Các vì sao']]},
 'bông hoa|🌸, con bướm|🦋, vầng trăng|🌙, ngôi sao|⭐, cơn mưa|🌧️, con gà|🐔',[{p:'ct',cap:'l/n'}]),
(function(){const c=C(8,'Đất nước và con người','t4w11','Cậu bé thông minh · Lính cứu hỏa · Lớn lên bạn làm gì? · Ruộng bậc thang ở Sa Pa · Nhớ ơn · Du lịch biển Việt Nam',
 {p:'doc',ten:'Quê em',van:'Quê em có cánh đồng lúa rộng. Mùa gặt, lúa chín vàng như tấm thảm. Các bác nông dân cười nói vui vẻ. Chiều chiều, em ra đê thả diều. Em yêu quê hương Việt Nam.',
  hoi:[['Quê bạn nhỏ có gì?','Cánh đồng lúa rộng','Bãi biển dài','Núi tuyết'],['Mùa gặt, lúa có màu gì?','Màu vàng','Màu xanh','Màu tím'],['Chiều chiều, bạn nhỏ làm gì?','Thả diều','Đi bơi','Đá bóng'],['Ai cười nói vui vẻ?','Các bác nông dân','Các chú bộ đội','Các cô giáo']]},
 'lá cờ|🇻🇳, bãi biển|🏖️, con thuyền|⛵, xe cứu hỏa|🚒, bác sĩ|👨‍⚕️, ruộng lúa|🌾, ngọn núi|⛰️',[{p:'hoa',k:'dia'},{p:'ct',cap:'r/d/gi'}]);
 c.bai.push({id:120,no:'🏆',so:'Ôn tập',ten:'Ôn tập và đánh giá cuối năm',sgk:'SGK Tiếng Việt 1 · tập hai',on:[101,116]});return c})()
]});
})();
