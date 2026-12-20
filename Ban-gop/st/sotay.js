/* Sổ tay nhí – khung chạy sổ tay lớp 1, lớp 2 (Oli).
   Dữ liệu nằm ở window.SOTAY = {key,title,loi,read,nq,cd:[{ten,isl,tap,mo,bai:[{id,no,so,ten,sgk}]}],cards(bai),luyen(bai,n)} */
(function(){
"use strict";
const D=window.SOTAY;if(!D)return;
const $=s=>document.querySelector(s),main=$('#st-main');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=h=>String(h).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// Nút về lớp nằm trong thanh đầu để không che đáp án ở cuối trang.
const hub=$('#bk-hub');
if(hub){
  hub.setAttribute('aria-label','Về tủ sổ tay');
  hub.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M2 10L12 2L22 10V21H15V14H9V21H2Z"/></svg><span>Tủ sổ tay</span>';
  $('.st-top').prepend(hub);
}
const KEY='bk.'+D.key;
let P=store.get(KEY,null);if(!P||typeof P!=='object'||!P.s)P={s:{},read:D.read!==false,last:0};
const save=()=>store.set(KEY,P);
const ALL=[],BAI={};
D.cd.forEach((c,i)=>{c.i=i+1;c.bai.forEach(b=>{b.cd=c;b.ix=ALL.length;ALL.push(b);BAI[b.id]=b})});
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const saoHTML=n=>'★'.repeat(n)+'<em>'+'★'.repeat(3-n)+'</em>';
const tong=()=>ALL.reduce((a,b)=>a+(P.s[b.id]||0),0);
const KHEN=['Đúng rồi! 🎉','Giỏi quá! 🌟','Chính xác! 👏','Tuyệt vời! 💯','Hay lắm! 🥳'];
let S=null;

/* ---------- âm thanh & giọng đọc ---------- */
let ac=null;
function beep(fs,d){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();let t=ac.currentTime;
  fs.forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02);t+=d*.8})}catch(e){}}
const say=(t,o)=>window.BKTTS?BKTTS.speak(t,o):false;
const hush=()=>{if(window.BKTTS)BKTTS.stop()};
const LANG=D.lang==='en'?'en':'vi';
function ttsState(){document.body.classList.toggle('no-tts',!(window.BKTTS&&BKTTS.has(LANG)))}
if(window.BKTTS)BKTTS.onChange(ttsState);ttsState();
function paintRead(){const b=$('#st-read');b.textContent=P.read?'🗣️':'🤐';b.title=P.read?'Đang tự đọc to – bấm để tắt':'Bấm để máy tự đọc to';b.setAttribute('aria-pressed',String(!!P.read))}
$('#st-read').onclick=()=>{P.read=!P.read;save();paintRead();if(!P.read)hush();else if(S&&S.phase==='hoc')sayCard();else if(S&&S.phase==='luyen')sayQ()};
paintRead();

/* ---------- thanh trên ---------- */
function top(sub,back){$('#st-sub').textContent=sub||'';const b=$('#st-back');b.hidden=back==null;b.dataset.go=back||'';$('#st-sao').textContent='⭐ '+tong()}
$('#st-back').onclick=()=>{location.hash='#'+($('#st-back').dataset.go||'')};

/* ---------- trang chủ ---------- */
function viewHome(){S=null;top(D.sub||'',null);
  const last=BAI[P.last],go=(last&&!P.s[last.id])?last:(ALL.find(b=>!P.s[b.id])||null);
  let h='<section class="st-hero"><img src="'+(window.OLI_TRANG?'../oli-sprout.svg':'img/bk-wave.webp')+'" alt="" width="178" height="204"><div><h1>'+esc(D.title)+'</h1><p>'+esc(D.loi||'Chọn một hòn đảo để bắt đầu nhé!')+'</p></div></section>';
  if(go)h+='<a class="st-tiep" href="#bai-'+go.id+'"><span>'+(tong()?'Học tiếp':'Bắt đầu học')+'<small>'+esc(go.so+': '+go.ten)+'</small></span>▶</a>';
  let tap=null;
  D.cd.forEach(c=>{if(c.tap!==tap){if(tap!==null)h+='</div>';tap=c.tap;h+='<h2 class="st-tap">'+esc(c.tap)+'</h2><div class="st-map">'}
    const n=c.bai.length,done=c.bai.filter(b=>P.s[b.id]).length,st=c.bai.reduce((a,b)=>a+(P.s[b.id]||0),0);
    h+='<a class="st-isl'+(done===n?' done':'')+'" href="#cd-'+c.i+'" aria-label="'+esc((c.nhan||'Chủ đề '+c.i)+': '+c.ten)+'"><span class="st-no">'+(done===n?'✓':c.i)+'</span><img src="img/isl/'+c.isl+'.webp" alt="" width="480" height="376" loading="lazy"><span class="st-bien">'+esc(c.ten)+'<i>'+done+'/'+n+' bài · ⭐ '+st+'</i><progress max="'+n+'" value="'+done+'" aria-label="Số bài đã học"></progress></span></a>'});
  main.innerHTML=h+'</div>';scrollTo(0,0)}

