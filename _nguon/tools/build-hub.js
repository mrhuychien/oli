// Tủ sổ tay (hub): thêm Đảo Lớp 1 và Đảo Lớp 2 vào bản đồ gốc, giữ nguyên lớp 3 – 5 và Phòng chơi
const fs=require('fs');
const ROOT='/home/claude/bk',SRC=ROOT+'/src/Tu-Sach-Bo-Khoai',IN=SRC+'/00-Tu-So-Tay',OUT=process.env.HUB_OUT||ROOT+'/out/00-Tu-So-Tay'; /* HUB_OUT, HUB_LINKS: dùng cho bản gộp (tools/build-gop.js) */
const L=JSON.parse(fs.readFileSync(process.env.HUB_LINKS||ROOT+'/work/links.json','utf8'));
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
for(const f of fs.readdirSync(IN))if(f!=='index.html'&&f!=='dao3d.js')fs.copyFileSync(IN+'/'+f,OUT+'/'+f);
const isl=n=>{const m=/^t(\d)w(\d\d)$/.exec(n);return SRC+'/Lop'+m[1]+'/So-Tay-Toan-'+m[1]+'/img/isl/w'+m[2]+'.webp'};
for(const n of ['t3w01','t4w05','t3w11','t4w01','t3w09','t4w11','t5w01'])fs.copyFileSync(isl(n),OUT+'/dao-nho-'+n+'.webp');
fs.copyFileSync(SRC+'/Lop3/So-Tay-Toan-3/img/k2/sea.webp',OUT+'/bien.webp');
fs.copyFileSync(SRC+'/Lop3/So-Tay-Toan-3/img/wave.webp',OUT+'/linh-vat.webp');
let s=fs.readFileSync(IN+'/index.html','utf8');
const rep=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('cần đúng 1 chỗ, thấy '+n+': '+a.slice(0,70));s=s.replace(a,()=>b)};
/* --- phần đầu trang --- */
const i0=s.indexOf('<title>');if(i0<0)throw new Error('không thấy <title>');
const BASE='<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style>';
s='<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+BASE+'\n'+s.slice(i0);
/* phông chữ: chỉ dùng bản đóng gói sẵn trong tủ, KHÔNG gọi máy chủ phông chữ bên ngoài (bản gốc gọi Google Fonts bằng ba thẻ <link>) */
{const re=/<link[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\n?/g,m=s.match(re)||[];if(m.length!==3)throw new Error('cần đúng 3 thẻ gọi Google Fonts ở bản gốc, thấy '+m.length);
 let i=0;s=s.replace(re,()=>i++?'':'<link rel="stylesheet" href="fonts.css">\n')}
/* tủ dùng thêm độ đậm 600 (hai dòng chữ nhỏ) nên có thêm bốn tệp 600 ở work/hub/fonts; các sổ tay chỉ cần 700 và 800 */
{const FC=fs.readFileSync(ROOT+'/work/shared/fonts.css','utf8'),F6=FC.split('\n').filter(l=>/font-weight:700/.test(l)).map(l=>l.replace('font-weight:700','font-weight:600').replace('-700-normal.woff2','-600-normal.woff2'));
 if(F6.length!==4)throw new Error('fonts.css: cần 4 dòng độ đậm 700 để suy ra 600, thấy '+F6.length);
 fs.writeFileSync(OUT+'/fonts.css',FC.trimEnd()+'\n/* độ đậm 600: chỉ Tủ sổ tay dùng */\n'+F6.join('\n')+'\n');fs.mkdirSync(OUT+'/fonts',{recursive:true});
 for(const f of fs.readdirSync(ROOT+'/work/shared/fonts'))if(!/playwrite/.test(f))fs.copyFileSync(ROOT+'/work/shared/fonts/'+f,OUT+'/fonts/'+f);
 for(const f of fs.readdirSync(ROOT+'/work/hub/fonts'))fs.copyFileSync(ROOT+'/work/hub/fonts/'+f,OUT+'/fonts/'+f);
 for(const m of fs.readFileSync(OUT+'/fonts.css','utf8').matchAll(/url\(([^)]+)\)/g))if(!fs.existsSync(OUT+'/'+m[1]))throw new Error('fonts.css trỏ tới tệp không có: '+m[1])}
