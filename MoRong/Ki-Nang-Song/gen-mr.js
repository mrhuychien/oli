/* Bộ sinh câu hỏi cho các sổ tay mở rộng (Toán tư duy, Tư duy máy tính và AI) – Oli.
   MRGen.make(tên, tham số) → {q, opts:[đáp án đúng, sai…], ex, vis, tag}  hoặc  {type:'order', q, words, ex, tag}
   MRGen.ve(tên, [tham số…]) → hình SVG. Mọi hình đều tự vẽ bằng SVG, không dùng ảnh ngoài.
   Tệp này là phần lõi (tiện ích, hình vẽ, hai bộ sinh quy luật dùng chung); gen-mr-toan.js và gen-mr-may.js nạp thêm bộ sinh. */
window.MRGen=(function(){
"use strict";
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[ri(0,a.length-1)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TEN=['Chip','Gấu','Kiến','Lan','Nam','Mai','Hà','Minh','An','Bình','Chi','Hoa','Tùng','Na','Vy','Khôi'];
const DO=['viên bi','cái kẹo','quyển vở','nhãn vở','bông hoa','quả táo','con tem','cái bút chì','quả bóng','tấm thiệp','ngôi sao giấy','quyển truyện'];
const hai=()=>{const a=shuffle(TEN);return [a[0],a[1]]};
/* Bốn lựa chọn dạng số: đáp án đúng đứng đầu, số sai lấy từ các lỗi hay gặp (cands) rồi mới tới số lân cận */
function so(ans,cands){
  const out=[ans],ok=v=>Number.isFinite(v)&&Math.round(v)===v&&v>(ans===0?-1:0)&&out.indexOf(v)<0;
  (cands||[]).forEach(c=>{if(out.length<4&&ok(c))out.push(c)});
  const d=shuffle([1,-1,2,-2,10,-10]).concat([3,-3,5,-5,4,-4,6,-6]);let i=0;
  while(out.length<4&&i<d.length){const v=ans+d[i++];if(ok(v))out.push(v)}
  let k=7;while(out.length<4){if(ok(ans+k))out.push(ans+k);k++}
  return out.map(String)}
const svg=(w,h,body,label,max)=>'<svg viewBox="0 0 '+w+' '+h+'" style="width:100%;max-width:'+(max||Math.round(w*1.25))+'px;height:auto;display:block;margin:0 auto" role="img" aria-label="'+esc(label)+'" font-family="inherit">'+body+'</svg>';

/* ---------- sơ đồ đoạn thẳng ----------
   rows: [{n:'tên', p:[[độ dài, chữ, màu hoặc '?']…], t:'chữ ghi ở cuối thanh'}]
   o.duoi: ngoặc phía dưới thanh thứ nhất (tổng của một thanh); o.tong: ngoặc bên phải ôm mọi thanh */
const MAU=['#93c5fd','#fdba74','#86efac','#f9a8d4','#c4b5fd'];
function thanh(rows,o){o=o||{};
  const tot=r=>r.p.reduce((a,x)=>a+x[0],0),L=Math.max.apply(null,rows.map(tot)),W=190,x0=rows.some(r=>r.n)?64:8,h=30,gap=14;
  let y=6,s='',xmax=0;const wd=p=>Math.max(20,p[0]/L*W);
  rows.forEach((r,i)=>{let x=x0;
    if(r.n)s+='<text x="'+(x0-7)+'" y="'+(y+20)+'" text-anchor="end" font-size="14" font-weight="800" fill="#1f2937">'+esc(r.n)+'</text>';
    r.p.forEach((p,j)=>{const w=wd(p),q=p[2]==='?';
      s+='<rect x="'+x.toFixed(1)+'" y="'+y+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="5" fill="'+(q?'#fff7d6':(p[2]||MAU[(rows.length>1?i:j)%MAU.length]))+'" stroke="#334155" stroke-width="1.6"'+(q?' stroke-dasharray="5 3"':'')+'/>';
      if(p[1]!=null&&p[1]!=='')s+='<text x="'+(x+w/2).toFixed(1)+'" y="'+(y+20)+'" text-anchor="middle" font-size="'+(w<26?11.5:14)+'" font-weight="800" fill="#111827">'+esc(p[1])+'</text>';
      x+=w});
    r.x1=x;if(x>xmax)xmax=x;
    if(r.t!=null&&o.tong==null)s+='<text x="'+(x+7).toFixed(1)+'" y="'+(y+21)+'" font-size="16" font-weight="800" fill="#b91c1c">'+esc(r.t)+'</text>';
    y+=h+gap});
  y-=gap;let VW=xmax+(rows.some(r=>r.t!=null)&&o.tong==null?44:8),H=y+6;
  if(o.duoi!=null){const a=x0,b=rows[0].x1,m=(a+b)/2,yb=y+4;
    s+='<path d="M'+a+' '+yb+'q0 7 7 7H'+(m-7).toFixed(1)+'q7 0 7 7q0-7 7-7H'+(b-7).toFixed(1)+'q7 0 7-7" fill="none" stroke="#b91c1c" stroke-width="2"/><text x="'+m.toFixed(1)+'" y="'+(yb+31)+'" text-anchor="middle" font-size="16" font-weight="800" fill="#b91c1c">'+esc(o.duoi)+'</text>';H=yb+38}
  if(o.tong!=null){const xb=xmax+7,ya=6,ye=y,m=(ya+ye)/2;
    s+='<path d="M'+xb.toFixed(1)+' '+ya+'q7 0 7 7V'+(m-7)+'q0 7 7 7q-7 0-7 7V'+(ye-7)+'q0 7-7 7" fill="none" stroke="#b91c1c" stroke-width="2"/><text x="'+(xb+19).toFixed(1)+'" y="'+(m+6)+'" font-size="16" font-weight="800" fill="#b91c1c">'+esc(o.tong)+'</text>';VW=xb+22+String(o.tong).length*10}
  return svg(Math.ceil(VW),H,s,'Sơ đồ đoạn thẳng')}

/* ---------- lưới ô vuông cho Robot ----------  o:{w,h,r:[x,y],v:{'x,y':'🍎'}} */
function luoi(o){const c=46,W=o.w*c+2,H=o.h*c+2;let s='';
  for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x++){const rb=o.r&&o.r[0]===x&&o.r[1]===y,e=rb?'🤖':((o.v&&o.v[x+','+y])||'');
    s+='<rect x="'+(1+x*c)+'" y="'+(1+y*c)+'" width="'+c+'" height="'+c+'" fill="'+(rb?'#fde68a':((x+y)%2?'#eef2f7':'#fff'))+'" stroke="#94a3b8" stroke-width="1.5"/>';
    if(e)s+='<text x="'+(1+x*c+c/2)+'" y="'+(1+y*c+c/2+10)+'" text-anchor="middle" font-size="27">'+e+'</text>'}
  return svg(W,H,s,'Lưới ô vuông, Robot đứng ở ô màu vàng',Math.round(W*1.3))}

/* ---------- cân bập bênh thăng bằng ----------  l, r: mảng emoji đặt ở hai bên */
function can(l,r){let s='<rect x="8" y="96" width="284" height="9" rx="4" fill="#b45309"/><path d="M150 105l-20 30h40z" fill="#78350f"/><rect x="110" y="135" width="80" height="6" rx="3" fill="#78350f"/>';
  const dat=(a,cx)=>{const per=4,rows=Math.ceil(a.length/per),fs=a.length>8?19:23;let t='';
    for(let i=0;i<a.length;i++){const row=Math.floor(i/per),inRow=Math.min(per,a.length-row*per),col=i%per;
      t+='<text x="'+(cx+(col-(inRow-1)/2)*(fs+5))+'" y="'+(90-(rows-1-row)*(fs+4))+'" text-anchor="middle" font-size="'+fs+'">'+a[i]+'</text>'}return t};
  s+=dat(l,78)+dat(r,222);
  return svg(300,146,s,'Cân thăng bằng: hai bên nặng bằng nhau',360)}

/* ---------- dãy hình ----------  seq: mảng số 0–3 (loại hình) hoặc '?' */
const HINH=[{n:'Hình tròn',c:'#ef4444'},{n:'Hình vuông',c:'#3b82f6'},{n:'Hình tam giác',c:'#f59e0b'},{n:'Ngôi sao',c:'#8b5cf6'}];
function mot(k,cx,cy,r){const f=' fill="'+HINH[k].c+'" stroke="#1f2937" stroke-width="1.5" stroke-linejoin="round"';
  if(k===0)return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"'+f+'/>';
  if(k===1)return '<rect x="'+(cx-r+1)+'" y="'+(cy-r+1)+'" width="'+(2*r-2)+'" height="'+(2*r-2)+'" rx="2"'+f+'/>';
  if(k===2)return '<path d="M'+cx+' '+(cy-r)+'L'+(cx+r)+' '+(cy+r-1)+'H'+(cx-r)+'z"'+f+'/>';
  let p='';for(let i=0;i<10;i++){const a=(-90+36*i)*Math.PI/180,q=i%2?r*0.45:r*1.1;p+=(i?'L':'M')+(cx+q*Math.cos(a)).toFixed(1)+' '+(cy+q*Math.sin(a)).toFixed(1)}
  return '<path d="'+p+'z"'+f+'/>'}
function dayhinh(seq){const st=33;let s='';
  seq.forEach((k,i)=>{const cx=18+i*st;
    s+=k==='?'?'<rect x="'+(cx-14)+'" y="5" width="28" height="28" rx="6" fill="#fff7d6" stroke="#b91c1c" stroke-width="2" stroke-dasharray="5 3"/><text x="'+cx+'" y="26" text-anchor="middle" font-size="19" font-weight="800" fill="#b91c1c">?</text>':mot(k,cx,19,12)});
  return svg(seq.length*st+3,38,s,'Dãy hình xếp theo quy luật',Math.round((seq.length*st+3)*1.3))}

/* ---------- đếm hình ---------- */
function demhinh(kind,n){let s='';const st=' fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  if(kind==='tg'){s+='<path d="M150 10L30 122H270z" fill="#fef3c7" stroke="#1f2937" stroke-width="2.2" stroke-linejoin="round"/>';for(let i=1;i<n;i++)s+='<path d="M150 10L'+(30+240*i/n).toFixed(1)+' 122"'+st+'/>';return svg(300,132,s,'Hình tam giác lớn được chia bởi các đoạn thẳng kẻ từ đỉnh',340)}
  if(kind==='doan'){s+='<path d="M24 30H276"'+st+'/>';for(let i=0;i<n;i++){const x=24+252*i/(n-1);s+='<circle cx="'+x.toFixed(1)+'" cy="30" r="5" fill="#ef4444" stroke="#1f2937" stroke-width="1.5"/><text x="'+x.toFixed(1)+'" y="58" text-anchor="middle" font-size="16" font-weight="800" fill="#1f2937">'+'ABCDEFGH'[i]+'</text>'}return svg(300,66,s,'Các điểm nằm trên một đường thẳng',340)}
  if(kind==='cn'){s+='<rect x="20" y="14" width="260" height="64" fill="#dbeafe" stroke="#1f2937" stroke-width="2.2"/>';for(let i=1;i<n;i++)s+='<path d="M'+(20+260*i/n).toFixed(1)+' 14V78"'+st+'/>';return svg(300,92,s,'Hình chữ nhật lớn được chia thành các hình chữ nhật nhỏ',340)}
  const c=n===2?56:42,W=n*c+8;s+='<rect x="4" y="4" width="'+(n*c)+'" height="'+(n*c)+'" fill="#dcfce7" stroke="#1f2937" stroke-width="2.2"/>';
  for(let i=1;i<n;i++)s+='<path d="M'+(4+i*c)+' 4V'+(4+n*c)+'M4 '+(4+i*c)+'H'+(4+n*c)+'"'+st+'/>';
  return svg(W,W,s,'Hình vuông lớn được chia thành các ô vuông nhỏ',Math.round(W*1.2))}

/* ---------- dãy đèn nhị phân ----------  bits: mảng 0/1, đèn bên phải cùng có giá trị 1 */
function den(bits){const st=54,n=bits.length;let s='';
  bits.forEach((b,i)=>{const cx=30+i*st,v=Math.pow(2,n-1-i);
    s+='<circle cx="'+cx+'" cy="26" r="19" fill="'+(b?'#fde047':'#e5e7eb')+'" stroke="'+(b?'#ca8a04':'#9ca3af')+'" stroke-width="2.5"/><text x="'+cx+'" y="33" text-anchor="middle" font-size="20" font-weight="800" fill="'+(b?'#713f12':'#6b7280')+'">'+(b?1:0)+'</text><text x="'+cx+'" y="66" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2937">'+v+'</text>'});
  return svg(n*st+6,74,s,'Dãy đèn: đèn vàng là bật (1), đèn xám là tắt (0)',Math.round((n*st+6)*1.25))}

/* ---------- ô số 3 × 3 ----------  g: mảng 9 ô, số hoặc '' hoặc '?' */
function oso(g){const c=46;let s='';
  g.forEach((v,i)=>{const x=3+(i%3)*c,y=3+Math.floor(i/3)*c,q=v==='?';
    s+='<rect x="'+x+'" y="'+y+'" width="'+c+'" height="'+c+'" fill="'+(q?'#fff7d6':'#fff')+'" stroke="#334155" stroke-width="2"/>';
    if(v!=='')s+='<text x="'+(x+c/2)+'" y="'+(y+c/2+8)+'" text-anchor="middle" font-size="24" font-weight="800" fill="'+(q?'#b91c1c':'#111827')+'">'+v+'</text>'});
  return svg(3*c+6,3*c+6,s,'Bảng 3 hàng 3 cột',190)}

/* ---------- bộ sinh dùng chung: quy luật ---------- */
const MAUHINH=[[0,1],[0,0,1],[0,1,1],[0,1,2],[0,0,1,1],[0,1,2,1]];
const G={
  /* dãy hình lặp lại: hình tiếp theo là hình nào */
  ql_hinh(p){const m=pick(p.de?MAUHINH.slice(0,3):MAUHINH),tk=shuffle([0,1,2,3]),u=m.map(i=>tk[i]),L=u.length,n=2*L+ri(1,L),seq=[];
    for(let i=0;i<n;i++)seq.push(u[i%L]);const a=u[n%L],o=[HINH[a].n].concat(shuffle([0,1,2,3].filter(k=>k!==a)).slice(0,2).map(k=>HINH[k].n));
    return {q:'Các hình xếp theo quy luật. Hình tiếp theo là hình nào?',opts:o,vis:dayhinh(seq.concat(['?'])),ex:'Nhóm «'+u.map(k=>HINH[k].n.toLowerCase()).join(', ')+'» cứ lặp lại mãi.',tag:'Quy luật hình'}},
  /* dãy số cách đều: số tiếp theo hoặc số còn thiếu ở giữa */
  ql_deu(p){const d=p.d?pick(p.d):ri(2,p.dmax||5),giam=p.giam&&ri(0,1),n=5,a0=giam?ri(d*n+1,d*n+(p.max||30)):ri(1,p.max||20),s=[];
    for(let i=0;i<=n;i++)s.push(a0+(giam?-1:1)*i*d);
    const giua=p.giua&&ri(0,1),k=giua?ri(1,3):n,ans=s[k],show=s.slice(0,giua?5:n).map((v,i)=>i===k?'…':v).join(', ')+(giua?'':', …');
    return {q:(giua?'Số còn thiếu trong dãy: ':'Số tiếp theo của dãy: ')+show+' là số nào?',opts:so(ans,[ans+(giam?d:-d),ans+1,ans-1,ans+(giam?-d:d)]),ex:'Mỗi số '+(giam?'kém':'hơn')+' số đứng trước '+d+' đơn vị.',tag:'Quy luật số'}}
};
const VE={thanh:thanh,luoi:luoi,can:can,dayhinh:dayhinh,demhinh:demhinh,den:den,oso:oso};
function make(name,p){const f=G[name];if(!f)throw new Error('MRGen: không có bộ sinh «'+name+'»');return f(p||{})}
function ve(name,a){const f=VE[name];if(!f)throw new Error('MRGen: không có hình «'+name+'»');return f.apply(null,a||[])}
return {make:make,ve:ve,G:G,VE:VE,them:o=>Object.assign(G,o),ri:ri,pick:pick,shuffle:shuffle,esc:esc,so:so,svg:svg,TEN:TEN,DO:DO,hai:hai,HINH:HINH,thanh:thanh,luoi:luoi,can:can,dayhinh:dayhinh,demhinh:demhinh,den:den,oso:oso};
})();
