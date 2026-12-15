# Bản đồ chính của hub – dựng lại MỘT tấm tranh liền khối có đủ bảy điểm đến, thay cho kiểu dán ba «đảo bay» nhỏ đè lên tranh.
#
# Việc làm (tất cả từ chính ảnh của người dùng, không vẽ thêm vật gì lạ nét):
#   1. Xoá ba vật trang trí đang chiếm chỗ mặt nước (tàu buồm lớn, thuyền buồm nhỏ, cá voi): vá bằng nước lấy ngay bên cạnh.
#   2. Ba «đảo bay» (ảnh đảo tuần của sổ tay Toán: đá treo lơ lửng, thác đổ xuống mây) → ĐẢO BIỂN: cắt bỏ phần đá treo và mây
#      theo một đường mép nước hình cung, đổi đá nâu sang đá xám như vách các đảo lớn, thêm quầng nước nông + bọt sóng,
#      rồi vẽ thẳng vào tranh (cùng độ nét, cùng lớp sóng nước WebGL với phần còn lại).
#   3. Mỗi đảo nhỏ có một biển gỗ lấy từ chính biển gỗ vẽ sẵn của đảo Lớp 5 (thu nhỏ) + nút mũi tên xanh; chữ vẫn là HTML đặt đè.
#   4. Mặt nạ nước fx-nuoc-map.png (R = nước, G = thác) sửa theo: chỗ vật bị xoá thành nước, chỗ đảo mới không gợn sóng.
#
#   5. map-trai.webp, map-phai.webp: hai dải nối dài hai mép tranh cho màn hình rộng hơn tranh – cảnh ở mép được soi gương ra ngoài,
#      càng xa mép càng nhoè và trong dần (làm sẵn trong ảnh, trang không phải chạy bộ lọc nào), nên không còn thấy cạnh tấm ảnh.
#
#   python3 -I tools/ban-do.py [--xem]   → work/hub/bd/{map.webp, fx-nuoc-map.png, map-trai.webp, map-phai.webp, bd.json}
#   --xem: ghi /tmp/s/bd-*.png để nhìn bằng mắt
#
# Ảnh nguồn (src/…) là của người dùng: chỉ đọc. tools/hub-dao.js chép kết quả đè lên bản sao trong thư mục dựng.
import sys, os, json, math, random
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter

ROOT = '/home/claude/bk'
SRC = ROOT + '/src/Tu-Sach-Bo-Khoai'
HUB = SRC + '/00-Tu-So-Tay'
RA = ROOT + '/work/hub/bd'
XEM = '--xem' in sys.argv

# ---------------------------------------------------------------- 1. vật cần xoá khỏi mặt nước
# da: đa giác bao vật (toạ độ ảnh 1672×941, chỉ nằm trên nước); nguon: ô nước sạch gần đó (x0,y0,x1,y1) để lấy vân sóng
XOA = {
    'tau': dict(da=[(770, 500), (782, 476), (800, 448), (832, 448), (866, 448), (900, 448), (922, 470), (946, 497), (949, 520),
                    (945, 548), (928, 566), (900, 575), (840, 577), (790, 573), (770, 557), (763, 530)],
                nguon=(660, 476, 772, 544)),
    'buom': dict(da=[(486, 718), (500, 718), (524, 766), (536, 786), (536, 806), (520, 815), (470, 815), (452, 809), (449, 790),
                     (452, 776), (466, 750)],
                 nguon=(580, 690, 725, 737)),
    'cavoi': dict(da=[(1292, 541), (1330, 541), (1336, 566), (1348, 584), (1384, 586), (1392, 600), (1392, 628), (1370, 640),
                      (1300, 644), (1272, 640), (1240, 634), (1234, 616), (1240, 598), (1258, 574), (1288, 566)],
                  nguon=(1398, 545, 1470, 598)),
}
# đỉnh cột buồm chính (có cờ tím) che một mẩu chân vách đảo Lớp 4: chép mẩu chân vách liền bên trái sang
VACH = dict(dich=(832, 422, 866, 449), nguon=(798, 422, 832, 449))

