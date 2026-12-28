# Oli – tủ sổ tay học tập tiểu học

Bộ web tĩnh cho học sinh lớp 1–5: bản đồ các đảo lớp, 36 sổ tay (1057 bài, kể cả «Sẵn sàng vào lớp 1» cho bé 5–6 tuổi và Sổ tay Chính tả), khóa Bảng cửu chương, Toán Vui lớp 1–2, 15 app lớp 3–5 bản gốc (sổ tay Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí, Tin học 3–4, Toán Vui 3–5, Phòng thi), hồ sơ từng bé và nhiệm vụ hằng ngày.
Không cần máy chủ hay cơ sở dữ liệu; tiến độ học lưu ngay trong trình duyệt.

Bản artifact trên claude.ai: https://claude.ai/artifact/NF4ZJwztNWjvWQ6ehhHGcK (dựng ngày 15/12/2026; ở đó 15 app lớp 3–5 bản gốc vẫn là liên kết ngoài).
Thư mục `Ban-gop` đặt được ở máy chủ tĩnh bất kì, ví dụ Cloudflare Pages (không cần bước build, thư mục xuất là `Ban-gop`).

## Trang học Oli

Mở `Ban-gop/index.html` để vào lớp của bé. Chọn lớp ở góc trái để xem nhanh lớp khác. Bấm hình đại diện ở góc phải để đổi bé hoặc mở Hồ sơ học tập. Khi hồ sơ chưa chọn lớp, trang học mở lớp 1. Bản đồ các đảo vẫn có ở `Ban-gop/ban-do.html`, trong mục **Bản đồ** hoặc **Thêm** trên điện thoại.

[Minh họa máy tính](docs/oli-desktop.png) · [Minh họa điện thoại](docs/oli-mobile.png)

Hai hình dùng dữ liệu mẫu và bộ hình SVG của Oli. Hãy chạy trang để xem bố cục theo kích thước thiết bị, phông chữ và tiến độ thực của từng bé.

## Vườn trí nhớ

Mở [Vườn trí nhớ](Ban-gop/st/vuon.html) từ trang học, từ kết quả của sổ tay hoặc từ [Hồ sơ](Ban-gop/ho-so.html). Chọn lớp, môn, bài cụ thể hoặc để Oli xen kẽ các môn. Mỗi lượt có tối đa 3, 5 hoặc 7 câu chính. Mỗi câu chưa nhớ quay lại một lần ở cuối lượt.

- 1057 bài trong 36 sổ dùng bộ sinh câu hỏi của bài gốc. Tách bộ sinh trong một khung cục bộ để giữ nguyên trạng thái trang chính. Cờ vua, Tư duy lập trình và Xưởng thực hành dùng dữ liệu của 231 bài. Riêng 12 mục môn học trong nhóm ứng dụng cũ lớp 3–5 có 36 bài ôn bổ sung và 108 câu riêng. Vườn không nhập điểm cũ của nhóm này.
- Mỗi bài có một cây. Nhật ký làm bài gốc giúp xếp lịch theo bài. Trong Vườn, nếu trả lời sai, Oli lưu số khởi tạo và vị trí câu để tạo lại vào hôm sau. Chỉ tính lần trả lời đầu của mỗi bài khi đến lịch và đã sang ngày khác. Các khoảng ôn là 1, 3, 7, 14 và 30 ngày theo giờ máy. Nếu sai, giữ cây và hẹn lại sau 1 ngày. Mốc này là lựa chọn thiết kế. Chỉ số bảy ngày ở Hồ sơ đếm số lần đúng ngay trên số lượt ôn cách ngày đến hạn.
- Một bài trả lời đúng hoặc sửa đúng nhận 1 giọt và 3 XP, tối đa 5 bài mỗi ngày. Giọt mở 6 bạn và các phong cảnh. Lượt ôn không ghi thêm sao, Elo hay số bài hoàn thành. Nút luyện lại câu sai ở kết quả của 36 sổ tay giữ nguyên điểm gốc. Bảng cửu chương không vào Vườn vì đã có mục «Luyện phép yếu» riêng.
- Trạng thái `vuon` nằm theo từng hồ sơ, tham gia sao lưu, nhận và xóa hồ sơ. Khóa bài phải ổn định khi thêm dữ liệu. Giữ nguyên thứ tự câu hỏi cũ trong các bộ thẻ tĩnh để có thể tìm lại câu từng sai.

