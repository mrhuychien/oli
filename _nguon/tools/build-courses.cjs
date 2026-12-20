// node _nguon/tools/build-courses.cjs [thư-mục-bản-gộp]
// Các sổ tay thêm sau đợt dựng gốc: «Sẵn sàng vào lớp 1» và «Sổ tay Chính tả».
// Chép nguồn sang bản gộp, dựng trang của từng sổ, đọc danh mục bài từ chính dữ liệu rồi ghi vào hs-data.js.
// Chạy lại bao nhiêu lần cũng cho cùng kết quả. Sau đó build-garden.cjs đồng bộ trang học, hồ sơ và Vườn trí nhớ.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const src=path.resolve(__dirname,'..');
const out=path.resolve(process.argv[2]||path.join(__dirname,'../../Ban-gop'));
const st=path.join(out,'st');
const VL1='.vl-nut{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:12px 0}'+
  '.vl-nut button{min-width:64px;min-height:64px;padding:8px 14px;border:0;border-radius:18px;background:#fff;box-shadow:0 4px 0 var(--acc-l),inset 0 0 0 2px var(--acc);font:700 clamp(24px,6vw,31px)/1.15 var(--display);color:var(--acc-d);cursor:pointer}'+
  '.vl-nut button:active{transform:translateY(3px);box-shadow:inset 0 0 0 2px var(--acc)}.vl-nut b{font-weight:800;color:inherit!important}'+
  '.st-trace .g{font-family:"Playwrite VN","Baloo 2",cursive}';
