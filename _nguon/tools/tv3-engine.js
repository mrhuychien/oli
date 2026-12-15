const CATS=BANK.cats;
const TOPICS=BANK.topics;
const QS=BANK.q.map((r,i)=>({i,cat:r[0],topic:TOPICS[r[1]],q:r[2],opts:r[3],ans:r[4],ex:r[5],time:r[6],lv:r[7],vis:r[8]||null}));
const CAT_ICON={'Số đến 100 000':'🔢','Bảng cửu chương':'✖️','Phép tính':'➗','Tìm thành phần':'❓','Biểu thức':'🧮','Đo lường':'📏','Hình học':'📐','Phân số':'🍰','Toán có lời văn':'📖','Thống kê, xác suất':'📊'};
const CAT_COLOR=['#8b5cf6','#ec4899','#14b8a6','#3b82f6','#f59e0b','#22c55e','#ef4444','#0ea5e9','#a855f7','#84cc16'];
const LV_NAME={1:'🌱 Dễ',2:'🌿 Vừa',3:'🌳 Khó'};

const $=id=>document.getElementById(id);
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rich=s=>esc(s).replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/(?<![×\d\/])(\d+)\/(\d+)(?![×\d\/])/g,'<span class="fr"><i>$1</i><i>$2</i></span>');

