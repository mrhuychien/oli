/* Bộ sinh câu hỏi cho «Sẵn sàng vào lớp 1» (nạp sau gen-mr.js) – Oli.
   Dành cho bé 5 – 6 tuổi chưa biết đọc: câu nào cũng có lời đọc riêng (say), đáp án là một con số, một chữ cái hoặc một hình kèm tên.
   Khi cần chọn giữa các hình, hình được đánh số 1, 2, 3 ngay trong tranh và bé bấm vào số.
   Đếm, nhiều – ít, thêm – bớt, màu, hình, to – nhỏ, dài – ngắn, cao – thấp, khác loại, quy luật, vị trí, thứ trong tuần, 29 chữ cái. */
(function(M){
"use strict";
const ri=M.ri,pick=M.pick,shuffle=M.shuffle;
const DEM=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* [hình, tên có từ chỉ loại, tên gọn] */
const VAT=[['🍎','quả táo','táo'],['🍊','quả cam','cam'],['🍌','quả chuối','chuối'],['🍓','quả dâu','dâu'],['🌸','bông hoa','hoa'],['⭐','ngôi sao','sao'],
  ['🐟','con cá','cá'],['🐥','chú gà con','gà con'],['🦋','con bướm','bướm'],['🎈','quả bóng bay','bóng bay'],['🚗','chiếc ô tô','ô tô'],['🍬','cái kẹo','kẹo'],
  ['🐞','con bọ rùa','bọ rùa'],['🍄','cây nấm','nấm'],['🥕','củ cà rốt','cà rốt'],['🐸','con ếch','ếch'],['⚽','quả bóng','bóng']];
const hai=()=>shuffle(VAT).slice(0,2);
/* Ba lựa chọn dạng số: đáp án đúng đứng đầu, hai số sai nằm sát đáp án và trong khoảng [lo, hi] */
function soGan(ans,lo,hi,uuTien){
  const out=[ans],them=v=>{if(out.length<3&&Number.isInteger(v)&&v>=lo&&v<=hi&&out.indexOf(v)<0)out.push(v)};
  (uuTien||[]).forEach(them);
  shuffle([ans-1,ans+1]).concat(shuffle([ans-2,ans+2]),[ans+3,ans-3,ans+4,ans-4]).forEach(them);
  return out.map(String)}
const lietKe=n=>Array.from({length:n},(_,i)=>DEM[i+1]).join(', ');
const hayLa=a=>a.slice(0,-1).join(', ')+' hay '+a[a.length-1];

/* ---------- hình vẽ ---------- */
const chu=(x,y,fs,e,them)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+fs+'"'+(them||'')+'>'+e+'</text>';
/* các hình xếp thành hàng, mỗi hàng nhiều nhất 5 hình; mo: chỉ số những hình bị gạch đi */
function hang(ds,o){o=o||{};const per=o.per||5,fs=o.fs||34,st=fs+12,rows=Math.ceil(ds.length/per),W=Math.min(per,ds.length)*st+8,H=rows*(fs+14)+6;let s='';
  ds.forEach((e,i)=>{const r=Math.floor(i/per),x=4+(i%per)*st+st/2,y=r*(fs+14)+fs+2,bo=o.mo&&o.mo.indexOf(i)>=0;
    s+=chu(x,y,fs,e,bo?' opacity=".28"':'');
    if(bo)s+='<path d="M'+(x-fs*.5)+' '+(y-fs*.85)+'L'+(x+fs*.5)+' '+(y+fs*.12)+'" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>'});
  return M.svg(W,H,s,o.nhan||'Các hình xếp thành hàng',Math.round(W*1.45))}
/* hai hàng để so sánh nhiều – ít */
function haiHang(a,na,b,nb){const fs=30,st=fs+10,W=6*st+8;let s='';
  [[a,na,2],[b,nb,fs+18]].forEach(r=>{s+='<rect x="2" y="'+r[2]+'" width="'+(W-4)+'" height="'+(fs+12)+'" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>';
    for(let i=0;i<r[1];i++)s+=chu(4+i*st+st/2,r[2]+fs+1,fs,r[0])});
  return M.svg(W,2*(fs+16)+2,s,'Hai hàng đồ vật để so sánh',Math.round(W*1.45))}
/* thêm vào: hai nhóm cách nhau bởi dấu cộng */
function gop(e,a,b){const fs=30,st=fs+8,W=(a+b)*st+58;let s='';
  for(let i=0;i<a;i++)s+=chu(4+i*st+st/2,fs+4,fs,e);
  s+='<text x="'+(a*st+29)+'" y="'+(fs+2)+'" text-anchor="middle" font-size="30" font-weight="800" fill="#b91c1c">+</text>';
  for(let i=0;i<b;i++)s+=chu(54+(a+i)*st+st/2,fs+4,fs,e);
  return M.svg(W,fs+16,s,'Hai nhóm đồ vật gộp lại',Math.round(W*1.4))}
/* dãy ô số, ô bị che ghi dấu hỏi */
function oSo(ds){const c=48;let s='';
  ds.forEach((v,i)=>{const q=v==='?';s+='<rect x="'+(3+i*c)+'" y="3" width="'+(c-6)+'" height="'+(c-6)+'" rx="10" fill="'+(q?'#fff7d6':'#fff')+'" stroke="'+(q?'#b91c1c':'#334155')+'" stroke-width="2"'+(q?' stroke-dasharray="5 3"':'')+'/><text x="'+(i*c+c/2)+'" y="'+(c/2+8)+'" text-anchor="middle" font-size="24" font-weight="800" fill="'+(q?'#b91c1c':'#111827')+'">'+v+'</text>'});
  return M.svg(ds.length*c,c,s,'Dãy số có một ô bị che',Math.round(ds.length*c*1.3))}
const huyHieu=(cx,cy,n)=>'<circle cx="'+cx+'" cy="'+cy+'" r="14" fill="#1f2937"/><text x="'+cx+'" y="'+(cy+6.5)+'" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">'+n+'</text>';
/* các ô đánh số 1, 2, 3… để bé chọn theo số. ve[i](cx, cy) vẽ nội dung của ô thứ i */
function oChon(ve,o){o=o||{};const w=o.w||92,h=o.h||88,dau=o.dau||0;let s=o.tren||'';
  ve.forEach((f,i)=>{const x=i*w;s+='<rect x="'+(x+4)+'" y="'+(dau+4)+'" width="'+(w-8)+'" height="'+h+'" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>'+f(x+w/2,dau+4+h/2)+huyHieu(x+w/2,dau+h+24,i+1)});
  return M.svg(ve.length*w,dau+h+42,s,o.nhan||'Các hình được đánh số từ 1 đến '+ve.length,Math.round(ve.length*w*(o.to||1.25)))}
const oEmoji=(e,fs)=>(cx,cy)=>chu(cx,cy+(fs||44)*.36,fs||44,e);
const NET=' stroke="#1f2937" stroke-width="2" stroke-linejoin="round"';
const HINH=[
  ['hình tròn',(cx,cy,f)=>'<circle cx="'+cx+'" cy="'+cy+'" r="30" fill="'+f+'"'+NET+'/>'],
  ['hình vuông',(cx,cy,f)=>'<rect x="'+(cx-28)+'" y="'+(cy-28)+'" width="56" height="56" rx="2" fill="'+f+'"'+NET+'/>'],
  ['hình tam giác',(cx,cy,f)=>'<path d="M'+cx+' '+(cy-30)+'L'+(cx+34)+' '+(cy+28)+'H'+(cx-34)+'z" fill="'+f+'"'+NET+'/>'],
  ['hình chữ nhật',(cx,cy,f)=>'<rect x="'+(cx-38)+'" y="'+(cy-22)+'" width="76" height="44" rx="2" fill="'+f+'"'+NET+'/>']];
const TO=['#ef4444','#3b82f6','#f59e0b','#10b981','#8b5cf6'];
/* [tên màu, chấm tròn] – chấm tròn là kí tự hình có sẵn trên máy, không phải ảnh */
const MAU=[['đỏ','🔴'],['cam','🟠'],['vàng','🟡'],['xanh lá cây','🟢'],['xanh da trời','🔵'],['tím','🟣'],['nâu','🟤'],['đen','⚫'],['trắng','⚪']];
const VATMAU={'đỏ':[['🍎','táo'],['🍓','dâu'],['🍅','cà chua']],'vàng':[['🍌','chuối'],['🌽','ngô'],['⭐','ngôi sao']],'xanh lá cây':[['🥒','dưa chuột'],['🍃','lá cây'],['🐸','ếch']],
  'cam':[['🍊','cam'],['🥕','cà rốt']],'tím':[['🍇','nho'],['🍆','cà tím']],'nâu':[['🍫','sô-cô-la'],['🐻','gấu']]};
const VATHINH=[['hình tròn',[['⚽','quả bóng'],['🍪','bánh quy'],['🕐','đồng hồ'],['🍊','quả cam']]],
  ['hình chữ nhật',[['📕','quyển sách'],['🚪','cánh cửa'],['📱','điện thoại'],['✉️','phong bì']]],
  ['hình tam giác',[['🍕','miếng pi-da'],['📐','ê ke'],['⛺','cái lều']]]];
const LOAI=[['quả',[['🍎','táo'],['🍌','chuối'],['🍇','nho'],['🍊','cam'],['🍓','dâu'],['🍉','dưa hấu']]],
  ['con vật',[['🐶','chó'],['🐱','mèo'],['🐰','thỏ'],['🐷','lợn'],['🐮','bò'],['🐔','gà']]],
  ['xe',[['🚗','ô tô'],['🚌','xe buýt'],['🚲','xe đạp'],['🚚','xe tải'],['🚒','xe cứu hoả']]],
  ['đồ dùng học tập',[['✏️','bút chì'],['📕','sách'],['📏','thước kẻ'],['🎒','cặp sách'],['✂️','kéo']]],
  ['quần áo',[['👕','áo'],['👖','quần'],['👗','váy'],['🧦','tất'],['🧢','mũ']]]];
const BOQL=[['🍎','🍌','🍇'],['🐶','🐱','🐰'],['⭐','🌙','☁️'],['🚗','🚌','🚲'],['🌸','🍃','🍄']];
const THU=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];

/* ---------- 29 chữ cái ----------
   doc: cách đọc âm (bờ, cờ…); TU: từ quen thuộc kèm hình. Âm đầu của mỗi từ đúng là chữ cái đó (không lấy ch, th, nh…),
   với nguyên âm thì chữ cái đó là âm chính của tiếng. Các chữ đọc giống nhau khi nghe (c – k – q, s – x, d – r, i – y) không làm phương án nhiễu cho nhau. */
const DOC={a:'a','ă':'á','â':'ớ',b:'bờ',c:'cờ',d:'dờ','đ':'đờ',e:'e','ê':'ê',g:'gờ',h:'hờ',i:'i',k:'ca',l:'lờ',m:'mờ',n:'nờ',o:'o','ô':'ô','ơ':'ơ',p:'pờ',q:'cu',r:'rờ',s:'sờ',t:'tờ',u:'u','ư':'ư',v:'vờ',x:'xờ',y:'i dài'};
const HINHTU={'bò':'🐄','cỏ':'🌿','thỏ':'🐇','chó':'🐕','ô':'☂️','hổ':'🐅','tôm':'🦐','ngô':'🌽','bơ':'🥑','cờ':'🚩','nơ':'🎀','lợn':'🐖','cá':'🐟','gà':'🐔','lá':'🍃','bà':'👵',
  'khăn':'🧣','rắn':'🐍','trăng':'🌙','mắt':'👁️','gấu':'🐻','nấm':'🍄','sâu':'🐛','cây':'🌳','xe':'🚗','kem':'🍦','bé':'👶','mẹ':'👩','dê':'🐐','lê':'🍐','ghế':'🪑','ếch':'🐸',
  'mũ':'🧢','cú':'🦉','bút':'✏️','thư':'✉️','sư tử':'🦁','trứng':'🥚','rừng':'🌲','khỉ':'🐒','chim':'🐦','bí':'🎃','mì':'🍜','bóng':'⚽','bánh':'🍪','bướm':'🦋',
  'cua':'🦀','cáo':'🦊','cam':'🍊','dưa':'🍉','dao':'🔪','dế':'🦗','đèn':'💡','đàn':'🎸','đào':'🍑','đồng hồ':'🕐','găng tay':'🧤','hoa':'🌸','hộp':'📦','hươu':'🦌',
  'kẹo':'🍬','kéo':'✂️','kiến':'🐜','kính':'👓','lửa':'🔥','lúa':'🌾','mèo':'🐈','mưa':'🌧️','mây':'☁️','núi':'⛰️','nón':'👒','nến':'🕯️','pin':'🔋','quần':'👖','quà':'🎁',
  'rùa':'🐢','rổ':'🧺','rồng':'🐉','sao':'⭐','sách':'📕','sữa':'🥛','sóc':'🐿️','táo':'🍎','tai':'👂','tay':'✋','tàu':'🚂','voi':'🐘','vịt':'🦆','ví':'👛','váy':'👗','vở':'📓',
  'xoài':'🥭','xương':'🦴','xúc xắc':'🎲'};
const TU={o:['bò','cỏ','thỏ','chó'],'ô':['ô','hổ','tôm','ngô'],'ơ':['bơ','cờ','nơ','lợn'],a:['cá','gà','lá','bà'],'ă':['khăn','rắn','trăng','mắt'],'â':['gấu','nấm','sâu','cây'],
  e:['xe','kem','bé','mẹ'],'ê':['dê','lê','ghế','ếch'],u:['mũ','cú','bút'],'ư':['thư','sư tử','trứng','rừng'],i:['khỉ','chim','bí','mì'],
  b:['bò','bóng','bánh','bướm','bé'],c:['cá','cua','cáo','cam','cây'],d:['dê','dưa','dao','dế'],'đ':['đèn','đàn','đào','đồng hồ'],g:['gà','gấu','găng tay'],h:['hổ','hoa','hộp','hươu'],
  k:['kem','kẹo','kéo','kiến','kính'],l:['lá','lê','lợn','lửa','lúa'],m:['mèo','mẹ','mưa','mũ','mây'],n:['nơ','nấm','núi','nón','nến'],p:['pin'],q:['quần','quà'],
  r:['rùa','rắn','rổ','rồng'],s:['sao','sách','sữa','sóc','sư tử'],t:['táo','tôm','tai','tay','tàu'],v:['voi','vịt','ví','váy','vở'],x:['xe','xoài','xương','xúc xắc']};
const NGUYEN=[['a','ă','â'],['e','ê'],['o','ô','ơ'],['u','ư'],['i','y']];
const NGHE=[['c','k','q'],['s','x'],['d','r'],['i','y']];
const GIONG={o:['ô','ơ','a','c'],'ô':['o','ơ','â'],'ơ':['o','ô','ư'],a:['ă','â','o'],'ă':['a','â'],'â':['a','ă','ô'],e:['ê','c','o'],'ê':['e','â'],u:['ư','n','v'],'ư':['u','ơ'],i:['l','t','y'],
  t:['l','i','h'],c:['o','e','x'],b:['d','đ','p'],d:['b','đ','q'],'đ':['d','b'],l:['i','t','h'],m:['n','u'],n:['m','u','h'],h:['n','k','l'],k:['h','x','t'],p:['q','b','d'],q:['p','g','d'],
  g:['q','y','p'],y:['g','v','u'],s:['x','c'],x:['s','k','v'],v:['r','y','u'],r:['v','n','s']};
const NET_CHU={'ô':'Chữ ô là chữ o đội thêm chiếc mũ.','ơ':'Chữ ơ là chữ o có thêm cái râu.','ă':'Chữ ă là chữ a có dấu cong ngửa ở trên.','â':'Chữ â là chữ a đội thêm chiếc mũ.','ê':'Chữ ê là chữ e đội thêm chiếc mũ.',
  'ư':'Chữ ư là chữ u có thêm cái râu.','đ':'Chữ đ là chữ d có thêm một gạch ngang.',b:'Chữ b có nét thẳng cao, bụng quay sang phải.',d:'Chữ d có nét thẳng cao, bụng quay sang trái.',
  p:'Chữ p có nét thẳng kéo xuống dưới, bụng quay sang phải.',q:'Chữ q có nét thẳng kéo xuống dưới, bụng quay sang trái.',m:'Chữ m có hai cái bướu, chữ n chỉ có một.',n:'Chữ n có một cái bướu, chữ m có hai.',
  i:'Chữ i thấp, có một dấu chấm ở trên.',l:'Chữ l là một nét thẳng cao, không có dấu chấm.',t:'Chữ t có một gạch ngang cắt qua nét thẳng.'};
/* bỏ dấu thanh, giữ nguyên ă â ê ô ơ ư đ */
const boThanh=s=>String(s).normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g,'').normalize('NFC');
const nhom=(ds,c)=>ds.find(g=>g.indexOf(c)>=0)||[c];
const laNguyen=c=>NGUYEN.some(g=>g.indexOf(c)>=0);
/* từ này có làm phương án nhiễu được cho chữ c không: nguyên âm thì tiếng không được chứa chữ nào cùng họ, phụ âm thì chữ đầu không được nghe giống */
function nhieuDuoc(tu,c){const t=boThanh(tu);
  if(laNguyen(c))return !nhom(NGUYEN,c).some(x=>t.indexOf(x)>=0);
  return nhom(NGHE,c).indexOf(t.charAt(0))<0&&t.charAt(0)!==c}
