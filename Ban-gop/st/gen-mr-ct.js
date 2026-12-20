/* Bộ sinh câu hỏi chính tả (nạp sau gen-mr.js) – Sổ tay Chính tả, Oli.
   Mỗi mục trong kho là một từ hoặc một câu có đúng một chỗ cần chọn, viết trong ngoặc nhọn: {cách viết đúng|cách viết sai|cách viết sai khác}.
   Ví dụ «{l|n}o lắng», «con {tr|ch}âu», «suy {nghĩ|nghỉ}», «{xuất sắc|suất sắc}». Cách viết sai không được tạo thành một từ có nghĩa trong chỗ đó.
   Kho tự biên soạn; đối chiếu danh sách từ bằng tools/ct-dict.cjs, kiểm tra quy tắc và cấu trúc bằng tools/test-courses.cjs. */
(function(M){
"use strict";
const ri=M.ri,pick=M.pick,shuffle=M.shuffle;
const KHO={
/* c – k: k đứng trước i, e, ê */
ck:['{k|c}ể chuyện','cái {k|c}éo','con {k|c}iến','thước {k|c}ẻ','{k|c}ính mắt','que {k|c}em','{k|c}ết bạn','{k|c}ì lạ','{k|c}êu gọi','{k|c}iên trì','tìm {k|c}iếm','{k|c}ẹo ngọt',
  '{c|k}on cá','quả {c|k}am','cây {c|k}ầu','{c|k}ô giáo','{c|k}ủ khoai','{c|k}ửa sổ','bánh {c|k}uốn','{c|k}ơm canh','{c|k}ăn phòng','{c|k}ố gắng','{c|k}ảm ơn','con {c|k}ua'],
/* g – gh: gh đứng trước i, e, ê */
ggh:['{gh|g}i nhớ','cái {gh|g}ế','{gh|g}é thăm','{gh|g}ép hình','{gh|g}en tị','{gh|g}ê sợ','bàn {gh|g}ế','con {gh|g}ẹ','{gh|g}i chép',
  '{g|gh}ọn gàng','gọn {g|gh}àng','{g|gh}ần gũi','{g|gh}ắn bó','{g|gh}ặp gỡ','con {g|gh}à','nhà {g|gh}a','{g|gh}ỗ lim','cái {g|gh}ương','{g|gh}ồ ghề','gồ {gh|g}ề','gập {gh|g}ềnh'],
/* ng – ngh: ngh đứng trước i, e, ê */
ngngh:['{ngh|ng}ỉ ngơi','nghỉ {ng|ngh}ơi','suy {ngh|ng}ĩ','lắng {ngh|ng}e','{ngh|ng}ề nghiệp','{ngh|ng}iêng ngả','{ngh|ng}iêm trang','ngộ {ngh|ng}ĩnh','ngẫm {ngh|ng}ĩ','{ngh|ng}e ngóng',
  '{ng|ngh}oan ngoãn','{ng|ngh}ôi nhà','{ng|ngh}ủ ngon','con {ng|ngh}ựa','bắp {ng|ngh}ô','{ng|ngh}ạc nhiên','{ng|ngh}ọt ngào','{ng|ngh}ày mai','{ng|ngh}ón tay','{ng|ngh}ộ nghĩnh'],
/* l – n: từ quen thuộc */
ln:['{l|n}o lắng','{l|n}ắng nghe','{l|n}ười biếng','{l|n}ễ phép','{l|n}ớp học','{l|n}uyện tập','{l|n}ao động','{l|n}âu đài','{l|n}ời khuyên','{l|n}ịch sự','{l|n}àng xóm','{l|n}á cờ','{l|n}ạnh lẽo','mùa {l|n}úa',
  '{n|l}óng nực','{n|l}ông dân','{n|l}ăng khiếu','{n|l}ỗ lực','{n|l}ước mắt','{n|l}ấu nướng','{n|l}ề nếp','nề {n|l}ếp','{n|l}úi non','{n|l}ói năng','{n|l}ổi tiếng','{n|l}iềm vui','{n|l}ụ cười','{n|l}ăm học','quả {n|l}a'],
/* l – n: từ láy và vần có âm đệm */
ln2:['lung {l|n}inh','{l|n}ung linh','lấp {l|n}ánh','long {l|n}anh','{l|n}ặng lẽ','{l|n}úng túng','{l|n}ững thững','{l|n}ộng lẫy','{l|n}ênh khênh','{l|n}on ton','{l|n}íu lo','líu {l|n}o','{l|n}ung lay',
  'no {n|l}ê','{n|l}o nê','nô {n|l}ức','{n|l}áo nức','nườm {n|l}ượp','nết {n|l}a','nâng {n|l}iu','{n|l}âng niu','non {n|l}ớt','nung {n|l}ấu','năn {n|l}ỉ','não {n|l}ề',
  'cái {l|n}oa','{l|n}oay hoay','{l|n}oé sáng','{l|n}uân phiên','{l|n}uỹ tre','{l|n}oanh quanh','{l|n}uyện chữ'],
/* l – n: trong câu */
lnc:['Mẹ {n|l}ấu cơm.','Trời {n|l}ắng to.','Em {l|n}ắng nghe cô giảng bài.','Bé uống {n|l}ước cam.','Cánh đồng {l|n}úa chín vàng.','Bác {n|l}ông dân đang cấy.','Cả lớp {n|l}ô nức đi cắm trại.','Chim hót {l|n}íu lo.',
  'Ngôi {l|n}àng em nằm bên sông.','Em là học sinh {l|n}ớp Ba.','Bà đội {n|l}ón đi chợ.','Hoa {n|l}ở đầy vườn.','Mười {l|n}ăm cộng năm bằng hai mươi.','Em ăn {n|l}o rồi.','Mặt hồ {l|n}ặng sóng.','Dãy {n|l}úi cao sừng sững.',
  'Cô khen em viết chữ đẹp {l|n}ắm.','Em đi {l|n}ên cầu thang.','Chiếc {l|n}á rơi xuống sân.','Bố {n|l}ói chuyện với ông.'],
/* ch – tr: từ quen thuộc */
chtr:['{tr|ch}ường học','{tr|ch}ung thu','{tr|ch}ẻ em','{tr|ch}ái cây','{tr|ch}ồng cây','{tr|ch}ong trẻo','{tr|ch}ắng trẻo','{tr|ch}ung thực','{tr|ch}uyền thống','{tr|ch}ang trí','{tr|ch}ả lời','{tr|ch}ò chơi','con {tr|ch}âu','măng {tr|ch}e','{tr|ch}ật tự','{tr|ch}ực nhật','{tr|ch}í nhớ','mặt {tr|ch}ăng','bức {tr|ch}anh','kiểm {tr|ch}a',
  '{ch|tr}ăm chỉ','{ch|tr}ăm sóc','{ch|tr}ào hỏi','{ch|tr}ạy nhảy','{ch|tr}ính tả','{ch|tr}ú ý','{ch|tr}uẩn bị','{ch|tr}úc mừng','{ch|tr}ờ đợi','{ch|tr}ắc chắn','{ch|tr}ậm chạp','{ch|tr}iến thắng','{ch|tr}ủ nhật','{ch|tr}âu chấu','{ch|tr}uồn chuồn','{ch|tr}im sẻ','buổi {ch|tr}iều','{ch|tr}ia sẻ','{ch|tr}ữ viết','đắp {ch|tr}ăn'],
/* ch – tr: mẹo nhớ (đồ dùng trong nhà, người thân, vần có âm đệm) và trong câu */
chtr2:['cái {ch|tr}ổi','cái {ch|tr}ảo','cái {ch|tr}én','cái {ch|tr}ậu','{ch|tr}iếu cói','cái {ch|tr}ai','{ch|tr}ú bộ đội','{ch|tr}ị gái','{ch|tr}a mẹ','con {ch|tr}áu','{ch|tr}oáng váng','loắt {ch|tr}oắt','sáng {ch|tr}oang','{ch|tr}oàng áo',
  'Buổi {ch|tr}iều em đi học về.','Mặt {tr|ch}ăng tròn vành vạnh.','Cả lớp {tr|ch}ồng cây ở sân trường.','Con {tr|ch}âu gặm cỏ.','Bố {ch|tr}ở em đến trường.','Em {ch|tr}ào cô giáo.','Bé {ch|tr}ải tóc cho búp bê.','Ông kể {ch|tr}uyện ngày xưa.','Em {tr|ch}ả lời câu hỏi của cô.','Bầu {tr|ch}ời trong xanh.','Đàn {ch|tr}im bay về tổ.','Mẹ đi {ch|tr}ợ mua rau.'],
/* s – x: từ quen thuộc */
sx:['{s|x}ạch sẽ','sạch {s|x}ẽ','{s|x}áng sủa','{s|x}ẵn sàng','{s|x}ung sướng','{s|x}an sẻ','{s|x}âu sắc','{s|x}uy nghĩ','{s|x}ức khoẻ','quyển {s|x}ách','{s|x}o sánh','{s|x}áng tạo','{s|x}ử dụng','{s|x}ôi nổi','{s|x}ay sưa','{s|x}iêng năng','{s|x}inh nhật','học {s|x}inh','ngôi {s|x}ao','dòng {s|x}ông',
  '{x|s}inh xắn','{x|s}a xôi','{x|s}ôn xao','{x|s}uất sắc','xuất {s|x}ắc','{x|s}e đạp','{x|s}in lỗi','{x|s}em xét','{x|s}ây dựng','{x|s}ếp hàng','mùa {x|s}uân','{x|s}ung quanh','{x|s}úc động','{x|s}ấu hổ','{x|s}ương rồng','{x|s}à phòng','màu {x|s}anh','sắp {x|s}ếp','sản {x|s}uất','đĩa {x|s}ôi'],
/* s – x: mẹo nhớ và trong câu */
sx2:['{x|s}oa đầu','{x|s}oay tròn','tóc {x|s}oăn','{x|s}oè cánh','{x|s}uề xoà','{x|s}oá bảng','{s|x}oạn bài','kiểm {s|x}oát','{s|x}uất cơm','{s|x}uýt ngã','con {s|x}âu','con {s|x}óc','con {s|x}ư tử','con {s|x}ò','hoa {s|x}en','củ {s|x}ắn','cây {s|x}ả','{x|s}úc xích',
  'Em {x|s}ếp hàng vào lớp.','Chim {s|x}ẻ đậu trên cành.','Bé {s|x}ợ bóng tối.','Mùa {x|s}uân hoa đào nở.','Cô giáo {x|s}oa đầu em.','Ông mặt trời toả {s|x}áng.','Quê ngoại em ở rất {x|s}a.','Mẹ mua {x|s}oài chín.','Buổi {s|x}áng em tập thể dục.','Em {x|s}em phim hoạt hình.'],
/* r – d – gi: từ quen thuộc */
rdgi:['{r|d|gi}õ ràng','{r|d|gi}ực rỡ','{r|d|gi}ộn ràng','{r|d|gi}ung rinh','{r|d|gi}óc rách','{r|d|gi}ì rào','{r|d|gi}ủ rê','{r|d|gi}ụt rè','{r|d|gi}ộng rãi','{r|d|gi}èn luyện','{r|d|gi}ừng núi','{r|d|gi}au muống',
  '{d|r|gi}ễ dàng','{d|r|gi}ịu dàng','{d|r|gi}ạy dỗ','{d|r|gi}ọn dẹp','{d|r|gi}ũng cảm','{d|r|gi}ẻo dai','{d|r|gi}ân tộc','{d|r|gi}u lịch','{d|r|gi}ụng cụ','{d|r|gi}ự định','{d|r|gi}iễn viên','{d|r|gi}ưa hấu',
  '{gi|d|r}úp đỡ','{gi|d|r}ữ gìn','{gi|d|r}ỏi giang','{gi|d|r}ản dị','{gi|d|r}áo dục','{gi|d|r}a vị','{gi|d|r}ấc ngủ','{gi|d|r}ọng nói','{gi|d|r}ao thông','{gi|d|r}ải thích','{gi|d|r}ới thiệu','thầy {gi|d|r}áo','tham {gi|d|r}a','{gi|d|r}ờ học'],
/* r – d – gi: mẹo nhớ (vần có âm đệm viết d, từ láy) */
rdgi2:['{d|r|gi}oạ nạt','{d|r|gi}oanh trại','{d|r|gi}uyệt binh','{d|r|gi}uy nhất','kinh {d|r|gi}oanh','{d|r|gi}uyên dáng','rì {r|d|gi}ào','rung {r|d|gi}inh','róc {r|d|gi}ách','rộn {r|d|gi}àng','rầm {r|d|gi}ầm','rập {r|d|gi}ờn',
  'dịu {d|r|gi}àng','dễ {d|r|gi}ãi','dai {d|r|gi}ẳng','dè {d|r|gi}ặt','giòn {gi|d|r}ã','giục {gi|d|r}ã','giấu {gi|d|r}ếm'],
/* r – d – gi: chọn theo nghĩa của câu */
rdgi3:['Em để {d|gi|r}ành tiền mua sách.','Hai đội tranh {gi|d|r}ành quả bóng.','Mẹ {r|d|gi}án trứng.','Bé {d|r|gi}án tranh lên tường.','Em đi {gi|d|r}ày đến trường.','Quyển từ điển này rất {d|gi|r}ày.','Sợi {d|gi|r}ây thừng rất dài.','Một phút có sáu mươi {gi|d|r}ây.',
  'Cơn {gi|d|r}ó thổi mát.','Con {d|gi|r}ao này rất sắc.','Cô {gi|d|r}ao bài tập về nhà.','Hạt mưa {r|d|gi}ơi tí tách.','Mẹ {d|r|gi}ạy em học bài.','Em thức {d|r|gi}ậy lúc sáu giờ.','Con {r|d|gi}ùa bò chậm chạp.','Quả {d|r|gi}ừa nhiều nước.',
  'Em {r|d|gi}ửa tay trước khi ăn.','Cô phát {gi|d|r}ấy khen cho em.','Cả nhà đi {d|r|gi}ạo công viên.','Mẹ {r|d|gi}a vườn hái rau.','Mẹ {gi|d|r}ặt quần áo.','Bé {d|r|gi}ắt tay bà qua đường.','Chú mèo {r|d|gi}ình bắt chuột.'],
/* hỏi – ngã: từ quen thuộc */
hoinga:['sạch {sẽ|sẻ}','{nghỉ|nghĩ} ngơi','suy {nghĩ|nghỉ}','vui {vẻ|vẽ}','{vẽ|vẻ} tranh','chia {sẻ|sẽ}','giúp {đỡ|đở}','{cũ|củ} kĩ','{củ|cũ} khoai','{sẵn|sẳn} sàng','{dễ|dể} dàng','{lễ|lể} phép','{nỗi|nổi} buồn','{nổi|nỗi} tiếng',
  'đội {mũ|mủ}','{sữa|sửa} chua','{sửa|sữa} chữa','{giữ|giử} gìn','{rửa|rữa} tay','{bảo|bão} vệ','cơn {bão|bảo}','{mỗi|mổi} ngày','{kỉ|kĩ} niệm','{kĩ|kỉ} năng','{cảm|cãm} ơn','{dũng|dủng} cảm','{hỏi|hõi} han',
  '{vở|vỡ} viết','đôi {đũa|đủa}','bãi {biển|biễn}','{bãi|bải} biển','{cửa|cữa} sổ','cửa {sổ|sỗ}','quyển {vở|vỡ}','{chữ|chử} viết','{vững|vửng} vàng','{nhỏ|nhõ} bé','{giỏi|giõi} giang','{khoẻ|khoẽ} mạnh'],
/* hỏi – ngã: từ láy */
hoinga2:['vui {vẻ|vẽ}','mát {mẻ|mẽ}','{nhỏ|nhõ} nhắn','vất {vả|vã}','sáng {sủa|sũa}','trong {trẻo|trẽo}','lỏng {lẻo|lẽo}','thỉnh {thoảng|thoãng}','hớn {hở|hỡ}','rủng {rỉnh|rĩnh}','nhí {nhảnh|nhãnh}','ngơ {ngẩn|ngẫn}',
  'sạch {sẽ|sẻ}','buồn {bã|bả}','đẹp {đẽ|đẻ}','mạnh {mẽ|mẻ}','vội {vã|vả}','{sẵn|sẳn} sàng','{dễ|dể} dàng','lặng {lẽ|lẻ}','rộn {rã|rả}','chậm {rãi|rải}','nhẹ {nhõm|nhỏm}','{vững|vửng} vàng','lạnh {lẽo|lẻo}','rộng {rãi|rải}','{mỡ|mở} màng','bỡ {ngỡ|ngở}',
  'ngoan {ngoãn|ngoản}','khe {khẽ|khẻ}','niềm {nở|nỡ}','bền {bỉ|bĩ}'],
/* iu – iêu, ưu – ươu */
iuuu:['{chịu|chiệu} khó','{dịu|diệu} dàng','nhỏ {xíu|xiếu}','{líu|liếu} lo','{ríu|riếu} rít','bận {bịu|biệu}','{trĩu|triễu} quả','buổi {chiều|chìu}','{nhiều|nhìu} bạn','{hiểu|hỉu} bài','kì {diệu|dịu}','{yêu|iu} quý','{điều|đìu} hay','{chiếu|chíu} sáng','thả {diều|dìu}','{tiêu|tiu} biểu',
  'con {hươu|hưu}','ốc {bươu|bưu}','chim {khướu|khứu}','{bướu|bứu} lạc đà','con {cừu|cườu}','{cứu|cướu} giúp','{mưu|mươu} trí','{bưu|bươu} điện','nghỉ {hưu|hươu}','{lưu|lươu} ý','{ưu|ươu} điểm','quả {lựu|lượu}','{sưu|sươu} tầm','bạn {hữu|hưỡu}'],
/* đặt dấu thanh: iê, uô, ươ và ia, ua, ưa */
dau:['{tiếng|tíêng} hát','{muốn|múôn} biết','{nước|nứơc} mát','câu {chuyện|chuỵên}','{biển|bỉên} xanh','con {đường|đừơng}','{buổi|bủôi} sáng','{trường|trừơng} học','{thuyền|thùyên} buồm','{yến|ýên} tiệc','{cuốn|cúôn} sách','{lưỡi|lữơi} liềm',
  'cây {mía|miá}','{múa|muá} hát','ngọn {lửa|lưả}','cái {đĩa|điã}','bức {tường|từơng}','{của|cuả} em','{mùa|muà} thu','{nửa|nưả} quả','{chìa|chià} khoá','{bữa|bưã} cơm','{thìa|thià} canh','{rùa|ruà} con'],
/* cặp từ dễ lẫn, chọn theo nghĩa */
cap:['Hai bạn nói {chuyện|truyện} vui vẻ.','Em thích đọc {truyện|chuyện} tranh.','Cô kể {chuyện|truyện} cho cả lớp nghe.','Tủ sách có nhiều quyển {truyện|chuyện}.','Câu {chuyện|truyện} này rất cảm động.','Em mượn {truyện|chuyện} cổ tích ở thư viện.',
  'học {s|x}inh','{s|x}inh nhật','{x|s}inh đẹp','con {s|x}âu','giếng {s|x}âu','{x|s}âu kim','lịch {s|x}ử','{x|s}ử lí','cư {x|s}ử','quyển {s|x}ổ',
  'tập {tr|ch}ung','{tr|ch}ung tâm','{ch|tr}ung sức','của {ch|tr}ung','Chim bay {tr|ch}ở về tổ.','{tr|ch}ở thành','chuyên {ch|tr}ở','{tr|ch}ả bài','Mẹ rán {ch|tr}ả cá rất thơm.','{ch|tr}a mẹ','{tr|ch}a từ điển',
  '{tr|ch}uyền hình','bóng {ch|tr}uyền','dây {ch|tr}uyền','Bạn {ch|tr}uyền bóng cho em.','chân {tr|ch}ời','{ch|tr}ân thành','{tr|ch}ân trọng','Chúng em {l|n}ên lớp Bốn.','Trời mưa {n|l}ên em mang áo mưa.'],
/* những từ hay viết sai */
sai:['{xuất sắc|suất sắc|xuất xắc}','{chia sẻ|chia sẽ}','{sắp xếp|xắp xếp|sắp sếp}','{sử dụng|xử dụng}','{tham quan|thăm quan}','{giúp đỡ|dúp đỡ|giúp đở}','{trân trọng|chân trọng}','{chân thành|trân thành}','{sẵn sàng|sẳn sàng}','{nghỉ ngơi|nghĩ ngơi}',
  '{suy nghĩ|suy nghỉ}','{giữ gìn|dữ gìn|giữ dìn}','{dành dụm|giành dụm}','{tranh giành|tranh dành}','{rủ rê|dủ dê}','{nỗ lực|nổ lực}','{lỗi lầm|lổi lầm}','{kĩ càng|kỉ càng}','{sâu sắc|xâu sắc|sâu xắc}','{san sẻ|san sẽ|xan xẻ}',
  '{xa xôi|sa sôi|xa sôi}','{sáng sủa|sáng xủa}','{sung sướng|xung sướng}','{xúc động|súc động}','{xung quanh|sung quanh}','{sum họp|xum họp}','{rõ ràng|dõ dàng|rỏ ràng}','{chăm chỉ|trăm chỉ|chăm chĩ}','{lung linh|nung ninh|lung ninh}','{nô nức|lô lức|nô lức}',
  '{chắc chắn|chắc chắng|trắc chắn}','{trung thực|chung thực}','{sạch sẽ|sạch sẻ|xạch sẽ}','{lễ phép|lể phép|nễ phép}','{dũng cảm|giũng cảm|dủng cảm}','{bổ ích|bỗ ích}','{giấu giếm|dấu diếm}','{xán lạn|sáng lạng|sán lạn}']
};
/* tách một mục thành phần đầu, các cách viết và phần cuối */
function tach(s){const m=/^([^{}]*)\{([^{}]+)\}([^{}]*)$/.exec(s);if(!m)throw new Error('MRGen chính tả: mục sai khuôn «'+s+'»');const a=m[2].split('|');const noi=x=>m[1]+(x==='gi'&&/^[iìíỉĩị]/.test(m[3])?'g':x)+m[3];return {dau:m[1],ds:a,cuoi:m[3],dung:noi(a[0]),sai:a.slice(1).map(noi)}}
const muc=k=>{const a=KHO[k];if(!a)throw new Error('MRGen chính tả: không có kho «'+k+'»');return a};
const laCau=x=>/[.!?]$/.test(x.cuoi);
const tron=x=>(x.dau+x.cuoi).trim()==='';
const nhay=s=>'«'+s+'»';
const dungLa=x=>'Viết đúng là '+nhay(x.dung)+(laCau(x)?'':'.');
/* viết hoa: tên riêng viết đúng và các cách viết sai sinh từ chính tên đó */
const TEN={
 nguoi:['Nguyễn Văn An','Trần Thị Mai','Lê Minh Khôi','Phạm Thu Hà','Hoàng Gia Bảo','Vũ Ngọc Lan','Đặng Quốc Việt','Bùi Thanh Tâm','Kim Đồng','Võ Thị Sáu','Trần Quốc Toản','Lê Văn Tám','Nguyễn Hiền','Lương Thế Vinh','Chu Văn An','Mạc Đĩnh Chi'],
 dia:['Hà Nội','Hải Phòng','Đà Nẵng','Cần Thơ','Hạ Long','Sa Pa','Trường Sa','Hoàng Sa','Phú Quốc','Điện Biên Phủ','Côn Đảo','Đồng Tháp Mười','Tây Nguyên','Cà Mau','Lũng Cú','Phong Nha'],
 loai:[['sông','Hồng'],['sông','Cửu Long'],['núi','Ba Vì'],['hồ','Gươm'],['vịnh','Hạ Long'],['đảo','Phú Quốc'],['đèo','Hải Vân'],['hồ','Ba Bể'],['sông','Hương'],['chùa','Một Cột'],['bạn','Minh Anh'],['cô','Thu Hà']],
 ngoai:[['Lu-i Pa-xtơ','Lu-I Pa-Xtơ','Lu-i pa-xtơ','Lu i Pa xtơ'],['Mát-xcơ-va','Mát-Xcơ-Va','mát-xcơ-va','Mát xcơ va'],['Pa-ri','Pa-Ri','pa-ri','Pa ri'],['Tô-ki-ô','Tô-Ki-Ô','tô-ki-ô','Tô ki ô'],['An-be Anh-xtanh','An-Be Anh-Xtanh','An-be anh-xtanh','An be Anh xtanh'],
  ['I-ta-li-a','I-Ta-Li-A','i-ta-li-a','I ta li a'],['Xin-ga-po','Xin-Ga-Po','xin-ga-po','Xin ga po'],['Lê-ô-nác-đô đa Vin-xi','Lê-Ô-Nác-Đô Đa Vin-Xi','lê-ô-nác-đô đa vin-xi','Lê ô nác đô đa Vin xi'],['A-ma-dôn','A-Ma-Dôn','a-ma-dôn','A ma dôn'],['Ê-đi-xơn','Ê-Đi-Xơn','ê-đi-xơn','Ê đi xơn']],
 hanviet:['Bắc Kinh','Nhật Bản','Hàn Quốc','Trung Quốc','Thái Lan','Ấn Độ','Luân Đôn','Hà Lan','Thuỵ Sĩ','Đỗ Phủ'],
 coquan:[['Trường Tiểu học Kim Đồng','Trường Tiểu Học Kim Đồng','Trường tiểu học kim đồng'],['Bộ Giáo dục và Đào tạo','Bộ Giáo Dục Và Đào Tạo','Bộ giáo dục và đào tạo'],['Đội Thiếu niên Tiền phong Hồ Chí Minh','Đội Thiếu Niên Tiền Phong Hồ Chí Minh','Đội thiếu niên tiền phong Hồ Chí Minh'],
  ['Nhà xuất bản Kim Đồng','Nhà Xuất Bản Kim Đồng','Nhà xuất bản kim đồng'],['Bệnh viện Nhi Trung ương','Bệnh Viện Nhi Trung Ương','Bệnh viện nhi trung ương'],['Trường Tiểu học Lê Văn Tám','Trường Tiểu Học Lê Văn Tám','trường tiểu học Lê Văn Tám'],
  ['Thư viện Quốc gia Việt Nam','Thư Viện Quốc Gia Việt Nam','Thư viện quốc gia việt nam'],['Bảo tàng Lịch sử Quốc gia','Bảo Tàng Lịch Sử Quốc Gia','Bảo tàng lịch sử quốc gia']]
};
const thuong=s=>s.charAt(0).toLowerCase()+s.slice(1);
/* các cách viết hoa sai của một tên Việt: thiếu chữ hoa ở tiếng sau, tiếng giữa hoặc tất cả */
function saiTen(ten){const t=ten.split(' '),out=[];
  out.push(t.map((x,i)=>i?thuong(x):x).join(' '));
  out.push(t.map((x,i)=>i===t.length-1?thuong(x):x).join(' '));
  out.push(t.map((x,i)=>i===0?thuong(x):x).join(' '));
  if(t.length>2)out.push(t.map((x,i)=>i===1?thuong(x):x).join(' '));
  return out.filter((x,i,a)=>x!==ten&&a.indexOf(x)===i)}

M.them({
  /* điền chữ hoặc tiếng vào chỗ trống */
  ct_dien(p){const x=tach(pick(muc(p.k)));
    if(tron(x))return {q:'Cách viết nào đúng chính tả?',opts:x.ds.slice(),ex:dungLa(x),tag:'Viết đúng'};
    /* kí tự nối U+2060 giữ dấu ba chấm dính liền phần còn lại của tiếng, không bị ngắt xuống dòng ở giữa */
    const cho=x.dau+(/\S$/.test(x.dau)?'\u2060':'')+'…'+(/^\S/.test(x.cuoi)?'\u2060':'')+x.cuoi,am=x.ds[0].length<=3&&!/\s/.test(x.ds[0])&&x.cuoi&&!/^[\s.!?]/.test(x.cuoi);
    return {q:(am?'Điền chữ vào chỗ trống: ':'Chọn tiếng đúng để điền vào chỗ trống: ')+nhay(cho),opts:x.ds.slice(),ex:dungLa(x),tag:laCau(x)?'Điền vào câu':'Điền vào từ'}},
  /* trong ba cách viết, cách nào đúng */
  ct_dung(p){const a=shuffle(muc(p.k).filter(s=>!/[.!?]\}?$/.test(s))),x=tach(a[0]),opts=[x.dung].concat(x.sai);
    for(let i=1;opts.length<3&&i<a.length;i++){const y=tach(a[i]);if(opts.indexOf(y.sai[0])<0&&y.sai[0]!==x.dung)opts.push(y.sai[0])}
    return {q:'Từ nào viết đúng chính tả?',opts:opts.slice(0,3),ex:dungLa(x),tag:'Viết đúng'}},
  /* trong ba từ, từ nào viết sai */
  ct_sai(p){const a=shuffle(muc(p.k).filter(s=>!/[.!?]\}?$/.test(s))),x=tach(a[0]),opts=[x.sai[0]];
    for(let i=1;opts.length<3&&i<a.length;i++){const y=tach(a[i]);if(opts.indexOf(y.dung)<0&&y.dung!==x.dung)opts.push(y.dung)}
    return {q:'Từ nào viết sai chính tả?',opts:opts,ex:nhay(x.sai[0])+' viết sai. '+dungLa(x),tag:'Tìm từ viết sai'}},
  /* viết hoa tên riêng */
  ct_hoa(p){const loai=p.loai;
    if(loai==='ngoai'||loai==='coquan'){const x=pick(TEN[loai]);
      return {q:loai==='ngoai'?'Tên nước ngoài nào viết đúng?':'Tên cơ quan, tổ chức nào viết hoa đúng?',opts:[x[0]].concat(shuffle(x.slice(1)).slice(0,2)),
        ex:loai==='ngoai'?'Viết hoa chữ cái đầu của mỗi bộ phận, các tiếng trong một bộ phận nối bằng gạch nối: '+x[0]+'.':'Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên: '+x[0]+'.',tag:'Viết hoa'}}
    if(loai==='loai'){const x=pick(TEN.loai),dung=x[0]+' '+x[1],t=x[1].split(' ');
      const sai=[x[0]+' '+x[1].toLowerCase(),x[0].charAt(0).toUpperCase()+x[0].slice(1)+' '+x[1].toLowerCase()].concat(t.length>1?[x[0]+' '+t[0]+' '+t.slice(1).join(' ').toLowerCase()]:[]);
      return {q:'Cách viết nào đúng?',opts:[dung].concat(shuffle(sai).slice(0,2)),ex:'Tên riêng «'+x[1]+'» viết hoa. Từ «'+x[0]+'» đứng trước chỉ là từ gọi chung nên không viết hoa.',tag:'Viết hoa'}}
    const ten=pick(TEN[loai]);
    return {q:loai==='nguoi'?'Tên người nào viết hoa đúng?':loai==='hanviet'?'Tên nước ngoài nào viết hoa đúng?':'Tên địa lí nào viết hoa đúng?',opts:[ten].concat(shuffle(saiTen(ten)).slice(0,2)),
      ex:'Viết hoa chữ cái đầu của mỗi tiếng: '+ten+'.',tag:'Viết hoa'}}
});
M.CT={KHO:KHO,TEN:TEN,tach:tach,saiTen:saiTen};
})(window.MRGen);
