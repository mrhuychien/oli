/* Oli – GIAO DIỆN của hệ thống nhiệm vụ và thúc đẩy (lõi tính toán ở oli.js). Nạp sau hs.js và oli.js, chạy trên mọi loại trang của bản gộp:
   · sổ tay (st/…): dải thưởng ở màn kết quả, hộp chúc mừng, lời khen khi đúng liên tiếp;
   · trò chơi Toán Vui (g1/, g2/): cùng dải thưởng đó ở màn kết thúc ván;
   · Bản đồ (ban-do.html): thanh chỉ số (chuỗi, ngọc, mục tiêu, nhiệm vụ), lời nhắc của Oli kèm nút Học tiếp, hộp Oli bốn thẻ;
   · trang Hồ sơ: thẻ tóm tắt và cùng hộp Oli đó.
   Trang cho biết mình là gì qua window.OLI_TRANG = {st:1, n:'nhóm của sổ'} (sổ tay), {tro:1, n:'nhóm'} (trò chơi), {tu:1} (tủ) hoặc {hoSo:1}.
   Mọi lớp CSS đều bắt đầu bằng «oli-» để không đụng kiểu dáng sẵn có của trang chủ. */
(function(){
'use strict';
if(!window.HS||!window.OLI_LOI||!document.addEventListener)return;
const O=window.OLI_LOI,TR=window.OLI_TRANG||{},$=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const anh=()=> (TR.st||TR.tro?'../':'')+'oli-sprout.svg';
let S=null,chay=0,tab='nay';
const ctx=()=>{const toi=HS.dang().id;return {ma:toi,khac:()=>HS.ds().filter(h=>h.id!==toi).map(h=>O.sach(HS.doc(h.id,'oli',null)))}};
function luu(){try{localStorage.setItem('oli',JSON.stringify(S))}catch(e){}}
/* đọc trạng thái của bé đang học (bé đã học từ trước khi có Oli thì dựng từ nhật kí bài đã làm), sang ngày mới thì cập nhật */
function tai(){let o=null;try{o=JSON.parse(localStorage.getItem('oli'))}catch(e){}
  const co=o&&typeof o==='object';S=co?O.sach(o):O.tuNhatKi(HS.doc(HS.dang().id,'nk',[]),Date.now());
  if(O.capNhat(S,Date.now(),ctx())||!co)luu();return S}
if(HS.locThem)HS.locThem('oli',o=>O.sach(o));                       // để phần Sao lưu của trang Hồ sơ mang theo cả dữ liệu Oli
const so=n=>n<10000?String(n):n<1e6?Math.floor(n/1000)+'k':Math.floor(n/1e5)/10+'tr';          // số gọn cho thanh trên cùng
const pt=(a,b)=>Math.max(0,Math.min(100,Math.round(100*a/Math.max(1,b))));
const thanh=(a,b,to)=>'<span class="oli-thanh'+(to?' oli-to':'')+'" role="img" aria-label="'+a+' trên '+b+'"><i style="width:'+pt(a,b)+'%"></i></span>';
const nvGot=q=>Math.min(q.need,O.NV[q.id].v(S.day));
const nvHTML=()=>'<ul class="oli-nvs">'+S.day.q.map(q=>{const g=q.done?q.need:nvGot(q);return '<li'+(q.done?' class="oli-xong"':'')+'><span class="oli-e" aria-hidden="true">'+O.NV[q.id].e+'</span><span class="oli-t"><b>'+esc(O.NV[q.id].t(q.need))+'</b>'+thanh(g,q.need)+'</span><span class="oli-s">'+(q.done?'✓':g+'/'+q.need)+'</span></li>'}).join('')+'</ul>';
/* ---------- hộp thoại và lời báo nhanh ---------- */
function hop(id,html,nhan){let d=document.getElementById(id);if(!d){d=document.createElement('dialog');d.id=id;d.className='oli-dlg';document.body.appendChild(d);
    d.addEventListener('click',e=>{if(e.target===d)dong(d)})}
  d.setAttribute('aria-label',nhan);d.innerHTML='<div class="oli-hop">'+html+'</div>';try{if(!d.open)d.showModal()}catch(e){d.setAttribute('open','')}return d}
function dong(d){if(!d)return;try{d.close()}catch(e){d.removeAttribute('open')}}
function toast(t){let e=$('#oli-toast');if(!e){e=document.createElement('div');e.id='oli-toast';e.setAttribute('role','status')}
  (document.querySelector('dialog.oli-dlg[open]')||document.body).appendChild(e);     // hộp thoại đang mở nằm ở lớp trên cùng, lời báo phải nằm trong nó mới thấy
  e.textContent=t;e.className='';void e.offsetWidth;e.className='oli-hien';clearTimeout(toast.h);toast.h=setTimeout(()=>{e.className=''},2800)}
/* ---------- sổ tay và trò chơi: thưởng sau mỗi lượt ---------- */
function hienThuong(e){const kq=$('.st-kq')||(TR.tro?$('#endScreen'):null);
  if(kq){const d=S.day,nav=kq.querySelectorAll('.st-nav,.btnrow'),a=document.createElement('div'),b=document.createElement('div');
    kq.querySelectorAll('.oli-thuong').forEach(x=>x.remove());a.className='oli-thuong';b.className='oli-thuong oli-sau';
    a.innerHTML='<div class="oli-vien"><span class="oli-xp">⚡ +'+e.xp+' XP</span><span class="oli-lua'+(e.chuoi?' oli-moi':'')+'">🔥 Chuỗi '+S.st.n+' ngày</span>'+(e.gem?'<span class="oli-ngoc">💎 +'+e.gem+'</span>':'')+'</div>'+
      '<div class="oli-mt"><span>Mục tiêu hôm nay</span>'+thanh(d.xp,S.goal,1)+'<b>'+Math.min(d.xp,S.goal)+'/'+S.goal+' XP</b></div>';
    b.innerHTML='<p class="oli-tde">🎯 Nhiệm vụ hôm nay</p>'+nvHTML()+(e.mini?'<p class="oli-ghi">Luyện lại câu sai: +3 XP. Sửa chỗ sai là cách học nhanh nhất!</p>':e.lan>2?'<p class="oli-ghi">'+(TR.tro?'Hôm nay em đã chơi '+e.lan+' ván nên được ít XP hơn. Thử học một bài trong sổ tay nhé!':'Bài này em đã làm '+e.lan+' lần hôm nay nên được ít XP hơn. Thử một bài khác nhé!')+'</p>':'');
    if(nav.length){const cuoi=nav[nav.length-1];nav[0].parentNode.insertBefore(a,nav[0]);cuoi.parentNode.insertBefore(b,cuoi.nextSibling)}else{kq.appendChild(a);kq.appendChild(b)}}
  const the=[];
  if(e.chuoi)the.push({e:'🔥',t:'Chuỗi '+e.chuoi.n+' ngày!',m:e.chuoi.n===1?(e.chuoi.sauKhiMat?'Một chuỗi mới bắt đầu. Ngày mai mình học tiếp nhé!':'Ngày đầu tiên của chuỗi. Ngày mai học tiếp để chuỗi dài thêm!'):'Em đã học '+e.chuoi.n+' ngày liên tiếp.',lich:1});
  if(e.mucTieu)the.push({e:'✅',t:'Đạt mục tiêu hôm nay!',m:'Em đã kiếm đủ '+S.goal+' XP. +3 ngọc'});
  (e.nv||[]).forEach(q=>the.push({e:O.NV[q.id].e,t:'Xong nhiệm vụ!',m:O.NV[q.id].t(q.need)+'. +'+q.gem+' ngọc'}));
  if(e.ruong)the.push({e:'🎁',t:'Mở rương kho báu!',m:'Xong cả ba nhiệm vụ: +'+e.ruong.gem+' ngọc'+(e.ruong.khien?' và 1 khiên giữ chuỗi':'')+'.'});
  if(e.cap)the.push({e:'🌱',t:'Lên cấp '+e.cap.den+': '+e.cap.ten+'!',m:'+'+10*(e.cap.den-e.cap.tu)+' ngọc'});
  (e.huyHieu||[]).forEach(h=>the.push({e:h.e,t:'Huy hiệu '+h.t+' bậc '+h.bac,m:h.moc+' '+h.m+'. +'+h.gem+' ngọc'}));
  if(!the.length)return;
  clearTimeout(hienThuong.h);hienThuong.h=setTimeout(()=>{if(!$('.st-kq')&&!(TR.tro&&$('#endScreen')&&!$('#endScreen').classList.contains('hidden')))return;   // bé đã bấm đi tiếp thì thôi
    hop('oli-mung','<div class="oli-mung"><img src="'+anh(e.cap||e.ruong?'trophy':'cheer')+'" alt=""><p class="oli-ten">Oli chúc mừng em!</p>'+
      the.map(x=>'<div class="oli-the"><span class="oli-e" aria-hidden="true">'+x.e+'</span><span><b>'+esc(x.t)+'</b><small>'+esc(x.m)+'</small></span></div>'+(x.lich?lich(1):'')).join('')+
      '<button class="oli-nut oli-chinh" type="button" data-oli="dong">Tiếp tục</button></div>','Oli chúc mừng');const n=$('#oli-mung [data-oli="dong"]');if(n)n.focus()},900)}
const gocLog=HS.log;
HS.log=function(k,b,d,t,s,cu){gocLog.apply(HS,arguments);try{tai();const e=O.nhan(S,{k:String(k),b:String(b),r:+d||0,n:+t||1,st:+s||0,cu:+cu||0,nhom:TR.n||''},Date.now(),ctx());luu();setTimeout(()=>hienThuong(e),0)}catch(err){}};
/* ---------- lịch chuỗi: mỗi ngày học tô một ô, như trang vở ô li ---------- */
function lich(soTuan){const d0=O.dIdx(Date.now()),dau=d0-((O.thu(d0)+6)%7)-7*(soTuan-1),ng=new Set(S.st.ng),bg=new Set(S.st.bg);let dem=0,o='';
  for(let i=dau;i<dau+7*soTuan;i++){if(ng.has(i))dem++;o+='<i class="'+(ng.has(i)?'oli-hoc':bg.has(i)?'oli-giu':i>d0?'oli-mai':'')+(i===d0?' oli-nay':'')+'">'+(ng.has(i)?'✓':bg.has(i)?'🛡️':'')+'</i>'}
  return '<div class="oli-lich" role="img" aria-label="Lịch '+(soTuan>1?soTuan+' tuần gần đây':'tuần này')+': đã học '+dem+' ngày"><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>'+o+'</div>'}
/* ---------- hộp Oli: Hôm nay · Huy hiệu · Cửa hàng · Xếp hạng ---------- */
function bxh(){const w=O.wIdx(O.dIdx(Date.now())),toi=HS.dang().id;return HS.ds().map(h=>{const o=h.id===toi?S:O.sach(HS.doc(h.id,'oli',null));
  return {ten:HS.goi(h),hinh:h.hinh,mau:h.mau,khung:o.khung,xp:o.wk.w===w?o.wk.xp:0,truoc:o.wk.w===w-1?o.wk.xp:((o.hist.find(x=>x.w===w-1)||{}).xp||0),toi:h.id===toi}}).sort((a,b)=>b.xp-a.xp)}
const av=r=>'<span class="oli-av'+(r.khung?' oli-k-'+r.khung:'')+'" style="background:'+r.mau+'" aria-hidden="true">'+r.hinh+'</span>';
function tabNay(){const L=O.capCua(S.xp),a=O.xpCap(L),b=O.xpCap(L+1),d=S.day,hoc=S.st.hoc===d.d,muc=O.MUC.find(m=>m[0]===S.goal)||O.MUC[1];
  return (S.tb.hd?'':'<section class="oli-khoi oli-chao"><p><b>Chào em, mình là Oli!</b> Mỗi ngày em học một bài là mình lớn thêm một chút.</p><ul><li>🔥 <b>Chuỗi</b>: số ngày em học liên tiếp.</li><li>⚡ <b>XP</b>: điểm em nhận sau mỗi bài luyện tập.</li><li>💎 <b>Ngọc</b>: phần thưởng, đổi được quà ở Cửa hàng.</li></ul><button class="oli-nut oli-chinh" type="button" data-oli="hieu">Em hiểu rồi</button></section>')+
   '<section class="oli-khoi"><h3>🌱 Cấp '+L+' · '+esc(O.tenCap(L))+'</h3>'+thanh(S.xp-a,b-a,1)+'<p class="oli-ghi">'+S.xp+' XP · còn '+(b-S.xp)+' XP nữa lên cấp '+(L+1)+': '+esc(O.tenCap(L+1))+'</p></section>'+
   '<section class="oli-khoi"><h3>⚡ Mục tiêu hôm nay</h3>'+thanh(d.xp,S.goal,1)+'<p class="oli-ghi">'+d.xp+'/'+S.goal+' XP · mức «'+muc[1]+'», '+muc[2]+'</p>'+
     '<div class="oli-muc" role="group" aria-label="Đổi mục tiêu mỗi ngày">'+O.MUC.map(m=>'<button type="button" data-oli="muc" data-v="'+m[0]+'" aria-pressed="'+(m[0]===S.goal)+'"><b>'+m[0]+' XP</b><small>'+m[1]+'</small></button>').join('')+'</div></section>'+
   '<section class="oli-khoi"><h3>🔥 Chuỗi '+S.st.n+' ngày'+(hoc?'':' <small>· hôm nay chưa học</small>')+'</h3>'+lich(4)+'<p class="oli-ghi">Mỗi ngày học một bài là tô được một ô. Chuỗi dài nhất: '+S.st.best+' ngày · Khiên giữ chuỗi: '+(S.st.fz?'🛡️'.repeat(S.st.fz):'chưa có')+'</p></section>'+
   '<section class="oli-khoi"><h3>🎯 Nhiệm vụ hôm nay</h3>'+nvHTML()+'<p class="oli-ghi">'+(d.chest?'🎁 Em đã mở rương hôm nay rồi. Mai có nhiệm vụ mới.':'Xong cả ba nhiệm vụ sẽ mở được rương ngọc 🎁. Nhiệm vụ được tính khi em làm xong một bài luyện tập.')+'</p></section>'}
function tabHuyHieu(){const nhieuBe=HS.ds().length>1;                       // nhà chỉ có một bé thì không bày huy hiệu «Vô địch tuần» (không ai để thi đua)
  return '<div class="oli-hh">'+O.ACH.filter(a=>a.id!=='vd'||nhieuBe||S.ach.vd).map(a=>{const t=S.ach[a.id]||0,v=a.v(S),ke=a.moc[t],het=t>=a.moc.length;
  return '<div class="oli-h1'+(t?'':' oli-chua')+'"><span class="oli-e" aria-hidden="true">'+a.e+'</span><b>'+esc(a.t)+'</b><small>'+(t?'Bậc '+t+'/'+a.moc.length:'Chưa đạt')+'</small>'+(het?'<small>Đã đạt bậc cao nhất</small>':thanh(v,ke)+'<small>'+Math.min(v,ke)+'/'+ke+' '+esc(a.m)+'</small>')+'</div>'}).join('')+'</div>'}
function tabCuaHang(){const nhom=[['khien','Giữ chuỗi'],['vat','Con vật cho hồ sơ'],['khung','Khung quanh con vật']];
  return '<p class="oli-vi">💎 Em đang có <b>'+S.gem.toLocaleString('vi-VN')+'</b> ngọc</p>'+nhom.map(g=>'<section class="oli-khoi"><h3>'+g[1]+'</h3><div class="oli-hang">'+O.HANG.filter(h=>h.loai===g[0]).map(h=>{const co=h.loai==='khien'?S.st.fz>=2:S.inv.indexOf(h.id)>=0,id=h.id.slice(2),mac=h.loai==='khung'&&S.khung===id;
    return '<div class="oli-mon'+(co?' oli-co':'')+'"><span class="oli-e'+(h.loai==='khung'?' oli-mau oli-k-'+id:'')+'" aria-hidden="true">'+(h.loai==='khung'?'🐻':h.e)+'</span><b>'+esc(h.t)+'</b>'+(h.loai==='vat'?'':'<small>'+esc(h.loai==='khien'?'Đang có '+S.st.fz+'/2. '+h.m:h.m)+'</small>')+
      (co&&h.loai==='khung'?'<button class="oli-nut" type="button" data-oli="khung" data-id="'+id+'" aria-pressed="'+mac+'">'+(mac?'Đang dùng ✓':'Dùng')+'</button>':co?'<span class="oli-da">'+(h.loai==='khien'?'Đã đủ':'Đã có ✓')+'</span>':
       '<button class="oli-nut'+(S.gem>=h.gia?' oli-chinh':'')+'" type="button" data-oli="mua" data-id="'+esc(h.id)+'"'+(S.gem>=h.gia?'':' aria-disabled="true"')+' aria-label="Mua '+esc(h.t)+' giá '+h.gia+' ngọc">💎 '+h.gia+'</button>')+'</div>'}).join('')+'</div></section>').join('')+
   '<p class="oli-ghi">Ngọc chỉ kiếm được bằng cách học: đạt mục tiêu, xong nhiệm vụ, mở rương, lên cấp, nhận huy hiệu. Không mua được bằng tiền.</p>'}
function tabXepHang(){const r=bxh(),huy=['🥇','🥈','🥉'],truoc=r.slice().sort((a,b)=>b.truoc-a.truoc)[0];
  return '<section class="oli-khoi"><h3>👑 Tuần này trong nhà mình</h3>'+(r.length<2?'<p class="oli-ghi">Mới có một hồ sơ. Thêm bé ở trang Hồ sơ để cả nhà cùng thi đua mỗi tuần.</p>':'')+
   '<ol class="oli-bxh">'+r.map((x,i)=>'<li'+(x.toi?' class="oli-toi"':'')+'><span class="oli-thu">'+(x.xp>0&&i<3?huy[i]:i+1)+'</span>'+av(x)+'<b>'+esc(x.ten)+'</b><span class="oli-diem">'+x.xp+' XP</span></li>').join('')+'</ol>'+
   '<p class="oli-ghi">Bảng tính lại từ đầu vào mỗi thứ Hai. Bé đứng đầu tuần được 20 ngọc.'+(r.length>1&&truoc&&truoc.truoc>0?' Tuần trước: '+esc(truoc.ten)+' dẫn đầu với '+truoc.truoc+' XP.':'')+'</p></section>'}
const TAB=[['nay','Hôm nay',tabNay],['hh','Huy hiệu',tabHuyHieu],['ch','Cửa hàng',tabCuaHang],['xh','Xếp hạng',tabXepHang]];
function mo(t){tai();if(t)tab=t;const T=TAB.find(x=>x[0]===tab)||TAB[0],cu=$('#oli-dlg .oli-nd'),y=cu&&!t?cu.scrollTop:0;
  const d=hop('oli-dlg','<header class="oli-dau"><img src="'+anh('wave')+'" alt=""><h2>Oli</h2><span class="oli-so">🔥 '+so(S.st.n)+' · 💎 '+so(S.gem)+'</span><button class="oli-x" type="button" data-oli="dong" aria-label="Đóng">×</button></header>'+
   '<div class="oli-tabs" role="tablist">'+TAB.map(x=>'<button type="button" role="tab" data-oli="tab" data-t="'+x[0]+'" aria-selected="'+(x[0]===T[0])+'" tabindex="'+(x[0]===T[0]?0:-1)+'">'+x[1]+'</button>').join('')+'</div><div class="oli-nd" role="tabpanel" aria-label="'+T[1]+'">'+T[2]()+'</div>','Oli: '+T[1]);
  const nd=d.querySelector('.oli-nd');if(nd)nd.scrollTop=y;if(!d.contains(document.activeElement)||document.activeElement===d){const n=d.querySelector('[aria-selected="true"]');if(n)n.focus()}}
/* ---------- Tủ sổ tay ---------- */
/* Bài nên học tiếp: bài chưa có sao kế sau bài vừa làm, trong sổ tay bé học gần đây nhất (theo nhật kí); chưa học gì thì lấy sổ đầu tiên của lớp bé */
function hocTiep(){const SACH=window.HS_SACH||[],h=HS.dang();if(!SACH.length)return null;
  const ke=(s,bai)=>{const P=HS.doc(h.id,'bk.'+s.k,null),st=P&&typeof P==='object'&&P.s&&typeof P.s==='object'?P.s:{},i=bai==null?-1:s.b.findIndex(b=>String(b[0])===String(bai)),b=s.b.slice(i+1).concat(s.b.slice(0,i+1)).find(b=>!(st[b[0]]>=1));
    return b?{u:s.u+'#bai-'+encodeURIComponent(b[0]),t:b[1],so:s.t}:null};
  const nk=HS.doc(h.id,'nk',[]),da={};
  for(let i=(Array.isArray(nk)?nk.length:0)-1;i>=0;i--){const r=nk[i],k=Array.isArray(r)?String(r[1]):'';if(!k||da[k])continue;da[k]=1;const s=SACH.find(x=>x.k===k),c=s?ke(s,r[2]):null;if(c)return c}
  if(h.lop)for(const s of SACH)if(s.n==='lop-'+h.lop){const c=ke(s,null);if(c)return c}
  return null}
function veThanh(){const cd=$('#nut-cd');if(!cd)return;let w=$('#oli-thanh');if(!w){w=document.createElement('span');w.id='oli-thanh';cd.parentNode.insertBefore(w,cd)}
  const d=S.day,hoc=S.st.hoc===d.d,con=d.q.filter(q=>!q.done).length,C=2*Math.PI*9,p=Math.min(1,d.xp/S.goal);
  w.innerHTML='<button class="chip oli-c'+(hoc?'':' oli-nguoi')+'" type="button" data-oli="mo" data-t="nay" aria-label="Chuỗi '+S.st.n+' ngày'+(hoc?'':', hôm nay chưa học')+'"><span class="oli-e" aria-hidden="true">🔥</span><span>'+so(S.st.n)+'</span></button>'+
   '<button class="chip oli-c" type="button" data-oli="mo" data-t="ch" aria-label="'+S.gem+' ngọc, mở cửa hàng"><span class="oli-e" aria-hidden="true">💎</span><span>'+so(S.gem)+'</span></button>'+
   '<button class="chip oli-c oli-cmt" type="button" data-oli="mo" data-t="nay" aria-label="Mục tiêu hôm nay: '+d.xp+' trên '+S.goal+' XP'+(con?', còn '+con+' nhiệm vụ':'')+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#D4E4F1" stroke-width="4"/><circle cx="12" cy="12" r="9" fill="none" stroke="'+(p>=1?'#1FA26A':'#F5A623')+'" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(C*p).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 12 12)"/></svg><span class="oli-txt">'+Math.min(d.xp,S.goal)+'/'+S.goal+'</span>'+(con?'<span class="oli-dot">'+con+'</span>':'')+'</button>'+
   '<button class="chip oli-c oli-cnv" type="button" data-oli="mo" data-t="nay" aria-label="Nhiệm vụ hôm nay, còn '+con+' việc"><span class="oli-e" aria-hidden="true">'+(d.chest?'🎁':'🎯')+'</span><span class="oli-txt">Nhiệm vụ</span>'+(con?'<span class="oli-dot">'+con+'</span>':'')+'</button>'+
   '<button class="chip oli-c oli-cxh" type="button" data-oli="mo" data-t="xh" aria-label="Xếp hạng trong nhà"><span class="oli-e" aria-hidden="true">👑</span></button>';
  const hinh=$('#hs-hinh');if(hinh)hinh.className='hs-h'+(S.khung?' oli-k-'+S.khung:'')}
/* Lời nhắc của Oli: một dải nằm ngay dưới thanh trên cùng của màn bản đồ (bản đồ tự thu lại đúng bằng chiều cao dải, không gì bị che) */
function choDai(h){document.documentElement.style.setProperty('--oli-noi',h+'px');document.body.classList.toggle('oli-coloi',h>0)}
function veLoi(){const bd=$('#ban-do');if(!bd)return;let e=$('#oli-noi');if(veLoi.an){if(e)e.hidden=true;choDai(0);return}
  const h=HS.dang(),L=O.loiNhac(S,Date.now(),{ten:h.ten,gio:new Date().getHours(),bxh:bxh()}),t=hocTiep(),hoc=S.st.hoc===S.day.d;
  if(!e){e=document.createElement('aside');e.id='oli-noi';e.className='oli-noi';e.setAttribute('aria-label','Oli nhắn');const st=$('#stage');bd.insertBefore(e,st&&st.parentNode===bd?st:bd.firstChild);
    if(window.ResizeObserver)new ResizeObserver(()=>choDai(e.hidden?0:e.offsetHeight+8)).observe(e)}
  e.hidden=false;
  e.innerHTML='<img src="'+anh(L.h)+'" alt=""><div class="oli-n"><b>Oli</b><p>'+esc(L.t)+'</p></div>'+(L.k==='nghi'||L.k==='xong'?'':t?'<a class="oli-di" href="'+esc(t.u)+'" title="'+esc(t.so+': '+t.t)+'">'+(hoc?'Học tiếp':'Học ngay')+' ▸<small>'+esc(t.t)+'</small></a>':h.lop?'':'<a class="oli-di" href="ho-so.html#sua">Chọn lớp ▸</a>')+'<button class="oli-x" type="button" data-oli="an" aria-label="Ẩn lời nhắc của Oli">×</button>';
  choDai(e.offsetHeight+8);if(L.k==='vd'){S.tb.vdXem=S.tb.vd;luu()}}
function veTu(){tai();veThanh();veLoi()}
/* ---------- trang Hồ sơ ---------- */
function the(el){tai();const L=O.capCua(S.xp),a=O.xpCap(L),b=O.xpCap(L+1),d=S.day;
  el.innerHTML='<h2>Oli của em <small>Chuỗi ngày học, điểm XP, ngọc và nhiệm vụ</small></h2><div class="oli-o4"><button type="button" data-oli="mo" data-t="nay"><b>🔥 '+S.st.n+'</b><span>ngày liên tiếp</span></button><button type="button" data-oli="mo" data-t="nay"><b>⚡ '+S.xp+'</b><span>XP · cấp '+L+'</span></button><button type="button" data-oli="mo" data-t="ch"><b>💎 '+S.gem+'</b><span>ngọc</span></button><button type="button" data-oli="mo" data-t="hh"><b>🏅 '+Object.keys(S.ach).reduce((x,k)=>x+S.ach[k],0)+'</b><span>bậc huy hiệu</span></button></div>'+
   '<p class="oli-ghi oli-cach">Cấp '+L+' · '+esc(O.tenCap(L))+'</p>'+thanh(S.xp-a,b-a,1)+'<div class="oli-mt oli-cach"><span>Mục tiêu hôm nay</span>'+thanh(d.xp,S.goal,1)+'<b>'+Math.min(d.xp,S.goal)+'/'+S.goal+' XP</b></div>'+
   '<div class="oli-hangnut"><button class="oli-nut oli-chinh" type="button" data-oli="mo" data-t="nay">🎯 Nhiệm vụ hôm nay</button><button class="oli-nut" type="button" data-oli="mo" data-t="hh">🏅 Huy hiệu</button><button class="oli-nut" type="button" data-oli="mo" data-t="ch">🛍️ Cửa hàng</button><button class="oli-nut" type="button" data-oli="mo" data-t="xh">👑 Xếp hạng</button></div>'}
/* ---------- sự kiện ---------- */
function lamMoi(){if(TR.tu)veTu();if(TR.hoSo&&window.OLI.khiDoi)window.OLI.khiDoi()}
document.addEventListener('click',e=>{const t=e.target.closest?e.target.closest('[data-oli]'):null;if(!t)return;const a=t.dataset.oli;
  if(a==='dong'){dong(t.closest('dialog'));return}
  if(a==='an'){veLoi.an=1;veLoi();return}
  if(a==='mo'){mo(t.dataset.t||'nay');return}
  if(a==='tab'){mo(t.dataset.t);const n=$('#oli-dlg [aria-selected="true"]');if(n)n.focus();return}
  if(a==='hieu'){tai();S.tb.hd=1;luu();mo();return}
  if(a==='muc'){tai();const r=O.doiMuc(S,+t.dataset.v,Date.now(),ctx());if(r){luu();mo();lamMoi();toast(r.mucTieu?'Mục tiêu mới: '+S.goal+' XP. Hôm nay em đã đạt rồi, +'+r.gem+' ngọc!':'Mục tiêu mới: '+S.goal+' XP mỗi ngày')}return}
  if(a==='mua'){tai();const r=O.mua(S,t.dataset.id);if(r.loi){toast(r.loi);return}luu();mo();lamMoi();toast(r.hang.loai==='vat'?'Đã có bạn '+r.hang.t+' '+r.hang.e+'. Chọn bạn ấy ở trang Hồ sơ nhé!':'Đã mua: '+r.hang.t);return}
  if(a==='khung'){tai();const id=t.dataset.id;if(S.inv.indexOf('k:'+id)>=0){S.khung=S.khung===id?'':id;luu();mo();lamMoi()}return}});
document.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const t=e.target&&e.target.closest?e.target.closest('.oli-tabs [role="tab"]'):null;if(!t)return;
  const i=TAB.findIndex(x=>x[0]===t.dataset.t),k=TAB[(i+(e.key==='ArrowRight'?1:TAB.length-1))%TAB.length][0];e.preventDefault();mo(k);const n=$('#oli-dlg [aria-selected="true"]');if(n)n.focus()});
