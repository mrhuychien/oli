# Oli – tủ sổ tay học tập tiểu học

Bộ web tĩnh cho học sinh lớp 1–5: bản đồ các đảo lớp, 34 sổ tay (990 bài), Toán Vui lớp 1–2, 15 app lớp 3–5 bản gốc (sổ tay Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí, Tin học 3–4, Toán Vui 3–5, Phòng thi), hồ sơ từng bé và nhiệm vụ hằng ngày.
Không cần máy chủ hay cơ sở dữ liệu; tiến độ học lưu ngay trong trình duyệt.

Bản artifact trên claude.ai: https://claude.ai/artifact/NF4ZJwztNWjvWQ6ehhHGcK (dựng ngày 15/12/2026; ở đó 15 app lớp 3–5 bản gốc vẫn là liên kết ngoài).
Thư mục `Ban-gop` đặt được ở máy chủ tĩnh bất kì, ví dụ Cloudflare Pages (không cần bước build, thư mục xuất là `Ban-gop`).

## Trang học Oli

Mở `Ban-gop/index.html` để vào lớp của bé. Chọn lớp ở góc trái để xem nhanh lớp khác. Bấm hình đại diện ở góc phải để đổi bé hoặc mở Hồ sơ học tập. Khi hồ sơ chưa chọn lớp, trang học mở lớp 1. Bản đồ các đảo vẫn có ở `Ban-gop/ban-do.html`, trong mục **Bản đồ** hoặc **Thêm** trên điện thoại.

[Minh họa máy tính](docs/oli-desktop.png) · [Minh họa điện thoại](docs/oli-mobile.png)

Hai hình dùng dữ liệu mẫu và bộ hình SVG của Oli. Hãy chạy trang để xem bố cục theo kích thước thiết bị, phông chữ và tiến độ thực của từng bé.

## Cờ vua cùng Oli

Mở **Cờ vua** trên trang học hoặc vào `Ban-gop/co-vua/index.html`. Cả bốn chặng đều mở sẵn. Bé có thể bắt đầu ở bài đầu hoặc chọn đúng kỹ năng muốn luyện.

| Chặng | Bài | Thử thách | Nội dung |
|---|---:|---:|---|
| Cơ bản | 14 | 39 | Tìm ô, xếp quân, đi và bắt quân, thoát chiếu, nhập thành, phong cấp và bắt tốt qua đường |
| Chiến thuật | 12 | 31 | Khai cuộc, đổi quân, đòn đôi, ghim, xiên, chiếu mở và các mẫu chiếu hết |
| Nâng cao | 12 | 24 | Đối vua, tốt thông, tàn cuộc xe, phối hợp thí quân, chiếu hết trong hai và ba nước |
| Siêu nâng cao | 12 | 24 | Đột phá tốt, cứu hòa, tàn cuộc xe, bẫy khai cuộc và chiếu hết bắt buộc trong bốn hoặc năm nước |

Mở ngay chặng 4 bằng `co-vua/index.html#sieu-nang-cao`. Cả khóa có 50 bài và 118 thử thách. Với bài nhiều nước, hai nút mũi tên sau khi giải cho phép xem lại từng lượt mà vẫn giữ nguyên kết quả.


- Chạm ô ở hai bài đầu. Trong các bài đi quân, chọn quân rồi chọn đích. Có thể kéo bằng chuột hoặc dùng phím mũi tên và Enter. Nút Quân cờ mở hình và cách đi của sáu loại quân. Nhấn Gợi ý một lần để xem hướng dẫn, lần nữa để xem ô cần chọn.
- Bài ghi **Biến mẫu** yêu cầu thực hành theo một phương án cụ thể. Nước đúng luật có thể chưa đúng yêu cầu. Với thế chiếu hết bắt buộc, công cụ dựng xét mọi nước đỡ và lưu một cách phòng thủ cho mỗi nước giải.
- Mỗi bài hoàn thành nhận 1–3 sao tùy số câu tự giải ngay, cùng XP theo cách tính của Oli. Điểm cao nhất và các câu đã giải của bài dở lưu theo hồ sơ trong `bk.co-vua`, dùng chung chức năng sao lưu và khôi phục. Ván đấu tập chỉ tồn tại khi đang chơi và không tính XP.
- Vào `#dau-tap` để đấu với Oli ở ba mức hoặc chơi hai người chung thiết bị. Máy chạy tại chỗ, giới hạn thời gian suy nghĩ và không có xếp hạng Elo. Đây là chế độ tập luyện, có đi lại, gợi ý và xoay bàn. Các trường hợp hòa được xử lý gồm hòa bí, thiếu quân thông dụng, lặp thế cờ và số nước không bắt quân hay đi tốt.
- Liên kết thẳng có dạng `co-vua/index.html#bai-quan-ma`. Mỗi bài có mã cố định để giữ tiến độ khi đổi tên.

Sửa nội dung và giao diện trong `_nguon/gop/co-vua/`. Chạy `node _nguon/tools/build-chess.cjs` để kiểm tra thế cờ, cập nhật bản tĩnh, danh mục `book.js` và lời giải `answers.js`. Chạy lần lượt `node _nguon/tools/test-chess-rules.cjs`, `node _nguon/tools/test-chess-course.cjs` và `node _nguon/tools/test-chess-opponent.cjs` để kiểm tra luật, lộ trình, điểm, sao lưu và đối thủ.


## Chơi theo bài học

Vào **Phòng chơi**, chọn môn, bài và trò. Trong mỗi bài cũng có nút **Trò chơi** cạnh **Luyện tập**. Đóng trò chơi để tiếp tục thẻ hoặc câu đang làm.

| Trò | Cách chơi |
|---|---|
| Đua thuyền | Trả lời đúng để đi hai bước, Chim Cánh Cụt đi một bước mỗi lượt. |
| Tranh bí ẩn | Xét đúng sai và nhận xét đáp án của Oli để mở dần các mảnh tranh, rồi đoán bạn thú. |
| Tàu ghép đáp án | Bấm nối chữ, số hoặc cụm từ. Chạm lại để gỡ toa hoặc dùng gợi ý. |
| Lật thẻ song ngữ | Nhớ vị trí thẻ, ghép từ tiếng Anh với nghĩa tiếng Việt trong các bài Tiếng Anh và Phonics. |

Ba trò đầu dùng câu hỏi của 34 sổ tay. Trong bản gộp, hoàn thành một ván có ít nhất một câu đúng hoặc ghép đủ các cặp được 3 XP và duy trì chuỗi ngày học. Trò chơi không thay đổi số sao, nhật ký hoàn thành bài hay số lượt luyện. Bản rời chơi được và không tính XP. Các ứng dụng gốc ở `Ban-gop/app/` dùng khung riêng.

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
- `_nguon/shared/sotay.js` và `sotay.css` dùng chung cho `Ban-gop/st/` và 34 sổ tay rời.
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