/* ---------- trang chủ đề ---------- */
function viewCd(c){S=null;top(c.nhan||('Chủ đề '+c.i),'');
  let h='<section class="st-cdh"><img src="img/isl/'+c.isl+'.webp" alt="" width="480" height="376"><div><h1>'+esc(c.ten)+'</h1><p>'+esc(c.mo||(c.bai.length+' bài học'))+'</p></div></section><div class="st-list">';
  const current=c.bai.find(b=>!P.s[b.id]);
  c.bai.forEach(b=>{h+='<a class="st-bai'+(b.on?' on':'')+(P.s[b.id]?' complete':b===current?' current':'')+'" href="#bai-'+b.id+'"><span class="n">'+esc(b.no)+'</span><span class="t">'+esc(b.ten)+(b.sgk?'<small>'+esc(b.sgk)+'</small>':'')+'</span><span class="s" aria-label="'+(P.s[b.id]||0)+' sao">'+saoHTML(P.s[b.id]||0)+'</span></a>'});
  main.innerHTML=h+'</div>';scrollTo(0,0)}

/* ---------- bài học: thẻ ---------- */
function head(){return '<div class="st-bh"><h1>'+esc(S.b.so+'. '+S.b.ten)+'</h1><div class="st-tabs"><button type="button" data-ph="hoc" class="'+(S.phase==='hoc'?'on':'')+'">Học bài</button><button type="button" data-ph="luyen" class="'+(S.phase!=='hoc'?'on':'')+'">Luyện tập</button><button type="button" data-act="games" class="st-games" aria-haspopup="dialog"><svg viewBox="0 0 28 22" aria-hidden="true"><path fill="#8257e8" d="M1 16 4 6Q5 2 10 3H18Q23 2 24 6L27 16Q28 22 22 20L17 16H11L6 20Q0 22 1 16Z"/><path stroke="white" stroke-width="2" stroke-linecap="round" d="M6 10H12M9 7V13"/><circle cx="18" cy="11" r="1.6" fill="#fff"/><circle cx="21" cy="8" r="1.6" fill="#ffdc50"/></svg>Trò chơi</button></div></div>'}
function viewBai(b){P.last=b.id;save();top(b.cd.ten,'cd-'+b.cd.i);S={b:b,cards:D.cards(b)||[],i:0,phase:'hoc'};if(!S.cards.length)startLuyen();else drawHoc()}
function drawHoc(){S.phase='hoc';const c=S.cards[S.i],n=S.cards.length;
  let h=head()+'<article class="st-card">'+(c.t?'<h2>'+c.t+'</h2>':'')+'<button class="st-say" type="button" aria-label="Nghe đọc">🔈</button>'+(c.big?'<div class="st-big">'+c.big+'</div>':'')+(c.d?'<div class="d">'+c.d+'</div>':'')+(c.vis?'<div class="st-vis">'+c.vis+'</div>':'')+(c.more||'')+'</article>';
  h+='<div class="st-dots">'+S.cards.map((x,i)=>'<i class="'+(i===S.i?'on':'')+'"></i>').join('')+'</div>';
  h+='<div class="st-nav">'+(S.i>0?'<button class="st-btn sub" type="button" data-act="prev" aria-label="Thẻ trước">◀</button>':'')+(S.i<n-1?'<button class="st-btn" type="button" data-act="next">Tiếp ▶</button>':'<button class="st-btn go" type="button" data-act="luyen">Luyện tập ✏️</button>')+'</div>';
  main.innerHTML=h;scrollTo(0,0);if(P.read)sayCard()}
function sayCard(){const c=S.cards[S.i];if(c.en)say(c.en,{lang:'en'});else if(LANG==='vi')say(c.say||((c.t?strip(c.t)+'. ':'')+strip(c.d||'')))}

/* ---------- luyện tập ---------- */
function prep(q){q=Object.assign({type:'mc'},q);
  if(q.type==='mc'){const o=q.opts.map((t,i)=>({t:String(t),ok:i===(q.ans||0)}));q.view=q.keep?o:shuffle(o)}
  if(q.type==='order'){const w=q.words.map((x,i)=>({w:x,i:i}));let pool=shuffle(w),g=0;while(pool.map(x=>x.w).join(' ')===q.words.join(' ')&&g++<6)pool=shuffle(w);q.pool=pool;q.put=[]}
  return q}