/* ---------- Vẽ hình minh họa ---------- */
const SV=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="Baloo 2, system-ui, sans-serif">${inner}</svg>`;
const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" ${o}>${s}</text>`;
const INK='#1e1b4b',ACC='#f97316',SOFT='#fed7aa',BLUE='#3b82f6';
const BAR_COLORS=['#8b5cf6','#3b82f6','#22c55e','#f97316','#ec4899'];
function edgeLabel(p,q,txt,off=14,cx=0,cy=0){
  const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;let nx=-(q[1]-p[1]),ny=q[0]-p[0];const L=Math.hypot(nx,ny)||1;nx/=L;ny/=L;
  if((mx+nx-cx)**2+(my+ny-cy)**2<(mx-nx-cx)**2+(my-ny-cy)**2){nx=-nx;ny=-ny}
  const o=off+Math.abs(nx)*txt.length*3.6;
  return T(mx+nx*o,my+ny*o,txt,`font-size="15" font-weight="800" fill="${BLUE}"`);
}
function polyShape(pts,labels,sides,u){
  const cx=pts.reduce((a,p)=>a+p[0],0)/pts.length,cy=pts.reduce((a,p)=>a+p[1],0)/pts.length;
  let s=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${SOFT}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];s+=edgeLabel(p,q,`${sides[i]} ${u}`,16,cx,cy)});
  pts.forEach((p,i)=>{const dx=p[0]-cx,dy=p[1]-cy,L=Math.hypot(dx,dy)||1;s+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${INK}"/>`+T(p[0]+dx/L*14,p[1]+dy/L*14,labels[i],`font-size="15" font-weight="800" fill="${INK}"`)});
  return s;
}
function renderVis(v){
  if(!v)return'';
  switch(v.k){
  case 'clock':{
    let s=`<circle cx="80" cy="80" r="72" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?66:61;s+=`<line x1="${80+66*Math.sin(a)}" y1="${80-66*Math.cos(a)}" x2="${80+r1*Math.sin(a)}" y2="${80-r1*Math.cos(a)}" stroke="${INK}" stroke-width="${i%5?1:2.5}"/>`}
    for(let n=1;n<=12;n++){const a=n*30*Math.PI/180;s+=T(80+47*Math.sin(a),81-47*Math.cos(a),n,`font-size="14" font-weight="800" fill="${INK}"`)}
    const ha=((v.h%12)+v.m/60)*30*Math.PI/180,ma=v.m*6*Math.PI/180;
    s+=`<line x1="80" y1="80" x2="${80+32*Math.sin(ha)}" y2="${80-32*Math.cos(ha)}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    s+=`<line x1="80" y1="80" x2="${80+56*Math.sin(ma)}" y2="${80-56*Math.cos(ma)}" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>`;
    s+=`<circle cx="80" cy="80" r="5" fill="${INK}"/>`;
    return SV(160,160,s);}
  case 'pict':{
    const rows=v.rows.map(([n,c])=>`<tr><td class="pl">${esc(n)}</td><td class="pi">${v.icon.repeat(c)}</td></tr>`).join('');
    return `<div class="vt">${esc(v.title)}</div><table class="pict">${rows}</table><div class="leg">Mỗi ${v.icon} = ${v.unit} ${esc(v.thing)}</div>`;}
  case 'bar':{
    const W=330,H=220,L=40,B=34,Tp=26,n=v.labels.length,max=Math.max(...v.values);
    const top=Math.ceil(max/v.step)*v.step+v.step,ticks=top/v.step,every=ticks>10?2:1;
    const y=val=>H-B-(val/top)*(H-B-Tp);let s='';
    for(let i=0;i<=ticks;i+=every){const yy=y(i*v.step);s+=`<line x1="${L}" x2="${W-6}" y1="${yy}" y2="${yy}" stroke="#e2e8f0" stroke-width="1"/>`+T(L-14,yy,i*v.step,`font-size="11" fill="#475569"`)}
    const bw=(W-L-14)/n;
    v.values.forEach((val,i)=>{const x=L+8+i*bw,w=bw*.6;s+=`<rect x="${x}" y="${y(val)}" width="${w}" height="${H-B-y(val)}" rx="4" fill="${BAR_COLORS[i%5]}"/>`+T(x+w/2,H-B+14,esc(v.labels[i]),`font-size="12" font-weight="700" fill="${INK}"`)});
    s+=`<line x1="${L}" y1="${Tp-4}" x2="${L}" y2="${H-B}" stroke="${INK}" stroke-width="2"/><line x1="${L}" y1="${H-B}" x2="${W-6}" y2="${H-B}" stroke="${INK}" stroke-width="2"/>`;
    s+=`<text x="${L+6}" y="12" font-size="11" font-weight="700" fill="#475569">(${esc(v.u)})</text>`;
    return `<div class="vt">${esc(v.title)}</div>`+SV(W,H,s);}
  case 'table':
    return `<table class="dtab"><tr>${v.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr><tr>${v.row.map((c,i)=>i?`<td>${c}</td>`:`<th>${esc(c)}</th>`).join('')}</tr></table>`;
  case 'emoji':
    return `<div class="emo">${v.seq.join(' ')}</div>`;
  case 'frac':{
    let s='';
    if(v.shape==='circle'){
      const r=70,cx=80,cy=80;
      for(let i=0;i<v.n;i++){const a1=i/v.n*2*Math.PI-Math.PI/2,a2=(i+1)/v.n*2*Math.PI-Math.PI/2;
        s+=`<path d="M${cx},${cy} L${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)} A${r},${r} 0 0 1 ${cx+r*Math.cos(a2)},${cy+r*Math.sin(a2)} Z" fill="${i<v.s?ACC:'#fff'}" stroke="${INK}" stroke-width="2.5"/>`}
      return SV(160,160,s);
    }
    const w=280/v.n;for(let i=0;i<v.n;i++)s+=`<rect x="${10+i*w}" y="10" width="${w}" height="70" fill="${i<v.s?ACC:'#fff'}" stroke="${INK}" stroke-width="2.5"/>`;
    return SV(300,90,s);}
  case 'grid':{
    const sz=Math.min(26,260/v.c,140/v.r);let s='';
    for(let i=0;i<v.r;i++)for(let j=0;j<v.c;j++)s+=`<rect x="${10+j*sz}" y="${10+i*sz}" width="${sz}" height="${sz}" fill="${(i+j)%2?SOFT:'#ffedd5'}" stroke="${INK}" stroke-width="1.5"/>`;
    return SV(20+v.c*sz,20+v.r*sz,s)+`<div class="leg">Mỗi ô vuông có diện tích 1 cm²</div>`;}
  case 'line':{
    const n=v.sides.length,pts=[];for(let i=0;i<=n;i++)pts.push([22+i*(256/n),i%2?28:112]);
    let s=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
    for(let i=0;i<n;i++){const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2,t=`${v.sides[i]} ${v.u}`,w=t.length*8+8;
      s+=`<rect x="${mx-w/2}" y="${my-11}" width="${w}" height="22" rx="11" fill="#fff" stroke="${BLUE}" stroke-width="1.5"/>`+T(mx,my+1,t,`font-size="14" font-weight="800" fill="${BLUE}"`)}
    pts.forEach((p,i)=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${INK}"/>`+T(p[0],p[1]+(i%2?-14:16),'ABCDEFG'[i],`font-size="15" font-weight="800" fill="${INK}"`)});
    return SV(300,140,s);}
  case 'tri':return SV(300,165,polyShape([[150,22],[262,140],[38,140]],['A','B','C'],v.sides,v.u));
  case 'quad':return SV(300,165,polyShape([[85,28],[225,40],[250,140],[55,140]],['A','B','C','D'],v.sides,v.u));
  case 'rect':return SV(300,160,polyShape([[70,30],[230,30],[230,130],[70,130]],['A','B','C','D'],[v.a,v.b,v.a,v.b],v.u));
  case 'square':return SV(240,190,polyShape([[55,30],[185,30],[185,160],[55,160]],['A','B','C','D'],[v.a,v.a,v.a,v.a],v.u));
  }
  return '';
}

/* ---------- Hình vẽ bổ sung lớp 3 ---------- */
function renderVis3x(v){
  switch(v.k){
  case 'thermo':{
    const top=34,bot=210,x=70,lo=0,hi=50,y=t=>bot-(t-lo)/(hi-lo)*(bot-top);let s='';
    s+=`<rect x="${x-9}" y="${top-8}" width="18" height="${bot-top+16}" rx="9" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
    s+=`<circle cx="${x}" cy="${bot+20}" r="16" fill="#ef4444" stroke="${INK}" stroke-width="2.5"/>`;
    s+=`<rect x="${x-4}" y="${y(v.t)}" width="8" height="${bot+8-y(v.t)}" fill="#ef4444"/>`;
    for(let t=lo;t<=hi;t++){const yy=y(t),L=t%10===0?16:t%5===0?11:6;s+=`<line x1="${x+11}" x2="${x+11+L}" y1="${yy}" y2="${yy}" stroke="${INK}" stroke-width="${t%5?1:1.8}"/>`;
      if(t%10===0)s+=`<text x="${x+32}" y="${yy}" dominant-baseline="middle" font-size="13" font-weight="800" fill="${INK}">${t}</text>`}
    s+=`<text x="${x+32}" y="${top-20}" dominant-baseline="middle" font-size="13" font-weight="800" fill="#b91c1c">°C</text>`;
    return SV(160,252,s)+`<div class="leg">Mỗi vạch nhỏ là 1°C</div>`;}
  case 'solids':{
    const draw={
      cube:(ox)=>`<g transform="translate(${ox},8)"><polygon points="10,25 45,25 45,60 10,60" fill="#fed7aa" stroke="${INK}" stroke-width="2"/><polygon points="10,25 25,10 60,10 45,25" fill="#fdba74" stroke="${INK}" stroke-width="2"/><polygon points="45,25 60,10 60,45 45,60" fill="#fb923c" stroke="${INK}" stroke-width="2"/></g>`,
      box:(ox)=>`<g transform="translate(${ox},8)"><polygon points="2,32 52,32 52,60 2,60" fill="#bfdbfe" stroke="${INK}" stroke-width="2"/><polygon points="2,32 18,18 68,18 52,32" fill="#93c5fd" stroke="${INK}" stroke-width="2"/><polygon points="52,32 68,18 68,46 52,60" fill="#60a5fa" stroke="${INK}" stroke-width="2"/></g>`,
      cyl:(ox)=>`<g transform="translate(${ox},8)"><path d="M12,14 v42 a23,8 0 0 0 46,0 v-42" fill="#bbf7d0" stroke="${INK}" stroke-width="2"/><ellipse cx="35" cy="14" rx="23" ry="8" fill="#86efac" stroke="${INK}" stroke-width="2"/></g>`,
      sph:(ox)=>`<g transform="translate(${ox},8)"><circle cx="35" cy="36" r="27" fill="#ddd6fe" stroke="${INK}" stroke-width="2"/><ellipse cx="35" cy="36" rx="27" ry="8" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 3"/></g>`};
    let s='';v.items.forEach((k,i)=>{const ox=6+i*82;s+=draw[k](ox)+T(ox+35,88,v.items.length>2?`Hình ${i+1}`:'',`font-size="12" font-weight="800" fill="${INK}"`)});
    return SV(20+v.items.length*82,96,s);}
  case 'seg3':{
    const X=84,W=340,lb=v.lb.map(x=>esc(x)),y1=38,y2=96;let s='';
    const lab=(y,t)=>`<text x="${X-8}" y="${y}" text-anchor="end" dominant-baseline="middle" font-size="14" font-weight="800" fill="${INK}">${t}:</text>`;
    const tk=(x,y)=>`<line x1="${x}" y1="${y-7}" x2="${x}" y2="${y+7}" stroke="${INK}" stroke-width="2"/>`;
    const bar=(x1,x2,y,col)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="5"/>`+tk(x1,y)+tk(x2,y);
    const num=(x,y,t,col=BLUE)=>T(x,y,t,`font-size="13" font-weight="800" fill="${col}"`);
    const qm=(x,y)=>T(x,y,'?',`font-size="18" font-weight="800" fill="${ACC}"`);
    const brace=(x,yA,yB)=>`<path d="M${x},${yA} q10,0 10,10 v${(yB-yA)/2-14} q0,4 6,4 q-6,0 -6,4 v${(yB-yA)/2-14} q0,10 -10,10" fill="none" stroke="${INK}" stroke-width="2"/>`+T(x+26,(yA+yB)/2,'?',`font-size="18" font-weight="800" fill="${ACC}"`);
    let endA=0,endB=0;
    if(v.mode==='more'||v.mode==='less'){
      const TOT=200,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
      let base,ext;
      if(v.mode==='more'){base=cl(TOT*v.a/(v.a+v.b),40,172);ext=TOT-base}
      else{base=cl(TOT*(v.a-v.b)/v.a,28,172);ext=TOT-base}
      if(v.mode==='more'){
        s+=lab(y1,lb[0])+bar(X,X+base,y1,BLUE)+num(X+base/2,y1-14,v.a);
        s+=lab(y2,lb[1])+bar(X,X+base,y2,BLUE)+`<line x1="${X+base}" y1="${y2}" x2="${X+base+ext}" y2="${y2}" stroke="${ACC}" stroke-width="5"/>`+tk(X+base+ext,y2);
        s+=`<line x1="${X+base}" y1="${y1+8}" x2="${X+base}" y2="${y2-8}" stroke="#94a3b8" stroke-dasharray="4 3"/>`+num(X+base+ext/2,y2+17,v.b,ACC);
        endA=X+base;endB=X+base+ext;if(!v.tot)s+=qm(X+(base+ext)/2,y2-15);
      }else{
        const full=base+ext;
        s+=lab(y1,lb[0])+bar(X,X+full,y1,BLUE)+num(X+full/2,y1-14,v.a);
        s+=lab(y2,lb[1])+bar(X,X+base,y2,BLUE)+`<line x1="${X+base}" y1="${y2}" x2="${X+full}" y2="${y2}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>`+tk(X+full,y2);
        s+=`<line x1="${X+full}" y1="${y1+8}" x2="${X+full}" y2="${y2-8}" stroke="#94a3b8" stroke-dasharray="4 3"/>`+num(X+base+ext/2,y2+17,v.b,ACC);
        endA=X+full;endB=X+full;if(!v.tot)s+=qm(X+base/2,y2-15);
      }
    }else if(v.mode==='gap'||v.mode==='giam'){
      const n=v.n,u=Math.min(34,200/n);
      const units=(k,y)=>{let o='';for(let i=0;i<=k;i++)o+=tk(X+i*u,y);return `<line x1="${X}" y1="${y}" x2="${X+k*u}" y2="${y}" stroke="${BLUE}" stroke-width="5"/>`+o};
      if(v.mode==='gap'){
        s+=lab(y1,lb[0])+units(1,y1)+num(X+u/2,y1-14,v.x);
        s+=lab(y2,lb[1])+units(n,y2);endA=X+u;endB=X+n*u;if(!v.tot)s+=qm(X+n*u/2,y2-16);
      }else{
        s+=lab(y1,lb[0])+units(n,y1)+num(X+n*u/2,y1-14,v.x);
        s+=lab(y2,lb[1])+units(1,y2);endA=X+n*u;endB=X+u;if(!v.tot)s+=qm(X+u/2,y2-16);
      }
    }else{ // mh: gấp mấy lần
      const k=Math.round(v.big/v.small),u=Math.min(34,200/k);
      s+=lab(y1,lb[0])+bar(X,X+k*u,y1,BLUE)+num(X+k*u/2,y1-14,v.big);
      s+=lab(y2,lb[1])+bar(X,X+u,y2,ACC)+num(X+u/2,y2-14,v.small,ACC);
      s+=T(X+k*u/2+30,y2+2,'? lần',`font-size="16" font-weight="800" fill="${ACC}"`);
      endA=endB=X+k*u;
    }
    if(v.tot){const xr=Math.max(endA,endB)+10;s+=brace(xr,y1-10,y2+10)}
    const Wd=Math.max(W,Math.max(endA,endB)+(v.tot?56:24));
    return `<div class="vt">Sơ đồ tóm tắt</div>`+SV(Wd,122,s);}
  }
  return null;
}

