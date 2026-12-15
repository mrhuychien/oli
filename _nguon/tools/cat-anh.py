#!/usr/bin/env python3
"""Cắt nhân vật / cảnh vật ra khỏi tấm ảnh NỀN TRƠN (ảnh do người dùng tạo bằng công cụ tạo ảnh) thành từng hình rời có nền trong suốt.

  python3 -I tools/cat-anh.py <ảnh> <thư mục ra> --ten toan,tv,ta,tnxh [--luoi 2x2] [--hop "x,y,w,h;x,y,w,h"] [--cao 512]
        [--khong-bong] [--nguong 22] [--chi a,b] [--xem]

Mỗi ô lưới (hoặc mỗi hộp trong --hop, tính bằng phần trăm bề ngang/bề cao ảnh) là một vật thể, đặt tên lần lượt theo --ten
(trái sang phải, trên xuống dưới; tên «-» là bỏ qua ô ấy). Với từng vật thể:
  1. đoán màu nền từ viền ô; 2. mô hình ISNet (rembg) cho biết đâu là vật thể; 3. vùng «giống nền» (hoặc giống nền bị bóng đổ làm tối,
  mà mô hình cũng bảo là nền) NỐI LIỀN với viền ô thì bỏ; túi nền bị tay chân khoanh kín cũng bỏ; 4. bên trong vật thể luôn đặc,
  viền được làm mềm theo độ lệch màu và khử ám màu nền; 5. cắt sát, thu nhỏ (giữ kênh alpha nhân trước), lưu <tên>.webp.
Thêm --xem để ghi <thư mục ra>/_xem.png (các hình đặt trên nền ca rô) cho dễ soát bằng mắt.
"""
import argparse, os, sys
import numpy as np
import cv2
from PIL import Image

def doc_anh(p):
    im = Image.open(p)
    im.load()
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        nen = Image.new('RGBA', im.size, (255, 255, 255, 255))
        nen.alpha_composite(im)
        im = nen
    return np.array(im.convert('RGB'))

def mau_nen(o):
    """màu nền = trung vị của dải viền 2% quanh ô"""
    h, w = o.shape[:2]
    b = max(3, int(min(h, w) * .02))
    v = np.concatenate([o[:b].reshape(-1, 3), o[-b:].reshape(-1, 3), o[:, :b].reshape(-1, 3), o[:, -b:].reshape(-1, 3)])
    return np.median(v, axis=0)

_phien = None
def alpha_ml(o):
    """độ «là vật thể» 0…255 theo mô hình ISNet; ảnh nhỏ thì phóng lên 1024 cho mô hình nhìn rõ"""
    global _phien
    from rembg import remove, new_session
    if _phien is None:
        _phien = new_session('isnet-general-use')
    h, w = o.shape[:2]
    k = 1024 / max(h, w)
    to = cv2.resize(o, (round(w * k), round(h * k)), interpolation=cv2.INTER_LANCZOS4 if k > 1 else cv2.INTER_AREA) if abs(k - 1) > .05 else o
    m = np.array(remove(Image.fromarray(to), session=_phien, only_mask=True))
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_LINEAR)

