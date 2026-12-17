// Đóng gói các sổ tay dựng bằng khung "Sổ tay nhí" (danh mục ở work/data/apps.js)
const fs=require('fs'),path=require('path');
const ROOT='/home/claude/bk',SRC=ROOT+'/src/Tu-Sach-Bo-Khoai',SH=ROOT+'/work/shared',DATA=ROOT+'/work/data';
const LINKS=JSON.parse(fs.readFileSync(ROOT+'/work/links.json','utf8'));
const APPS=require(DATA+'/apps.js');
const MAU={toan:['#E0663A','#b9471f','#fff1e8'],tv:['#8A5CC7','#6537a6','#f3ebff'],tnxh:['#2F9A5E','#1d6f41','#e6f6ec'],dd:['#E0567A','#b3385b','#ffeaf0'],ta:['#2F7FD0','#1d5a9a','#e6f1fc'],
  cn:['#0F8B8D','#0a6567','#e0f5f5'],th:['#5B5BD6','#3d3daa','#ececff'],an:['#C2569B','#963a75','#fbeaf5'],mt:['#C77B26','#a05a12','#fff2e0'],tc:['#3A9E3A','#277427','#e7f6e7'],tn:['#D9772B','#a95514','#fff0e2'],tdt:['#1D4ED8','#1e3a8a','#e0eaff'],tdm:['#0F766E','#115e59','#dcf5f2'],
  kns:['#2E7D32','#1b5e20','#e3f5e4'],tien:['#B7791F','#8a5a12','#fdf3dc'],tin:['#4C51BF','#353a94','#e9eafc'],khoa:['#0E7490','#0a5568','#def4f9'],noi:['#BE185D','#931247','#fde7f1'],phon:['#C2410C','#9a3412','#ffedd5'],duan:['#7E22CE','#5f17a0','#f3e8ff']};
const JS={toan:['tts.js','vis.js','gen-toan.js','sotay-toan.js','data.js','sotay.js'],tv:['tts.js','tv.js','data.js','sotay.js'],kt:['tts.js','sotay-kt.js','data.js','sotay.js'],en:['tts.js','sotay-en.js','data.js','sotay.js'],ph:['tts.js','sotay-ph.js','data.js','sotay.js'],
  mrt:['tts.js','gen-mr.js','gen-mr-toan.js','sotay-mr.js','data.js','sotay.js'],mrm:['tts.js','gen-mr.js','gen-mr-may.js','sotay-mr.js','data.js','sotay.js'],
  mr0:['tts.js','gen-mr.js','sotay-mr.js','data.js','sotay.js'],mrtien:['tts.js','gen-mr.js','gen-mr-tien.js','sotay-mr.js','data.js','sotay.js'],mrkhoa:['tts.js','gen-mr.js','gen-mr-khoa.js','sotay-mr.js','data.js','sotay.js']};