function drawVis(v){if(!v)return '';const r=renderVis3x(v);return r!=null?r:renderVis(v)}
/* ---------- Lưu trữ (an toàn khi bị chặn) ---------- */
const store={
  get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
let best=store.get('toan3Best',0); $('best').textContent=best;
let usedIds=new Set(store.get('toan3UsedV2',[]));

/* ---------- Trạng thái ---------- */
let audioCtx=null,soundOn=true,started=false,locked=false,rafId=null;
let answerMode=2,typed='',level=0,speed=30,questionLimit=20,selCats=new Set(CATS.map((_,i)=>i));
let deck=[],idx=0,cur=null,curLimit=15,remaining=15;
let score=0,combo=0,maxCombo=0,correct=0,fifty=2,perCat={},wrongList=[],prevBest=0,autoNext=null;

/* ---------- Nền ---------- */
(function(){
  const sym=['+','−','×',':','=','°','%','?','1','4','7','9','★','📐'];
  for(let i=0;i<18;i++){
    const s=document.createElement('span');s.textContent=pick(sym);
    s.style.left=rnd(0,95)+'%';s.style.fontSize=rnd(22,54)+'px';
    const d=rnd(14,28);s.style.animationDuration=d+'s';s.style.animationDelay=(-Math.random()*d)+'s';
    $('bg').appendChild(s);
  }
})();

/* ---------- Pháo giấy ---------- */
const cv=$('confetti'),cx=cv.getContext('2d');let parts=[],confRaf=null;
function sizeCanvas(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;cx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
addEventListener('resize',sizeCanvas);sizeCanvas();
const colors=['#f97316','#ec4899','#8b5cf6','#22c55e','#3b82f6','#facc15'];
function confetti(n,x,y,spread=1){
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(3+Math.random()*6)*spread;
    parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5*spread,r:rnd(5,9),c:pick(colors),rot:Math.random()*6,vr:(Math.random()-.5)*.4,life:90+rnd(0,40)})}
  if(!confRaf)confRaf=requestAnimationFrame(drawConf);
}
function drawConf(){
  cx.clearRect(0,0,innerWidth,innerHeight);
  parts=parts.filter(p=>p.life>0&&p.y<innerHeight+30);
  for(const p of parts){p.vy+=.22;p.vx*=.98;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life--;
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.globalAlpha=Math.min(1,p.life/30);
    cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r/3,p.r,p.r*.66);cx.restore()}
  confRaf=parts.length?requestAnimationFrame(drawConf):null;
  if(!confRaf)cx.clearRect(0,0,innerWidth,innerHeight);
}
function centerOf(el){const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}

