// BẢN GỘP: Tủ sổ tay + mọi sổ tay và trò chơi đã dựng ở đây, nằm chung MỘT thư mục (một artifact), liên kết tương đối,
// có hồ sơ riêng cho từng bé (work/gop/hs.js) và trang Hồ sơ học tập (work/gop/ho-so.html).
// Chạy sau khi đã `node tools/build-sotay.js` (dựng lại MỌI sổ tay bằng vỏ hiện tại) → ra /home/claude/bk/out-gop
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{execFileSync}=require('child_process');
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const ROOT='/home/claude/bk',OUT=ROOT+'/out-gop',GOP=ROOT+'/work/gop';
const APPS=require(ROOT+'/work/data/apps.js'),L=JSON.parse(fs.readFileSync(ROOT+'/work/links.json','utf8'));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
/* ---------- 1. Tủ sổ tay với liên kết tương đối ---------- */
const LG=Object.assign({},L);for(const k of Object.keys(APPS))LG[k]='st/'+k+'.html';LG.toanvui1='g1/index.html';LG.toanvui2='g2/index.html';
fs.writeFileSync(ROOT+'/work/links-gop.json',JSON.stringify(LG,null,1));
execFileSync('node',[ROOT+'/tools/build-hub.js'],{env:Object.assign({},process.env,{HUB_OUT:OUT,HUB_LINKS:ROOT+'/work/links-gop.json'}),stdio:'inherit'});
let h=fs.readFileSync(OUT+'/index.html','utf8');
const rep=(a,b,n)=>{const c=h.split(a).length-1;if(c!==(n||1))throw new Error('hub: cần '+(n||1)+' chỗ, thấy '+c+': '+a.slice(0,90));h=h.split(a).join(b)};
if(/href="https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+"[^>]*data-id="(toan-[12]|tv-[12])"/.test(h))throw new Error('hub còn liên kết ngoài tới sổ lớp 1, 2');
rep('<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n','<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<script src="hs.js"></script>\n<script src="hs-data.js"></script>\n<script>window.OLI_TRANG={tu:1}</script>\n<script src="oli.js"></script>\n<script src="oli-ui.js"></script>\n');
rep('<title>Tủ Sổ Tay Học Tập</title>','<title>Oli · Tủ sổ tay học tập</title>');
rep('Tủ sổ tay học tập Chip Gấu Kiến cho học sinh tiểu học từ lớp 1 đến lớp 5: bản đồ quần đảo, mỗi hòn đảo là một lớp.','Oli – tủ sổ tay học tập cho học sinh tiểu học từ lớp 1 đến lớp 5 trong một trang: hồ sơ riêng cho từng bé, chuỗi ngày học, điểm XP, mục tiêu và nhiệm vụ mỗi ngày, ngọc, huy hiệu, xếp hạng trong nhà; bản đồ quần đảo, mỗi hòn đảo là một lớp.');
rep('<div class="who"><img src="huong-dan.webp" alt="" width="40" height="40"><p><small>Xin chào,</small><b id="ten">Chip Gấu Kiến</b></p></div>',
    '<a class="who" href="ho-so.html" title="Mở hồ sơ học tập: đổi bé, xem thành tích" aria-label="Hồ sơ học tập"><span class="hs-h" id="hs-hinh" aria-hidden="true">🐻</span><p><small>Hồ sơ của ▸</small><b id="ten">Chip Gấu Kiến</b></p></a>');
