/* Oli – LÕI của hệ thống nhiệm vụ và thúc đẩy trong bản gộp: điểm XP, mục tiêu ngày, chuỗi ngày học và khiên giữ chuỗi,
   ba nhiệm vụ mỗi ngày và rương, ngọc, cấp độ, huy hiệu, cửa hàng, xếp hạng tuần trong nhà, lời nhắc của Oli.
   Tệp này chỉ tính toán trên một đối tượng trạng thái (mỗi bé một cái, lưu ở khoá «oli» trong ngăn riêng của bé) và không đụng tới trang,
   nên chạy được cả trong Node: tools/test-oli.js mô phỏng nhiều ngày để kiểm. Phần giao diện ở oli-ui.js.
   Chủ ý KHÔNG có: tim hay năng lượng chặn việc học, lời nhắc gây áy náy, bảng xếp hạng với người lạ. */
(function(root){
'use strict';
const NGAY=864e5;
const dIdx=t=>Math.floor((t-new Date(t).getTimezoneOffset()*6e4)/NGAY);          // số thứ tự ngày theo giờ máy
const dStr=i=>{const d=new Date(i*NGAY);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')};
const wIdx=i=>Math.floor((i+3)/7);                                               // tuần tính từ thứ Hai
const thu=i=>((i+4)%7+7)%7;                                                      // 0 = Chủ nhật
const int=(x,a,b)=>{x=Math.floor(+x);return isFinite(x)?Math.min(b,Math.max(a,x)):a};
/* ---------- bảng số ---------- */
const MUC=[[20,'Nhẹ nhàng','1 – 2 bài mỗi ngày'],[40,'Đều đặn','2 – 3 bài mỗi ngày'],[60,'Chăm chỉ','3 – 5 bài mỗi ngày'],[100,'Siêu sao','5 – 7 bài mỗi ngày']];
const CAP=['Hạt giống','Nảy mầm','Mầm non','Lá biếc','Chồi xanh','Cây con','Cây xanh','Trổ hoa','Kết trái','Cây cao bóng cả'];
const xpCap=L=>25*L*(L-1);                                                       // XP cần có để lên cấp L
const capCua=xp=>{let L=1;while(xpCap(L+1)<=xp)L++;return L};
const tenCap=L=>L<=CAP.length?CAP[L-1]:'Cổ thụ '+(L-CAP.length);
/* XP một lượt luyện: 5 điểm công + tối đa 12 điểm theo số câu đúng + 5 nếu đúng hết + 5 nếu là bài mới; làm lại cùng một bài quá 2 lần trong ngày chỉ còn 3 */
const xpBai=(r,n,cu,lan)=>lan>2?3:5+Math.round(12*r/Math.max(1,n))+(r===n?5:0)+(cu?0:5);
const NV={
  xp:{e:'⚡',t:n=>'Kiếm '+n+' XP',v:d=>d.xp},
  bai:{e:'📚',t:n=>'Làm xong '+n+' bài luyện tập',v:d=>d.n},
  dich:{e:'🎯',t:n=>'Đúng hết mọi câu ở '+n+' bài',v:d=>d.perf},
  sao:{e:'⭐',t:n=>'Đạt 3 sao ở '+n+' bài',v:d=>d.s3},
  mon:{e:'🧭',t:n=>'Học '+n+' sổ tay khác nhau',v:d=>Object.keys(d.so).length},
  lien:{e:'✨',t:n=>'Trả lời đúng '+n+' câu liên tiếp',v:d=>d.combo},
  mr:{e:'🏝️',t:()=>'Học 1 bài ở Đảo Mở rộng',v:d=>d.mr},
  on:{e:'🔁',t:()=>'Ôn lại 1 bài đã học từ 3 ngày trước',v:d=>d.on},
  len:{e:'📈',t:()=>'Luyện lại và nâng sao 1 bài',v:d=>d.up}
};
const ACH=[
  {id:'lua',e:'🔥',t:'Giữ lửa',m:'ngày học liên tiếp',moc:[3,7,14,30,60,100,200,365],v:s=>s.st.best},
  {id:'xp',e:'⚡',t:'Nhà thông thái',m:'điểm XP',moc:[100,500,1000,2500,5000,10000,20000],v:s=>s.xp},
  {id:'bai',e:'📚',t:'Chăm chỉ',m:'bài luyện tập đã làm xong',moc:[5,25,50,100,250,500,1000],v:s=>s.tot.n},
  {id:'dich',e:'🎯',t:'Trúng đích',m:'bài đúng hết mọi câu',moc:[1,10,25,50,100,250],v:s=>s.tot.perf},
  {id:'len',e:'📈',t:'Vượt chính mình',m:'lần luyện lại và nâng sao',moc:[1,5,15,30,60],v:s=>s.tot.up},
  {id:'nv',e:'📝',t:'Thợ săn nhiệm vụ',m:'nhiệm vụ đã hoàn thành',moc:[3,15,50,100,300,600],v:s=>s.tot.q},
  {id:'ruong',e:'🎁',t:'Kho báu',m:'rương đã mở',moc:[1,5,15,30,60,120],v:s=>s.tot.chest},
  {id:'so',e:'🧭',t:'Nhà thám hiểm',m:'sổ tay đã học',moc:[2,4,8,12,20,30],v:s=>Object.keys(s.so).length},
  {id:'lien',e:'✨',t:'Liền một mạch',m:'câu đúng liên tiếp',moc:[5,10,20,30,50],v:s=>s.tot.combo},
  {id:'hen',e:'✅',t:'Đúng hẹn',m:'ngày đạt mục tiêu',moc:[1,7,20,50,100,200],v:s=>s.tot.goal},
  {id:'vd',e:'👑',t:'Vô địch tuần',m:'tuần đứng đầu nhà mình',moc:[1,4,10,25],v:s=>s.tot.vd}
];
const VAT=[['🐬',30,'Cá heo'],['🦋',30,'Bướm'],['🐙',30,'Bạch tuộc'],['🐨',40,'Gấu túi'],['🦒',40,'Hươu cao cổ'],['🐝',40,'Ong'],['🦉',50,'Cú mèo'],['🐳',50,'Cá voi'],['🦜',50,'Vẹt'],['🦖',60,'Khủng long'],['🦄',70,'Kì lân'],['🐉',80,'Rồng']];
const HANG=[{id:'khien',loai:'khien',e:'🛡️',t:'Khiên giữ chuỗi',m:'Lỡ nghỉ một ngày, chuỗi vẫn còn. Giữ được nhiều nhất 2 cái.',gia:40}]
  .concat(VAT.map(x=>({id:'a:'+x[0],loai:'vat',e:x[0],t:x[2],m:'Con vật mới cho hồ sơ. Mua rồi thì chọn ở trang Hồ sơ.',gia:x[1]})),
  [{id:'k:vang',loai:'khung',e:'🟡',t:'Khung vàng',m:'Viền vàng quanh con vật của em.',gia:60},{id:'k:sao',loai:'khung',e:'⭐',t:'Khung sao',m:'Viền lấp lánh.',gia:80},
   {id:'k:cauvong',loai:'khung',e:'🌈',t:'Khung cầu vồng',m:'Viền bảy sắc.',gia:100},{id:'k:lua',loai:'khung',e:'🔥',t:'Khung lửa',m:'Viền rực như ngọn lửa của chuỗi.',gia:120}]);
const hang=id=>HANG.find(h=>h.id===id)||null;
/* ---------- trạng thái ---------- */
const moi=()=>({v:1,xp:0,gem:0,goal:40,st:{n:0,best:0,den:-9,hoc:-9,fz:1,ng:[],bg:[],mat:0,vua:0},day:null,wk:{w:-1,xp:0},hist:[],
  tot:{n:0,perf:0,up:0,q:0,chest:0,goal:0,combo:0,vd:0},ach:{},inv:[],khung:'',bai:{},so:{},tb:{}});
/* Ép mọi thứ đọc từ bộ nhớ (hay từ tệp sao lưu) về đúng khuôn: chỉ số nguyên trong khoảng cho phép, chỉ khoá và món hàng đã biết. */
function sach(o){const s=moi();if(!o||typeof o!=='object')return s;const g=(x,k)=>x&&typeof x==='object'?x[k]:undefined,ds=a=>(Array.isArray(a)?a:[]).map(x=>int(x,-9,1e6)).filter(x=>x>0).slice(-150);
  s.xp=int(o.xp,0,5e6);s.gem=int(o.gem,0,1e6);s.goal=MUC.some(m=>m[0]===+o.goal)?+o.goal:40;
  if(o.st&&typeof o.st==='object')s.st={n:int(o.st.n,0,1e5),best:int(o.st.best,0,1e5),den:int(o.st.den,-9,1e6),hoc:int(o.st.hoc,-9,1e6),fz:int(o.st.fz,0,2),ng:ds(o.st.ng),bg:ds(o.st.bg),mat:int(o.st.mat,0,1e5),vua:int(o.st.vua,0,2)};
  if(s.st.best<s.st.n)s.st.best=s.st.n;
  s.wk={w:int(g(o.wk,'w'),-1,1e6),xp:int(g(o.wk,'xp'),0,5e6)};
  s.hist=(Array.isArray(o.hist)?o.hist:[]).filter(h=>h&&typeof h==='object').map(h=>({w:int(h.w,0,1e6),xp:int(h.xp,0,5e6)})).slice(-12);
  Object.keys(s.tot).forEach(k=>{s.tot[k]=int(g(o.tot,k),0,1e6)});
  ACH.forEach(a=>{const t=int(g(o.ach,a.id),0,a.moc.length);if(t)s.ach[a.id]=t});
  s.inv=(Array.isArray(o.inv)?o.inv:[]).filter((x,i,a)=>typeof x==='string'&&hang(x)&&hang(x).loai!=='khien'&&a.indexOf(x)===i);
  s.khung=typeof o.khung==='string'&&s.inv.indexOf('k:'+o.khung)>=0?o.khung:'';
  let n=0;if(o.bai&&typeof o.bai==='object')Object.keys(o.bai).forEach(k=>{const v=o.bai[k];if(n<2000&&/^[a-z0-9-]{1,40}#[A-Za-z0-9_-]{1,20}$/.test(k)&&Array.isArray(v)){s.bai[k]=[int(v[0],0,1e6),int(v[1],0,3)];n++}});
  if(o.so&&typeof o.so==='object')Object.keys(o.so).forEach(k=>{if(/^[a-z0-9-]{1,40}$/.test(k))s.so[k]=1});
  const d=o.day;if(d&&typeof d==='object'&&Array.isArray(d.q)){const q=d.q.filter(x=>x&&NV[x.id]).slice(0,3).map(x=>({id:x.id,need:int(x.need,1,500),got:int(x.got,0,500),done:x.done?1:0,gem:int(x.gem,0,20)}));
    if(q.length===3){s.day={d:int(d.d,0,1e6),xp:int(d.xp,0,1e5),n:int(d.n,0,1e4),perf:int(d.perf,0,1e4),s3:int(d.s3,0,1e4),up:int(d.up,0,1e4),on:int(d.on,0,1e4),mr:int(d.mr,0,1e4),combo:int(d.combo,0,1e4),so:{},l:{},q:q,chest:d.chest?1:0,goal:d.goal?1:0};
      if(d.so&&typeof d.so==='object')Object.keys(d.so).forEach(k=>{if(/^[a-z0-9-]{1,40}$/.test(k))s.day.so[k]=1});
      if(d.l&&typeof d.l==='object')Object.keys(d.l).slice(0,300).forEach(k=>{if(/^[a-z0-9-]{1,40}#[A-Za-z0-9_-]{1,20}$/.test(k))s.day.l[k]=int(d.l[k],0,1e3)})}}
  if(o.tb&&typeof o.tb==='object'){['vd','vdXem','hd'].forEach(k=>{if(k in o.tb)s.tb[k]=int(o.tb[k],0,1e6)})}
  return s}
/* số ngẫu nhiên có hạt giống: cùng bé, cùng ngày thì ra cùng bộ nhiệm vụ */
function rngTu(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
  return function(){h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return (h>>>0)/4294967296}}
function taoNV(s,d,ma){const r=rngTu('nv|'+ma+'|'+d),lon=s.goal>=60,ung=[['bai',lon?3:2],['dich',1],['sao',lon?2:1],['mon',2],['lien',lon?8:5],['mr',1]];
  if(Object.keys(s.bai).some(k=>s.bai[k][0]<=d-3))ung.push(['on',1]);
  if(Object.keys(s.bai).some(k=>s.bai[k][1]>0&&s.bai[k][1]<3))ung.push(['len',1]);
  const q=[{id:'xp',need:s.goal>=60?50:s.goal>=40?30:20}];
  while(q.length<3){const i=Math.floor(r()*ung.length),x=ung.splice(i,1)[0];q.push({id:x[0],need:x[1]})}
  return q.map(x=>({id:x.id,need:x.need,got:0,done:0,gem:5}))}
/* Sang ngày mới: xét chuỗi (dùng khiên nếu có ngày bỏ lỡ), sang tuần mới thì chốt bảng xếp hạng, phát ba nhiệm vụ mới.
   ctx: {ma: mã hồ sơ, khac: () => trạng thái các hồ sơ khác trên máy} */
function capNhat(s,now,ctx){const d=dIdx(now);if(s.day&&s.day.d===d)return false;ctx=ctx||{};
  if(s.st.n>0&&s.st.den<d-1){const thieu=d-1-s.st.den;
    if(s.st.fz>=thieu){s.st.fz-=thieu;for(let i=s.st.den+1;i<=d-1;i++)s.st.bg.push(i);s.st.bg=s.st.bg.slice(-150);s.st.vua=thieu;s.st.den=d-1}
    else{s.st.mat=s.st.n;s.st.n=0;s.st.vua=0}}
  const w=wIdx(d);
  if(s.wk.w!==w){if(s.wk.w>=0){const W=s.wk.w,toi=s.wk.xp,khac=(ctx.khac?ctx.khac():[]).map(o=>o.wk&&o.wk.w===W?o.wk.xp:((o.hist||[]).find(h=>h.w===W)||{xp:0}).xp);
      s.hist.push({w:W,xp:toi});s.hist=s.hist.slice(-12);
      if(khac.length&&toi>0&&toi>=Math.max.apply(null,khac)){s.tot.vd++;s.gem+=20;s.tb.vd=W}}
    s.wk={w:w,xp:0}}
  s.day={d:d,xp:0,n:0,perf:0,s3:0,up:0,on:0,mr:0,combo:0,so:{},l:{},q:taoNV(s,d,ctx.ma||''),chest:0,goal:0};
  return true}
/* Chốt nhiệm vụ và rương theo số liệu trong ngày; trả về những thứ vừa đạt */
function chotNV(s,rnd){const d=s.day,ra={nv:[],ruong:null};if(!d)return ra;rnd=rnd||Math.random;
  d.q.forEach(q=>{q.got=Math.min(q.need,NV[q.id].v(d));if(!q.done&&q.got>=q.need){q.done=1;s.gem+=q.gem;s.tot.q++;ra.nv.push(q)}});
  if(!d.chest&&d.q.every(q=>q.done)){const g=10+Math.floor(rnd()*21);let k=0;s.gem+=g;if(s.st.fz<2&&rnd()<.2){s.st.fz++;k=1}d.chest=1;s.tot.chest++;ra.ruong={gem:g,khien:k}}
  return ra}
function xetHuyHieu(s){const ra=[];ACH.forEach(a=>{const v=a.v(s);let t=s.ach[a.id]||0;while(t<a.moc.length&&v>=a.moc[t]){t++;s.gem+=5*t;ra.push({id:a.id,e:a.e,t:a.t,m:a.m,bac:t,moc:a.moc[t-1],gem:5*t})}if(t)s.ach[a.id]=t});return ra}
/* Một lượt luyện tập vừa xong. ev: {k: khoá sổ tay, b: mã bài, r: số câu đúng, n: số câu, st: số sao, cu: số sao trước đó, nhom: nhóm của sổ,
   tro: 1 nếu là một ván trò chơi (không tính là một sổ tay), mini: 1 nếu là lượt ngắn «luyện lại câu sai» (3 XP, giữ chuỗi, không tính thành một bài)} */
function nhan(s,ev,now,ctx,rnd){capNhat(s,now,ctx);const d=s.day,id=ev.k+'#'+ev.b,gem0=s.gem,cap0=capCua(s.xp),b=s.bai[id],mini=!!ev.mini;
  const cu=Math.max(int(ev.cu,0,3),b?b[1]:0),lan=mini?0:(d.l[id]||0)+1,xp=mini?3:xpBai(ev.r,ev.n,cu,lan),ra={xp:xp,lan:lan,mini:mini,chuoi:null,mucTieu:false,cap:null};
  s.xp+=xp;d.xp+=xp;s.wk.xp+=xp;
  if(!mini){d.l[id]=lan;d.n++;s.tot.n++;
    if(ev.r===ev.n){d.perf++;s.tot.perf++}if(ev.st===3)d.s3++;
    if(cu>0&&ev.st>cu){d.up++;s.tot.up++}
    if(b&&b[0]<=d.d-3)d.on++;
    s.bai[id]=[d.d,Math.max(cu,int(ev.st,0,3))];if(!ev.tro){d.so[ev.k]=1;s.so[ev.k]=1}if(ev.nhom==='mo-rong')d.mr++}
  if(s.st.hoc!==d.d){s.st.n=s.st.n>0&&s.st.den>=d.d-1?s.st.n+1:1;s.st.den=s.st.hoc=d.d;if(s.st.n>s.st.best)s.st.best=s.st.n;s.st.ng.push(d.d);s.st.ng=s.st.ng.slice(-150);ra.chuoi={n:s.st.n,sauKhiMat:s.st.mat};s.st.mat=0;s.st.vua=0}
  if(!d.goal&&d.xp>=s.goal){d.goal=1;s.tot.goal++;s.gem+=3;ra.mucTieu=true}
  const c=chotNV(s,rnd);ra.nv=c.nv;ra.ruong=c.ruong;
  const cap=capCua(s.xp);if(cap>cap0){s.gem+=10*(cap-cap0);ra.cap={tu:cap0,den:cap,ten:tenCap(cap)}}
  ra.huyHieu=xetHuyHieu(s);ra.gem=s.gem-gem0;return ra}
/* Một câu vừa trả lời: nối dài hay cắt mạch đúng liên tiếp. chay = mạch hiện tại (trang tự giữ). Trả về mạch mới. */
function cau(s,ok,chay,now,ctx){capNhat(s,now,ctx);chay=ok?chay+1:0;if(chay>s.day.combo)s.day.combo=chay;if(chay>s.tot.combo)s.tot.combo=chay;return chay}
/* Đổi mục tiêu mỗi ngày. Nếu số XP hôm nay đã đủ mức mới thì tính là đạt ngay (mỗi ngày chỉ một lần). */
function doiMuc(s,v,now,ctx){capNhat(s,now,ctx);if(!MUC.some(m=>m[0]===v))return null;const d=s.day,g0=s.gem,ra={mucTieu:false,huyHieu:[]};s.goal=v;
  if(!d.goal&&d.xp>=v){d.goal=1;s.tot.goal++;s.gem+=3;ra.mucTieu=true;ra.huyHieu=xetHuyHieu(s)}ra.gem=s.gem-g0;return ra}
function mua(s,id){const h=hang(id);if(!h)return {loi:'Không có món này.'};if(s.gem<h.gia)return {loi:'Chưa đủ ngọc. Còn thiếu '+(h.gia-s.gem)+' ngọc.'};
  if(h.loai==='khien'){if(s.st.fz>=2)return {loi:'Em đã có đủ 2 khiên rồi.'};s.st.fz++}
  else{if(s.inv.indexOf(id)>=0)return {loi:'Em đã có món này rồi.'};s.inv.push(id)}
  s.gem-=h.gia;return {ok:true,hang:h}}
const coVat=(s,e)=>s.inv.indexOf('a:'+e)>=0;
/* Bé đã học từ trước khi có Oli: dựng trạng thái ban đầu từ nhật kí bài đã làm (XP, số bài, chuỗi đang có) */
function tuNhatKi(nk,now){const s=moi(),d0=dIdx(now),ng={};
  (Array.isArray(nk)?nk:[]).forEach(r=>{if(!Array.isArray(r)||r.length<6)return;const k=String(r[1]),b=String(r[2]);if(!/^[a-z0-9-]{1,40}$/.test(k)||!/^[A-Za-z0-9_-]{1,20}$/.test(b))return;
    const di=dIdx(+r[0]||0),n=int(r[4],1,50),dung=Math.min(n,int(r[3],0,50)),sao=int(r[5],0,3),id=k+'#'+b,cu=s.bai[id]?s.bai[id][1]:0;
    s.xp+=xpBai(dung,n,cu,1);s.tot.n++;if(dung>=n)s.tot.perf++;if(cu>0&&sao>cu)s.tot.up++;s.bai[id]=[di,Math.max(cu,sao)];s.so[k]=1;ng[di]=1});
  s.st.ng=Object.keys(ng).map(Number).sort((a,b)=>a-b).slice(-150);const e=ng[d0]?d0:ng[d0-1]?d0-1:null;
  if(e!==null){let n=0;while(ng[e-n])n++;s.st.n=s.st.best=n;s.st.den=s.st.hoc=e}
  return s}
/* Lời nhắc của Oli trên Tủ sổ tay. x: {ten, gio (0–23), bxh: [{ten, xp, toi}] xếp giảm dần} */
function loiNhac(s,now,x){const d=s.day,st=s.st,ten=x.ten||'em',hoc=st.hoc===d.d,L=capCua(s.xp),conCap=xpCap(L+1)-s.xp,con=d.q.filter(q=>!q.done).length;
  if(s.tb.vd!==undefined&&s.tb.vd===s.wk.w-1&&s.tb.vdXem!==s.tb.vd)return {k:'vd',h:'trophy',t:'Tuần trước '+ten+' đứng đầu bảng xếp hạng nhà mình. Oli tặng em 20 ngọc!'};
  if(st.mat&&!hoc)return {k:'mat',h:'wave',t:'Chuỗi '+st.mat+' ngày đã dừng lại rồi. Không sao cả, hôm nay mình bắt đầu một chuỗi mới nhé!'};
  if(st.vua&&!hoc)return {k:'khien',h:'idea',t:'Hôm '+(st.vua>1?'kia và hôm qua':'qua')+' em nghỉ, Oli đã dùng '+st.vua+' khiên để giữ chuỗi '+st.n+' ngày cho em.'};
  if(!hoc){if(!st.n&&st.hoc>0&&d.d-st.hoc>=3)return {k:'nho',h:'wave',t:'Lâu rồi mới gặp '+ten+'! Oli nhớ em lắm. Mình học một bài ngắn nhé?'};
    if(st.n&&x.gio>=18)return {k:'toi',h:'idea',t:'Sắp hết ngày rồi. Học một bài để giữ chuỗi '+st.n+' ngày nào!'};
    if(st.n)return {k:'chuoi',h:'wave',t:'Chuỗi '+st.n+' ngày đang chờ '+ten+'. Hôm nay mình tô thêm một ô nhé!'};
    return {k:'chao',h:'wave',t:(x.gio<11?'Chào buổi sáng, ':x.gio<18?'Chào ':'Chào buổi tối, ')+ten+'! Học một bài để bắt đầu chuỗi ngày học nào.'}}
  if(d.xp>=Math.max(150,3*s.goal))return {k:'nghi',h:'cheer',t:'Hôm nay '+ten+' học rất nhiều rồi. Cho mắt nghỉ, ra vận động một chút nhé!'};
  if(!d.goal&&d.xp<s.goal)return {k:'muctieu',h:'idea',t:'Còn '+(s.goal-d.xp)+' XP nữa là đạt mục tiêu hôm nay.'};
  if(con)return {k:'nv',h:'idea',t:'Còn '+con+' nhiệm vụ nữa là mở được rương.'};
  const tren=(x.bxh||[]).filter(r=>!r.toi&&r.xp>s.wk.xp).pop();
  if(tren&&tren.xp-s.wk.xp<=40)return {k:'bxh',h:'idea',t:tren.ten+' đang hơn em '+(tren.xp-s.wk.xp)+' XP trong tuần này. Đuổi kịp thôi!'};
  if(conCap<=30)return {k:'cap',h:'idea',t:'Còn '+conCap+' XP nữa là lên cấp '+(L+1)+': '+tenCap(L+1)+'.'};
  return {k:'xong',h:'cheer',t:'Hôm nay '+ten+' làm xong hết rồi. Tuyệt lắm! Hẹn gặp lại ngày mai.'}}
root.OLI_LOI={dIdx:dIdx,dStr:dStr,wIdx:wIdx,thu:thu,MUC:MUC,CAP:CAP,NV:NV,ACH:ACH,HANG:HANG,VAT:VAT.map(x=>x[0]),hang:hang,xpCap:xpCap,capCua:capCua,tenCap:tenCap,xpBai:xpBai,
  moi:moi,sach:sach,taoNV:taoNV,capNhat:capNhat,chotNV:chotNV,xetHuyHieu:xetHuyHieu,nhan:nhan,cau:cau,doiMuc:doiMuc,mua:mua,coVat:coVat,tuNhatKi:tuNhatKi,loiNhac:loiNhac};
})(typeof window!=='undefined'?window:globalThis);
