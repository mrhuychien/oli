/* Bộ sinh câu hỏi Toán lớp 1 – 2 (Oli).
   Mỗi hàm trả về {topic,q,opts,ex,lv,vis}; đáp án đúng luôn là opts[0], phần hiển thị sẽ tự trộn.
   Dùng chung cho Sổ tay Toán (sinh câu ngay trên máy) và Toán Vui (sinh kho câu khi đóng gói). */
(function(root){
'use strict';
function RNG(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mkR(rand){rand=rand||Math.random;return{
  f:rand,int:(a,b)=>Math.floor(rand()*(b-a+1))+a,pick:a=>a[Math.floor(rand()*a.length)],
  shuffle:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  chance:p=>rand()<p,sample:function(a,n){return this.shuffle(a).slice(0,n)}}}

const NAMES=['Lan','Nam','Mai','Bình','Hà','Minh','An','Hoa','Việt','Chi','Chip','Gấu','Kiến','Na','Tí','Bống','Sóc'];
const THINGS=[{e:'🍎',n:'quả táo'},{e:'🍊',n:'quả cam'},{e:'🍓',n:'quả dâu'},{e:'🍌',n:'quả chuối'},{e:'🌸',n:'bông hoa'},{e:'⭐',n:'ngôi sao'},
  {e:'🐟',n:'con cá'},{e:'🐥',n:'con gà con'},{e:'🦋',n:'con bướm'},{e:'🎈',n:'quả bóng bay'},{e:'🚗',n:'chiếc ô tô'},{e:'✏️',n:'cái bút chì'},
  {e:'📘',n:'quyển sách'},{e:'🍬',n:'cái kẹo'},{e:'🐞',n:'con bọ rùa'},{e:'🍄',n:'cây nấm'},{e:'🥕',n:'củ cà rốt'},{e:'🍪',n:'cái bánh'},{e:'🐸',n:'con ếch'},{e:'⚽',n:'quả bóng'}];
const ANIMALS=['🐶','🐱','🐰','🐻','🐼','🐸','🐵','🐷','🐮','🦊','🐯','🐔'];
const DAYS=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
const CS=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function docSo(n){
  if(n<10)return CS[n];
  if(n<20)return n===10?'mười':'mười '+(n===15?'lăm':CS[n-10]);
  if(n<100){const c=Math.floor(n/10),d=n%10;return CS[c]+' mươi'+(d===0?'':' '+(d===1?'mốt':d===4?'tư':d===5?'lăm':CS[d]))}
  if(n<1000){const t=Math.floor(n/100),r=n%100;if(r===0)return CS[t]+' trăm';if(r<10)return CS[t]+' trăm linh '+CS[r];return CS[t]+' trăm '+docSo(r)}
  if(n===1000)return 'một nghìn';
  return String(n)}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const M='−';
function uniq(a){const o=[];a.forEach(x=>{if(!o.includes(x))o.push(x)});return o}
/* chọn 3 đáp án sai là số, gần đáp án đúng */
function wrongNums(R,ans,cands,n,min,max){n=n||3;min=min==null?0:min;const out=[];
  for(const c of R.shuffle(uniq(cands))){if(c!==ans&&c>=min&&(max==null||c<=max)&&Number.isInteger(c)&&!out.includes(c))out.push(c);if(out.length===n)break}
  let d=1,guard=0;while(out.length<n&&guard++<200){const c=ans+d;if(c!==ans&&c>=min&&(max==null||c<=max)&&!out.includes(c))out.push(c);d=d>0?-d:-d+1}
  return out}
function numOpts(R,ans,extra,unit,min,max,step){step=step||1;min=min==null?0:min;
  const ok=c=>c!==ans&&c>=min&&(max==null||c<=max)&&Number.isInteger(c),smart=R.shuffle(uniq((extra||[]).filter(ok))).slice(0,2);
  const near=[ans+step,ans-step,ans+2*step,ans-2*step].concat(ans>=20*step?[ans+10*step,ans-10*step]:[ans+3*step,ans-3*step]);
  const w=smart.slice();for(const c of R.shuffle(uniq(near))){if(w.length>=3)break;if(ok(c)&&!w.includes(c))w.push(c)}
  let d=step,g=0;while(w.length<3&&g++<300){const c=ans+d;if(ok(c)&&!w.includes(c))w.push(c);d=d>0?-d:-d+step}
  return [ans].concat(w).map(x=>x+(unit?' '+unit:''))}
function Q(topic,q,opts,ex,lv,vis){const o={topic:topic,q:q,opts:opts,ex:ex,lv:lv||1};if(vis)o.vis=vis;return o}
function digits(n){return String(n).split('').map(Number)}
function swapDigits(n){const s=String(n);if(s.length<2)return n;return Number(s[s.length-1]+s.slice(1,-1)+s[0])}

/* ---------- chọn số hạng theo kiểu phép tính ---------- */
function noCarry(R,da,db,maxSum){ /* cộng không nhớ: da, db = số chữ số */
  for(let g=0;g<400;g++){const a=R.int(Math.pow(10,da-1),Math.pow(10,da)-1),b=R.int(db===1?1:Math.pow(10,db-1),Math.pow(10,db)-1);
    const A=digits(a).reverse(),B=digits(b).reverse();let ok=true;for(let i=0;i<Math.max(A.length,B.length);i++)if((A[i]||0)+(B[i]||0)>9)ok=false;
    if(ok&&a+b<=maxSum&&(b%10!==0||db>1))return [a,b]}return [da===3?231:23,db===1?5:db===3?145:14]}
function withCarry(R,da,db,maxSum,once){
  for(let g=0;g<600;g++){const a=R.int(Math.pow(10,da-1),Math.pow(10,da)-1),b=R.int(db===1?2:Math.pow(10,db-1),Math.pow(10,db)-1);
    const A=digits(a).reverse(),B=digits(b).reverse();let c=0,n=0;for(let i=0;i<Math.max(A.length,B.length);i++){const s=(A[i]||0)+(B[i]||0)+c;c=s>9?1:0;n+=c}
    if(n>=1&&(!once||n===1)&&a+b<=maxSum)return [a,b]}return [da===3?257:38,db===1?5:db===3?126:27]}
function noBorrow(R,da,db){
  for(let g=0;g<400;g++){const a=R.int(Math.pow(10,da-1),Math.pow(10,da)-1),b=R.int(db===1?1:Math.pow(10,db-1),Math.pow(10,db)-1);
    const A=digits(a).reverse(),B=digits(b).reverse();let ok=b<a;for(let i=0;i<B.length;i++)if((A[i]||0)<B[i])ok=false;
    if(ok)return [a,b]}return [da===3?568:58,db===1?5:db===3?234:23]}
function withBorrow(R,da,db,once){
  for(let g=0;g<600;g++){const a=R.int(Math.pow(10,da-1),Math.pow(10,da)-1),b=R.int(db===1?2:Math.pow(10,db-1),Math.pow(10,db)-1);
    if(b>=a)continue;const A=digits(a).reverse(),B=digits(b).reverse();let c=0,n=0;for(let i=0;i<A.length;i++){const d=A[i]-(B[i]||0)-c;c=d<0?1:0;n+=c}
    if(n>=1&&(!once||n===1))return [a,b]}return [da===3?452:63,db===1?7:db===3?127:28]}
function pickOps(R,kind){
  switch(kind){
    case 'c5':{const a=R.int(1,4),b=R.int(1,5-a);return [a,b,'+']}
    case 'c10':{const a=R.int(1,9),b=R.int(1,10-a);return [a,b,'+']}
    case 'c10z':{const a=R.int(0,10),b=R.chance(.5)?0:R.int(0,10-a);return R.chance(.5)?[a,b,'+']:[b,a,'+']}
    case 't5':{const a=R.int(2,5),b=R.int(1,a-1);return [a,b,M]}
    case 't10':{const a=R.int(2,10),b=R.int(1,a);return [a,b,M]}
    case 't10z':{const a=R.int(0,10);return R.chance(.5)?[a,0,M]:[a,a,M]}
    case 'c20q':{const a=R.int(2,9),b=R.int(11-a,9);return [a,b,'+']}
    case 't20q':{const a=R.int(11,18),b=R.int(a-9,9);return [a,b,M]}
    case 'tc':{const a=R.int(1,8)*10,b=R.int(1,9-a/10)*10;return [a,b,'+']}
    case 'ttc':{const a=R.int(2,9)*10,b=R.int(1,a/10-1)*10;return [a,b,M]}
    case 'c21':{const o=noCarry(R,2,1,99);return [o[0],o[1],'+']}
    case 'c22':{const o=noCarry(R,2,2,99);return [o[0],o[1],'+']}
    case 't21':{const o=noBorrow(R,2,1);return [o[0],o[1],M]}
    case 't22':{const o=noBorrow(R,2,2);return [o[0],o[1],M]}
    case 'c21n':{let o,g=0;do{o=withCarry(R,2,1,100)}while((o[0]%10)+(o[1]%10)<10&&g++<50);return [o[0],o[1],'+']}
    case 'c22n':{let o,g=0;do{o=withCarry(R,2,2,100)}while((o[0]%10)+(o[1]%10)<10&&g++<50);return [o[0],o[1],'+']}
    case 't21n':{const o=withBorrow(R,2,1);return [o[0],o[1],M]}
    case 't22n':{const o=withBorrow(R,2,2);return [o[0],o[1],M]}
    case 'tt':{const a=R.int(1,8)*100,b=R.int(1,9-a/100)*100;return [a,b,'+']}
    case 'ttt':{const a=R.int(2,10)*100,b=R.int(1,a/100-1)*100;return [a,b,M]}
    case 'c3':{const o=noCarry(R,3,R.pick([1,2,3]),999);return [o[0],o[1],'+']}
    case 'c3n':{const o=withCarry(R,3,R.pick([2,3]),999,true);return [o[0],o[1],'+']}
    case 't3':{const o=noBorrow(R,3,R.pick([1,2,3]));return [o[0],o[1],M]}
    case 't3n':{const o=withBorrow(R,3,R.pick([2,3]),true);return [o[0],o[1],M]}
  }
  return [1,1,'+'];
}
const calc=(a,b,op)=>op==='+'?a+b:a-b;
/* lời giải đặt tính theo cột (cộng, trừ đến 3 chữ số) */
function colEx(a,b,op){
  const A=digits(a).reverse(),B=digits(b).reverse(),L=Math.max(A.length,B.length),nm=['đơn vị','chục','trăm'],st=[];let c=0;
  if(L===1)return a+' '+op+' '+b+' = '+calc(a,b,op)+'.';
  for(let i=0;i<L;i++){const x=A[i]||0,y=B[i]||0,has=i<B.length;let t;
    if(op==='+'){const s2=x+y+c;
      if(!has&&!c){t='hạ '+x;c=0}
      else{t=(has?x+' cộng '+y+' bằng '+(x+y)+(c?', thêm 1 bằng '+s2:''):x+' thêm 1 bằng '+s2);if(s2>9&&i<L-1){t+=', viết '+(s2%10)+' nhớ 1';c=1}else{t+=', viết '+s2;c=0}}}
    else{const yy=y+c,pre=c&&has?y+' thêm 1 bằng '+yy+'; ':'';
      if(!has&&!c){t='hạ '+x}
      else if(x<yy){const d=x+10-yy;t=pre+x+' không trừ được '+yy+', lấy '+(x+10)+' trừ '+yy+' bằng '+d+', viết '+d+' nhớ 1';c=1}
      else{t=pre+x+' trừ '+yy+' bằng '+(x-yy)+', viết '+(x-yy);c=0}}
    st.push('Hàng '+nm[i]+': '+t)}
  return st.join('. ')+'. Vậy '+a+' '+op+' '+b+' = '+calc(a,b,op)+'.';
}

const G={};
/* ================= SỐ ĐẾN 10 ================= */
G.dem=function(R,p){p=p||{};const n=R.int(p.min==null?1:p.min,p.max||10),t=R.pick(THINGS);
  return Q('Đếm số lượng','Có bao nhiêu '+t.n+'?',numOpts(R,n,[],'',0,(p.max||10)+2),n===0?'Không có '+t.n+' nào nên ta viết số 0.':'Đếm lần lượt 1, 2, 3… đến hết: có '+n+' '+t.n+'.',n>6?2:1,{k:'objs',e:t.e,n:n})};
G.dayso=function(R,p){p=p||{};const st=p.step||1,len=5,desc=!!p.desc&&R.chance(.5),lo=p.min||0,hi=p.max||10;
  let s=R.int(lo,hi-st*(len-1));if(st>1&&p.align)s=Math.floor(s/st)*st;const seq=[];for(let i=0;i<len;i++)seq.push(s+i*st);if(desc)seq.reverse();
  const k=R.int(0,len-1),ans=seq[k],row=seq.map((x,i)=>i===k?'?':x);
  return Q('Dãy số','Số nào còn thiếu trong dãy số?',numOpts(R,ans,[ans+st,ans-st],'',0),'Dãy số '+(desc?'đếm lùi':'đếm thêm')+' '+st+': '+seq.join(', ')+'. Số còn thiếu là '+ans+'.',hi>20?2:1,{k:'row',nums:row})};
G.nhieuIt=function(R,p){p=p||{};const mx=p.max||8,ts=R.sample(THINGS,2),a=R.int(1,mx),b=R.chance(.22)?a:R.int(1,mx),more=R.chance(.5);
  const vis={k:'objs2',a:{e:ts[0].e,n:a},b:{e:ts[1].e,n:b},la:'Nhóm A',lb:'Nhóm B'},topic='Nhiều hơn, ít hơn, bằng nhau';
  if(a===b)return Q(topic,'Nhóm nào có '+(more?'nhiều hơn':'ít hơn')+'?',['Hai nhóm bằng nhau','Nhóm A','Nhóm B'],'Nhóm A có '+a+', nhóm B cũng có '+b+'. Hai nhóm bằng nhau.',1,vis);
  const win=(a>b)===more?'Nhóm A':'Nhóm B',lose=win==='Nhóm A'?'Nhóm B':'Nhóm A';
  return Q(topic,'Nhóm nào có '+(more?'nhiều hơn':'ít hơn')+'?',[win,lose,'Hai nhóm bằng nhau'],'Nhóm A có '+a+', nhóm B có '+b+'. Vì '+a+(a>b?' > ':' < ')+b+' nên '+win.replace('Nhóm','nhóm')+' '+(more?'nhiều hơn':'ít hơn')+'.',1,vis)};
function cmpEx(a,b){const s=a<b?'<':a>b?'>':'=';if(a===b)return 'Hai số giống nhau nên '+a+' = '+b+'.';
  if(a<10&&b<10)return a+(a<b?' bé hơn ':' lớn hơn ')+b+' nên '+a+' '+s+' '+b+'.';
  const A=String(a),B=String(b);if(A.length!==B.length)return 'Số có nhiều chữ số hơn thì lớn hơn: '+a+' '+s+' '+b+'.';
  const nm=['trăm','chục','đơn vị'].slice(3-A.length);for(let i=0;i<A.length;i++)if(A[i]!==B[i])return (i>0?'Các hàng trước giống nhau. ':'')+'So sánh hàng '+nm[i]+': '+A[i]+' '+s+' '+B[i]+' nên '+a+' '+s+' '+b+'.';return ''}
G.soSanh=function(R,p){p=p||{};const lo=p.min||0,hi=p.max||10;let a=R.int(lo,hi),b=R.chance(.18)?a:R.int(lo,hi);
  if(hi>20&&R.chance(.45)&&a!==b){b=Math.min(hi,Math.max(lo,a+(hi>100?R.pick([-100,-30,-10,-2,-1,1,3,10,20,100]):R.pick([-10,-2,-1,1,2,10]))))}
  if(p.step){a=Math.max(p.step,Math.round(a/p.step)*p.step);b=Math.max(p.step,Math.round(b/p.step)*p.step)}
  const s=a<b?'<':a>b?'>':'=',o=[s].concat(['<','>','='].filter(x=>x!==s));
  return Q(p.topic||'So sánh số','Chọn dấu thích hợp:  '+a+' … '+b,o,cmpEx(a,b),hi>100?3:hi>20?2:1,{k:'cmp',a:a,b:b})};
function distinctNums(R,n,lo,hi){const s=[];let g=0;while(s.length<n&&g++<500){const x=R.int(lo,hi);if(!s.includes(x))s.push(x)}return s}
G.lonNhat=function(R,p){p=p||{};const ns=distinctNums(R,4,p.min||0,p.max||10),big=R.chance(.5),sorted=ns.slice().sort((a,b)=>a-b),ans=big?sorted[3]:sorted[0];
  return Q('So sánh số','Số '+(big?'lớn nhất':'bé nhất')+' trong các số '+ns.join(', ')+' là:',[ans].concat(ns.filter(x=>x!==ans)).map(String),'Xếp từ bé đến lớn: '+sorted.join(', ')+'. Số '+(big?'lớn nhất':'bé nhất')+' là '+ans+'.',(p.max||10)>100?3:(p.max||10)>20?2:1)};
G.xepThuTu=function(R,p){p=p||{};const ns=distinctNums(R,4,p.min||0,p.max||10),asc=R.chance(.6),ok=ns.slice().sort((a,b)=>asc?a-b:b-a);
  const w1=ok.slice().reverse(),w2=[ok[0],ok[2],ok[1],ok[3]],w3=[ok[1],ok[0],ok[2],ok[3]],opts=uniq([ok,w1,w2,w3].map(x=>x.join(', ')));
  return Q('Sắp xếp số','Sắp xếp các số '+ns.join(', ')+' theo thứ tự từ '+(asc?'bé đến lớn':'lớn đến bé')+':',opts,'So sánh từng cặp số rồi xếp: '+ok.join(', ')+'.',(p.max||10)>100?3:2)};
G.mayVaMay=function(R,p){p=p||{};const w=R.int(2,p.max||10),a=R.int(w>2?1:0,w-1),b=w-a,topic='Mấy và mấy';
  if(R.chance(.5))return Q(topic,w+' gồm '+a+' và mấy?',numOpts(R,b,[],'',0,10),a+' và '+b+' được '+w+', nên '+w+' gồm '+a+' và '+b+'.',w>6?2:1,{k:'bond',w:w,a:a,b:'?'});
  return Q(topic,a+' và '+b+' được mấy?',numOpts(R,w,[],'',0,12),'Gộp '+a+' và '+b+' được '+w+'.',w>6?2:1,{k:'bond',w:'?',a:a,b:b})};
/* ================= HÌNH PHẲNG, HÌNH KHỐI, VỊ TRÍ ================= */
const SHN={sq:'hình vuông',ci:'hình tròn',tri:'hình tam giác',rect:'hình chữ nhật',quad:'hình tứ giác'};
const SHX={sq:'Hình vuông có 4 cạnh dài bằng nhau.',ci:'Hình tròn tròn đều, không có cạnh nào.',tri:'Hình tam giác có 3 cạnh.',rect:'Hình chữ nhật có 4 cạnh: 2 cạnh dài và 2 cạnh ngắn.',quad:'Hình tứ giác có 4 cạnh và 4 đỉnh.'};
G.hinhPhang=function(R,p){p=p||{};const items=R.shuffle(['sq','ci','tri','rect']),t=R.pick(items),pos=items.indexOf(t);
  if(R.chance(.5)&&t==='tri')items[pos]='tri2';if(R.chance(.5)&&t==='rect')items[pos]='rect2';
  const o=['Hình '+(pos+1)].concat([0,1,2,3].filter(i=>i!==pos).map(i=>'Hình '+(i+1)));
  return Q('Nhận biết hình phẳng','Hình nào là '+SHN[t]+'?',o,SHX[t]+' Đó là hình '+(pos+1)+'.',1,{k:'shapes',items:items,c0:R.int(0,6)})};
G.tuGiac=function(R){const neg=R.chance(.4);let items,pos;
  if(neg){items=R.shuffle(['sq','rect','quad','tri']);pos=items.indexOf('tri')}else{items=R.shuffle(['tri','ci',R.pick(['quad','quad2']),'penta']);pos=items.findIndex(x=>x==='quad'||x==='quad2')}
  const o=['Hình '+(pos+1)].concat([0,1,2,3].filter(i=>i!==pos).map(i=>'Hình '+(i+1)));
  return Q('Hình tứ giác',neg?'Hình nào KHÔNG phải là hình tứ giác?':'Hình nào là hình tứ giác?',o,neg?'Hình tứ giác có 4 cạnh. Hình '+(pos+1)+' là hình tam giác, chỉ có 3 cạnh.':'Hình tứ giác có 4 cạnh và 4 đỉnh. Đó là hình '+(pos+1)+'.',2,{k:'shapes',items:items,c0:R.int(0,6)})};
G.demHinh=function(R,p){p=p||{};const types=R.sample(['sq','ci','tri','rect'],3),t=types[0],c=R.int(1,5),items=[];
  for(let i=0;i<c;i++)items.push(t);const rest=R.int(3,8-c>3?8-c:4);for(let i=0;i<rest;i++)items.push(R.pick(types.slice(1)));
  return Q('Đếm hình','Có bao nhiêu '+SHN[t]+'?',numOpts(R,c,[items.length],'',0,items.length),'Đếm riêng các '+SHN[t]+': có '+c+' hình.',2,{k:'shapebag',items:R.shuffle(items),c0:R.int(0,6)})};
const OBJ2D=[['Mặt đồng hồ treo tường','ci'],['Cái đĩa','ci'],['Bánh xe đạp','ci'],['Đồng xu','ci'],['Viên gạch hoa lát nền','sq'],['Chiếc khăn mùi xoa','sq'],['Mặt bàn cờ vua','sq'],
  ['Biển báo nguy hiểm trên đường','tri'],['Cái ê ke','tri'],['Lá cờ đuôi nheo','tri'],['Cánh cửa ra vào','rect'],['Quyển vở','rect'],['Bảng lớp','rect'],['Lá cờ Tổ quốc','rect'],['Màn hình ti vi','rect']];
G.doVatHinh=function(R){const it=R.pick(OBJ2D),o=[cap(SHN[it[1]])].concat(R.shuffle(['sq','ci','tri','rect'].filter(x=>x!==it[1])).map(x=>cap(SHN[x])));
  return Q('Hình quanh em',it[0]+' có dạng hình gì?',o,it[0]+' có dạng '+SHN[it[1]]+'. '+SHX[it[1]],1)};
const SON={cube:'khối lập phương',box:'khối hộp chữ nhật',cyl:'khối trụ',sph:'khối cầu'};
const SOX={cube:'Khối lập phương có 6 mặt đều là hình vuông.',box:'Khối hộp chữ nhật có 6 mặt là hình chữ nhật.',cyl:'Khối trụ có hai đáy là hình tròn; đặt nằm thì lăn được.',sph:'Khối cầu tròn đều như quả bóng, lăn được theo mọi hướng.'};
G.khoi=function(R,p){p=p||{};const set=p.set||['cube','box'],items=R.shuffle(['cube','box','cyl','sph']),t=R.pick(set),pos=items.indexOf(t);
  const o=['Hình '+(pos+1)].concat([0,1,2,3].filter(i=>i!==pos).map(i=>'Hình '+(i+1)));
  return Q('Nhận biết hình khối','Hình nào là '+SON[t]+'?',o,SOX[t]+' Đó là hình '+(pos+1)+'.',1,{k:'solids',items:items})};
const OBJ3D=[['Con xúc xắc','cube'],['Khối ru-bích','cube'],['Viên gạch xây nhà','box'],['Hộp bút','box'],['Tủ lạnh','box'],['Hộp sữa giấy','box'],['Quả bóng đá','sph'],['Viên bi','sph'],['Quả địa cầu','sph'],['Lon nước ngọt','cyl'],['Hộp sữa đặc','cyl'],['Cuộn giấy','cyl']];
G.doVatKhoi=function(R,p){p=p||{};const set=p.set||['cube','box'],it=R.pick(OBJ3D.filter(x=>set.includes(x[1]))),o=[cap(SON[it[1]])].concat(R.shuffle(set.filter(x=>x!==it[1])).map(x=>cap(SON[x])));
  return Q('Khối quanh em',it[0]+' có dạng khối gì?',o,it[0]+' có dạng '+SON[it[1]]+'. '+SOX[it[1]],1)};
G.viTri=function(R){const col=R.chance(.4),it=R.sample(ANIMALS,3),ks=col?[['trên cùng',0],['dưới cùng',2],['giữa',1]]:[['ngoài cùng bên trái',0],['ngoài cùng bên phải',2],['giữa',1]],k=R.pick(ks);
  return Q('Vị trí','Con vật nào ở '+k[0]+'?',[it[k[1]]].concat(it.filter((x,i)=>i!==k[1])),(col?'Nhìn từ trên xuống dưới: ':'Nhìn từ trái sang phải: ')+it.join(', ')+'. Con vật ở '+k[0]+' là '+it[k[1]]+'.',1,{k:'pos',mode:col?'col':'row',items:it})};
G.viTri2=function(R){const it=R.sample(ANIMALS,4),i=R.int(1,2),right=R.chance(.5),a=it[right?i+1:i-1];
  return Q('Vị trí','Con vật nào đứng ngay bên '+(right?'phải':'trái')+' '+it[i]+'?',[a].concat(it.filter(x=>x!==a&&x!==it[i])),'Nhìn hình: ngay bên '+(right?'phải':'trái')+' '+it[i]+' là '+a+'.',2,{k:'pos',mode:'row',items:it})};
/* ================= PHÉP CỘNG, PHÉP TRỪ ================= */
G.tinh=function(R,p){p=p||{};const kind=p.kind||'c10',o=pickOps(R,kind),a=o[0],b=o[1],op=o[2],r=calc(a,b,op);let vis=null,ex,topic=p.topic||(op==='+'?'Phép cộng':'Phép trừ');
  if(p.pic&&a<=10&&b<=10){const t=R.pick(THINGS);vis=op==='+'?{k:'objs2',a:{e:t.e,n:a},b:{e:t.e,n:b},op:'+'}:{k:'objs',e:t.e,n:a,cross:b}}
  else if(kind==='c20q')vis={k:'tf',n:a,n2:b};
  else if(!/^t?t[ct]$|^ttt$/.test(kind)&&(p.vert||a>99||b>99||/n$/.test(kind)))vis={k:'vert',a:a,b:b,op:op,r:'?'};
  if(kind==='c20q'){const k=10-a;ex='Tách '+b+' = '+k+' + '+(b-k)+'. '+a+' + '+k+' = 10; 10 + '+(b-k)+' = '+r+'.'}
  else if(kind==='t20q'){const k=a-10;ex='Tách '+b+' = '+k+' + '+(b-k)+'. '+a+' '+M+' '+k+' = 10; 10 '+M+' '+(b-k)+' = '+r+'.'}
  else if(a<=10&&b<=10)ex=op==='+'?(b===0||a===0?'Một số cộng với 0 bằng chính số đó: ':'Gộp '+a+' và '+b+' được '+r+': ')+a+' + '+b+' = '+r+'.':(b===0?'Một số trừ đi 0 bằng chính số đó: ':b===a?'Một số trừ đi chính nó bằng 0: ':'Có '+a+', bớt đi '+b+', còn '+r+': ')+a+' '+M+' '+b+' = '+r+'.';
  else if(/^t?tc$|^t?tt$|^ttt$/.test(kind)){const u=a>=100?100:10,nm=u===100?'trăm':'chục';ex=(a/u)+' '+nm+' '+(op==='+'?'cộng':'trừ')+' '+(b/u)+' '+nm+' bằng '+(r/u)+' '+nm+': '+a+' '+op+' '+b+' = '+r+'.'}
  else ex=colEx(a,b,op);
  const lv=p.lv||(/n$/.test(kind)||a>99?3:a>20||/q$/.test(kind)?2:1);
  const step=/^t?tc$/.test(kind)?10:/^tt/.test(kind)?100:1,capMax=/^[ct](5|10)z?$/.test(kind)?10:/20q$/.test(kind)?20:null;
  const extra=capMax?[calc(a,b,op==='+'?M:'+')]:step>1?[calc(a,b,op==='+'?M:'+'),r/10]:[r+10,r-10,calc(a,b,op==='+'?M:'+')];
  return Q(topic,a+' '+op+' '+b+' = ?',numOpts(R,r,extra,'',0,capMax,step),ex,lv,vis)};
G.dienSo=function(R,p){p=p||{};const kind=p.kind||'c10',o=pickOps(R,kind),a=o[0],b=o[1],op=o[2],r=calc(a,b,op),hideA=R.chance(.5),ans=hideA?a:b;
  const expr=(hideA?'?':a)+' '+op+' '+(hideA?b:'?')+' = '+r;
  return Q('Tìm số còn thiếu','Số nào thích hợp thay cho dấu ?   '+expr,numOpts(R,ans,[r,calc(r,hideA?b:a,'+')],'',0),'Thử lại: '+a+' '+op+' '+b+' = '+r+'. Số cần tìm là '+ans+'.',p.lv||2)};
G.tinhDay=function(R,p){p=p||{};const mx=p.max||10;for(let g=0;g<300;g++){const a=R.int(1,mx),o1=R.pick(['+',M]),b=R.int(1,mx),s=calc(a,b,o1);if(s<0||s>mx)continue;const o2=R.pick(['+',M]),c=R.int(1,mx),r=calc(s,c,o2);if(r<0||r>mx)continue;
    return Q('Tính nhẩm ba số',a+' '+o1+' '+b+' '+o2+' '+c+' = ?',numOpts(R,r,[s,calc(s,c,o2==='+'?M:'+')].filter(x=>x>=0),'',0),'Tính từ trái sang phải: '+a+' '+o1+' '+b+' = '+s+'; '+s+' '+o2+' '+c+' = '+r+'.',mx>10?3:2)}
  return G.tinh(R,{kind:'c10'})};
G.phepTinhDung=function(R,p){p=p||{};const mx=p.max||10,t=R.int(3,mx),mk=v=>{if(R.chance(.5)){const a=R.int(1,v-1>0?v-1:1);return [a+' + '+(v-a),v]}const b=R.int(1,mx-v>0?mx-v:1);return [(v+b)+' '+M+' '+b,v]};
  const ok=mk(t),o=[ok[0]];let g=0;while(o.length<4&&g++<200){let v=t+R.pick([-2,-1,1,2]);if(v<2||v>mx)continue;const w=mk(v)[0];if(!o.includes(w))o.push(w)}
  return Q('Phép tính có kết quả cho trước','Phép tính nào có kết quả bằng '+t+'?',o,ok[0]+' = '+t+'.',2)};
/* ================= SỐ CÓ HAI, BA CHỮ SỐ ================= */
G.chucDonVi=function(R,p){p=p||{};const n=R.int(p.min||11,p.max||99),t=Math.floor(n/10),o=n%10,topic='Chục và đơn vị',v=R.int(0,2);
  if(v===0)return Q(topic,'Hình vẽ biểu diễn số nào?',numOpts(R,n,[swapDigits(n),t+o],'',0),'Có '+t+' chục và '+o+' đơn vị nên đó là số '+n+'.',1,{k:'pv',t:t,o:o,cap:false});
  if(v===1){const ok=t+' chục và '+o+' đơn vị',w=uniq([o+' chục và '+t+' đơn vị',t+' chục và '+(o+1)+' đơn vị',(t+1)+' chục và '+o+' đơn vị',(t>1?t-1:t+2)+' chục và '+o+' đơn vị']).filter(x=>x!==ok&&!/^0 chục/.test(x)).slice(0,3);
    return Q(topic,'Số '+n+' gồm mấy chục và mấy đơn vị?',[ok].concat(w),'Chữ số '+t+' ở hàng chục, chữ số '+o+' ở hàng đơn vị: '+n+' gồm '+ok+'.',1)}
  return Q(topic,'Số gồm '+t+' chục và '+o+' đơn vị là:',numOpts(R,n,[swapDigits(n),t+o,n+10,n-10],'',1),t+' chục và '+o+' đơn vị viết là '+n+'.',1)};
G.tramChucDonVi=function(R,p){p=p||{};const n=R.int(p.min||101,p.max||999),h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10,topic='Trăm, chục, đơn vị';
  if(R.chance(.45))return Q(topic,'Hình vẽ biểu diễn số nào?',numOpts(R,n,[h*100+o*10+t,t*100+h*10+o,h+t+o,n+100,n-100].filter(x=>x>0),'',0),'Có '+h+' trăm, '+t+' chục và '+o+' đơn vị nên đó là số '+n+'.',2,{k:'pv',h:h,t:t,o:o,cap:false});
  return Q(topic,'Số gồm '+h+' trăm, '+t+' chục và '+o+' đơn vị là:',numOpts(R,n,[h*100+o*10+t,t*100+h*10+o,h*10+t,n+100,n-100,n+10,n-10].filter(x=>x>0),'',1),h+' trăm, '+t+' chục, '+o+' đơn vị viết là '+n+'.',2)};
function nearNums(R,n,lo,hi){return wrongNums(R,n,[swapDigits(n),n+1,n-1,n+10,n-10,n+100,n-100,n>=100?Math.floor(n/100)*100+(n%10)*10+Math.floor(n/10)%10:n+2],3,lo,hi)}
G.docSo=function(R,p){p=p||{};const lo=p.min||11,hi=p.max||99,n=R.int(lo,hi),w=nearNums(R,n,lo,hi);
  return Q('Đọc số','Số '+n+' đọc là:',[n].concat(w).map(docSo),n+' đọc là: '+docSo(n)+'.',hi>100?2:1)};
G.vietSo=function(R,p){p=p||{};const lo=p.min||11,hi=p.max||99,n=R.int(lo,hi),w=nearNums(R,n,lo,hi);
  return Q('Viết số','Số “'+docSo(n)+'” viết là:',[n].concat(w).map(String),cap(docSo(n))+' viết là '+n+'.',hi>100?2:1)};
G.lienTruocSau=function(R,p){p=p||{};const lo=p.min||1,hi=p.max||99,n=R.int(lo,hi),sau=R.chance(.5),ans=sau?n+1:n-1;
  return Q('Số liền trước, số liền sau','Số liền '+(sau?'sau':'trước')+' của '+n+' là:',numOpts(R,ans,[n,n+10,n-10],'',0),'Số liền '+(sau?'sau hơn':'trước kém')+' số đã cho 1 đơn vị: '+n+(sau?' + 1 = ':' '+M+' 1 = ')+ans+'.',hi>100?2:1)};
G.tiaSo=function(R,p){p=p||{};const st=p.step||1,from=R.int(0,(p.max||40)/st-10)*st,to=from+10*st,x=from+R.int(1,9)*st;
  return Q('Tia số','Số nào thích hợp thay cho dấu ? trên tia số?',numOpts(R,x,[x+st,x-st],'',0),'Trên tia số, mỗi vạch liền sau hơn vạch liền trước '+st+' đơn vị. Số cần tìm là '+x+'.',2,{k:'nl',from:from,to:to,step:st,q:[x]})};
G.tronChuc=function(R,p){p=p||{};const tram=!!p.tram,u=tram?100:10,ok=R.int(1,9)*u,w=[];let g=0;while(w.length<3&&g++<100){const x=R.int(u+1,u*10-1);if(x%u!==0&&!w.includes(x))w.push(x)}
  return Q(tram?'Số tròn trăm':'Số tròn chục','Số nào là số tròn '+(tram?'trăm':'chục')+'?',[ok].concat(w).map(String),tram?'Số tròn trăm có chữ số hàng chục và hàng đơn vị đều là 0: '+ok+'.':'Số tròn chục có chữ số hàng đơn vị là 0: '+ok+'.',1)};
G.doiHang=function(R){const it=R.pick([['10 đơn vị bằng:','1 chục',['1 trăm','1 nghìn','10 chục']],['10 chục bằng:','1 trăm',['1 chục','1 nghìn','10 trăm']],['10 trăm bằng:','1 nghìn',['1 trăm','10 chục','100 chục']],['1 trăm bằng:','10 chục',['10 đơn vị','1 chục','10 trăm']],['1 nghìn bằng:','10 trăm',['10 chục','100 đơn vị','1 trăm']]]);
  return Q('Đơn vị, chục, trăm, nghìn',it[0],[it[1]].concat(it[2]),'Cứ 10 đơn vị là 1 chục, 10 chục là 1 trăm, 10 trăm là 1 nghìn.',2)};
G.vietTong=function(R){let h=R.int(1,9),t=R.int(1,9),o=R.int(1,9);const n=h*100+t*10+o,ok=h*100+' + '+t*10+' + '+o;
  if(R.chance(.5)){const w=uniq([h+' + '+t+' + '+o,h*100+' + '+t+' + '+o,h*10+' + '+t*10+' + '+o,h*100+' + '+o*10+' + '+t]).filter(x=>x!==ok).slice(0,3);
    return Q('Viết số thành tổng','Viết số '+n+' thành tổng các trăm, chục, đơn vị:',[ok].concat(w),n+' gồm '+h+' trăm, '+t+' chục, '+o+' đơn vị nên '+n+' = '+ok+'.',2)}
  const k=R.int(0,2),parts=[h*100,t*10,o],ans=parts[k],sh=parts.map((x,i)=>i===k?'?':x).join(' + ');
  return Q('Viết số thành tổng','Số nào thích hợp thay cho dấu ?   '+n+' = '+sh,numOpts(R,ans,[k===0?h:k===1?t:o*10,k===0?h*10:k===1?t*100:o].filter(x=>x>0),'',1),n+' = '+ok+'.',2)};
/* ================= ĐO LƯỜNG ================= */
const LENS=[['Bút chì','#fde047'],['Thước kẻ','#93c5fd'],['Bút mực','#f9a8d4'],['Que tính','#86efac'],['Băng giấy đỏ','#fca5a5'],['Băng giấy xanh','#7dd3fc'],['Sợi dây','#fdba74']];
G.daiNgan=function(R){const n=R.pick([2,3,3]),its=R.sample(LENS,n),ls=distinctNums(R,n,3,11),items=its.map((x,i)=>[x[0],ls[i],x[1]]),long=R.chance(.5);
  const sorted=items.slice().sort((a,b)=>a[1]-b[1]),ans=long?sorted[n-1]:sorted[0],word=n===2?(long?'dài hơn':'ngắn hơn'):(long?'dài nhất':'ngắn nhất');
  return Q('Dài hơn, ngắn hơn','Vật nào '+word+'?',[ans[0]].concat(items.filter(x=>x!==ans).map(x=>x[0])),'Các vật đặt thẳng hàng ở đầu bên trái. '+ans[0]+' '+word+' vì đầu bên phải '+(long?'vươn xa nhất':'gần nhất')+'.',1,{k:'len',items:items})};
G.doCm=function(R,p){p=p||{};const len=R.int(2,p.max||12),o=R.pick([['Băng giấy','#fde047'],['Bút chì','#fdba74'],['Cái ghim','#93c5fd'],['Sợi dây','#86efac']]);
  return Q('Đo độ dài bằng xăng-ti-mét',o[0]+' dài bao nhiêu xăng-ti-mét?',numOpts(R,len,[],'cm',1),'Một đầu ở vạch 0, đầu kia ở vạch '+len+' nên '+o[0].toLowerCase()+' dài '+len+' cm.',1,{k:'ruler',len:len,max:Math.max(10,len+2),col:o[1]})};
G.tinhDonVi=function(R,p){p=p||{};const u=p.u||'cm',o=pickOps(R,p.kind||'c21'),a=o[0],b=o[1],op=o[2],r=calc(a,b,op),nm={cm:'Xăng-ti-mét',kg:'Ki-lô-gam',l:'Lít',dm:'Đề-xi-mét',m:'Mét',km:'Ki-lô-mét','đồng':'Tiền Việt Nam'}[u];
  return Q(p.topic||('Tính với đơn vị đo'),a+' '+u+' '+op+' '+b+' '+u+' = ?',numOpts(R,r,[r+10,r-10].filter(x=>x>=0),u,0),'Tính '+a+' '+op+' '+b+' = '+r+' rồi viết thêm đơn vị: '+r+' '+u+'.',p.lv||2)};
G.kg=function(R){const v=R.int(0,2);
  if(v===0){const ws=R.pick([[1,2],[2,2],[5],[5,1],[5,2],[2,1,1],[5,2,1],[2,2,1],[5,5],[1,1]]),s=ws.reduce((a,b)=>a+b,0),e=R.pick([['🍉','Quả dưa hấu'],['🎃','Quả bí ngô'],['🐔','Con gà'],['🐱','Con mèo'],['🍍','Quả dứa'],['🎒','Cái cặp']]);
    return Q('Ki-lô-gam',e[1]+' cân nặng bao nhiêu ki-lô-gam?',numOpts(R,s,[ws.length,ws[0]],'kg',1),'Cân thăng bằng nên '+e[1].toLowerCase()+' nặng bằng các quả cân: '+ws.join(' + ')+(ws.length>1?' = '+s:'')+' kg.',2,{k:'bal',e:e[0],ws:ws})}
  if(v===1){const kg=R.int(1,9),e=R.pick([['🍉','Quả dưa hấu'],['🐟','Con cá'],['🍚','Túi gạo'],['🥬','Túi rau'],['🐔','Con gà']]);
    return Q('Ki-lô-gam','Cân đồng hồ chỉ bao nhiêu ki-lô-gam?',numOpts(R,kg,[],'kg',1,10),'Kim đỏ chỉ vào số '+kg+' nên '+e[1].toLowerCase()+' nặng '+kg+' kg.',1,{k:'scale',kg:kg,max:10,e:e[0]})}
  const ps=R.pick([['Con gà','Con ngỗng'],['Bao gạo','Bao ngô'],['Bạn Nam','Bạn Lan'],['Quả mít','Quả dưa']]),ks=distinctNums(R,2,2,40),heavy=R.chance(.5),a=(ks[0]>ks[1])===heavy?0:1;
  return Q('Ki-lô-gam',ps[0]+' nặng '+ks[0]+' kg, '+ps[1].toLowerCase()+' nặng '+ks[1]+' kg. '+(heavy?'Bên nào nặng hơn?':'Bên nào nhẹ hơn?'),[ps[a],ps[1-a],'Nặng bằng nhau'],ks[a]+' kg '+(heavy?'>':'<')+' '+ks[1-a]+' kg nên '+ps[a].toLowerCase()+' '+(heavy?'nặng hơn':'nhẹ hơn')+'.',1)};
G.lit=function(R){const a=R.int(1,9),b=R.int(1,9);if(R.chance(.5))return Q('Lít','Cả hai can có tất cả bao nhiêu lít?',numOpts(R,a+b,[Math.abs(a-b)],'l',0),a+' l + '+b+' l = '+(a+b)+' l.',1,{k:'jug',ls:[a,b],op:'+'});
  const big=Math.max(a,b)+R.int(1,6),sm=Math.min(a,b);return Q('Lít','Can có '+big+' l nước, rót ra '+sm+' l. Trong can còn lại bao nhiêu lít?',numOpts(R,big-sm,[big+sm],'l',0),big+' l '+M+' '+sm+' l = '+(big-sm)+' l.',2)};
G.doiDoDai=function(R){const it=R.pick([['dm','cm',10,9],['m','dm',10,9],['m','cm',100,9],['km','m',1000,1]]),back=R.chance(.35)&&it[2]<=10,k=R.int(1,it[3]);
  if(back)return Q('Đổi đơn vị đo độ dài',(k*it[2])+' '+it[1]+' = ? '+it[0],numOpts(R,k,[k*it[2],k*10],'',1),'1 '+it[0]+' = '+it[2]+' '+it[1]+' nên '+(k*it[2])+' '+it[1]+' = '+k+' '+it[0]+'.',2);
  return Q('Đổi đơn vị đo độ dài',k+' '+it[0]+' = ? '+it[1],numOpts(R,k*it[2],[k,k*10,k*100,k*1000],'',1),'1 '+it[0]+' = '+it[2]+' '+it[1]+(k>1?' nên '+k+' '+it[0]+' = '+(k*it[2])+' '+it[1]:'')+'.',2)};
const UNITFIT=[['Chiều dài cái bút chì khoảng 15 …','cm'],['Bề dày quyển sách khoảng 1 …','cm'],['Chiều dài gang tay của em khoảng 1 …','dm'],['Chiều cao cái bàn học khoảng 7 …','dm'],['Chiều dài bảng lớp khoảng 3 …','m'],['Cột cờ sân trường cao khoảng 9 …','m'],['Chiều dài sân trường khoảng 50 …','m'],['Quãng đường từ nhà về quê nội dài 85 …','km'],['Quãng đường ô tô chạy trong một giờ khoảng 50 …','km']];
G.chonDonVi=function(R){const it=R.pick(UNITFIT);return Q('Chọn đơn vị đo phù hợp','Chọn đơn vị thích hợp: '+it[0],[it[1]].concat(['cm','dm','m','km'].filter(x=>x!==it[1])),'Vật nhỏ đo bằng cm, dm; vật lớn đo bằng m; quãng đường dài đo bằng km. Ở đây dùng '+it[1]+'.',2)};
G.tien=function(R){const v=R.int(0,2);
  if(v===0){const ps=R.pick([[100,200],[100,100],[200,200],[500,100],[500,200],[500,500],[200,100],[100,500]]),s=ps[0]+ps[1];
    return Q('Tiền Việt Nam','Hai tờ tiền này có tất cả bao nhiêu đồng?',numOpts(R,s,[Math.abs(ps[0]-ps[1])].filter(x=>x>0),'đồng',100,null,100),ps[0]+' đồng + '+ps[1]+' đồng = '+s+' đồng.',2,{k:'money',notes:ps,op:'+'})}
  if(v===1){const ns=R.sample([100,200,500,1000],3),big=R.chance(.6),ans=big?Math.max.apply(null,ns):Math.min.apply(null,ns);
    return Q('Tiền Việt Nam','Tờ tiền nào có giá trị '+(big?'lớn nhất':'bé nhất')+'?',[ans].concat(ns.filter(x=>x!==ans)).map(x=>x+' đồng'),'So sánh các số ghi trên tờ tiền: '+ns.slice().sort((a,b)=>a-b).join(' < ')+'.',1,{k:'money',notes:ns})}
  const it=R.pick([[200,100,2],[500,100,5],[1000,100,10],[1000,200,5],[1000,500,2]]);
  return Q('Tiền Việt Nam','Đổi 1 tờ '+it[0]+' đồng được mấy tờ '+it[1]+' đồng?',numOpts(R,it[2],[it[0]/100,3,4],'',1),it[2]+' tờ '+it[1]+' đồng có '+it[2]+' × '+it[1]+' = '+it[0]+' đồng.',3)};
/* ================= THỜI GIAN ================= */
G.gioDung=function(R){const h=R.int(1,12);
  return Q('Xem giờ đúng','Đồng hồ chỉ mấy giờ?',[h].concat(wrongNums(R,h,[h+1,h-1,12,h+2,6],3,1,12)).map(x=>x+' giờ'),'Kim dài chỉ số 12, kim ngắn chỉ số '+h+' nên đồng hồ chỉ '+h+' giờ.',1,{k:'clock',h:h,m:0})};
G.gioKim=function(R){const h=R.int(1,11),ngan=R.chance(.6),ans=ngan?h:12;
  return Q('Xem giờ đúng','Lúc '+h+' giờ đúng, kim '+(ngan?'ngắn':'dài')+' chỉ vào số mấy?',numOpts(R,ans,[12,h,6],'',1,12),'Lúc '+h+' giờ đúng: kim ngắn chỉ số '+h+', kim dài chỉ số 12.',2)};
G.gioPhut=function(R){const h=R.int(1,12),m=R.pick([15,30,15,30,0]),f=(hh,mm)=>mm?hh+' giờ '+mm+' phút':hh+' giờ';
  const o=[f(h,m)].concat(R.shuffle(uniq([f(h%12+1,m),f(h===1?12:h-1,m)].concat([0,15,30].filter(x=>x!==m).map(x=>f(h,x)))).filter(x=>x!==f(h,m))).slice(0,3));
  return Q('Xem đồng hồ','Đồng hồ chỉ mấy giờ?',o,(m?'Kim ngắn vừa qua số '+h+', kim dài chỉ số '+(m/5)+' nên đồng hồ chỉ '+f(h,m)+'.':'Kim dài chỉ số 12, kim ngắn chỉ số '+h+': '+h+' giờ.')+(m===30?' '+h+' giờ 30 phút còn gọi là '+h+' giờ rưỡi.':''),2,{k:'clock',h:h,m:m})};
G.doiGio=function(R){const v=R.int(0,3);
  if(v===0)return Q('Ngày – giờ, giờ – phút','1 giờ = ? phút',['60','100','24','30'],'Kim phút quay một vòng hết 60 phút, bằng 1 giờ.',1);
  if(v===1)return Q('Ngày – giờ, giờ – phút','1 ngày = ? giờ',['24','12','60','10'],'Một ngày có 24 giờ, tính từ 12 giờ đêm hôm trước đến 12 giờ đêm hôm sau.',1);
  const H=R.int(13,23),b=H<=18?'chiều':H<=21?'tối':'đêm';
  return Q('Ngày – giờ, giờ – phút',H+' giờ còn gọi là mấy giờ '+b+'?',numOpts(R,H-12,[H-10,H-11,H-13],'giờ',1,12),'Sau 12 giờ trưa, lấy số giờ trừ đi 12: '+H+' '+M+' 12 = '+(H-12)+'. Vậy '+H+' giờ là '+(H-12)+' giờ '+b+'.',2)};
G.ngayTuan=function(R){const v=R.int(0,3),i=R.int(0,6);
  if(v===0)return Q('Các ngày trong tuần','Một tuần lễ có mấy ngày?',['7','5','6','10'],'Một tuần lễ có 7 ngày: '+DAYS.join(', ')+'.',1);
  const d=v===1?1:v===2?-1:2,j=((i+d)%7+7)%7,w=v===1?'Ngày mai':v===2?'Hôm qua':'Ngày kia';
  return Q('Các ngày trong tuần','Hôm nay là '+DAYS[i].replace('Thứ','thứ')+'. '+w+' là thứ mấy?',[DAYS[j]].concat(R.sample(DAYS.filter((x,k)=>k!==j&&k!==i),3)),'Thứ tự các ngày: '+DAYS.join(', ')+'. '+w+' của '+DAYS[i].replace('Thứ','thứ')+' là '+DAYS[j].replace('Thứ','thứ')+'.',v===3?2:1,{k:'week',today:i})};
G.toLich=function(R){const i=R.int(0,6),ng=R.int(1,30),th=R.int(1,12);
  if(R.chance(.5))return Q('Xem lịch','Tờ lịch cho biết hôm nay là thứ mấy?',[DAYS[i]].concat(R.sample(DAYS.filter((x,k)=>k!==i),3)),'Dòng chữ dưới cùng của tờ lịch ghi thứ: '+DAYS[i]+'.',1,{k:'leaf',thu:DAYS[i].toUpperCase(),ngay:ng,thang:th});
  return Q('Xem lịch','Tờ lịch cho biết hôm nay là ngày bao nhiêu?',numOpts(R,ng,[th,ng+10],'',1,31),'Số to ở giữa tờ lịch là ngày: ngày '+ng+' tháng '+th+'.',1,{k:'leaf',thu:DAYS[i].toUpperCase(),ngay:ng,thang:th})};
const MDAYS=[31,28,31,30,31,30,31,31,30,31,30,31];
G.lichThang=function(R){const m=R.int(1,12),days=MDAYS[m-1],start=R.int(0,6),vis={k:'cal',title:'Tháng '+m,days:days,start:start},v=R.int(0,3),wd=d=>(start+d-1)%7;
  if(v===0){const d=R.int(1,days);vis.mark=[d];return Q('Xem lịch tháng','Ngày '+d+' tháng '+m+' là thứ mấy?',[DAYS[wd(d)]].concat(R.sample(DAYS.filter((x,k)=>k!==wd(d)),3)),'Dóng từ ô ngày '+d+' lên hàng trên cùng: đó là '+DAYS[wd(d)]+'.',2,vis)}
  if(v===1)return Q('Xem lịch tháng','Theo tờ lịch, tháng '+m+' có bao nhiêu ngày?',[days].concat([31,30,28,29].filter(x=>x!==days).slice(0,3)).map(String),'Ngày cuối cùng trên tờ lịch là ngày '+days+' nên tháng '+m+' có '+days+' ngày.',2,vis);
  if(v===2){const k=R.int(0,6),first=((k-start)%7+7)%7+1;return Q('Xem lịch tháng',DAYS[k]+' đầu tiên của tháng '+m+' là ngày bao nhiêu?',numOpts(R,first,[first+7,first+1,first-1],'',1,14),'Nhìn cột '+DAYS[k]+': ô đầu tiên có số là ngày '+first+'.',3,vis)}
  const d=R.int(1,days-7);vis.mark=[d];return Q('Xem lịch tháng','Hôm nay là ngày '+d+' tháng '+m+'. Đúng một tuần sau là ngày bao nhiêu?',numOpts(R,d+7,[d+1,d+6,d+8,d+10],'',1,31),'Một tuần có 7 ngày: '+d+' + 7 = '+(d+7)+'.',3,vis)};
G.soNgayThang=function(R){const d=R.pick([30,31]),ok=R.pick(d===30?[4,6,9,11]:[1,3,5,7,8,10,12]),w=R.sample(d===30?[1,3,5,7,8,10,12]:[4,6,9,11,2],3);
  return Q('Ngày – tháng','Tháng nào có '+d+' ngày?',[ok].concat(w).map(x=>'Tháng '+x),'Các tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12. Các tháng có 30 ngày: 4, 6, 9, 11. Tháng 2 có 28 hoặc 29 ngày.',3)};
/* ================= TOÁN CÓ LỜI VĂN ================= */
G.loiVan=function(R,p){p=p||{};const kind=p.kind||'c10';let o=pickOps(R,kind),g=0;while((calc(o[0],o[1],o[2])<=0||o[1]<=0||o[0]<=0||(/3/.test(kind)&&o[1]<100))&&g++<80)o=pickOps(R,kind);
  const a=o[0],b=o[1],op=o[2],r=calc(a,b,op),n=R.sample(NAMES,2),t=R.pick(THINGS.filter(x=>!/gà con|bọ rùa|ếch|bướm|ô tô/.test(x.n))),big=Math.max(a,b);let q;
  if(big<=20){
    if(op==='+')q=R.pick([n[0]+' có '+a+' '+t.n+'. '+n[1]+' cho '+n[0]+' thêm '+b+' '+t.n+' nữa. Hỏi '+n[0]+' có tất cả bao nhiêu '+t.n+'?',
      'Trên cành có '+a+' con chim. Có thêm '+b+' con chim bay đến. Hỏi trên cành có tất cả bao nhiêu con chim?',
      n[0]+' gấp được '+a+' ngôi sao, '+n[1]+' gấp được '+b+' ngôi sao. Hỏi cả hai bạn gấp được bao nhiêu ngôi sao?',
      'Trong ao có '+a+' con vịt, thêm '+b+' con vịt nữa bơi tới. Hỏi trong ao có tất cả bao nhiêu con vịt?']);
    else q=R.pick([n[0]+' có '+a+' '+t.n+', '+n[0]+' cho '+n[1]+' '+b+' '+t.n+'. Hỏi '+n[0]+' còn lại bao nhiêu '+t.n+'?',
      'Trong rổ có '+a+' quả trứng, mẹ lấy ra '+b+' quả. Hỏi trong rổ còn lại bao nhiêu quả trứng?',
      'Đàn gà có '+a+' con, trong đó có '+b+' con gà trống. Hỏi đàn gà có bao nhiêu con gà mái?',
      'Trên bàn có '+a+' cái cốc, '+n[0]+' cất đi '+b+' cái. Hỏi trên bàn còn lại bao nhiêu cái cốc?'])}
  else if(big<=100){
    if(op==='+')q=R.pick(['Lớp 2A trồng được '+a+' cây, lớp 2B trồng được '+b+' cây. Hỏi cả hai lớp trồng được bao nhiêu cây?',
      'Buổi sáng cửa hàng bán được '+a+' quyển vở, buổi chiều bán được '+b+' quyển vở. Hỏi cả ngày cửa hàng bán được bao nhiêu quyển vở?',
      'Đoạn dây thứ nhất dài '+a+' cm, đoạn dây thứ hai dài '+b+' cm. Hỏi cả hai đoạn dây dài bao nhiêu xăng-ti-mét?',
      n[0]+' có '+a+' viên bi, '+n[1]+' có '+b+' viên bi. Hỏi cả hai bạn có bao nhiêu viên bi?']);
    else q=R.pick(['Bến xe có '+a+' chiếc xe, đã có '+b+' chiếc rời bến. Hỏi ở bến còn lại bao nhiêu chiếc xe?',
      'Cửa hàng có '+a+' chiếc xe đạp, đã bán '+b+' chiếc. Hỏi cửa hàng còn lại bao nhiêu chiếc xe đạp?',
      'Mảnh vải dài '+a+' dm, cô thợ may cắt đi '+b+' dm. Hỏi mảnh vải còn lại dài bao nhiêu đề-xi-mét?',
      'Lớp học có '+a+' bạn, trong đó có '+b+' bạn nam. Hỏi lớp học có bao nhiêu bạn nữ?'])}
  else{
    if(op==='+')q=R.pick(['Trường Tiểu học Hoa Sữa có '+a+' học sinh nam và '+b+' học sinh nữ. Hỏi trường có tất cả bao nhiêu học sinh?',
      'Buổi sáng cửa hàng bán được '+a+' kg gạo, buổi chiều bán được '+b+' kg gạo. Hỏi cả ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?',
      'Trang trại có '+a+' con gà và '+b+' con vịt. Hỏi trang trại có tất cả bao nhiêu con gà và vịt?']);
    else q=R.pick(['Trang trại có '+a+' con gà, đã bán '+b+' con. Hỏi trang trại còn lại bao nhiêu con gà?',
      'Quãng đường dài '+a+' km, ô tô đã đi được '+b+' km. Hỏi ô tô còn phải đi bao nhiêu ki-lô-mét nữa?',
      'Thư viện có '+a+' quyển sách, đã cho mượn '+b+' quyển. Hỏi thư viện còn lại bao nhiêu quyển sách?'])}
  return Q(op==='+'?'Bài toán thêm, gộp':'Bài toán bớt',q,numOpts(R,r,[calc(a,b,op==='+'?M:'+'),a,b].filter(x=>x>=0),'',0),(op==='+'?'Thêm vào, gộp lại thì làm phép cộng: ':'Bớt đi, tìm phần còn lại thì làm phép trừ: ')+a+' '+op+' '+b+' = '+r+'.',p.lv||(a>20?2:1))};
G.honKem=function(R,p){p=p||{};const mx=p.max||20,b=R.int(2,mx-2),d=R.int(1,Math.min(9,mx-b)),a=b+d,n=R.sample(NAMES,2),t=R.pick(THINGS),v=R.int(0,2);
  if(v===0)return Q('Hơn, kém nhau bao nhiêu','Số '+a+' hơn số '+b+' bao nhiêu đơn vị?',numOpts(R,d,[a+b],'',0),'Lấy số lớn trừ số bé: '+a+' '+M+' '+b+' = '+d+'.',2);
  if(v===1)return Q('Hơn, kém nhau bao nhiêu','Số '+b+' kém số '+a+' bao nhiêu đơn vị?',numOpts(R,d,[a+b],'',0),'Lấy số lớn trừ số bé: '+a+' '+M+' '+b+' = '+d+'.',2);
  return Q('Hơn, kém nhau bao nhiêu',n[0]+' có '+a+' '+t.n+', '+n[1]+' có '+b+' '+t.n+'. Hỏi '+n[0]+' có nhiều hơn '+n[1]+' bao nhiêu '+t.n+'?',numOpts(R,d,[a+b],'',0),'Muốn biết hơn bao nhiêu, lấy số lớn trừ số bé: '+a+' '+M+' '+b+' = '+d+'.',2)};
G.nhieuHonItHon=function(R,p){p=p||{};const more=p.mode?p.mode==='more':R.chance(.5),n=R.sample(NAMES,2),t=R.pick(THINGS),big=p.max||60;let a,b;
  if(more){a=R.int(6,big-10);b=R.int(2,Math.min(15,big-a))}else{a=R.int(12,big);b=R.int(2,Math.min(15,a-3))}
  const r=more?a+b:a-b;
  return Q(more?'Bài toán về nhiều hơn':'Bài toán về ít hơn',n[0]+' có '+a+' '+t.n+'. '+n[1]+' có '+(more?'nhiều hơn':'ít hơn')+' '+n[0]+' '+b+' '+t.n+'. Hỏi '+n[1]+' có bao nhiêu '+t.n+'?',numOpts(R,r,[more?a-b:a+b,a,b].filter(x=>x>=0),'',0),(more?'Nhiều hơn thì làm phép cộng: ':'Ít hơn thì làm phép trừ: ')+a+' '+(more?'+':M)+' '+b+' = '+r+'.',2,{k:'seg3',mode:more?'more':'less',a:a,b:b,lb:n})};
/* ================= PHÉP NHÂN, PHÉP CHIA ================= */
G.yNghiaNhan=function(R){const n=R.pick([2,5,2,5,3,4]),g=R.int(2,5),t=R.pick(THINGS),v=R.int(0,2);
  if(v===0){const ok=n+' × '+g+' = '+n*g,w=uniq([n+' + '+g+' = '+(n+g),n+' × '+(g+1)+' = '+n*(g+1),(n+1)+' × '+g+' = '+(n+1)*g]);
    return Q('Phép nhân','Có '+g+' nhóm, mỗi nhóm có '+n+' '+t.n+'. Phép nhân nào tính số '+t.n+' có tất cả?',[ok].concat(w),n+' được lấy '+g+' lần: '+Array(g).fill(n).join(' + ')+' = '+n+' × '+g+' = '+n*g+'.',2,{k:'groups',g:g,n:n,e:t.e})}
  if(v===1)return Q('Phép nhân',Array(g).fill(n).join(' + ')+' = '+n+' × ?',numOpts(R,g,[n,n*g],'',1),'Có '+g+' số hạng bằng nhau, mỗi số hạng là '+n+': '+n+' được lấy '+g+' lần, viết '+n+' × '+g+'.',2);
  return Q('Phép nhân','Có '+g+' nhóm, mỗi nhóm có '+n+' '+t.n+'. Có tất cả bao nhiêu '+t.n+'?',numOpts(R,n*g,[n+g,n*(g+1),n*(g-1)],'',0),n+' × '+g+' = '+n*g+'.',2,{k:'groups',g:g,n:n,e:t.e})};
G.bangNhan=function(R,p){p=p||{};const t=R.pick(p.t||[2,5]),k=R.int(1,10);
  if(R.chance(.25))return Q('Bảng nhân '+t,t+' × ? = '+t*k,numOpts(R,k,[t*k,k+t],'',1,12),'Vì '+t+' × '+k+' = '+t*k+' nên số cần tìm là '+k+'.',2);
  return Q('Bảng nhân '+t,t+' × '+k+' = ?',numOpts(R,t*k,[t*(k+1),t*(k-1),t+k],'',0),t+' × '+k+' = '+t*k+' (đếm thêm '+t+' đủ '+k+' lần).',1)};
G.yNghiaChia=function(R){const n=R.pick([2,5,2,5,3,4]),g=R.int(2,5),N=n*g,t=R.pick(THINGS);
  if(R.chance(.5))return Q('Phép chia','Chia đều '+N+' '+t.n+' cho '+g+' bạn. Mỗi bạn được mấy '+t.n+'?',numOpts(R,n,[g,N-g],'',1),N+' : '+g+' = '+n+' (vì '+n+' × '+g+' = '+N+').',2,{k:'objs',e:t.e,n:N,cols:N>10?Math.ceil(N/2):5,s:N>10?34:44});
  return Q('Phép chia','Có '+N+' '+t.n+', chia cho mỗi bạn '+n+' '+t.n.split(' ')[0]+'. Chia được cho mấy bạn?',numOpts(R,g,[n,N-n],'',1),N+' : '+n+' = '+g+' (vì '+n+' × '+g+' = '+N+').',2,{k:'groups',g:g,n:n,e:t.e})};
G.bangChia=function(R,p){p=p||{};const t=R.pick(p.t||[2,5]),k=R.int(1,10);
  return Q('Bảng chia '+t,t*k+' : '+t+' = ?',numOpts(R,k,[t,k+t,t*k-t],'',0,20),'Vì '+t+' × '+k+' = '+t*k+' nên '+t*k+' : '+t+' = '+k+'.',1)};
G.tenGoiNhanChia=function(R,p){p=p||{};const t=R.pick([2,5]),k=R.int(2,9),c=t*k,nh=p.only?p.only==='nhan':R.chance(.5);
  if(nh){const i=R.int(0,2),ans=i===2?'Tích':'Thừa số';return Q('Thừa số, tích','Trong phép nhân '+t+' × '+k+' = '+c+', số '+[t,k,c][i]+' được gọi là gì?',[ans].concat(R.sample(['Tích','Thừa số','Số bị chia','Thương','Tổng'].filter(x=>x!==ans),3)),'Trong phép nhân: '+t+' và '+k+' là thừa số, '+c+' là tích.',2)}
  const i=R.int(0,2),ans=['Số bị chia','Số chia','Thương'][i];
  return Q('Số bị chia, số chia, thương','Trong phép chia '+c+' : '+t+' = '+k+', số '+[c,t,k][i]+' được gọi là gì?',[ans].concat(R.sample(['Số bị chia','Số chia','Thương','Tích','Hiệu'].filter(x=>x!==ans),3)),'Trong phép chia: '+c+' là số bị chia, '+t+' là số chia, '+k+' là thương.',2)};
G.tenGoiCongTru=function(R,p){p=p||{};const o=pickOps(R,R.pick(['c22','t22'])),a=o[0],b=o[1],op=o[2],c=calc(a,b,op),v=R.int(0,2);
  if(v===2)return op==='+'?Q('Số hạng, tổng','Tổng của '+a+' và '+b+' là:',numOpts(R,c,[a-b>0?a-b:a+b+1],'',0),'Tổng là kết quả của phép cộng: '+a+' + '+b+' = '+c+'.',2):Q('Số bị trừ, số trừ, hiệu','Số bị trừ là '+a+', số trừ là '+b+'. Hiệu là:',numOpts(R,c,[a+b],'',0),'Hiệu là kết quả của phép trừ: '+a+' '+M+' '+b+' = '+c+'.',2);
  if(op==='+'){const i=R.int(0,2),ans=i===2?'Tổng':'Số hạng';return Q('Số hạng, tổng','Trong phép tính '+a+' + '+b+' = '+c+', số '+[a,b,c][i]+' được gọi là gì?',[ans].concat(R.sample(['Tổng','Số hạng','Hiệu','Số bị trừ','Số trừ'].filter(x=>x!==ans),3)),'Trong phép cộng: '+a+' và '+b+' là số hạng, '+c+' là tổng.',2)}
  const i=R.int(0,2),ans=['Số bị trừ','Số trừ','Hiệu'][i];
  return Q('Số bị trừ, số trừ, hiệu','Trong phép tính '+a+' '+M+' '+b+' = '+c+', số '+[a,b,c][i]+' được gọi là gì?',[ans].concat(R.sample(['Số bị trừ','Số trừ','Hiệu','Tổng','Số hạng'].filter(x=>x!==ans),3)),'Trong phép trừ: '+a+' là số bị trừ, '+b+' là số trừ, '+c+' là hiệu.',2)};
const PACKS=[['đĩa','quả cam'],['lọ','bông hoa'],['hộp','cái bút'],['túi','cái kẹo'],['chuồng','con thỏ'],['giỏ','quả táo'],['bàn','bạn học sinh']];
G.loiVanNhanChia=function(R){const t=R.pick([2,5]),k=R.int(2,9),N=t*k,pk=R.pick(PACKS),v=R.int(0,2);
  if(v===0)return Q('Bài toán về phép nhân','Mỗi '+pk[0]+' có '+t+' '+pk[1]+'. Hỏi '+k+' '+pk[0]+' như thế có bao nhiêu '+pk[1]+'?',numOpts(R,N,[t+k,N+t,N-t],'',0),t+' được lấy '+k+' lần: '+t+' × '+k+' = '+N+'.',2);
  if(v===1)return Q('Bài toán về phép chia','Có '+N+' '+pk[1]+' chia đều vào '+t+' '+pk[0]+'. Hỏi mỗi '+pk[0]+' có bao nhiêu '+pk[1]+'?',numOpts(R,k,[N-t,t],'',1),N+' : '+t+' = '+k+'.',2);
  return Q('Bài toán về phép chia','Có '+N+' '+pk[1]+', xếp vào mỗi '+pk[0]+' '+t+' '+pk[1].split(' ')[0]+'. Hỏi xếp được mấy '+pk[0]+'?',numOpts(R,k,[N-t,t],'',1),N+' : '+t+' = '+k+'.',3)};
/* ================= HÌNH HỌC LỚP 2 ================= */
const LNN={seg:'đoạn thẳng',line:'đường thẳng',curve:'đường cong',zig:'đường gấp khúc'};
const LNX={seg:'Đoạn thẳng có hai điểm ở hai đầu.',line:'Đường thẳng kéo dài mãi về hai phía, không có điểm đầu và điểm cuối.',curve:'Đường cong uốn lượn, không thẳng.',zig:'Đường gấp khúc gồm các đoạn thẳng nối tiếp nhau.'};
G.duong=function(R){const items=R.shuffle(['seg','line','curve','zig']),t=R.pick(items),pos=items.indexOf(t),show=items.map(x=>x==='curve'&&R.chance(.5)?'curve2':x==='zig'&&R.chance(.5)?'zig2':x);
  return Q('Đoạn thẳng, đường thẳng, đường cong','Hình nào là '+LNN[t]+'?',['Hình '+(pos+1)].concat([0,1,2,3].filter(i=>i!==pos).map(i=>'Hình '+(i+1))),LNX[t]+' Đó là hình '+(pos+1)+'.',1,{k:'geos',items:show})};
G.thangHang=function(R){const L=R.shuffle(['A','B','C','D']),y=R.int(50,100),sl=R.pick([-.25,0,.2]),xs=[45,145,250],pts=xs.map((x,i)=>[x,Math.round(y+(x-145)*sl),L[i]]);
  const dx=R.pick([95,195]),dy=R.pick([-1,1]);let py=Math.round(y+(dx-145)*sl)+dy*R.int(34,40);if(py<24)py+=76;if(py>136)py-=76;pts.push([dx,py,L[3]]);
  const ok=[L[0],L[1],L[2]].sort().join(', '),all=[[0,1,3],[0,2,3],[1,2,3]].map(t=>t.map(i=>L[i]).sort().join(', '));
  return Q('Ba điểm thẳng hàng','Ba điểm nào thẳng hàng?',[ok].concat(all),'Ba điểm thẳng hàng là ba điểm cùng nằm trên một đường thẳng. Đặt thước qua '+ok+' thấy cả ba điểm cùng nằm trên mép thước.',2,{k:'pts',pts:R.shuffle(pts),h:160})};
G.gapKhuc=function(R,p){p=p||{};const n=R.pick([2,3,3]),sides=[];for(let i=0;i<n;i++)sides.push(R.int(2,p.max||12));const s=sides.reduce((a,b)=>a+b,0),nm='ABCD'.slice(0,n+1);
  return Q('Độ dài đường gấp khúc','Đường gấp khúc '+nm+' có '+sides.map((x,i)=>nm[i]+nm[i+1]+' = '+x+' cm').join(', ')+'. Độ dài đường gấp khúc '+nm+' là:',numOpts(R,s,[s+sides[0],s-sides[0],sides[0]*n],'cm',1),'Cộng độ dài các đoạn thẳng: '+sides.join(' + ')+' = '+s+' cm.',2,{k:'line',sides:sides,u:'cm'})};
/* ================= THỐNG KÊ, XÁC SUẤT ================= */
const TKSETS=[['Số quả mỗi loại',[['Táo','🍎'],['Cam','🍊'],['Chuối','🍌'],['Dâu','🍓']],'quả'],['Số con vật trong tranh',[['Gà','🐔'],['Vịt','🦆'],['Chó','🐶'],['Mèo','🐱']],'con'],['Số bông hoa mỗi tổ hái được',[['Tổ 1','🌸'],['Tổ 2','🌸'],['Tổ 3','🌸'],['Tổ 4','🌸']],'bông hoa'],['Số sách mỗi bạn đã đọc',[['Lan','📘'],['Nam','📘'],['Mai','📘'],['Bình','📘']],'quyển sách']];
G.kiemDem=function(R){const set=R.pick(TKSETS),rows=R.sample(set[1],3).map(x=>[x[0],0]),ns=distinctNums(R,3,2,12);rows.forEach((r,i)=>r[1]=ns[i]);const v=R.int(0,2),vis={k:'tally',title:set[0],rows:rows};
  if(v===0){const r=R.pick(rows);return Q('Kiểm đếm số liệu','Theo bảng kiểm đếm, “'+r[0]+'” có bao nhiêu '+set[2]+'?',numOpts(R,r[1],[r[1]+5,r[1]-5],'',0),'Mỗi bó gạch chéo là 5. Đếm các bó rồi đếm thêm vạch lẻ: '+r[0]+' có '+r[1]+'.',2,vis)}
  if(v===1){const big=R.chance(.5),s=rows.slice().sort((a,b)=>a[1]-b[1]),a=big?s[2]:s[0];return Q('Kiểm đếm số liệu','Theo bảng kiểm đếm, dòng nào có '+(big?'nhiều nhất':'ít nhất')+'?',[a[0]].concat(rows.filter(x=>x!==a).map(x=>x[0])),'Số liệu: '+rows.map(r=>r[0]+' '+r[1]).join(', ')+'. '+a[0]+' '+(big?'nhiều nhất':'ít nhất')+'.',2,vis)}
  const s=rows.slice().sort((a,b)=>b[1]-a[1]),d=s[0][1]-s[2][1];return Q('Kiểm đếm số liệu','“'+s[0][0]+'” nhiều hơn “'+s[2][0]+'” bao nhiêu '+set[2]+'?',numOpts(R,d,[s[0][1]+s[2][1],s[0][1]],'',0),s[0][1]+' '+M+' '+s[2][1]+' = '+d+'.',3,vis)};
G.bieuDoTranh=function(R){const set=R.pick(TKSETS.slice(0,3)),icon=set[1][0][1],same=set[1].every(x=>x[1]===icon),rows=R.sample(set[1],3).map(x=>[x[0],0]),ns=distinctNums(R,3,1,8);rows.forEach((r,i)=>r[1]=ns[i]);
  const ic=same?icon:'⭐',vis={k:'pict',icon:ic,unit:1,thing:set[2],rows:rows,title:set[0]},v=R.int(0,2);
  if(v===0){const r=R.pick(rows);return Q('Biểu đồ tranh','Theo biểu đồ tranh, “'+r[0]+'” có bao nhiêu '+set[2]+'?',numOpts(R,r[1],[],'',0),'Đếm số hình '+ic+' ở hàng “'+r[0]+'”: có '+r[1]+'.',1,vis)}
  if(v===1){const s=rows.slice().sort((a,b)=>a[1]-b[1]),big=R.chance(.5),a=big?s[2]:s[0];return Q('Biểu đồ tranh','Theo biểu đồ tranh, hàng nào có '+(big?'nhiều nhất':'ít nhất')+'?',[a[0]].concat(rows.filter(x=>x!==a).map(x=>x[0])),'Hàng “'+a[0]+'” có '+a[1]+' hình '+ic+', '+(big?'nhiều nhất':'ít nhất')+'.',1,vis)}
  const tot=rows.reduce((a,r)=>a+r[1],0);return Q('Biểu đồ tranh','Theo biểu đồ tranh, cả ba hàng có tất cả bao nhiêu '+set[2]+'?',numOpts(R,tot,[tot-rows[0][1]],'',0),rows.map(r=>r[1]).join(' + ')+' = '+tot+'.',3,vis)};
const BALLS=[['🔴','đỏ'],['🔵','xanh'],['🟡','vàng'],['🟢','xanh lá']];
G.khaNang=function(R){const v=R.int(0,2),cs=R.sample(BALLS,3),n=R.int(3,6);let items,ask,ans,ex;
  if(v===0){items=Array(n).fill(cs[0][0]);ask=cs[0];ans='Chắc chắn';ex='Trong hộp chỉ có bóng '+cs[0][1]+' nên chắc chắn lấy được bóng '+cs[0][1]+'.'}
  else if(v===1){items=Array(n).fill(cs[0][0]).concat(Array(R.int(1,3)).fill(cs[1][0]));ask=cs[2];ans='Không thể';ex='Trong hộp không có quả bóng '+cs[2][1]+' nào nên không thể lấy được bóng '+cs[2][1]+'.'}
  else{items=R.shuffle(Array(R.int(2,4)).fill(cs[0][0]).concat(Array(R.int(1,3)).fill(cs[1][0])));ask=cs[0];ans='Có thể';ex='Trong hộp có cả bóng '+cs[0][1]+' và bóng '+cs[1][1]+' nên có thể lấy được bóng '+cs[0][1]+', cũng có thể không.'}
  return Q('Chắc chắn, có thể, không thể','Không nhìn vào hộp, lấy ra một quả bóng. Khả năng lấy được quả bóng '+ask[1]+' '+ask[0]+' là:',[ans].concat(['Chắc chắn','Có thể','Không thể'].filter(x=>x!==ans)),ex,2,{k:'bags',items:items})};

function make(name,p,R){if(!G[name])throw new Error('Không có bộ sinh: '+name);const q=G[name](R||mkR(),p);q.gen=name;return q}
const api={G:G,make:make,mkR:mkR,RNG:RNG,docSo:docSo,DAYS:DAYS,THINGS:THINGS};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BKGen=api;
})(typeof window!=='undefined'?window:globalThis);