function startLuyen(retry){hush();
  // Giữ đề gốc để xếp lại lựa chọn và khôi phục đủ các thẻ từ khi luyện lại.
  S.retry=!!retry;
  S.raw=retry?shuffle(retry):(D.luyen(S.b,D.nq||8)||[]);
  const qs=S.raw.map(prep);S.phase='luyen';S.qs=qs;S.qi=0;S.right=0;S.res=[];
  if(!qs.length){main.innerHTML=head()+'<section class="st-kq"><h2>Bài này chưa có phần luyện tập</h2><div class="st-nav"><a class="st-btn sub" style="flex:1" href="#cd-'+S.b.cd.i+'">Về danh sách bài</a></div></section>';return}
  drawQ()}
function drawQ(){const q=S.qs[S.qi],n=S.qs.length;S.locked=false;S.ink=0;
  let h=head()+'<div class="st-bar" role="progressbar" aria-label="Số câu đã làm" aria-valuenow="'+S.qi+'" aria-valuemin="0" aria-valuemax="'+n+'"><i style="width:'+(S.qi/n*100)+'%"></i></div>';
  h+='<section class="st-q"><span class="tag">'+(S.retry?'Luyện lại · ':'')+'Câu '+(S.qi+1)+'/'+n+(q.tag?' · '+esc(q.tag):'')+'</span><button class="st-say" type="button" aria-label="Nghe đọc câu hỏi">🔈</button><div class="qt'+(q.q.length>70?' long':'')+'">'+esc(q.q)+'</div>'+(q.vis?'<div class="st-vis">'+q.vis+'</div>':'')+'</section>';
  if(q.type==='mc'){const long=q.view.some(o=>o.t.length>13||o.t.split(/[ \t\n]+/).some(w=>w.length>9));h+='<div class="st-opts '+(long?'one':'two')+'">'+q.view.map((o,i)=>'<button class="st-opt" type="button" data-act="opt" data-i="'+i+'"><span class="L">'+'ABCD'[i]+'</span><span class="T">'+esc(o.t)+'</span></button>').join('')+'</div>'}
  else if(q.type==='order')h+='<div class="st-line" id="st-line"></div><div class="st-bank" id="st-bank"></div>';
  else if(q.type==='trace')h+='<div class="st-trace" id="st-trace"><div class="g" id="st-g">'+esc(q.glyph)+'</div><canvas></canvas></div><div class="st-nav" style="margin-top:12px"><button class="st-btn sub" type="button" data-act="clear">🧽 Xoá</button><button class="st-btn go" type="button" data-act="traced">Con viết xong rồi ✓</button></div>';
  h+='<div id="st-fb"></div>';main.innerHTML=h;scrollTo(0,0);
  if(q.type==='order')paintOrder();if(q.type==='trace')initTrace(q);
  if(P.read||q.auto)sayQ()}
function sayQ(){const q=S.qs[S.qi];if(!q)return;if(q.en){say(q.en,{lang:'en'});return}if(LANG!=='vi')return;let t=q.say||q.q;
  if(q.type==='mc'&&!q.quiet&&q.view.every(o=>o.t.length<26&&!/^[<>=]$/.test(o.t)&&/[a-zà-ỹ0-9]/i.test(o.t)))t+='. '+q.view.map((o,i)=>'ABCD'[i]+': '+o.t).join('. ');
  say(t)}
