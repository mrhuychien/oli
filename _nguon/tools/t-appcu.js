// Kiểm việc đưa 15 app lớp 3–5 bản gốc vào gói (Ban-gop/app/): 16 liên kết ở trang chủ, từng app mở được và không gọi ra ngoài,
// nút về tủ, phông trong gói, tiến độ tách theo từng bé, «Xoá sạch», câu chữ ở trang Quyền riêng tư và Hồ sơ. Tổng 77 phép.
// Chạy (máy chủ tĩnh trỏ vào Ban-gop, ví dụ: python3 -m http.server 8767 --bind 127.0.0.1 --directory Ban-gop):
//   node _nguon/tools/shot.js http://127.0.0.1:8767/index.html /tmp/appcu _nguon/tools/t-appcu.js 1280 800
// shot.js cần Playwright và Chrome; hai đường dẫn ở đầu shot.js viết cho máy dựng cũ, sửa theo máy đang chạy.
module.exports=async(page,shot)=>{
  const B=page.url().replace(/\/(index(\.html)?)?([?#].*)?$/,''),ctx=page.context(),out=[];let hong=0;
  const ok=(ten,dk,them)=>{if(!dk)hong++;out.push((dk?'✓ ':'✗ ')+ten+(them?' — '+them:''))};
  const mo=async(duong)=>{const p=await ctx.newPage(),loi=[],ngoai=[];
    p.on('console',m=>{if(m.type()==='error')loi.push('console: '+m.text().slice(0,160))});p.on('pageerror',e=>loi.push('pageerror: '+e.message.slice(0,160)));
    p.on('requestfailed',r=>loi.push('reqfail: '+r.url().slice(0,110)));p.on('response',r=>{if(r.status()>=400)loi.push('http '+r.status()+' '+r.url().slice(0,110))});
    p.on('request',r=>{const u=r.url();if(!/^(data:|blob:|about:)/.test(u)&&!u.startsWith(B+'/'))ngoai.push(u.slice(0,110))});
    await p.goto(B+'/'+duong,{waitUntil:'load'});await p.waitForTimeout(1300);return {p,loi,ngoai}};

  // 1. trang chủ: 16 mục trỏ vào gói
  const html=await page.evaluate(()=>fetch('index.html').then(r=>r.text()));
  const us=[...html.matchAll(/u:"(app\/[^"]+)"/g)].map(m=>m[1]);
  ok('trang chủ có 16 liên kết app/…',us.length===16,us.length+' liên kết');
  ok('trang chủ không còn claude.ai/artifact',!/claude\.ai\/artifact/.test(html));
  const apps=[...new Set(us.map(u=>u.replace(/#.*/,'')))];
  ok('15 app khác nhau',apps.length===15,String(apps.length));

  // 2. từng app
  for(const a of apps){
    const {p,loi,ngoai}=await mo(a);
    const r=await p.evaluate(()=>({t:document.title,hs:typeof window.HS,mode:window.__APP_MODE,
      aNgoai:[...document.querySelectorAll('a[href]')].map(x=>x.getAttribute('href')).filter(h=>/^https?:|^\/\//.test(h)),
      ve:[...document.querySelectorAll('a[href]')].map(x=>x.getAttribute('href')).filter(h=>/^\.\.\/\.\.\/index\.html(#.*)?$/.test(h)),
      phong:[...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/["']/g,'')+' '+f.weight))].sort(),
      chu:document.body.innerText.replace(/\s+/g,' ').length,
      khoa:Object.keys(localStorage).filter(k=>!/^hs\.|^tuSach\.(hoSo|fx)$/.test(k))}));
    const ten=a.split('/')[1];
    ok(ten+': mở được, không lỗi',loi.length===0&&r.chu>80,loi.length?loi.slice(0,3).join(' | '):r.t);
    ok(ten+': không yêu cầu nào ra ngoài',ngoai.length===0,ngoai.slice(0,2).join(' | '));
    ok(ten+': có HS, không liên kết ngoài, có nút về tủ',r.hs==='object'&&r.aNgoai.length===0&&r.ve.length>=1,'về tủ ×'+r.ve.length+(r.aNgoai.length?' NGOÀI '+r.aNgoai[0]:''));
    ok(ten+': không còn khoá lưu ngoài ngăn hồ sơ',r.khoa.length===0,r.khoa.join(','));
    out.push('    phông đã nạp: '+(r.phong.join(', ')||'(chưa nạp phông nào)'));
    if(ten==='phong-thi'){ok('phong-thi: hết chế độ artifact',r.mode===undefined,String(r.mode));
      const nut=await p.evaluate(()=>{const b=document.getElementById('exportBankBtn');return b?b.textContent:null});ok('phong-thi: nút xuất không còn «(sao chép)»',nut!==null&&!/sao chép/.test(nut),String(nut))}
    await p.close()}

  // 3. đi lại giữa tủ và app
  {const {p}=await mo('app/toanvui-3/index.html');await Promise.all([p.waitForURL(/index\.html#lop-3$/),p.click('a.ts-back')]);await p.waitForTimeout(700);
    const d=await p.evaluate(()=>({dao:!document.querySelector('#dao').hidden,h:location.hash,t:document.title}));ok('Toán Vui 3 → «Về Đảo Lớp 3» mở đúng đảo',d.dao&&d.h==='#lop-3',d.t);
    await Promise.all([p.waitForURL(/app\/toan-3\/index\.html$/),p.click('a[data-id="toan-3"]')]);await p.waitForTimeout(500);ok('Đảo Lớp 3 → Sổ tay Toán 3 mở trong gói',/app\/toan-3\/index\.html$/.test(p.url()));
    const c=await p.evaluate(()=>[...document.querySelectorAll('a[href="../toanvui-3/index.html"]')].map(x=>x.target||'(cùng tab)'));ok('Toán 3 có nút «Chơi ngay» trỏ Toán Vui 3',c.length===1,c.join(','));
    await Promise.all([p.waitForURL(/\/index\.html$/),p.click('#bk-hub')]);ok('Toán 3 → «Về Tủ sổ tay» về trang chủ',/\/index\.html$/.test(p.url()));
    await p.goto(B+'/index.html#lop-4');await p.waitForTimeout(500);
    const th=await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[data-id="th-4"]')].map(x=>x.getAttribute('href')))]);ok('Đảo Lớp 4: Tin học trỏ app/tin-34/index.html#lop4',th.length===1&&th[0]==='app/tin-34/index.html#lop4',th.join(','));
    await p.close()}

  // 4. tiến độ tách theo từng bé, xoá sạch quét được
  {const {p}=await mo('app/tv-3/index.html');
    const k1=await p.evaluate(()=>({id:HS.dang().id,ks:Object.keys(localStorage).sort()}));
    ok('TV3 ghi tiến độ vào ngăn của bé đang học',k1.ks.includes('hs.'+k1.id+'/tv3.progress')&&!k1.ks.includes('tv3.progress'),k1.ks.filter(k=>/tv3/.test(k)).join(','));
    const id2=await p.evaluate(()=>{const h=HS.them({ten:'Bé thử'});HS.chon(h.id);return h.id});await p.reload({waitUntil:'load'});await p.waitForTimeout(900);
    const k2=await p.evaluate(()=>Object.keys(localStorage).filter(k=>/tv3\.progress$/.test(k)).sort());ok('bé thứ hai có ngăn riêng',k2.length===2&&k2.includes('hs.'+id2+'/tv3.progress'),k2.join(','));
    const n=await p.evaluate(()=>{HS.xoaSach();return Object.keys(localStorage).length});ok('«Xoá sạch» quét hết cả tiến độ app cũ',n===0,'còn '+n+' khoá');
    await p.close()}

  // 5. câu chữ ở trang Quyền riêng tư, trang Hồ sơ, nhãn tên ở Phòng thi
  {const t=await page.evaluate(()=>Promise.all(['quyen-rieng-tu.html','ho-so.html','app/phong-thi/index.html'].map(u=>fetch(u).then(r=>r.text()))));
    const ng=(t[0].match(/bản cập nhật ngày (\d\d\/\d\d\/\d{4})/)||[])[1]||'';
    ok('quyền riêng tư: hết nhắc claude.ai, có mục chữ bé tự gõ, nói rõ phần chưa sao lưu, ngày mới',!/claude\.ai/.test(t[0])&&t[0].includes('Chữ bé tự gõ')&&t[0].includes('thì chưa nằm trong tệp này')&&ng&&ng!=='15/12/2026'&&!t[0].includes('toàn bộ tiến độ của bé'),ng);
    ok('hồ sơ: ghi chú chuyển máy nói rõ phần chưa gửi',t[1].includes('trừ một số sổ tay, trò chơi lớp 3–5 và Phòng thi')&&!t[1].includes('toàn bộ tiến độ học của bé'));
    ok('phòng thi: nhãn «Tên gọi (không bắt buộc)»',t[2].includes('<label for="studentName">Tên gọi (không bắt buộc)</label>')&&!t[2].includes('Họ và tên (không bắt buộc)'));
    const {p,loi}=await mo('quyen-rieng-tu.html');const tr=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);ok('quyền riêng tư: mở không lỗi, không tràn ngang',loi.length===0&&tr<=0,'tràn '+tr);await p.close()}

  console.log(out.join('\n'));console.log(hong?('HỎNG '+hong+' phép'):('ĐẠT cả '+out.filter(x=>/^[✓✗]/.test(x)).length+' phép'));
};
