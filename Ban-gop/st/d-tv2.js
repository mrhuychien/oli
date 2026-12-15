/* Sổ tay Tiếng Việt 2 – nội dung tự biên soạn; chỉ dùng tên bài, tên chủ điểm của SGK Tiếng Việt 2 (Kết nối tri thức với cuộc sống) để đối chiếu. */
(function(){
const H=c=>({p:'chu',c:c}),CT=cap=>({p:'ct',cap:cap}),LO=k=>({p:'loai',k:k}),CA=k=>({p:'cau',k:k}),DA=s=>({p:'dau',set:s}),PH={p:'phay'},HO=k=>({p:'hoa',k:k}),MR=k=>({p:'chude',k:k}),VI=(k,ten)=>({p:'viet',k:k,ten:ten}),AB={p:'abc'};
const B=(tap,n,ten,parts)=>({id:(tap===1?0:100)+n,no:String(n),ten:ten,sgk:'SGK Tiếng Việt 2 · tập '+(tap===1?'một':'hai')+' · bài '+n,parts:[{p:'sgk',d:'Bài đọc trong SGK: <b>'+ten+'</b>.'}].concat(parts,parts.filter(p=>p.p!=='chu').length<2?[LO(['sv','hd','dd'][n%3])]:[])});
const ON=(id,ten,a,b)=>({id:id,no:'🏆',so:'Ôn tập',ten:ten,sgk:'SGK Tiếng Việt 2',on:[a,b]});
const C=(n,ten,isl,tap,tuan,bai)=>({ten:ten,isl:isl,tap:tap===1?'Tập một':'Tập hai',nhan:'Chủ điểm '+n,mo:'Tuần '+tuan,bai:bai});
const TKB={p:'the',t:'Viết thời gian biểu',d:'<p><b>Thời gian biểu</b> ghi các việc em làm trong ngày theo <b>giờ</b>: sáng, trưa, chiều, tối.</p><div class="st-cau">6 giờ 30: thức dậy<br>7 giờ: đến trường<br>17 giờ: giúp mẹ việc nhà<br>20 giờ 30: đi ngủ</div>'};
const DS={p:'the',t:'Lập danh sách học sinh',d:'<p>Danh sách thường có các cột: <b>số thứ tự</b>, <b>họ và tên</b> và thông tin cần ghi.</p><p>Tên các bạn được xếp theo <b>thứ tự bảng chữ cái</b>: An, Bình, Cúc, Dung…</p>'};
SOTAY_TV({grade:2,key:'sotay-tv2',title:'Sổ tay Tiếng Việt 2',sub:'Kết nối tri thức với cuộc sống',read:false,nq:10,loi:'Mỗi hòn đảo là một chủ điểm. Đọc thẻ ghi nhớ rồi luyện tập theo từng bài nhé!',cd:[
C(1,'Em lớn lên từng ngày','t4w05',1,'1 – 4',[
 B(1,1,'Tôi là học sinh lớp 2',[H('A'),LO('sv'),CA('gt')]),
 B(1,2,'Ngày hôm qua đâu rồi?',[AB,LO('sv'),LO('hd'),CA('gt'),VI('gioithieu','Viết đoạn văn giới thiệu bản thân')]),
 B(1,3,'Niềm vui của Bi và Bống',[H('Ă'),H('Â'),LO('hd')]),
 B(1,4,'Làm việc thật là vui',[AB,LO('sv'),LO('hd'),CA('hd'),VI('ke','Viết đoạn văn kể một việc em đã làm ở nhà')]),
 B(1,5,'Em có xinh không?',[H('B'),LO('dd')]),
 B(1,6,'Một giờ học',[AB,LO('dd'),CA('dd'),VI('ke','Viết đoạn văn kể những việc em thường làm')]),
 B(1,7,'Cây xấu hổ',[H('C'),CA('dd')]),
 B(1,8,'Cầu thủ dự bị',[HO('nguoi'),MR('thể thao'),CA('hd'),VI('ke','Viết đoạn văn kể về một hoạt động thể thao hoặc trò chơi')])]),
C(2,'Đi học vui sao','t3w09',1,'5 – 9',[
 B(1,9,'Cô giáo lớp em',[H('D'),MR('học tập')]),
 B(1,10,'Thời khóa biểu',[CT('c/k'),CT('ch/tr'),CT('v/d'),LO('sv'),LO('hd'),CA('hd'),TKB]),
 B(1,11,'Cái trống trường em',[H('Đ'),LO('sv')]),
 B(1,12,'Danh sách học sinh',[CT('g/gh'),CT('s/x'),CT('hỏi/ngã'),LO('sv'),LO('dd'),CA('dd'),AB,DS]),
 B(1,13,'Yêu lắm trường ơi!',[H('E'),H('Ê'),MR('học tập')]),
 B(1,14,'Em học vẽ',[CT('ng/ngh'),CT('r/d/gi'),CT('an/ang'),MR('học tập'),DA('.?'),VI('gioithieu','Viết đoạn văn giới thiệu một đồ vật')]),
 B(1,15,'Cuốn sách của em',[H('G'),LO('dd')]),
 B(1,16,'Khi trang sách mở ra',[HO('nguoi'),CT('l/n'),CT('ăn/ăng'),CT('ân/âng'),LO('dd'),CA('dd'),DA('.?'),VI('ta','Viết đoạn văn tả một đồ dùng học tập')]),
 ON(91,'Ôn tập giữa học kì 1',1,16)]),
C(3,'Niềm vui tuổi thơ','t4w06',1,'10 – 13',[
 B(1,17,'Gọi bạn',[H('H'),MR('bạn bè')]),
 B(1,18,'Tớ nhớ cậu',[CT('c/k'),CT('iêu/ươu'),CT('en/eng'),MR('bạn bè'),DA('.?!'),VI('ke','Viết đoạn văn kể về một hoạt động em tham gia cùng bạn')]),
 B(1,19,'Chữ A và những người bạn',[H('I'),H('K'),LO('hd')]),
 B(1,20,'Nhím nâu kết bạn',[CT('g/gh'),CT('iu/ưu'),CT('iên/iêng'),LO('dd'),LO('hd'),CA('hd'),VI('ke','Viết đoạn văn kể về một giờ ra chơi')]),
 B(1,21,'Thả diều',[H('L'),MR('đồ chơi')]),
 B(1,22,'Tớ là lê-gô',[CT('ng/ngh'),CT('ch/tr'),CT('uôn/uông'),LO('sv'),LO('dd'),CA('dd'),VI('gioithieu','Viết đoạn văn giới thiệu một đồ chơi')]),
 B(1,23,'Rồng rắn lên mây',[H('M'),MR('đồ chơi')]),
 B(1,24,'Nặn đồ chơi',[CT('d/gi'),CT('s/x'),CT('ươn/ương'),MR('đồ chơi'),PH,VI('ta','Viết đoạn văn tả một đồ chơi')])]),
C(4,'Mái ấm gia đình','t5w01',1,'14 – 18',[
 B(1,25,'Sự tích hoa tỉ muội',[H('N'),MR('gia đình')]),
 B(1,26,'Em mang về yêu thương',[CT('iên/yên/uyên'),CT('r/d/gi'),CT('ai/ay'),MR('gia đình'),LO('dd'),CA('dd'),VI('ke','Viết đoạn văn kể một việc người thân đã làm cho em')]),
 B(1,27,'Mẹ',[H('O'),MR('tình cảm gia đình')]),
 B(1,28,'Trò chơi của bố',[HO('dia'),CT('l/n'),CT('ao/au'),MR('tình cảm gia đình'),DA('.?!'),VI('tinhcam','Viết đoạn văn thể hiện tình cảm với người thân')]),
 B(1,29,'Cánh cửa nhớ bà',[H('Ô'),H('Ơ'),LO('sv')]),
 B(1,30,'Thương ông',[CT('ch/tr'),CT('at/ac'),LO('sv'),LO('hd'),CA('hd'),VI('ke','Viết đoạn văn kể một việc em đã làm cùng người thân')]),
 B(1,31,'Ánh sáng của yêu thương',[H('P'),MR('tình cảm gia đình')]),
 B(1,32,'Chơi chong chóng',[CT('iu/ưu'),CT('ăt/ăc'),CT('ât/âc'),MR('tình cảm gia đình'),PH,VI('thiep','Viết tin nhắn')]),
 ON(92,'Ôn tập và đánh giá cuối học kì 1',17,32)]),
C(5,'Vẻ đẹp quanh em','t5w02',2,'19 – 22',[
 B(2,1,'Chuyện bốn mùa',[H('Q'),MR('mùa')]),
 B(2,2,'Mùa nước nổi',[CT('c/k'),CT('ch/tr'),CT('at/ac'),MR('mùa'),DA('.?'),VI('ta','Viết đoạn văn tả một đồ vật')]),
 B(2,3,'Họa mi hót',[H('R'),MR('thiên nhiên')]),
 B(2,4,'Tết đến rồi',[CT('g/gh'),CT('s/x'),CT('ut/uc'),MR('tết'),CA('hd'),VI('thiep','Viết thiệp chúc Tết')]),
 B(2,5,'Giọt nước và biển lớn',[H('S'),MR('thiên nhiên')]),
 B(2,6,'Mùa vàng',[CT('ng/ngh'),CT('r/d/gi'),CT('ưc/ưt'),MR('cây cối'),CA('hd'),VI('ke','Viết đoạn văn kể về việc chăm sóc cây cối')]),
 B(2,7,'Hạt thóc',[H('T'),MR('cây cối')]),
 B(2,8,'Lũy tre',[CT('uynh/uych'),CT('l/n'),CT('iêt/iêc'),MR('thiên nhiên'),CA('dd'),VI('ke','Viết đoạn văn kể lại một sự việc em đã chứng kiến hoặc tham gia')])]),
C(6,'Hành tinh xanh của em','t5w06',2,'23 – 27',[
 B(2,9,'Vè chim',[H('U'),H('Ư'),MR('muông thú')]),
 B(2,10,'Khủng long',[CT('uya/uyu'),CT('iêu/ươu'),CT('uôt/uôc'),MR('muông thú'),DA('.?!'),VI('gioithieu','Viết đoạn văn giới thiệu tranh ảnh về một con vật')]),
 B(2,11,'Sự tích cây thì là',[H('V'),MR('vật nuôi')]),
 B(2,12,'Bờ tre đón khách',[CT('d/gi'),CT('iu/ưu'),CT('ươc/ươt'),MR('vật nuôi'),CA('dd'),VI('ke','Viết đoạn văn kể lại hoạt động của một con vật')]),
 B(2,13,'Tiếng chổi tre',[H('X'),MR('môi trường')]),
 B(2,14,'Cỏ non cười rồi',[CT('ng/ngh'),CT('ch/tr'),CT('êt/êch'),MR('môi trường'),PH,VI('thiep','Viết lời xin lỗi')]),
 B(2,15,'Những con sao biển',[H('Y'),MR('loài vật nhỏ')]),
 B(2,16,'Tạm biệt cánh cam',[CT('oanh/oach'),CT('s/x'),CT('hỏi/ngã'),MR('loài vật nhỏ'),DA('.?'),VI('ke','Viết đoạn văn kể về việc làm bảo vệ môi trường')]),
 ON(191,'Ôn tập giữa học kì 2',101,116)]),
C(7,'Giao tiếp và kết nối','t5w05',2,'28 – 29',[
 B(2,17,'Những cách chào độc đáo',[MR('giao tiếp'),LO('hd'),CA('hd')]),
 B(2,18,'Thư viện biết đi',[CT('d/gi'),CT('ch/tr'),CT('hỏi/ngã'),LO('dd'),DA('.?!'),PH,VI('gioithieu','Viết đoạn văn giới thiệu một đồ dùng học tập')]),
 B(2,19,'Cảm ơn anh hà mã',[MR('giao tiếp'),CA('gt'),DA('.?!')]),
 B(2,20,'Từ chú bồ câu đến in-tơ-nét',[CT('eo/oe'),CT('l/n'),CT('ên/ênh'),MR('giao tiếp'),PH,DA('.?'),VI('ta','Viết đoạn văn tả một đồ dùng trong gia đình')])]),
C(8,'Con người Việt Nam','t4w11',2,'30 – 31',[
 B(2,21,'Mai An Tiêm',[MR('nghề nghiệp'),LO('sv'),HO('nguoi')]),
 B(2,22,'Thư gửi bố ngoài đảo',[CT('d/gi'),CT('s/x'),CT('ip/iêp'),MR('nghề nghiệp'),CA('hd'),VI('thiep','Viết lời cảm ơn các chú bộ đội hải quân')]),
 B(2,23,'Bóp nát quả cam',[HO('nguoi'),LO('dd'),CA('dd')]),
 B(2,24,'Chiếc rễ đa tròn',[HO('nguoi'),CT('iu/ưu'),CT('im/iêm'),MR('bác hồ'),CA('dd'),VI('ke','Viết đoạn văn kể một sự việc')])]),
C(9,'Việt Nam quê hương em','t5w09',2,'32 – 35',[
 B(2,25,'Đất nước chúng mình',[HO('dia'),MR('sản phẩm'),CA('gt')]),
 B(2,26,'Trên các miền đất nước',[HO('dia'),CT('ch/tr'),CT('iu/iêu'),MR('sản phẩm'),CA('gt'),VI('gioithieu','Viết đoạn văn giới thiệu một đồ vật làm từ tre hoặc gỗ')]),
 B(2,27,'Chuyện quả bầu',[LO('sv'),LO('hd'),DA('.?!')]),
 B(2,28,'Khám phá đáy biển ở Trường Sa',[CT('it/uyt'),CT('iêu/ươu'),CT('in/inh'),MR('biển'),PH,DA('.?'),VI('ke','Viết đoạn văn kể một sự việc em đã chứng kiến')]),
 B(2,29,'Hồ Gươm',[HO('dia'),MR('thiên nhiên'),CA('dd')]),
 B(2,30,'Cánh đồng quê em',[HO('dia'),CT('r/d/gi'),CT('hỏi/ngã'),MR('nghề nghiệp'),CA('hd'),VI('ke','Viết đoạn văn kể về công việc của một người thân')]),
 ON(192,'Ôn tập và đánh giá cuối học kì 2',117,130)])
]});
})();
