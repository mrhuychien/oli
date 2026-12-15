// Bản đồ chính của hub: bảy điểm đến đều bấm được (biển gỗ + thân đảo), rê chuột biển đổi vàng, thứ tự Tab, không tràn ngang.
//   node tools/shot.js http://127.0.0.1:8766/index.html /tmp/s/x tools/t-bando.js 1280 800     (RA=tệp.png: chụp cận lúc rê chuột vào Lớp 2)
// Màn dọc: bản đồ rộng hơn màn và cuộn ngang, nên trước mỗi phép thử đều cuộn điểm đến vào giữa màn.
module.exports=async(page,shot)=>{const B=page.url().split('#')[0];await page.goto(B,{waitUntil:'load'});await page.waitForTimeout(1800);
  let ok=0,sai=0;const T=(d,t)=>{if(d)ok++;else{sai++;console.log('  SAI:',t)}};
  const vang=c=>{const m=/rgb\((\d+), (\d+), (\d+)\)/.exec(c);return !!m&&Math.abs(m[1]-255)<=4&&Math.abs(m[2]-226)<=4&&Math.abs(m[3]-122)<=4}; /* #FFE27A, chấp nhận lệch 1–2 đơn vị lúc đang chuyển màu */
  const ds=['lop-1','lop-2','lop-3','lop-4','lop-5','mo-rong','phong-choi'];
  /* cuộn điểm đến k vào giữa màn rồi trả về tâm vùng bấm, tâm biển (toạ độ màn hình) và phần tử đang nằm trên cùng ở hai chỗ ấy */
  const vi=k=>page.evaluate((k)=>{const st=document.querySelector('#stage'),mp=document.querySelector('#map'),p=mp.querySelector('.hot polygon[data-go="'+k+'"]'),b=mp.querySelector('.sign[data-go="'+k+'"],.hit[data-go="'+k+'"]');
    if(!p||!b)return {thieu:(!p?'vùng bấm ':'')+(!b?'biển':'')};
    const pts=p.getAttribute('points').trim().split(/\s+/).map(s=>s.split(',').map(Number)),cx=pts.reduce((a,c)=>a+c[0],0)/pts.length,cy=pts.reduce((a,c)=>a+c[1],0)/pts.length;
    const kk=mp.getBoundingClientRect().width/1672;st.scrollLeft=Math.max(0,cx*kk-st.clientWidth/2);
    const m=mp.getBoundingClientRect(),px=m.left+cx*kk,py=m.top+cy*kk,r=b.getBoundingClientRect(),sx=r.left+r.width/2,sy=r.top+r.height/2;
    const go=e=>e&&e.closest('[data-go]')?e.closest('[data-go]').getAttribute('data-go'):null,e2=document.elementFromPoint(sx,sy);
    return {px,py,sx,sy,w:r.width,h:r.height,trenP:go(document.elementFromPoint(px,py)),trung:e2===b||b.contains(e2),ten:b.getAttribute('aria-label')||b.textContent}},k);
  const tt=await page.evaluate(()=>({mini:document.querySelectorAll('#map .mini').length,tran:document.documentElement.scrollWidth-innerWidth}));
  T(tt.mini===0,'còn nút .mini');T(tt.tran<=0,'tràn ngang '+tt.tran);
  const ghi=[];
  for(const k of ds){const v=await vi(k);if(v.thieu){T(false,'thiếu '+v.thieu+' của '+k);continue}
    T(v.trenP===k,'tâm vùng bấm '+k+' đang thuộc '+v.trenP);T(v.trung,'tâm biển '+k+' bị che');T(v.h>=24||v.w>=44,'biển '+k+' quá nhỏ: '+Math.round(v.w)+'x'+Math.round(v.h));ghi.push(k+'«'+v.ten+'» '+Math.round(v.w)+'x'+Math.round(v.h))}
  console.log('biển:',ghi.join(' | '));
  // rê chuột (máy thử vẽ WebGL bằng phần mềm nên khung hình chậm: chờ hết chuyển màu .15s)
  for(const k of ['lop-1','lop-2','mo-rong','lop-4']){const v=await vi(k);await page.mouse.move(v.sx,v.sy);await page.waitForTimeout(700);
    const r=await page.evaluate((k)=>{const b=document.querySelector('#map .sign[data-go="'+k+'"]'),p=document.querySelector('#map .hot polygon[data-go="'+k+'"]');return {mau:getComputedStyle(b).color,pon:p.classList.contains('on'),fill:getComputedStyle(p).fill}},k);
    T(vang(r.mau),'rê vào biển '+k+' chưa đổi vàng: '+r.mau);T(r.pon,'rê biển '+k+' mà vùng bấm chưa .on');T(/rgba\(255, 255, 255, 0\)/.test(r.fill),'vùng bấm '+k+' còn lớp phủ: '+r.fill);
    if(process.env.RA&&k==='lop-2')await page.screenshot({path:process.env.RA,type:'png',clip:{x:Math.max(0,v.sx-170),y:Math.max(0,v.sy-170),width:340,height:240}});
    await page.mouse.move(v.px,v.py-(k==='lop-4'?0:18));await page.waitForTimeout(700);
    const r2=await page.evaluate((k)=>getComputedStyle(document.querySelector('#map .sign[data-go="'+k+'"]')).color,k);T(vang(r2),'rê vào thân đảo '+k+' biển chưa đổi vàng: '+r2)}
  await page.mouse.move(5,5);
  // bấm: thân đảo và biển
  for(const k of ['lop-1','lop-2','mo-rong']){let v=await vi(k);await page.mouse.click(v.px,v.py-18);await page.waitForTimeout(900);
    const h=await page.evaluate(()=>({h:location.hash,bd:document.querySelector('#ban-do').hidden,nen:getComputedStyle(document.body).backgroundImage.slice(0,30)}));T(h.h==='#'+k&&h.bd,'bấm thân đảo '+k+' → '+JSON.stringify(h));T(h.nen==='none','vào đảo rồi mà nền trang vẫn là nền bản đồ: '+h.nen);
    await page.evaluate(()=>{location.hash=''});await page.waitForTimeout(700);
    v=await vi(k);await page.mouse.click(v.sx,v.sy);await page.waitForTimeout(900);const h2=await page.evaluate(()=>location.hash);T(h2==='#'+k,'bấm biển '+k+' → '+h2);
    await page.evaluate(()=>{location.hash=''});await page.waitForTimeout(700)}
  const ve=await page.evaluate(()=>({bd:!document.querySelector('#ban-do').hidden,nen:getComputedStyle(document.body).backgroundImage.slice(0,15)}));T(ve.bd&&/^(radial|linear)/.test(ve.nen),'về bản đồ: '+JSON.stringify(ve));
  // bàn phím
  const thu=await page.evaluate(()=>[...document.querySelectorAll('#map button')].map(b=>b.getAttribute('data-go')));console.log('thứ tự Tab trong bản đồ:',thu.join(' → '));
  T(thu.join()===ds.join(),'thứ tự Tab chưa theo lớp 1→5, mở rộng, phòng chơi');
  await page.evaluate(()=>document.querySelector('#map .sign[data-go="lop-1"]').focus());await page.keyboard.press('Enter');await page.waitForTimeout(800);T(await page.evaluate(()=>location.hash)==='#lop-1','Enter trên biển Lớp 1');
  console.log('KẾT QUẢ bản đồ: '+ok+'/'+(ok+sai))};
