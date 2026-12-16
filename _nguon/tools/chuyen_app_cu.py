#!/usr/bin/env python3
"""Đưa 15 app lớp 3-5 bản gốc vào Ban-gop/app/ để Oli không còn liên kết sang claude.ai.

Chạy trên cây làm việc sạch của repo oli (nhánh mới):
  python3 chuyen_app_cu.py --goc <Tu-Sach-Bo-Khoai đã giải nén> --repo <thư mục repo> --fontsource <.../node_modules/@fontsource>

Kịch bản tính xong mọi thay đổi và kiểm đủ số chỗ khớp rồi mới ghi. Sai một chỗ là dừng, chưa ghi gì.
Chỉ dùng thư viện chuẩn của Python 3.8+.
"""
import argparse, datetime, os, re, shutil, sys

APPS = [  # (thư mục trong gói gốc, thư mục đích dưới Ban-gop/app/)
    ('Lop3/So-Tay-Toan-3', 'toan-3'), ('Lop3/So-Tay-Tieng-Viet-3', 'tv-3'), ('Lop3/Toan-Vui-3', 'toanvui-3'),
    ('Lop4/So-Tay-Toan-4', 'toan-4'), ('Lop4/So-Tay-Tieng-Viet-4', 'tv-4'), ('Lop4/Khoa-Hoc-4', 'kh-4'),
    ('Lop4/Lich-Su-Dia-Li-4', 'lsdl-4'), ('Lop4/Toan-Vui-4', 'toanvui-4'),
    ('Lop5/So-Tay-Toan-5', 'toan-5'), ('Lop5/So-Tay-Tieng-Viet-5', 'tv-5'), ('Lop5/Khoa-Hoc-5', 'kh-5'),
    ('Lop5/Lich-Su-Dia-Li-5', 'lsdl-5'), ('Lop5/Toan-Vui-5', 'toanvui-5'),
    ('Phong-Choi/Phong-Thi-Toan', 'phong-thi'), ('Chung-Lop3-4/So-Tay-Tin-Hoc-3-4', 'tin-34'),
]
HUB = {  # mã artifact mà trang chủ đang trỏ -> đường dẫn mới trong gói
    'WuCp76LgVhdcqZkJdBVgKS': 'app/toanvui-3/index.html', 'BXBQcYUATAA6MibdV9mk58': 'app/toanvui-4/index.html',
    'SCc54Lj6whbBkvbFYaA7ru': 'app/toanvui-5/index.html', 'Sce9YYgbkAdGFPcAUN8L86': 'app/phong-thi/index.html',
    'NenzgEPBquuXSCYq5frwjk': 'app/toan-3/index.html', '1VbjUZgj4JqeicYypUtxF5': 'app/tv-3/index.html',
    '4yjNJRqrv3fXodSqxxKdL4#lop3': 'app/tin-34/index.html#lop3',
    '4UuUmN7NwpZyyJx1c3wfAL': 'app/toan-4/index.html', 'CkFk7isuFBzAtRaeiNMCBp': 'app/tv-4/index.html',
    'T6EVXDhrfVoPMqgKqiQetf': 'app/kh-4/index.html', 'E61KL9DF1EfYwKR9wR5eNm': 'app/lsdl-4/index.html',
    '4yjNJRqrv3fXodSqxxKdL4#lop4': 'app/tin-34/index.html#lop4',
    'TXR5DNK6Fj18JMQCK6jWsm': 'app/toan-5/index.html', 'Eb7jWjuV6ttrLQ9UMN5N1e': 'app/kh-5/index.html',
    'Nx2oVMt7ZosxLWzuJkrLvr': 'app/lsdl-5/index.html', 'D2mcLp2xQQcp2Czn99jSHo': 'app/tv-5/index.html',
}
TU_CU = 'https://claude.ai/artifact/H4Zd69aRxXh5m9wVNQuKPu'   # tủ sổ tay cũ mà mọi app đang trỏ về
VE_TU = {'toan-3': 1, 'tv-3': 1, 'toanvui-3': 2, 'toan-4': 1, 'tv-4': 1, 'kh-4': 1, 'lsdl-4': 2, 'toanvui-4': 2,
         'toan-5': 1, 'tv-5': 1, 'kh-5': 1, 'lsdl-5': 1, 'toanvui-5': 2, 'phong-thi': 1, 'tin-34': 2}
GOOGLE_FONTS = {'toan-3': 3, 'tv-3': 3, 'toanvui-3': 2, 'toan-4': 3, 'tv-4': 3, 'toanvui-4': 2,
                'toan-5': 3, 'tv-5': 3, 'toanvui-5': 2, 'phong-thi': 2}   # số thẻ <link> gọi Google Fonts