function finish(ok,ansText){const q=S.qs[S.qi];S.locked=true;S.res.push(ok);if(ok)S.right++;if(!S.retry&&window.OLI&&OLI.cau)OLI.cau(ok);
  const fb=$('#st-fb'),last=S.qi>=S.qs.length-1;
  $('.st-bar').setAttribute('aria-valuenow',S.qi+1);
  $('.st-bar i').style.width=((S.qi+1)/S.qs.length*100)+'%';
  fb.innerHTML='<div class="st-fb '+(ok?'ok':'no')+'" role="status"><b>'+(ok?(q.khen||pick(KHEN)):'Chưa đúng rồi.'+(ansText?' Đáp án là: '+esc(ansText):''))+'</b>'+(q.ex?'<p>💡 '+esc(q.ex)+'</p>':'')+'</div><div class="st-nav" style="margin-top:12px"><button class="st-btn" type="button" data-act="nextq">'+(last?'Xem kết quả 🎉':'Câu tiếp theo ▶')+'</button></div>';
  beep(ok?[660,880]:[300],ok?.16:.28);
  if(P.read&&LANG==='vi')say(ok?'Đúng rồi!':'Chưa đúng rồi. '+(q.ex||(ansText?'Đáp án là '+ansText:'')));
  try{fb.scrollIntoView({block:'nearest',behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}catch(e){}}
function answer(i){if(S.locked)return;const q=S.qs[S.qi],ok=q.view[i].ok;
  main.querySelectorAll('.st-opt').forEach((b,j)=>{b.disabled=true;if(q.view[j].ok)b.classList.add('right');else if(j===i)b.classList.add('wrong');else b.classList.add('dim')});
  finish(ok,q.view.filter(x=>x.ok)[0].t)}
function paintOrder(){const q=S.qs[S.qi];
  $('#st-line').innerHTML=q.put.map((x,k)=>'<button class="st-chip" type="button" data-act="unchip" data-k="'+k+'">'+esc(x.w)+'</button>').join('');
  $('#st-bank').innerHTML=q.pool.map((x,k)=>'<button class="st-chip" type="button" data-act="chip" data-k="'+k+'">'+esc(x.w)+'</button>').join('')}
function chip(k,back){if(S.locked)return;const q=S.qs[S.qi];if(back)q.pool.push(q.put.splice(k,1)[0]);else q.put.push(q.pool.splice(k,1)[0]);beep([520],.06);paintOrder();
  if(!q.pool.length){const ok=q.put.map(x=>x.w).join(' ')===q.words.join(' ');$('#st-line').classList.add(ok?'right':'wrong');main.querySelectorAll('.st-chip').forEach(b=>b.disabled=true);finish(ok,q.words.join(q.sep||' ')+(q.end||''))}}
function initTrace(q){const box=$('#st-trace'),cv=box.querySelector('canvas'),g=$('#st-g'),r=box.getBoundingClientRect(),len=Array.from(q.glyph).length;
  cv.width=Math.round(r.width*2);cv.height=Math.round(r.height*2);g.style.fontSize=Math.max(40,Math.min(r.height*.46,r.width/(len*.7+.5)))+'px';
  const ctx=cv.getContext('2d');let down=false,lx=0,ly=0;ctx.strokeStyle='#2563eb';ctx.fillStyle='#2563eb';ctx.lineWidth=11;ctx.lineCap='round';ctx.lineJoin='round';
  const pos=e=>{const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*cv.width/b.width,(e.clientY-b.top)*cv.height/b.height]};
  cv.onpointerdown=e=>{if(S.locked)return;down=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}const p=pos(e);lx=p[0];ly=p[1];ctx.beginPath();ctx.arc(lx,ly,5.5,0,7);ctx.fill();S.ink+=4;e.preventDefault()};
  cv.onpointermove=e=>{if(!down)return;const p=pos(e);ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(p[0],p[1]);ctx.stroke();S.ink+=Math.hypot(p[0]-lx,p[1]-ly);lx=p[0];ly=p[1];e.preventDefault()};
  cv.onpointerup=cv.onpointercancel=()=>{down=false}}
function drawKq(){hush();S.phase='kq';
  const n=S.qs.length,r=S.right,st=r/n>=.9?3:r/n>=.6?2:1,cu=P.s[S.b.id]||0;
  if(!S.retry){
    if(st>cu)P.s[S.b.id]=st;
    save();if(window.HS&&HS.log)HS.log(D.key,S.b.id,r,n,st,cu);
  }
  top(S.b.cd.ten,'cd-'+S.b.cd.i);
  const nx=ALL[S.b.ix+1],loi=S.retry?(r===n?'Con đã làm đúng hết rồi!':'Mình thử lại nhé!'):st===3?'Tuyệt vời!':st===2?'Giỏi lắm!':'Cố gắng thêm nhé!';
  S.missed=S.raw.filter((q,i)=>!S.res[i]&&q.type!=='trace');
  const garden=window.OLI_TRANG?.st&&window.HS;
  main.innerHTML=head()+'<section class="st-kq"><img src="'+(window.OLI_TRANG?'../oli-sprout.svg':'img/bk-'+(st===3?'trophy':st===2?'cheer':'idea')+'.webp')+'" alt=""><h2>'+loi+'</h2>'+
    (S.retry?'<p>Lượt luyện lại · Giữ nguyên số sao</p>':'<div class="sao" aria-label="'+st+' sao">'+saoHTML(st)+'</div>')+
    '<p>Đúng <b>'+r+'/'+n+'</b> câu</p>'+
    (garden&&S.missed.length?'<div class="st-nav"><button class="st-btn" type="button" data-act="retry">Luyện lại '+S.missed.length+' câu sai</button></div>':'')+
    (garden?'<div class="st-nav"><a class="st-btn sub" style="flex:1" href="vuon.html#bai-'+esc(D.key)+'~'+S.b.id+'">🌱 Vào Vườn trí nhớ</a></div>':'')+
    '<div class="st-nav"><button class="st-btn sub" type="button" data-act="again">🔁 Làm lại cả bài</button>'+(nx?'<a class="st-btn go" href="#bai-'+nx.id+'">Bài tiếp theo ▶</a>':'')+'</div><div class="st-nav" style="margin-top:12px"><a class="st-btn sub" style="flex:1" href="#cd-'+S.b.cd.i+'">Về danh sách bài</a></div></section>';
  scrollTo(0,0);beep(st===3?[523,659,784,1047]:[523,659],.16);if(P.read&&LANG==='vi')say(loi+' Con làm đúng '+r+' trên '+n+' câu.')}

