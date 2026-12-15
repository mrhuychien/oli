# Xuất phát âm (từ điển CMU) của mọi từ trong work/data/phon.js ra work/ph-pron.json để tools/test-ph.js đối chiếu.
import json,re,sys,cmudict
src=open('/home/claude/bk/work/data/phon.js',encoding='utf8').read()
words=set()
for lst in re.findall(r"'((?:[^'|]*\|[^'|]*\|[^',]*(?:, )?)+)'",src):
    for item in lst.split(', '):
        w=item.split('|')[0].replace('[','').replace(']','')
        if w: words.add(w)
d=cmudict.dict(); out={}; missing=[]
strip=lambda ph:[re.sub(r'\d','',x) for x in ph]
for w in sorted(words,key=str.lower):
    pr=d.get(w.lower())
    if not pr: missing.append(w); continue
    # bỏ dạng đọc lướt của hư từ (không có nguyên âm mang trọng âm chính) nếu còn dạng đầy đủ
    full=[p for p in pr if any(x.endswith('1') for x in p)]
    out[w.lower()]=[strip(p) for p in (full or pr)]
json.dump(out,open('/home/claude/bk/work/ph-pron.json','w'),indent=0)
print(len(out),'từ có phát âm; thiếu:',missing)