const tatCaTu=Object.keys(HINHTU);
const the=tu=>HINHTU[tu]+' '+tu;

M.them({
  /* đếm một loại đồ vật */
  v_dem(p){const lo=p.min||1,hi=p.max||5,n=ri(lo,hi),v=pick(VAT),q='Có mấy '+v[1]+'?';
    return {q:q,say:q,opts:soGan(n,1,Math.max(hi,5)+1),vis:hang(Array(n).fill(v[0])),ex:'Đếm lần lượt: '+lietKe(n)+'. Có '+n+' '+v[1]+'.',tag:'Đếm'}},
  /* hai loại lẫn vào nhau, chỉ đếm một loại */
  v_dem2(p){const hi=p.max||5,v=hai(),a=ri(1,hi),b=ri(1,Math.min(hi,9-a)),ds=shuffle(Array(a).fill(v[0][0]).concat(Array(b).fill(v[1][0]))),q='Có mấy '+v[0][1]+'?';
    return {q:q,say:'Chỉ đếm '+v[0][2]+' thôi nhé. '+q,opts:soGan(a,1,9,[b,a+b]),vis:hang(ds),ex:'Chỉ đếm '+v[0][2]+', không đếm '+v[1][2]+'. Có '+a+' '+v[0][1]+'.',tag:'Đếm'}},
  /* chọn nhóm có đúng số lượng */
  v_nhom(p){const hi=p.max||5,n=ri(p.min||1,hi),v=pick(VAT),khac=shuffle([1,2,3,4,5,6].filter(x=>x!==n&&x<=hi+1&&Math.abs(x-n)<=2)).slice(0,2);
    return {q:'Nhóm nào có '+n+' '+v[1]+'?',say:'Nhóm nào có '+DEM[n]+' '+v[1]+'?',opts:[n].concat(khac).map(k=>v[0].repeat(k)),ex:'Đếm từng nhóm. Nhóm đúng có '+n+' '+v[1]+'.',tag:'Đếm'}},
  /* số còn thiếu trong dãy đếm xuôi, hoặc số đứng ngay sau */
  v_so_ke(p){const hi=p.max||10;
    if(ri(0,2)===0){const a=ri(1,hi-1);return {q:'Số nào đứng ngay sau số '+a+'?',say:'Số nào đứng ngay sau số '+DEM[a]+'?',opts:soGan(a+1,1,hi,[a-1]),vis:oSo([a,'?']),ex:'Đếm tiếp: '+a+', rồi đến '+(a+1)+'.',tag:'Dãy số'}}
    const dai=4,s=ri(1,hi-dai+1),k=ri(1,dai-1),ds=Array.from({length:dai},(_,i)=>s+i),ans=ds[k];
    return {q:'Số nào còn thiếu?',say:'Đếm lần lượt xem số nào còn thiếu.',opts:soGan(ans,1,hi),vis:oSo(ds.map((v,i)=>i===k?'?':v)),ex:'Đếm lần lượt: '+ds.join(', ')+'.',tag:'Dãy số'}},
  /* nhiều hơn, ít hơn, bằng nhau */
  v_nhieu(){const v=hai(),bang=ri(0,4)===0,a=ri(1,6),b=bang?a:pick([1,2,3,4,5,6].filter(x=>x!==a)),hon=ri(0,1),A=cap(v[0][2]),B=cap(v[1][2]);
    const dung=bang?'Bằng nhau':(a>b)===!!hon?A:B,q='Bên nào '+(hon?'nhiều':'ít')+' hơn?';
    return {q:q,say:'Hàng trên là '+v[0][2]+', hàng dưới là '+v[1][2]+'. '+q,opts:[dung].concat([A,B,'Bằng nhau'].filter(x=>x!==dung)),vis:haiHang(v[0][0],a,v[1][0],b),
      ex:bang?'Mỗi bên đều có '+a+'. Hai bên bằng nhau.':A+' có '+a+', '+v[1][2]+' có '+b+'. '+Math.max(a,b)+' nhiều hơn '+Math.min(a,b)+'.',tag:'Nhiều hơn, ít hơn'}},
  /* thêm vào */
  v_gop(p){const hi=p.max||5,a=ri(1,hi-1),b=ri(1,Math.min(3,hi-a)),v=pick(VAT),q='Có '+a+' '+v[1]+', thêm '+b+' '+v[1]+' nữa. Có tất cả mấy '+v[1]+'?';
    return {q:q,say:'Có '+DEM[a]+' '+v[1]+', thêm '+DEM[b]+' '+v[1]+' nữa. Có tất cả mấy '+v[1]+'?',opts:soGan(a+b,1,hi+1,[a,b]),vis:gop(v[0],a,b),ex:a+' thêm '+b+' là '+(a+b)+'.',tag:'Thêm vào'}},
  /* bớt đi */
  v_bot(p){const hi=p.max||5,n=ri(2,hi),b=ri(1,Math.min(3,n-1)),v=pick(VAT),mo=Array.from({length:b},(_,i)=>n-1-i),q='Có '+n+' '+v[1]+', bớt đi '+b+'. Còn lại mấy '+v[1]+'?';
    return {q:q,say:'Có '+DEM[n]+' '+v[1]+', bớt đi '+DEM[b]+'. Còn lại mấy '+v[1]+'?',opts:soGan(n-b,0,hi,[n,b]),vis:hang(Array(n).fill(v[0]),{mo:mo,nhan:'Một số hình đã bị gạch đi'}),ex:n+' bớt '+b+' còn '+(n-b)+'.',tag:'Bớt đi'}},
  /* màu sắc: chọn chấm tròn đúng màu, hoặc chọn vật có màu đó */
  v_mau(p){
    if(p.vat){const ten=pick(Object.keys(VATMAU)),dung=pick(VATMAU[ten]),sai=shuffle(Object.keys(VATMAU).filter(k=>k!==ten)).slice(0,2).map(k=>pick(VATMAU[k])),ds=[dung].concat(sai);
      return {q:'Hình nào có màu '+ten+'?',say:'Hình nào có màu '+ten+': '+hayLa(shuffle(ds.map(x=>x[1])))+'?',opts:ds.map(x=>x[0]+' '+x[1]),ex:cap(dung[1])+' có màu '+ten+'.',tag:'Màu sắc'}}
    const m=shuffle(MAU).slice(0,3),q='Chấm tròn nào màu '+m[0][0]+'?';
    return {q:q,say:q,opts:m.map(x=>x[1]),ex:'Đây là màu '+m[0][0]+': '+m[0][1],tag:'Màu sắc'}},
  /* nhận ra hình trong ba hình đánh số */
  v_hinh(){const ds=shuffle([0,1,2,3]).slice(0,3),k=ri(0,2),mau=shuffle(TO),q='Hình nào là '+HINH[ds[k]][0]+'?';
    return {q:q,say:q+' Hình số mấy?',opts:[k+1].concat([1,2,3].filter(x=>x!==k+1)).map(String),vis:oChon(ds.map((h,i)=>(cx,cy)=>HINH[h][1](cx,cy,mau[i]))),ex:'Hình số '+(k+1)+' là '+HINH[ds[k]][0]+'.',tag:'Hình'}},
  /* đếm một loại hình trong nhiều hình */
  v_dem_hinh(){const h=ri(0,3),n=ri(1,4),khac=[0,1,2,3].filter(x=>x!==h),ds=shuffle(Array(n).fill(h).concat(Array.from({length:ri(1,3)},()=>pick(khac)))),st=84;let s='';
    ds.forEach((x,i)=>{s+=HINH[x][1](i*st+st/2,38,TO[x])});const q='Có mấy '+HINH[h][0]+'?';
    return {q:q,say:q,opts:soGan(n,1,5,[ds.length]),vis:M.svg(ds.length*st,76,s,'Nhiều hình xếp thành một hàng',Math.round(ds.length*st*1.05)),ex:'Chỉ đếm '+HINH[h][0]+'. Có '+n+' hình.',tag:'Hình'}},
  /* đồ vật có dạng hình gì */
  v_hinh_vat(){const g=shuffle(VATHINH),ds=g.map(x=>pick(x[1])),thu=shuffle([0,1,2]),k=thu.indexOf(0),q='Vật nào có dạng '+g[0][0]+'?';
    return {q:q,say:q+' Vật số mấy?',opts:[k+1].concat([1,2,3].filter(x=>x!==k+1)).map(String),vis:oChon(thu.map(i=>oEmoji(ds[i][0]))),ex:cap(ds[0][1])+' có dạng '+g[0][0]+'.',tag:'Hình'}},
  /* to nhất, nhỏ nhất */
  v_to_nho(){const v=pick(VAT),co=shuffle([22,36,54]),to=ri(0,1),k=co.indexOf(to?54:22),q=cap(v[1])+' nào '+(to?'to':'nhỏ')+' nhất?';
    return {q:q,say:q+' Số mấy?',opts:[k+1].concat([1,2,3].filter(x=>x!==k+1)).map(String),vis:oChon(co.map(c=>oEmoji(v[0],c))),ex:cap(v[1])+' số '+(k+1)+' '+(to?'to':'nhỏ')+' nhất.',tag:'To – nhỏ'}},
  /* dài nhất, ngắn nhất: ba băng giấy đánh số */
  v_dai(){const dai=shuffle([70,125,180]),d=ri(0,1),k=dai.indexOf(d?180:70);let s='';
    dai.forEach((w,i)=>{const y=6+i*40;s+=huyHieu(18,y+14,i+1)+'<rect x="42" y="'+y+'" width="'+w+'" height="28" rx="6" fill="'+TO[i]+'"'+NET+'/>'});
    const q='Băng giấy nào '+(d?'dài':'ngắn')+' nhất?';
    return {q:q,say:q+' Băng số mấy?',opts:[k+1].concat([1,2,3].filter(x=>x!==k+1)).map(String),vis:M.svg(230,124,s,'Ba băng giấy được đánh số 1, 2, 3',300),ex:'Băng giấy số '+(k+1)+' '+(d?'dài':'ngắn')+' nhất.',tag:'Dài – ngắn'}},
  /* cao nhất, thấp nhất: ba toà tháp */
  v_cao(){const cao=shuffle([40,72,104]),c=ri(0,1),k=cao.indexOf(c?104:40);
    const q='Tháp nào '+(c?'cao':'thấp')+' nhất?';
    return {q:q,say:q+' Tháp số mấy?',opts:[k+1].concat([1,2,3].filter(x=>x!==k+1)).map(String),
      vis:oChon(cao.map((h,i)=>(cx,cy)=>'<rect x="'+(cx-17)+'" y="'+(cy+56-h)+'" width="34" height="'+h+'" rx="4" fill="'+TO[i]+'"'+NET+'/>'),{h:120,nhan:'Ba toà tháp được đánh số 1, 2, 3'}),ex:'Tháp số '+(k+1)+' '+(c?'cao':'thấp')+' nhất.',tag:'Cao – thấp'}},
  /* tìm hình khác loại */
  v_khac(){const g=shuffle(LOAI),ba=shuffle(g[0][1]).slice(0,3),la=pick(g[1][1].filter(x=>!g[0][1].some(y=>y[0]===x[0]))),k=ri(0,3),ds=ba.slice();ds.splice(k,0,la);
    return {q:'Hình nào khác loại?',say:'Có một hình khác loại với ba hình còn lại. Đó là hình số mấy?',opts:[k+1].concat([1,2,3,4].filter(x=>x!==k+1)).map(String),vis:oChon(ds.map(x=>oEmoji(x[0])),{w:80,to:1.2}),
      ex:cap(ba.map(x=>x[1]).join(', '))+' đều là '+g[0][0]+'. '+cap(la[1])+' là '+g[1][0]+'.',tag:'Khác loại'}},
  /* quy luật lặp lại bằng hình quen thuộc */
  v_quy_luat(){const bo=pick(BOQL),m=pick([[0,1],[0,0,1],[0,1,1],[0,1,2]]),L=m.length,n=2*L+ri(1,L),fs=30,st=fs+10;let tren='';
    for(let i=0;i<n;i++)tren+=chu(6+i*st+st/2,fs+2,fs,bo[m[i%L]]);
    tren+='<rect x="'+(8+n*st)+'" y="2" width="'+(st-4)+'" height="'+(fs+10)+'" rx="8" fill="#fff7d6" stroke="#b91c1c" stroke-width="2" stroke-dasharray="5 3"/><text x="'+(6+n*st+st/2)+'" y="'+(fs-1)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#b91c1c">?</text>';
    const dung=m[n%L],thu=shuffle([0,1,2]),k=thu.indexOf(dung),W=Math.max((n+1)*st+12,3*92);
    return {q:'Hình nào đứng tiếp theo?',say:'Các hình xếp theo quy luật lặp lại. Hình nào đứng tiếp theo? Hình số mấy?',opts:[k+1].concat([1,2,3].filter(x=>x!==k+1)).map(String),
      vis:M.svg(W,fs+18+130,tren+'<g transform="translate('+((W-3*92)/2)+' '+(fs+18)+')">'+thu.map((t,i)=>'<rect x="'+(i*92+4)+'" y="4" width="84" height="80" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>'+chu(i*92+46,60,42,bo[t])+huyHieu(i*92+46,106,i+1)).join('')+'</g>','Một dãy hình lặp lại và ba hình được đánh số để chọn',Math.round(W*1.2)),
      ex:'Nhóm '+m.map(i=>bo[i]).join(' ')+' cứ lặp lại mãi.',tag:'Quy luật'}},
  /* trên – dưới: hai tranh đánh số */
  v_tren_duoi(){const v=pick([['⚽','quả bóng'],['🐱','chú mèo'],['📕','quyển sách'],['🍎','quả táo']]),tren=ri(0,1),thu=shuffle([1,0]),k=thu.indexOf(tren);
    const ban=(cx,cy,o)=>'<rect x="'+(cx-42)+'" y="'+(cy-4)+'" width="84" height="10" rx="3" fill="#b45309"/><rect x="'+(cx-36)+'" y="'+(cy+6)+'" width="8" height="40" fill="#92400e"/><rect x="'+(cx+28)+'" y="'+(cy+6)+'" width="8" height="40" fill="#92400e"/>'+chu(cx,o?cy-10:cy+42,32,v[0]);
    const q='Tranh nào có '+v[1]+' ở '+(tren?'trên':'dưới')+' bàn?';
    return {q:q,say:q+' Tranh số mấy?',opts:[String(k+1),String(2-k)],vis:oChon(thu.map(o=>(cx,cy)=>ban(cx,cy,o)),{w:120,h:116,nhan:'Hai tranh có một cái bàn, được đánh số 1 và 2'}),ex:'Ở tranh số '+(k+1)+', '+v[1]+' nằm '+(tren?'trên mặt bàn':'dưới gầm bàn')+'.',tag:'Trên – dưới'}},
  /* trong – ngoài */
  v_trong_ngoai(){const v=pick([['🐱','chú mèo'],['🐶','chú chó'],['⚽','quả bóng'],['🐰','bạn thỏ']]),trong=ri(0,1),thu=shuffle([1,0]),k=thu.indexOf(trong);
    const hop=(cx,cy,o)=>'<path d="M'+(cx-10)+' '+(cy-16)+'V'+(cy+34)+'H'+(cx+48)+'V'+(cy-16)+'" fill="#fde68a" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/>'+chu(o?cx+19:cx-36,cy+26,o?34:30,v[0]);
    const q='Tranh nào có '+v[1]+' ở '+(trong?'trong':'ngoài')+' hộp?';
    return {q:q,say:q+' Tranh số mấy?',opts:[String(k+1),String(2-k)],vis:oChon(thu.map(o=>(cx,cy)=>hop(cx,cy,o)),{w:130,h:100,nhan:'Hai tranh có một cái hộp, được đánh số 1 và 2'}),ex:'Ở tranh số '+(k+1)+', '+v[1]+' ở '+(trong?'trong':'ngoài')+' hộp.',tag:'Trong – ngoài'}},
  /* bên trái, bên phải, ở giữa */
  v_trai_phai(){const ds=shuffle(LOAI[1][1]).slice(0,3),k=ri(0,2),cho=['bên trái','ở giữa','bên phải'][k],q='Con vật nào ở '+(k===1?'giữa':cho)+'?';
    return {q:q,say:q+' Con số mấy?',opts:[k+1].concat([1,2,3].filter(x=>x!==k+1)).map(String),vis:oChon(ds.map(x=>oEmoji(x[0]))),ex:cap(ds[k][1])+' đứng '+cho+'.',tag:'Trái – phải'}},
  /* thứ trong tuần: không có lời đọc riêng, sổ tay tự đọc cả ba lựa chọn */
  v_thu(){const i=ri(0,5),sau=ri(0,1),hoi=sau?i:i+1,dung=sau?i+1:i,ten=hoi===6?'Chủ nhật':'thứ'+THU[hoi].slice(3);
    return {q:(sau?'Sau ':'Trước ')+ten+' là thứ mấy?',opts:[dung,(dung+2)%7,(dung+4)%7].map(x=>THU[x]),ex:'Một tuần: '+THU.join(', ')+'.',tag:'Thứ trong tuần'}},
  /* nhận mặt chữ */
  v_chu(p){const c=pick(p.bo),khac=shuffle(p.bo.filter(x=>x!==c).concat(GIONG[c]).filter((x,i,a)=>a.indexOf(x)===i)).slice(0,2);
    return {q:'Đâu là chữ «'+c+'»?',say:'Đâu là chữ '+DOC[c]+'?',opts:[c].concat(khac),ex:NET_CHU[c]||'Đây là chữ «'+c+'», đọc là «'+DOC[c]+'».',tag:'Nhận mặt chữ'}},
  /* chữ in hoa và chữ in thường */
  v_chu_hoa(p){const c=pick(p.bo),khac=shuffle(p.bo.filter(x=>x!==c).concat(GIONG[c]).filter((x,i,a)=>a.indexOf(x)===i)).slice(0,2),nguoc=ri(0,1),H=x=>x.toUpperCase();
    return nguoc?{q:'Chữ thường của chữ «'+H(c)+'» là chữ nào?',say:'Chữ in thường của chữ '+DOC[c]+' in hoa là chữ nào?',opts:[c].concat(khac),ex:'«'+H(c)+'» là chữ in hoa, «'+c+'» là chữ in thường.',tag:'Chữ in hoa'}:
      {q:'Chữ in hoa của chữ «'+c+'» là chữ nào?',say:'Chữ in hoa của chữ '+DOC[c]+' là chữ nào?',opts:[c].concat(khac).map(H),ex:'«'+c+'» là chữ in thường, «'+H(c)+'» là chữ in hoa.',tag:'Chữ in hoa'}},
  /* nghe tiếng, tìm chữ: tiếng nào có âm này, hoặc tiếng này bắt đầu bằng chữ nào */
  v_am(p){const co=p.bo.filter(c=>TU[c]),c=pick(co),tu=pick(TU[c]),ng=laNguyen(c);
    if(!ng&&ri(0,1)){const khac=shuffle(Object.keys(TU).filter(x=>!laNguyen(x)&&x!==c&&nhom(NGHE,c).indexOf(x)<0)).slice(0,2);
      return {q:'Tiếng «'+tu+'» bắt đầu bằng chữ nào?',say:'Tiếng '+tu+' bắt đầu bằng chữ nào?',opts:[c].concat(khac),vis:'<div class="emo" style="font-size:64px;line-height:1.2">'+HINHTU[tu]+'</div>',ex:'«'+cap(tu)+'» bắt đầu bằng âm «'+DOC[c]+'», viết là chữ «'+c+'».',tag:'Âm đầu'}}
    const sai=shuffle(tatCaTu.filter(x=>nhieuDuoc(x,c)&&HINHTU[x]!==HINHTU[tu])).slice(0,2),ds=[tu].concat(sai);
    return {q:ng?'Tiếng nào có âm «'+c+'»?':'Tiếng nào bắt đầu bằng chữ «'+c+'»?',say:(ng?'Tiếng nào có âm '+DOC[c]:'Tiếng nào bắt đầu bằng âm '+DOC[c])+': '+hayLa(shuffle(ds))+'?',opts:ds.map(the),
      ex:ng?'«'+cap(tu)+'» có âm «'+c+'».':'«'+cap(tu)+'» bắt đầu bằng âm «'+DOC[c]+'».',tag:ng?'Tìm âm':'Âm đầu'}}
});
/* hình cho thẻ ghi nhớ */
Object.assign(M.VE,{
  vl_hang:(ds,o)=>hang(ds,o),
  vl_haihang:haiHang,
  vl_so:oSo,
  vl_hinh:()=>oChon(HINH.map((h,i)=>(cx,cy)=>h[1](cx,cy,TO[i])),{nhan:'Hình tròn, hình vuông, hình tam giác, hình chữ nhật'}),
  vl_gop:gop
});
M.VL1={DOC:DOC,TU:TU,HINHTU:HINHTU,NGUYEN:NGUYEN,NGHE:NGHE,GIONG:GIONG,MAU:MAU,THU:THU,VAT:VAT,VATMAU:VATMAU,VATHINH:VATHINH,LOAI:LOAI,boThanh:boThanh,nhieuDuoc:nhieuDuoc};
})(window.MRGen);