rep('</head><body>','<style>\n/* ---- bản gộp: thẻ hồ sơ trên thanh chào ---- */\na.who{text-decoration:none;color:inherit;cursor:pointer}a.who:hover{filter:brightness(1.04)}a.who:active{transform:translateY(1px)}\n.hs-h{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:24px;line-height:1;border:3px solid #fff;box-shadow:0 2px 0 rgba(0,0,0,.14);flex:none;background:#E0663A}\n@media (max-width:350px){.hs-h{width:30px;height:30px;font-size:18px;border-width:2px}}\n/* dòng Quyền riêng tư trong hộp Cài đặt (không dùng lớp .fine vì Oli ẩn các dòng .fine của hệ sao cũ) */\n#cd-rieng{margin:0;font-size:13.5px;line-height:1.5;font-weight:700;color:var(--muted)}#cd-rieng a{display:inline-block;margin:2px 18px 0 0;color:#1D5FA6;font-weight:800;text-underline-offset:2px;white-space:nowrap}\n</style>\n<link rel="stylesheet" href="oli.css">\n</head><body>');
rep("if(st.ten==='Bơ Khoai')st.ten='';st.ten=st.ten||'Chip Gấu Kiến';","if(st.ten==='Bơ Khoai')st.ten='';st.ten=st.ten||'Chip Gấu Kiến';var HSO=window.HS?HS.dang():null;if(HSO)st.ten=HS.goi(HSO);");
rep("$('#nut-cd').onclick=function(){$('#o-ten').value=st.ten;","$('#nut-cd').onclick=function(){$('#o-ten').value=HSO?HSO.ten:st.ten;");
rep("st.ten=v||'Chip Gấu Kiến';save();paint();$('#dlg-cd').close()","if(HSO){HS.sua(HSO.id,{ten:v});HSO=HS.dang();st.ten=HS.goi(HSO)}else st.ten=v||'Chip Gấu Kiến';save();paint();$('#dlg-cd').close()");
rep("  paint(); route();\n})();","  paint(); route();\n  if(HSO){var eh=document.getElementById('hs-hinh');if(eh){eh.textContent=HSO.hinh;eh.style.background=HSO.mau}}\n})();");
h=h.split('Tiến độ học lưu riêng trên từng máy.').join('Tiến độ học lưu theo hồ sơ của từng bé, ngay trên máy này.');
/* hộp Cài đặt của tủ: lối tới trang Quyền riêng tư và phần dành cho phụ huynh ở trang Hồ sơ */
rep('<p class="fine">Xoá chỉ ảnh hưởng sao ở Tủ sách. Nội dung, đáp án và tiến độ trong từng sổ tay giữ nguyên.</p>','<p class="fine">Xoá chỉ ảnh hưởng sao ở Tủ sách. Nội dung, đáp án và tiến độ trong từng sổ tay giữ nguyên.</p>\n  <p id="cd-rieng">Dữ liệu của bé chỉ lưu trên máy này. <br><a href="quyen-rieng-tu.html">Quyền riêng tư</a><a href="ho-so.html#phu-huynh">Sao lưu, chuyển máy, xoá dữ liệu</a></p>');
/* oli.css thu bản đồ lại khi có dải lời nhắc của Oli bằng cách chép đúng hai công thức này của tủ: nếu tủ đổi thì phải sửa oli.css theo */
for(const x of ['#ban-do{--mh:min(calc(100dvh - var(--bar) - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 8px),calc(100vw / 1.7768));--mw:calc(var(--mh) * 1.7768)}','@media (max-aspect-ratio:1/1){#ban-do{--mh:min(calc(100dvh - var(--bar) - 120px),155vw)}}','<div class="stage" id="stage">'])
  if(h.split(x).length!==2)throw new Error('hub: công thức bản đồ đã đổi, cần sửa oli.css: '+x.slice(0,60));
// Dùng danh mục nội bộ đã chuyển liên kết của cả 15 ứng dụng lớp 3–5.
const start=h.indexOf('var GAMES={'),end=h.indexOf('</script>',start);
if(start<0||end<0||!h.slice(start,end).includes('var DAO='))throw new Error('Không tìm thấy danh mục đảo lớp');
h=h.slice(0,start).replace(/var U='https:\/\/claude\.ai\/artifact\/';\r?\n/,'')+'</script>\n<script src="catalog.js">'+h.slice(end);
rep('</head><body>','<link rel="stylesheet" href="pages.css">\n</head><body class="atlas">');
rep('<header class="bar">','<header class="bar">\n  <a href="index.html" class="go-home" aria-label="Trang học">← Oli</a>');
fs.writeFileSync(OUT+'/ban-do.html',h);
for(const f of ['index.html','home.js','home.css','art.js','catalog.js','oli-sprout.svg','oli-hills.svg','pages.css','play.css','classic.css',
  'hs.js','ho-so.html','quyen-rieng-tu.html','oli.js','oli-ui.js','oli.css'])fs.copyFileSync(GOP+'/'+f,OUT+'/'+f);
execFileSync(process.execPath,[path.join(__dirname,'build-chess.cjs'),OUT],{stdio:'inherit'});
execFileSync(process.execPath,[path.join(__dirname,'build-code.cjs'),OUT],{stdio:'inherit'});
/* ---------- 2. Mọi sổ tay chung một thư mục st/ ---------- */
fs.mkdirSync(OUT+'/st',{recursive:true});
const chung={};
function put(rel,buf,tu){const hs=sha(buf);if(chung[rel]){if(chung[rel].h!==hs)throw new Error('tệp dùng chung «'+rel+'» khác nhau giữa '+chung[rel].tu+' và '+tu+' → hãy dựng lại mọi sổ tay (node tools/build-sotay.js)');return}
  chung[rel]={h:hs,tu:tu};fs.mkdirSync(path.dirname(OUT+'/st/'+rel),{recursive:true});fs.writeFileSync(OUT+'/st/'+rel,buf)}
