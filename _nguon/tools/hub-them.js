// Tủ sổ tay (hub): nối các sổ tay môn mới (Tự nhiên và Xã hội, Đạo đức, Công nghệ, Tin học 5, Tiếng Anh, năng khiếu – thể chất – trải nghiệm) vào các đảo.
// Chỉ nối những sổ tay đã có liên kết trong work/links.json, nên xuất bản tới đâu thì hub hiện tới đó.
const fs=require('fs');
module.exports=(s,L,{OUT,isl})=>{
  const repN=(a,b,n)=>{const c=s.split(a).length-1;if(c!==n)throw new Error('cần '+n+' chỗ, thấy '+c+': '+a.slice(0,80));s=s.split(a).join(b)};
  // [khoá liên kết, id, môn, tiêu đề, phụ đề, ảnh đảo nhỏ (chỉ đảo lớp 1, lớp 2)]
  const MON={
    'lop-1':[['tnxh1','tnxh-1','tnxh','Sổ tay Tự nhiên · Xã hội','Lớp 1 · 28 bài','t5w02'],['dd1','dd-1','dd','Sổ tay Đạo đức','Lớp 1 · 30 bài','t4w08'],['ta1','ta-1','ta','Sổ tay Tiếng Anh','Lớp 1 · 16 unit','t5w05']],
    'lop-2':[['tnxh2','tnxh-2','tnxh','Sổ tay Tự nhiên · Xã hội','Lớp 2 · 31 bài','t5w02'],['dd2','dd-2','dd','Sổ tay Đạo đức','Lớp 2 · 15 bài','t4w08'],['ta2','ta-2','ta','Sổ tay Tiếng Anh','Lớp 2 · 16 unit','t5w05']],
    'lop-3':[['tnxh3','tnxh-3','tnxh','Sổ tay Tự nhiên · Xã hội','Lớp 3 · 30 bài'],['dd3','dd-3','dd','Sổ tay Đạo đức','Lớp 3 · 10 bài'],['cn3','cn-3','cn','Sổ tay Công nghệ','Lớp 3 · 10 bài'],['ta3','ta-3','ta','Sổ tay Tiếng Anh','Lớp 3 · 20 unit']],
    'lop-4':[['dd4','dd-4','dd','Sổ tay Đạo đức','Lớp 4 · 9 bài'],['cn4','cn-4','cn','Sổ tay Công nghệ','Lớp 4 · 12 bài'],['ta4','ta-4','ta','Sổ tay Tiếng Anh','Lớp 4 · 20 unit']],
    'lop-5':[['dd5','dd-5','dd','Sổ tay Đạo đức','Lớp 5 · 8 bài'],['cn5','cn-5','cn','Sổ tay Công nghệ','Lớp 5 · 9 bài'],['th5','th-5','th','Sổ tay Tin học','Lớp 5 · 16 bài'],['ta5','ta-5','ta','Sổ tay Tiếng Anh','Lớp 5 · 20 unit']]
  };
  const CHUNG=[['an','am-nhac','an','Sổ tay Âm nhạc','Lớp 1 – 5'],['mt','mi-thuat','mt','Sổ tay Mĩ thuật','Lớp 1 – 5'],['tc','the-chat','tc','Sổ tay Thể chất','Lớp 1 – 5'],['tn','trai-nghiem','tn','Sổ tay Trải nghiệm','Lớp 1 – 5']];
  const co=k=>L[k]&&!/CHUA-CO/.test(L[k]);
  const muc=(x,them)=>Object.assign({id:x[1],m:x[2],c:x[2],art:x[2],t:x[3],s:x[4],u:L[x[0]]},x[5]?{isl:x[5]}:{},them||{});
  const THEM={};let soMoi=0;const anh=new Set();
  for(const k in MON){THEM[k]=MON[k].filter(x=>co(x[0])).map(x=>{if(x[5])anh.add(x[5]);soMoi++;return muc(x)})}
  const chung=CHUNG.filter(x=>co(x[0])).map(x=>muc(x,{bd:'1–5'}));
  for(const n of anh)fs.copyFileSync(isl(n),OUT+'/dao-nho-'+n+'.webp');
  /* bìa sách cho môn mới */
  repN("var ART={","var ART={\n"+
   "  tnxh:'<svg viewBox=\"0 0 100 100\"><circle cx=\"72\" cy=\"27\" r=\"13\" fill=\"#F2B92B\"/><path d=\"M18 80c0-32 21-50 54-50 0 34-19 54-50 54z\" fill=\"#fff\" opacity=\".95\"/><path d=\"M25 78c12-17 25-27 41-37\" stroke=\"#3C7A22\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/></svg>',\n"+
   "  dd:'<svg viewBox=\"0 0 100 100\"><path d=\"M50 84C21 63 13 47 19 32c6-14 23-14 31 0 8-14 25-14 31 0 6 15-2 31-31 52z\" fill=\"#fff\" opacity=\".95\"/><path d=\"M34 46l11 11 21-22\" stroke=\"#B5325A\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/></svg>',\n"+
   "  cn:'<svg viewBox=\"0 0 100 100\"><path d=\"M50 13v13M50 74v13M13 50h13M74 50h13M24 24l9 9M67 67l9 9M76 24l-9 9M33 67l-9 9\" stroke=\"#fff\" stroke-width=\"10\" stroke-linecap=\"round\" opacity=\".95\"/><circle cx=\"50\" cy=\"50\" r=\"21\" fill=\"none\" stroke=\"#fff\" stroke-width=\"12\" opacity=\".95\"/><circle cx=\"50\" cy=\"50\" r=\"6\" fill=\"#fff\"/></svg>',\n"+
   "  ta:'<svg viewBox=\"0 0 100 100\"><path d=\"M16 20h68a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H50L31 88V72H16a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8z\" fill=\"#fff\" opacity=\".95\"/><text x=\"50\" y=\"57\" text-anchor=\"middle\" font-family=\"Baloo 2, sans-serif\" font-weight=\"800\" font-size=\"28\" fill=\"#2A51A3\">ABC</text></svg>',\n"+
   "  an:'<svg viewBox=\"0 0 100 100\"><path d=\"M40 70V27l37-9v45\" fill=\"none\" stroke=\"#fff\" stroke-width=\"7\" stroke-linejoin=\"round\" opacity=\".95\"/><ellipse cx=\"29\" cy=\"71\" rx=\"13\" ry=\"10\" fill=\"#fff\"/><ellipse cx=\"66\" cy=\"64\" rx=\"13\" ry=\"10\" fill=\"#fff\"/></svg>',\n"+
   "  mt:'<svg viewBox=\"0 0 100 100\"><path d=\"M50 15c-21 0-37 14-37 34 0 17 13 31 30 31 7 0 9-4 7-9-3-7 2-11 8-11h10c11 0 19-7 19-17 0-16-16-28-37-28z\" fill=\"#fff\" opacity=\".95\"/><circle cx=\"31\" cy=\"46\" r=\"6.5\" fill=\"#E2557B\"/><circle cx=\"46\" cy=\"31\" r=\"6.5\" fill=\"#F2B92B\"/><circle cx=\"65\" cy=\"33\" r=\"6.5\" fill=\"#2F8F5E\"/><circle cx=\"75\" cy=\"48\" r=\"6.5\" fill=\"#3D6FD1\"/></svg>',\n"+
   "  tc:'<svg viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"33\" fill=\"#fff\" opacity=\".95\"/><path d=\"M50 31l17 12-6 20H39l-6-20z\" fill=\"#1E7A4C\"/><path d=\"M50 17v14M83 44l-16-1M71 78l-10-15M29 78l10-15M17 44l16-1\" stroke=\"#1E7A4C\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>',\n"+
   "  tn:'<svg viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"33\" fill=\"#fff\" opacity=\".95\"/><path d=\"M50 22l8 20 20 8-20 8-8 20-8-20-20-8 20-8z\" fill=\"#0A6668\"/><circle cx=\"50\" cy=\"50\" r=\"5\" fill=\"#fff\"/></svg>',",1);
  repN("</head><body>","<style>\n/* ---- môn mới: màu bìa, kệ \"Thêm môn học\" ---- */\n"+
   ".book.tnxh{--c:#5BA63C;--cd:#3C7A22}.book.dd{--c:#E2557B;--cd:#B5325A}.book.cn{--c:#D98A1E;--cd:#A9660B}.book.ta{--c:#3D6FD1;--cd:#2A51A3}\n"+
   ".book.an{--c:#B05CC7;--cd:#853B9B}.book.mt{--c:#E0663A;--cd:#B44A22}.book.tc{--c:#2E9E67;--cd:#1E7A4C}.book.tn{--c:#0F8B8D;--cd:#0A6668}\n"+
   ".sec.them{margin-top:18px;scroll-margin-top:calc(var(--bar,56px) + 10px)}\n#dao.full .sec.them{width:100%;box-sizing:border-box;max-width:1180px;margin-left:auto;margin-right:auto;padding:0 14px 6px}\n.kebtn.moi{background:#FFE27A}\n"+
   "@media (max-width:620px){.scene3d.nhi{padding-top:118px}}\n</style>\n</head><body>",1);
  repN("esc(b.s.charAt(4))","esc(b.bd||b.s.charAt(4))",1);
  repN("var TOA={toan:'Tháp Số học',","var TOA={tnxh:'Vườn Khám phá',dd:'Nhà Nhân ái',cn:'Xưởng Sáng chế',ta:'Trạm Ngoại ngữ',an:'Nhà hát',mt:'Xưởng vẽ',tc:'Sân vận động',tn:'Trại Trải nghiệm',toan:'Tháp Số học',",1);
  repN("var MAU={toan:'#E0663A',","var MAU={tnxh:'#5BA63C',dd:'#E2557B',cn:'#D98A1E',ta:'#3D6FD1',an:'#B05CC7',mt:'#E0663A',tc:'#2E9E67',tn:'#0F8B8D',toan:'#E0663A',",1);
  /* dữ liệu: thêm vào từng đảo sau khi DAO đã khai báo */
  repN("    so:[],choi:['tv5','tv4','tv3','thi']}\n};","    so:[],choi:['tv5','tv4','tv3','thi']}\n};\n/* môn mới */\nvar THEM="+JSON.stringify(THEM)+";\nvar CHUNG="+JSON.stringify(chung)+";\n"+
   "(function(){var SO=['','Một','Hai','Ba','Bốn','Năm','Sáu','Bảy','Tám','Chín','Mười'];Object.keys(THEM).forEach(function(k){var d=DAO[k];if(!d||!THEM[k].length)return;THEM[k].forEach(function(b){b.moi=1;d.so.push(b)});d.d=(SO[d.so.length]||d.so.length)+' sổ tay '+d.ten.toLowerCase()+' và trò chơi Toán Vui.'})})();",1);
  /* kệ sách phụ */
  repN("  function bookHTML(b,i){","  function moiHTML(d){var m=d.so.filter(function(b){return b.moi});return m.length?'<section class=\"sec them\" id=\"mon-moi\" aria-labelledby=\"h-moi\"><h3 id=\"h-moi\">Thêm môn học <small>Bấm vào bìa để mở sổ tay</small></h3><div class=\"shelf\"><div class=\"row\">'+m.map(bookHTML).join('')+'</div><div class=\"plank\" aria-hidden=\"true\"></div></div></section>':''}\n"+
   "  function chungHTML(){return CHUNG.length?'<section class=\"sec them\" id=\"mon-chung\" aria-labelledby=\"h-chung\"><h3 id=\"h-chung\">Năng khiếu · Thể chất · Trải nghiệm <small>Dùng chung cho lớp 1 đến lớp 5</small></h3><div class=\"shelf\"><div class=\"row\">'+CHUNG.map(bookHTML).join('')+'</div><div class=\"plank\" aria-hidden=\"true\"></div></div></section>':''}\n  function bookHTML(b,i){",1);
  /* đảo có bản đồ vẽ (lớp 3 – 5): môn mới chưa có toà nhà nên xếp thành kệ ngay dưới bản đồ, kèm nút nhảy tới */
  repN("'</section><div id=\"ke\" hidden>';","'</section>'+moiHTML(d)+(k==='phong-choi'?'':chungHTML())+'<div id=\"ke\" hidden>';",2);
  repN("<div class=\"shelf\"><div class=\"row\">'+d.so.map(bookHTML).join('')+'</div><div class=\"plank\" aria-hidden=\"true\"></div></div></section>'}","<div class=\"shelf\"><div class=\"row\">'+d.so.filter(function(b){return !b.moi}).map(bookHTML).join('')+'</div><div class=\"plank\" aria-hidden=\"true\"></div></div></section>'}",2);
  repN("'<div class=\"btop\"><button class=\"kebtn\" type=\"button\" id=\"nut-ke\"","'<div class=\"btop\">'+(moiHTML(d)?'<button class=\"kebtn moi\" type=\"button\" id=\"nut-moi\">＋ Thêm môn</button>':'')+'<button class=\"kebtn\" type=\"button\" id=\"nut-ke\"",1);
  repN("var ke=$('#ke'),nk=$('#nut-ke');","var ke=$('#ke'),nk=$('#nut-ke'),nm=$('#nut-moi');if(nm)nm.onclick=function(){$('#mon-moi').scrollIntoView({behavior:'smooth',block:'start'})};",2);
  /* đảo lớp 1, lớp 2: thêm kệ dùng chung */
  repN("</section></div>'+\n      '<p class=\"note\">Sổ tay và trò chơi mở ngay trong trang này. Tiến độ học lưu riêng trên từng máy.</p></div>';","</section></div>'+chungHTML()+\n      '<p class=\"note\">Sổ tay và trò chơi mở ngay trong trang này. Tiến độ học lưu riêng trên từng máy.</p></div>';",1);
  repN("Từ đây mở sổ tay Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí, Tin học cùng trò chơi Toán Vui và Phòng thi.","Từ đây mở sổ tay Toán, Tiếng Việt, Tiếng Anh, Tự nhiên và Xã hội, Khoa học, Lịch sử và Địa lí, Đạo đức, Tin học, Công nghệ cùng trò chơi Toán Vui và Phòng thi.",1);
  /* ---- Đảo Mở rộng: các sổ tay nâng cao dùng chung cho lớp 1 – 5 (đảo nhỏ thứ ba trên bản đồ) ---- */
  const MR=[['tdt','toan-tu-duy','tdt','Sổ tay Toán tư duy','Lớp 1 – 5 · 56 bài','t5w03'],['tdm','tu-duy-may-tinh','tdm','Sổ tay Tư duy máy tính · AI','Lớp 1 – 5 · 38 bài','t3w04'],
    ['kns','ki-nang-song','kns','Sổ tay Kĩ năng sống','Lớp 1 – 5 · 40 bài','t3w02'],['tien','tien-bac','tien','Sổ tay Tiền bạc cho trẻ','Lớp 1 – 5 · 30 bài','t3w08'],
    ['tin','doc-tin','tin','Sổ tay Đọc tin thông minh','Lớp 2 – 5 · 30 bài','t4w09','2–5'],['khoa','nha-khoa-hoc','khoa','Sổ tay Nhà khoa học nhí','Lớp 1 – 5 · 32 bài','t5w07'],
    ['noi','noi-trinh-bay','noi','Sổ tay Nói và trình bày','Lớp 1 – 5 · 33 bài','t3w11'],['phon','phonics','phon','Sổ tay Phonics','Tiếng Anh · 43 bài','t4w05'],
    ['duan','du-an','duan','Sổ tay Dự án liên môn','Lớp 1 – 5 · 24 bài','t5w08']].filter(x=>co(x[0]));
  if(MR.length){
    const mr=MR.map(x=>muc(x,{bd:x[6]||'1–5'}));
    for(const n of ['t5w11'].concat(MR.map(x=>x[5])))fs.copyFileSync(isl(n),OUT+'/dao-nho-'+n+'.webp');
    repN('<button class="hit" type="button" data-go="phong-choi"','<button class="mini" type="button" data-go="mo-rong" style="left:79.5%;top:62%;width:11.5%"><img src="dao-nho-t5w11.webp" alt="" width="480" height="376" draggable="false"><span>Đảo Mở rộng</span></button>\n      <button class="hit" type="button" data-go="phong-choi"',1);
    repN('<button type="button" data-go="phong-choi">Phòng chơi</button>','<button type="button" data-go="phong-choi">Phòng chơi</button><button type="button" data-go="mo-rong">Mở rộng</button>',1);
    repN('hai đảo nhỏ Lớp 1 và Lớp 2 nổi trên biển,','ba đảo nhỏ Lớp 1, Lớp 2 và Mở rộng nổi trên biển,',1);
    repN("/* môn mới */\nvar THEM=","/* đảo mở rộng */\nDAO['mo-rong']={nhi:1,ten:'Mở rộng',h:'Học thêm cho vui, nghĩ sâu hơn',d:'"+['','Một','Hai','Ba','Bốn','Năm','Sáu','Bảy','Tám','Chín','Mười'][mr.length]+" sổ tay nâng cao dùng chung cho lớp 1 đến lớp 5.',so:"+JSON.stringify(mr)+",choi:[]};\n/* môn mới */\nvar THEM=",1);
    /* màn hình đảo nhỏ: không có trò chơi thì ẩn mục trò chơi; đảo mở rộng không lặp lại kệ năng khiếu */
    repN("'<section class=\"sec\" aria-labelledby=\"h-choi\" style=\"margin-top:18px\"><h3 id=\"h-choi\">Trò chơi '+esc(d.ten.toLowerCase())+'</h3><div class=\"games\">'+d.choi.map(function(x,i){return gameHTML(GAMES[x],i+n)}).join('')+'</div></section></div>'+chungHTML()+",
         "(d.choi.length?'<section class=\"sec\" aria-labelledby=\"h-choi\" style=\"margin-top:18px\"><h3 id=\"h-choi\">Trò chơi '+esc(d.ten.toLowerCase())+'</h3><div class=\"games\">'+d.choi.map(function(x,i){return gameHTML(GAMES[x],i+n)}).join('')+'</div></section>':'')+'</div>'+(k==='mo-rong'?'':chungHTML())+",1);
    repN("var ART={","var ART={\n"+
     "  kns:'<svg viewBox=\"0 0 100 100\"><path d=\"M50 13L11 46h11v39h56V46h11z\" fill=\"#fff\" opacity=\".95\"/><path d=\"M50 75C36 65 32 57 35 50c3-7 11-7 15 0 4-7 12-7 15 0 3 7-1 15-15 25z\" fill=\"#1B5E20\"/></svg>',\n"+
     "  tien:'<svg viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"35\" fill=\"#fff\" opacity=\".95\"/><circle cx=\"50\" cy=\"50\" r=\"27\" fill=\"none\" stroke=\"#8A5A12\" stroke-width=\"4\"/><text x=\"50\" y=\"63\" text-anchor=\"middle\" font-family=\"Baloo 2, sans-serif\" font-weight=\"800\" font-size=\"38\" fill=\"#8A5A12\">đ</text></svg>',\n"+
     "  tin:'<svg viewBox=\"0 0 100 100\"><rect x=\"15\" y=\"16\" width=\"52\" height=\"66\" rx=\"8\" fill=\"#fff\" opacity=\".95\"/><path d=\"M25 32h32M25 44h20M25 56h14\" stroke=\"#353A94\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M72 72l14 14\" stroke=\"#fff\" stroke-width=\"10\" stroke-linecap=\"round\"/><circle cx=\"61\" cy=\"61\" r=\"15\" fill=\"#fff\" stroke=\"#353A94\" stroke-width=\"6\"/></svg>',\n"+
     "  khoa:'<svg viewBox=\"0 0 100 100\"><path d=\"M39 13h22v7h-4v21l22 37a6 6 0 0 1-5 9H26a6 6 0 0 1-5-9l22-37V20h-4z\" fill=\"#fff\" opacity=\".95\"/><path d=\"M33 67h34l9 15H24z\" fill=\"#0A5568\"/><circle cx=\"46\" cy=\"58\" r=\"4\" fill=\"#0A5568\"/><circle cx=\"56\" cy=\"49\" r=\"3\" fill=\"#0A5568\"/></svg>',\n"+
     "  noi:'<svg viewBox=\"0 0 100 100\"><rect x=\"36\" y=\"11\" width=\"28\" height=\"47\" rx=\"14\" fill=\"#fff\" opacity=\".95\"/><path d=\"M25 43c0 16 11 26 25 26s25-10 25-26\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M50 69v15M35 87h30\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M44 27h12M44 37h12M44 47h12\" stroke=\"#931247\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>',\n"+
     "  phon:'<svg viewBox=\"0 0 100 100\"><path d=\"M13 21h58a8 8 0 0 1 8 8v33a8 8 0 0 1-8 8H43L27 86V70H13a8 8 0 0 1-8-8V29a8 8 0 0 1 8-8z\" fill=\"#fff\" opacity=\".95\"/><text x=\"42\" y=\"57\" text-anchor=\"middle\" font-family=\"Baloo 2, sans-serif\" font-weight=\"800\" font-size=\"31\" fill=\"#9A3412\">sh</text><path d=\"M87 31c6 9 6 21 0 30\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>',\n"+
     "  duan:'<svg viewBox=\"0 0 100 100\"><rect x=\"19\" y=\"19\" width=\"62\" height=\"70\" rx=\"9\" fill=\"#fff\" opacity=\".95\"/><rect x=\"36\" y=\"10\" width=\"28\" height=\"17\" rx=\"6\" fill=\"#fff\" stroke=\"#5F17A0\" stroke-width=\"3\"/><path d=\"M30 46l6 6 10-11M30 68l6 6 10-11\" stroke=\"#5F17A0\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><path d=\"M54 48h16M54 70h16\" stroke=\"#5F17A0\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>',\n"+
     "  tdt:'<svg viewBox=\"0 0 100 100\"><path d=\"M50 13c-17 0-29 12-29 28 0 10 5 17 11 23 3 3 4 6 4 10h28c0-4 1-7 4-10 6-6 11-13 11-23 0-16-12-28-29-28z\" fill=\"#fff\" opacity=\".95\"/><rect x=\"37\" y=\"78\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#fff\"/><rect x=\"41\" y=\"87\" width=\"18\" height=\"5\" rx=\"2.5\" fill=\"#fff\"/><path d=\"M39 43h22M50 32v22\" stroke=\"#1E3A8A\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>',\n"+
     "  tdm:'<svg viewBox=\"0 0 100 100\"><path d=\"M50 13v12\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"12\" r=\"6\" fill=\"#fff\"/><rect x=\"18\" y=\"27\" width=\"64\" height=\"52\" rx=\"14\" fill=\"#fff\" opacity=\".95\"/><circle cx=\"37\" cy=\"49\" r=\"8\" fill=\"#115E59\"/><circle cx=\"63\" cy=\"49\" r=\"8\" fill=\"#115E59\"/><rect x=\"36\" y=\"64\" width=\"28\" height=\"6\" rx=\"3\" fill=\"#115E59\"/><rect x=\"7\" y=\"43\" width=\"8\" height=\"20\" rx=\"4\" fill=\"#fff\"/><rect x=\"85\" y=\"43\" width=\"8\" height=\"20\" rx=\"4\" fill=\"#fff\"/></svg>',",1);
    repN("@media (max-width:620px){.scene3d.nhi{padding-top:118px}}\n</style>\n</head><body>","@media (max-width:620px){.scene3d.nhi{padding-top:118px}}\n/* ---- Đảo Mở rộng ---- */\n.book.tdt{--c:#3B6FE0;--cd:#1E3A8A}.book.tdm{--c:#14958A;--cd:#115E59}\n.book.kns{--c:#43A047;--cd:#1B5E20}.book.tien{--c:#D69E2E;--cd:#8A5A12}.book.tin{--c:#5A67D8;--cd:#353A94}.book.khoa{--c:#0891B2;--cd:#0A5568}.book.noi{--c:#DB2777;--cd:#931247}.book.phon{--c:#EA580C;--cd:#9A3412}.book.duan{--c:#9333EA;--cd:#5F17A0}\n.quick button[data-go=\"mo-rong\"]{grid-column:1/-1;background:#FFE27A}\n</style>\n</head><body>",1);
    repN("var TOA={","var TOA={tdt:'Tháp Tư duy',tdm:'Xưởng Robot',kns:'Nhà Tự lập',tien:'Ngân hàng Tí hon',tin:'Trạm Tin tức',khoa:'Phòng Thí nghiệm nhí',noi:'Sân khấu',phon:'Tháp Âm thanh',duan:'Xưởng Dự án',",1);
    repN("var MAU={","var MAU={tdt:'#3B6FE0',tdm:'#14958A',kns:'#43A047',tien:'#D69E2E',tin:'#5A67D8',khoa:'#0891B2',noi:'#DB2777',phon:'#EA580C',duan:'#9333EA',",1);
    repN("cùng trò chơi Toán Vui và Phòng thi.","cùng trò chơi Toán Vui và Phòng thi. Đảo Mở rộng có "+(mr.length>2?'chín sổ tay nâng cao: Toán tư duy, Tư duy máy tính và AI, Kĩ năng sống, Tiền bạc, Đọc tin thông minh, Nhà khoa học nhí, Nói và trình bày, Phonics, Dự án liên môn.':'Toán tư duy, Tư duy máy tính và AI.'),1);
    console.log('   đảo mở rộng: '+mr.length+' sổ tay');
  }
  console.log('   môn mới đã nối: '+soMoi+' theo lớp + '+chung.length+' dùng chung');
  return s;
};