const CSS_MR='.st-chip{font-size:clamp(17px,4.4vw,21px);line-height:1.2;text-align:left}.st-vis svg text{font-family:inherit}';
const ISL=n=>{const m=/^t(\d)w(\d\d)$/.exec(n);if(!m)throw new Error('đảo lạ: '+n);return SRC+'/Lop'+m[1]+'/So-Tay-Toan-'+m[1]+'/img/isl/w'+m[2]+'.webp'};
const BASE='<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style>';
const tv3=fs.readFileSync(SRC+'/Lop3/Toan-Vui-3/index.html','utf8');
const SAMETAB=/<script id="bk-sametab">[\s\S]*?<\/script>/.exec(tv3)[0].split('a[href^="https://claude.ai/artifact/"]').join('a[href^="https://claude.ai/"]');if(!SAMETAB.includes('a[href^="https://claude.ai/"]'))throw new Error('sametab');
function build(k){
  const a=APPS[k],out=ROOT+'/out/'+a.dir;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out+'/img/isl',{recursive:true});fs.mkdirSync(out+'/fonts',{recursive:true});
  const data=fs.readFileSync(DATA+'/'+a.data,'utf8');
  const isl=[...new Set([...data.matchAll(/'(t\dw\d\d)'/g)].map(m=>m[1]))];
  isl.forEach(n=>fs.copyFileSync(ISL(n),out+'/img/isl/'+n+'.webp'));
  const img3=SRC+'/Lop3/So-Tay-Toan-3/img/';
  fs.copyFileSync(img3+'k2/sea.webp',out+'/img/sea.webp');
  for(const n of ['wave','trophy','cheer','idea'])fs.copyFileSync(img3+n+'.webp',out+'/img/bk-'+n+'.webp');
  const tv=a.mon==='tv',js=JS[a.mon];
  for(const f of fs.readdirSync(SH+'/fonts'))if(tv||!/playwrite/.test(f))fs.copyFileSync(SH+'/fonts/'+f,out+'/fonts/'+f);
  for(const f of ['sotay.css','mini.js','mini.css','fonts.css'].concat(tv?['fonts-viet.css']:[],js.filter(f=>f!=='data.js'&&f!=='vis.js')))fs.copyFileSync(SH+'/'+f,out+'/'+f);
  if(a.mon==='toan')fs.copyFileSync(ROOT+'/out/Lop1/Toan-Vui-1/vis.js',out+'/vis.js');
  fs.writeFileSync(out+'/data.js',data);
  const m=MAU[a.mau],ve=a.dao?LINKS.hub+'#'+a.dao:(a.grade?LINKS.hub+'#lop-'+a.grade:LINKS.hub),mr=/^mr/.test(a.mon);
  const html='<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>'+a.title+'</title>\n<meta name="claude:search" content="'+a.desc+'">\n'+BASE+'\n<link rel="icon" href="data:,">\n<link rel="stylesheet" href="fonts.css">\n'+(tv?'<link rel="stylesheet" href="fonts-viet.css">\n':'')+'<link rel="stylesheet" href="sotay.css">\n<style>:root{--acc:'+m[0]+';--acc-d:'+m[1]+';--acc-l:'+m[2]+'}'+(mr?CSS_MR:'')+'</style>\n</head><body>\n'+
   '<div class="st" id="app">\n <header class="st-top">\n  <button class="st-ic" id="st-back" type="button" aria-label="Quay lại" hidden>⬅</button>\n  <div class="st-title"><b>'+(a.ngan||a.title)+'</b><small id="st-sub"></small></div>\n  <div class="st-sao" id="st-sao" title="Tổng số sao đã đạt">⭐ 0</div>\n  <button class="st-ic" id="st-read" type="button" aria-label="Bật hoặc tắt đọc to">🗣️</button>\n </header>\n <main id="st-main"></main>\n</div>\n'+
   '<a id="bk-hub" href="'+ve+'" target="_top" title="Về '+(a.dao?'Đảo Mở rộng trong ':(a.grade?'Đảo Lớp '+a.grade+' trong ':''))+'Tủ sổ tay">🗂️ Tủ sổ tay</a>\n'+
   js.map(f=>'<script src="'+f+'"></script>').join('\n')+'\n'+SAMETAB+'\n</body></html>\n';
  if(a.desc.length>590)throw new Error('mô tả quá dài: '+k+' '+a.desc.length);
  fs.writeFileSync(out+'/index.html',html);
  let total=0,n=0;(function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f),s=fs.statSync(p);if(s.isDirectory())walk(p);else{total+=s.size;n++}}})(out);
  console.log('→ '+a.dir+': '+n+' tệp, '+(total/1024).toFixed(0)+' KB, '+isl.length+' đảo');
}
const which=process.argv.slice(2);(which.length?which:Object.keys(APPS)).forEach(k=>{if(!APPS[k])throw new Error('không có app '+k);if(fs.existsSync(DATA+'/'+APPS[k].data))build(k);else if(which.length)console.log('(chưa có dữ liệu '+k+')')});