const NHOM=[['lop-1','Lớp 1'],['lop-2','Lớp 2'],['lop-3','Lớp 3','Các sổ tay Toán, Tiếng Việt, Tin học của lớp 3 mở ở trang riêng nên chưa ghi được vào hồ sơ này.'],
  ['lop-4','Lớp 4','Các sổ tay Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí, Tin học của lớp 4 mở ở trang riêng nên chưa ghi được vào hồ sơ này.'],
  ['lop-5','Lớp 5','Các sổ tay Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí của lớp 5 mở ở trang riêng nên chưa ghi được vào hồ sơ này.'],
  ['chung','Năng khiếu · Thể chất · Trải nghiệm'],['mo-rong','Mở rộng']];
const SACH=[];
for(const k of Object.keys(APPS)){const a=APPS[k],dir=ROOT+'/out/'+a.dir;
  (function walk(d,rel){for(const f of fs.readdirSync(d)){const p=d+'/'+f,r=rel?rel+'/'+f:f;if(fs.statSync(p).isDirectory()){walk(p,r);continue}if(r==='index.html'||r==='data.js')continue;put(r,fs.readFileSync(p),k)}})(dir,'');
  let s=fs.readFileSync(dir+'/index.html','utf8');
  const one=(x,y)=>{const c=s.split(x).length-1;if(c!==1)throw new Error(k+': cần 1 chỗ, thấy '+c+': '+x.slice(0,70));s=s.split(x).join(y)};
  one('<script src="data.js"></script>','<script src="d-'+k+'.js"></script>');
  const nhom=a.dao==='mo-rong'?'mo-rong':(a.grade?'lop-'+a.grade:'chung');
  one('<script src="tts.js"></script>','<script src="../hs.js"></script>\n<script>window.OLI_TRANG={st:1,n:"'+nhom+'"}</script>\n<script src="../oli.js"></script>\n<script src="../oli-ui.js"></script>\n<script src="tts.js"></script>');
  one('</head>','<link rel="stylesheet" href="../oli.css">\n</head>');
  one('<title>'+a.title+'</title>','<title>'+a.title+' · Oli</title>');
  one('<a id="bk-hub" href="'+L.hub,'<a id="bk-hub" href="../index.html');
  if(s.indexOf('<script')!==s.indexOf('<script src="../hs.js">'))throw new Error(k+': hs.js không phải script đầu tiên');
  if(/claude\.ai\/artifact/.test(s))throw new Error(k+': còn liên kết ngoài');
  fs.writeFileSync(OUT+'/st/'+k+'.html',s);fs.copyFileSync(dir+'/data.js',OUT+'/st/d-'+k+'.js');
  const mau=/--acc:(#[0-9A-Fa-f]{6})/.exec(s);
  SACH.push({key:k,t:a.title,n:nhom,u:'st/'+k+'.html',m:mau?mau[1]:'#2F7FD0'})}
/* ---------- 3. Hai trò chơi Toán Vui ---------- */
const TRO=[];
for(const [g,dir,n,khoa,ten] of [['g1','Lop1/Toan-Vui-1','lop-1','toan1Best','Toán Vui lớp 1'],['g2','Lop2/Toan-Vui-2','lop-2','toan2Best','Toán Vui lớp 2']]){
  fs.cpSync(ROOT+'/out/'+dir,OUT+'/'+g,{recursive:true});let s=fs.readFileSync(OUT+'/'+g+'/index.html','utf8');
  const i=s.indexOf('<script');if(i<0)throw new Error(g+': không thấy script');s=s.slice(0,i)+'<script src="../hs.js"></script>\n<script>window.OLI_TRANG={tro:1,n:"'+n+'"}</script>\n<script src="../oli.js"></script>\n<script src="../oli-ui.js"></script>\n'+s.slice(i);
  const mot=(x,y)=>{const c=s.split(x).length-1;if(c!==1)throw new Error(g+': cần 1 chỗ, thấy '+c+': '+x.slice(0,70));s=s.split(x).join(y)};
  mot('</head>','<link rel="stylesheet" href="../oli.css">\n<link rel="stylesheet" href="../play.css">\n<style>:root{--scenery:url("../oli-hills.svg");--sprout:url("../oli-sprout.svg")}</style>\n</head>');
  {const m=/<title>([^<]+)<\/title>/.exec(s);if(!m)throw new Error(g+': không thấy title');s=s.replace(m[0],'<title>'+m[1]+' · Oli</title>')}
  mot('function begin(customDeck){','function begin(customDeck){window.__oliMini=customDeck?1:0;');   // lượt «luyện lại câu sai» là lượt ngắn
  mot("$('finalScore').textContent=score+' điểm';","$('finalScore').textContent=score+' điểm';if(window.OLI&&OLI.tro)OLI.tro('toan-vui-"+g.slice(1)+"',correct,total,n,window.__oliMini);");
  const c=s.split('href="'+L.hub).length-1;if(c<1)throw new Error(g+': không thấy liên kết về tủ');s=s.split('href="'+L.hub).join('href="../index.html');
  if(/claude\.ai\/artifact/.test(s))throw new Error(g+': còn liên kết ngoài');
  fs.writeFileSync(OUT+'/'+g+'/index.html',s);TRO.push({k:khoa,t:ten,u:g+'/index.html',n:n})}
/* ---------- 4. Danh mục bài của từng sổ (đọc từ chính trang đã dựng) + kiểm tra ---------- */
(async()=>{
  const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});const page=await browser.newPage();const loi=[];
  page.on('pageerror',e=>loi.push('pageerror: '+e.message));
  for(const x of SACH){await page.goto('file://'+OUT+'/'+x.u,{waitUntil:'load'});
    const d=await page.evaluate(()=>window.SOTAY?{k:SOTAY.key,b:[].concat(...SOTAY.cd.map(c=>c.bai.map(b=>[b.id,b.ten,b.on?1:0]))),hs:!!window.HS}:null);
    if(!d||!d.k||!d.b.length||!d.hs){loi.push(x.key+': không đọc được danh mục bài');continue}
    x.k=d.k;x.b=d.b;delete x.key}
  await browser.close();
  if(loi.length){console.error('LỖI:\n'+loi.join('\n'));process.exit(1)}
  const ks=SACH.map(x=>x.k);if(new Set(ks).size!==ks.length)throw new Error('trùng khoá sổ tay');
  fs.writeFileSync(OUT+'/hs-data.js','/* Danh mục sổ tay của bản gộp – do tools/build-gop.js sinh ra, đừng sửa tay */\nwindow.HS_NHOM='+JSON.stringify(NHOM)+';\nwindow.HS_TRO='+JSON.stringify(TRO)+';\nwindow.HS_SACH='+JSON.stringify(SACH)+';\n');
  execFileSync(process.execPath,[path.join(__dirname,'build-studio.cjs'),OUT],{stdio:'inherit'});
  execFileSync(process.execPath,[path.join(__dirname,'build-garden.cjs'),OUT],{stdio:'inherit'});
  /* ---------- 5. Không gọi máy chủ bên ngoài ----------
     Trang Quyền riêng tư cam kết: phông chữ, hình, script đều nằm trong gói; không quảng cáo, không công cụ đo lường của bên thứ ba.
     Vì vậy mọi địa chỉ ngoài xuất hiện trong tệp của gói đều làm hỏng lượt dựng, trừ danh sách cho phép dưới đây.
     Muốn thêm một địa chỉ ngoài: cân nhắc kĩ, SỬA TRANG QUYỀN RIÊNG TƯ TRƯỚC (work/gop/quyen-rieng-tu.html), rồi mới thêm vào danh sách. */
  const NGOAI_OK=new Set(['www.w3.org']);   // www.w3.org: tên không gian XML của SVG, không phải lời gọi mạng. Từ 16/12/2026 15 app lớp 3–5 nằm ở Ban-gop/app nên claude.ai không còn được phép.
  const la={};(function walk(d){for(const f of fs.readdirSync(d)){const p=d+'/'+f;if(fs.statSync(p).isDirectory()){walk(p);continue}
    if(!/\.(html?|js|mjs|css|svg|json|webmanifest)$/i.test(f))continue;const t=fs.readFileSync(p,'utf8');
    for(const m of t.matchAll(/\bhttps?:\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi)){const host=m[1].toLowerCase();if(!NGOAI_OK.has(host))(la[host]=la[host]||new Set()).add(p.replace(OUT+'/',''))}
    for(const m of t.matchAll(/(?:\b(?:src|href|action|poster)\s*=\s*["']?|url\(\s*["']?|@import\s+["'])\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi)){const host=m[1].toLowerCase();(la[host]=la[host]||new Set()).add(p.replace(OUT+'/',''))}}})(OUT);
  if(Object.keys(la).length)throw new Error('bản gộp có địa chỉ ngoài chưa được phép (xem mục 5 của tools/build-gop.js): '+Object.keys(la).map(k=>k+' ← '+[...la[k]].slice(0,4).join(', ')).join(' | '));
  let n=0,total=0,max=0,maxf='';(function walk(d){for(const f of fs.readdirSync(d)){const p=d+'/'+f,s=fs.statSync(p);if(s.isDirectory())walk(p);else{n++;total+=s.size;if(s.size>max){max=s.size;maxf=p}}}})(OUT);
  console.log('→ out-gop: '+n+' tệp, '+(total/1048576).toFixed(1)+' MB (tệp lớn nhất '+(max/1024).toFixed(0)+' KB: '+maxf.replace(OUT+'/','')+'); '+SACH.length+' sổ tay, '+SACH.reduce((a,x)=>a+x.b.length,0)+' bài, '+TRO.length+' trò chơi; tệp dùng chung trong st/: '+Object.keys(chung).length);
})().catch(e=>{console.error('THẤT BẠI',e);process.exit(1)});