/* ---------- Âm thanh ---------- */
function audio(){if(!soundOn)return;if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume()}
function tone(freq,dur=.08,type='sine',vol=.045,delay=0){
  if(!soundOn)return;audio();
  const o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime+delay;
  o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);
  g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+dur+.02);
}
const clickSound=()=>tone(900,.03,'sine',.025);
const correctSound=()=>{tone(660,.08,'sine',.055);tone(880,.12,'sine',.055,.07)};
const comboSound=()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.1,'triangle',.05,i*.07))};
const wrongSound=()=>{tone(220,.12,'triangle',.05);tone(170,.15,'triangle',.04,.08)};
const countdownSound=()=>tone(520,.06,'sine',.035);
const timeoutSound=()=>{tone(180,.18,'sawtooth',.04);tone(120,.22,'sawtooth',.03,.1)};
const magicSound=()=>{[880,1175,1568].forEach((f,i)=>tone(f,.09,'sine',.04,i*.06))};
const winSound=()=>{[523,659,784,659,784,1047].forEach((f,i)=>tone(f,.14,'triangle',.05,i*.11))};

/* ---------- Linh vật ---------- */
const TALK={
  think:['Đọc kỹ đề nhé! 📖','Bình tĩnh suy nghĩ nào!','Bạn làm được mà! 💪','Tập trung nào! 🎯','Gạch chân dữ kiện trong đầu nha!'],
  ok:['Giỏi quá! 🎉','Tuyệt vời!','Chuẩn luôn! ✨','Siêu đỉnh! 🚀','Đúng rồi, hay lắm!'],
  hot:['Nóng tay quá! 🔥','Không ai cản nổi! 😎','Combo khủng luôn!','Thiên tài toán học! 🧠'],
  bad:['Không sao, đọc giải thích nhé!','Suýt nữa thì đúng!','Sai để nhớ lâu hơn! 📝'],
  late:['Hết giờ mất rồi! ⏰','Nhanh tay hơn chút nha!']
};
function mascot(face,mood,jump){
  const f=$('face');f.textContent=face;$('say').textContent=pick(TALK[mood]);
  if(jump){f.classList.remove('jump');void f.offsetWidth;f.classList.add('jump')}
}