def tach(o, nguong=22., bo_bong=True, ml=True):
    """o: ô ảnh RGB uint8 → (ảnh RGB đã khử ám nền, alpha uint8)"""
    h, w = o.shape[:2]
    nen = mau_nen(o)
    f = o.astype(np.float32)
    d = np.sqrt(((f - nen) ** 2).sum(2))                              # độ lệch màu so với nền
    a_ml = alpha_ml(o) if ml else np.full((h, w), 255, np.uint8)
    giong = d < nguong
    if bo_bong:                                                       # bóng đổ = nền bị làm tối đều cả ba kênh
        ti = f / np.maximum(nen, 1.)
        tb = ti.mean(2)
        bong = (ti.std(2) < .05) & (tb > .4) & (tb < 1.03)
        giong |= bong & (a_ml < 90)
    if ml:                                                            # mô hình chắc chắn là vật thể thì không coi là nền dù màu gần giống
        giong &= ~((a_ml > 200) & (d > nguong * .55))
    n, nhan = cv2.connectedComponents(giong.astype(np.uint8), connectivity=4)
    vien = np.unique(np.concatenate([nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    nen_m = np.isin(nhan, vien[vien > 0])
    # túi nền bị khoanh kín (giữa tay và thân, giữa hai thân nốt nhạc…): màu rất sát nền, mô hình cũng bảo là nền
    chat = (d < nguong * .6).astype(np.uint8)
    n2, nhan2, st, _ = cv2.connectedComponentsWithStats(chat, connectivity=4)
    for i in range(1, n2):
        if st[i, cv2.CC_STAT_AREA] < max(40, h * w * .0004):
            continue
        m = nhan2 == i
        if nen_m[m].any():
            continue
        if not ml or a_ml[m].mean() < 110:
            nen_m |= m
    vat = ~nen_m
    # bỏ hạt bụi li ti không dính vào đâu
    n3, nhan3, st3, _ = cv2.connectedComponentsWithStats(vat.astype(np.uint8), connectivity=8)
    for i in range(1, n3):
        if st3[i, cv2.CC_STAT_AREA] < max(12, h * w * .00006):
            vat[nhan3 == i] = False
    a = vat.astype(np.float32)
    # viền mềm: trong dải 2 điểm ảnh sát nền, alpha theo độ lệch màu
    k = np.ones((3, 3), np.uint8)
    dai = vat & (cv2.dilate((~vat).astype(np.uint8), k, iterations=2) > 0)
    mem = np.clip((d - nguong * .45) / (nguong * 1.6), 0, 1)
    a[dai] = np.maximum(mem[dai], .12)
    a = np.where(vat, cv2.GaussianBlur(a, (0, 0), .6), 0)
    a = np.where(vat & ~dai, 1., a)
    # khử ám màu nền ở viền: C = (P − (1−a)·nền) / a
    aa = np.clip(a, .05, 1)[..., None]
    sach = np.where((a[..., None] < .999) & (a[..., None] > 0), (f - (1 - aa) * nen) / aa, f)
    return np.clip(sach, 0, 255).astype(np.uint8), np.round(a * 255).astype(np.uint8)

def cat_sat(rgb, a, dem=2):
    ys, xs = np.where(a > 10)
    if not len(xs):
        return None
    x0, x1, y0, y1 = max(0, xs.min() - dem), min(a.shape[1], xs.max() + 1 + dem), max(0, ys.min() - dem), min(a.shape[0], ys.max() + 1 + dem)
    return rgb[y0:y1, x0:x1], a[y0:y1, x0:x1], (x0, y0, x1, y1)

def thu(rgb, a, cao):
    h, w = a.shape
    k = min(1., cao / max(h, w))
    if k >= .999:
        return rgb, a
    pm = rgb.astype(np.float32) * (a[..., None] / 255.)
    kt = (max(1, round(w * k)), max(1, round(h * k)))
    pm = cv2.resize(pm, kt, interpolation=cv2.INTER_AREA)
    a2 = cv2.resize(a.astype(np.float32), kt, interpolation=cv2.INTER_AREA)
    rgb2 = np.where(a2[..., None] > .5, pm / np.maximum(a2[..., None] / 255., 1e-3), 0)
    return np.clip(rgb2, 0, 255).astype(np.uint8), np.clip(np.round(a2), 0, 255).astype(np.uint8)

def ca_ro(w, h, o=16):
    y, x = np.mgrid[0:h, 0:w]
    return np.where((((x // o) + (y // o)) % 2 == 0)[..., None], np.array([120, 200, 110], np.uint8), np.array([90, 170, 230], np.uint8)).astype(np.uint8)

def main():
    p = argparse.ArgumentParser()
    p.add_argument('anh'); p.add_argument('ra')
    p.add_argument('--ten', required=True); p.add_argument('--luoi', default='2x2'); p.add_argument('--hop', default='')
    p.add_argument('--cao', type=int, default=512); p.add_argument('--nguong', type=float, default=22.)
    p.add_argument('--khong-bong', action='store_true'); p.add_argument('--khong-ml', action='store_true')
    p.add_argument('--chi', default=''); p.add_argument('--xem', action='store_true'); p.add_argument('--chat-luong', type=int, default=90)
    q = p.parse_args()
    o = doc_anh(q.anh); H, W = o.shape[:2]
    ten = [t.strip() for t in q.ten.split(',')]
    if q.hop:
        hop = [[float(v) for v in b.split(',')] for b in q.hop.split(';')]
        hop = [(round(x / 100 * W), round(y / 100 * H), round((x + w) / 100 * W), round((y + h) / 100 * H)) for x, y, w, h in hop]
    else:
        r, c = [int(v) for v in q.luoi.lower().split('x')]
        hop = [(round(j * W / c), round(i * H / r), round((j + 1) * W / c), round((i + 1) * H / r)) for i in range(r) for j in range(c)]
    chi = set(t for t in q.chi.split(',') if t)
    os.makedirs(q.ra, exist_ok=True)
    xem = []
    print(f'{os.path.basename(q.anh)}: {W}×{H}, nền ≈ {tuple(int(v) for v in mau_nen(o))}')
    for t, (x0, y0, x1, y1) in zip(ten, hop):
        if t == '-' or (chi and t not in chi):
            continue
        rgb, a = tach(o[y0:y1, x0:x1], q.nguong, not q.khong_bong, not q.khong_ml)
        kq = cat_sat(rgb, a)
        if kq is None:
            print(f'  {t}: KHÔNG thấy vật thể nào'); continue
        rgb, a, b = kq
        goc = a.shape
        rgb, a = thu(rgb, a, q.cao)
        f = os.path.join(q.ra, t + '.webp')
        Image.fromarray(np.dstack([rgb, a]), 'RGBA').save(f, 'WEBP', quality=q.chat_luong, method=6, alpha_quality=95)
        print(f'  {t}: ô ({x0},{y0})–({x1},{y1}), vật thể {goc[1]}×{goc[0]} → {a.shape[1]}×{a.shape[0]}, {os.path.getsize(f) // 1024} KB, kín {(a > 250).mean() * 100:.0f}% · viền mềm {((a > 0) & (a <= 250)).mean() * 100:.1f}%')
        xem.append((t, rgb, a))
    if q.xem and xem:
        o2 = 320; cot = min(4, len(xem)); hang = (len(xem) + cot - 1) // cot
        tam = ca_ro(cot * o2, hang * o2)
        for i, (t, rgb, a) in enumerate(xem):
            k = min((o2 - 16) / a.shape[1], (o2 - 16) / a.shape[0])
            kt = (max(1, round(a.shape[1] * k)), max(1, round(a.shape[0] * k)))
            r2 = cv2.resize(rgb, kt, interpolation=cv2.INTER_AREA).astype(np.float32); a2 = cv2.resize(a, kt, interpolation=cv2.INTER_AREA).astype(np.float32)[..., None] / 255
            x = (i % cot) * o2 + (o2 - kt[0]) // 2; y = (i // cot) * o2 + (o2 - kt[1]) // 2
            v = tam[y:y + kt[1], x:x + kt[0]].astype(np.float32)
            tam[y:y + kt[1], x:x + kt[0]] = np.clip(r2 * a2 + v * (1 - a2), 0, 255).astype(np.uint8)
        Image.fromarray(tam).save(os.path.join(q.ra, '_xem.png'))
        print('  xem:', os.path.join(q.ra, '_xem.png'))

if __name__ == '__main__':
    main()
