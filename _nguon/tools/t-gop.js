// Bản gộp: đi trọn một vòng như người dùng thật — tủ → đảo → sổ tay → làm một bài → về tủ → hồ sơ → thêm bé → đổi bé → sao lưu → khôi phục → xoá.
// Chạy: node tools/shot.js http://127.0.0.1:8766/index.html /tmp/s/gop tools/t-gop.js 390 780
module.exports=async(page,shot)=>{
  const R=[],ok=(t,c,x)=>{R.push((c?'✓ ':'✗ ')+t+(x!==undefined?' → '+JSON.stringify(x):''))};
  /* địa chỉ trang hiện tại, chuẩn hoá về dạng có đuôi .html: máy chủ kiểu Cloudflare bỏ đuôi (/st/kns, /ho-so, /) – nội dung vẫn là trang ấy */
  const U=()=>{let u=page.url(),h='';const i=u.indexOf('#');if(i>=0){h=u.slice(i);u=u.slice(0,i)}if(/\/$/.test(u))u+='index.html';else if(!/\.[a-z0-9]+$/i.test(u.split('/').pop()))u+='.html';return u+h};
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  const ls=()=>page.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=Storage.prototype.getItem===undefined?null:(localStorage.length,window.HS?null:null)}return Object.keys(o).sort()});
  const lam=async()=>{ // làm hết một lượt luyện tập: luôn chọn đáp án đầu tiên
    await tap('[data-ph="luyen"]');await page.waitForTimeout(300);
    for(let i=0;i<12;i++){if(await page.$('.st-kq'))break;
      if(await page.$('.st-opt'))await tap('.st-opt');else{let g=0;while(await tap('#st-bank .st-chip')&&g++<30)await page.waitForTimeout(40)}
      await page.waitForTimeout(160);if(!(await tap('[data-act="nextq"]')))await tap('[data-act="next"]');await page.waitForTimeout(220)}
    return !!(await page.$('.st-kq'))};
  await page.waitForTimeout(900);
  let a=await page.evaluate(()=>({ten:document.getElementById('ten').textContent,hinh:document.getElementById('hs-hinh').textContent,who:document.querySelector('a.who').getAttribute('href'),hs:HS.ds().length,ok:HS.ok}));
  ok('tủ: thẻ hồ sơ trên thanh chào',a.ten==='Bé 1'&&a.who==='ho-so.html'&&a.hs===1&&a.ok,a);await shot('1-tu');
  await page.evaluate(()=>document.querySelector('#map .sign[data-go="mo-rong"]').click());await page.waitForTimeout(800);
  a=await page.evaluate(()=>[...document.querySelectorAll('#dao a.nhi-isl')].map(x=>x.getAttribute('href')));
  ok('đảo mở rộng: 9 liên kết tương đối',a.length===9&&a.every(u=>/^st\/[a-z0-9]+\.html$/.test(u)),a.slice(0,3));
  a=await page.evaluate(()=>{const o={};for(const k of ['lop-1','lop-3','lop-5']){location.hash=k;}return null});
  await page.evaluate(()=>{location.hash='lop-3'});await page.waitForTimeout(700);
  a=await page.evaluate(()=>{const xs=[...document.querySelectorAll('#dao a[href]')].map(x=>x.getAttribute('href'));return {trong:xs.filter(u=>/^(st|g\d)\//.test(u)).length,ngoai:xs.filter(u=>/^https:\/\/claude\.ai\//.test(u)).length,khac:xs.filter(u=>!/^(st|g\d)\//.test(u)&&!/^https:\/\/claude\.ai\//.test(u))}});
  ok('đảo lớp 3: sổ mới mở trong trang, sổ cũ vẫn liên kết ngoài',a.trong>=4&&a.ngoai>=4&&!a.khac.length,a);
  await page.evaluate(()=>{location.hash='mo-rong'});await page.waitForTimeout(700);
  await Promise.all([page.waitForNavigation({waitUntil:'load'}),page.evaluate(()=>document.querySelector('#dao a.nhi-isl[href="st/kns.html"]').click())]);await page.waitForTimeout(500);
  ok('mở sổ Kĩ năng sống ngay trong khung',/\/st\/kns\.html$/.test(U().split('#')[0]),page.url());
  await page.evaluate(()=>{location.hash='#bai-1'});await page.waitForTimeout(400);
  ok('làm xong một bài',await lam());await shot('2-ketqua');
  a=await page.evaluate(()=>{const id=HS.dang().id,g=Storage.prototype.getItem;return {P:HS.doc(id,'bk.sotay-kns',null),nk:HS.doc(id,'nk',[]),tho:localStorage.getItem('bk.sotay-kns')!==null,khoa:(function(){const o=[];for(let i=0;i<localStorage.length;i++)o.push(localStorage.key(i));return o.sort()})()}});
  ok('tiến độ ghi vào ngăn của bé',a.P&&a.P.s&&a.P.s[1]>=1&&a.nk.length===1&&a.nk[0][1]==='sotay-kns'&&a.tho&&a.khoa.every(k=>k==='tuSach.hoSo'||k==='tuSach.fx'||/^hs\.[a-z0-9]+\//.test(k)),{s:a.P&&a.P.s,nk:a.nk.length,khoa:a.khoa.map(k=>k.replace(/^hs\.[a-z0-9]+\//,'hs.*/'))});
  await Promise.all([page.waitForNavigation({waitUntil:'load'}),page.evaluate(()=>document.getElementById('bk-hub').click())]);await page.waitForTimeout(700);
  ok('nút «Tủ sổ tay» về đúng Đảo Mở rộng',/\/index\.html#mo-rong$/.test(U()),page.url());
  await Promise.all([page.waitForNavigation({waitUntil:'load'}),page.evaluate(()=>document.querySelector('a.who').click())]);await page.waitForTimeout(500);
  a=await page.evaluate(()=>({o:[...document.querySelectorAll('.o b')].map(x=>x.textContent),tiep:[...document.querySelectorAll('#tiep a')].map(x=>x.getAttribute('href')),nhom:[...document.querySelectorAll('#so details')].map(d=>d.querySelector('summary').textContent.trim()+(d.open?' [mở]':'')),dong:document.querySelectorAll('#so .dong').length,luyenAn:document.getElementById('k-luyen').hidden,und:/undefined|NaN/.test(document.body.innerText)}));
  ok('trang hồ sơ: số liệu của Bé 1',+a.o[1]===1&&+a.o[2]===1&&+a.o[0]>=1&&a.tiep[0]==='st/kns.html#bai-2'&&a.dong===36&&!a.und,a);await shot('3-hoso');
  /* thêm bé thứ hai */
  await tap('#b-them');await page.waitForTimeout(200);await page.fill('#i-ten','Kiến <b>');await page.selectOption('#i-lop','2');await tap('#i-hinh button:nth-child(2)');await shot('4-hop');
  await tap('#b-luu');await page.waitForTimeout(300);
  a=await page.evaluate(()=>({ds:HS.ds().map(h=>h.ten+'/'+h.lop+'/'+h.hinh),dang:HS.dang().ten,o:[...document.querySelectorAll('.o b')].map(x=>x.textContent),html:document.getElementById('ds').innerHTML.includes('<b>Kiến &lt;b&gt;')||document.getElementById('ds').textContent.includes('Kiến b'),tiep:[...document.querySelectorAll('#tiep a')].map(x=>x.getAttribute('href')),mo:[...document.querySelectorAll('#so details[open] summary')].map(x=>x.textContent.trim().slice(0,5))}));
  ok('thêm bé thứ hai, tên được làm sạch, số liệu bằng 0, gợi ý theo lớp 2',a.ds.length===2&&a.dang==='Kiến b'&&a.o.every(x=>x==='0')&&a.tiep.length===3&&a.tiep.every(u=>/^st\/(toan2|tv2|tnxh2|dd2|ta2)\.html#bai-/.test(u))&&a.mo.join()==='Lớp 2',a);
  await page.goto(U().replace('ho-so.html','st/kns.html'),{waitUntil:'load'});await page.waitForTimeout(400);
  a=await page.evaluate(()=>({sao:document.getElementById('st-sao').textContent,P:localStorage.getItem('bk.sotay-kns')}));
  ok('bé thứ hai mở sổ Kĩ năng sống: chưa có sao nào',/⭐ 0$/.test(a.sao)&&a.P===null,a);
  await page.evaluate(()=>{location.hash='#bai-3'});await page.waitForTimeout(300);ok('bé thứ hai làm bài 3',await lam());
  /* tủ: đổi tên trong cài đặt của tủ → hồ sơ đổi theo */
  await page.goto(page.url().split('/st/')[0]+'/index.html',{waitUntil:'load'});await page.waitForTimeout(800);
  a=await page.evaluate(()=>{document.getElementById('nut-cd').click();const v0=document.getElementById('o-ten').value;document.getElementById('o-ten').value='Gấu';document.getElementById('luu-ten').click();return {v0:v0,ten:document.getElementById('ten').textContent,hs:HS.dang().ten,hinh:document.getElementById('hs-hinh').textContent}});
  ok('đổi tên trong tủ thì hồ sơ đổi theo',a.v0==='Kiến b'&&a.ten==='Gấu'&&a.hs==='Gấu'&&a.hinh==='🐜',a);
  /* về hồ sơ: đổi sang Bé 1, sao lưu, khôi phục, xoá */
  await page.goto(U().split('/index.html')[0]+'/ho-so.html',{waitUntil:'load'});await page.waitForTimeout(400);
  a=await page.evaluate(()=>{const id=HS.ds()[0].id;document.querySelector('.hs[data-id="'+id+'"]').click();return {dang:HS.goi(HS.dang()),o:[...document.querySelectorAll('.o b')].map(x=>x.textContent)}});
  ok('đổi lại sang Bé 1: số liệu của Bé 1 còn nguyên',a.dang==='Bé 1'&&+a.o[1]===1,a);
  await tap('#b-xuat');await page.waitForTimeout(200);
  /* cổng phụ huynh: việc xuất, nhập, xoá phải qua một phép tính; qua rồi thì mở trong 10 phút nên các bước sau không bị hỏi lại */
  a=await page.evaluate(()=>{const d=document.getElementById('dlg-ph'),chua=document.getElementById('t-xuat').hidden;if(!d||!d.open)return {mo:false};const m=/(\d+) × (\d+)/.exec(document.getElementById('ph-cau').textContent);
    document.getElementById('ph-tl').value=String(m[1]*m[2]);document.getElementById('ph-ok').click();return {mo:true,chua:chua,dong:!d.open}});
  ok('sao lưu phải qua cổng phụ huynh; trả lời đúng thì đi tiếp',a.mo&&a.chua&&a.dong,a);await page.waitForTimeout(300);
  a=await page.evaluate(()=>{const t=document.getElementById('t-xuat').value;let o=null;try{o=JSON.parse(t)}catch(e){}return {dai:t.length,loai:o&&o.loai,khoa:o&&Object.keys(o.dl).sort(),tb:document.getElementById('tb-xuat').textContent.slice(0,40)}});
  ok('sao lưu ra văn bản',a.loai==='tu-sach-chip-gau-kien/ho-so'&&a.khoa.includes('bk.sotay-kns')&&a.khoa.includes('nk')&&a.khoa.includes('tuSach.v2'),a);
  a=await page.evaluate(()=>{const o=JSON.parse(document.getElementById('t-xuat').value);o.hoSo.ten='<img src=x onerror=alert(1)>Chip';o.hoSo.hinh='<svg>';o.dl['bk.sotay-kns']=JSON.stringify({s:{1:3,2:'<b>',3:99,'x y':1},read:1,last:'<i>'});o.dl['la.khoa']='"x"';o.dl['nk']=JSON.stringify([[1,'sotay-kns','1',5,6,2],['a','b'],[2,'<s>','1',1,1,1]]);
    document.getElementById('t-nhap').value=JSON.stringify(o);document.getElementById('b-nhap').click();const h=HS.dang();return {n:HS.ds().length,ten:h.ten,hinh:h.hinh,P:HS.doc(h.id,'bk.sotay-kns',null),la:HS.doc(h.id,'la.khoa','không có'),nk:HS.doc(h.id,'nk',[]),tb:document.getElementById('tb-nhap').textContent,img:document.querySelectorAll('main img').length}});
  ok('khôi phục: thành hồ sơ mới, dữ liệu lạ bị loại',a.n===3&&a.ten==='img src=x onerror=alert('&&!/[<>]/.test(a.ten)&&a.hinh!=='<svg>'&&JSON.stringify(a.P)==='{"s":{"1":3},"read":true,"last":0}'&&a.la==='không có'&&a.nk.length===1&&a.img===0,a);
  await page.evaluate(()=>{document.getElementById('t-nhap').value='không phải json';document.getElementById('b-nhap').click()});
  a=await page.evaluate(()=>({tb:document.getElementById('tb-nhap').textContent,loi:document.getElementById('tb-nhap').className,n:HS.ds().length}));ok('khôi phục nội dung hỏng thì báo lỗi, không thêm hồ sơ',/loi/.test(a.loi)&&a.n===3,a);
  await tap('#b-sua');await page.waitForTimeout(150);await tap('#b-xoa1');await page.waitForTimeout(100);await shot('5-xoa');await tap('#b-xoa2');await page.waitForTimeout(250);
  a=await page.evaluate(()=>({n:HS.ds().length,dang:HS.goi(HS.dang()),rac:(function(){const ids=HS.ds().map(h=>h.id),o=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),m=/^hs\.([a-z0-9]+)\//.exec(k);if(m&&ids.indexOf(m[1])<0)o.push(k)}return o})()}));
  ok('xoá hồ sơ vừa khôi phục: dữ liệu của hồ sơ đó được dọn sạch',a.n===2&&!a.rac.length,a);
  /* trò chơi Toán Vui mở trong khung và có lớp hồ sơ */
  await page.goto(U().split('/ho-so.html')[0]+'/g1/index.html',{waitUntil:'load'});await page.waitForTimeout(600);
  a=await page.evaluate(()=>({hs:!!window.HS,ve:[...document.querySelectorAll('a[href^="../index.html"]')].map(x=>x.getAttribute('href')),ngoai:document.querySelectorAll('a[href^="https://claude.ai"]').length}));
  ok('Toán Vui lớp 1 trong bản gộp',a.hs&&a.ve.length>=2&&!a.ngoai,a);await shot('6-toanvui');
  console.log(R.join('\n'));console.log(R.every(x=>x[0]==='✓')?'TẤT CẢ ĐẠT ('+R.length+' mục)':'CÓ MỤC HỎNG');
};
