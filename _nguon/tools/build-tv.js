// Đóng gói Toán Vui lớp 1 – 2: dùng lại khung Toán Vui lớp 3 (giao diện, luật chơi), thay kho câu hỏi và hình vẽ
const fs=require('fs'),path=require('path');
const ROOT='/home/claude/bk',SRC=ROOT+'/src/Tu-Sach-Bo-Khoai',SH=ROOT+'/work/shared';
const G=require(SH+'/gen-toan.js'),CFG=require(ROOT+'/work/data/tv-config.js');
const LINKS=JSON.parse(fs.readFileSync(ROOT+'/work/links.json','utf8'));
const cpdir=(a,b)=>{fs.mkdirSync(b,{recursive:true});for(const f of fs.readdirSync(a)){const s=path.join(a,f),d=path.join(b,f);fs.statSync(s).isDirectory()?cpdir(s,d):fs.copyFileSync(s,d)}};

/* ---------- vis.js dùng chung: phần vẽ gốc của Toán Vui 3 + hình mới cho lớp 1 – 2 ---------- */
function buildVis(){
  const eng=fs.readFileSync(ROOT+'/tools/tv3-engine.js','utf8').split('\n');
  const a=eng.findIndex(l=>l.includes('Vẽ hình minh họa')),b=eng.findIndex(l=>l.startsWith('function drawVis'));
  const orig=eng.slice(a,b).join('\n');
  return '/* Hình minh họa cho câu hỏi Toán (Tủ sách Chip Gấu Kiến). BKVis.draw(v) trả về HTML/SVG. */\n(function(root){\n"use strict";\n'+
    'const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;"}[c]));\n'+orig+'\n'+
    fs.readFileSync(SH+'/vis-extra.js','utf8')+'\n'+
    'function draw(v){if(!v)return "";let r=renderNhi(v);if(r!=null)return r;r=renderVis3x(v);return r!=null?r:renderVis(v)}\nroot.BKVis={draw:draw};\n})(window);\n';
}
function buildBank(grade){
  const c=CFG[grade],R=G.mkR(G.RNG(c.seed)),topics=[],q=[],seen=new Set(),stat=[];
  c.cats.forEach((cat,ci)=>{let n=0;
    for(const [gen,p,want] of cat[2]){let got=0,tries=0;
      while(got<want&&tries<want*30){tries++;const x=G.make(gen,p,R),key=x.q+'|'+JSON.stringify(x.vis||0)+'|'+x.opts[0];if(seen.has(key))continue;seen.add(key);
        let ti=topics.indexOf(x.topic);if(ti<0){ti=topics.length;topics.push(x.topic)}
        const row=[ci,ti,x.q,x.opts.map(String),0,x.ex,x.lv===1?20:x.lv===2?30:40,x.lv];if(x.vis)row.push(x.vis);q.push(row);got++;n++}
      if(got<want*.5&&want>40)stat.push('  thiếu: '+gen+' '+JSON.stringify(p)+' '+got+'/'+want)}
    stat.push(cat[0]+': '+n)});
  console.log('Kho lớp '+grade+': '+q.length+' câu, '+topics.length+' dạng\n'+stat.join('\n'));
  return {cats:c.cats.map(x=>x[0]),topics:topics,q:q};
}
function buildApp(grade){
  const c=CFG[grade],out=ROOT+'/out/Lop'+grade+'/Toan-Vui-'+grade;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  const L=fs.readFileSync(SRC+'/Lop3/Toan-Vui-3/index.html','utf8').split('\n');
  const css=L.slice(4,310).join('\n'),html=L.slice(310,422).join('\n'),tail=L.slice(977).join('\n');
  let eng=L.slice(424,976).join('\n');
  const a=eng.indexOf('/* ---------- Vẽ hình minh họa ---------- */'),b=eng.indexOf('function drawVis(v)'),b2=eng.indexOf('\n',b);
  eng=eng.slice(0,a)+'function drawVis(v){return BKVis.draw(v)}'+eng.slice(b2);
  const must=(s,from,to)=>{if(!s.includes(from))throw new Error('Không thấy đoạn cần thay: '+from.slice(0,60));return s.split(from).join(to)};
  const bank=buildBank(grade);
  fs.writeFileSync(out+'/bank.js','/* Kho câu hỏi Toán Vui lớp '+grade+' – sinh tự động từ bộ sinh câu hỏi, bám mạch kiến thức Toán '+grade+' (Kết nối tri thức với cuộc sống). */\nconst BANK='+JSON.stringify(bank)+';\n');
  const icons={};c.cats.forEach(x=>icons[x[0]]=x[1]);
  eng=must(eng,eng.slice(eng.indexOf('const CAT_ICON='),eng.indexOf('\n',eng.indexOf('const CAT_ICON='))),'const CAT_ICON='+JSON.stringify(icons)+';');
  eng=must(eng,"'toan3Best'","'"+c.key+"Best'");eng=must(eng,"'toan3UsedV2'","'"+c.key+"Used'");
  eng=must(eng,"$('face').textContent='🐼'","$('face').textContent='"+c.mascot+"'");
  eng=must(eng,"let answerMode=2,typed='',level=0,speed=30,questionLimit=20,","let answerMode="+c.defaults.mode+",typed='',level=0,speed="+c.defaults.speed+",questionLimit="+c.defaults.count+",");
  // sai thì nhẹ nhàng: không rung thẻ
  eng=must(eng,"wrongSound();shakeCard();mascot('😅','bad',true);","wrongSound();mascot('🤗','bad',true);");
  eng=must(eng,"bad:['Không sao, đọc giải thích nhé!','Suýt nữa thì đúng!','Sai để nhớ lâu hơn! 📝'],","bad:['Không sao, mình cùng xem lại nhé!','Suýt nữa thì đúng rồi!','Sai một lần để nhớ thật lâu! 📝'],");
  // đọc to câu hỏi
  eng=must(eng,"  updateStats();startTimer();\n}","  updateStats();startTimer();\n  if(readOn)sayQ();\n}");
  eng=must(eng,"/* ---------- Sự kiện ---------- */","/* ---------- Đọc to câu hỏi ---------- */\nlet readOn=store.get('"+c.key+"Read',"+c.defaults.read+");\nfunction sayQ(){if(!cur)return;let t=cur.q;if(cur.mode==='mc'&&cur.view.length<=4&&cur.view.every(o=>o.t.length<26&&!/^[<>=]$/.test(o.t)&&/[a-zà-ỹ0-9]/i.test(o.t)))t+='. '+cur.view.map((o,i)=>'ABCD'[i]+': '+o.t).join('. ');BKTTS.speak(t)}\nfunction paintRead(){const b=$('readBtn');b.textContent=readOn?'🗣️':'🤐';b.title=readOn?'Đang tự đọc to câu hỏi – bấm để tắt':'Bấm để máy đọc to câu hỏi';b.setAttribute('aria-pressed',String(readOn))}\n$('readBtn').onclick=()=>{readOn=!readOn;store.set('"+c.key+"Read',readOn);paintRead();if(readOn){if(!BKTTS.hasVi())$('say').textContent='Máy này chưa có giọng đọc tiếng Việt 😢';else if(started)sayQ()}else BKTTS.stop()};\n$('qread').onclick=()=>{if(!BKTTS.hasVi())$('say').textContent='Máy này chưa có giọng đọc tiếng Việt 😢';else sayQ()};\npaintRead();\n$('subline').textContent=QS.length.toLocaleString('vi-VN')+' câu • có hình vẽ • đọc to câu hỏi';\n/* ---------- Sự kiện ---------- */");
  eng=must(eng,"function home(){\n  started=false;","function home(){\n  BKTTS.stop();started=false;");
  let h=html;
  h=must(h,'<h2>Toán Vui Lớp <b>3</b></h2>','<h2>Toán Vui Lớp <b>'+grade+'</b></h2>');
  h=must(h,'Sai cũng không sao – Gấu Trúc sẽ giải thích cho bạn 💡','Sai cũng không sao – '+c.mname+' sẽ giải thích cho bạn 💡');
  h=must(h,'<div class="ts-board"><b>3</b><span>1+2=?</span></div>','<div class="ts-board"><b>'+grade+'</b><span>'+(grade===1?'1+2=?':'2×5=?')+'</span></div>');
  h=must(h,'<div class="ts-medal" aria-hidden="true"><i>🐼</i><small>Gấu Trúc</small></div>','<div class="ts-medal" aria-hidden="true"><i>'+c.mascot+'</i><small>'+c.mname+'</small></div>');
  h=must(h,'style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Toán Vui Lớp 3</h1>','style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Toán Vui Lớp '+grade+'</h1>');
  h=must(h,'<a class="ts-back" href="https://claude.ai/artifact/H4Zd69aRxXh5m9wVNQuKPu#lop-3" target="_top" title="Về Đảo Lớp 3 trong Tủ sổ tay"><i>⬅</i>Về đảo lớp 3</a>','<a class="ts-back" href="'+LINKS.hub+'#lop-'+grade+'" target="_top" title="Về Đảo Lớp '+grade+' trong Tủ sổ tay"><i>⬅</i>Về đảo lớp '+grade+'</a>');
  h=must(h,'<div><h1>🐼 Toán Vui Lớp 3</h1><div class="sub" id="subline">15 500 câu • có hình vẽ & tự nhập đáp án</div></div>','<div><h1><span class="h1e">'+c.mascot+'</span> Toán Vui Lớp '+grade+'</h1><div class="sub" id="subline"></div></div>');
  h=must(h,'<button class="iconbtn" id="soundBtn" title="Âm thanh">🔊</button>','<button class="iconbtn" id="readBtn" type="button" title="Đọc to câu hỏi">🗣️</button>\n      <button class="iconbtn" id="soundBtn" title="Âm thanh">🔊</button>');
  h=must(h,'<div class="face" id="face">🐼</div>\n    <div class="say" id="say">Chào bạn! Mình là Gấu Trúc đây!</div>','<div class="face" id="face">'+c.mascot+'</div>\n    <div class="say" id="say">Chào bạn! Mình là '+c.mname+' đây!</div>');
  h=must(h,'<div class="tag" id="tag">TOÁN LỚP 4</div>\n    <div class="qtext" id="qtext">Sẵn sàng chưa nào?</div>','<div class="tag" id="tag">TOÁN LỚP '+grade+'</div>\n    <button class="qread" id="qread" type="button" aria-label="Đọc to câu hỏi" title="Đọc to câu hỏi">🔈</button>\n    <div class="qtext" id="qtext">Sẵn sàng chưa nào?</div>');
  // nút đang chọn mặc định
  const act=(s,group,v)=>{const re=new RegExp('(<div class="chips" id="'+group+'">[\\s\\S]*?</div>)');const m=re.exec(s);if(!m)throw new Error('nhóm '+group);
    let blk=m[1].replace(/class="chip active"/g,'class="chip"').replace('class="chip" data-v="'+v+'"','class="chip active" data-v="'+v+'"');if(!blk.includes('chip active'))throw new Error('mặc định '+group+' '+v);return s.replace(m[1],blk)};
  h=act(h,'modeChips',c.defaults.mode);h=act(h,'countChips',c.defaults.count);h=act(h,'speedChips',c.defaults.speed);
  let t=must(tail,'https://claude.ai/artifact/H4Zd69aRxXh5m9wVNQuKPu',LINKS.hub);t=must(t,'a[href^="https://claude.ai/artifact/"]','a[href^="https://claude.ai/"]');
  /* chữ dễ đọc (rà 15/12): nhãn trên thẻ câu hỏi có nền sẫm; ô chữ cái A–D và năm màu thẻ nhạt (xanh ngọc, hổ phách, lá, da trời, chanh) sẫm hơn một nấc
     để chữ trắng đạt từ 3,4:1 (chữ lớn) / 4,5:1 (chữ nhỏ) trở lên */
  const DOC_CSS='\n.qcard .tag{background:rgba(0,0,0,.3)}\n.opt:nth-child(1) .L{background:#7c3aed}.opt:nth-child(2) .L{background:#2563eb}.opt:nth-child(3) .L{background:#15803d}.opt:nth-child(4) .L{background:#c2410c}.opt.right .L{background:#15803d!important}'+
    '\n.c2{background:linear-gradient(135deg,#119B8B,#0f766e)}.c4{background:linear-gradient(135deg,#BF7B09,#c2410c)}.c5{background:linear-gradient(135deg,#1CA04C,#15803d)}.c7{background:linear-gradient(135deg,#0C93CF,#0369a1)}.c9{background:linear-gradient(135deg,#639910,#4d7c0f)}'+
    '\n.ts-sec h3 small{color:#6b6485}.stat span{opacity:1}.chips .chip.active{background:linear-gradient(180deg,#8b5cf6,#6d28d9)}.chips .chip.active small{opacity:1}\n';
  const extraCss='\n.qread{position:absolute;right:10px;top:8px;z-index:3;border:0;background:rgba(255,255,255,.92);border-radius:12px;width:40px;height:36px;font-size:19px;cursor:pointer;box-shadow:0 3px 0 rgba(30,27,75,.18)}\n.qread:active{transform:translateY(2px);box-shadow:0 1px 0 rgba(30,27,75,.18)}\n.qcard .tag{margin-right:46px}\nh1 .h1e{-webkit-text-fill-color:initial;color:#1e1b4b;background:none;-webkit-background-clip:border-box}\n';
  const desc=grade===1?'Trò chơi luyện Toán lớp 1 cho bé: chọn chủ đề rồi trả lời từng câu hỏi có hình vẽ, có giọng đọc to câu hỏi. Các chủ đề gồm số đến 10 và đến 100, cộng trừ, hình và khối, đo độ dài, xem giờ, toán có lời văn. Có điểm, sao thưởng và phần xem lại câu sai.'
    :'Trò chơi luyện Toán lớp 2: chọn chủ đề rồi trả lời từng câu hỏi có hình vẽ, tự nhập đáp án hoặc trắc nghiệm. Các chủ đề gồm cộng trừ có nhớ, bảng nhân chia 2 và 5, số đến 1000, đo lường, hình học, toán có lời văn, thống kê. Có điểm, sao thưởng và phần xem lại câu sai.';
  const doc='<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>Toán Vui Lớp '+grade+'</title>\n<meta name="claude:search" content="'+desc+'">\n'+
    '<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style>\n'+
    '<link rel="icon" href="data:,">\n<link rel="stylesheet" href="fonts.css">\n'+css.replace('</style>',extraCss+DOC_CSS+'</style>')+'\n</head><body>\n'+h+'\n<script src="bank.js"></script>\n<script src="vis.js"></script>\n<script src="tts.js"></script>\n<script>\n'+eng+'\n</script>\n'+t;
  fs.writeFileSync(out+'/index.html',doc);
  fs.writeFileSync(out+'/vis.js',buildVis());
  for(const f of ['tts.js','fonts.css'])fs.copyFileSync(SH+'/'+f,out+'/'+f);
  fs.mkdirSync(out+'/fonts',{recursive:true});for(const f of fs.readdirSync(SH+'/fonts'))if(!/playwrite/.test(f))fs.copyFileSync(SH+'/fonts/'+f,out+'/fonts/'+f);
  for(const f of ['toanvui-scene.webp','toanvui-scene-sm.webp'])fs.copyFileSync(SRC+'/Lop3/Toan-Vui-3/'+f,out+'/'+f);
  const sz=f=>(fs.statSync(out+'/'+f).size/1024).toFixed(0)+' KB';
  console.log('→ '+out+': index.html '+sz('index.html')+', bank.js '+sz('bank.js')+', vis.js '+sz('vis.js'));
}
const which=process.argv.slice(2).map(Number);(which.length?which:[1,2]).forEach(buildApp);