Chạy `node _nguon/tools/build-garden.cjs` sau khi sửa `_nguon/gop/vuon/`. Lệnh chép cả trang học, hồ sơ và mã sổ tay dùng chung sang bản gộp. Chạy các tệp `_nguon/tools/test-garden*.cjs` bằng Node để kiểm tra lịch, câu hỏi, giới hạn thưởng và cách ly hồ sơ.

## Khám phá và Xưởng thực hành

Mở [Khám phá](Ban-gop/index.html#mo-rong) hoặc [Xưởng thực hành](Ban-gop/xuong/index.html). Đây là phần thực hành của bản gộp. Các sổ tay rời giữ nguyên bài, mã và tiến độ. Trong bản gộp, mỗi sổ tay mở rộng có lối vào xưởng và từng tình huống có liên kết về bài học liên quan.

Mỗi môn có 6 tình huống, chia đều cho ba mức gợi ý lớp 1–2, lớp 3 và lớp 4–5. Cả 54 tình huống đều mở sẵn. Học sinh giải ba bước, xem lời giải, thực hành trên giấy hoặc trao đổi với bạn rồi tự kiểm tra hai tiêu chí. Nút **In phiếu** in tình huống và bài tập để làm ngoài màn hình.

| Môn | Ví dụ thực hành |
|---|---|
| [Toán tư duy](Ban-gop/xuong/index.html#mon-tdt) | Chuyển sao giấy giữa hai tổ và thử đổi loại bàn trong hội sách |
| [Tư duy máy tính và AI](Ban-gop/xuong/index.html#mon-tdm) | Viết lệnh cho rô-bốt, tìm lỗi đếm và đối chiếu bản tóm tắt với bảng gốc |
| [Kĩ năng sống](Ban-gop/xuong/index.html#mon-kns) | Sắp lịch tập trống và phân công khi có bạn vắng |
| [Tiền bạc cho trẻ](Ban-gop/xuong/index.html#mon-tien) | Trả lại tiền, theo dõi heo đất và tính lãi của gian hàng giả lập |
| [Đọc tin thông minh](Ban-gop/xuong/index.html#mon-tin) | Kiểm tra lịch đổi sân và tìm nguồn của bốn lời kể |
| [Nhà khoa học nhí](Ban-gop/xuong/index.html#mon-khoa) | Di chuyển dải giấy trên thước, nhận xét kết quả nhiều lần đo |
| [Nói và trình bày](Ban-gop/xuong/index.html#mon-noi) | Phỏng vấn, biên tập bài nói và góp ý có dẫn chứng |
| [Phonics](Ban-gop/xuong/index.html#mon-phon) | Phân biệt âm đầu và ghép vần. Nút nghe dùng giọng tiếng Anh của thiết bị |
| [Dự án liên môn](Ban-gop/xuong/index.html#mon-duan) | Dàn trang báo tường và lập lịch trình theo nhiều điều kiện |

Một bước được tính là tự giải khi đúng ngay lần kiểm tra đầu và chưa dùng gợi ý. Để hoàn thành, bé cần làm đúng cả ba bước. Bé nhận 1 sao nếu tự giải 0–1 bước, 2 sao cho 2 bước và 3 sao cho 3 bước. Xưởng chỉ ghi nhật ký và cộng XP khi đạt kỉ lục mới. Hộp tự đánh giá không tính điểm. Mỗi hồ sơ giữ riêng kỉ lục trong `bk.xuong`, bước đang làm, gợi ý và tự đánh giá trong `xuongwork`. Hai mục đi theo bản sao lưu trên trang Hồ sơ. Các lựa chọn nháp và thao tác trên mô hình chỉ tồn tại trong bước đang xem.

Sửa nội dung trong `_nguon/gop/xuong/`, giữ mã tình huống cố định. Chạy `node _nguon/tools/build-studio.cjs` để kiểm tra cấu trúc, dựng danh mục, gắn lối vào 9 sổ tay và đồng bộ trang học, hồ sơ cùng xưởng vào bản gộp. Chạy `node _nguon/tools/test-studio.cjs` và `node _nguon/tools/test-home.cjs` để kiểm tra tương tác và tiến độ.

## Ba khóa học thêm (19/12/2026)

| Khóa | Lối vào | Nội dung |
|---|---|---|
| [Sẵn sàng vào lớp 1](Ban-gop/st/vl1.html) | Thẻ đầu tiên của trang Lớp 1 | 40 bài cho bé 5–6 tuổi: đếm và số đến 10, hình, màu, so sánh, vị trí, thời gian, 29 chữ cái, tô nét, nề nếp lớp 1 |
| [Bảng cửu chương](Ban-gop/cuu-chuong/index.html) | Trang Lớp 2, 3, 4 và Khám phá | 30 bài theo thứ tự bảng 2, 5, 3, 4, 6, 7, 8, 9: đọc bảng, nhân, chia, trộn bảng; bảng theo dõi 80 phép, luyện phép yếu, thử thách 60 giây |
| [Sổ tay Chính tả](Ban-gop/st/ct.html) | Khám phá, sổ thứ mười của Đảo Mở rộng | 27 bài: c/k/q, g/gh, ng/ngh, l – n, ch – tr, s – x, r – d – gi, hỏi – ngã, iu – iêu, ưu – ươu, vị trí dấu thanh, cặp từ dễ lẫn, viết hoa |

- **Sẵn sàng vào lớp 1** dành cho bé chưa biết đọc: câu nào do máy sinh cũng có lời đọc riêng, lựa chọn giữa các hình được đánh số 1, 2, 3 ngay trong tranh, mỗi lượt luyện mở đầu bằng một phần tập tô. Khóa chỉ làm quen (đếm đến 10, nhận mặt chữ, tô nét), không dạy trước chương trình lớp 1. Nội dung ở `_nguon/data/vl1.js`, bộ sinh ở `_nguon/shared/gen-mr-vl1.js`.
- **Bảng cửu chương** cho bé gõ đáp án bằng bàn phím số thay vì chọn. Phép sai quay lại một lần ở cuối lượt và không tính thêm điểm. Đúng nhờ gợi ý vẫn qua câu nhưng không tăng mức thuộc. Sao lưu trong `bk.cuu-chuong`, mức thuộc từng phép và kỉ lục 60 giây trong `ccwork`; cả hai đi theo tệp sao lưu. Nguồn ở `_nguon/gop/cuu-chuong/`.
- **Sổ tay Chính tả** sinh câu từ kho 559 mục trong `_nguon/shared/gen-mr-ct.js`. Mỗi mục có đúng một chỗ cần chọn, viết `{cách đúng|cách sai}`. Chính tả theo sách giáo khoa hiện hành (kĩ, lí, khoẻ, hoà).
- Thẻ học, câu hỏi và kho từ đều tự biên soạn, chưa có giáo viên đọc duyệt. Giọng đọc là giọng tiếng Việt có sẵn trên máy; máy không có giọng tiếng Việt thì «Sẵn sàng vào lớp 1» cần người lớn đọc giúp.

Sửa xong chạy `node _nguon/tools/build-times.cjs` (Bảng cửu chương; tự giải lại 90.000 phép) hoặc `node _nguon/tools/build-courses.cjs` (hai sổ tay; ghi thêm vào `hs-data.js`, chép `catalog.js`, `art.js` rồi dựng lại trang học). Kiểm tra bằng `node _nguon/tools/test-times.cjs` và `node _nguon/tools/test-courses.cjs`. Bài kiểm tra thứ hai tự giải lại từng câu sinh ra từ chính hình vẽ của câu đó và soát kho chính tả theo quy tắc. Nếu thêm từ vào kho, chạy thêm `node _nguon/tools/ct-dict.cjs <tệp danh sách từ>` với một danh sách từ tiếng Việt (ví dụ Viet74K): cách viết sai mà có trong danh sách là một từ có nghĩa, phải bỏ.

## Tư duy lập trình

[48 bài trên 8 đảo](Ban-gop/lap-trinh/index.html) có 85 bản đồ. Sau sáu đảo học lệnh, tìm lỗi, vòng lặp, điều kiện, hàm và biến, bé có thể vào [Phòng kiểm thử](Ban-gop/lap-trinh/index.html#bai-dao-7-1) để dùng một chương trình trên ba bản đồ. Chọn **Thử nhanh**, **Xem lỗi** rồi **Lùi** hoặc **Tiến** để tìm chỗ sai. [Lặp đến cờ](Ban-gop/lap-trinh/index.html#bai-dao-8-1) luyện điều kiện dừng trên những đường đi có độ dài khác nhau.

Sửa trong `_nguon/gop/lap-trinh/`, chạy `node _nguon/tools/build-code.cjs` và `node _nguon/tools/test-code.cjs`.

## Cờ vua cùng Oli

Mở **Cờ vua** trên trang học hoặc vào `Ban-gop/co-vua/index.html`. Cả sáu chặng và bốn chuyên đề đều mở sẵn. Bé có thể bắt đầu ở bài đầu hoặc chọn đúng kỹ năng muốn luyện.

| Chặng | Bài | Thử thách | Nội dung |
|---|---:|---:|---|
| Cơ bản | 14 | 39 | Tìm ô, xếp quân, đi và bắt quân, thoát chiếu, nhập thành, phong cấp và bắt tốt qua đường |
| Chiến thuật | 12 | 31 | Khai cuộc, đổi quân, đòn đôi, ghim, xiên, chiếu mở và các mẫu chiếu hết |
| Nâng cao | 12 | 24 | Đối vua, tốt thông, tàn cuộc xe, phối hợp thí quân, chiếu hết trong hai và ba nước |
| Siêu nâng cao | 12 | 24 | Đột phá tốt, cứu hòa, tàn cuộc xe, bẫy khai cuộc và chiếu hết bắt buộc trong bốn hoặc năm nước |
| Kiện tướng | 12 | 24 | Phân tích các đoạn ván đấu, xem lại và thử biến |
| Đại kiện tướng | 12 | 24 | Thế cờ nghiên cứu, biến mẫu và chuỗi chiếu bắt buộc |
| [Phòng thủ](Ban-gop/co-vua/index.html#phong-thu) | 8 | 24 | Tìm đòn chiếu hết, đổi vai cứu vua rồi xử lý thế biến đổi |
| [Khai cuộc thực chiến](Ban-gop/co-vua/index.html#khai-cuoc) | 12 | 36 | Luyện kế hoạch bằng cả hai màu quân, có thể xem từ đầu ván |
| [Chuỗi đòn phối hợp](Ban-gop/co-vua/index.html#phoi-hop) | 20 | 60 | Nước trung gian, cắt đường bảo vệ, ghim hậu, chiếu trả, mẫu chiếu hết và nước yên lặng |
| [Tàn cuộc thực chiến](Ban-gop/co-vua/index.html#tan-cuoc) | 15 | 45 | Đổi quân, đua phong cấp, tượng sai màu, hậu chống tốt áp chót, bẫy hòa bí |

Cả khóa có 129 bài và 331 thử thách.

**Cập nhật 28/12/2026 — Lichess tham chiếu:** bổ sung 11 bài, 33 thử thách mới, đối chiếu [Lichess Practice](https://lichess.org/practice) và [Puzzle Themes](https://lichess.org/training/themes). Các thế cờ/giải thích tiếng Việt mới do Oli tự tạo, không sao chép bài giảng, ảnh hay mã của Lichess. Bài chiếu hết mới duyệt mọi nước đáp theo luật; các biến minh họa ghi rõ nước đối phương giả định. Biến hậu chống tốt hộ tống đối chiếu [bảng tàn cuộc Lichess](https://tablebase.lichess.ovh/standard?fen=8%2F8%2F3Q4%2F8%2F8%2F8%2F4pk2%2FK7%20w%20-%20-%200%201).

Trong các bài cứu vua, mọi nước hợp lệ chặn được chiếu hết ngay lượt đáp đều được chấp nhận. Khi đi sai, bé có thể xem đối thủ chiếu hết thế nào rồi quay lại thử tiếp. Bài chỉ xét mối đe dọa ở lượt đáp kế tiếp. Với bài nhiều nước, hai nút mũi tên sau khi giải cho phép xem lại từng lượt mà vẫn giữ nguyên kết quả.


- Chạm ô ở hai bài đầu. Trong các bài đi quân, chọn quân rồi chọn đích. Có thể kéo bằng chuột hoặc dùng phím mũi tên và Enter. Nút Quân cờ mở hình và cách đi của sáu loại quân. Nhấn Gợi ý một lần để xem hướng dẫn, lần nữa để xem ô cần chọn.
- Bài ghi **Biến mẫu** yêu cầu thực hành theo một phương án cụ thể. Nước đúng luật có thể chưa đúng yêu cầu. Với thế chiếu hết bắt buộc, công cụ dựng xét mọi nước đỡ và lưu một cách phòng thủ cho mỗi nước giải.
- Mỗi bài hoàn thành nhận 1–3 sao tùy số câu tự giải ngay, cùng XP theo cách tính của Oli. Điểm cao nhất và các câu đã giải của bài dở lưu theo hồ sơ trong `bk.co-vua`, dùng chung chức năng sao lưu và khôi phục. Ván đấu tập chỉ tồn tại khi đang chơi và không tính XP.
- Vào `#dau-tap` để đấu với Oli ở ba mức hoặc chơi hai người chung thiết bị. Máy chạy tại chỗ, giới hạn thời gian suy nghĩ và không có xếp hạng Elo. Chế độ này có đi lại, gợi ý và xoay bàn. [Đấu xếp hạng](Ban-gop/co-vua/index.html#elo) dùng điểm Elo nội bộ trên thiết bị, chưa hiệu chuẩn theo Elo FIDE. Các trường hợp hòa được xử lý gồm hòa bí, thiếu quân thông dụng, lặp thế cờ và số nước không bắt quân hay đi tốt.
- Liên kết thẳng có dạng `co-vua/index.html#bai-quan-ma`. Mỗi bài có mã cố định để giữ tiến độ khi đổi tên.

### Phòng luyện trí nhớ

Mở [Luyện nhớ](Ban-gop/co-vua/index.html#luyen-nho). Mỗi lượt ôn tối đa 3, 5 hoặc 7 thế tùy lựa chọn và số thế có sẵn. Bấm **Ghim thế này** khi học để tự tạo danh sách. **Thế khó** ghi nhận từng câu cần gợi ý hoặc đi sai. Mỗi lần xem nước mẫu trong bài tính là dùng trợ giúp. Ở **Xem rồi đi lại**, bé tự điều khiển từng bước, sau đó chơi lại trên bàn xuất phát. Các lượt trong phòng luyện giữ nguyên XP, sao, Elo và ván xếp hạng.

- [Nhớ vị trí](Ban-gop/co-vua/index.html#nho-vi-tri) dùng các thế đã học nếu đủ quân phù hợp. Bé tự chọn lúc ẩn 1–3 quân, sau đó chạm ô để đặt lại lần lượt.
- [Mã tìm sao](Ban-gop/co-vua/index.html#ma-tim-sao) có ba mức 2, 3 hoặc 4 bước. Bàn trống chấp nhận mọi đường ngắn nhất.
- Mỗi hồ sơ lưu `chessmemo` theo mã bài và số thứ tự thế cờ, có trong bản sao lưu. Giữ nguyên mã và thứ tự khi thêm bài. Dữ liệu trước phiên bản này chỉ có kết quả chung theo bài. Không suy ra chính xác thế sai từ số sao.
- Bài mới được hẹn sau 1 ngày. Mỗi lần tự giải ngay khi đến hẹn sẽ tăng khoảng cách lên 3, 7, 14 rồi 30 ngày. Dùng trợ giúp hoặc đi sai hẹn lại sau 1 ngày. Học lại ngay trong ngày không tăng bậc. Hồ sơ chỉ thống kê lần đầu khi tới hạn trong 7 ngày gần đây. Lịch ôn trên bàn độc lập với câu trắc nghiệm ở Vườn trí nhớ.

Sửa nội dung và giao diện trong `_nguon/gop/co-vua/`. Chạy `node _nguon/tools/build-chess.cjs` để kiểm tra thế cờ, cập nhật bản tĩnh, danh mục `book.js` và lời giải `answers.js`. Chạy lần lượt `node _nguon/tools/test-chess-rules.cjs`, `node _nguon/tools/test-chess-course.cjs`, `node _nguon/tools/test-chess-opponent.cjs`, `node _nguon/tools/test-chess-elo.cjs`, `node _nguon/tools/test-chess-review.cjs` và `node _nguon/tools/test-chess-memory.cjs` để kiểm tra luật, lộ trình, điểm, sao lưu, đối thủ và xem lại nước đi.


## Chơi theo bài học

Vào **Phòng chơi**, chọn môn, bài và trò. Trong mỗi bài cũng có nút **Trò chơi** cạnh **Luyện tập**. Đóng trò chơi để tiếp tục thẻ hoặc câu đang làm.

| Trò | Cách chơi |
|---|---|
| Đua thuyền | Trả lời đúng để đi hai bước, Chim Cánh Cụt đi một bước mỗi lượt. |
| Tranh bí ẩn | Xét đúng sai và nhận xét đáp án của Oli để mở dần các mảnh tranh, rồi đoán bạn thú. |
| Tàu ghép đáp án | Bấm nối chữ, số hoặc cụm từ. Chạm lại để gỡ toa hoặc dùng gợi ý. |
| Lật thẻ song ngữ | Nhớ vị trí thẻ, ghép từ tiếng Anh với nghĩa tiếng Việt trong các bài Tiếng Anh và Phonics. |

Ba trò đầu dùng câu hỏi của 36 sổ tay (bỏ qua phần tập tô của «Sẵn sàng vào lớp 1»). Trong bản gộp, hoàn thành một ván có ít nhất một câu đúng hoặc ghép đủ các cặp được 3 XP và duy trì chuỗi ngày học. Trò chơi không thay đổi số sao, nhật ký hoàn thành bài hay số lượt luyện. Bản rời chơi được và không tính XP. Các ứng dụng gốc ở `Ban-gop/app/` dùng khung riêng.

Để mở thẳng một trò, dùng đường dẫn dạng `st/toan1.html#choi-1-race`. Bốn mã là `race`, `reveal`, `train` và `pairs`. Tệp nguồn là `_nguon/shared/mini.js` và `mini.css`. Khi sửa, đồng bộ sang `Ban-gop/st/` và các sổ tay rời như với `sotay.js`. Chạy `node _nguon/tools/test-mini.cjs` để kiểm tra các lượt chơi theo bài.

## Trong repo có gì

| Thư mục / tệp | Là gì |
|---|---|
| `Ban-gop/` | Bản gộp chạy trong một trang (tủ + mọi sổ tay + trò chơi + hồ sơ). Đây là cửa vào chính. `Ban-gop/app/` chứa 15 app lớp 3–5 bản gốc. |
| `00-Tu-So-Tay/` | Tủ sổ tay (bản đồ, đảo lớp, kệ sách) ở dạng rời. |
| `Lop1/` … `Lop5/`, `MoRong/`, `Chung/` | Từng sổ tay, trò chơi ở dạng rời, mở riêng được. |
| `_nguon/` | Mã nguồn: `shared/` (khung sổ tay), `data/` (bài học), `gop/` (Oli, hồ sơ), `hub/` (đảo lớp, bản đồ), `tools/` (script dựng và test). |
| `DOC-TRUOC.txt` | Hướng dẫn chi tiết và ghi chú từng đợt sửa. Đọc tệp này trước. |
| `Doi-ten-lop-3-5.md` | Hướng dẫn đổi tên cho 15 app lớp 3–5 bản gốc. |
| `Phieu-du-an-lien-mon.pdf` | Bộ phiếu in kèm Sổ tay Dự án liên môn. |

## Chạy thử trên máy

```bash
python3 -m http.server 8000 --directory Ban-gop
# rồi mở http://localhost:8000
```

### Kiểm tra khi sửa giao diện

Chạy `node _nguon/tools/test-home.cjs` từ gốc kho mã. Bài kiểm tra dùng Node.js để đọc danh mục, tạo HTML bài học, mô phỏng luyện tập, đổi bé và kiểm tra tiến độ. Kiểm tra bố cục và thao tác cảm ứng riêng trên trình duyệt.

- `_nguon/gop/` chứa trang học, hình minh họa, giao diện hồ sơ và phần thưởng. Khi sửa, cập nhật cả bản tĩnh cùng tên trong `Ban-gop/`. Trang học và bản đồ dùng chung `catalog.js`.
- `_nguon/shared/sotay.js` và `sotay.css` dùng chung cho `Ban-gop/st/` và 34 sổ tay rời. Hai sổ thêm ngày 19/12/2026 (`vl1`, `ct`) và Bảng cửu chương chỉ có trong bản gộp, chưa có bản rời.
- `play.css` dùng cho Toán Vui. `classic.css` điều chỉnh các ứng dụng lớp 3–5 ở `app/`. Các tệp ảnh bản đồ và vùng bấm đi cùng nhau.
- Có thể chạy trực tiếp `Ban-gop/`. Bộ công cụ dựng cũ cần thêm nguồn bên ngoài kho mã, kể cả thư mục ứng dụng gốc. Xem ghi chú cuối trang.

## Quyền riêng tư

Oli không có tài khoản và không có máy chủ giữ dữ liệu: tên gọi, lớp và tiến độ học của bé chỉ nằm trong trình duyệt trên máy của gia đình.
Trang `Ban-gop/quyen-rieng-tu.html` nói rõ điều này cho phụ huynh, nên khi sửa mã cần giữ cho nó đúng:

- Bản gộp không gọi máy chủ nào ngoài nơi đặt trang; phông chữ nằm sẵn trong gói. `_nguon/tools/build-gop.js` (mục 5) làm hỏng lượt dựng nếu xuất hiện địa chỉ ngoài chưa được phép.
- Đừng gắn công cụ đo lường, quảng cáo, phông chữ hay script của bên thứ ba. Đặt trang ở Cloudflare Pages thì đừng bật Web Analytics, vì tính năng ấy tự chèn một đoạn script đo lường vào trang.
- Trang Hồ sơ có mục «Dành cho phụ huynh»: chuyển hồ sơ sang máy khác, sao lưu, nhận hồ sơ, xoá sạch. Các việc này nằm sau một phép tính dành cho người lớn; đó là gờ giảm tốc, không phải khoá bảo mật.
- 15 app trong `Ban-gop/app/` nạp `hs.js` nên tiến độ ở đó cũng tách theo từng bé và xoá được, nhưng chưa nằm trong tệp sao lưu và chuyển máy; trang Quyền riêng tư đã ghi rõ.
- Thêm tài khoản, đồng bộ qua máy chủ hay đổi cách lưu thì sửa trang Quyền riêng tư trước. Trang ấy chưa có luật sư đọc và chưa ghi thông tin liên hệ.

Phông Baloo 2, Nunito, Playwrite VN và Be Vietnam Pro dùng theo giấy phép SIL Open Font License 1.1; tệp `LICENSE-*.txt` nằm cạnh tệp phông trong từng thư mục `fonts/`.

## Chưa có trong repo

- Gói gốc `Tu-Sach-Bo-Khoai.zip` mà `_nguon/tools/chuyen_app_cu.py` đọc vào để đưa 15 app lớp 3–5 sang `Ban-gop/app/`. Bản đã chuyển thì có trong repo.
- Bộ ảnh và mã gốc mà các script trong `_nguon/tools` đọc vào khi dựng. Các script này viết cho thư mục làm việc `/home/claude/bk`, nên muốn dựng lại ở máy khác phải sửa đường dẫn và đặt bộ nguồn gốc vào đúng chỗ (xem `DOC-TRUOC.txt`).
