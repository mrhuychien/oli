// Quyền riêng tư trong bản gộp: không gọi máy chủ ngoài, phông chữ nằm trong gói, trang Quyền riêng tư, cổng phụ huynh,
// chuyển sang máy khác (bảng chia sẻ giả lập + tải tệp), nhận hồ sơ (một hoặc nhiều), xoá một hồ sơ, xoá sạch.
// Chạy: node tools/shot.js http://127.0.0.1:8766/index.html /tmp/s/rieng tools/t-rieng.js 390 780     (đổi thành 1280 800 để xem bản rộng)
// Lưu ý: bảng chia sẻ thật của điện thoại không có trên Chrome Linux nên ở đây chỉ thử được bằng navigator.share giả.
const fs=require('fs');
module.exports=async(page,shot)=>{
  const R=[];let hong=0;const ok=(t,c,x)=>{if(!c)hong++;R.push((c?'✓ ':'✗ ')+t+(x!==undefined&&!c?' → '+JSON.stringify(x):''))};
  const B=page.url().split('/index.html')[0],W=page.viewportSize().width;
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  const go=async p=>{await page.goto(B+'/'+p,{waitUntil:'load'});await page.waitForTimeout(500)};
  const mo=id=>page.evaluate(i=>{const d=document.getElementById(i);return !!(d&&d.open)},id);
  const cau=()=>page.evaluate(()=>{const m=/(\d+) × (\d+)/.exec(document.getElementById('ph-cau').textContent);return m?m[1]*m[2]:null});
  const traLoi=async v=>{await page.fill('#ph-tl',String(v));await page.click('#ph-ok');await page.waitForTimeout(150)};   // bấm thật, để lệnh mở hộp chọn tệp sau cổng còn «do người dùng bấm»
  const qua=async()=>{await page.waitForTimeout(120);if(!(await mo('dlg-ph')))return false;await traLoi(await cau());return !(await mo('dlg-ph'))};
  const tran=()=>page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  const chiaGia=()=>page.evaluate(()=>{window.__chia=[];window.__kq='';   // bảng chia sẻ giả: chỉ nhận tệp .txt kiểu text/plain như Chrome thật
    Object.defineProperty(navigator,'canShare',{configurable:true,value:d=>!!(d&&d.files&&d.files.length&&d.files.every(f=>f.type==='text/plain'&&/\.txt$/.test(f.name)))});
    Object.defineProperty(navigator,'share',{configurable:true,value:d=>{window.__chia.push({ten:d.files[0].name,kieu:d.files[0].type,title:d.title,text:d.text,url:d.url,tep:d.files[0]});
      return window.__kq==='huy'?Promise.reject(new DOMException('huỷ','AbortError')):window.__kq==='loi'?Promise.reject(new DOMException('không được','NotAllowedError')):Promise.resolve()}})});
  const chiaCuoi=()=>page.evaluate(async()=>{const c=window.__chia[window.__chia.length-1];return c?{n:window.__chia.length,ten:c.ten,kieu:c.kieu,title:c.title,text:c.text,url:c.url,nd:await c.tep.text()}:null});
  const tbChuyen=()=>page.evaluate(()=>{const e=document.getElementById('tb-chuyen');return e.hidden?'':e.textContent});
  let a;

  /* ===== 1. Không yêu cầu nào đi ra ngoài nơi đặt trang ===== */
  const yc=[];page.on('request',r=>yc.push(r.url()));
  await go('index.html');await page.waitForTimeout(1200);
  await page.evaluate(()=>document.querySelector('#map .sign[data-go="lop-1"]').click());await page.waitForTimeout(900);
  await page.evaluate(()=>{location.hash='mo-rong'});await page.waitForTimeout(700);
  await page.evaluate(()=>{location.hash='phong-choi'});await page.waitForTimeout(700);
  await page.evaluate(()=>{location.hash=''});await page.waitForTimeout(500);
  await tap('#nut-cd');await page.waitForTimeout(300);
  a=await page.evaluate(async()=>{await document.fonts.ready;const f=[...document.fonts].filter(x=>x.status==='loaded').map(x=>x.family.replace(/["']/g,'')+' '+x.weight);const r=document.querySelector('#cd-rieng');
    return {google:document.querySelectorAll('link[href*="googleapis"],link[href*="gstatic"]').length,css:[...document.styleSheets].map(s=>s.href||'').filter(Boolean).map(h=>h.split('/').pop()),nap:[...new Set(f)].sort(),
      c600:document.fonts.check('600 13px "Nunito"'),c800:document.fonts.check('800 20px "Baloo 2"'),fine:getComputedStyle(document.querySelector('#dlg-cd .fine')).fontWeight,ho:getComputedStyle(document.body).fontFamily,
      lk:r?[...r.querySelectorAll('a')].map(x=>x.getAttribute('href')):null,chu:r?r.textContent:'',cao:r?Math.round(r.getBoundingClientRect().height):0,mau:r?getComputedStyle(r).display:''}});
  ok('tủ: không còn thẻ gọi Google Fonts, phông lấy từ fonts.css trong gói',a.google===0&&a.css.includes('fonts.css'),a);
  ok('tủ: phông Baloo 2 và Nunito nạp được từ gói, kể cả độ đậm 600 của dòng chữ nhỏ',a.c600&&a.c800&&a.fine==='600'&&a.nap.includes('Nunito 600')&&a.nap.some(x=>/^Baloo 2 (700|800)$/.test(x))&&a.nap.some(x=>/^Nunito (700|800)$/.test(x)),a);
  ok('tủ: hộp Cài đặt có lối tới Quyền riêng tư và phần phụ huynh, và dòng ấy thật sự hiện ra',a.lk&&a.lk.join()==='quyen-rieng-tu.html,ho-so.html#phu-huynh'&&/chỉ lưu trên máy này/.test(a.chu)&&a.cao>=16&&a.mau!=='none',a);
  await page.evaluate(()=>document.getElementById('cd-rieng').scrollIntoView({block:'center'}));await shot(W+'-01-tu-caidat');
  for(const p of ['ho-so.html','quyen-rieng-tu.html','st/kns.html#bai-1','st/tv1.html','st/ta1.html','st/toan1.html','g1/index.html','g2/index.html']){await go(p);await page.waitForTimeout(500);
    if(/kns/.test(p)){await tap('[data-ph="luyen"]');await page.waitForTimeout(400)}}
  const ngoai=[...new Set(yc.filter(u=>!u.startsWith(B+'/')&&!/^(data|blob|about):/.test(u)))];
  ok('đi qua tủ, 3 đảo, hồ sơ, quyền riêng tư, 4 sổ tay, 2 trò chơi: '+yc.length+' yêu cầu, không cái nào ra ngoài nơi đặt trang',yc.length>60&&ngoai.length===0,ngoai.slice(0,8));
  a=yc.filter(u=>/\.woff2(\?|$)/.test(u)).map(u=>u.replace(B+'/','')).sort();
  ok('phông chữ tải từ chính gói (fonts/, st/fonts/, g1/fonts/…)',a.length>=6&&a.every(u=>/^(st\/|g\d\/)?fonts\/[a-z0-9-]+\.woff2$/.test(u)),a);

  /* ===== 2. Trang Quyền riêng tư ===== */
  await go('quyen-rieng-tu.html');
  a=await page.evaluate(()=>({h1:document.querySelector('h1').textContent,the:document.querySelectorAll('main .card').length,script:document.scripts.length,ve:document.querySelector('a.ve').getAttribute('href'),
    hs:[...document.querySelectorAll('main a')].map(x=>x.getAttribute('href')),chu:document.body.innerText,khoa:Object.keys(localStorage).length,ck:document.cookie}));
  ok('quyền riêng tư: 7 thẻ nội dung, không có script nào, không đụng bộ nhớ hay cookie',a.h1==='Quyền riêng tư'&&a.the===7&&a.script===0&&a.ck==='',{the:a.the,script:a.script,ck:a.ck});
  ok('quyền riêng tư: nói đủ các ý chính và có lối về bản đồ, sang Hồ sơ',a.ve==='index.html'&&a.hs.includes('ho-so.html')&&['không gửi tên hay việc học','Lưu ở đâu','địa chỉ IP','giọng đọc','Chữ bé tự gõ','thì chưa nằm trong tệp này','Chuyển sang máy khác','Xoá sạch dữ liệu Oli','biệt danh'].every(x=>a.chu.includes(x))&&!a.chu.includes('claude.ai'),a.hs);
  ok('quyền riêng tư: không tràn ngang',!(await tran()));
  await shot(W+'-02-quyen-rieng-tu');await page.screenshot({path:'/tmp/s/rieng-'+W+'-02-quyen-rieng-tu-ca-trang.jpg',fullPage:true,type:'jpeg',quality:78});

  /* ===== 3. Trang Hồ sơ: chuẩn bị ba bé ===== */
  await go('ho-so.html');
  const ID=await page.evaluate(()=>{const c=HS.dang();HS.sua(c.id,{ten:'Chip',lop:1});const t=Date.now();
    localStorage.setItem('bk.sotay-kns',JSON.stringify({s:{1:3,2:2},read:true,last:2}));localStorage.setItem('nk',JSON.stringify([[t-864e5,'sotay-kns','1',6,6,3],[t,'sotay-kns','2',4,6,2]]));
    const k=HS.them({ten:'Kiến',lop:2,hinh:'🐜'});localStorage.setItem('hs.'+k.id+'/bk.sotay-toan2',JSON.stringify({s:{1:1},read:true,last:1}));const g=HS.them({ten:'',lop:0});return {chip:c.id,kien:k.id,be3:g.id}});
  await go('ho-so.html');
  a=await page.evaluate(()=>{const k=document.getElementById('k-ph');return {h2:k.querySelector('h2').firstChild.textContent.trim(),h3:[...k.querySelectorAll('h3')].map(x=>x.textContent),lk:k.querySelector('h2 a').getAttribute('href'),nut:['b-chuyen','b-xuat','b-tep','b-nhap','b-sach'].map(i=>!!document.getElementById(i)).join(),accept:document.getElementById('f-nhap').accept,n:HS.ds().length}});
  ok('hồ sơ: mục «Dành cho phụ huynh» có bốn phần và lối tới Quyền riêng tư',a.h2==='Dành cho phụ huynh'&&a.h3.length===4&&/Chuyển sang máy khác/.test(a.h3[0])&&/Xoá dữ liệu/.test(a.h3[3])&&a.lk==='quyen-rieng-tu.html'&&a.nut==='true,true,true,true,true'&&/\.txt/.test(a.accept)&&a.n===3,a);
  await page.evaluate(()=>document.getElementById('k-ph').scrollIntoView({block:'start'}));await shot(W+'-03-phu-huynh');
  ok('hồ sơ: không tràn ngang',!(await tran()));
  /* màn tạo hồ sơ nhắc dùng biệt danh */
  await tap('#b-them');await page.waitForTimeout(250);
  a=await page.evaluate(()=>{const g=document.getElementById('g-ten'),r=g.getBoundingClientRect(),d=document.getElementById('dlg').getBoundingClientRect();return {chu:g.textContent,thay:r.height>10&&r.top>=d.top&&r.bottom<=d.bottom,mota:document.getElementById('i-ten').getAttribute('aria-describedby'),lk:g.querySelector('a').getAttribute('href')}});
  ok('thêm bé: có dòng nhắc dùng tên gọi ở nhà hoặc biệt danh, kèm lối tới Quyền riêng tư',/biệt danh/.test(a.chu)&&/chỉ lưu trên máy này/.test(a.chu)&&a.thay&&a.mota==='g-ten'&&a.lk==='quyen-rieng-tu.html',a);
  await shot(W+'-04-them-be');await tap('#b-huy');await page.waitForTimeout(150);

  /* ===== 4. Cổng phụ huynh ===== */
  await page.click('#b-chuyen');await page.waitForTimeout(200);
  a=await page.evaluate(()=>{const d=document.getElementById('dlg-ph'),b=d.getBoundingClientRect();return {cong:d.open,chuyen:document.getElementById('dlg-chuyen').open,cau:document.getElementById('ph-cau').textContent,viec:document.getElementById('ph-viec').textContent,loi:document.getElementById('ph-loi').hidden,kieu:document.getElementById('ph-tl').inputMode,vua:b.left>=0&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1,tieu:document.activeElement&&document.activeElement.id}});
  const m0=/^(\d+) × (\d+) = \?$/.exec(a.cau||'');
  ok('bấm «Chuyển sang máy khác»: cổng phụ huynh hiện ra trước, hộp chuyển chưa mở',a.cong&&!a.chuyen&&a.loi&&a.kieu==='numeric'&&a.vua&&a.tieu==='ph-tl'&&/sang máy khác/.test(a.viec),a);
  ok('câu hỏi là phép nhân hai số có hai chữ số',!!m0&&+m0[1]>=12&&+m0[1]<=19&&+m0[2]>=11&&+m0[2]<=15,a.cau);await shot(W+'-05-cong-phu-huynh');
  await traLoi((await cau())+1);
  a=await page.evaluate(()=>({mo:document.getElementById('dlg-ph').open,loi:document.getElementById('ph-loi').textContent,an:document.getElementById('ph-loi').hidden,o:document.getElementById('ph-tl').value}));
  ok('trả lời sai: báo chưa đúng, đổi phép tính, ô trả lời được xoá',a.mo&&!a.an&&/Chưa đúng/.test(a.loi)&&a.o==='',a);
  await traLoi('');await traLoi('abc');
  a=await page.evaluate(()=>({mo:document.getElementById('dlg-ph').open,loi:document.getElementById('ph-loi').textContent}));
  ok('sai ba lần (kể cả bỏ trống, gõ chữ): phải chờ 20 giây',a.mo&&/Sai ba lần/.test(a.loi)&&/20 giây/.test(a.loi),a);
  await traLoi(await cau());
  a=await page.evaluate(()=>({mo:document.getElementById('dlg-ph').open,loi:document.getElementById('ph-loi').textContent,chuyen:document.getElementById('dlg-chuyen').open}));
  ok('đang phải chờ thì trả lời đúng cũng chưa qua',a.mo&&!a.chuyen&&/Chờ thêm \d+ giây/.test(a.loi),a);
  await tap('#ph-huy');await page.waitForTimeout(150);
  a=await page.evaluate(()=>({cong:document.getElementById('dlg-ph').open,chuyen:document.getElementById('dlg-chuyen').open,tb:document.getElementById('tb-chuyen').hidden}));
  ok('bấm «Thôi»: cổng đóng, không có gì được gửi',!a.cong&&!a.chuyen&&a.tb,a);
  await page.waitForTimeout(20300);
  await page.click('#b-chuyen');a=await qua();
  ok('hết thời gian chờ, trả lời đúng thì qua cổng và mở hộp chuyển',a===true&&(await mo('dlg-chuyen')),a);

  /* ===== 5. Chuyển sang máy khác ===== */
  a=await page.evaluate(()=>({chon:!document.getElementById('ch-chon').hidden,mot:document.getElementById('ch-1').textContent,tat:document.getElementById('ch-n').textContent,mac:document.querySelector('input[name="ch-pv"]:checked').value,ghi:document.getElementById('frm-ch').textContent}));
  ok('hộp chuyển: mặc định chỉ gửi hồ sơ đang học, có lựa chọn gửi cả 3 hồ sơ, có lời dặn',a.chon&&a.mot==='Chỉ hồ sơ đang học: «Chip»'&&a.tat==='Tất cả 3 hồ sơ trên máy này'&&a.mac==='1'&&/Chỉ gửi cho thiết bị của gia đình/.test(a.ghi),a);await shot(W+'-06-hop-chuyen');
  await chiaGia();await page.click('#ch-ok');await page.waitForTimeout(250);
  a=await chiaCuoi();let o=null;try{o=JSON.parse(a.nd)}catch(e){}
  ok('chia sẻ một hồ sơ: tệp .txt kiểu text/plain, chỉ kèm tiêu đề (không kèm lời nhắn hay đường dẫn)',a&&a.n===1&&/^oli-ho-so-Chip-\d{4}-\d\d-\d\d\.txt$/.test(a.ten)&&a.kieu==='text/plain'&&a.title==='Hồ sơ học tập Oli'&&a.text===undefined&&a.url===undefined,a&&{ten:a.ten,kieu:a.kieu,title:a.title,text:a.text,url:a.url});
  ok('tệp một hồ sơ: đúng khuôn sao lưu cũ, có tên gọi, lớp, tiến độ, nhật kí, dữ liệu Oli',o&&o.loai==='tu-sach-chip-gau-kien/ho-so'&&o.hoSo.ten==='Chip'&&o.hoSo.lop===1&&['bk.sotay-kns','nk','oli'].every(k=>k in o.dl),o&&{loai:o.loai,hoSo:o.hoSo,dl:Object.keys(o.dl)});
  a=await tbChuyen();ok('sau khi chia sẻ: báo đã đưa tệp và chỉ cách nhận ở máy kia',/Đã đưa tệp «oli-ho-so-Chip-/.test(a)&&/Chọn tệp nhận được/.test(a),a);
  a=await page.evaluate(()=>document.getElementById('dlg-ph').open||!document.getElementById('t-xuat').hidden);ok('chia sẻ được thì không hiện ô chữ dự phòng',a===false,a);
  await page.click('#b-chuyen');await page.waitForTimeout(200);
  ok('trong 10 phút sau khi qua cổng: bấm lại không bị hỏi nữa',!(await mo('dlg-ph'))&&(await mo('dlg-chuyen')));
  await page.click('input[name="ch-pv"][value="n"]');await page.click('#ch-ok');await page.waitForTimeout(250);
  a=await chiaCuoi();let BO=null;try{BO=JSON.parse(a.nd)}catch(e){}const BO_TXT=a.nd;
  ok('chia sẻ tất cả: một tệp chứa cả 3 hồ sơ',a.n===2&&/^oli-tat-ca-ho-so-\d{4}-\d\d-\d\d\.txt$/.test(a.ten)&&BO&&BO.loai==='oli/nhieu-ho-so'&&BO.ds.length===3&&BO.ds.map(x=>x.hoSo.ten).join('|')==='Chip|Kiến|'&&'bk.sotay-toan2' in BO.ds[1].dl,BO&&{loai:BO.loai,n:BO.ds.length,ten:BO.ds.map(x=>x.hoSo.ten)});
  await page.evaluate(()=>{window.__kq='huy'});await page.click('#b-chuyen');await page.waitForTimeout(150);await page.click('#ch-ok');await page.waitForTimeout(250);
  a=await tbChuyen();ok('đóng bảng chia sẻ giữa chừng: báo đã huỷ, không tải gì về',/Đã huỷ, chưa gửi gì/.test(a),a);
  await page.evaluate(()=>{window.__kq='loi'});await page.click('#b-chuyen');await page.waitForTimeout(150);
  let [dl]=await Promise.all([page.waitForEvent('download',{timeout:8000}),page.click('#ch-ok')]);await page.waitForTimeout(250);
  a=await page.evaluate(()=>({tb:document.getElementById('tb-chuyen').textContent,o:!document.getElementById('t-xuat').hidden,dai:document.getElementById('t-xuat').value.length,chep:!document.getElementById('b-chep').hidden}));
  ok('bảng chia sẻ báo lỗi: tự chuyển sang tải tệp .txt về, hiện ô chữ dự phòng và nút chép',/\.txt$/.test(dl.suggestedFilename())&&/đã gửi lệnh tải tệp «oli-ho-so-Chip-/.test(a.tb)&&a.o&&a.dai>100&&a.chep,{ten:dl.suggestedFilename(),a:a});
  await page.evaluate(()=>{delete navigator.share;delete navigator.canShare});await page.click('#b-chuyen');await page.waitForTimeout(150);await page.click('input[name="ch-pv"][value="n"]');
  [dl]=await Promise.all([page.waitForEvent('download',{timeout:8000}),page.click('#ch-ok')]);await page.waitForTimeout(250);
  let tai=null;try{tai=JSON.parse(fs.readFileSync(await dl.path(),'utf8'))}catch(e){}
  ok('máy không có bảng chia sẻ (như máy tính này): tải thẳng tệp .txt, nội dung đọc lại được',/^oli-tat-ca-ho-so-.*\.txt$/.test(dl.suggestedFilename())&&tai&&tai.loai==='oli/nhieu-ho-so'&&tai.ds.length===3,dl.suggestedFilename());
  await page.evaluate(()=>document.getElementById('tb-chuyen').scrollIntoView({block:'center'}));await shot(W+'-07-da-tai-tep');

  /* ===== 6. Nhận hồ sơ ở «máy kia» (tải lại trang để cổng khoá lại như một lần mở mới) ===== */
  await go('ho-so.html');
  await page.click('#b-tep');await page.waitForTimeout(200);
  ok('bấm «Chọn tệp nhận được»: cũng phải qua cổng phụ huynh',await mo('dlg-ph'));
  let [fc]=await Promise.all([page.waitForEvent('filechooser',{timeout:8000}),(async()=>{await traLoi(await cau())})()]);
  await fc.setFiles({name:'oli-tat-ca-ho-so-2026-12-15.txt',mimeType:'text/plain',buffer:Buffer.from(BO_TXT,'utf8')});await page.waitForTimeout(500);
  a=await page.evaluate(ID=>{const ds=HS.ds(),moi=ds.slice(3),c=moi[0]||{};return {n:ds.length,ten:moi.map(h=>h.ten+'/'+h.lop+'/'+h.hinh),dang:HS.dang().id===c.id,P:HS.doc(c.id,'bk.sotay-kns',null),nk:(HS.doc(c.id,'nk',[])||[]).length,oli:!!HS.doc(c.id,'oli',null),goc:HS.doc(ID.chip,'bk.sotay-kns',null),P2:moi[1]?HS.doc(moi[1].id,'bk.sotay-toan2',null):null,tb:document.getElementById('tb-nhap').textContent,loi:document.getElementById('tb-nhap').className}},ID);
  ok('qua cổng xong hộp chọn tệp mở ngay; nhận tệp 3 hồ sơ: thêm 3 hồ sơ mới, không ghi đè hồ sơ cũ',a.n===6&&a.ten.join('|')==='Chip/1/🐻|Kiến/2/🐜|/0/'+a.ten[2].split('/')[2]&&a.dang&&!/loi/.test(a.loi),a);
  ok('dữ liệu nhận về giống hệt bản gốc (sao, nhật kí, Oli)',JSON.stringify(a.P)===JSON.stringify(a.goc)&&a.nk===2&&a.oli&&a.P2&&a.P2.s[1]===1,a);
  ok('thông báo kể tên các hồ sơ đã nhận',/Đã nhận 3 hồ sơ: «Chip», «Kiến», «Bé 6»/.test(a.tb)&&/Đang mở hồ sơ «Chip»/.test(a.tb),a.tb);
  await page.evaluate(()=>document.getElementById('tb-nhap').scrollIntoView({block:'center'}));await shot(W+'-08-da-nhan');
  a=await page.evaluate(t=>{document.getElementById('t-nhap').value=t;document.getElementById('b-nhap').click();return {n:HS.ds().length,tb:document.getElementById('tb-nhap').textContent,cong:document.getElementById('dlg-ph').open}},BO_TXT);
  ok('dán tiếp cùng tệp khi chỉ còn 2 chỗ: nhận 2, báo còn sót 1 vì máy giữ tối đa 8 hồ sơ',a.n===8&&!a.cong&&/Đã nhận 2 hồ sơ/.test(a.tb)&&/Còn 1 hồ sơ chưa nhận được/.test(a.tb),a);
  a=await page.evaluate(t=>{document.getElementById('t-nhap').value=t;document.getElementById('b-nhap').click();return {n:HS.ds().length,tb:document.getElementById('tb-nhap').textContent,loi:document.getElementById('tb-nhap').className}},BO_TXT);
  ok('máy đã đủ 8 hồ sơ: báo lỗi, không thêm gì',a.n===8&&/loi/.test(a.loi)&&/Đã đủ 8 hồ sơ/.test(a.tb),a);
  await tap('#b-sua');await page.waitForTimeout(150);await tap('#b-xoa1');await page.waitForTimeout(150);
  a=await page.evaluate(()=>({cong:document.getElementById('dlg-ph').open,vung:!document.getElementById('v-xoa').hidden}));ok('đã qua cổng thì «Xoá hồ sơ…» hiện ngay vùng xác nhận',!a.cong&&a.vung,a);
  await tap('#b-xoa2');await page.waitForTimeout(250);
  a=await page.evaluate(()=>{const xau={loai:'oli/nhieu-ho-so',v:1,ds:[1,'x',null,{hoSo:1,dl:{}},{hoSo:{ten:'<img src=x onerror=alert(1)>Tí',lop:9,hinh:'<svg>'},dl:{'la.khoa':'"x"','bk.sotay-kns':JSON.stringify({s:{1:3,2:'<b>','x y':1}}),constructor:'{"a":1}'}}]};
    document.getElementById('t-nhap').value=JSON.stringify(xau);document.getElementById('b-nhap').click();const h=HS.dang();
    const r={n:HS.ds().length,ten:h.ten,lop:h.lop,hinh:h.hinh,P:HS.doc(h.id,'bk.sotay-kns',null),la:HS.doc(h.id,'la.khoa','không')+'/'+HS.doc(h.id,'constructor','không'),img:document.querySelectorAll('main img,main svg').length,tb:document.getElementById('tb-nhap').textContent};
    document.getElementById('t-nhap').value=JSON.stringify({loai:'oli/nhieu-ho-so',ds:[1,{hoSo:1}]});document.getElementById('b-nhap').click();r.rong=document.getElementById('tb-nhap').textContent;r.n2=HS.ds().length;return r});
  ok('tệp nhiều hồ sơ bị sửa bậy: mục hỏng bị bỏ, tên được làm sạch, dữ liệu lạ bị loại',a.n===8&&!/[<>]/.test(a.ten)&&a.lop===0&&a.hinh!=='<svg>'&&JSON.stringify(a.P)==='{"s":{"1":3},"read":true,"last":0}'&&a.la==='không/không'&&a.img===0&&/Đã nhận 1 hồ sơ/.test(a.tb),a);
  ok('tệp nhiều hồ sơ mà không mục nào đọc được: báo lỗi, không thêm gì',/không có hồ sơ nào đọc được/.test(a.rong)&&a.n2===8,{rong:a.rong,n2:a.n2});

  /* ===== 7. Xoá một hồ sơ sau lần mở mới ===== */
  await go('ho-so.html');await tap('#b-sua');await page.waitForTimeout(200);await page.click('#b-xoa1');await page.waitForTimeout(200);
  a=await page.evaluate(()=>({cong:document.getElementById('dlg-ph').open,vung:!document.getElementById('v-xoa').hidden,viec:document.getElementById('ph-viec').textContent}));
  ok('mở lại trang rồi bấm «Xoá hồ sơ…»: cổng hiện ra, vùng xác nhận chưa hiện',a.cong&&!a.vung&&/Xoá một hồ sơ/.test(a.viec),a);
  a=await qua();const v=await page.evaluate(()=>!document.getElementById('v-xoa').hidden);ok('qua cổng: vùng xác nhận xoá hiện ra',a&&v,{a:a,v:v});await shot(W+'-09-xoa-mot-ho-so');
  await tap('#b-xoa2');await page.waitForTimeout(250);a=await page.evaluate(()=>HS.ds().length);ok('xoá xong còn 7 hồ sơ',a===7,a);

  /* ===== 8. Xoá sạch ===== */
  await go('quyen-rieng-tu.html');   // trang này không nạp hs.js nên ghi được khoá kiểu cũ (trang rời cùng địa chỉ) và một khoá của ứng dụng khác
  await page.evaluate(()=>{localStorage.setItem('bk.sotay-toan1','{"s":{"1":3}}');localStorage.setItem('tuSach.v2','{"log":[]}');localStorage.setItem('toan1Best','120');localStorage.setItem('nk','[]');localStorage.setItem('ung-dung-khac','giữ nguyên')});
  await go('ho-so.html');
  const truoc=await page.evaluate(()=>({ids:HS.ds().map(h=>h.id),xp:(OLI.trangThai()||{}).xp}));
  await page.evaluate(()=>{const s=OLI.trangThai();s.xp=777;s.gem=55;localStorage.setItem('oli',JSON.stringify(s))});   // số liệu đang nằm trong bộ nhớ của trang
  await page.click('#b-sach');a=await qua();
  const xs=await page.evaluate(()=>({mo:document.getElementById('dlg-sach').open,gi:document.getElementById('xs-gi').textContent,tieu:document.activeElement&&document.activeElement.id}));
  ok('«Xoá sạch»: qua cổng rồi mới hỏi lại, nêu rõ 7 hồ sơ sẽ mất, nút mặc định là «Thôi, giữ lại»',a&&xs.mo&&/cả 7 hồ sơ/.test(xs.gi)&&/Chip/.test(xs.gi)&&xs.tieu==='xs-huy',xs);await shot(W+'-10-xoa-sach');
  await tap('#xs-huy');await page.waitForTimeout(150);a=await page.evaluate(()=>HS.ds().length);ok('bấm «Thôi, giữ lại»: không mất gì',a===7,a);
  await page.click('#b-sach');await page.waitForTimeout(200);
  await Promise.all([page.waitForEvent('load',{timeout:10000}),page.click('#xs-ok')]);await page.waitForTimeout(700);   // chờ đúng lượt tải lại (đổi # trước đó không tính)
  a=await page.evaluate(()=>{const s=OLI.trangThai(),e=document.getElementById('tb-ph'),ds=HS.ds();return {tb:e.hidden?'':e.textContent,n:ds.length,ten:ds[0].ten,lop:ds[0].lop,id:ds[0].id,xp:s.xp,gem:s.gem,hash:location.hash,the:[...document.querySelectorAll('.o b')].map(x=>x.textContent).join()}});
  ok('sau khi xoá sạch: trang tải lại, báo đã xoá, chỉ còn một hồ sơ trống mới tinh',/Đã xoá sạch/.test(a.tb)&&a.n===1&&a.ten===''&&a.lop===0&&!truoc.ids.includes(a.id)&&a.hash===''&&a.the==='0,0,0,0',a);
  ok('số liệu cũ không bị ghi ngược lại vào hồ sơ mới (XP, ngọc về 0)',a.xp===0&&a.gem===0,{xp:a.xp,gem:a.gem});
  await page.evaluate(()=>document.getElementById('k-ph').scrollIntoView({block:'start'}));await shot(W+'-11-da-xoa-sach');
  await go('quyen-rieng-tu.html');
  a=await page.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k).length}return o});
  const ks=Object.keys(a);
  ok('bộ nhớ trình duyệt: mọi hồ sơ cũ và tiến độ kiểu cũ đã mất, khoá của ứng dụng khác còn nguyên',!ks.some(k=>truoc.ids.some(i=>k.indexOf('hs.'+i+'/')===0))&&!['bk.sotay-toan1','tuSach.v2','toan1Best','nk'].some(k=>k in a)&&'ung-dung-khac' in a&&ks.every(k=>k==='ung-dung-khac'||k==='tuSach.hoSo'||/^hs\.[a-z0-9]+\//.test(k)),ks);
  await page.evaluate(()=>localStorage.removeItem('ung-dung-khac'));

  /* ===== 9. Màn rất hẹp ===== */
  if(W<700){await page.setViewportSize({width:320,height:640});
    await go('quyen-rieng-tu.html');a=await tran();await go('ho-so.html#phu-huynh');const b=await tran();
    const c=await page.evaluate(()=>{const r=document.getElementById('k-ph').getBoundingClientRect(),bar=document.querySelector('.bar').getBoundingClientRect();return {tren:Math.round(r.top),bar:Math.round(bar.bottom)}});
    ok('màn 320 px: trang Quyền riêng tư và trang Hồ sơ không tràn ngang',!a&&!b,{a:a,b:b});
    ok('địa chỉ ho-so.html#phu-huynh đưa thẳng tới mục phụ huynh, không bị thanh trên che',c.tren>=c.bar-2&&c.tren<c.bar+40,c);
    await page.click('#b-chuyen');await page.waitForTimeout(200);const d=await page.evaluate(()=>{const b=document.getElementById('dlg-ph').getBoundingClientRect();return b.left>=0&&b.right<=innerWidth+1&&document.documentElement.scrollWidth<=innerWidth+1});
    ok('màn 320 px: cổng phụ huynh nằm gọn',d);await shot('320-12-cong');await tap('#ph-huy')}
  /* ===== 10. Trang nằm trong khung nhúng (như khung xem của claude.ai): không tải, không chia sẻ, chỉ đưa nội dung ra để chép ===== */
  await page.setViewportSize({width:W,height:W<700?780:800});let taiVe=0;page.on('download',()=>{taiVe++});
  /* trang bọc được trả lời ngay trong test (không có tệp nào thêm vào gói), cùng địa chỉ với Oli để trình duyệt cho nhúng */
  await page.route(B+'/__khung-thu.html',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<!DOCTYPE html><title>khung thử</title><body style="margin:0"><iframe id="f" src="ho-so.html" style="display:block;width:100%;height:100vh;border:0"></iframe></body>'}));
  await page.goto(B+'/__khung-thu.html',{waitUntil:'load'});await page.waitForTimeout(900);
  const fr=page.frames().find(f=>/ho-so\.html/.test(f.url()));
  if(!fr)ok('mở được trang Hồ sơ trong khung',false);else{
    a=await fr.evaluate(()=>({khung:window.self!==window.top,chuyen:document.getElementById('g-chuyen').textContent,luu:document.getElementById('g-luu').textContent,nut:document.getElementById('ch-ok').textContent}));
    ok('trong khung: lời hướng dẫn đổi sang «chép nội dung», nút đổi thành «Hiện nội dung để chép»',a.khung&&/chép nội dung/.test(a.chuyen)&&/dán vào ô của mục «Nhận hồ sơ»/.test(a.chuyen)&&/Chép một bản ra ghi chú/.test(a.luu)&&a.nut==='Hiện nội dung để chép',a);
    await fr.evaluate(()=>{window.__goi=0;Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true});Object.defineProperty(navigator,'share',{configurable:true,value:()=>{window.__goi++;return Promise.resolve()}})});
    await fr.click('#b-chuyen');await page.waitForTimeout(200);
    const kq=await fr.evaluate(()=>{const m=/(\d+) × (\d+)/.exec(document.getElementById('ph-cau').textContent);return m?m[1]*m[2]:null});
    await fr.fill('#ph-tl',String(kq));await fr.click('#ph-ok');await page.waitForTimeout(200);await fr.click('#ch-ok');await page.waitForTimeout(500);
    a=await fr.evaluate(()=>{let o=null;try{o=JSON.parse(document.getElementById('t-xuat').value)}catch(e){}return {tb:document.getElementById('tb-chuyen').textContent,o:!document.getElementById('t-xuat').hidden,loai:o&&o.loai,chep:!document.getElementById('b-chep').hidden,goi:window.__goi}});
    ok('trong khung, bấm chuyển: không gọi bảng chia sẻ, không tải tệp, chỉ hiện nội dung và nút chép, nói rõ lí do',a.goi===0&&taiVe===0&&a.o&&a.chep&&a.loai==='tu-sach-chip-gau-kien/ho-so'&&/trong khung xem nên không gửi hay tải tệp được/.test(a.tb)&&/Chép vào bộ nhớ tạm/.test(a.tb),{a:a,taiVe:taiVe});
    await fr.click('#b-xuat');await page.waitForTimeout(400);
    a=await fr.evaluate(()=>({tb:document.getElementById('tb-xuat').textContent,o:!document.getElementById('t-xuat').hidden}));
    ok('trong khung, bấm sao lưu: không gửi lệnh tải, bảo chép nội dung',taiVe===0&&a.o&&/không tải tệp được/.test(a.tb)&&/Chép vào bộ nhớ tạm/.test(a.tb),{a:a,taiVe:taiVe});
    await fr.evaluate(()=>document.getElementById('tb-chuyen').scrollIntoView({block:'start'}));await shot(W+'-13-trong-khung')}
  console.log(R.join('\n'));console.log(hong?('HỎNG '+hong+' / '+R.length):('ĐẠT cả '+R.filter(x=>x[0]==='✓').length+' phép kiểm'));
};
