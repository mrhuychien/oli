// Đóng gói bản tải về: node tools/pack.js  →  dist/Oli/ và dist/Oli.zip
const fs=require('fs'),path=require('path'),cp=require('child_process');
const ROOT='/home/claude/bk',OUT=ROOT+'/out',DIST=ROOT+'/dist',TEN='Oli',D=DIST+'/'+TEN;
const APPS=require(ROOT+'/work/data/apps.js'),L=JSON.parse(fs.readFileSync(ROOT+'/work/links.json','utf8'));
fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});
const cpdir=(a,b)=>fs.cpSync(a,b,{recursive:true});
for(const d of fs.readdirSync(OUT)){if(d==='_test')continue;cpdir(OUT+'/'+d,D+'/'+d)}
// bản gộp một trang (có hồ sơ từng bé) và bộ phiếu in
if(fs.existsSync(ROOT+'/out-gop'))cpdir(ROOT+'/out-gop',D+'/Ban-gop');
if(fs.existsSync(DIST+'/Phieu-du-an-lien-mon.pdf'))fs.copyFileSync(DIST+'/Phieu-du-an-lien-mon.pdf',D+'/Phieu-du-an-lien-mon.pdf');
// mã nguồn
fs.mkdirSync(D+'/_nguon/tools',{recursive:true});cpdir(ROOT+'/work/shared',D+'/_nguon/shared');cpdir(ROOT+'/work/data',D+'/_nguon/data');if(fs.existsSync(ROOT+'/work/gop'))cpdir(ROOT+'/work/gop',D+'/_nguon/gop');
// Đảo Lớp: bộ vẽ nền đảo và ảnh nhân vật, cảnh vật đã cắt nền (không kèm 5 tấm ảnh gốc 2048 px, người dùng đã có)
if(fs.existsSync(ROOT+'/work/hub/dao-ve.js')){fs.mkdirSync(D+'/_nguon/hub',{recursive:true});fs.copyFileSync(ROOT+'/work/hub/dao-ve.js',D+'/_nguon/hub/dao-ve.js');if(fs.existsSync(ROOT+'/work/hub/nv'))cpdir(ROOT+'/work/hub/nv',D+'/_nguon/hub/nv');if(fs.existsSync(ROOT+'/work/hub/bd'))cpdir(ROOT+'/work/hub/bd',D+'/_nguon/hub/bd');if(fs.existsSync(ROOT+'/work/hub/fonts'))cpdir(ROOT+'/work/hub/fonts',D+'/_nguon/hub/fonts')}
for(const f of fs.readdirSync(ROOT+'/tools')){const p=ROOT+'/tools/'+f;if(fs.statSync(p).isFile()&&/\.(js|sh|py)$/.test(f))fs.copyFileSync(p,D+'/_nguon/tools/'+f)}
const pub={};for(const k in L)if(k[0]!=='_')pub[k]=L[k];fs.writeFileSync(D+'/_nguon/links.json',JSON.stringify(pub,null,1));
if(fs.existsSync(DIST+'/Doi-ten-lop-3-5.md'))fs.copyFileSync(DIST+'/Doi-ten-lop-3-5.md',D+'/Doi-ten-lop-3-5.md');
// danh mục
const rows=[['Tủ sổ tay (hub)','00-Tu-So-Tay',L.hub],['BẢN GỘP có hồ sơ từng bé','Ban-gop',L.gop||'(chưa xuất bản)'],['Toán Vui lớp 1','Lop1/Toan-Vui-1',L.toanvui1],['Toán Vui lớp 2','Lop2/Toan-Vui-2',L.toanvui2]];
for(const k in APPS){const a=APPS[k];if(fs.existsSync(OUT+'/'+a.dir))rows.push([a.title,a.dir,L[k]||'(chưa xuất bản)'])}
rows.sort((x,y)=>x[1].localeCompare(y[1]));
const w=Math.max(...rows.map(r=>r[0].length))+2,w2=Math.max(...rows.map(r=>r[1].length))+2;
const txt=`OLI – TỦ SỔ TAY HỌC TẬP TIỂU HỌC, PHẦN DỰNG MỚI (cập nhật ${new Date().toISOString().slice(0,10)})
Tên dự án từ 14/12/2026 là Oli (tên cũ: Tủ sách Chip Gấu Kiến, trước nữa: Bơ Khoai). Oli cũng là tên chú mầm cây linh vật.

Gói này gồm Tủ sổ tay (hub) bản mới, ${rows.length-2} app do Claude dựng thêm, một BẢN GỘP chạy trong một trang và bộ phiếu in:
  - Lớp 1, lớp 2: Sổ tay Toán, Sổ tay Tiếng Việt, Toán Vui, Tự nhiên và Xã hội, Đạo đức, Tiếng Anh
  - Lớp 3: Tự nhiên và Xã hội, Đạo đức, Công nghệ, Tiếng Anh
  - Lớp 4: Đạo đức, Công nghệ, Tiếng Anh
  - Lớp 5: Đạo đức, Công nghệ, Tin học, Tiếng Anh
  - Dùng chung lớp 1–5: Âm nhạc, Mĩ thuật, Giáo dục thể chất, Hoạt động trải nghiệm
  - Mở rộng – nâng cao (lớp 1–5, ở Đảo Mở rộng), 9 sổ tay: Toán tư duy, Tư duy máy tính và AI, Kĩ năng sống, Tiền bạc cho trẻ,
    Đọc tin thông minh, Nhà khoa học nhí, Nói và trình bày, Phonics, Dự án liên môn
  - Phieu-du-an-lien-mon.pdf: 16 trang A4 (8 mẫu phiếu + 14 thẻ dự án) in kèm Sổ tay Dự án liên môn

BẢN GỘP (thư mục Ban-gop) – nên dùng bản này làm cửa vào chính
  - Một trang duy nhất chứa Tủ sổ tay + 34 sổ tay + 2 trò chơi Toán Vui lớp 1–2; liên kết giữa các trang là tương đối nên chỉ cần chia sẻ MỘT liên kết.
  - Có hồ sơ riêng cho từng bé (tối đa 8): bấm vào thẻ tên ở góc trên bên trái Tủ sổ tay để mở trang Hồ sơ học tập:
    thêm bé, đổi bé, xem số sao, số bài đã học, bảy ngày gần đây, bài cần luyện thêm, tiến độ từng sổ tay; mục «Dành cho phụ huynh»
    để chuyển hồ sơ sang máy khác, sao lưu, nhận hồ sơ, xoá sạch.
  - Tiến độ lưu trong trình duyệt của từng máy (localStorage), mỗi bé một ngăn riêng. Đổi máy, đổi địa chỉ trang hoặc xoá dữ liệu trình duyệt thì mất,
    trừ khi đã bấm «Chuyển sang máy khác» hoặc «Sao lưu» ở trang Hồ sơ rồi nhận lại ở nơi mới.
  - 15 app lớp 3–5 và Phòng thi của bản gốc vẫn mở ở trang riêng (tài khoản cũ) nên KHÔNG ghi được vào hồ sơ.
  - Mở Ban-gop/index.html trực tiếp trên máy tính cũng chạy (không cần mạng, trừ 15 app cũ).
  - Các trang rời (mỗi sổ tay một artifact) vẫn giữ nguyên; tiến độ ở trang rời và ở bản gộp là hai nơi lưu khác nhau.

OLI – NHIỆM VỤ, THÚC ĐẨY, PHẦN THƯỞNG (chỉ có trong bản gộp, vì chỉ ở đó các sổ tay mới dùng chung một nơi lưu)
  - Mỗi bé một bộ số riêng, lưu cùng hồ sơ của bé và đi theo tệp Sao lưu.
  - XP: mỗi lượt luyện tập 5 điểm công + tối đa 12 điểm theo số câu đúng + 5 nếu đúng hết + 5 nếu là bài mới (bài 6 câu: 10 đến 27 XP).
    Làm lại cùng một bài từ lần thứ 3 trong ngày chỉ còn 3 XP. Một ván Toán Vui tính như một bài; «Luyện lại câu sai» được 3 XP.
  - Mục tiêu mỗi ngày: 20 / 40 / 60 / 100 XP (mặc định 40), đổi trong hộp Oli. Đạt mục tiêu: +3 ngọc.
  - Chuỗi ngày học: học ít nhất một lượt trong ngày là tô một ô. Lỡ nghỉ thì khiên tự giữ chuỗi (có sẵn 1, giữ tối đa 2, mỗi ngày nghỉ tốn 1).
    Hết khiên thì chuỗi về 0 và Oli chỉ nói «không sao, mình bắt đầu chuỗi mới», không trách.
  - Ba nhiệm vụ mỗi ngày (cố định theo bé và ngày), mỗi cái 5 ngọc; xong cả ba mở rương 10–30 ngọc, đôi khi kèm 1 khiên.
  - Cấp độ theo tổng XP: Hạt giống → Nảy mầm → Mầm non → Lá biếc → Chồi xanh → Cây con → Cây xanh → Trổ hoa → Kết trái → Cây cao bóng cả → Cổ thụ N.
    Lên cấp L cần 25 × L × (L − 1) XP; mỗi cấp +10 ngọc.
  - 11 loại huy hiệu nhiều bậc; cửa hàng đổi ngọc lấy khiên (40), 12 con vật cho hồ sơ (30–80), 4 khung quanh con vật (60–120).
    Ngọc chỉ kiếm bằng cách học, không có gì mua bằng tiền thật.
  - Xếp hạng tuần giữa các hồ sơ trên cùng một máy (tính lại mỗi thứ Hai, bé đứng đầu +20 ngọc). Không có bảng xếp hạng với người lạ.
  - Trên Tủ sổ tay: thanh chỉ số (chuỗi, ngọc, mục tiêu, nhiệm vụ) và một dải lời nhắc của Oli kèm nút «Học tiếp» tới đúng bài kế tiếp.
  - CỐ Ý KHÔNG LÀM giống Duolingo: tim / năng lượng chặn không cho học tiếp; lời nhắc gây áy náy; thông báo đẩy (artifact không gửi được,
    và cũng không nên với trẻ tiểu học). Khi bé đã học rất nhiều trong ngày (từ 150 XP hoặc gấp 3 mục tiêu), Oli nhắc nghỉ mắt và ẩn nút «Học tiếp».
  - Bé đã học từ trước khi có Oli: XP, số bài và chuỗi ban đầu được dựng lại từ nhật kí bài đã làm.
  - Các con số trên là lựa chọn thiết kế, chưa thử với trẻ thật; chỉnh ở _nguon/gop/oli.js (bảng MUC, NV, ACH, HANG, hàm xpBai) rồi chạy tools/test-oli.js.

ĐẢO LỚP 1–5 (từ 15/12/2026) – mỗi môn một nhân vật, đủ mọi môn của lớp
  - Trên mỗi Đảo Lớp, mỗi môn là một nhân vật hoạt hình 3D đứng trên bệ đá: lớp 1–2 có 10 nhân vật, lớp 3 có 12, lớp 4–5 có 13
    (kể cả Âm nhạc, Mĩ thuật, Thể chất, Trải nghiệm và Toán Vui). Bấm nhân vật hay nhãn tên đều mở sổ tay của môn đó; nút «Kệ sách» vẫn còn.
  - 14 nhân vật, bệ đá, cây, bụi hoa, nấm, đá, thuyền, cầu tàu, mây là ảnh do chủ dự án tạo bằng công cụ tạo ảnh của Google (5 tấm 2048 px),
    Claude cắt nền thành 25 ảnh WebP (thư mục nv/, khoảng 0,6 MB). Biển, cát, cỏ, đường sỏi do Claude vẽ bằng SVG để co giãn theo màn hình.
  - Bốn bố cục tự chọn theo chỗ trống: điện thoại (hai cột so le), máy tính bảng (ba cột so le), màn rộng mà thấp (hai hàng), màn rộng và cao (ba hàng).
  - Nhân vật là ảnh tĩnh: chỉ nhún nhẹ và nhảy lên khi rê chuột, không chớp mắt hay đổi nét mặt.
  - Thiếu ảnh của môn nào thì đảo tự vẽ nhân vật ấy bằng SVG (bộ dự phòng nằm sẵn trong dao-ve.js). Đảo Mở rộng và Phòng chơi giữ tranh cũ.
  - Muốn thay ảnh: tạo tấm mới nền trơn một màu, chạy tools/cat-anh.py (cần Python, OpenCV, rembg), chép .webp vào _nguon/hub/nv rồi dựng lại.

BẢN ĐỒ CHÍNH (từ 15/12/2026) – một tấm tranh liền khối, đủ bảy điểm đến
  - Tranh gốc chỉ vẽ bốn đảo (Lớp 3, 4, 5, Phòng chơi). Đảo Lớp 1, Lớp 2 và Mở rộng trước đây là ba ảnh «đảo bay» dán đè lên tranh.
    Nay ba đảo ấy được vẽ thẳng vào tranh thành đảo biển (bỏ phần đá treo, đá đổi sang xám như các đảo lớn, thêm bọt sóng); mỗi đảo có
    biển gỗ + nút mũi tên lấy từ chính biển gỗ của đảo Lớp 5, chữ trên biển vẫn là chữ thật của trang.
  - Để có chỗ, ba vật trang trí đã rời tranh: tàu buồm lớn, thuyền buồm nhỏ, cá voi (vá bằng nước bên cạnh). Thuyền con, hải âu, khinh khí cầu còn.
  - Mép tranh tan dần; màn hình rộng hơn tranh thì hai bên là cảnh nối dài nhoè dần, nền trang theo màu trời – biển của tranh.
  - Tất cả do tools/ban-do.py dựng từ ảnh gốc (cần Python, OpenCV, Pillow) vào _nguon/hub/bd; tools/hub-dao.js chép vào tủ lúc đóng gói.
    Ảnh gốc của chủ dự án (00-Tu-So-Tay gốc: map.webp, fx-nuoc-map.png) không bị sửa. Thử lại bằng tools/t-bando.js.
  - Lớp 1 và Lớp 2 vẫn là đảo NHỎ vì tranh gốc không còn chỗ cho đảo lớn; muốn năm đảo lớp to ngang nhau thì phải vẽ lại cả tấm tranh.

CHỮ DỄ ĐỌC (rà 15/12/2026)
  - Đã đo tương phản mọi dòng chữ với nền thật sau lưng chữ (tủ, 5 đảo lớp, Mở rộng, Phòng chơi, hộp thoại, Hồ sơ, sổ tay, Toán Vui 1–2;
    cỡ máy tính và điện thoại) bằng tools/t-chu.js (chụp, ghi vị trí chữ) + tools/ra-chu.py (chấm theo WCAG: chữ thường 4,5:1, chữ lớn 3:1).
  - Đã sửa: tên bài và tên tập/phần trong sổ tay (trước là chữ trắng đặt thẳng lên ảnh biển) nay nằm trong thẻ kem chữ sẫm; biển gỗ dưới đảo sẫm hơn;
    ô chữ cái A–D, nút «Luyện tập», nhãn «Câu 1/8», thẻ «Bắt đầu học», nút đang chọn dùng màu sẫm hơn; nút xanh lá của tủ và Oli, nút lam của trang Hồ sơ,
    thẻ trò chơi trên kệ, dòng «Vuốt ngang…» dưới bản đồ, năm màu thẻ câu hỏi nhạt của Toán Vui 1–2 cũng được chỉnh cho chữ nổi.
  - Cố ý để nguyên: đáp án bị làm mờ sau khi trả lời, nút khoá trong cửa hàng Oli, chữ mẫu mờ để tô, số trang trí trôi nền Toán Vui.
  - Toán Vui lớp 3–5 và các app gốc khác nằm ngoài gói nên chưa được rà.

QUYỀN RIÊNG TƯ (từ 15/12/2026) – dữ liệu của bé ở lại trên máy, không tài khoản, không máy chủ giữ dữ liệu
  - Bản gộp không gọi máy chủ nào ngoài nơi đặt trang: phông chữ Baloo 2 và Nunito nằm sẵn trong gói (trước đây Tủ sổ tay còn gọi Google Fonts).
    tools/build-gop.js (mục 5) làm hỏng lượt dựng nếu trong gói xuất hiện địa chỉ ngoài chưa được phép.
    ĐỪNG gắn công cụ đo lường, quảng cáo, phông chữ hay script của bên thứ ba; đặt trang ở Cloudflare Pages thì đừng bật Web Analytics
    (tính năng ấy tự chèn một đoạn script đo lường vào trang). Nếu buộc phải thêm, hãy sửa trang Quyền riêng tư trước.
  - Ban-gop/quyen-rieng-tu.html nói rõ Oli lưu gì, ở đâu, cái gì rời khỏi máy (tải trang, giọng đọc trực tuyến của một số trình duyệt,
    liên kết sang 15 app cũ và Phòng thi ở claude.ai). Trang do Claude soạn theo đúng cách mã đang chạy, CHƯA có luật sư đọc, không ghi thông tin liên hệ.
    Đưa 15 app cũ vào gói, thêm đồng bộ hay đổi cách lưu thì phải sửa trang này.
  - Trang Hồ sơ, mục «Dành cho phụ huynh»: Chuyển sang máy khác (gửi tệp .txt qua bảng chia sẻ của máy, một hồ sơ hoặc tất cả; máy không có
    bảng chia sẻ thì tải tệp về), Sao lưu (.json như cũ), Nhận hồ sơ (tệp .txt/.json hoặc dán nội dung; tệp nhiều hồ sơ mang nhãn «oli/nhieu-ho-so»),
    Xoá sạch dữ liệu Oli trên máy.
  - Cổng phụ huynh: xuất, nhận, xoá dữ liệu phải qua một phép nhân hai số có hai chữ số; đúng thì mở 10 phút, sai ba lần chờ 20 giây.
    Chỉ là gờ giảm tốc để bé khỏi bấm nhầm (học sinh lớp 4–5 vẫn tính được), không phải khoá bảo mật.
  - Màn tạo và sửa hồ sơ nhắc dùng tên gọi ở nhà hoặc biệt danh. Thử lại tất cả bằng tools/t-rieng.js.
  - Phông chữ dùng theo giấy phép SIL Open Font License 1.1; tệp LICENSE-*.txt nằm cạnh tệp phông trong từng thư mục fonts/.
  - Vì sao không làm tài khoản hay đồng bộ qua máy chủ: xem trao đổi ngày 15/12/2026 về Luật Bảo vệ dữ liệu cá nhân 91/2025 và Nghị định 356/2025
    (ghi chú để nhớ, không phải tư vấn pháp lí).

KHÔNG có trong gói: 15 app lớp 3–5 và Phòng thi của bản gốc (Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí, Tin học 3–4, Toán Vui 3–5).
Các app đó vẫn nằm ở tài khoản cũ; hub mới vẫn liên kết tới chúng.

Mỗi thư mục app là một artifact nhiều tệp (index.html + js + css + ảnh + phông chữ); mở thẳng index.html cũng chạy.

Thư mục và liên kết artifact (mặc định chỉ chủ tài khoản xem được, muốn người khác mở phải bật chia sẻ từng trang)
${rows.map(r=>'  '+r[0].padEnd(w)+r[1].padEnd(w2)+r[2]).join('\n')}

Tên gọi
  - Bản gộp mang tên «Oli · Tủ sổ tay học tập»; các trang bên trong ghi «… · Oli». Phiếu in và gói này cũng đã đổi sang Oli.
  - Hub rời và 36 trang rời xuất bản trước đó CHƯA đổi: vẫn là «Tủ Sổ Tay Học Tập», tên chào mặc định "Chip Gấu Kiến"
    (máy nào đang lưu tên mặc định cũ "Bơ Khoai" sẽ tự đổi; tên tự đặt trong Cài đặt được giữ).
  - Tệp sao lưu hồ sơ vẫn mang nhãn kĩ thuật «tu-sach-chip-gau-kien/ho-so» để tệp sao lưu cũ còn khôi phục được.
  - Nhân vật trong bài toán có lời văn lớp 1–2: Chip, Gấu, Kiến (cùng các tên Lan, Nam, Mai…).
  - 15 app lớp 3–5 ở tài khoản cũ vẫn hiện "Bơ Khoai" cho tới khi áp tệp Doi-ten-lop-3-5.md (dán cho Claude ở tài khoản cũ).
  - Tên kĩ thuật bên trong (tệp bk-*.webp, khoá lưu tiến độ "bk.…") giữ nguyên để không mất tiến độ đã học.

Nội dung – điều cần biết
  - Toàn bộ thẻ ghi nhớ, câu hỏi do Claude tự soạn; chỉ dùng tên bài, tên unit của sách để đối chiếu, không chép sách.
    Đã kiểm bằng máy (định dạng, số lựa chọn, chạy thử từng bài trên trình duyệt) nhưng CHƯA có giáo viên đọc duyệt.
  - Tên bài đã đối chiếu với mục lục trên mạng: Tự nhiên và Xã hội 1–3, Đạo đức 3–5, Công nghệ 4–5, Tiếng Anh 2–5.
    (Tiếng Anh 2 unit 13: trang mạng ghi "At the maths class", sổ tay ghi "In the maths class" theo trí nhớ về sách.)
    Đối chiếu được một phần: Đạo đức 1–2, Công nghệ 3, Tin học 5 (bài 7, 9B, 12 theo trí nhớ). Chưa đối chiếu: Tiếng Anh 1.
  - Tiếng Anh: từ vựng và mẫu câu soạn theo chủ đề unit, không phải danh sách từ của sách. Nút nghe dùng giọng đọc tiếng Anh có sẵn trên máy.
  - Âm nhạc, Mĩ thuật, Thể chất, Trải nghiệm: mỗi môn một sổ tay kiến thức chung cho cả cấp, không chia theo bài của từng lớp.
  - Chín sổ tay mở rộng không bám sách giáo khoa; nội dung tham khảo cách dạy ở Mỹ, Anh, Singapore, Nhật rồi tự soạn cho trẻ Việt Nam.
    Toán tư duy, Tư duy máy tính, Tiền bạc, Nhà khoa học nhí: câu luyện tập do máy sinh mới mỗi lần (81 bộ sinh); từng bộ sinh được
    tự giải lại bằng cách khác để đối chiếu đáp án (tools/test-mr-gen.js: 0 lỗi trên 177.600 đề). Phần về AI viết ở mức nhập môn cho trẻ.
    Phonics: 231 từ, 109 câu; mọi từ đã đối chiếu với từ điển phát âm CMU (giọng Mỹ) để chắc rằng từ gây nhiễu không chứa âm đang hỏi
    và không có hai từ đồng âm (tools/ph-pron.py + tools/test-ph.js: 0 lỗi trên 154.800 đề). Lời tả cách đọc bằng tiếng Việt chỉ là gần đúng;
    tiếng đọc là giọng tiếng Anh có sẵn trên máy, máy nào không có giọng tiếng Anh thì không có đề nghe.
    Kĩ năng sống, Đọc tin thông minh, Nói và trình bày, Dự án liên môn: câu hỏi soạn tay, chưa có giáo viên đọc duyệt.
  - Chưa làm: tiền tiểu học; đưa 15 app lớp 3–5 cũ vào bản gộp; các sửa đổi sách năm 2026 (nếu có) chưa được rà.
  - Các thư mục app trong gói này được dựng lại bằng vỏ sổ tay mới nhất (móc ghi nhật kí cho hồ sơ, hai móc báo cho Oli, sửa xếp cột đáp án có số tiền).
    Các trang rời đã xuất bản đang chạy vỏ cũ hơn một chút; nội dung bài học giống hệt, và các móc ấy vốn không có tác dụng ở trang rời.

Mã nguồn (_nguon)
  shared/   khung dùng chung: sotay.js|css (vỏ sổ tay), sotay-toan.js + gen-toan.js + vis-extra.js (Toán), tv.js (Tiếng Việt),
            sotay-kt.js (môn kiến thức), sotay-en.js (Tiếng Anh), tts.js (giọng đọc),
            sotay-mr.js + gen-mr.js + gen-mr-toan.js + gen-mr-may.js + gen-mr-tien.js + gen-mr-khoa.js (sổ tay mở rộng: khung, hình SVG, bộ sinh đề),
            sotay-ph.js (Phonics)
  hub/      dao-ve.js (bộ vẽ Đảo Lớp: nền đảo SVG, bốn bố cục, đặt ảnh nhân vật và cảnh vật; kèm 14 nhân vật SVG dự phòng),
            nv/*.webp (25 ảnh đã cắt nền), nv/_kt.json (kích thước ảnh), nv/cfg.json (xê dịch từng nhân vật)
            bd/ (bản đồ chính dựng lại): map.webp, fx-nuoc-map.png (mặt nạ sóng nước), map-trai.webp + map-phai.webp (cảnh nối hai mép),
            bd.json (vị trí chữ trên biển gỗ và vùng bấm của ba đảo nhỏ)
            fonts/ (bốn tệp phông độ đậm 600 chỉ Tủ sổ tay dùng; các độ đậm 700, 800 và giấy phép nằm ở shared/fonts)
  gop/      hs.js (lớp hồ sơ từng bé), ho-so.html (trang Hồ sơ học tập, mục Dành cho phụ huynh), quyen-rieng-tu.html (trang Quyền riêng tư, không có script), oli.js (lõi tính XP, chuỗi, nhiệm vụ, ngọc… không đụng tới trang),
            oli-ui.js + oli.css (giao diện Oli trên tủ, sổ tay, trò chơi, trang Hồ sơ)
  data/     nội dung từng app (apps.js là danh mục)
  tools/    build-tv.js, build-sotay.js, build-hub.js + hub-them.js + hub-dao.js (đóng gói; hub-dao.js gắn Đảo Lớp và bản đồ chính vào tủ), cat-anh.py (cắt nền ảnh),
            ban-do.py (dựng lại bản đồ chính), t-dao.js (thử Đảo Lớp ở nhiều cỡ màn hình), t-bando.js (thử bản đồ chính), build-gop.js (bản gộp), build-phieu.js (phiếu in PDF),
            test-*.js + ph-pron.py (kiểm tra dữ liệu; test-oli.js mô phỏng nhiều ngày cho lõi Oli), t-*.js + shot.js (chạy thử bằng Chrome;
            t-oli.js đi trọn các tình huống của Oli qua nhiều ngày bằng cách dời đồng hồ của trang;
            t-rieng.js thử phần quyền riêng tư: không gọi máy chủ ngoài, cổng phụ huynh, chuyển máy, nhận hồ sơ, xoá sạch)
            Đường dẫn trong các tệp đang trỏ /home/claude/bk – sửa lại khi chạy ở máy khác; build-tv.js và build-hub.js cần bản gốc trong zip cũ.
`;
fs.writeFileSync(D+'/DOC-TRUOC.txt',txt);
fs.rmSync(DIST+'/'+TEN+'.zip',{force:true});
cp.execFileSync('zip',['-r','-q','-9',TEN+'.zip',TEN],{cwd:DIST});
const n=cp.execFileSync('sh',['-c','find "'+D+'" -type f | wc -l']).toString().trim();
console.log(TEN+'.zip: '+(fs.statSync(DIST+'/'+TEN+'.zip').size/1048576).toFixed(2)+' MB, '+n+' tệp, '+rows.length+' trang');