# ---------------------------------------------------------------- 2. ba đảo nhỏ
# src: ảnh đảo bay; elip mép cỏ phía trước (cx, cy, rx, ry) đo trên ảnh nguồn; h: chiều cao vách đá giữ lại;
# chan: tâm chân đảo trên tranh; rong: bề ngang đảo trên tranh; bien: (dài, cao) của biển gỗ trên tranh; chu: chữ trên biển; co: cỡ chữ (em)
DAO = {
    'lop-1':   dict(src='/Lop4/So-Tay-Toan-4/img/isl/w05.webp', cx=187, cy=196, rx=186, ry=29, h=33,
                    chan=(529, 763), rong=172, ten='Đảo Lớp 1', chu='Lớp 1', bien=(98, 35), co=1.62),
    'lop-2':   dict(src='/Lop5/So-Tay-Toan-5/img/isl/w01.webp', cx=183, cy=196, rx=181, ry=30, h=32,
                    chan=(838, 533), rong=184, ten='Đảo Lớp 2', chu='Lớp 2', bien=(98, 35), co=1.62),
    'mo-rong': dict(src='/Lop5/So-Tay-Toan-5/img/isl/w11.webp', cx=219, cy=190, rx=217, ry=28, h=33,
                    chan=(1335, 588), rong=212, ten='Đảo Mở rộng', chu='Mở rộng', bien=(140, 35), co=1.62),
}
LE = 26                              # lề thêm quanh ảnh đảo cho quầng nước, bọt sóng (px ảnh nguồn)
SS = 3                               # vẽ bọt ở cỡ gấp 3 rồi thu lại cho mịn
DA = np.array([150., 160., 186.])    # sắc đá xám xanh của vách đảo lớn trong tranh (RGB)
NONG = (150, 236, 255)               # nước nông quanh chân đảo (RGB)
BIEN_DY = 13                         # tâm biển gỗ thấp hơn tâm chân đảo bấy nhiêu px (biển đứng ở mép nước phía trước)
random.seed(7)


def mep_nuoc(q, x):
    """y của mép nước tại cột x (toạ độ ảnh nguồn); gợn nhẹ cho tự nhiên."""
    t = (x - q['cx']) / q['rx']
    if abs(t) >= 1:
        return q['cy'] + q['h']
    gon = 1.3 * math.sin(x * .11 + 1.3) + .9 * math.sin(x * .23 + .4)
    return q['cy'] + q['h'] + q['ry'] * math.sqrt(1 - t * t) + gon


