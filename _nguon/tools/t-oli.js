// Oli trong bản gộp: đi trọn các tình huống như người dùng thật, kể cả nhiều ngày liền (dời đồng hồ của trang qua window.name).
// Chạy: node tools/shot.js http://127.0.0.1:8766/index.html /tmp/s/oli tools/t-oli.js 390 780     (đổi 390 780 thành 1280 800 để xem bản rộng)
const SHIM=`(()=>{const m=/^oliT:(-?\\d+)$/.exec(window.name||'');const off=m?+m[1]:0;if(!off)return;const D=Date;
  function F(...a){if(!new.target)return new D(D.now()+off).toString();return a.length?new D(...a):new D(D.now()+off)}
  F.prototype=D.prototype;F.now=()=>D.now()+off;F.parse=D.parse;F.UTC=D.UTC;window.Date=F})()`;
module.exports=async(page,shot)=>{
  const R=[];let hong=0;const ok=(t,c,x)=>{if(!c)hong++;R.push((c?'✓ ':'✗ ')+t+(x!==undefined&&!c?' → '+JSON.stringify(x):''))};
  const B=page.url().split('/index.html')[0],W=page.viewportSize().width,NV=W<=420?'#oli-thanh .oli-cmt':'#oli-thanh .oli-cnv';
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  const go=async p=>{await page.goto(B+'/'+p,{waitUntil:'load'});await page.waitForTimeout(500)};
  const st=()=>page.evaluate(()=>JSON.parse(JSON.stringify(OLI.trangThai())));
  const dat=async f=>page.evaluate(f=>{const s=OLI.trangThai();(new Function('s','O',f))(s,OLI_LOI);localStorage.setItem('oli',JSON.stringify(s))},f);
  const ngay=async n=>page.evaluate(n=>{window.name=n?'oliT:'+n*864e5:''},n);
  const dongMung=async()=>{await page.waitForTimeout(1150);const o=await page.evaluate(()=>{const d=document.getElementById('oli-mung');if(!d||!d.open)return null;const r={the:[...d.querySelectorAll('.oli-the b')].map(x=>x.textContent),nho:[...d.querySelectorAll('.oli-the small')].map(x=>x.textContent),lich:d.querySelectorAll('.oli-lich i').length,rong:d.getBoundingClientRect().width,trong:d.getBoundingClientRect().right<=innerWidth+1};d.querySelector('[data-oli="dong"]').click();return r});await page.waitForTimeout(150);return o};
  // làm một lượt luyện tập (chọn đáp án đầu tiên), trả về số câu đúng / số câu và những gì Oli hiện ra
  const lam=async lai=>{await page.evaluate(()=>{if(!window.__cau){window.__cau=[];const g=OLI.cau;OLI.cau=function(v){window.__cau.push(!!v);return g.apply(this,arguments)}}window.__cau.length=0});
    await tap(lai?'[data-act="again"]':'[data-ph="luyen"]');await page.waitForTimeout(300);
    for(let i=0;i<16;i++){if(await page.$('.st-kq'))break;
      if(await page.$('.st-opt'))await tap('.st-opt');else{let g=0;while(await tap('#st-bank .st-chip')&&g++<30)await page.waitForTimeout(40)}
      await page.waitForTimeout(160);if(!(await tap('[data-act="nextq"]')))await tap('[data-act="next"]');await page.waitForTimeout(220)}
    await page.waitForTimeout(200);
    return page.evaluate(()=>{const kq=document.querySelector('.st-kq');if(!kq)return null;const m=/(\d+)\/(\d+)/.exec(kq.querySelector('p').textContent),th=[...kq.querySelectorAll('.oli-thuong')],nav=kq.querySelectorAll('.st-nav'),go=kq.querySelector('.st-btn.go');
      return {r:+m[1],n:+m[2],cau:window.__cau.slice(),soDai:th.length,truocNut:th[0]&&(th[0].compareDocumentPosition(nav[0])&4)>0,sauNut:th[1]&&(nav[nav.length-1].compareDocumentPosition(th[1])&4)>0,
        xp:+(/\+(\d+) XP/.exec((kq.querySelector('.oli-xp')||{}).textContent||'')||[])[1],lua:(kq.querySelector('.oli-lua')||{}).textContent,ngoc:+(/\+(\d+)/.exec((kq.querySelector('.oli-ngoc')||{}).textContent||'')||[0,0])[1],
        nv:kq.querySelectorAll('.oli-nvs li').length,ghi:(kq.querySelector('.oli-ghi')||{}).textContent||'',nutTiep:go?Math.round(go.getBoundingClientRect().bottom):0,cao:innerHeight,tran:document.documentElement.scrollWidth>innerWidth+1}})};
  await page.addInitScript(SHIM);await ngay(0);await go('index.html');await page.waitForTimeout(500);

  /* ===== 1. Tủ sổ tay, bé mới ===== */
  let a=await page.evaluate(()=>{const q=s=>document.querySelector(s),r=e=>{const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)]},an=id=>getComputedStyle(q(id)).display==='none',noi=q('#oli-noi');
    return {on:document.body.classList.contains('oli-on'),cu:['#nut-sao','#nut-cap','#nut-nv','#nut-tt'].every(an),chip:[...document.querySelectorAll('#oli-thanh .oli-c')].filter(e=>getComputedStyle(e).display!=='none').length,tatCa:document.querySelectorAll('#oli-thanh .oli-c').length,
      cd:r(q('#nut-cd')),ten:q('#ten').getBoundingClientRect().width,noi:noi&&!noi.hidden?r(noi):null,stage:r(q('#stage')),bar:r(q('.bar')),coloi:document.body.classList.contains('oli-coloi'),bien:getComputedStyle(document.documentElement).getPropertyValue('--oli-noi'),
      loi:noi?noi.querySelector('p').textContent:'',di:noi&&noi.querySelector('.oli-di')?noi.querySelector('.oli-di').getAttribute('href'):null,tran:document.documentElement.scrollWidth>innerWidth+1,quick:q('.quick')?r(q('.quick')):null,under:getComputedStyle(q('.under')).display,vh:innerHeight,vw:innerWidth}});
  ok('tủ: bật Oli, bốn nút cũ ẩn, năm nút Oli (màn hẹp ẩn nút xếp hạng)',a.on&&a.cu&&a.tatCa===5&&a.chip===(W<=420?3:W<=560?4:5),a);
  ok('tủ: thanh trên không tràn, tên bé còn thấy',a.cd[2]<=a.vw&&!a.tran&&a.ten>20,a);
  ok('tủ: lời nhắc của Oli nằm giữa thanh trên và bản đồ, không che gì',a.noi&&a.noi[1]>=a.bar[3]&&a.stage[1]>=a.noi[3]&&a.coloi&&parseFloat(a.bien)>40,a);
  ok('tủ: bé mới được chào và mời chọn lớp',/bắt đầu chuỗi ngày học/.test(a.loi)&&a.di==='ho-so.html#sua',a);
  if(a.under!=='none')ok('tủ (màn dọc): hàng nút đi nhanh vẫn ló ra trong khung nhìn',a.quick&&a.quick[1]<a.vh,a);
  await shot('01-tu-moi');

  /* ===== 2. Hộp Oli ===== */
  await tap(NV);await page.waitForTimeout(300);
  a=await page.evaluate(()=>{const d=document.getElementById('oli-dlg'),b=d.getBoundingClientRect(),nd=d.querySelector('.oli-nd');return {mo:d.open,chao:!!d.querySelector('.oli-chao'),tab:[...d.querySelectorAll('[role=tab]')].map(x=>x.textContent+(x.getAttribute('aria-selected')==='true'?'*':'')),nv:d.querySelectorAll('.oli-nvs li').length,o:d.querySelectorAll('.oli-lich i').length,nay:d.querySelectorAll('.oli-lich i.oli-nay').length,
    vua:b.left>=0&&b.right<=innerWidth+1&&b.top>=0&&b.bottom<=innerHeight+1,tran:nd.scrollWidth>nd.clientWidth+1,muc:[...d.querySelectorAll('.oli-muc button')].map(x=>x.getAttribute('aria-pressed')).join()}});
  ok('hộp Oli: mở ra thẻ Hôm nay, có lời chào lần đầu, 3 nhiệm vụ, lịch 4 tuần, mục tiêu 40',a.mo&&a.chao&&a.tab.join()==='Hôm nay*,Huy hiệu,Cửa hàng,Xếp hạng'&&a.nv===3&&a.o===28&&a.nay===1&&a.muc==='false,true,false,false',a);
  ok('hộp Oli: nằm gọn trong khung nhìn, không tràn ngang',a.vua&&!a.tran,a);await shot('02-hop-homnay');
  await tap('#oli-dlg [data-oli="hieu"]');await page.waitForTimeout(150);
  a=await page.evaluate(()=>({chao:!!document.querySelector('#oli-dlg .oli-chao'),hd:OLI.trangThai().tb.hd}));ok('bấm «Em hiểu rồi»: lời chào không hiện lại',!a.chao&&a.hd===1,a);
  await tap('#oli-dlg [data-t="hh"]');await page.waitForTimeout(200);
  a=await page.evaluate(()=>({n:document.querySelectorAll('#oli-dlg .oli-h1').length,chua:document.querySelectorAll('#oli-dlg .oli-h1.oli-chua').length,tran:(e=>e.scrollWidth>e.clientWidth+1)(document.querySelector('#oli-dlg .oli-nd'))}));
  ok('thẻ Huy hiệu: 10 loại khi nhà có một bé (ẩn «Vô địch tuần»), chưa đạt cái nào',a.n===10&&a.chua===10&&!a.tran,a);await shot('03-hop-huyhieu');
  await tap('#oli-dlg [data-t="ch"]');await page.waitForTimeout(200);
  a=await page.evaluate(()=>{const d=document.getElementById('oli-dlg');d.querySelector('[data-oli="mua"]').click();const t=document.getElementById('oli-toast');return {n:d.querySelectorAll('.oli-mon').length,khoa:d.querySelectorAll('[data-oli="mua"][aria-disabled="true"]').length,ten:[...d.querySelectorAll('.oli-mon b')].slice(1,4).map(x=>x.textContent).join(),toast:t?t.textContent:'',trongHop:!!t&&d.contains(t),gem:OLI.trangThai().gem,tran:(e=>e.scrollWidth>e.clientWidth+1)(d.querySelector('.oli-nd'))}});
  ok('thẻ Cửa hàng: 17 món có tên, chưa có ngọc thì bấm mua chỉ báo thiếu',a.n===17&&a.khoa===17&&a.ten==='Cá heo,Bướm,Bạch tuộc'&&/Chưa đủ ngọc. Còn thiếu 40 ngọc/.test(a.toast)&&a.trongHop&&a.gem===0&&!a.tran,a);await shot('04-hop-cuahang');
  await page.keyboard.press('Escape');await page.waitForTimeout(100);await tap(NV);await page.waitForTimeout(200);
  await page.focus('#oli-dlg [role=tab][aria-selected=true]');await page.keyboard.press('ArrowLeft');await page.waitForTimeout(200);
  a=await page.evaluate(()=>({tab:document.querySelector('#oli-dlg [aria-selected=true]').textContent,ghi:document.querySelector('#oli-dlg .oli-nd').textContent,dong:document.querySelectorAll('#oli-dlg .oli-bxh li').length}));
  ok('phím mũi tên đổi thẻ; thẻ Xếp hạng khi mới có một bé',a.tab==='Xếp hạng'&&a.dong===1&&/Mới có một hồ sơ/.test(a.ghi),a);
  await tap('#oli-dlg [data-oli="dong"]');a=await page.evaluate(()=>document.getElementById('oli-dlg').open);ok('đóng hộp Oli',a===false);

  /* ===== 3. Chọn lớp qua lời nhắc ===== */
  await Promise.all([page.waitForNavigation({waitUntil:'load'}),tap('#oli-noi .oli-di')]);await page.waitForTimeout(500);
  a=await page.evaluate(()=>({mo:document.getElementById('dlg').open,url:(p=>p===''?'index.html':/\./.test(p)?p:p+'.html')(location.pathname.split('/').pop())+location.hash}));ok('«Chọn lớp» mở thẳng hộp sửa hồ sơ',a.mo&&a.url==='ho-so.html',a);
  await page.fill('#i-ten','Chip');await page.selectOption('#i-lop','1');await tap('#b-luu');await page.waitForTimeout(300);
  await go('index.html');await page.waitForTimeout(400);
  a=await page.evaluate(()=>{const n=document.getElementById('oli-noi');return {loi:n.querySelector('p').textContent,di:n.querySelector('.oli-di').getAttribute('href'),nut:n.querySelector('.oli-di').textContent}});
  ok('đã chọn lớp 1: Oli gọi tên và mời học bài đầu của lớp 1',/Chip/.test(a.loi)&&a.di==='st/toan1.html#bai-1'&&/Học ngay/.test(a.nut),a);await shot('05-tu-lop1');

  /* ===== 4. Bài đầu tiên ===== */
  await Promise.all([page.waitForNavigation({waitUntil:'load'}),tap('#oli-noi .oli-di')]);await page.waitForTimeout(500);
  let s0=await st(),k=await lam(),s1=await st();
  let cho=await page.evaluate(([r,n])=>OLI_LOI.xpBai(r,n,0,1),[k.r,k.n]);
  ok('bài đầu: hai dải thưởng, một trên hàng nút, một dưới',k&&k.soDai===2&&k.truocNut&&k.sauNut&&k.nv===3&&!k.tran,k);
  ok('bài đầu: XP hiện ra = XP ghi vào = công thức',k.xp===cho&&s1.xp-s0.xp===cho&&s1.day.xp===cho&&s1.wk.xp===cho,{k:k,cho:cho,xp:s1.xp});
  ok('bài đầu: chuỗi 1 ngày, đếm 1 bài, sổ Toán 1 được ghi',s1.st.n===1&&/Chuỗi 1 ngày/.test(k.lua)&&s1.day.n===1&&s1.so['sotay-toan1']===1&&s1.bai['sotay-toan1#1']&&s1.bai['sotay-toan1#1'][1]===(k.r/k.n>=.9?3:k.r/k.n>=.6?2:1),s1);
  ok('từng câu trả lời được báo cho Oli',k.cau.length===k.n&&k.cau.filter(Boolean).length===k.r,k.cau);
  ok('nút «Bài tiếp theo» vẫn nằm trong khung nhìn',k.nutTiep>0&&k.nutTiep<=k.cao,[k.nutTiep,k.cao]);await shot('06-ketqua');
  a=await page.evaluate(()=>HS.doc(HS.dang().id,'nk',[]).length);ok('nhật kí bài học vẫn ghi như trước',a===1,a);
  let m=await dongMung();ok('hộp chúc mừng: «Chuỗi 1 ngày!» kèm lịch tuần',m&&/Chuỗi 1 ngày!/.test(m.the[0])&&/Ngày đầu tiên/.test(m.nho[0])&&m.lich===7&&m.trong,m);

  /* ===== 5. Làm lại cùng bài ===== */
  const sao1=s1.bai['sotay-toan1#1'][1];
  k=await lam(true);let s2=await st();cho=await page.evaluate(([r,n,cu])=>OLI_LOI.xpBai(r,n,cu,2),[k.r,k.n,sao1]);
  ok('làm lại lần 2: không còn điểm bài mới, chuỗi không tăng',k.xp===cho&&s2.xp-s1.xp===cho&&s2.st.n===1&&s2.day.n===2,{k:k,cho:cho});await dongMung();
  k=await lam(true);let s3=await st();
  ok('làm lại lần 3 trong ngày: chỉ 3 XP và có lời giải thích',k.xp===3&&s3.xp-s2.xp===3&&/ít XP hơn/.test(k.ghi),k);await dongMung();

  /* ===== 6. Nhiệm vụ, rương ===== */
  await dat("s.day.q=[{id:'xp',need:20,got:0,done:0,gem:5},{id:'bai',need:2,got:0,done:0,gem:5},{id:'mr',need:1,got:0,done:0,gem:5}];s.day.chest=0;s.tot.q=0;s.tot.chest=0;s.ach={};s.gem=0;s.goal=100;s.day.goal=0");
  await go('st/kns.html#bai-1');s0=await st();k=await lam();s1=await st();m=await dongMung();
  ok('xong cả ba nhiệm vụ trong một bài: mỗi cái 5 ngọc, mở rương',s1.day.q.every(q=>q.done)&&s1.day.chest===1&&s1.tot.q===3&&s1.tot.chest===1&&m&&m.the.filter(t=>/Xong nhiệm vụ/.test(t)).length===3&&m.the.some(t=>/Mở rương/.test(t)),{q:s1.day.q,m:m});
  ok('ngọc hiện ở dải thưởng = ngọc thật sự cộng',k.ngoc===s1.gem-s0.gem&&s1.gem>=15+10,{k:k.ngoc,gem:s1.gem});
  ok('bài ở Đảo Mở rộng được đếm, sổ thứ hai được ghi',s1.day.mr===1&&Object.keys(s1.so).length===2,s1.day);await shot('07-ruong');

  /* ===== 7. Về tủ ===== */
  await Promise.all([page.waitForNavigation({waitUntil:'load'}),tap('#bk-hub')]);await page.waitForTimeout(700);await go('index.html');
  a=await page.evaluate(()=>{const s=OLI.trangThai(),c=[...document.querySelectorAll('#oli-thanh .oli-c')],n=document.getElementById('oli-noi'),h=HS.dang();
    const cho=OLI_LOI.loiNhac(s,Date.now(),{ten:h.ten,gio:new Date().getHours(),bxh:[]});return {lua:c[0].textContent,nguoi:c[0].classList.contains('oli-nguoi'),ngoc:c[1].textContent,gem:s.gem,nv:c[3].textContent,cham:c[2].querySelectorAll('.oli-dot').length,loi:n.querySelector('p').textContent,cho:cho.t,di:n.querySelector('.oli-di')?n.querySelector('.oli-di').getAttribute('href'):null}});
  ok('tủ: chuỗi 1 đang sáng, số ngọc đúng, rương đã mở',a.lua==='🔥1'&&!a.nguoi&&a.ngoc==='💎'+a.gem&&/🎁/.test(a.nv)&&a.cham===0,a);
  ok('tủ: lời nhắc đúng với tình hình, nút «Học tiếp» tới bài kế của sổ vừa học',a.loi===a.cho&&a.di==='st/kns.html#bai-2',a);await shot('08-tu-sau-bai');

  /* ===== 8. Đổi mục tiêu ===== */
  await tap('#oli-thanh .oli-cmt');await page.waitForTimeout(200);s0=await st();
  await tap('#oli-dlg [data-oli="muc"][data-v="20"]');await page.waitForTimeout(200);s1=await st();
  a=await page.evaluate(()=>({toast:document.getElementById('oli-toast').textContent,muc:[...document.querySelectorAll('#oli-dlg .oli-muc button')].map(x=>x.getAttribute('aria-pressed')).join(),loi:document.querySelector('#oli-noi p').textContent}));
  ok('hạ mục tiêu xuống 20 khi đã đủ XP: đạt ngay, có ngọc, không bao giờ «còn số âm»',s1.goal===20&&s1.day.goal===1&&s1.gem>s0.gem&&/đã đạt rồi/.test(a.toast)&&a.muc==='true,false,false,false'&&!/Còn -/.test(a.loi),{a:a,gem:[s0.gem,s1.gem]});
  await tap('#oli-dlg [data-oli="dong"]');

  /* ===== 9. Cửa hàng ===== */
  await dat('s.gem=200;s.st.fz=1');await go('index.html');await tap('#oli-thanh .oli-c:nth-child(2)');await page.waitForTimeout(250);
  a=await page.evaluate(()=>document.querySelector('#oli-dlg [aria-selected=true]').textContent);ok('bấm nút ngọc mở thẳng Cửa hàng',a==='Cửa hàng',a);
  for(const id of ['khien','a:🐬','k:vang']){await page.evaluate(id=>{[...document.querySelectorAll('#oli-dlg [data-oli="mua"]')].find(b=>b.dataset.id===id).click()},id);await page.waitForTimeout(150)}
  await page.evaluate(()=>document.querySelector('#oli-dlg [data-oli="khung"][data-id="vang"]').click());await page.waitForTimeout(150);
  s1=await st();a=await page.evaluate(()=>{const d=document.getElementById('oli-dlg');return {so:d.querySelector('.oli-so').textContent,khung:document.getElementById('hs-hinh').className,chip:document.querySelectorAll('#oli-thanh .oli-c')[1].textContent,daDu:[...d.querySelectorAll('.oli-da')].map(x=>x.textContent).join(),dung:d.querySelector('[data-oli="khung"][data-id="vang"]').textContent}});
  ok('mua khiên, Cá heo, khung vàng: trừ đúng 130 ngọc, có trong đồ, khung đang dùng',s1.gem===70&&s1.st.fz===2&&s1.inv.join()==='a:🐬,k:vang'&&s1.khung==='vang'&&/💎 70/.test(a.so)&&a.chip==='💎70'&&/oli-k-vang/.test(a.khung)&&/Đã đủ/.test(a.daDu)&&/Đang dùng/.test(a.dung),{s:[s1.gem,s1.st.fz,s1.inv,s1.khung],a:a});
  await shot('09-cuahang-da-mua');await tap('#oli-dlg [data-oli="dong"]');

  /* ===== 10. Trang Hồ sơ ===== */
  await go('ho-so.html');
  a=await page.evaluate(()=>{const s=OLI.trangThai(),o=[...document.querySelectorAll('#oli-the .oli-o4 b')].map(x=>x.textContent);return {o:o,cho:['🔥 '+s.st.n,'⚡ '+s.xp,'💎 '+s.gem,'🏅 '+Object.keys(s.ach).reduce((x,k)=>x+s.ach[k],0)],av:document.querySelector('#the .av').className,tran:document.documentElement.scrollWidth>innerWidth+1}});
  ok('hồ sơ: thẻ «Oli của em» đúng số liệu, con vật có khung vàng',a.o.join()===a.cho.join()&&/oli-k-vang/.test(a.av)&&!a.tran,a);
  await page.evaluate(()=>document.getElementById('oli-the').scrollIntoView({block:'start'}));await shot('10-hoso-oli');
  await tap('#b-sua');await page.waitForTimeout(200);
  a=await page.evaluate(()=>({mo:[...document.querySelectorAll('#i-hinh button:not(.khoa)')].map(b=>b.dataset.h).join(''),khoa:document.querySelectorAll('#i-hinh button.khoa').length}));
  ok('sửa hồ sơ: 12 con vật sẵn có + Cá heo đã mua, 11 con còn khoá',a.mo.endsWith('🐬')&&[...a.mo].length===13&&a.khoa===11,a);await shot('11-hoso-chon-vat');
  await tap('#i-hinh button.khoa');await page.waitForTimeout(250);
  a=await page.evaluate(()=>{const d=document.getElementById('oli-dlg');const r={mo:d.open,tab:d.querySelector('[aria-selected=true]').textContent};[...d.querySelectorAll('[data-oli="mua"]')].find(b=>b.dataset.id==='a:🦋').click();return r});await page.waitForTimeout(200);
  await tap('#oli-dlg [data-oli="dong"]');await page.waitForTimeout(150);
  let b2=await page.evaluate(()=>({mo:[...document.querySelectorAll('#i-hinh button:not(.khoa)')].map(b=>b.dataset.h).join(''),hop:document.getElementById('dlg').open}));
  ok('bấm con vật còn khoá mở Cửa hàng; mua Bướm xong là chọn được ngay',a.mo&&a.tab==='Cửa hàng'&&b2.hop&&b2.mo.endsWith('🐬🦋'),{a:a,b:b2});
  await page.evaluate(()=>{[...document.querySelectorAll('#i-hinh button')].find(b=>b.dataset.h==='🦋').click()});await tap('#b-luu');await page.waitForTimeout(250);
  a=await page.evaluate(()=>({hinh:HS.dang().hinh,the:document.querySelector('#the .av').textContent,gem:OLI.trangThai().gem}));ok('bé dùng con Bướm vừa mua',a.hinh==='🦋'&&a.the==='🦋'&&a.gem===40,a);

  /* ===== 11. Ngày hôm sau ===== */
  await ngay(1);await go('index.html');await page.waitForTimeout(300);
  a=await page.evaluate(()=>{const s=OLI.trangThai(),c=document.querySelector('#oli-thanh .oli-c'),h=HS.dang();return {hinh:document.getElementById('hs-hinh').textContent,lua:c.textContent,nguoi:c.classList.contains('oli-nguoi'),q:s.day.q.map(q=>q.got+'/'+q.done).join(),dxp:s.day.xp,loi:document.querySelector('#oli-noi p').textContent,k:OLI_LOI.loiNhac(s,Date.now(),{ten:h.ten,gio:new Date().getHours(),bxh:[]}).k}});
  ok('ngày 2: chuỗi 1 chờ học (nút xám), nhiệm vụ mới, Oli nhắc giữ chuỗi',a.hinh==='🦋'&&a.lua==='🔥1'&&a.nguoi&&a.q==='0/0,0/0,0/0'&&a.dxp===0&&(a.k==='chuoi'||a.k==='toi')&&/chuỗi 1 ngày/i.test(a.loi),a);await shot('12-ngay2');
  await go('st/kns.html#bai-2');k=await lam();s1=await st();m=await dongMung();
  ok('ngày 2: học một bài, chuỗi lên 2',s1.st.n===2&&s1.st.best===2&&/Chuỗi 2 ngày/.test(k.lua)&&m&&/Chuỗi 2 ngày!/.test(m.the[0])&&/2 ngày liên tiếp/.test(m.nho[0]),{st:s1.st,m:m});

  /* ===== 12. Nghỉ một ngày: khiên giữ chuỗi ===== */
  await ngay(3);await go('index.html');await page.waitForTimeout(300);s1=await st();
  a=await page.evaluate(()=>({loi:document.querySelector('#oli-noi p').textContent,lua:document.querySelector('#oli-thanh .oli-c').textContent}));
  ok('nghỉ 1 ngày: tự dùng 1 khiên, chuỗi 2 còn nguyên, Oli báo',s1.st.n===2&&s1.st.fz===1&&s1.st.bg.length===1&&/khiên/.test(a.loi)&&a.lua==='🔥2',{st:s1.st,a:a});
  await tap('#oli-thanh .oli-c');await page.waitForTimeout(250);
  a=await page.evaluate(()=>({giu:document.querySelectorAll('#oli-dlg .oli-lich i.oli-giu').length,hoc:document.querySelectorAll('#oli-dlg .oli-lich i.oli-hoc').length}));ok('lịch: 2 ô đã học, 1 ô có khiên',a.giu===1&&a.hoc===2,a);await shot('13-lich-khien');
  await tap('#oli-dlg [data-oli="dong"]');await go('st/kns.html#bai-3');k=await lam();s1=await st();await dongMung();ok('học lại: chuỗi 3',s1.st.n===3,s1.st);

  /* ===== 13. Nghỉ nhiều ngày: chuỗi dừng, lời nhắc không trách ===== */
  await ngay(7);await go('index.html');await page.waitForTimeout(300);s1=await st();
  a=await page.evaluate(()=>({loi:document.querySelector('#oli-noi p').textContent,lua:document.querySelector('#oli-thanh .oli-c').textContent}));
  ok('nghỉ 3 ngày, chỉ còn 1 khiên: chuỗi về 0, khiên không bị tiêu oan, lời nhắc nhẹ nhàng',s1.st.n===0&&s1.st.mat===3&&s1.st.fz===1&&s1.st.best===3&&/Không sao cả/.test(a.loi)&&!/buồn|thất vọng|tệ|lười/.test(a.loi)&&a.lua==='🔥0',{st:s1.st,a:a});await shot('14-mat-chuoi');
  await go('st/kns.html#bai-4');k=await lam();s1=await st();m=await dongMung();ok('học lại: chuỗi mới bắt đầu từ 1',s1.st.n===1&&s1.st.mat===0&&m&&/Một chuỗi mới bắt đầu/.test(m.nho[0]),{st:s1.st,m:m});

  /* ===== 14. Hai bé, xếp hạng tuần, vô địch ===== */
  a=await page.evaluate(()=>{const chip=HS.dang(),kien=HS.them({ten:'Kiến',lop:2,hinh:'🐜'}),w=OLI_LOI.wIdx(OLI_LOI.dIdx(Date.now())),s=OLI.trangThai();s.wk={w:w,xp:300};localStorage.setItem('oli',JSON.stringify(s));
    const o=OLI_LOI.moi();o.wk={w:w,xp:120};o.xp=120;localStorage.setItem('hs.'+kien.id+'/oli',JSON.stringify(o));return {chip:chip.id,kien:kien.id,w:w,gem:s.gem}});
  const ID=a;await go('index.html');await tap(NV);await page.waitForTimeout(200);await tap('#oli-dlg [data-t="xh"]');await page.waitForTimeout(200);
  a=await page.evaluate(()=>[...document.querySelectorAll('#oli-dlg .oli-bxh li')].map(li=>li.querySelector('.oli-thu').textContent+li.querySelector('b').textContent+':'+li.querySelector('.oli-diem').textContent+(li.classList.contains('oli-toi')?'*':'')));
  ok('xếp hạng tuần: Chip 300 đứng trên Kiến 120',a.join('|')==='🥇Chip:300 XP*|🥈Kiến:120 XP',a);await shot('15-xephang');await tap('#oli-dlg [data-oli="dong"]');
  const thu=await page.evaluate(()=>OLI_LOI.thu(OLI_LOI.dIdx(Date.now())));const sangTuan=7+((8-thu)%7||7);   // ngày đang dời là 7; nhảy tới thứ Hai kế tiếp
  await ngay(sangTuan);await go('index.html');await page.waitForTimeout(300);s1=await st();
  a=await page.evaluate(()=>({loi:document.querySelector('#oli-noi p').textContent,thu:OLI_LOI.thu(OLI_LOI.dIdx(Date.now()))}));
  ok('sang tuần mới: Chip vô địch tuần trước, +20 ngọc, Oli báo tin',a.thu===1&&s1.tot.vd===1&&s1.gem===ID.gem+20&&s1.wk.xp===0&&/đứng đầu bảng xếp hạng/.test(a.loi),{a:a,vd:s1.tot.vd,gem:[ID.gem,s1.gem]});await shot('16-vodich');
  await go('index.html');a=await page.evaluate(()=>document.querySelector('#oli-noi p').textContent);ok('tin vô địch chỉ báo một lần',!/đứng đầu bảng xếp hạng/.test(a),a);
  await page.evaluate(id=>HS.chon(id),ID.kien);await go('index.html');s1=await st();
  await tap(NV);await page.waitForTimeout(200);await tap('#oli-dlg [data-t="xh"]');await page.waitForTimeout(200);
  a=await page.evaluate(()=>({ghi:document.querySelector('#oli-dlg .oli-nd').textContent,ten:document.getElementById('ten').textContent}));
  ok('đổi sang Kiến: không được thưởng vô địch, bảng ghi tuần trước Chip dẫn đầu',a.ten==='Kiến'&&s1.tot.vd===0&&s1.gem===0&&/Tuần trước: Chip dẫn đầu với 300 XP/.test(a.ghi),{a:a,s:[s1.tot.vd,s1.gem]});
  await tap('#oli-dlg [data-t="hh"]');await page.waitForTimeout(200);a=await page.evaluate(()=>document.querySelectorAll('#oli-dlg .oli-h1').length);ok('nhà có hai bé: hiện đủ 11 loại huy hiệu',a===11,a);
  await tap('#oli-dlg [data-oli="dong"]');await page.evaluate(id=>HS.chon(id),ID.chip);

  /* ===== 15. Sao lưu, khôi phục, xoá ===== */
  await go('ho-so.html');await tap('#b-xuat');await page.waitForTimeout(200);
  a=await page.evaluate(()=>{const d=document.getElementById('dlg-ph');if(!d||!d.open)return false;const m=/(\d+) × (\d+)/.exec(document.getElementById('ph-cau').textContent);document.getElementById('ph-tl').value=String(m[1]*m[2]);document.getElementById('ph-ok').click();return !d.open});
  ok('sao lưu phải qua cổng phụ huynh (qua một lần, các bước nhập và xoá sau đó không hỏi lại)',a===true,a);await page.waitForTimeout(300);
  a=await page.evaluate(()=>{const o=JSON.parse(document.getElementById('t-xuat').value),x=JSON.parse(o.dl.oli);const r={co:'oli' in o.dl,xp:x.xp,inv:x.inv.join()};
    o.dl.constructor='{"a":1}';o.dl.toString='1';x.gem=1e12;x.xp='<b>';x.inv=['a:🐬','xyz','<img>'];x.khung='lua';x.goal=7;x.st.fz=99;x.ach={lua:99,la:1};o.dl.oli=JSON.stringify(x);o.hoSo.ten='Bản sao';document.getElementById('t-nhap').value=JSON.stringify(o);document.getElementById('b-nhap').click();
    const h=HS.dang(),s=OLI_LOI.sach(HS.doc(h.id,'oli',null));r.rac=HS.doc(h.id,'constructor','không')+'/'+HS.doc(h.id,'toString','không');return Object.assign(r,{ten:h.ten,n:HS.ds().length,gem:s.gem,xp2:s.xp,inv2:s.inv.join(),khung:s.khung,goal:s.goal,fz:s.st.fz,lua:s.ach.lua,la:s.ach.la,id:h.id})});
  ok('sao lưu mang theo dữ liệu Oli; khôi phục dữ liệu bị sửa bậy thì ép về khuôn',a.co&&a.rac==='không/không'&&a.inv==='a:🐬,k:vang,a:🦋'&&a.ten==='Bản sao'&&a.n===3&&a.gem===1e6&&a.xp2===0&&a.inv2==='a:🐬'&&a.khung===''&&a.goal===40&&a.fz===2&&a.lua===8&&a.la===undefined,a);
  const banSao=a.id;await tap('#b-sua');await page.waitForTimeout(150);await tap('#b-xoa1');await page.waitForTimeout(100);await tap('#b-xoa2');await page.waitForTimeout(250);
  a=await page.evaluate(id=>{const ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));return {con:ks.filter(k=>k.indexOf('hs.'+id+'/')===0).length,n:HS.ds().length}},banSao);ok('xoá hồ sơ: dữ liệu Oli của hồ sơ đó cũng mất',a.con===0&&a.n===2,a);
  await page.evaluate(id=>HS.chon(id),ID.chip);

  /* ===== 16. Trò chơi Toán Vui ===== */
  await go('g1/index.html');s0=await st();await tap('#startBtn');await page.waitForTimeout(500);
  const choi=async()=>{for(let i=0;i<90;i++){const end=await page.evaluate(()=>!document.getElementById('endScreen').classList.contains('hidden'));if(end)break;
      if(await page.$('#opts .key')){await tap('#opts .key[data-k="3"]');await tap('#opts .key[data-k="ok"]')}else await tap('#opts .opt:not(:disabled)');
      await page.waitForTimeout(90);await tap('#nextBtn');await page.waitForTimeout(90)}
    await page.waitForTimeout(500);
    return page.evaluate(()=>{const e=document.getElementById('endScreen'),m=/(\d+)\/(\d+)/.exec(document.getElementById('endInfo').textContent),th=[...e.querySelectorAll('.oli-thuong')],br=e.querySelectorAll('.btnrow');
      return {hien:!e.classList.contains('hidden'),r:+m[1],n:+m[2],soDai:th.length,truoc:th[0]&&(th[0].compareDocumentPosition(br[0])&4)>0,xp:+(/\+(\d+) XP/.exec((e.querySelector('.oli-xp')||{}).textContent||'')||[])[1],ghi:(e.querySelector('.oli-ghi')||{}).textContent||'',lai:!document.getElementById('retryBtn').classList.contains('hidden'),tran:document.documentElement.scrollWidth>innerWidth+1}})};
  k=await choi();s1=await st();
  ok('trò chơi: hết ván có dải thưởng, XP đúng công thức',k.hien&&k.soDai===2&&k.truoc&&k.xp===s1.xp-s0.xp&&k.xp===await page.evaluate(([r,n])=>OLI_LOI.xpBai(r,n,0,1),[k.r,k.n])&&!k.tran,{k:k,d:s1.xp-s0.xp});
  ok('trò chơi: giữ chuỗi, được đếm một bài, không tính là một sổ tay',s1.bai['toan-vui-1#luot']&&!s1.so['toan-vui-1']&&s1.day.n===s0.day.n+1&&s1.st.hoc===s1.day.d,{bai:s1.bai['toan-vui-1#luot'],so:Object.keys(s1.so)});
  await page.evaluate(()=>{const e=document.querySelector('#endScreen .oli-thuong');if(e)e.scrollIntoView({block:'center'})});await shot('17-trochoi');await dongMung();
  if(k.lai){await tap('#retryBtn');await page.waitForTimeout(400);const n0=s1.day.n;k=await choi();s2=await st();ok('trò chơi: «Luyện lại câu sai» là lượt ngắn, +3 XP, không đếm thành một bài',k.xp===3&&s2.xp-s1.xp===3&&s2.day.n===n0&&/Luyện lại câu sai/.test(k.ghi),{k:k,n:[n0,s2.day.n]});await dongMung()}
  else R.push('· trò chơi: ván này không sai câu nào nên không thử được «Luyện lại câu sai»');

  /* ===== 17. Số lớn trên màn hẹp ===== */
  await dat('s.gem=123456;s.st.n=365;s.st.best=365;s.st.den=s.st.hoc=s.day.d;s.xp=98765');await go('index.html');
  a=await page.evaluate(()=>({cd:Math.round(document.getElementById('nut-cd').getBoundingClientRect().right),vw:innerWidth,tran:document.documentElement.scrollWidth>innerWidth+1,ten:Math.round(document.querySelector('a.who').getBoundingClientRect().width),ngoc:document.querySelectorAll('#oli-thanh .oli-c')[1].textContent}));
  ok('số rất lớn (chuỗi 365, ngọc 123456) vẫn không tràn thanh trên, con vật của bé còn nguyên',a.cd<=a.vw&&!a.tran&&a.ten>=48&&a.ngoc==='💎123k',a);await shot('18-so-lon');
  /* ===== 18. Bé đã học từ trước khi có Oli ===== */
  a=await page.evaluate(()=>{const h=HS.them({ten:'Gấu',lop:2,hinh:'🐻'}),t=Date.now(),N=864e5;localStorage.setItem('hs.'+h.id+'/nk',JSON.stringify([[t-2*N,'sotay-toan2','1',6,6,3],[t-N,'sotay-toan2','2',4,6,2],[t-N+5e3,'sotay-tv2','1',6,6,3],[t-3e4,'sotay-toan2','3',3,6,1]]));
    localStorage.setItem('hs.'+h.id+'/bk.sotay-toan2',JSON.stringify({s:{1:3,2:2,3:1},read:true,last:3}));HS.chon(h.id);return h.id});
  await go('index.html');s1=await st();
  b2=await page.evaluate(()=>({lua:document.querySelector('#oli-thanh .oli-c').textContent,di:(document.querySelector('#oli-noi .oli-di')||{getAttribute:()=>null}).getAttribute('href'),ten:document.getElementById('ten').textContent}));
  ok('bé có nhật kí cũ nhưng chưa có Oli: XP, số bài, chuỗi 3 ngày được dựng lại; «Học tiếp» tới bài kế',b2.ten==='Gấu'&&s1.xp===27+18+27+16&&s1.tot.n===4&&s1.st.n===3&&s1.st.hoc===s1.day.d&&b2.lua==='🔥3'&&b2.di==='st/toan2.html#bai-4',{s:[s1.xp,s1.tot.n,s1.st],b:b2});
  /* ===== 19. Lời khen khi đúng liên tiếp ===== */
  await go('st/toan2.html#bai-4');await tap('[data-ph="luyen"]');await page.waitForTimeout(300);
  a=await page.evaluate(()=>{OLI.cau(true);OLI.cau(true);OLI.cau(true);const t=document.getElementById('oli-toast'),r=t.getBoundingClientRect(),s=OLI.trangThai();return {chu:t.textContent,hien:t.classList.contains('oli-hien'),trong:r.left>=0&&r.right<=innerWidth,combo:s.day.combo}});
  ok('đúng 3 câu liên tiếp: Oli khen nhanh, mạch được ghi',/3 câu đúng liên tiếp/.test(a.chu)&&a.hien&&a.trong&&a.combo>=3,a);await page.waitForTimeout(300);await shot('19-khen');
  a=await page.evaluate(()=>{OLI.cau(false);OLI.cau(true);return OLI.trangThai().day.combo});ok('sai một câu thì mạch tính lại từ đầu, kỉ lục trong ngày giữ nguyên',a===3,a);
  await ngay(0);
  console.log(R.join('\n'));console.log(hong?('HỎNG '+hong+' / '+R.length):('ĐẠT cả '+R.filter(x=>x[0]==='✓').length+' phép kiểm'));
};