/* ---------- Màn bắt đầu ---------- */
function buildCatChips(){
  const box=$('catChips');box.innerHTML='';
  const all=document.createElement('button');all.className='chip';all.dataset.all='1';
  all.innerHTML='🌈 Tất cả';box.appendChild(all);
  CATS.forEach((c,i)=>{
    const n=QS.filter(q=>q.cat===i&&(!level||q.lv===level)).length;
    const b=document.createElement('button');b.className='chip';b.dataset.i=i;
    b.innerHTML=`<span class="ci">${CAT_ICON[c]||'📘'}</span><span class="cn">${c}</span><small>${n.toLocaleString('vi-VN')}</small>`;box.appendChild(b);
  });
  box.onclick=e=>{
    const b=e.target.closest('.chip');if(!b)return;clickSound();
    if(b.dataset.all){selCats=new Set(CATS.map((_,i)=>i))}
    else{
      const i=+b.dataset.i;
      if(selCats.size===CATS.length){selCats=new Set([i])}
      else if(selCats.has(i)){selCats.delete(i);if(!selCats.size)selCats=new Set(CATS.map((_,k)=>k))}
      else selCats.add(i);
    }
    paintCats();
  };
  paintCats();
}
function paintCats(){
  const allOn=selCats.size===CATS.length;
  document.querySelectorAll('#catChips .chip').forEach(b=>{
    b.classList.toggle('active',b.dataset.all?allOn:(!allOn&&selCats.has(+b.dataset.i)));
  });
  const pool=QS.filter(q=>selCats.has(q.cat)&&(!level||q.lv===level));
  const fresh=pool.filter(q=>!usedIds.has(q.i)).length;
  $('poolNote').innerHTML=`📚 Kho câu hỏi: <b>${pool.length.toLocaleString('vi-VN')}</b> câu • Còn <b>${fresh.toLocaleString('vi-VN')}</b> câu bạn chưa gặp`;
}
function chips(id,cb){
  document.querySelectorAll(`#${id} .chip`).forEach(c=>c.onclick=()=>{
    document.querySelectorAll(`#${id} .chip`).forEach(x=>x.classList.remove('active'));
    c.classList.add('active');cb(Number(c.dataset.v));clickSound();
  });
}
chips('countChips',v=>questionLimit=v);
chips('speedChips',v=>speed=v);
chips('levelChips',v=>{level=v;buildCatChips()});
chips('modeChips',v=>answerMode=v);

/* ---------- Tạo bộ đề: ưu tiên câu chưa gặp, trộn đều chủ đề ---------- */
function makeDeck(){
  const pool=QS.filter(q=>selCats.has(q.cat)&&(!level||q.lv===level));
  let fresh=pool.filter(q=>!usedIds.has(q.i));
  if(fresh.length<questionLimit){
    pool.forEach(q=>usedIds.delete(q.i)); // đã chơi hết kho → làm mới vòng
    fresh=pool.slice();
  }
  // Rút xen kẽ theo chủ đề để không bị dồn một dạng
  const byCat={};shuffle(fresh).forEach(q=>(byCat[q.cat]=byCat[q.cat]||[]).push(q));
  const keys=shuffle(Object.keys(byCat));const out=[];
  while(out.length<Math.min(questionLimit,fresh.length)){
    for(const k of keys){if(byCat[k].length&&out.length<questionLimit)out.push(byCat[k].pop())}
  }
  return shuffle(out);
}