rep('<title>Tủ Sổ Tay Học Tập</title>','<title>Tủ Sổ Tay Học Tập</title>\n<meta name="claude:search" content="Tủ sổ tay học tập Chip Gấu Kiến cho học sinh tiểu học từ lớp 1 đến lớp 5: bản đồ quần đảo, mỗi hòn đảo là một lớp. Từ đây mở sổ tay Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí, Tin học cùng trò chơi Toán Vui và Phòng thi. Có sao chăm học và nhiệm vụ mỗi ngày.">\n<link rel="icon" href="data:,">');
const ih=s.indexOf('<header');if(ih<0)throw new Error('không thấy <header>');
s=s.slice(0,ih)+'</head><body>\n'+s.slice(ih);
/* --- kiểu dáng mới --- */
const CSS=`
/* ---- Đảo Lớp 1, Lớp 2: đảo nhỏ nổi trên bản đồ và màn hình đảo dựng từ ảnh đảo có sẵn ---- */
.mini{position:absolute;transform:translate(-50%,-50%);border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;z-index:2;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
.mini img{width:100%;height:auto;max-width:none;display:block;filter:drop-shadow(0 .9em .5em rgba(8,48,92,.45));animation:miniBob 4.2s ease-in-out infinite;user-select:none;-webkit-user-drag:none}
.mini+.mini img{animation-delay:-1.6s}
.mini span{margin-top:-1em;position:relative;background:linear-gradient(#B8763A,#8E5624);border:.14em solid #5A2E0E;border-radius:.55em;color:#fff;font-family:var(--display);font-weight:800;font-size:1.75em;line-height:1;padding:.32em .6em .24em;box-shadow:0 .18em 0 #47230A;white-space:nowrap;text-shadow:0 .07em 0 #5A2E0E}
.mini:hover,.mini.on{transform:translate(-50%,-50%) scale(1.08)}.mini:hover span,.mini.on span{color:#FFE27A}
.mini:focus-visible{outline:.25em solid #fff;outline-offset:.2em;border-radius:1em}
@keyframes miniBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-.55em)}}
.quick{grid-template-columns:repeat(3,minmax(0,1fr))}
.scene3d.nhi{height:auto;min-height:clamp(440px,calc(100dvh - var(--bar) - 56px),900px);background:#62BDF2 url(bien.webp) center/cover no-repeat;display:flex;flex-direction:column;justify-content:center;padding:108px 14px 74px;touch-action:auto}
.nhi-row{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:14px 3%;position:relative;z-index:1}
a.nhi-isl{width:min(30%,350px);min-width:150px;display:flex;flex-direction:column;align-items:center;text-decoration:none;color:#fff;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
a.nhi-isl:nth-child(2){margin-bottom:5%}
a.nhi-isl img{width:100%;height:auto;aspect-ratio:480/376;object-fit:contain;filter:drop-shadow(0 16px 12px rgba(8,48,92,.45));animation:nhiBob 4.4s ease-in-out infinite}
a.nhi-isl:nth-child(2) img{animation-delay:-1.4s}a.nhi-isl:nth-child(3) img{animation-delay:-2.7s}
a.nhi-isl:hover{transform:scale(1.05)}a.nhi-isl:active{transform:scale(.97)}
.nhi-b{margin-top:-22px;position:relative;background:linear-gradient(#B8763A,#8E5624);border:3px solid #5A2E0E;border-radius:14px;padding:6px 14px 5px;text-align:center;box-shadow:0 5px 0 #47230A;min-width:74%;max-width:100%}
.nhi-b b{display:block;font-family:var(--display);font-weight:800;font-size:clamp(17px,2.4vw,25px);line-height:1.1;text-shadow:0 2px 0 #5A2E0E}
.nhi-b small{display:block;font-weight:800;font-size:clamp(11.5px,1.4vw,14px);color:#FFE7A3;line-height:1.25}
.nhi-bk{position:absolute;left:1.2%;bottom:58px;width:clamp(60px,7.5vw,100px);height:auto;z-index:1;pointer-events:none;animation:nhiBob 3.4s ease-in-out infinite}
@keyframes nhiBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
a.game.g1{--c:#F08A3C;--cd:#C2641C} a.game.g2{--c:#3E9BDC;--cd:#2475B0}
/* tên dài trên thanh chào: màn hẹp thì xuống hai dòng thay vì cắt cụt */
@media (max-width:760px){.who b{white-space:normal;max-width:13ch;line-height:1.08;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;text-wrap:balance}}
@media (max-width:420px){.who b{max-width:9ch;font-size:13.5px}}
@media (max-width:350px){.bar{gap:4px}.chip{padding:6px}.who{gap:5px;padding-right:7px}.who img{width:30px;height:30px;border-width:2px}.who b{font-size:12.5px}}
@media (max-width:620px){.scene3d.nhi{padding:96px 8px 66px}a.nhi-isl{width:46%}a.nhi-isl:nth-child(2){margin-bottom:0}.nhi-bk{display:none}}
@media (prefers-reduced-motion:reduce){.mini img,a.nhi-isl img,.nhi-bk{animation:none}}
`;
const is=s.indexOf('</style>',s.indexOf('/* Bố cục: màn hình chính'));if(is<0)throw new Error('không thấy khối CSS chính');
s=s.slice(0,is)+CSS+s.slice(is);
/* --- bản đồ: hai đảo nhỏ + nút đi nhanh --- */
rep('<button class="hit" type="button" data-go="phong-choi"','<button class="mini" type="button" data-go="lop-1" style="left:29.8%;top:79%;width:12.5%"><img src="dao-nho-t4w05.webp" alt="" width="480" height="376" draggable="false"><span>Đảo Lớp 1</span></button>\n      <button class="mini" type="button" data-go="lop-2" style="left:42.4%;top:58.5%;width:11%"><img src="dao-nho-t5w01.webp" alt="" width="480" height="376" draggable="false"><span>Đảo Lớp 2</span></button>\n      <button class="hit" type="button" data-go="phong-choi"');
rep('<button type="button" data-go="lop-3">Lớp 3</button><button type="button" data-go="lop-4">Lớp 4</button>','<button type="button" data-go="lop-1">Lớp 1</button><button type="button" data-go="lop-2">Lớp 2</button><button type="button" data-go="lop-3">Lớp 3</button><button type="button" data-go="lop-4">Lớp 4</button>');
rep('alt="Bản đồ quần đảo Tủ sách học tập: đảo Lớp 3 bên trái,','alt="Bản đồ quần đảo Tủ sách học tập: hai đảo nhỏ Lớp 1 và Lớp 2 nổi trên biển, đảo Lớp 3 bên trái,');
/* --- dữ liệu --- */
rep("var GAMES={","var GAMES={\n  tv1:{id:'toanvui-1',cls:'g1',m:'🐰',t:'Toán Vui lớp 1',s:'Thỏ Trắng dẫn đường · chơi mà học Toán',u:"+JSON.stringify(L.toanvui1)+",p:'▶ Chơi ngay',isl:'t3w11'},\n  tv2:{id:'toanvui-2',cls:'g2',m:'🐱',t:'Toán Vui lớp 2',s:'Mèo Mướp dẫn đường · chơi mà học Toán',u:"+JSON.stringify(L.toanvui2)+",p:'▶ Chơi ngay',isl:'t4w11'},");
rep("var DAO={","var DAO={\n  'lop-1':{nhi:1,ten:'Lớp 1',h:'Vườn ươm chữ và số',d:'Hai sổ tay lớp 1: Toán, Tiếng Việt. Kèm trò chơi Toán Vui lớp 1.',tiep:{go:'lop-2',ten:'Đến Đảo Lớp 2'},\n"+
 "    so:[{id:'toan-1',m:'toan',c:'toan',art:'toan',t:'Sổ tay Toán',s:'Lớp 1 · 41 bài',u:"+JSON.stringify(L.toan1)+",isl:'t3w01'},\n        {id:'tv-1',m:'tv',c:'tv',art:'tv',t:'Sổ tay Tiếng Việt',s:'Lớp 1 · học chữ, học vần',u:"+JSON.stringify(L.tv1)+",isl:'t4w05'}],\n    choi:['tv1']},\n"+
 "  'lop-2':{nhi:1,ten:'Lớp 2',h:'Bến cảng khởi hành',d:'Hai sổ tay lớp 2: Toán, Tiếng Việt. Kèm trò chơi Toán Vui lớp 2.',tiep:{go:'lop-3',ten:'Đến Đảo Lớp 3'},\n"+
 "    so:[{id:'toan-2',m:'toan',c:'toan',art:'toan3',t:'Sổ tay Toán',s:'Lớp 2 · 75 bài',u:"+JSON.stringify(L.toan2)+",isl:'t4w01'},\n        {id:'tv-2',m:'tv',c:'tv',art:'tv',t:'Sổ tay Tiếng Việt',s:'Lớp 2 · 35 tuần',u:"+JSON.stringify(L.tv2)+",isl:'t3w09'}],\n    choi:['tv2']},");
