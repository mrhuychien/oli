// Đảo Lớp 1–5 vẽ bằng SVG: đủ môn, đúng liên kết, nhãn không đè nhau, bấm trúng công trình nào mở đúng sổ tay ấy, bàn phím, kệ sách, đổi cỡ màn, tiến độ của bé.
// Chạy: node tools/shot.js http://127.0.0.1:8766/index.html /tmp/s/dao tools/t-dao.js 1280 800      (thêm DAO="lop-1 lop-4" để chỉ thử vài đảo, ANH=1 để chụp ảnh)
module.exports=async(page,shot)=>{
  const R=[],ok=(t,c,x)=>{R.push((c?'✓ ':'✗ ')+t+(!c&&x!==undefined?' → '+JSON.stringify(x).slice(0,600):''))};
  const B=page.url().split('#')[0],vp=page.viewportSize(),cam=vp.width<700;
  const C=['toan','tv','ta','tnxh','dd','an','mt','tc','tn','tvui'],D3=['toan','tv','ta','tnxh','dd','th','cn','an','mt','tc','tn','tvui'],D4=['toan','tv','ta','kh','lsdl','dd','th','cn','an','mt','tc','tn','tvui'];
  const MON={1:C,2:C,3:D3,4:D4,5:D4},VB={doc:w=>w===720,c3:w=>w===1080,n3:(w,h)=>w===1536&&h===1100,n2:(w,h)=>h===826};
  const KIEU={'360x640':'doc','390x780':'doc','768x1024':'c3','800x900':'c3','820x600':'c3','1024x768':'n3','1280x800':'n2','1366x768':'n2','1920x1080':'n3'}[vp.width+'x'+vp.height];
  const kieuCua=vb=>{const a=vb.split(' ').map(Number);return Object.keys(VB).filter(k=>VB[k](a[2],a[3]))[0]||'?'};
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  const doDao=()=>page.evaluate(async()=>{
    const m=document.getElementById('lop-map');if(!m)return null;const mr=m.getBoundingClientRect(),as=[...m.querySelectorAll('.lop-a')],o={};
    const hop=e=>{const r=e.getBoundingClientRect();return [r.left+scrollX,r.top+scrollY,r.right+scrollX,r.bottom+scrollY]};
    const de=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
    o.vb=m.querySelector('svg.dv').getAttribute('viewBox');o.g=as.map(a=>a.dataset.g);o.href=as.map(a=>a.getAttribute('href'));o.ten=as.map(a=>a.querySelector('b').textContent);o.phu=as.map(a=>a.querySelector('small').textContent);
    o.aria=as.every(a=>(a.getAttribute('aria-label')||'').length>12);o.chu=[Math.min(...as.map(a=>parseFloat(getComputedStyle(a.querySelector('b')).fontSize))),Math.min(...as.map(a=>parseFloat(getComputedStyle(a.querySelector('small')).fontSize)))];
    const nh=as.map(a=>hop(a.querySelector('.lop-b'))),bn=[...m.querySelectorAll('.lop-ben')];o.de=[];
    for(let i=0;i<nh.length;i++)for(let j=i+1;j<nh.length;j++)if(de(nh[i],nh[j])>6)o.de.push(o.ten[i]+' × '+o.ten[j]);
    bn.forEach(b=>{const r=hop(b);nh.forEach((x,i)=>{if(de(r,x)>6)o.de.push(b.textContent+' × '+o.ten[i])})});
    o.che=[];as.forEach((a,i)=>{const g=m.querySelector('.dv-ct[data-g="'+a.dataset.g+'"] .dv-nv');if(!g)return;const r=hop(g),S=(r[2]-r[0])*(r[3]-r[1]);nh.forEach((x,j)=>{if(j===i)return;const d=de(r,x);if(d>S*.03)o.che.push(o.ten[j]+' che '+o.ten[i]+' '+Math.round(100*d/S)+'%')})});
    const ML=mr.left+scrollX,MR=mr.right+scrollX;o.ngoai=nh.map((x,i)=>x[0]<ML-1||x[2]>MR+1?o.ten[i]:null).filter(Boolean).concat(bn.filter(b=>{const r=hop(b);return r[0]<ML-1||r[2]>MR+1}).map(b=>b.textContent));
    o.tran=document.documentElement.scrollWidth>innerWidth+1;o.ben=bn.map(b=>b.textContent+'|'+b.dataset.go);o.nut=[...document.querySelectorAll('.lop-dau [data-go]')].map(b=>b.textContent+'|'+b.dataset.go+'|'+(b.offsetParent?1:0));
    /* bấm trúng: tâm nhãn, bốn góc nhãn và tâm công trình đều phải thuộc đúng thẻ a của nó */
    o.truot=[];for(const a of as){a.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,20));const b=a.querySelector('.lop-b').getBoundingClientRect(),v=a.querySelector('.lop-v').getBoundingClientRect();
      const P=[[b.left+b.width/2,b.top+b.height/2],[b.left+6,b.top+b.height/2],[b.right-6,b.top+b.height/2],[b.left+b.width/2,b.top+3],[b.left+b.width/2,b.bottom-3],[v.left+v.width/2,v.top+v.height/2],[v.left+v.width/2,v.top+v.height*.25]];   /* nhãn bo tròn hai đầu: thử tâm và bốn điểm giữa cạnh */
      P.forEach((p,i)=>{const e=document.elementFromPoint(p[0],p[1]),t=e&&e.closest('.lop-a');if(t!==a)o.truot.push(a.dataset.g+'#'+i+'→'+(t?t.dataset.g:(e?e.tagName+'.'+e.className:'null')))})}
    scrollTo(0,0);
    o.co=await Promise.all(o.href.map(u=>/^https:\/\//.test(u)?'ngoai':fetch(u,{method:'HEAD'}).then(r=>r.status).catch(()=>0)));
    o.tieuDe=document.getElementById('tieu-de-dao').textContent;o.sub=document.querySelector('.lop-sub').textContent;o.und=/undefined|NaN|\[object/.test(document.getElementById('dao').innerText);
    return o});
  await page.waitForTimeout(600);
  for(const k of (process.env.DAO||'lop-1 lop-2 lop-3 lop-4 lop-5').split(' ')){
    const so=+k.slice(4),T='Đảo Lớp '+so+': ';
    await page.goto(B+'#'+k,{waitUntil:'load'});await page.waitForTimeout(900);
    const o=await doDao();if(!o){ok(T+'có bản vẽ',false);continue}
    const kieu=kieuCua(o.vb);
    ok(T+'bố cục '+kieu+(KIEU?' (đúng cỡ màn)':''),KIEU?kieu===KIEU:kieu!=='?',o.vb);
    ok(T+'đủ '+MON[so].length+' công trình, đúng thứ tự môn',JSON.stringify(o.g)===JSON.stringify(MON[so]),o.g);
    ok(T+'liên kết: sổ trong trang mở được, sổ cũ là liên kết ngoài',o.href.every((u,i)=>(/^(st\/[a-z0-9]+\.html|g\d\/index\.html)$/.test(u)&&o.co[i]===200)||(/^https:\/\/claude\.ai\//.test(u)&&o.co[i]==='ngoai')),o.href.map((u,i)=>u+':'+o.co[i]));
    ok(T+'tên, phụ đề, nhãn đọc màn hình',o.ten.every(x=>x.length>2)&&o.phu.every(x=>x.length>2)&&o.aria&&!o.und&&o.tieuDe==='Đảo Lớp '+so&&new RegExp('· '+(MON[so].length-1)+' sổ tay và trò chơi Toán Vui$').test(o.sub),{ten:o.ten,phu:o.phu,sub:o.sub,und:o.und});
    ok(T+'cỡ chữ nhãn đọc được ('+o.chu.map(x=>x.toFixed(1)).join('/')+'px)',o.chu[0]>=13.5&&o.chu[1]>=9,o.chu);
    ok(T+'nhãn không đè nhau, không đè biển chỉ đường',!o.de.length,o.de);
    ok(T+'nhãn không che nhân vật của môn khác',!o.che.length,o.che);
    ok(T+'nhãn nằm trong bản đồ, trang không tràn ngang',!o.ngoai.length&&!o.tran,{ngoai:o.ngoai,tran:o.tran});
    ok(T+'bấm nhãn hay công trình đều trúng đúng môn',!o.truot.length,o.truot);
    const sau=so<5?'lop-'+(so+1):'mo-rong',tenSau=so<5?'Đảo Lớp '+(so+1)+' →':'Đảo Mở rộng →',truoc=so>1?'← Đảo Lớp '+(so-1)+'|lop-'+(so-1):'← Bản đồ|';
    const ngang=kieu==='n3'||kieu==='n2';
    ok(T+'biển ở bến tàu',ngang?o.ben.join()===truoc+','+tenSau+'|'+sau:o.ben.join()===tenSau+'|'+sau,o.ben);
    ok(T+'nút đầu trang',o.nut[0]==='← Bản đồ||1'&&o.nut.some(x=>x.startsWith(tenSau+'|'+sau)),o.nut);
    if(process.env.ANH)await shot(k+'-'+vp.width);
    /* kệ sách */
    let a=await page.evaluate(()=>{const nk=document.getElementById('nut-ke'),ke=document.getElementById('ke'),r={an0:ke.hidden};nk.click();r.mo=!ke.hidden&&nk.getAttribute('aria-expanded')==='true';r.sach=ke.querySelectorAll('.shelf .row > *').length;r.tro=ke.querySelectorAll('.games > *').length;r.lk=[...ke.querySelectorAll('a[href]')].map(x=>x.getAttribute('href'));nk.click();r.an1=ke.hidden&&nk.textContent==='Kệ sách';return r});
    ok(T+'kệ sách mở ra đủ '+(MON[so].length-1)+' sổ tay và trò chơi, đóng lại được',a.an0&&a.mo&&a.an1&&a.sach===MON[so].length-1&&a.tro>=1,a);
    await page.waitForTimeout(650);await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(80);   /* mở kệ thì trang cuộn êm tới kệ: chờ cuộn xong rồi mới thử tiếp */
    /* bàn phím và rê chuột */
    a=await page.evaluate(()=>{const as=[...document.querySelectorAll('#lop-map .lop-a')],g=q=>document.querySelector('#lop-map .dv-ct[data-g="'+q+'"]'),r={};as[1].focus();r.focus=document.activeElement===as[1]&&g(as[1].dataset.g).classList.contains('on');as[1].blur();r.blur=!g(as[1].dataset.g).classList.contains('on');r.tab=as.every(x=>x.tabIndex===0);r.nhom=document.querySelectorAll('#lop-map .dv-ct').length;return r});
    ok(T+'bàn phím: tiêu điểm tới nhãn thì nhân vật nhảy mừng',a.focus&&a.blur&&a.tab&&a.nhom===MON[so].length,a);
    if(!cam){const b=await page.evaluate(()=>{const e=document.querySelector('#lop-map .lop-a[data-g="tv"] .lop-b');e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});
      await page.mouse.move(b[0],b[1]);await page.waitForTimeout(120);a=await page.evaluate(()=>document.querySelector('#lop-map .dv-ct[data-g="tv"]').classList.contains('on'));
      await page.mouse.move(2,2);await page.waitForTimeout(120);const a2=await page.evaluate(()=>document.querySelector('#lop-map .dv-ct[data-g="tv"]').classList.contains('on'));ok(T+'rê chuột vào nhãn thì nhân vật nhảy mừng, rời ra thì hạ xuống',a===true&&a2===false,[a,a2])}
    /* bấm thật vào nhãn Toán và vào công trình Toán Vui */
    for(const [g,cho,mau] of [['toan','.lop-b',so<3?new RegExp('/st/toan'+so+'\\.html$'):null],['tvui','.lop-v',new RegExp('/g'+so+'/index\\.html$')]]){
      const href=o.href[o.g.indexOf(g)];if(/^https:/.test(href)||(mau===null&&!/^st\//.test(href))){continue}
      await page.goto(B+'#'+k,{waitUntil:'load'});await page.waitForTimeout(700);
      const p=await page.evaluate(([g,cho])=>{const e=document.querySelector('#lop-map .lop-a[data-g="'+g+'"] '+cho);e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},[g,cho]);
      await Promise.all([page.waitForNavigation({waitUntil:'load',timeout:15000}).catch(()=>null),cam?page.touchscreen.tap(p[0],p[1]):page.mouse.click(p[0],p[1])]);await page.waitForTimeout(500);
      const u=page.url().split('#')[0];ok(T+'bấm '+(cho==='.lop-b'?'nhãn':'công trình')+' '+g+' mở '+href,u.endsWith('/'+href)&&(!mau||mau.test(u)),u)}
  }
  /* đổi cỡ màn: bản vẽ dựng lại theo bố cục mới, không mất công trình */
  await page.goto(B+'#lop-4',{waitUntil:'load'});await page.waitForTimeout(700);const ds=[];
  for(const [w,h] of [[390,780],[800,900],[1024,768],[1280,800],[1920,1080],[vp.width,vp.height]]){await page.setViewportSize({width:w,height:h});await page.waitForTimeout(450);
    ds.push(await page.evaluate(()=>{const m=document.getElementById('lop-map');return m?m.querySelector('svg.dv').getAttribute('viewBox')+'|'+m.querySelectorAll('.lop-a').length+'|'+(document.documentElement.scrollWidth>innerWidth+1?'tràn':'vừa')+'|'+getComputedStyle(m).fontSize:null}))}
  const kk=ds.map(x=>x?kieuCua(x.split('|')[0]):'?');ok('đổi cỡ màn: dọc → ba cột → ba hàng → hai hàng → ba hàng',kk.slice(0,5).join()==='doc,c3,n3,n2,n3'&&ds.every(x=>x&&x.split('|')[1]==='13'&&x.split('|')[2]==='vừa'),ds);
  /* tiến độ của bé hiện trên nhãn: làm một bài Toán lớp 1 rồi quay lại đảo */
  if(!process.env.DAO||/lop-1/.test(process.env.DAO)){
    await page.goto(B.replace(/index\.html$/,'')+'st/toan1.html#bai-1',{waitUntil:'load'});await page.waitForTimeout(600);
    await tap('[data-ph="luyen"]');await page.waitForTimeout(300);
    for(let i=0;i<14;i++){if(await page.$('.st-kq'))break;if(await page.$('.st-opt'))await tap('.st-opt');else{let g=0;while(await tap('#st-bank .st-chip')&&g++<30)await page.waitForTimeout(40)}
      await page.waitForTimeout(160);if(!(await tap('[data-act="nextq"]')))await tap('[data-act="next"]');await page.waitForTimeout(220)}
    const xong=!!(await page.$('.st-kq'));
    await page.goto(B+'#lop-1',{waitUntil:'load'});await page.waitForTimeout(900);
    const a=await page.evaluate(()=>{const x=document.querySelector('#lop-map .lop-a[data-g="toan"]'),y=document.querySelector('#lop-map .lop-a[data-g="tv"]');return {phu:x.querySelector('small').textContent,thanh:!!x.querySelector('.lop-tt i i, .lop-tt > i'),hn:!!x.querySelector('.lop-hn'),aria:x.getAttribute('aria-label'),tv:y.querySelector('small').textContent,tvhn:!!y.querySelector('.lop-hn')}});
    ok('làm xong một bài Toán 1: nhãn hiện tiến độ, thanh tiến độ và dấu «Hôm nay»; môn khác không đổi',xong&&/^\d+\/\d+ bài$/.test(a.phu)&&a.thanh&&a.hn&&/đã học \d+ trên \d+ bài/.test(a.aria)&&!/\//.test(a.tv)&&!a.tvhn,a);
    if(process.env.ANH)await shot('tien-do-'+vp.width)}
  console.log(R.join('\n'));console.log('ĐẢO '+vp.width+'×'+vp.height+': '+R.filter(x=>x[0]==='✓').length+'/'+R.length);
};