/* ---------- Tự nhập đáp án ---------- */
function inputSpec(q){
  const a=q.opts[q.ans];const m=/^(\d[\d ]*)(?: (\S.*))?$/.exec(a);
  if(!m)return null;
  if(/nào|Chọn dấu/.test(q.q))return null;
  const num=m[1].replace(/ /g,'');if(num.length>9)return null;
  const unit=m[2]||'';if(unit&&!q.opts.every(o=>o.endsWith(' '+unit)))return null;
  return {num,unit};
}
const groupDigits=t=>t.length>=5?t.replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'):t;
function renderTyped(state){
  const e=$('typed');if(!e)return;
  e.textContent=typed?groupDigits(typed):'?';
  e.className='typed '+(state||(typed?'':'empty'));
}
function pressKey(k){
  if(!started||locked||cur.mode!=='input')return;
  if(k==='ok'){submitInput();return}
  clickSound();
  if(k==='del')typed=typed.slice(0,-1);
  else if(typed.length<10)typed=(typed==='0'?'':typed)+k;
  renderTyped();
}
function submitInput(){
  if(!started||locked||typed==='')return;
  locked=true;cancelAnimationFrame(rafId);updateBar();
  const ok=typed===cur.inp.num.replace(/^0+(?=\d)/,'');
  renderTyped(ok?'right':'wrongv');
  document.querySelectorAll('#opts .key').forEach(b=>b.disabled=true);
  resolve(ok,groupDigits(typed)+(cur.inp.unit?' '+cur.inp.unit:''),$('typed'),true);
}
/* ---------- Trộn đáp án ---------- */
const FIXED_ORDER=[['Số chẵn','Số lẻ'],['góc nhọn','góc vuông','góc tù','góc bẹt']];
function prepare(q){
  let order=q.opts.map((t,k)=>({t,k}));
  const fixed=FIXED_ORDER.find(f=>f.length===q.opts.length&&f.every(x=>q.opts.includes(x)));
  order=fixed?fixed.map(t=>order.find(o=>o.t===t)):shuffle(order);
  return {...q,view:order,correctPos:order.findIndex(o=>o.k===q.ans)};
}