def dao_bien(q):
    """Ảnh đảo bay → các lớp của đảo biển (cỡ ảnh nguồn + lề): than RGBA, quang/bong/bot/vien (L), chân đảo (px)."""
    im = Image.open(SRC + q['src']).convert('RGBA')
    W, H = im.size
    a = np.asarray(im).astype(np.float32)
    rgb, al = a[..., :3].copy(), a[..., 3].copy()
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    wl = np.array([mep_nuoc(q, x) for x in range(W)], dtype=np.float32)[None, :]

    # đá nâu ở vách → đá xám xanh, giữ sáng tối của nét vẽ; cỏ, dây leo, thác, công trình không đụng tới
    mx, mn = rgb.max(-1), rgb.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1)
    nau = (r > g + 10) & (g > b + 6) & (sat > .22) & (al > 40)
    t0 = (xx - q['cx']) / q['rx']
    mep_co = q['cy'] + q['ry'] * np.sqrt(np.clip(1 - t0 * t0, 0, 1))
    duoi = np.clip((yy - (mep_co - 16)) / 14, 0, 1)
    L = .299 * r + .587 * g + .114 * b
    da = DA[None, None, :] * (L[..., None] / 150.) ** 1.08
    k = (nau.astype(np.float32) * duoi * .86)
    k = np.asarray(Image.fromarray((k * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6))).astype(np.float32)[..., None] / 255
    rgb = rgb * (1 - k) + np.clip(da, 0, 255) * k

    # cắt theo mép nước (mép mềm), bỏ đá con và mây trôi bên dưới
    giu = np.clip((wl - yy) / 1.5 + .5, 0, 1)
    dao = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), al * giu]).astype(np.uint8), 'RGBA')

    W2, H2 = W + 2 * LE, int(max(mep_nuoc(q, x) for x in range(W))) + LE
    ox, oy = LE, 0
    than = Image.new('RGBA', (W2, H2), (0, 0, 0, 0))
    than.alpha_composite(dao, (ox, oy))
    cx, cyw = ox + q['cx'], oy + q['cy'] + q['h']

    quang = Image.new('L', (W2, H2), 0)                    # quầng nước nông
    ImageDraw.Draw(quang).ellipse([cx - q['rx'] - 13, cyw - q['ry'] - 9, cx + q['rx'] + 13, cyw + q['ry'] + 15], fill=150)
    quang = quang.filter(ImageFilter.GaussianBlur(7))
    bong = Image.new('L', (W2, H2), 0)                     # bóng sẫm sát chân vách
    ImageDraw.Draw(bong).ellipse([cx - q['rx'] - 3, cyw - q['ry'] - 2, cx + q['rx'] + 3, cyw + q['ry'] + 5], fill=120)
    bong = bong.filter(ImageFilter.GaussianBlur(3))

    bot = Image.new('L', (W2 * SS, H2 * SS), 0)            # bọt sóng trắng dọc mép nước phía trước
    d = ImageDraw.Draw(bot)
    n = int(q['rx'] * 2 / 5.2)
    for i in range(n + 1):
        t = math.pi * (0.035 + 0.93 * i / n)
        x = q['cx'] + q['rx'] * math.cos(t)
        y = mep_nuoc(q, min(max(x, 0), W - 1)) + 1.5
        rr = random.uniform(2.6, 5.2) * (0.75 + 0.45 * math.sin(t))
        jx, jy = random.uniform(-1.6, 1.6), random.uniform(-1.2, 1.8)
        X, Y = (ox + x + jx) * SS, (oy + y + jy) * SS
        d.ellipse([X - rr * SS * 1.25, Y - rr * SS * .8, X + rr * SS * 1.25, Y + rr * SS * .8], fill=255)
        if random.random() < .38:
            X2, Y2 = X + random.uniform(-6, 6) * SS, Y + random.uniform(5, 9) * SS
            r2 = random.uniform(1.4, 2.6) * SS
            d.ellipse([X2 - r2 * 1.7, Y2 - r2 * .6, X2 + r2 * 1.7, Y2 + r2 * .6], fill=150)
    bot = bot.filter(ImageFilter.GaussianBlur(SS * .55)).resize((W2, H2), Image.LANCZOS)
    vien = bot.filter(ImageFilter.GaussianBlur(1.6)).point(lambda v: min(255, int(v * 1.5 * .75)))
    f = lambda im_: np.asarray(im_).astype(np.float32) / 255
    return dict(than=np.asarray(than).astype(np.float32), quang=f(quang), bong=f(bong), bot=f(bot), vien=f(vien),
                chan=(cx, cyw), W=W, W2=W2, H2=H2)


# ---------------------------------------------------------------- tiện ích ghép lớp (ảnh nền BGR float32)
def phu(nen, mau_bgr, alpha, x0, y0):
    """Phủ một màu (hoặc ảnh BGR cùng cỡ alpha) lên nền theo alpha (0…1), góc trên trái đặt tại (x0,y0)."""
    h, w = alpha.shape
    X0, Y0, X1, Y1 = max(x0, 0), max(y0, 0), min(x0 + w, nen.shape[1]), min(y0 + h, nen.shape[0])
    if X1 <= X0 or Y1 <= Y0:
        return
    a = alpha[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0, None]
    if isinstance(mau_bgr, np.ndarray) and mau_bgr.ndim == 3:
        m = mau_bgr[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0]
    else:
        m = np.array(mau_bgr, np.float32)[None, None, :]
    nen[Y0:Y1, X0:X1] = nen[Y0:Y1, X0:X1] * (1 - a) + m * a