PHONG = [('baloo-2', 'Baloo 2', [500, 600, 700, 800]), ('nunito', 'Nunito', [400, 500, 600, 700, 800]),
         ('be-vietnam-pro', 'Be Vietnam Pro', [400, 600, 700])]
CHUA_SAO_LUU = ('Sổ tay Toán và Tiếng Việt lớp 3–5, Khoa học và Lịch sử · Địa lí lớp 4–5, '
                'Tin học lớp 3–4, Toán Vui lớp 3–5 và Phòng thi')


def doc(p):
    with open(p, encoding='utf-8', newline='') as f:
        return f.read()


def ghi(p, s):
    with open(p, 'w', encoding='utf-8', newline='') as f:
        f.write(s)


def thay(s, cu, moi, n, cho):
    """Thay chuỗi cu bằng moi, đòi đúng n chỗ khớp."""
    if s.count(cu) != n:
        sys.exit('DỪNG (%s): cần %d chỗ khớp, thấy %d: %r' % (cho, n, s.count(cu), cu[:90]))
    return s.replace(cu, moi)


def thay_re(s, mau, moi, n, cho):
    r, k = re.subn(mau, moi, s, flags=re.S)
    if k != n:
        sys.exit('DỪNG (%s): cần %d chỗ khớp, thấy %d: %s' % (cho, n, k, mau[:90]))
    return r


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--goc', required=True, help='thư mục Tu-Sach-Bo-Khoai đã giải nén (có Lop3, Lop4, Lop5, Phong-Choi, Chung-Lop3-4)')
    ap.add_argument('--repo', required=True, help='thư mục gốc của repo oli (có Ban-gop)')
    ap.add_argument('--fontsource', required=True, help='thư mục node_modules/@fontsource có baloo-2, nunito, be-vietnam-pro')
    ap.add_argument('--ngay', default=datetime.date.today().strftime('%d/%m/%Y'), help='ngày ghi ở trang Quyền riêng tư (dd/mm/yyyy)')
    a = ap.parse_args()
    G, B, FS = a.goc, os.path.join(a.repo, 'Ban-gop'), a.fontsource
    if os.path.exists(os.path.join(B, 'app')):
        sys.exit('DỪNG: Ban-gop/app đã có. Chạy trên cây làm việc sạch.')
    for nguon, _ in APPS:
        if not os.path.isfile(os.path.join(G, nguon, 'index.html')):
            sys.exit('DỪNG: không thấy %s/index.html trong --goc' % nguon)
    moi = {}   # đường dẫn tệp -> nội dung mới (chỉ ghi ở bước 2)

    # ---- BƯỚC 1: tính mọi thay đổi, chưa ghi gì ----
    # 1a. trang chủ: 16 liên kết + bỏ biến U
    p = os.path.join(B, 'index.html'); s = doc(p)
    for ma, duong in HUB.items():
        s = thay(s, "u:U+'%s'" % ma, 'u:"%s"' % duong, 1, 'trang chủ')
    s = thay_re(s, r"var U='https://claude\.ai/artifact/';\r?\n", '', 1, 'trang chủ, biến U')
    if re.search(r'\bU\+', s) or 'claude.ai/artifact' in s:
        sys.exit('DỪNG: trang chủ còn dấu vết liên kết claude.ai')
    moi[p] = s

    # 1b. từng app
    for nguon, ten in APPS:
        s = doc(os.path.join(G, nguon, 'index.html')); cho = 'app ' + ten
        nl = '\r\n' if '\r\n' in s[:2000] else '\n'
        s = thay(s, TU_CU, '../../index.html', VE_TU[ten], cho + ', nút về tủ')
        for so, ma in (('3', 'WuCp76LgVhdcqZkJdBVgKS'), ('4', 'BXBQcYUATAA6MibdV9mk58')):
            if ten == 'toan-' + so:   # nút «Chơi ngay» sang Toán Vui cùng lớp, mở cùng tab
                s = thay(s, '<a href="https://claude.ai/artifact/%s" target="_blank" rel="noopener">' % ma,
                         '<a href="../toanvui-%s/index.html">' % so, 1, cho + ', nút Chơi ngay')
        # đoạn trợ giúp chỉ phục vụ liên kết claude.ai: hết việc
        s = thay_re(s, r'<script id="bk-sametab">.*?</script>\r?\n?', '', 0 if ten == 'phong-thi' else 1, cho + ', bk-sametab')
        # Google Fonts -> phông trong gói
        gf = re.compile(r'[ \t]*<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\r?\n?')
        ls = gf.findall(s)
        if len(ls) != GOOGLE_FONTS.get(ten, 0):
            sys.exit('DỪNG (%s): cần %d thẻ Google Fonts, thấy %d' % (cho, GOOGLE_FONTS.get(ten, 0), len(ls)))
        if ls:
            dau = s.index(ls[0])
            s = gf.sub('', s)
            s = s[:dau] + '<link rel="stylesheet" href="../fonts.css">' + nl + s[dau:]
        # biểu tượng rỗng (tránh 404 /favicon.ico) + lớp hồ sơ hs.js, đặt trước mọi script
        m = re.search(r'<meta charset=[^>]*>', s[:800], re.I)
        if not m or 'rel="icon"' in s[:3000] or s.find('<script') < m.end():
            sys.exit('DỪNG (%s): đầu tệp không như mong đợi' % cho)
        s = s[:m.end()] + '<link rel="icon" href="data:,"><script src="../../hs.js"></script>' + s[m.end():]
        if ten == 'phong-thi':
            s = thay_re(s, r'<script>window\.__APP_MODE="artifact";</script>\r?\n?', '', 1, cho + ', chế độ artifact')
            s = thay(s, '<label for="studentName">Họ và tên (không bắt buộc)</label>',
                     '<label for="studentName">Tên gọi (không bắt buộc)</label>', 1, cho + ', nhãn tên')
        if ten == 'lsdl-4':   # trùng khoá lưu 'st4' với Khoa học 4 khi chung một địa chỉ
            if "'stl4'" in s:
                sys.exit('DỪNG (%s): đã có khoá stl4' % cho)
            s = thay(s, "'st4'", "'stl4'", 3, cho + ', khoá lưu')
        if 'claude.ai/artifact' in s or re.search(r'fonts\.(googleapis|gstatic)\.com', s) or '__APP_MODE="artifact"' in s:
            sys.exit('DỪNG (%s): còn liên kết ngoài' % cho)
        moi[os.path.join(B, 'app', ten, 'index.html')] = s

    # 1c. phông cho các app: app/fonts.css + app/fonts/
    css = ['/* Phông chữ cho 15 sổ tay và trò chơi lớp 3–5 bản đầu (đóng gói sẵn, không gọi mạng ngoài) */']
    chep = []
    for goi, ho, dams in PHONG:
        for d in dams:
            goc_css = doc(os.path.join(FS, goi, '%d.css' % d))
            for sub in ('vietnamese', 'latin'):
                f = '%s-%s-%d-normal.woff2' % (goi, sub, d)
                m = re.search(re.escape(f) + r'\)[^}]*?unicode-range:\s*([^;]+);', goc_css, re.S)
                if not m or not os.path.isfile(os.path.join(FS, goi, 'files', f)):
                    sys.exit('DỪNG: gói @fontsource/%s thiếu %s' % (goi, f))
                chep.append((os.path.join(FS, goi, 'files', f), f))
                css.append("@font-face{font-family:'%s';font-style:normal;font-weight:%d;font-display:swap;src:url(fonts/%s) format('woff2');unicode-range:%s}"
                           % (ho, d, f, m.group(1).replace(' ', '')))
        chep.append((os.path.join(FS, goi, 'LICENSE'), 'LICENSE-%s.txt' % goi))
    moi[os.path.join(B, 'app', 'fonts.css')] = '\n'.join(css) + '\n'

    # 1d. trang Quyền riêng tư
    p = os.path.join(B, 'quyen-rieng-tu.html'); s = doc(p)
    li = '<li><b>Cài đặt:</b> ví dụ bật hay tắt cảnh vật chuyển động.</li>'
    s = thay(s, li, li + '\n   <li><b>Chữ bé tự gõ:</b> ghi chú và bài làm tự luận trong Sổ tay Toán lớp 3, 4, 5; bài đang làm dở, '
             'lịch sử các lần thi và tên gọi (nếu có điền) trong Phòng thi.</li>', 1, 'quyền riêng tư, Oli lưu những gì')
    s = thay_re(s, r'[ \t]*<li><b>Sổ tay cũ của lớp 3, 4, 5 và Phòng thi\.</b>.*?</li>\r?\n', '', 1, 'quyền riêng tư, dòng claude.ai')
    s = thay(s, 'Hồ sơ gửi đi chứa tên gọi, lớp và toàn bộ tiến độ của bé.',
             'Hồ sơ gửi đi chứa tên gọi, lớp và tiến độ của bé ở những sổ tay, trò chơi có trên trang Hồ sơ. Riêng tiến độ ở %s thì chưa nằm '
             'trong tệp này; sang máy khác các phần đó bắt đầu lại.' % CHUA_SAO_LUU, 1, 'quyền riêng tư, sao lưu')
    s = thay(s, '<li><b>Xem:</b> mọi thứ Oli lưu về bé đều hiện ở trang <a href="ho-so.html">Hồ sơ học tập</a>.</li>',
             '<li><b>Xem:</b> hồ sơ và tiến độ của bé hiện ở trang <a href="ho-so.html">Hồ sơ học tập</a>; riêng các sổ tay, trò chơi '
             'kể ở mục trên thì xem ngay trong từng phần đó.</li>', 1, 'quyền riêng tư, Xem')
    s = thay_re(s, r'bản cập nhật ngày \d\d/\d\d/\d{4}', 'bản cập nhật ngày ' + a.ngay, 1, 'quyền riêng tư, ngày')
    if 'claude.ai' in s:
        sys.exit('DỪNG: trang Quyền riêng tư còn nhắc claude.ai')
    moi[p] = s

    # 1e. trang Hồ sơ: lời ghi chú ở hộp «Chuyển sang máy khác»
    p = os.path.join(B, 'ho-so.html'); s = doc(p)
    s = thay(s, 'Hồ sơ gửi đi chứa tên gọi, lớp và toàn bộ tiến độ học của bé. Chỉ gửi cho thiết bị của gia đình.',
             'Hồ sơ gửi đi chứa tên gọi, lớp và tiến độ học của bé, trừ một số sổ tay, trò chơi lớp 3–5 và Phòng thi '
             '(xem trang Quyền riêng tư). Chỉ gửi cho thiết bị của gia đình.', 1, 'hồ sơ, ghi chú chuyển máy')
    moi[p] = s

    # bản nguồn _nguon/gop của hai trang trên phải giống bản trong Ban-gop thì mới chép đè
    dong_bo = []
    for ten in ('quyen-rieng-tu.html', 'ho-so.html'):
        ng = os.path.join(a.repo, '_nguon', 'gop', ten)
        if os.path.isfile(ng):
            if doc(ng) != doc(os.path.join(B, ten)):
                sys.exit('DỪNG: _nguon/gop/%s khác Ban-gop/%s, không biết bản nào đúng' % (ten, ten))
            dong_bo.append(ten)

    # ---- BƯỚC 2: ghi ----
    for nguon, ten in APPS:
        shutil.copytree(os.path.join(G, nguon), os.path.join(B, 'app', ten))
    os.makedirs(os.path.join(B, 'app', 'fonts'))
    for nguon, ten in chep:
        shutil.copyfile(nguon, os.path.join(B, 'app', 'fonts', ten))
    for p, s in moi.items():
        ghi(p, s)
    for ten in dong_bo:
        shutil.copyfile(os.path.join(B, ten), os.path.join(a.repo, '_nguon', 'gop', ten))

    # ---- BƯỚC 3: soát lại cả gói ----
    n = 0; lon = (0, ''); sot = []
    for dp, _, fs in os.walk(B):
        for f in fs:
            fp = os.path.join(dp, f); z = os.path.getsize(fp); n += 1
            if z > lon[0]:
                lon = (z, os.path.relpath(fp, B))
            if f.endswith(('.html', '.js', '.css', '.json', '.svg')):
                t = open(fp, encoding='utf-8', errors='replace').read()
                if 'claude.ai/artifact' in t or re.search(r'fonts\.(googleapis|gstatic)\.com', t):
                    sot.append(os.path.relpath(fp, B))
    print('Ban-gop: %d tệp; tệp lớn nhất %.1f MB (%s)' % (n, lon[0] / 1e6, lon[1]))
    print('Đã chép 15 app vào Ban-gop/app/, %d tệp phông và giấy phép vào Ban-gop/app/fonts/' % len(chep))
    print('Đã sửa: index.html, quyen-rieng-tu.html, ho-so.html' + (' (và bản trong _nguon/gop: %s)' % ', '.join(dong_bo) if dong_bo else ''))
    if sot or lon[0] > 25 * 1024 * 1024 or n > 20000:
        sys.exit('CÒN SÓT: ' + ', '.join(sot[:10]) + ' | hoặc vượt giới hạn Cloudflare Pages')
    print('XONG: không còn liên kết claude.ai/artifact hay Google Fonts trong Ban-gop.')


if __name__ == '__main__':
    main()