/* ---------- Vòng chơi ---------- */
function buildDots(){$('dots').innerHTML='';deck.forEach(()=>{const d=document.createElement('div');d.className='dot';$('dots').appendChild(d)})}
function markDot(cls){const d=$('dots').children[idx];if(d)d.className='dot '+cls}
function bump(id){const e=$(id);e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function updateStats(){
  $('score').textContent=score;$('combo').textContent=combo;
  if(score>best){best=score;store.set('toan3Best',best);$('best').textContent=best}
  const cb=$('comboBadge');
  if(combo>=3){cb.textContent='🔥 x'+combo;cb.classList.add('show')}else cb.classList.remove('show');
  $('fiftyN').textContent=fifty;
  $('fiftyBtn').disabled=!started||locked||fifty<=0||!cur||cur.view.length<4||cur.mode==='input';
}
function popScore(txt){
  const p=document.createElement('div');p.className='pop';p.textContent=txt;
  p.style.left=(40+Math.random()*20)+'%';p.style.top='30%';
  $('qcard').appendChild(p);setTimeout(()=>p.remove(),950);
}
function shakeCard(){const c=$('qcard');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}

function showQuestion(){
  clearTimeout(autoNext);
  locked=false;cur=prepare(deck[idx]);
  const c=$('qcard');c.className='qcard c'+cur.cat;
  const catName=CATS[cur.cat];
  $('tag').textContent=`${CAT_ICON[catName]||'📘'} ${cur.topic}  •  ${LV_NAME[cur.lv]||''}  —  Câu ${idx+1}/${deck.length}`;
  const qt=$('qtext');qt.innerHTML=rich(cur.q);
  qt.className='qtext'+(cur.q.length>110?' xlong':cur.q.length>60?' long':'');
  qt.classList.remove('qin');void qt.offsetWidth;qt.classList.add('qin');
  $('vis').innerHTML=drawVis(cur.vis);
  cur.inp=inputSpec(cur);
  cur.mode=cur.inp&&(answerMode===1||(answerMode===2&&Math.random()<.6))?'input':'mc';
  const box=$('opts');box.innerHTML='';typed='';
  if(cur.mode==='input'){
    box.className='inbox';
    box.innerHTML=`<div class="ansbox"><span class="typed empty" id="typed">?</span>${cur.inp.unit?`<span class="unit">${esc(cur.inp.unit)}</span>`:''}</div>
      <div class="pad">${['1','2','3','4','5','6','7','8','9','del','0','ok'].map(k=>`<button class="key${k==='del'?' del':k==='ok'?' ok':''}" data-k="${k}">${k==='del'?'⌫':k==='ok'?'✓':k}</button>`).join('')}</div>`;
    box.querySelectorAll('.key').forEach(b=>b.onclick=()=>pressKey(b.dataset.k));
    $('tag').innerHTML=esc($('tag').textContent)+'<span class="modetag">✍️ Tự nhập</span>';
  }else{
    const longOpt=cur.view.some(o=>o.t.length>20);
    box.className='opts'+(longOpt?' one':'');
    cur.view.forEach((o,p)=>{
      const b=document.createElement('button');b.className='opt';b.style.animationDelay=(p*.06)+'s';
      b.innerHTML=`<span class="L">${'ABCD'[p]}</span><span class="T">${rich(o.t)}</span>`;
      b.onclick=()=>choose(p);box.appendChild(b);
    });
  }
  $('after').innerHTML='';
  const d=$('dots').children[idx];if(d)d.classList.add('cur');
  curLimit=speed;remaining=curLimit;
  updateBar();
  if(combo<3){$('face').textContent='🐼';$('say').textContent=pick(TALK.think)}
  updateStats();startTimer();
}
function updateBar(){
  const b=$('bar');
  if(!curLimit){b.style.width='100%';b.style.background='#a5b4fc';b.classList.remove('hurry');$('secs').textContent='♾️';return}
  const f=Math.max(0,remaining/curLimit);
  b.style.width=f*100+'%';
  b.style.background=f>.5?'#22c55e':f>.25?'#f59e0b':'#ef4444';
  b.classList.toggle('hurry',f<=.25&&started&&!locked);
  $('secs').textContent=Math.ceil(remaining)+'s';
}
function startTimer(){
  cancelAnimationFrame(rafId);
  if(!curLimit)return;
  const start=performance.now();let lastBeep=null;
  function tick(now){
    if(!started||locked)return;
    remaining=Math.max(0,curLimit-(now-start)/1000);updateBar();
    const sec=Math.ceil(remaining);
    if(sec<=3&&sec>0&&sec!==lastBeep){lastBeep=sec;countdownSound()}
    if(remaining<=0)timeout();else rafId=requestAnimationFrame(tick);
  }
  rafId=requestAnimationFrame(tick);
}
function reveal(chosen){
  const btns=[...$('opts').children];
  btns.forEach((b,p)=>{b.disabled=true;
    if(p===cur.correctPos)b.classList.add('right');
    else if(p===chosen)b.classList.add('wrong');
    else b.classList.add('dim');
  });
}
function record(ok,chosenText){
  const k=cur.cat;perCat[k]=perCat[k]||[0,0];perCat[k][1]++;if(ok)perCat[k][0]++;
  usedIds.add(cur.i);store.set('toan3UsedV2',[...usedIds]);
  if(!ok)wrongList.push({...deck[idx],your:chosenText});
}
function explainBox(ok,title){
  $('after').innerHTML=`<div class="explain ${ok?'ok':'no'}"><b>${title}</b><br>💡 ${rich(cur.ex)}</div>
    <button class="next" id="nextBtn">${idx+1>=deck.length?'Xem kết quả 🏁':'Câu tiếp theo →'}</button>`;
  $('nextBtn').onclick=goNext;
}
function choose(p){
  if(!started||locked||cur.mode!=='mc')return;
  locked=true;cancelAnimationFrame(rafId);updateBar();
  reveal(p);
  resolve(p===cur.correctPos,cur.view[p].t,$('opts').children[p],false);
}
function resolve(ok,yourText,anchor,isInput){
  const rightText=cur.opts[cur.ans];
  if(ok){
    correct++;combo++;maxCombo=Math.max(maxCombo,combo);
    const speedBonus=curLimit?Math.ceil(remaining/curLimit*10):5;
    const pts=10+Math.min(combo,10)*2+speedBonus+(isInput?5:0);score+=pts;
    record(true);markDot('ok');popScore('+'+pts);bump('score');
    const[x,y]=centerOf(anchor);
    if(combo%5===0){comboSound();confetti(90,x,y,1.4);mascot('😎','hot',true)}
    else{correctSound();confetti(26,x,y,.8);mascot(combo>=3?'😎':'🥳',combo>=3?'hot':'ok',true)}
    if(combo>=2)bump('combo');
    explainBox(true,isInput?'✓ Chính xác! Tự tính đúng, thưởng thêm 5 điểm':'✓ Chính xác!');
    autoNext=setTimeout(goNext,cur.ex.length>90?3200:cur.ex.length>50?2500:1800);
  }else{
    combo=0;record(false,yourText);markDot('bad');
    wrongSound();shakeCard();mascot('😅','bad',true);
    explainBox(false,`✗ Chưa đúng. Đáp án là: ${rich(rightText)}`);
  }
  updateStats();
}
function timeout(){
  if(locked)return;locked=true;combo=0;
  if(cur.mode==='input'){document.querySelectorAll('#opts .key').forEach(b=>b.disabled=true);typed=cur.inp.num;renderTyped('right')}else reveal(-1);
  record(false,'(hết giờ)');markDot('late');
  timeoutSound();shakeCard();mascot('😲','late',true);updateBar();
  explainBox(false,`⏰ Hết giờ! Đáp án là: ${rich(cur.opts[cur.ans])}`);
  updateStats();
}
function goNext(){
  clearTimeout(autoNext);
  if(!started)return;
  idx++;
  if(idx>=deck.length){finishGame();return}
  showQuestion();
}
function useFifty(){
  if(!started||locked||fifty<=0||cur.view.length<4||cur.mode==='input')return;
  fifty--;magicSound();
  const wrongs=shuffle([0,1,2,3].filter(p=>p!==cur.correctPos)).slice(0,2);
  wrongs.forEach(p=>$('opts').children[p].classList.add('gone'));
  $('say').textContent='Phép thuật! Bỏ bớt 2 đáp án sai ✨';
  updateStats();
}

function finishGame(){
  started=false;cancelAnimationFrame(rafId);clearTimeout(autoNext);$('bar').classList.remove('hurry');
  const total=deck.length,acc=Math.round(correct/total*100);
  const n=acc>=90?3:acc>=70?2:acc>=40?1:0;
  $('endFace').textContent=n===3?'🥳':n===2?'😄':n===1?'🙂':'💪';
  $('endTitle').textContent=n===3?'Xuất sắc!':n===2?'Giỏi lắm!':n===1?'Khá lắm!':'Cố lên nhé!';
  $('finalScore').textContent=score+' điểm';
  $('endInfo').innerHTML=`<span class="ei-main">Đúng <em>${correct}/${total}</em> câu</span><span class="ei-sub">${acc}% chính xác &nbsp;•&nbsp; Combo cao nhất x${maxCombo}</span><span class="ei-bar"><i style="width:${acc}%"></i></span>`;
  $('newBest').classList.toggle('hidden',!(score>prevBest&&score>0));
  [...$('stars').children].forEach((s,i)=>{s.className=i<n?'on':'';s.style.animationDelay=(.3+i*.25)+'s'});
  $('breakdown').innerHTML=Object.keys(perCat).sort((a,b)=>a-b).map(k=>{
    const[ok,t]=perCat[k],pct=Math.round(ok/t*100);
    return `<div class="brow"><span class="n">${CAT_ICON[CATS[k]]||''} ${CATS[k]}</span><span class="track"><span class="fill" style="width:0;background:${CAT_COLOR[k]}" data-w="${pct}"></span></span><span class="v">${ok}/${t}</span></div>`;
  }).join('');
  setTimeout(()=>document.querySelectorAll('.fill').forEach(f=>f.style.width=f.dataset.w+'%'),100);
  $('retryBtn').classList.toggle('hidden',!wrongList.length);
  $('review').innerHTML=wrongList.length?`<details><summary>📝 Xem lại ${wrongList.length} câu chưa đúng</summary>${
    wrongList.map((w,i)=>`<div class="ritem"><div class="rq">${i+1}. ${rich(w.q)}</div>
      <div>Bạn chọn: <span class="ry">${rich(w.your)}</span> • Đúng: <span class="ra">${rich(w.opts[w.ans])}</span></div>
      <div class="re">💡 ${rich(w.ex)}</div></div>`).join('')}</details>`:'';
  $('endScreen').classList.remove('hidden');$('card').classList.add('menu');scrollTo(0,0);
  if(n>=2){winSound();confetti(160,innerWidth/2,innerHeight*.3,1.6);
    setTimeout(()=>confetti(120,innerWidth*.25,innerHeight*.4,1.3),500);
    setTimeout(()=>confetti(120,innerWidth*.75,innerHeight*.4,1.3),900)}
  else correctSound();
  updateStats();
}
function begin(customDeck){
  audio();tone(523,.1);tone(659,.1,'sine',.045,.09);tone(784,.15,'sine',.05,.18);
  deck=customDeck||makeDeck();
  if(!deck.length)return;
  started=true;idx=0;score=0;combo=0;maxCombo=0;correct=0;fifty=2;perCat={};wrongList=[];prevBest=best;
  $('startScreen').classList.add('hidden');$('endScreen').classList.add('hidden');$('card').classList.remove('menu');scrollTo(0,0);
  buildDots();showQuestion();
}
function home(){
  started=false;cancelAnimationFrame(rafId);clearTimeout(autoNext);
  $('endScreen').classList.add('hidden');$('startScreen').classList.remove('hidden');$('card').classList.add('menu');paintCats();
}

/* ---------- Sự kiện ---------- */
$('startBtn').onclick=()=>begin();
$('againBtn').onclick=()=>begin();
$('retryBtn').onclick=()=>begin(shuffle(wrongList.map(w=>QS[w.i])));
$('settingsBtn').onclick=home;
$('homeBtn').onclick=()=>{if(!started||confirmHome())home()};
function confirmHome(){ // không dùng hộp thoại trình duyệt: bấm 2 lần trong 2 giây để thoát
  const b=$('homeBtn');
  if(b.dataset.armed){delete b.dataset.armed;b.textContent='🏠';return true}
  b.dataset.armed='1';b.textContent='Thoát?';$('say').textContent='Bấm "Thoát?" lần nữa để về màn hình chính';
  setTimeout(()=>{delete b.dataset.armed;b.textContent='🏠'},2000);return false;
}
$('fiftyBtn').onclick=useFifty;
$('soundBtn').onclick=()=>{soundOn=!soundOn;$('soundBtn').textContent=soundOn?'🔊':'🔇';if(soundOn){audio();tone(700,.08)}};
document.addEventListener('keydown',e=>{
  if(!$('startScreen').classList.contains('hidden')||!$('endScreen').classList.contains('hidden')){
    if(e.key==='Enter'){e.preventDefault();begin()}return;
  }
  if(!started)return;
  if(cur&&cur.mode==='input'&&!locked){
    let k=null;if(/^[0-9]$/.test(e.key))k=e.key;else if(e.key==='Backspace')k='del';else if(e.key==='Enter')k='ok';
    if(k){e.preventDefault();pressKey(k);const b=document.querySelector(`#opts .key[data-k="${k}"]`);if(b){b.classList.add('press');setTimeout(()=>b.classList.remove('press'),110)}}
    return;
  }
  const map={'1':0,'2':1,'3':2,'4':3,a:0,b:1,c:2,d:3};
  const k=e.key.toLowerCase();
  if(k in map&&!locked){const p=map[k];const btn=$('opts').children[p];if(btn&&!btn.classList.contains('gone')){e.preventDefault();choose(p)}}
  else if((e.key==='Enter'||e.key===' ')&&locked){e.preventDefault();goNext()}
});
buildCatChips();
</script>