def co(a, s):
    """Thu nhỏ mảng (2 hoặc 3 chiều) theo tỉ lệ s bằng lấy trung bình vùng."""
    h, w = a.shape[:2]
    return cv2.resize(a, (max(1, round(w * s)), max(1, round(h * s))), interpolation=cv2.INTER_AREA)


def va_nuoc(im, da, nguon):
    """Xoá vật trong đa giác `da`: lấp bằng vân nước của ô `nguon` (lát gương cho đủ cỡ) rồi hoà màu Poisson theo viền."""
    H, W = im.shape[:2]
    m = np.zeros((H, W), np.uint8)
    cv2.fillPoly(m, [np.array(da, np.int32)], 255)
    m = cv2.dilate(m, np.ones((3, 3), np.uint8))
    x, y, w, h = cv2.boundingRect(m)
    P = 4
    sx0, sy0, sx1, sy1 = nguon
    s = im[sy0:sy1, sx0:sx1]
    while s.shape[0] < h + 2 * P:
        s = np.concatenate([s, s[::-1]], 0)
    while s.shape[1] < w + 2 * P:
        s = np.concatenate([s, s[:, ::-1]], 1)
    manh = np.ascontiguousarray(s[:h + 2 * P, :w + 2 * P])
    mm = np.zeros((h + 2 * P, w + 2 * P), np.uint8)
    mm[P:P + h, P:P + w] = m[y:y + h, x:x + w]
    ra = cv2.seamlessClone(manh, im, mm, (x + w // 2, y + h // 2), cv2.NORMAL_CLONE)
    return ra, m


def cat_bien_go(goc):
    """Biển gỗ vẽ sẵn của đảo Lớp 5 → RGBA đối xứng (nửa trái nguyên vẹn lật sang phải; nửa phải của bản gốc bị nút bấm che)."""
    x0, y0, x1, y1 = 1270, 350, 1570, 432
    c = goc[y0:y1, x0:x1].astype(np.int32)
    b, g, r = c[..., 0], c[..., 1], c[..., 2]
    m = ((r > g * 1.32) & (r > b * 1.9) & (r > 70) & (g < 170)).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
    m = (lab == k).astype(np.uint8) * 255
    pad = cv2.copyMakeBorder(m, 1, 1, 1, 1, cv2.BORDER_CONSTANT, value=0)
    cv2.floodFill(pad, None, (0, 0), 255)
    m = cv2.bitwise_or(m, cv2.bitwise_not(pad[1:-1, 1:-1]))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    h, w = m.shape
    # gọt các mẩu bám phía trên mép biển (bậc thềm, lối đi cùng tông màu gỗ): mép trên là một đường cong thoải
    xs = np.arange(w, dtype=np.float32)
    mep = np.interp(xs, [20, 45, 140, 250], [20, 15.5, 10.5, 13])
    yy = np.mgrid[0:h, 0:w][0]
    m[yy < mep[None, :] - 0.5] = 0
    bx, by, bw, bh = cv2.boundingRect(m)
    giua = 142                                   # cột giữa biển (trong ô cắt)
    trai_rgb = goc[y0 + by:y0 + by + bh, x0 + bx:x0 + giua].astype(np.float32)
    trai_a = m[by:by + bh, bx:giua].astype(np.float32)
    rgb = np.concatenate([trai_rgb, trai_rgb[:, ::-1]], 1)
    a = np.concatenate([trai_a, trai_a[:, ::-1]], 1)
    a = cv2.GaussianBlur(a, (0, 0), .7) / 255
    return rgb, a


def bien_go(rgb, a, dai, cao):
    """Biển gỗ dài `dai`, cao `cao` (px trên tranh): thu nhỏ đều theo chiều cao, giữ nguyên hai đầu có đinh, chỉ co phần thân giữa."""
    s = cao / a.shape[0]
    D = 46                                                   # bề ngang mỗi đầu biển giữ nguyên (px ảnh gốc)
    giua = max(8, round(dai / s) - 2 * D)
    def ghep(m):
        g = cv2.resize(m[:, D:m.shape[1] - D], (giua, m.shape[0]), interpolation=cv2.INTER_AREA)
        return np.concatenate([m[:, :D], g, m[:, m.shape[1] - D:]], 1)
    return co(ghep(rgb), s), co(ghep(a), s)


def cat_nut(goc):
    """Nút tròn xanh có mũi tên (đảo Lớp 5) → RGBA."""
    cx, cy, R = 1528.3, 434.8, 27.3
    x0, y0, x1, y1 = int(cx - R - 2), int(cy - R - 2), int(cx + R + 3), int(cy + R + 3)
    yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    a = np.clip(R - np.hypot(xx - cx, yy - cy) + .5, 0, 1)
    return goc[y0:y1, x0:x1].astype(np.float32), a


LE_NGOAI, LE_TRONG, LE_S = .30, .05, .6      # dải nối: 30% bề ngang tranh ở ngoài mép + 5% nằm dưới mép tranh; làm ở cỡ 0,6


def le_tranh(kq, trai):
    """Dải nối dài một mép tranh (BGRA): phần ngoài mép là cảnh soi gương, nhoè tăng dần và trong dần theo khoảng cách tới mép."""
    H, W = kq.shape[:2]
    nho = cv2.resize(kq, (round(W * LE_S), round(H * LE_S)), interpolation=cv2.INTER_AREA).astype(np.float32)
    if not trai:
        nho = nho[:, ::-1]                                   # làm như mép trái rồi lật lại
    h, w = nho.shape[:2]
    no, ni = round(w * LE_NGOAI), round(w * LE_TRONG)
    ext = np.ascontiguousarray(np.concatenate([nho[:, :no][:, ::-1], nho[:, :ni]], 1))
    d = (no - np.arange(no + ni) - .5) / LE_S               # khoảng cách ra ngoài mép, tính bằng px tranh gốc (âm = trong tranh)
    sig = np.where(d < 0, np.interp(d, [-ni / LE_S, 0], [.5, 1.5]), 1.5 + d * .13 + d * d * .0009) * LE_S   # ra khỏi mép ~60 px là vật đã nhoè thành mảng màu
    muc = [0, 1, 2, 4, 8, 16, 32]
    lop = [ext] + [cv2.GaussianBlur(ext, (0, 0), m, borderType=cv2.BORDER_REFLECT) for m in muc[1:]]
    ra = np.zeros_like(ext)
    for x in range(no + ni):
        sg = float(np.clip(sig[x], 0, muc[-1]))
        i = max(j for j, m in enumerate(muc) if m <= sg)
        if i == len(muc) - 1:
            ra[:, x] = lop[i][:, x]
        else:
            t = (sg - muc[i]) / (muc[i + 1] - muc[i])
            ra[:, x] = lop[i][:, x] * (1 - t) + lop[i + 1][:, x] * t
    xa = d[0]
    ax = np.where(d <= 16, 1., .5 * (1 + np.cos(np.pi * np.clip((d - 16) / (xa - 16), 0, 1)))) ** 1.5
    y = np.arange(h, dtype=np.float32) + .5
    ay = np.clip(y / (h * .09), 0, 1) * np.clip((h - y) / (h * .05), 0, 1)
    ay = ay * ay * (3 - 2 * ay)
    a = (ax[None, :] * ay[:, None] * 255)
    out = np.dstack([np.clip(ra, 0, 255), a]).astype(np.uint8)
    return out if trai else np.ascontiguousarray(out[:, ::-1])


def main():
    goc = cv2.imread(HUB + '/map.webp', cv2.IMREAD_COLOR)
    msk = cv2.imread(HUB + '/fx-nuoc-map.png', cv2.IMREAD_COLOR)          # BGR: R = nước, G = thác
    H, W = goc.shape[:2]
    assert (W, H) == (1672, 941), (W, H)
    im = goc.copy()

    # 1. xoá vật: mẩu chân vách sau đỉnh cột buồm trước, rồi vá nước
    dx0, dy0, dx1, dy1 = VACH['dich']
    sx0, sy0, sx1, sy1 = VACH['nguon']
    mv = np.zeros((dy1 - dy0, dx1 - dx0), np.float32)
    mv[3:-3, 3:-3] = 1
    mv = cv2.GaussianBlur(mv, (0, 0), 1.6)[..., None]
    im[dy0:dy1, dx0:dx1] = (im[dy0:dy1, dx0:dx1] * (1 - mv) + im[sy0:sy1, sx0:sx1] * mv).astype(np.uint8)
    nuoc_moi = np.zeros((H, W), np.uint8)
    for ten, v in XOA.items():
        im, m = va_nuoc(im, v['da'], v['nguon'])
        nuoc_moi = cv2.bitwise_or(nuoc_moi, m)
    sach = im.copy()                                                     # tranh đã dọn chỗ, chưa có đảo nhỏ

    # 2–3. ba đảo biển + biển gỗ + nút
    bien_rgb, bien_a = cat_bien_go(goc)
    nut_rgb, nut_a = cat_nut(goc)
    nen = im.astype(np.float32)
    kho = np.zeros((H, W), np.float32)                                   # chỗ không còn là nước (đảo, biển gỗ, nút)
    ra = {}
    for ma, q in DAO.items():
        L = dao_bien(q)
        s = q['rong'] / L['W']
        fx, fy = q['chan']
        x0, y0 = round(fx - L['chan'][0] * s), round(fy - L['chan'][1] * s)
        than = co(L['than'], s)
        phu(nen, NONG[::-1], co(L['quang'], s) * .62, x0, y0)
        phu(nen, (170, 96, 20), co(L['bong'], s) * .5, x0, y0)
        ta = than[..., 3] / 255
        phu(nen, than[..., 2::-1], ta, x0, y0)
        phu(nen, (255, 240, 196), co(L['vien'], s), x0, y0 + 1)
        phu(nen, (255, 255, 255), co(L['bot'], s), x0, y0)
        hh, ww = ta.shape
        X0, Y0, X1, Y1 = max(x0, 0), max(y0, 0), min(x0 + ww, W), min(y0 + hh, H)
        kho[Y0:Y1, X0:X1] = np.maximum(kho[Y0:Y1, X0:X1], ta[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0])

        # biển gỗ đứng trên hai cọc ở mép nước phía trước
        b_rgb, b_a = bien_go(bien_rgb, bien_a, *q['bien'])
        bh, bw = b_a.shape
        bx0, by0 = round(fx - bw / 2), round(fy + BIEN_DY - bh / 2)
        for t in (.2, .8):                                               # cọc + vòng bọt dưới chân cọc
            px = bx0 + bw * t
            coc = np.zeros((H, W), np.float32)
            cv2.rectangle(coc, (int(px - 2.5), by0 + bh - 4), (int(px + 2.5), by0 + bh + 6), 1., -1, cv2.LINE_AA)
            nen[:] = nen * (1 - coc[..., None]) + np.array((28, 62, 112), np.float32) * coc[..., None]
            kho[:] = np.maximum(kho, coc)
            vb = np.zeros((H, W), np.float32)
            cv2.ellipse(vb, (int(px), by0 + bh + 6), (6, 2), 0, 0, 360, 1., -1, cv2.LINE_AA)
            vb = cv2.GaussianBlur(vb, (0, 0), .8)[..., None] * .9
            nen[:] = nen * (1 - vb) + 255. * vb
        bongb = cv2.GaussianBlur(b_a, (0, 0), 2.2) * .35                 # bóng nhẹ dưới biển
        phu(nen, (60, 40, 20), bongb, bx0, by0 + 3)
        phu(nen, b_rgb, b_a, bx0, by0)
        kho[by0:by0 + bh, bx0:bx0 + bw] = np.maximum(kho[by0:by0 + bh, bx0:bx0 + bw], b_a)
        # nút mũi tên xanh ở đầu phải biển
        ns = bh * .92 / nut_a.shape[0]
        n_rgb, n_a = co(nut_rgb, ns), co(nut_a, ns)
        nh, nw = n_a.shape
        nx0, ny0 = round(bx0 + bw - nw * .42), round(by0 + bh * .5 - nh * .5 + 1)
        phu(nen, (40, 70, 30), cv2.GaussianBlur(n_a, (0, 0), 1.6) * .3, nx0, ny0 + 2)
        phu(nen, n_rgb, n_a, nx0, ny0)
        kho[ny0:ny0 + nh, nx0:nx0 + nw] = np.maximum(kho[ny0:ny0 + nh, nx0:nx0 + nw], n_a)

        # số liệu cho trang: tâm chữ trên biển (%), cỡ chữ (em), vùng bấm (đa giác quanh đảo + biển)
        top = y0 + int(np.argmax(ta.max(1) > .5))
        bot_ = by0 + bh + 8
        ccx, ccy = fx, (top + bot_) / 2
        rx_, ry_ = max(q['rong'] / 2 + 8, bw / 2 + nw * .6), (bot_ - top) / 2 + 6
        pts = [(round(ccx + rx_ * math.cos(t)), round(ccy + ry_ * math.sin(t))) for t in [i * math.pi / 7 for i in range(14)]]
        ra[ma] = dict(ten=q['ten'], chu=q['chu'], x=round((bx0 + (bw - nw * .34) / 2) / W * 100, 2), y=round((by0 + bh / 2 + .5) / H * 100, 2), co=q['co'],
                      da=' '.join('%d,%d' % p for p in pts), hop=[x0, top, x0 + than.shape[1], bot_])

    kq = np.clip(nen, 0, 255).astype(np.uint8)
    os.makedirs(RA, exist_ok=True)
    cv2.imwrite(RA + '/map.webp', kq, [cv2.IMWRITE_WEBP_QUALITY, 93])

    # 4. mặt nạ nước: thêm nước ở chỗ vật bị xoá, bỏ nước ở chỗ đảo mới
    hm, wm = msk.shape[:2]
    R = msk[..., 2].astype(np.float32)
    them = cv2.resize(cv2.GaussianBlur(nuoc_moi, (0, 0), 2.5), (wm, hm), interpolation=cv2.INTER_AREA).astype(np.float32)
    R = np.maximum(R, them)
    bo = cv2.resize(cv2.GaussianBlur(cv2.dilate((kho > .35).astype(np.uint8) * 255, np.ones((3, 3), np.uint8)), (0, 0), 1.2), (wm, hm), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    R = R * (1 - bo)
    m2 = msk.copy()
    m2[..., 2] = np.clip(R, 0, 255).astype(np.uint8)
    cv2.imwrite(RA + '/fx-nuoc-map.png', m2, [cv2.IMWRITE_PNG_COMPRESSION, 9])
    # 5. hai dải nối dài hai mép tranh
    for ten, trai in (('map-trai', True), ('map-phai', False)):
        cv2.imwrite(RA + '/' + ten + '.webp', le_tranh(kq, trai), [cv2.IMWRITE_WEBP_QUALITY, 84])
    json.dump(ra, open(RA + '/bd.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    for k, v in ra.items():
        print(k, v['x'], v['y'], v['hop'])
    print(', '.join('%s %d byte' % (f, os.path.getsize(RA + '/' + f)) for f in ('map.webp', 'fx-nuoc-map.png', 'map-trai.webp', 'map-phai.webp')))

    if XEM:
        os.makedirs('/tmp/s', exist_ok=True)
        cv2.imwrite('/tmp/s/bd-toan.png', kq)
        cv2.imwrite('/tmp/s/bd-sach.png', sach)
        for ten, (a, b, c, d) in (('a', (400, 600, 720, 880)), ('b', (680, 380, 1010, 620)), ('c', (1170, 470, 1500, 700))):
            cv2.imwrite('/tmp/s/bd-%s.png' % ten, cv2.resize(kq[b:d, a:c], None, fx=3, fy=3, interpolation=cv2.INTER_LANCZOS4))
            cv2.imwrite('/tmp/s/bd-sach-%s.png' % ten, cv2.resize(sach[b:d, a:c], None, fx=3, fy=3, interpolation=cv2.INTER_LANCZOS4))
        cv2.imwrite('/tmp/s/bd-mask.png', m2)


if __name__ == '__main__':
    main()
