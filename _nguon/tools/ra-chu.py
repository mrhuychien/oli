# Rà chữ khó đọc – chấm điểm tương phản cho các màn mà tools/t-chu.js đã ghi vào /tmp/s/chu.
# Với mỗi dòng chữ: lấy vùng nền thật sau lưng chữ (ảnh chụp đã ẩn chữ), tính tỉ lệ tương phản WCAG giữa màu chữ và từng điểm nền,
# rồi xét ở mức «phần nền tệ nhất» (bách phân vị 15) – chữ nằm trên ảnh thì chỗ sáng chỗ tối, phải đọc được ở cả chỗ tệ.
#   python3 -I tools/ra-chu.py [--loc 1280x800] [--anh /tmp/s/chu-loi.png]
# Ngưỡng: chữ thường ≥ 4,5; chữ lớn (≥ 24 px, hoặc ≥ 18,66 px mà đậm) ≥ 3. Chữ có viền đặc thì xét tương phản chữ – viền.
import sys, os, json, glob
import numpy as np
from PIL import Image, ImageDraw

D = '/tmp/s/chu'
loc = sys.argv[sys.argv.index('--loc') + 1] if '--loc' in sys.argv else ''
anh = sys.argv[sys.argv.index('--anh') + 1] if '--anh' in sys.argv else '/tmp/s/chu-loi.png'


def lum(a):
    a = np.asarray(a, dtype=np.float64) / 255
    a = np.where(a <= .03928, a / 12.92, ((a + .055) / 1.055) ** 2.4)
    return a[..., 0] * .2126 + a[..., 1] * .7152 + a[..., 2] * .0722


def tp(l1, l2):
    hi, lo = np.maximum(l1, l2), np.minimum(l1, l2)
    return (hi + .05) / (lo + .05)


loi, tong = [], 0
for jf in sorted(glob.glob(D + '/*.json')):
    ten = os.path.basename(jf)[:-5]
    if loc and not ten.startswith(loc):
        continue
    im = np.asarray(Image.open(jf[:-5] + '.png').convert('RGB')).astype(np.float64)
    co = np.asarray(Image.open(jf[:-5] + '-co.png').convert('RGB')).astype(np.float64)
    H, W = im.shape[:2]
    for b in json.load(open(jf, encoding='utf8')):
        x0, y0, x1, y1 = max(0, int(b['x'])), max(0, int(b['y'])), min(W, int(b['x'] + b['w'] + .999)), min(H, int(b['y'] + b['h'] + .999))
        if x1 - x0 < 4 or y1 - y0 < 4:
            continue
        nen = im[y0:y1, x0:x1]
        # chữ có thật sự hiện ra ở đó không: so ảnh có chữ với ảnh ẩn chữ; gần như không khác thì chữ đang bị che/cắt (cuộn khuất, nằm dưới thanh dính)
        khac = (np.abs(co[y0:y1, x0:x1] - nen).max(-1) > 24).mean()
        if khac < .035:
            continue
        tong += 1
        c = np.array(b['c'][:3], dtype=np.float64)
        a = b['c'][3]
        ln = lum(nen)
        # chữ bán trong suốt: hoà với nền tại chỗ
        lc = lum(nen * (1 - a) + c * a) if a < .995 else lum(c[None, None, :])
        r = tp(lc, ln)
        p15, giua = float(np.percentile(r, 15)), float(np.median(r))
        lon = b['fs'] >= 24 or (b['fs'] >= 18.66 and b['fw'] >= 700)
        nguong = 3.0 if lon else 4.5
        vien = b.get('vien')
        if vien:                                   # chữ có viền đặc: đọc được nhờ viền
            rv = float(tp(lum(c[None, None, :]), lum(np.array(vien[:3], dtype=np.float64)[None, None, :]))[0, 0])
            if rv >= 3:
                continue
            p15 = max(p15, rv)
        if p15 < nguong:
            loi.append(dict(man=ten, t=b['t'], fs=b['fs'], fw=b['fw'], c=b['c'], p15=p15, giua=giua, lech=float(ln.std()), k=b['k'],
                            hop=(x0, y0, x1, y1), nguong=nguong, bong=bool(b.get('bong'))))

# gom theo «kiểu» (đường dẫn thẻ) để khỏi lặp: mỗi kiểu giữ chỗ tệ nhất + đếm số lần
nhom = {}
for e in loi:
    g = nhom.setdefault(e['k'], dict(n=0, te=e, man=set()))
    g['n'] += 1
    g['man'].add(e['man'].split('-', 1)[1])
    if e['p15'] < g['te']['p15']:
        g['te'] = e
ds = sorted(nhom.values(), key=lambda g: g['te']['p15'])
print('%d dòng chữ đã xét, %d dòng dưới ngưỡng, thuộc %d kiểu' % (tong, len(loi), len(ds)))
for i, g in enumerate(ds):
    e = g['te']
    print('%2d. %.2f (giữa %.2f, cần %.1f) cỡ %g/%d màu %s nền lệch %.2f%s ×%d | «%s» | %s | %s' % (
        i + 1, e['p15'], e['giua'], e['nguong'], e['fs'], e['fw'], '#%02X%02X%02X' % tuple(int(v) for v in e['c'][:3]) + ('@%.2f' % e['c'][3] if e['c'][3] < .995 else ''),
        e['lech'], ' bóng' if e['bong'] else '', g['n'], e['t'][:30], e['k'][-70:], ','.join(sorted(g['man']))[:60]))

# ảnh ghép: mỗi kiểu một ô cắt quanh chỗ tệ nhất (từ ảnh có chữ), đánh số
if ds:
    o = []
    for i, g in enumerate(ds[:48]):
        e = g['te']
        im = Image.open(D + '/' + e['man'] + '-co.png').convert('RGB')
        x0, y0, x1, y1 = e['hop']
        cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
        w, h = 300, 84
        bx0, by0 = max(0, min(im.size[0] - w, cx - w // 2)), max(0, min(im.size[1] - h, cy - h // 2))
        c = im.crop((bx0, by0, bx0 + w, by0 + h))
        d = ImageDraw.Draw(c)
        d.rectangle([x0 - bx0 - 2, y0 - by0 - 2, x1 - bx0 + 1, y1 - by0 + 1], outline=(255, 0, 200))
        d.rectangle([0, 0, 22, 13], fill=(0, 0, 0))
        d.text((3, 1), str(i + 1), fill=(255, 255, 0))
        o.append(c)
    cot = 4
    hang = (len(o) + cot - 1) // cot
    tam = Image.new('RGB', (cot * 304, hang * 88), (40, 40, 40))
    for i, c in enumerate(o):
        tam.paste(c, ((i % cot) * 304 + 2, (i // cot) * 88 + 2))
    tam.save(anh)
    print('ảnh ghép:', anh, tam.size)