/* Nạp trò chơi theo yêu cầu. Hộp thoại giữ nguyên bài và lượt luyện bên dưới. */
let miniLoad;
function openGames(mode){
  const lesson=S;
  hush();
  if (!miniLoad) {
    miniLoad=Promise.all(['mini.css','mini.js'].map(file=>new Promise((resolve,reject)=>{
      const css=file.endsWith('.css');
      const tag=document.createElement(css?'link':'script');
      if(css){tag.rel='stylesheet';tag.href=file}else tag.src=file;
      tag.onload=resolve;
      tag.onerror=()=>{tag.remove();reject(new Error(file))};
      document.head.appendChild(tag);
    })));
  }
  miniLoad.then(()=>{
    if(lesson===S)window.OliMini.open({D,b:S.b,mode,beep,hush,read:P.read});
  }).catch(err=>{
    miniLoad=null;
    if(lesson!==S)return;
    console.error('Oli',err);
    if(!document.getElementById('mg-error'))main.insertAdjacentHTML('afterbegin','<p role="alert" id="mg-error">Chưa mở được trò chơi. Em thử lại nhé!</p>');
  });
}

/* ---------- sự kiện ---------- */
main.addEventListener('click',e=>{const t=e.target.closest('[data-act],[data-ph],[data-say],.st-say');if(!t||!main.contains(t))return;
  if(t.dataset.say!=null){say(t.dataset.say,{raw:true,rate:.8,lang:t.dataset.lang||LANG});return}
  if(t.classList.contains('st-say')){if(S&&S.phase==='hoc')sayCard();else sayQ();return}
  if(!S)return;
  if(t.dataset.ph){if(t.dataset.ph==='hoc'){hush();if(S.cards.length)drawHoc()}else if(S.phase==='hoc')startLuyen();return}
  switch(t.dataset.act){
    case 'games':openGames();break;
    case 'prev':if(S.i>0){S.i--;drawHoc()}break;
    case 'next':if(S.i<S.cards.length-1){S.i++;drawHoc()}break;
    case 'luyen':case 'again':startLuyen();break;
    case 'retry':if(S.phase==='kq'&&S.missed.length)startLuyen(S.missed);break;
    case 'opt':answer(+t.dataset.i);break;
    case 'chip':chip(+t.dataset.k,false);break;
    case 'unchip':chip(+t.dataset.k,true);break;
    case 'clear':{const cv=main.querySelector('.st-trace canvas');if(cv&&!S.locked){cv.getContext('2d').clearRect(0,0,cv.width,cv.height);S.ink=0}break}
    case 'traced':if(S.locked)break;if(S.ink<160){$('#st-fb').innerHTML='<div class="st-fb no"><b>Con hãy đặt tay lên chữ mờ và tô theo nhé!</b></div>';break}finish(true,'');break;
    case 'nextq':if(S.phase!=='luyen'||!S.locked)break;if(S.qi<S.qs.length-1){S.qi++;drawQ()}else drawKq();break}
});
function route(){hush();const h=location.hash.slice(1);let m;
  if((m=/^choi-(\d+)-(race|reveal|train|pairs)$/.exec(h))&&BAI[m[1]]){
    viewBai(BAI[m[1]]);
    try{history.replaceState(null,'','#bai-'+m[1])}catch(e){}
    return openGames(m[2]);
  }
  if((m=/^bai-(\d+)$/.exec(h))&&BAI[m[1]])return viewBai(BAI[m[1]]);
  if((m=/^cd-(\d+)$/.exec(h))&&D.cd[m[1]-1])return viewCd(D.cd[m[1]-1]);
  viewHome()}
addEventListener('hashchange',route);route();
})();