/* --- màn hình đảo lớp 1, lớp 2 --- */
rep("var GM={'toanvui-3':{mau:'#E85D8A',lv:'🐼'},","var GM={'toanvui-1':{mau:'#F08A3C',lv:'🐰'},'toanvui-2':{mau:'#3E9BDC',lv:'🐱'},'toanvui-3':{mau:'#E85D8A',lv:'🐼'},");
rep("  function renderIsland(k){\n    stop3d(); $('#dao').classList.remove('full');","  function renderNhi(k){\n    var d=DAO[k], el=$('#dao'), n=d.so.length, ten='Đảo '+d.ten;\n"+
"    var isl=function(u,id,kind,mon,anh,t,s){return '<a class=\"nhi-isl\" href=\"'+u+'\" target=\"_top\" data-id=\"'+id+'\" data-kind=\"'+kind+'\" data-mon=\"'+mon+'\"><img src=\"dao-nho-'+anh+'.webp\" alt=\"\" width=\"480\" height=\"376\"><span class=\"nhi-b\"><b>'+esc(t)+'</b><small>'+esc(s)+'</small></span></a>'};\n"+
"    var h='<div class=\"inner wide\"><section class=\"scene3d nhi\" id=\"canh\" aria-label=\"'+esc(ten)+': bấm vào một hòn đảo để mở\">'+\n"+
"      '<div class=\"hud\"><span class=\"plaque\" id=\"tieu-de-dao\" tabindex=\"-1\">'+esc(ten)+'</span><span class=\"sub\">'+esc(d.h)+' · '+esc(d.d)+'</span></div>'+\n"+
"      '<div class=\"nhi-row\">'+d.so.map(function(b){return isl(b.u,b.id,'book',b.m,b.isl,b.t,b.s)}).join('')+d.choi.map(function(x){var g=GAMES[x];return isl(g.u,g.id,'game','',g.isl,g.t,g.m+' Chơi mà học')}).join('')+'</div>'+\n"+
"      '<img class=\"nhi-bk\" src=\"linh-vat.webp\" alt=\"\">'+\n"+
"      '<div class=\"tools\"><button class=\"back big\" type=\"button\" data-go=\"\">← Về bản đồ</button><span class=\"hint\">Bấm vào hòn đảo để mở</span>'+(d.tiep?'<button class=\"back big next\" type=\"button\" data-go=\"'+d.tiep.go+'\">'+esc(d.tiep.ten)+' →</button>':'<span></span>')+'</div></section>'+\n"+
"      '<div id=\"ke\"><section class=\"sec\" aria-labelledby=\"h-so\"><h3 id=\"h-so\">Sổ tay theo môn <small>Bấm vào bìa để mở sổ tay</small></h3><div class=\"shelf\"><div class=\"row\">'+d.so.map(bookHTML).join('')+'</div><div class=\"plank\" aria-hidden=\"true\"></div></div></section>'+\n"+
"      '<section class=\"sec\" aria-labelledby=\"h-choi\" style=\"margin-top:18px\"><h3 id=\"h-choi\">Trò chơi '+esc(d.ten.toLowerCase())+'</h3><div class=\"games\">'+d.choi.map(function(x,i){return gameHTML(GAMES[x],i+n)}).join('')+'</div></section></div>'+\n"+
"      '<p class=\"note\">Sổ tay và trò chơi mở ngay trong trang này. Tiến độ học lưu riêng trên từng máy.</p></div>';\n"+
"    el.innerHTML=h; if(window.bkBind)window.bkBind();\n  }\n"+
"  function renderIsland(k){\n    stop3d(); $('#dao').classList.remove('full');\n    if(DAO[k].nhi){renderNhi(k);return}");
rep('a[href^="https://claude.ai/artifact/"]','a[href^="https://claude.ai/"]');
/* --- tên mặc định trên thanh chào; máy nào đã lưu tên mặc định cũ thì đổi theo, tên tự đặt thì giữ --- */
const TEN='Chip Gấu Kiến',TEN_CU='Bơ Khoai';
rep('<b id="ten">'+TEN_CU+'</b>','<b id="ten">'+TEN+'</b>');
rep("st.ten=st.ten||'"+TEN_CU+"';","if(st.ten==='"+TEN_CU+"')st.ten='';st.ten=st.ten||'"+TEN+"';");
rep("st.ten=v||'"+TEN_CU+"'","st.ten=v||'"+TEN+"'");
if(process.env.THU)for(const k of process.env.THU.split(','))L[k]=L[k]||'https://claude.ai/artifact/THU-'+k; /* chỉ để chạy thử giao diện, không dùng khi xuất bản */
s=require('./hub-them.js')(s,L,{OUT,isl});
s=require('./hub-dao.js')(s,L,{OUT,ROOT});
if(/fonts\.(googleapis|gstatic)\.com/.test(s))throw new Error('tủ vẫn còn gọi Google Fonts');
fs.writeFileSync(OUT+'/index.html',s);
let total=0;for(const f of fs.readdirSync(OUT)){const st=fs.statSync(OUT+'/'+f);if(st.isFile())total+=st.size}
console.log('→ '+OUT.replace(ROOT+'/','')+': '+fs.readdirSync(OUT).length+' tệp, '+(total/1024).toFixed(0)+' KB; liên kết còn trống: '+Object.keys(L).filter(k=>k[0]!=="_"&&(!L[k]||/CHUA-CO/.test(L[k]))).join(', '));