window.OLI={
  /* sổ tay gọi sau mỗi câu trả lời: nối dài hay cắt mạch đúng liên tiếp */
  cau:function(ok){try{tai();const c=O.cau(S,!!ok,chay,Date.now(),ctx());chay=c;luu();if(ok&&(c===3||c===5||(c>=10&&c%5===0)))toast('✨ '+c+' câu đúng liên tiếp! '+(c>=10?'Xuất sắc!':c>=5?'Giỏi quá!':'Tiếp tục nào!'))}catch(e){}},
  // Trò ngắn chỉ nhận XP và giữ chuỗi. Không ghi sao hoặc tiến độ hoàn thành bài.
  mini:function(){
    tai();
    const reward=O.nhan(S,{k:'tro-ngan',b:'luot',mini:1,tro:1},Date.now(),ctx());
    luu();
    return reward;
  },
  /* trò chơi gọi khi hết một ván: k = khoá trò chơi, r/n = số câu đúng / số câu, st = số sao, mini = lượt «luyện lại câu sai» */
  tro:function(k,r,n,st,mini){try{tai();const id=String(k),b=S.bai[id+'#luot'],e=O.nhan(S,{k:id,b:'luot',r:+r||0,n:+n||1,st:+st||0,cu:b?b[1]:0,nhom:TR.n||'',tro:1,mini:mini?1:0},Date.now(),ctx());luu();setTimeout(()=>hienThuong(e),0)}catch(err){}},
  mo:mo,the:the,ve:lamMoi,tai:tai,vatCo:()=>{tai();return O.VAT.filter(e=>O.coVat(S,e))},vatKhoa:()=>{tai();return O.VAT.filter(e=>!O.coVat(S,e))},
  khung:id=>{const o=id===HS.dang().id?tai():O.sach(HS.doc(id,'oli',null));return o.khung||''},trangThai:()=>tai()};
if(TR.tu){const chay1=()=>{document.body.classList.add('oli-on');veTu()};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',chay1);else chay1();
  addEventListener('pageshow',e=>{if(e.persisted)veTu()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)veTu()})}   // quay lại trang (kể cả sang ngày mới) thì vẽ lại
else tai();
})();
