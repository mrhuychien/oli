# Oli – tủ sổ tay học tập tiểu học

Bộ web tĩnh cho học sinh lớp 1–5: bản đồ các đảo lớp, 34 sổ tay (990 bài), Toán Vui lớp 1–2, hồ sơ từng bé và nhiệm vụ hằng ngày.
Không cần máy chủ hay cơ sở dữ liệu; tiến độ học lưu ngay trong trình duyệt.

Bản đang chạy: https://claude.ai/artifact/NF4ZJwztNWjvWQ6ehhHGcK

## Trong repo có gì

| Thư mục / tệp | Là gì |
|---|---|
| `Ban-gop/` | Bản gộp chạy trong một trang (tủ + mọi sổ tay + trò chơi + hồ sơ). Đây là cửa vào chính, trùng với bản đang chạy. |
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

## Chưa có trong repo

- 15 app lớp 3–5 và Phòng thi bản gốc (Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí, Tin học 3–4, Toán Vui 3–5). Tủ mới chỉ liên kết sang chúng.
- Bộ ảnh và mã gốc mà các script trong `_nguon/tools` đọc vào khi dựng. Các script này viết cho thư mục làm việc `/home/claude/bk`, nên muốn dựng lại ở máy khác phải sửa đường dẫn và đặt bộ nguồn gốc vào đúng chỗ (xem `DOC-TRUOC.txt`).
