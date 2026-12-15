/* Sổ tay Tiếng Việt lớp 1 – 2 (Oli): phân tích tiếng, kho bài tập dùng chung, dựng thẻ và câu hỏi.
   Nội dung tự biên soạn; chỉ dùng tên bài, tên chủ điểm của SGK để đối chiếu. */
(function(root){
"use strict";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a};
const sample=(a,n)=>shuffle(a).slice(0,n),uniq=a=>Array.from(new Set(a));
const NFC=s=>String(s).normalize('NFC');

/* ---------- phân tích một tiếng: âm đầu, vần, thanh ---------- */
const TM={'̀':'huyền','́':'sắc','̉':'hỏi','̃':'ngã','̣':'nặng'};
const ONS=['ngh','ng','nh','gh','gi','kh','ph','qu','th','tr','ch','b','c','d','đ','g','h','k','l','m','n','p','q','r','s','t','v','x'];
const VOW='aăâeêioôơuưy',THANH=['huyền','sắc','hỏi','ngã','nặng'];
function syl(s){const d=String(s).toLowerCase().replace(/[.,!?;:«»"“”]/g,'').normalize('NFD');let tone='ngang',b='';
  for(const ch of d){if(TM[ch])tone=TM[ch];else b+=ch}b=b.normalize('NFC');
  let on='';for(const o of ONS){if(b.startsWith(o)){on=o;break}}
  let ri=b.slice(on.length);if(on==='gi'&&(ri===''||!VOW.includes(ri[0])))ri='i'+ri;
  return {on:on,ri:ri,tone:tone,b:b}}
const kind=t=>THANH.includes(t)?'thanh':(t.length===1&&VOW.includes(t))?'ng':ONS.includes(t)?'pa':'van';
const has=(w,t)=>{const k=kind(t);return w.split(' ').some(x=>{const y=syl(x);return k==='thanh'?y.tone===t:k==='ng'?y.b.includes(t):k==='pa'?y.on===t:y.ri===t})};
const may=(w,t)=>{const k=kind(t);return w.split(' ').some(x=>{const y=syl(x);if(k==='thanh')return y.tone===t;if(y.on==='qu'||y.on==='gi')return true;return k==='van'?y.b.endsWith(t):y.b.includes(t)})};
function mark(w,t){const k=kind(t);return w.split(' ').map(x=>{const y=syl(x);
  if(k==='thanh')return y.tone===t?'<u>'+esc(x)+'</u>':esc(x);
  if(k==='pa')return y.on===t?'<u>'+esc(x.slice(0,t.length))+'</u>'+esc(x.slice(t.length)):esc(x);
  if(k==='van'){if(y.ri!==t)return esc(x);const n=x.length-t.length;return esc(x.slice(0,n))+'<u>'+esc(x.slice(n))+'</u>'}
  let out='',done=false;for(const c of x){if(!done&&syl(c).b===t){out+='<u>'+esc(c)+'</u>';done=true}else out+=esc(c)}return out}).join(' ')}
const DOC={a:'a','ă':'á','â':'ớ',b:'bờ',c:'cờ',d:'dờ','đ':'đờ',e:'e','ê':'ê',g:'gờ',h:'hờ',i:'i',k:'ca',l:'lờ',m:'mờ',n:'nờ',o:'o','ô':'ô','ơ':'ơ',p:'pờ',q:'cu',r:'rờ',s:'sờ',t:'tờ',u:'u','ư':'ư',v:'vờ',x:'xờ',y:'i dài',ch:'chờ',kh:'khờ',gh:'gờ kép',gi:'gi',nh:'nhờ',ng:'ngờ',ngh:'ngờ kép',ph:'phờ',qu:'quờ',th:'thờ',tr:'trờ'};
const lab=t=>{const k=kind(t);return k==='thanh'?'thanh '+t:k==='van'?'vần «'+t+'»':'chữ «'+t+'»'};
const labSay=t=>{const k=kind(t);return k==='thanh'?'thanh '+t:k==='van'?'vần '+t:'chữ '+(DOC[t]||t)};
const UP=t=>t.charAt(0).toUpperCase()+t.slice(1);
const TG={'huyền':'à','sắc':'á','hỏi':'ả','ngã':'ã','nặng':'ạ'};

/* ---------- kho bài tập dùng chung ---------- */
const L1='Viết <b>k, gh, ngh</b> khi đứng trước <b>i, e, ê</b>. Trước các nguyên âm còn lại (a, o, ô, ơ, u, ư…) viết <b>c, g, ng</b>.';
const L2='Các âm đầu này dễ lẫn khi viết. Con đọc to, nghe kĩ rồi nhớ cách viết qua từng từ quen thuộc.';
const L3='Hai vần này đọc gần giống nhau. Con đọc chậm, nghe kĩ âm cuối rồi nhớ cách viết từng từ.';
const CT={
'c/k':[L1,'con kiến|con ciến','cái kéo|cái céo','quả cam|quả kam','thước kẻ|thước cẻ','cây cầu|cây kầu','kể chuyện|cể chuyện','cô giáo|kô giáo','kim chỉ|cim chỉ'],
'g/gh':[L1,'ghế gỗ|gế gỗ','con gà|con ghà','ghi bài|gi bài','gọn gàng|ghọn gàng','ghé thăm|gé thăm','gần gũi|ghần gũi','ghép hình|gép hình'],
'ng/ngh':[L1,'nghỉ hè|ngỉ hè','con ngựa|con nghựa','lắng nghe|lắng nge','ngôi nhà|nghôi nhà','suy nghĩ|suy ngĩ','ngủ ngon|nghủ ngon','nghiêng ngả|ngiêng ngả','bắp ngô|bắp nghô'],
'ch/tr':[L2,'cây tre|cây che','con trâu|con châu','trường học|chường học','chim sẻ|trim sẻ','chăm chỉ|trăm chỉ','mặt trăng|mặt chăng','bức tranh|bức chanh','chú mèo|trú mèo'],
's/x':[L2,'quả xoài|quả soài','ngôi sao|ngôi xao','dòng sông|dòng xông','xe đạp|se đạp','màu xanh|màu sanh','quyển sách|quyển xách','hoa sen|hoa xen','xinh đẹp|sinh đẹp'],
'l/n':[L2,'quả na|quả la','cái nón|cái lón','lá cây|ná cây','con lợn|con nợn','núi cao|lúi cao','làm bài|nàm bài','nắng vàng|lắng vàng','lúa chín|núa chín'],
'r/d/gi':[L2,'con rùa|con dùa|con giùa','cô giáo|cô dáo|cô ráo','dòng sông|ròng sông|giòng sông','rửa tay|dửa tay|giửa tay','gió thổi|dó thổi|ró thổi','quả dừa|quả rừa|quả giừa','rau cải|dau cải|giau cải','giấy trắng|dấy trắng|rấy trắng'],
'd/gi':[L2,'con dao|con giao','giỏ hoa|dỏ hoa','dép nhựa|giép nhựa','thầy giáo|thầy dáo','da trắng|gia trắng','giọt sương|dọt sương','dạy học|giạy học'],
'v/d':[L2,'vui vẻ|dui dẻ','con voi|con doi','dòng suối|vòng suối','về nhà|dề nhà','quyển vở|quyển dở','váy hoa|dáy hoa','dài ngắn|vài ngắn'],
'hỏi/ngã':['Thanh hỏi và thanh ngã dễ lẫn khi viết. Con đọc to từng từ và ghi nhớ cách viết.','sạch sẽ|sạch sẻ','nghỉ ngơi|nghĩ ngơi','suy nghĩ|suy nghỉ','cửa sổ|cữa sổ','vở viết|vỡ viết','mũ len|mủ len','vẽ tranh|vẻ tranh','đôi đũa|đôi đủa','bãi biển|bải biển','kể chuyện|kễ chuyện'],
'an/ang':[L3,'cái bàn|cái bàng','lá bàng|lá bàn','hoa lan|hoa lang','màu vàng|màu vàn','buổi sáng|buổi sán','bạn bè|bạng bè','cầu thang|cầu than'],
'ăn/ăng':[L3,'mặt trăng|mặt trăn','con rắn|con rắng','cái khăn|cái khăng','nắng vàng|nắn vàng','hàm răng|hàm răn','ăn cơm|ăng cơm','chăn bông|chăng bông'],
'ân/âng':[L3,'sân trường|sâng trường','vâng lời|vân lời','bàn chân|bàn châng','nhà tầng|nhà tần','cái cân|cái câng','nâng niu|nân niu'],
'iên/iêng':[L3,'con kiến|con kiếng','cái chiêng|cái chiên','bãi biển|bãi biểng','tiếng hát|tiến hát','cô tiên|cô tiêng','sầu riêng|sầu riên','siêng năng|siên năng'],
'uôn/uông':[L3,'cái chuông|cái chuôn','buồn vui|buồng vui','ruộng lúa|ruộn lúa','cuộn len|cuộng len','uống nước|uốn nước','luôn luôn|luông luông','buồng chuối|buồn chuối'],
'ươn/ương':[L3,'con đường|con đườn','vườn cây|vường cây','ngôi trường|ngôi trườn','con lươn|con lương','cái gương|cái gươn','sườn núi|sường núi','thương yêu|thươn yêu'],
'at/ac':[L3,'ca hát|ca hác','bác sĩ|bát sĩ','bãi cát|bãi các','củ lạc|củ lạt','mát mẻ|mác mẻ','âm nhạc|âm nhạt','cái bát|cái bác'],
'ăt/ăc':[L3,'đôi mắt|đôi mắc','mặc áo|mặt áo','cắt giấy|cắc giấy','màu sắc|màu sắt','bắt tay|bắc tay','lắc đầu|lắt đầu'],
'ât/âc':[L3,'đất nước|đấc nước','bậc thang|bật thang','mật ong|mậc ong','giấc ngủ|giất ngủ','thật thà|thậc thà','quả gấc|quả gất','nhấc lên|nhất lên'],
'ut/uc':[L3,'cái bút|cái búc','hoa cúc|hoa cút','chúc mừng|chút mừng','lũ lụt|lũ lục','xúc xắc|xút xắc','một chút|một chúc','sút bóng|súc bóng'],
'ưc/ưt':[L3,'con mực|con mựt','mứt Tết|mức Tết','thức dậy|thứt dậy','sức khỏe|sứt khỏe','nứt nẻ|nức nẻ','lực sĩ|lựt sĩ','bức tranh|bứt tranh'],
'iêt/iêc':[L3,'viết bài|viếc bài','rạp xiếc|rạp xiết','thời tiết|thời tiếc','bữa tiệc|bữa tiệt','hiểu biết|hiểu biếc','xanh biếc|xanh biết','làm việc|làm việt'],
'uôt/uôc':[L3,'con chuột|con chuộc','viên thuốc|viên thuốt','tuốt lúa|tuốc lúa','cái cuốc|cái cuốt','trắng muốt|trắng muốc','thuộc bài|thuột bài','ngọn đuốc|ngọn đuốt'],
'ươc/ươt':[L3,'nước mát|nướt mát','ướt áo|ước áo','cái thước|cái thướt','lướt ván|lước ván','bước chân|bướt chân','trượt ngã|trược ngã','mơ ước|mơ ướt'],
'êt/êch':[L3,'con ếch|con ết','ngày Tết|ngày Tếch','mệt mỏi|mệch mỏi','chênh lệch|chênh lệt','kết bạn|kếch bạn','trắng bệch|trắng bệt','dệt vải|dệch vải'],
'iu/ưu':[L3,'cái rìu|cái rừu','con cừu|con cìu','dịu dàng|dựu dàng','quả lựu|quả lịu','bé xíu|bé xứu','cứu hỏa|cíu hỏa','líu lo|lứu lo'],
'iêu/ươu':[L3,'cánh diều|cánh dườu','con hươu|con hiêu','buổi chiều|buổi chườu','ốc bươu|ốc biêu','hiểu bài|hưởu bài','chim khướu|chim khiếu'],
'ai/ay':[L3,'bàn tay|bàn tai','lỗ tai|lỗ tay','máy bay|mái bay','mái nhà|máy nhà','ngày mai|ngày may','số hai|số hay','cái váy|cái vái'],
'ao/au':[L3,'ngôi sao|ngôi sau','rau cải|rao cải','quả táo|quả táu','con tàu|con tào','chào hỏi|chàu hỏi','lau nhà|lao nhà','số sáu|số sáo'],
'en/eng':[L3,'cái kẻng|cái kẻn','hoa sen|hoa seng','xà beng|xà ben','đèn điện|đèng điện','leng keng|len ken','khen ngợi|kheng ngợi','cái xẻng|cái xẻn'],
'in/inh':[L3,'đèn pin|đèn pinh','xinh đẹp|xin đẹp','số chín|số chính','bình hoa|bìn hoa','tin tức|tinh tức','cái kính|cái kín','thông minh|thông min'],
'im/iêm':[L3,'con chim|con chiêm','quả tim|quả tiêm','lúa chiêm|lúa chim','cái kim|cái kiêm','hồng xiêm|hồng xim','tìm kiếm|tìm kím','màu tím|màu tiếm'],
'ip/iêp':[L3,'bắt kịp|bắt kiệp','tấm thiệp|tấm thịp','nhịp nhàng|nhiệp nhàng','rau diếp|rau díp','tiếp khách|típ khách','nghề nghiệp|nghề nghịp'],
'eo/oe':[L3,'con mèo|con mòe','khỏe mạnh|khẻo mạnh','cái kéo|cái kóe','múa xòe|múa xèo','kẹo ngọt|kọe ngọt','chích chòe|chích chèo','leo núi|loe núi'],
'ên/ênh':[L3,'con nhện|con nhệnh','dòng kênh|dòng kên','bệnh viện|bện viện','mũi tên|mũi tênh','lênh khênh|lên khên','bến xe|bếnh xe','ngọn nến|ngọn nếnh'],
'it/uyt':[L3,'quả mít|quả muýt','xe buýt|xe bít','huýt sáo|hít sáo','con vịt|con vuỵt','thịt gà|thuỵt gà','suýt ngã|sít ngã'],
'uynh/uych':[L3,'phụ huynh|phụ huých','huých tay|huynh tay','đèn huỳnh quang|đèn huỳch quang','ngã uỵch|ngã uỵnh','khuỳnh tay|khuỳch tay'],
'uya/uyu':[L3,'đêm khuya|đêm khuyu','khúc khuỷu|khúc khuỷa','khuỷu tay|khuỷa tay','thức khuya|thức khuyu','giấy pơ-luya|giấy pơ-luyu'],
'oanh/oach':[L3,'thu hoạch|thu hoạnh','chim oanh|chim oach','kế hoạch|kế hoạnh','khoanh tay|khoach tay','loanh quanh|loach quanh','doanh trại|doach trại'],
'iên/yên/uyên':[L3,'yên lặng|iên lặng','con thuyền|con thiền','cô tiên|cô tuyên','kể chuyện|kể chiện','bãi biển|bãi buyển','chim yến|chim iến','khuyên bảo|khiên bảo'],
'iu/iêu':[L3,'dịu dàng|diệu dàng','cánh diều|cánh dìu','nâng niu|nâng niêu','nhiều quá|nhìu quá','chịu khó|chiệu khó','hiểu bài|hỉu bài','kiêu ngạo|kiu ngạo']};
const LOAI={
 sv:['sự vật','Từ chỉ <b>sự vật</b> là từ gọi tên người, con vật, cây cối, đồ vật…','bàn','ghế','sách','vở','bút','cặp','mẹ','bố','cô giáo','bác sĩ','con mèo','con chó','cây bàng','hoa hồng','dòng sông','ngôi nhà','mặt trời','đám mây','quả cam','cái trống','học sinh','con đường','cánh diều','bảng đen'],
 hd:['hoạt động','Từ chỉ <b>hoạt động</b> cho biết người, con vật làm gì.','chạy','nhảy','đọc','viết','hát','múa','vẽ','bơi','ăn','uống','ngủ','học bài','quét nhà','tưới cây','nấu cơm','đá bóng','rửa bát','kể chuyện','đi học','trồng cây','đánh răng','nhặt rau','chào hỏi','giặt áo'],
 dd:['đặc điểm','Từ chỉ <b>đặc điểm</b> cho biết sự vật như thế nào: màu sắc, hình dáng, tính tình…','cao','thấp','to','nhỏ','dài','ngắn','xanh','đỏ','vàng','trắng','đẹp','xinh','ngoan','chăm chỉ','hiền','nhanh','chậm','thơm','ngọt','tròn','mềm','mượt','sạch sẽ','vui vẻ']};
const CAU={
 gt:['câu giới thiệu','Câu <b>giới thiệu</b> cho biết ai (cái gì, con gì) <b>là gì</b>. Trong câu thường có từ <b>là</b>.','Em là học sinh lớp 2.','Mẹ em là bác sĩ.','Bố em là công nhân.','Đây là trường của em.','Bạn Lan là lớp trưởng.','Hà Nội là thủ đô của nước ta.','Mèo là con vật nuôi trong nhà.','Đây là quyển sách của em.','Cô Hoa là giáo viên chủ nhiệm.','Hoa mai là loài hoa của mùa xuân.'],
 hd:['câu nêu hoạt động','Câu <b>nêu hoạt động</b> cho biết ai (con gì) <b>làm gì</b>.','Mẹ đang nấu cơm.','Bố tưới cây trong vườn.','Em quét nhà giúp bà.','Các bạn chơi đá bóng.','Cô giáo giảng bài.','Chú mèo bắt chuột.','Bà kể chuyện cho bé.','Chị Mai đọc sách.','Đàn chim bay về tổ.','Em rửa bát giúp mẹ.'],
 dd:['câu nêu đặc điểm','Câu <b>nêu đặc điểm</b> cho biết ai (cái gì, con gì) <b>thế nào</b>.','Bông hoa hồng rất thơm.','Chú thỏ có bộ lông trắng muốt.','Bầu trời hôm nay trong xanh.','Mái tóc của bà bạc trắng.','Quả cam này ngọt lịm.','Bạn Nam rất chăm chỉ.','Con đường làng rộng và sạch.','Em bé có đôi mắt tròn xoe.','Chiếc cặp mới rất đẹp.','Dòng sông quê em hiền hòa.']};
const DAU=['Em tên là gì|?','Bạn học lớp mấy|?','Hôm nay là thứ mấy|?','Mẹ đi chợ chưa|?','Con mèo đang ở đâu|?','Ai là lớp trưởng lớp em|?',
 'Em là học sinh lớp 2|.','Mẹ em đang nấu cơm|.','Trời hôm nay rất đẹp|.','Chúng em đi học đúng giờ|.','Bố mua cho em một quyển truyện|.','Mùa xuân, cây cối đâm chồi|.',
 'Ôi, bông hoa đẹp quá|!','A, mẹ đã về|!','Trời ơi, mưa to quá|!','Bạn giỏi quá|!','Chúc mừng sinh nhật bạn|!','Ôi, con mèo dễ thương quá|!'];
const DN={'.':'Dấu chấm (.)','?':'Dấu chấm hỏi (?)','!':'Dấu chấm than (!)'},DX={'.':'Đây là câu kể nên cuối câu đặt dấu chấm.','?':'Đây là câu hỏi nên cuối câu đặt dấu chấm hỏi.','!':'Câu bộc lộ cảm xúc nên cuối câu đặt dấu chấm than.'};
const PHAY=[['Em có bút, thước và tẩy.','Em có, bút thước và tẩy.','Em có bút thước, và tẩy.'],['Mẹ mua cam, táo và nho.','Mẹ, mua cam táo và nho.','Mẹ mua cam táo, và nho.'],
 ['Lan chăm chỉ, ngoan ngoãn và lễ phép.','Lan, chăm chỉ ngoan ngoãn và lễ phép.','Lan chăm chỉ ngoan ngoãn, và lễ phép.'],['Trong vườn có hoa hồng, hoa cúc và hoa lan.','Trong vườn, có hoa hồng hoa cúc và hoa lan.','Trong vườn có, hoa hồng hoa cúc và hoa lan.'],
 ['Nhà em nuôi gà, vịt và ngan.','Nhà em, nuôi gà vịt và ngan.','Nhà em nuôi, gà vịt và ngan.'],['Em yêu ông bà, bố mẹ và anh chị.','Em yêu, ông bà bố mẹ và anh chị.','Em, yêu ông bà bố mẹ và anh chị.'],
 ['Cặp của em có sách, vở và hộp bút.','Cặp, của em có sách vở và hộp bút.','Cặp của em, có sách vở và hộp bút.'],['Bé thích ăn cam, chuối và dưa hấu.','Bé, thích ăn cam chuối và dưa hấu.','Bé thích, ăn cam chuối và dưa hấu.']];
const HOA={nguoi:['Nguyễn Văn An|nguyễn văn an|Nguyễn văn An','Trần Thị Mai|Trần thị Mai|trần thị mai','Lê Minh Khôi|Lê minh khôi|lê Minh Khôi','Phạm Thu Hà|phạm Thu Hà|Phạm thu hà','Hoàng Gia Bảo|Hoàng gia Bảo|hoàng gia bảo','Võ Thị Sáu|Võ thị sáu|võ Thị Sáu','Kim Đồng|kim đồng|Kim đồng','Trần Quốc Toản|Trần quốc Toản|trần Quốc Toản'],
 dia:['Hà Nội|Hà nội|hà nội','Việt Nam|Việt nam|việt Nam','Hải Phòng|Hải phòng|hải phòng','Đà Nẵng|Đà nẵng|đà Nẵng','Trường Sa|Trường sa|trường sa','Cần Thơ|Cần thơ|cần thơ','Điện Biên|Điện biên|điện Biên','Quảng Ninh|Quảng ninh|quảng ninh','Hạ Long|Hạ long|hạ Long','Cà Mau|Cà mau|cà mau']};
const CD={
 'thể thao':['thể thao, vui chơi','đá bóng','bơi lội','nhảy dây','cầu lông','chạy bộ','đá cầu','kéo co','bóng rổ'],
 'học tập':['đồ dùng học tập','bút chì','thước kẻ','cục tẩy','quyển vở','cặp sách','hộp bút','bảng con','phấn viết'],
 'bạn bè':['tình cảm bạn bè','thân thiết','quý mến','giúp đỡ','chia sẻ','đoàn kết','nhường nhịn','gắn bó','thân thiện'],
 'đồ chơi':['đồ chơi','búp bê','ô tô đồ chơi','quả bóng','lê-gô','diều giấy','chong chóng','con quay','gấu bông'],
 'gia đình':['gia đình','ông bà','bố mẹ','anh chị','em gái','cô chú','cậu mợ','con cháu','họ hàng'],
 'tình cảm gia đình':['tình cảm gia đình','yêu thương','chăm sóc','kính trọng','hiếu thảo','quan tâm','săn sóc','đùm bọc','thương yêu'],
 'mùa':['các mùa trong năm','mùa xuân','mùa hạ','mùa thu','mùa đông','nắng ấm','mưa phùn','gió bấc','oi bức'],
 'tết':['ngày Tết','bánh chưng','hoa đào','hoa mai','lì xì','chúc Tết','mâm ngũ quả','câu đối','giao thừa'],
 'cây cối':['cây cối','thân cây','cành lá','rễ cây','hoa quả','cây bàng','cây phượng','vườn rau','bóng mát'],
 'thiên nhiên':['thiên nhiên','núi rừng','sông suối','biển cả','bầu trời','mây gió','cánh đồng','thác nước','mặt trời'],
 'muông thú':['muông thú','con hổ','con voi','con gấu','con khỉ','con hươu','con sóc','con cáo','con báo'],
 'vật nuôi':['vật nuôi','con gà','con vịt','con chó','con mèo','con lợn','con trâu','con bò','con ngan'],
 'môi trường':['bảo vệ môi trường','trồng cây','nhặt rác','tiết kiệm nước','phân loại rác','tắt điện','giữ vệ sinh','chăm sóc cây','dọn dẹp'],
 'loài vật nhỏ':['loài vật nhỏ bé','con kiến','con ong','con bướm','chuồn chuồn','cánh cam','con dế','con ve','đom đóm'],
 'giao tiếp':['giao tiếp, kết nối','gọi điện','viết thư','nhắn tin','trò chuyện','chào hỏi','gửi thư','in-tơ-nét','bưu điện'],
 'nghề nghiệp':['nghề nghiệp','bác sĩ','giáo viên','công nhân','nông dân','bộ đội','thợ may','kĩ sư','phi công'],
 'bác hồ':['Bác Hồ kính yêu','giản dị','yêu thương thiếu nhi','lăng Bác','kính yêu','biết ơn','vị lãnh tụ','nhà sàn Bác Hồ','Năm điều Bác Hồ dạy'],
 'sản phẩm':['sản phẩm các miền đất nước','nước mắm','vải thiều','nón lá','gốm sứ','lụa tơ tằm','kẹo dừa','bánh đậu xanh','chè Thái Nguyên'],
 'biển':['loài vật dưới biển','cá heo','cá mập','san hô','sao biển','con mực','con tôm','rùa biển','con sứa']};
const CD_TN=['mùa','cây cối','thiên nhiên','muông thú','vật nuôi','môi trường','loài vật nhỏ','biển'];
const VIET={
 gioithieu:[['Em giới thiệu về ai hoặc cái gì?','Người (đồ vật) đó có gì đặc biệt?','Em có tình cảm thế nào?'],['Em tên là Minh Anh.','Em là học sinh lớp 2A.','Em thích vẽ tranh và đọc truyện.','Em sẽ cố gắng học thật giỏi.']],
 ke:[['Em đã làm việc gì? Vào lúc nào?','Em làm việc đó như thế nào?','Em cảm thấy thế nào khi làm xong?'],['Sáng chủ nhật, em giúp mẹ tưới cây.','Em lấy bình nước tưới cho từng chậu hoa.','Cây lá như tươi hẳn lên.','Em rất vui vì đã giúp được mẹ.']],
 ta:[['Em tả đồ vật gì?','Nó có hình dáng, màu sắc thế nào?','Nó giúp ích gì cho em?','Em giữ gìn nó ra sao?'],['Em có một chiếc cặp sách màu xanh.','Chiếc cặp có hai ngăn rộng.','Hằng ngày, cặp cùng em đến trường.','Em luôn giữ cặp thật sạch sẽ.']],
 tinhcam:[['Em muốn viết về ai?','Người đó đã làm gì cho em?','Em muốn nói gì với người đó?'],['Bà là người em yêu quý nhất.','Bà thường kể chuyện cho em nghe.','Em mong bà luôn mạnh khỏe.','Em sẽ ngoan để bà vui lòng.']],
 thiep:[['Em viết cho ai?','Em muốn chúc, nhắn, cảm ơn hay xin lỗi điều gì?','Cuối cùng, nhớ ghi tên em.'],['Con chúc ông bà năm mới mạnh khỏe.','Cháu cảm ơn chú đã giúp cháu.','Tớ xin lỗi vì đã làm rơi bút của cậu.','Mẹ ơi, con sang nhà bà chơi nhé.']]};
const ABC=['a','ă','â','b','c','d','đ','e','ê','g','h','i','k','l','m','n','o','ô','ơ','p','q','r','s','t','u','ư','v','x','y'];
const TEN=['An','Bình','Cúc','Dung','Đạt','Giang','Hoa','Khánh','Lan','Mai','Nam','Oanh','Phúc','Quân','Sơn','Tú','Vy','Xuân','Yến'];

/* ---------- câu hỏi ---------- */
const Q=(q,opts,ex,o)=>Object.assign({type:'mc',q:q,opts:opts,ex:ex||''},o||{});
const chips=(ws,t)=>'<div class="st-words">'+ws.map(x=>'<button type="button" class="st-word" data-say="'+esc(x.w)+'">'+(x.e?'<i>'+x.e+'</i>':'')+'<span>'+(t?mark(x.w,t):esc(x.w))+'</span></button>').join('')+'</div>';
const big=e=>'<div class="emo" style="font-size:72px;letter-spacing:0;line-height:1.2">'+e+'</div>';
function qHinh(w,others){const ds=uniq(others.filter(x=>x.w!==w.w&&x.e!==w.e).map(x=>x.w));if(ds.length<2)return null;
  return Q('Hình này là gì?',[w.w].concat(sample(ds,3)),'Đây là «'+w.w+'».',{vis:big(w.e),tag:'Nhìn hình, đọc từ'})}
function qOrder(cau,tag){const m=/^(.*?)([.!?]?)$/.exec(cau.trim()),ws=m[1].split(/\s+/);if(ws.length<3||ws.length>8)return null;
  return {type:'order',q:'Sắp xếp các tiếng thành câu:',words:ws,end:m[2],tag:tag||'Xếp câu',say:'Con nghe rồi xếp lại câu: '+cau}}
const qTrace=g=>({type:'trace',q:'Tập viết: tô theo chữ «'+g+'»',glyph:g,tag:'Tập viết',khen:'Con viết đẹp lắm! ✍️',say:'Con tô theo chữ mẫu nhé.'});
function qCT(cap){const it=pick(CT[cap].slice(1)).split('|');return Q('Từ nào viết đúng chính tả?',it,'Viết đúng là «'+it[0]+'».',{tag:'Chính tả '+cap})}
function qLoai(k){const o=Object.keys(LOAI).filter(x=>x!==k),w=pick(LOAI[k].slice(2));
  return Q('Từ nào là từ chỉ '+LOAI[k][0]+'?',[w].concat(sample(LOAI[o[0]].slice(2),2),sample(LOAI[o[1]].slice(2),1)),'«'+w+'» là từ chỉ '+LOAI[k][0]+'.',{tag:'Từ chỉ '+LOAI[k][0]})}
function qCau(k){const o=Object.keys(CAU).filter(x=>x!==k),s=pick(CAU[k].slice(2));
  return Q('Câu nào là '+CAU[k][0]+'?',[s,pick(CAU[o[0]].slice(2)),pick(CAU[o[1]].slice(2))],CAU[k][1].replace(/<[^>]+>/g,''),{tag:UP(CAU[k][0])})}
function qDau(set){set=set||['.','?','!'];const it=pick(DAU.filter(x=>set.includes(x.slice(-1)))).split('|');
  return Q('Chọn dấu câu đặt cuối câu: «'+it[0]+' …»',[DN[it[1]]].concat(set.filter(x=>x!==it[1]).map(x=>DN[x])),DX[it[1]],{tag:'Dấu câu'})}
const qPhay=()=>{const it=pick(PHAY);return Q('Câu nào đặt dấu phẩy đúng?',it,'Dấu phẩy ngăn cách các từ ngữ cùng loại đứng cạnh nhau: '+it[0],{tag:'Dấu phẩy'})};
const qHoa=k=>{const it=pick(HOA[k]).split('|');return Q(k==='nguoi'?'Tên người nào viết đúng?':'Tên riêng nào viết đúng?',it,'Viết hoa chữ cái đầu của mỗi tiếng trong tên riêng: '+it[0]+'.',{tag:'Viết hoa tên riêng'})};
function qChuDe(k){const c=CD[k],w=pick(c.slice(1)),src=CD_TN.includes(k)?['học tập','nghề nghiệp','giao tiếp','đồ chơi']:['muông thú','loài vật nhỏ','vật nuôi'];
  return Q('Từ ngữ nào nói về '+c[0]+'?',[w].concat(sample(src,3).map(s=>pick(CD[s].slice(1)))),'«'+w+'» là từ ngữ nói về '+c[0]+'.',{tag:'Mở rộng vốn từ'})}
function qABC(){if(Math.random()<.5){const i=1+rnd(ABC.length-2),sau=Math.random()<.5,a=ABC[sau?i+1:i-1],ds=uniq([ABC[sau?i-1:i+1]].concat(sample(ABC.filter((x,j)=>Math.abs(j-i)>1),2)));
    return Q('Trong bảng chữ cái, chữ nào đứng ngay '+(sau?'sau':'trước')+' chữ «'+ABC[i]+'»?',[a].concat(ds),'Thứ tự trong bảng chữ cái: '+ABC.slice(Math.max(0,i-2),i+3).join(', ')+'.',{tag:'Bảng chữ cái',say:'Trong bảng chữ cái, chữ nào đứng ngay '+(sau?'sau':'trước')+' chữ '+(DOC[ABC[i]]||ABC[i])+'?'})}
  const ns=sample(TEN,3),ix=n=>ABC.indexOf(n[0].toLowerCase()),s=ns.slice().sort((a,b)=>ix(a)-ix(b));
  return Q('Xếp theo bảng chữ cái, tên nào đứng đầu?',[s[0],s[1],s[2]],'Dựa vào chữ cái đầu của mỗi tên: '+s.join(', ')+'.',{tag:'Bảng chữ cái'})}

/* ---------- dựng sổ tay ---------- */
root.SOTAY_TV=function(cfg){
  const all=[];
  cfg.cd.forEach(c=>c.bai.forEach(b=>{b.ten=NFC(b.ten);b.no=b.no||String(b.id);b.so=b.so||('Bài '+b.no);
    if(b.am){b.am=b.am.map(NFC);b.tu=NFC(b.tu).split(', ').map(s=>{const p=s.split('|');return {w:p[0],e:p[1]||''}});b.cau=b.cau?NFC(b.cau):''}
    all.push(b)}));
  const byId={};all.forEach((b,i)=>{b._i=i;byId[b.id]=b});
  const vanList=all.filter(b=>b.am);
  const rangeVan=b=>{const r=typeof b.on[0]==='number'?[b.on]:b.on,out=[];r.forEach(x=>{for(let i=x[0];i<=x[1];i++){const y=byId[i];if(y&&y.am)out.push(y)}});return out};
  const poolOf=b=>{let ls=vanList.filter(x=>x._i<=b._i);if(ls.length<4)ls=vanList.slice(0,4);return [].concat(...ls.map(x=>x.tu))};
  const near=b=>{const i=vanList.indexOf(b);return vanList.slice(Math.max(0,i-3),i+4)};

  /* --- bài học vần --- */
  function vanCards(b){const out=[];
    b.am.forEach(t=>{const k=kind(t),ws=b.tu.filter(x=>has(x.w,t));
      out.push({t:k==='thanh'?'Dấu '+t:k==='van'?'Vần <b>'+t+'</b>':'Chữ <b>'+t+'</b>',
        big:k==='thanh'?TG[t]:(k==='van'?t:UP(t)+' '+t)+'<span class="hw">'+t+'</span>',
        d:'<p>'+(k==='thanh'?'Dấu '+t+' làm tiếng đổi thanh: <b>a</b> thêm dấu '+t+' thành <b>'+TG[t]+'</b>.':'Con bấm vào từng thẻ để nghe, rồi đọc theo nhé.')+'</p>',more:chips(ws,t),
        say:(k==='thanh'?'Dấu '+t:labSay(t))+'. '+ws.map(x=>x.w).join(', ')+'.'})});
    if(b.cau)out.push({t:'Đọc câu',d:'<div class="st-cau">'+esc(b.cau)+'</div><p>Con đọc to câu này nhé!</p>',say:b.cau});
    return out}
  function qCo(b,t,pool){const ok=b.tu.filter(x=>has(x.w,t)),ds=uniq(pool.filter(x=>!may(x.w,t)).map(x=>x.w));if(!ok.length||ds.length<2)return null;const w=pick(ok).w;
    return Q('Từ nào có '+lab(t)+'?',[w].concat(sample(ds,3)),'Từ «'+w+'» có '+lab(t)+'.',{tag:'Tìm tiếng',say:'Từ nào có '+labSay(t)+'?'})}
  function qTach(b,t){const k=kind(t);if(k==='ng')return null;const ws=b.tu.filter(x=>!x.w.includes(' ')&&has(x.w,t));if(!ws.length)return null;const w=pick(ws).w,y=syl(w);
    if(k==='thanh')return Q('Tiếng «'+w+'» có thanh gì?',['thanh '+t].concat(sample(['ngang'].concat(THANH).filter(x=>x!==t),3).map(x=>'thanh '+x)),'Tiếng «'+w+'» có thanh '+t+'.',{tag:'Dấu thanh'});
    if(k==='van'){if(y.on==='qu'||y.on==='gi')return null;const ds=uniq([].concat(...near(b).map(x=>x.am)).filter(x=>kind(x)==='van'&&x!==t));if(ds.length<2)return null;
      return Q('Tiếng «'+w+'» có vần gì?',[t].concat(sample(ds,3)),'Tiếng «'+w+'» gồm '+(y.on?'âm đầu «'+y.on+'» và ':'')+'vần «'+t+'»'+(y.tone!=='ngang'?', thanh '+y.tone:'')+'.',{tag:'Tách tiếng'})}
    const ds=['b','c','d','đ','h','l','m','n','r','s','v','x','ch','kh','nh','ph'].filter(x=>x!==t&&!x.startsWith(t)&&!t.startsWith(x));
    return Q('Tiếng «'+w+'» bắt đầu bằng chữ gì?',[t].concat(sample(ds,3)),'Tiếng «'+w+'» bắt đầu bằng chữ «'+t+'».',{tag:'Tách tiếng',say:'Tiếng '+w+' bắt đầu bằng chữ gì?'})}
  function vanGen(b,pool){const withE=b.tu.filter(x=>x.e),pe=pool.filter(x=>x.e);
    return [()=>withE.length?qHinh(pick(withE),pe):null,()=>qCo(b,pick(b.am),pool),()=>qTach(b,pick(b.am)),()=>withE.length?qHinh(pick(withE),pe):null,()=>qCo(b,pick(b.am),pool)]}
  /* --- bài theo phần (đọc hiểu, từ ngữ, chính tả, luyện từ và câu…) --- */
  function partCards(p,b){switch(p.p){
    case 'sgk':return [{t:'Trong sách giáo khoa',d:'<p>'+p.d+'</p><p>Con đọc bài trong sách, rồi vào đây ôn và luyện tập nhé.</p>'}];
    case 'doc':return [{t:esc(p.ten),d:'<div class="st-cau">'+esc(p.van)+'</div>',say:p.ten+'. '+p.van}];
    case 'tu':return [{t:esc(p.ten||'Từ ngữ'),d:'<p>Con bấm vào từng thẻ để nghe, rồi đọc theo nhé.</p>',more:chips(p._tu),say:p._tu.map(x=>x.w).join(', ')+'.'}];
    case 'chude':{const c=CD[p.k];return [{t:'Mở rộng vốn từ',d:'<p>Từ ngữ nói về <b>'+esc(c[0])+'</b>:</p>',more:chips(c.slice(1).map(w=>({w:w}))),say:'Từ ngữ nói về '+c[0]+': '+c.slice(1).join(', ')+'.'}]}
    case 'ct':{const c=CT[p.cap];return [{t:'Chính tả: '+esc(p.cap),d:'<p>'+c[0]+'</p><p>Ví dụ: '+c.slice(1,5).map(x=>'<em>'+esc(x.split('|')[0])+'</em>').join(' ')+'</p>'}]}
    case 'loai':{const c=LOAI[p.k];return [{t:'Từ chỉ '+c[0],d:'<p>'+c[1]+'</p><p>Ví dụ: '+c.slice(2,9).map(x=>'<em>'+esc(x)+'</em>').join(' ')+'</p>'}]}
    case 'cau':{const c=CAU[p.k];return [{t:UP(c[0]),d:'<p>'+c[1]+'</p><p>Ví dụ:</p><div class="st-cau">'+esc(c[2])+'<br>'+esc(c[3])+'</div>'}]}
    case 'dau':return [{t:'Dấu câu',d:'<p>Cuối câu kể đặt <b>dấu chấm</b> (.)</p><p>Cuối câu hỏi đặt <b>dấu chấm hỏi</b> (?)</p>'+((p.set||'.?!').includes('!')?'<p>Cuối câu bộc lộ cảm xúc đặt <b>dấu chấm than</b> (!)</p>':'')}];
    case 'phay':return [{t:'Dấu phẩy',d:'<p><b>Dấu phẩy</b> ngăn cách các từ ngữ cùng loại đứng cạnh nhau trong câu.</p><div class="st-cau">'+esc(PHAY[0][0])+'</div>'}];
    case 'hoa':return [{t:'Viết hoa tên riêng',d:'<p>Tên riêng của người, tên địa danh Việt Nam: viết hoa <b>chữ cái đầu của mỗi tiếng</b>.</p><p>Ví dụ: <em>'+esc(HOA[p.k][0].split('|')[0])+'</em> <em>'+esc(HOA[p.k][1].split('|')[0])+'</em></p><p>Chữ đầu câu cũng phải viết hoa.</p>'}];
    case 'abc':return [{t:'Bảng chữ cái',d:'<p>Bảng chữ cái tiếng Việt có <b>29 chữ</b>:</p><div class="st-cau" style="letter-spacing:.12em">'+ABC.join(' ')+'</div><p>Xếp tên theo bảng chữ cái: so chữ cái đầu của mỗi tên.</p>',say:'Bảng chữ cái tiếng Việt có 29 chữ.'}];
    case 'viet':{const v=VIET[p.k];return [{t:esc(p.ten),d:'<p>Gợi ý:</p><ul>'+v[0].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p>Câu mẫu:</p><div class="st-cau">'+v[1].map(esc).join(' ')+'</div>',say:p.ten+'. '+v[0].join(' ')}]}
    case 'chu':return [{t:'Viết chữ hoa '+esc(p.c),big:'<span class="hw" style="font-size:1em">'+esc(p.c)+'</span>',d:'<p>Chữ hoa <b>'+esc(p.c)+'</b> cao '+(/^[GY]$/.test(p.c)?'8':'5')+' li. Con nhìn kĩ chữ mẫu rồi tập tô ở phần Luyện tập nhé!</p>',say:'Viết chữ hoa '+p.c}];
    case 'the':return [{t:p.t,d:p.d}]}
    return []}
  function partGen(p){switch(p.p){
    case 'doc':{let hs=shuffle(p.hoi.slice()),ss=shuffle(p.van.split(/(?<=[.!?])\s+/).map(x=>{const n=x.split(/\s+/).length;if(n<=8)return x;const c=x.replace(/[.!?]$/,'').split(/,\s*/).filter(y=>{const k=y.split(/\s+/).length;return k>=3&&k<=8});return c.length?c[c.length-1]:x}));return [()=>{const h=hs.pop();return h?Q(h[0],h.slice(1),'',{tag:'Đọc hiểu'}):null},()=>{let s;while((s=ss.pop())){const q=qOrder(s);if(q)return q}return null}]}
    case 'tu':{const e=p._tu.filter(x=>x.e);return e.length>2?[()=>qHinh(pick(e),e)]:[]}
    case 'chude':return [()=>qChuDe(p.k)];
    case 'ct':return [()=>qCT(p.cap)];
    case 'loai':return [()=>qLoai(p.k)];
    case 'cau':return [()=>qCau(p.k),()=>qOrder(pick(CAU[p.k].slice(2)))];
    case 'dau':return [()=>qDau(p.set?p.set.split(''):null)];
    case 'phay':return [qPhay];
    case 'hoa':return [()=>qHoa(p.k)];
    case 'abc':return [qABC];
    case 'viet':{let ss=shuffle(VIET[p.k][1].slice());return [()=>{const s=ss.pop();return s?qOrder(s,'Xếp câu trong đoạn'):null}]}
    case 'chu':{let done=false;return [()=>{if(done)return null;done=true;return qTrace(p.c)}]}}
    return []}
  function prepParts(b){(b.parts||[]).forEach(p=>{if(p.p==='tu'&&!p._tu)p._tu=NFC(p.tu).split(', ').map(s=>{const x=s.split('|');return {w:x[0],e:x[1]||''}})})}
  function cards(b){
    if(b.am)return vanCards(b);
    if(b.parts){prepParts(b);return [].concat(...b.parts.map(p=>partCards(p,b)))}
    if(b.on){const ls=rangeVan(b);if(ls.length){const am=uniq([].concat(...ls.map(x=>x.am))).filter(t=>kind(t)!=='thanh'),ws=sample([].concat(...ls.map(x=>x.tu)).filter(x=>x.e),8);
        return [{t:'Cùng ôn lại nào!',d:'<p>Con đã học:</p><div class="st-words">'+am.slice(0,40).map(t=>'<span class="st-word" style="min-width:56px">'+esc(t)+'</span>').join('')+'</div>'},{t:'Đọc lại các từ',d:'<p>Con bấm vào từng thẻ để nghe, rồi đọc theo nhé.</p>',more:chips(ws),say:ws.map(x=>x.w).join(', ')+'.'}]}
      const ps=onParts(b);return [{t:'Cùng ôn lại nào!',d:'<p>Trong bài này, em ôn lại những điều đã học trong chủ điểm. Bấm <em>Luyện tập</em> để thử sức nhé!</p>'}].concat(...ps.slice(0,3).map(p=>partCards(p,b)))}
    return []}
  function onParts(b){const r=typeof b.on[0]==='number'?[b.on]:b.on,out=[];r.forEach(x=>{for(let i=x[0];i<=x[1];i++){const y=byId[i];if(y&&y.parts){prepParts(y);y.parts.forEach(p=>{if(!['sgk','chu','the','viet','doc'].includes(p.p)&&!out.some(o=>o.p===p.p&&o.k===p.k&&o.cap===p.cap&&o.tu===p.tu))out.push(p)})}}});return shuffle(out)}
  function luyen(b,n){let gens=[],first=[];
    if(b.am){const pool=poolOf(b),t0=b.am.filter(t=>kind(t)!=='thanh')[0];if(t0)first.push(qTrace(t0));gens=vanGen(b,pool);const o=b.cau&&qOrder(b.cau);if(o)first.push(o)}
    else if(b.parts){prepParts(b);b.parts.forEach(p=>{gens=gens.concat(partGen(p))})}
    else if(b.on){const ls=rangeVan(b);if(ls.length){sample(ls,Math.min(6,ls.length)).forEach(x=>{gens=gens.concat(vanGen(x,poolOf(b)).slice(0,3))});const c=sample(ls.filter(x=>x.cau),2);c.forEach(x=>{const o=qOrder(x.cau);if(o)first.push(o)})}
      else onParts(b).forEach(p=>{gens=gens.concat(partGen(p))})}
    const out=first.slice(0,n),seen=new Set(out.map(q=>q.q+'|'+(q.words||q.glyph||'')));let i=0,miss=0;gens=shuffle(gens);
    while(out.length<n&&gens.length&&miss<80+gens.length*12){const q=gens[i++%gens.length]();if(!q){miss++;continue}const key=q.q+'|'+(q.opts?q.opts[0]:(q.words||[]).join(' ')||q.glyph);if(seen.has(key)){miss++;continue}seen.add(key);out.push(q)}
    const tr=out.filter(q=>q.type==='trace'),rest=shuffle(out.filter(q=>q.type!=='trace'));return tr.concat(rest)}
  root.SOTAY={key:cfg.key,title:cfg.title,grade:cfg.grade,read:cfg.read,nq:cfg.nq,loi:cfg.loi,sub:cfg.sub,cd:cfg.cd,cards:cards,luyen:luyen};
};
root.BKTV={syl:syl,has:has,may:may,mark:mark,kind:kind,CT:CT,CD:CD,LOAI:LOAI,CAU:CAU,VIET:VIET};
})(typeof window!=='undefined'?window:globalThis);