const MR='.st-chip{font-size:clamp(17px,4.4vw,21px);line-height:1.2;text-align:left}.st-vis svg text{font-family:inherit}';
const BOOKS=[
  {file:'vl1',key:'sotay-vl1',title:'Sẵn sàng vào lớp 1',n:'lop-1',mau:['#0E9F6E','#057A55','#DEF7EC'],gen:'gen-mr-vl1',viet:true,css:MR+VL1,
   back:['../index.html#lop-1','Về lớp 1'],
   desc:'Sẵn sàng vào lớp 1 dành cho bé 5 – 6 tuổi chuẩn bị vào tiểu học: đếm đến 10, nhiều hơn – ít hơn, thêm – bớt, màu sắc, bốn hình cơ bản, to – nhỏ, dài – ngắn, khác loại, quy luật, vị trí, thời gian, làm quen 29 chữ cái, tô nét, nề nếp và tự lập. Câu hỏi có lời đọc, bé chọn bằng hình, số hoặc chữ. 40 bài.'},
  {file:'ct',key:'sotay-ct',title:'Sổ tay Chính tả',n:'mo-rong',mau:['#D6336C','#A61E4D','#FFE3EC'],gen:'gen-mr-ct',css:MR,
   back:['../index.html#mo-rong','Về Khám phá'],
   desc:'Sổ tay Chính tả cho học sinh tiểu học từ lớp 2 đến lớp 5, phần mở rộng: quy tắc c – k, g – gh, ng – ngh; phân biệt l – n, ch – tr, s – x, r – d – gi; dấu hỏi – dấu ngã; vần iu – iêu, ưu – ươu; vị trí dấu thanh; cặp từ dễ lẫn; từ hay viết sai; viết hoa tên riêng. Mỗi bài có mẹo nhớ, đề sinh mới từ kho hơn 500 từ và câu. 27 bài.'}
];
const BASE='<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style>';
const read=file=>fs.readFileSync(file,'utf8');
const scripts=b=>['gen-mr.js',b.gen+'.js','sotay-mr.js','d-'+b.file+'.js'];
function page(b){
  return '<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+
    '<title>'+b.title+' · Oli</title>\n<meta name="description" content="'+b.desc+'">\n'+BASE+'\n<link rel="icon" href="../oli-sprout.svg">\n<link rel="stylesheet" href="fonts.css">\n'+
    (b.viet?'<link rel="stylesheet" href="fonts-viet.css">\n':'')+'<link rel="stylesheet" href="sotay.css">\n'+
    '<style>:root{--acc:'+b.mau[0]+';--acc-d:'+b.mau[1]+';--acc-l:'+b.mau[2]+'}'+b.css+'</style>\n<link rel="stylesheet" href="../oli.css">\n</head><body>\n'+
    '<div class="st" id="app">\n <header class="st-top">\n  <button class="st-ic" id="st-back" type="button" aria-label="Quay lại" hidden>⬅</button>\n'+
    '  <div class="st-title"><b>'+b.title+'</b><small id="st-sub"></small></div>\n  <div class="st-sao" id="st-sao" title="Tổng số sao đã đạt">⭐ 0</div>\n'+
    '  <button class="st-ic" id="st-read" type="button" aria-label="Bật hoặc tắt đọc to">🗣️</button>\n </header>\n <main id="st-main"></main>\n</div>\n'+
    '<a id="bk-hub" href="'+b.back[0]+'" title="'+b.back[1]+'">🗂️ Tủ sổ tay</a>\n'+
    '<script src="../hs.js"></script>\n<script>window.OLI_TRANG={st:1,n:"'+b.n+'"}</script>\n<script src="../oli.js"></script>\n<script src="../oli-ui.js"></script>\n<script src="tts.js"></script>\n'+
    scripts(b).map(f=>'<script src="'+f+'"></script>').join('\n')+'\n<script src="sotay.js"></script>\n</body></html>\n';
}
// Đọc danh mục bài bằng chính các tệp sẽ chạy trên trang.
function load(b){
  const env={};env.window=env;vm.createContext(env);
  for(const f of ['gen-mr.js',b.gen+'.js','sotay-mr.js'])vm.runInContext(read(path.join(src,'shared',f)),env,{filename:f});
  vm.runInContext(read(path.join(src,'data',b.file+'.js')),env,{filename:b.file+'.js'});
  return env.SOTAY;
}
const catalog={};
vm.runInNewContext(read(path.join(out,'hs-data.js')),{window:catalog});
const sach=catalog.HS_SACH.filter(s=>!BOOKS.some(b=>b.key===s.k));
for(const b of BOOKS){
  const D=load(b),lessons=D.cd.flatMap(c=>c.bai);
  assert.equal(D.key,b.key);
  assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length,b.key);
  assert(b.desc.includes(lessons.length+' bài'),b.key+': mô tả ghi sai số bài');
  for(const c of D.cd)assert(fs.existsSync(path.join(st,'img/isl',c.isl+'.webp')),b.key+': thiếu ảnh đảo '+c.isl);
  for(const l of lessons){
    assert(Number.isInteger(l.id)&&l.ten,b.key);
    assert(D.cards(l).length,b.key+' bài '+l.id+': chưa có thẻ');
    for(let i=0;i<20;i++){
      const qs=D.luyen(l,D.nq).filter(q=>q.type!=='trace');
      assert(qs.length>=4,b.key+' bài '+l.id+': chỉ có '+qs.length+' câu');
    }
  }
  for(const f of [b.gen+'.js']){
    const data=read(path.join(src,'shared',f));
    assert(!/https?:\/\//.test(data),f);
    fs.writeFileSync(path.join(st,f),data);
  }
  const data=read(path.join(src,'data',b.file+'.js'));
  assert(!/https?:\/\//.test(data),b.file);
  fs.writeFileSync(path.join(st,'d-'+b.file+'.js'),data);
  fs.writeFileSync(path.join(st,b.file+'.html'),page(b));
  sach.push({t:b.title,n:b.n,u:'st/'+b.file+'.html',m:b.mau[0],k:b.key,b:lessons.map(l=>[l.id,l.ten,l.on?1:0])});
  console.log('→ '+b.title+': '+lessons.length+' bài · '+D.cd.length+' chủ đề');
}
assert.equal(new Set(sach.map(s=>s.k)).size,sach.length);
fs.writeFileSync(path.join(out,'hs-data.js'),'/* Danh mục sổ tay của bản gộp – tools/build-gop.js sinh ra phần gốc, tools/build-courses.cjs ghi thêm các sổ mới. Đừng sửa tay */\n'+
  'window.HS_NHOM='+JSON.stringify(catalog.HS_NHOM)+';\nwindow.HS_TRO='+JSON.stringify(catalog.HS_TRO)+';\nwindow.HS_SACH='+JSON.stringify(sach)+';\n');
for(const f of ['catalog.js','art.js'])fs.copyFileSync(path.join(src,'gop',f),path.join(out,f));
execFileSync(process.execPath,[path.join(__dirname,'build-garden.cjs'),out],{stdio:'inherit'});
console.log('Danh mục: '+sach.length+' sổ tay · '+sach.reduce((a,s)=>a+s.b.length,0)+' bài');
