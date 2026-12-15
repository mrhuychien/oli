/* ---------- Hình vẽ bổ sung cho lớp 1 – 2 (Oli) ---------- */
const EMO=(e,x,y,s)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central">${e}</text>`;
const PAL=['#f97316','#3b82f6','#22c55e','#ec4899','#8b5cf6','#eab308','#14b8a6'];
const GREEN='#22c55e',RED='#ef4444';
function shape2d(t,cx,cy,r,col){
  const st=`fill="${col}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;
  switch(t){
    case 'sq':return `<rect x="${cx-r*.82}" y="${cy-r*.82}" width="${r*1.64}" height="${r*1.64}" ${st}/>`;
    case 'ci':return `<circle cx="${cx}" cy="${cy}" r="${r*.9}" ${st}/>`;
    case 'tri':return `<polygon points="${cx},${cy-r*.9} ${cx+r*.95},${cy+r*.78} ${cx-r*.95},${cy+r*.78}" ${st}/>`;
    case 'tri2':return `<polygon points="${cx-r*.9},${cy-r*.8} ${cx+r*.95},${cy+r*.78} ${cx-r*.9},${cy+r*.78}" ${st}/>`;
    case 'rect':return `<rect x="${cx-r*1.05}" y="${cy-r*.6}" width="${r*2.1}" height="${r*1.2}" ${st}/>`;
    case 'rect2':return `<rect x="${cx-r*.55}" y="${cy-r*.95}" width="${r*1.1}" height="${r*1.9}" ${st}/>`;
    case 'quad':return `<polygon points="${cx-r*.55},${cy-r*.75} ${cx+r*.95},${cy-r*.45} ${cx+r*.6},${cy+r*.8} ${cx-r*.95},${cy+r*.55}" ${st}/>`;
    case 'quad2':return `<polygon points="${cx-r*.9},${cy-r*.6} ${cx+r*.5},${cy-r*.8} ${cx+r*.95},${cy+r*.7} ${cx-r*.4},${cy+r*.75}" ${st}/>`;
    case 'penta':{let p='';for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;p+=`${cx+r*.92*Math.cos(a)},${cy+r*.92*Math.sin(a)} `}return `<polygon points="${p}" ${st}/>`}
    case 'ov':return `<ellipse cx="${cx}" cy="${cy}" rx="${r*1.05}" ry="${r*.62}" ${st}/>`;
  }
  return '';
}
function line2d(t,x,y,w,h){
  const st=`fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"`;
  const dot=(a,b)=>`<circle cx="${a}" cy="${b}" r="4.5" fill="${ACC}" stroke="${INK}" stroke-width="1.5"/>`;
  switch(t){
    case 'seg':return `<line x1="${x+10}" y1="${y+h*.7}" x2="${x+w-10}" y2="${y+h*.3}" ${st}/>`+dot(x+10,y+h*.7)+dot(x+w-10,y+h*.3);
    case 'line':return `<line x1="${x+2}" y1="${y+h*.68}" x2="${x+w-2}" y2="${y+h*.32}" ${st}/>`;
    case 'curve':return `<path d="M${x+8},${y+h*.7} C${x+w*.3},${y-h*.1} ${x+w*.6},${y+h*1.1} ${x+w-8},${y+h*.3}" ${st}/>`;
    case 'curve2':return `<path d="M${x+8},${y+h*.55} Q${x+w*.5},${y-h*.25} ${x+w-8},${y+h*.55}" ${st}/>`;
    case 'zig':{const p=[[x+8,y+h*.75],[x+w*.33,y+h*.2],[x+w*.62,y+h*.8],[x+w-8,y+h*.3]];return `<polyline points="${p.map(q=>q.join(',')).join(' ')}" ${st}/>`+p.map(q=>dot(q[0],q[1])).join('')}
    case 'zig2':{const p=[[x+8,y+h*.3],[x+w*.5,y+h*.8],[x+w-8,y+h*.25]];return `<polyline points="${p.map(q=>q.join(',')).join(' ')}" ${st}/>`+p.map(q=>dot(q[0],q[1])).join('')}
  }
  return '';
}
function tallyMarks(n,x,y){let s='';for(let i=0;i<n;i++){const g=Math.floor(i/5),k=i%5,gx=x+g*46;
  if(k<4)s+=`<line x1="${gx+k*8}" y1="${y}" x2="${gx+k*8}" y2="${y+22}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  else s+=`<line x1="${gx-5}" y1="${y+19}" x2="${gx+29}" y2="${y+3}" stroke="${ACC}" stroke-width="3" stroke-linecap="round"/>`}return s}
const NOTE_COL={100:'#86efac',200:'#fdba74',500:'#f9a8d4',1000:'#93c5fd'};
function renderNhi(v){
  switch(v.k){
  case 'objs':{ /* {e,n,cols,cross} đếm vật; cross = số vật bị gạch (phép trừ) */
    const cols=v.cols||5,n=v.n,s=v.s||44,rows=Math.max(1,Math.ceil(n/cols)),W=Math.min(n||1,cols)*s+20,H=rows*s+12;let o='';
    if(!n)return SV(120,64,`<rect x="6" y="6" width="108" height="52" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>`);
    for(let i=0;i<n;i++){const x=10+(i%cols+.5)*s,y=6+(Math.floor(i/cols)+.5)*s;o+=EMO(v.e,x,y,s*.72);
      if(v.cross&&i>=n-v.cross)o+=`<line x1="${x-s*.36}" y1="${y+s*.36}" x2="${x+s*.36}" y2="${y-s*.36}" stroke="${RED}" stroke-width="4.5" stroke-linecap="round"/>`}
    return SV(W,H,o);}
  case 'objs2':{ /* {a:{e,n},b:{e,n},op,la,lb} hai nhóm vật cạnh nhau */
    const s=36,cols=5,box=g=>{const n=g.n,w=Math.max(Math.min(n,cols),2)*s+16,h=Math.max(1,Math.ceil(n/cols))*s+12;return{w,h,n,e:g.e}};
    const A=box(v.a),B=box(v.b),gap=v.op?44:22,H=Math.max(A.h,B.h)+(v.la?26:0)+8,W=A.w+B.w+gap+12;let o='';
    const draw=(g,x0,col,lab)=>{const y0=4+(H-8-(v.la?26:0)-g.h)/2;let q=`<rect x="${x0}" y="${y0}" width="${g.w}" height="${g.h}" rx="14" fill="${col}" stroke="#cbd5e1" stroke-width="2"/>`;
      for(let i=0;i<g.n;i++)q+=EMO(g.e,x0+8+(i%cols+.5)*s,y0+6+(Math.floor(i/cols)+.5)*s,s*.74);
      if(lab)q+=T(x0+g.w/2,H-12,esc(lab),`font-size="15" font-weight="800" fill="${INK}"`);return q};
    o+=draw(A,6,'#fff7ed',v.la)+draw(B,6+A.w+gap,'#eff6ff',v.lb);
    if(v.op)o+=T(6+A.w+gap/2,(H-(v.la?26:0))/2,v.op,`font-size="30" font-weight="800" fill="${ACC}"`);
    return SV(W,H,o);}
  case 'tf':{ /* {n,n2} khung mười chấm: n chấm cam, n2 chấm xanh */
    const c=30,tot=(v.n||0)+(v.n2||0),fr=tot>10?2:1,W=fr*(5*c+10)+10,H=2*c+12;let o='';
    for(let f=0;f<fr;f++){const x0=8+f*(5*c+12);
      for(let i=0;i<10;i++){const x=x0+(i%5)*c,y=6+Math.floor(i/5)*c,id=f*10+i;
        o+=`<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
        if(id<tot)o+=`<circle cx="${x+c/2}" cy="${y+c/2}" r="${c*.34}" fill="${id<v.n?ACC:BLUE}"/>`}}
    return SV(W,H,o);}
  case 'nl':{ /* {from,to,step,hide:[],mark:[],jump:[a,b],q:[]} tia số */
    const st=v.step||1,n=Math.round((v.to-v.from)/st),u=Math.min(34,290/n),X=22,Y=58,W=X*2+n*u+14;let o='';
    o+=`<line x1="${X-8}" y1="${Y}" x2="${W-8}" y2="${Y}" stroke="${INK}" stroke-width="3"/><polygon points="${W-4},${Y} ${W-14},${Y-6} ${W-14},${Y+6}" fill="${INK}"/>`;
    for(let i=0;i<=n;i++){const val=v.from+i*st,x=X+i*u,hid=(v.hide||[]).includes(val),isq=(v.q||[]).includes(val),mk=(v.mark||[]).includes(val);
      o+=`<line x1="${x}" y1="${Y-7}" x2="${x}" y2="${Y+7}" stroke="${INK}" stroke-width="2.5"/>`;
      if(mk)o+=`<circle cx="${x}" cy="${Y}" r="6" fill="${ACC}" stroke="${INK}" stroke-width="1.5"/>`;
      if(isq)o+=`<rect x="${x-11}" y="${Y+12}" width="22" height="22" rx="6" fill="#fff7ed" stroke="${ACC}" stroke-width="2"/>`+T(x,Y+24,'?',`font-size="15" font-weight="800" fill="${ACC}"`);
      else if(!hid)o+=T(x,Y+23,val,`font-size="${n>12?11:14}" font-weight="800" fill="${mk?ACC:INK}"`)}
    if(v.jump){const a=X+(v.jump[0]-v.from)/st*u,b=X+(v.jump[1]-v.from)/st*u,m=(a+b)/2,d=v.jump[1]-v.jump[0];
      o+=`<path d="M${a},${Y-10} Q${m},${Y-52} ${b},${Y-10}" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-dasharray="6 4"/>`+T(m,Y-40,(d>0?'+':'−')+Math.abs(d),`font-size="15" font-weight="800" fill="${BLUE}"`)}
    return SV(W,92,o);}
  case 'shapes':{ /* {items:[sq,ci,tri,rect,quad…],num} dãy hình phẳng */
    const c=74,n=v.items.length,num=v.num!==false&&n>1,H=c+(num?22:4);let o='';
    v.items.forEach((t,i)=>{o+=shape2d(t,8+i*c+c/2,6+c/2,c*.4,(v.cols&&v.cols[i])||PAL[(i+(v.c0||0))%PAL.length]);
      if(num)o+=T(8+i*c+c/2,c+12,v.names?esc(v.names[i]):`Hình ${i+1}`,`font-size="${v.names?11.5:13}" font-weight="800" fill="${INK}"`)});
    return SV(16+n*c,H,o);}
  case 'shapebag':{ /* {items:[…]} nhiều hình xếp lưới để đếm */
    const c=58,cols=Math.min(5,v.items.length),rows=Math.ceil(v.items.length/cols);let o='';
    v.items.forEach((t,i)=>{o+=shape2d(t,8+(i%cols)*c+c/2,6+Math.floor(i/cols)*c+c/2,c*.36,PAL[(i*3+(v.c0||0))%PAL.length])});
    return SV(16+cols*c,12+rows*c,o);}
  case 'geos':{ /* {items:[seg,line,curve,zig…]} đoạn thẳng, đường thẳng, đường cong, đường gấp khúc */
    const c=84,n=v.items.length;let o='';
    v.items.forEach((t,i)=>{o+=`<rect x="${6+i*c}" y="4" width="${c-6}" height="62" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>`+line2d(t,8+i*c,8,c-10,54)+T(6+i*c+(c-6)/2,80,v.names?esc(v.names[i]):`Hình ${i+1}`,`font-size="${v.names?11.5:13}" font-weight="800" fill="${INK}"`)});
    return SV(12+n*c,90,o);}
  case 'pts':{ /* {pts:[[x,y,'A']…],segs:[[i,j]…]} các điểm và đoạn thẳng trên lưới 300×150 */
    let o='';(v.segs||[]).forEach(s=>{const a=v.pts[s[0]],b=v.pts[s[1]];o+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`});
    v.pts.forEach(p=>{o+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${ACC}" stroke="${INK}" stroke-width="1.5"/>`+T(p[0]+(p[3]||0),p[1]-15,p[2],`font-size="16" font-weight="800" fill="${INK}"`)});
    return SV(300,v.h||150,o);}
  case 'pv':{ /* {h,t,o} trăm – chục – đơn vị bằng tấm, thanh, khối */
    const H=v.h||0,Tn=v.t||0,O=v.o||0,u=H>5?4.4:6,full=10*u,top=8,hc=Math.min(H,5),hr=Math.ceil(H/5)||0;let o='',x=8;
    for(let i=0;i<H;i++){const hx=8+(i%5)*(full+6),y=top+Math.floor(i/5)*(full+6);o+=`<rect x="${hx}" y="${y}" width="${full}" height="${full}" fill="#bfdbfe" stroke="${INK}" stroke-width="1.8"/>`;
      for(let k=1;k<10;k++)o+=`<line x1="${hx+k*u}" y1="${y}" x2="${hx+k*u}" y2="${y+full}" stroke="#60a5fa" stroke-width=".7"/><line x1="${hx}" y1="${y+k*u}" x2="${hx+full}" y2="${y+k*u}" stroke="#60a5fa" stroke-width=".7"/>`}
    if(H)x=8+hc*(full+6)+10;
    const bh=Math.max(hr,1)*(full+6)-6,tu=6,tfull=60,ty=top+Math.max(0,bh-tfull);
    for(let i=0;i<Tn;i++){o+=`<rect x="${x}" y="${ty}" width="${tu+3}" height="${tfull}" fill="#fed7aa" stroke="${INK}" stroke-width="1.8"/>`;
      for(let k=1;k<10;k++)o+=`<line x1="${x}" y1="${ty+k*tu}" x2="${x+tu+3}" y2="${ty+k*tu}" stroke="#fb923c" stroke-width=".8"/>`;x+=tu+9}
    if(Tn)x+=10;
    for(let i=0;i<O;i++){const cx=x+(i%3)*14,cy=ty+tfull-10-Math.floor(i/3)*14;o+=`<rect x="${cx}" y="${cy}" width="10" height="10" fill="#bbf7d0" stroke="${INK}" stroke-width="1.6"/>`}
    if(O)x+=Math.min(O,3)*14;
    const Hh=top+Math.max(bh,tfull)+(v.cap===false?10:30);
    return SV(Math.max(x+8,90),Hh,o+(v.cap===false?'':T((x+8)/2,Hh-12,[H?H+' trăm':'',Tn||H?Tn+' chục':'',O+' đơn vị'].filter(Boolean).join(' · '),`font-size="13" font-weight="800" fill="#475569"`)));}
  case 'ruler':{ /* {len,max,e} thước xăng-ti-mét đo một vật */
    const max=v.max||Math.max(10,v.len+2),u=Math.min(26,300/max),X=16,W=X*2+max*u,y0=52;let o='';
    const col=v.col||'#fde047';
    o+=`<rect x="${X}" y="14" width="${v.len*u}" height="18" rx="5" fill="${col}" stroke="${INK}" stroke-width="2"/>`;
    if(v.e)o+=EMO(v.e,X+v.len*u/2,23,20);
    o+=`<line x1="${X}" y1="10" x2="${X}" y2="${y0}" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="${X+v.len*u}" y1="10" x2="${X+v.len*u}" y2="${y0}" stroke="#94a3b8" stroke-dasharray="4 3"/>`;
    o+=`<rect x="${X-10}" y="${y0}" width="${max*u+20}" height="40" rx="6" fill="#fef9c3" stroke="${INK}" stroke-width="2"/>`;
    for(let i=0;i<=max;i++){const x=X+i*u;o+=`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0+13}" stroke="${INK}" stroke-width="2"/>`+T(x,y0+26,i,`font-size="${max>12?10:12}" font-weight="800" fill="${INK}"`);
      if(i<max)o+=`<line x1="${x+u/2}" y1="${y0}" x2="${x+u/2}" y2="${y0+7}" stroke="${INK}" stroke-width="1"/>`}
    o+=`<text x="${X+max*u+4}" y="${y0+36}" font-size="10" font-weight="800" fill="#b45309" text-anchor="end">cm</text>`;
    return SV(W,100,o);}
  case 'len':{ /* {items:[[nhãn,độ dài,màu]…],num} so sánh dài – ngắn */
    const u=v.u||18,X=124,rowH=36,maxL=Math.max(...v.items.map(i=>i[1])),W=X+maxL*u+(v.num?52:16);let o='';
    v.items.forEach((it,i)=>{const y=10+i*rowH;o+=`<text x="${X-8}" y="${y+12}" text-anchor="end" dominant-baseline="middle" font-size="13.5" font-weight="800" fill="${INK}">${esc(it[0])}</text>`+
      `<rect x="${X}" y="${y}" width="${it[1]*u}" height="22" rx="7" fill="${it[2]||PAL[i%PAL.length]}" stroke="${INK}" stroke-width="2"/>`+(v.num?`<text x="${X+it[1]*u+8}" y="${y+12}" dominant-baseline="middle" font-size="13" font-weight="800" fill="${BLUE}">${it[1]} ${v.unit||'cm'}</text>`:'')});
    o+=`<line x1="${X}" y1="2" x2="${X}" y2="${10+v.items.length*rowH-6}" stroke="#94a3b8" stroke-dasharray="4 3"/>`;
    return SV(W,10+v.items.length*rowH,o);}
  case 'bal':{ /* {e,ws:[1,2,5]} cân đĩa thăng bằng: vật bên trái, quả cân bên phải */
    let o=`<polygon points="150,150 128,188 172,188" fill="#cbd5e1" stroke="${INK}" stroke-width="2.5"/><rect x="104" y="186" width="92" height="10" rx="5" fill="#94a3b8" stroke="${INK}" stroke-width="2"/>`;
    o+=`<line x1="40" y1="78" x2="260" y2="78" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><line x1="150" y1="78" x2="150" y2="152" stroke="${INK}" stroke-width="5"/><circle cx="150" cy="78" r="7" fill="${ACC}" stroke="${INK}" stroke-width="2"/>`;
    [[60],[240]].forEach(p=>{o+=`<line x1="${p[0]}" y1="78" x2="${p[0]-34}" y2="124" stroke="${INK}" stroke-width="2"/><line x1="${p[0]}" y1="78" x2="${p[0]+34}" y2="124" stroke="${INK}" stroke-width="2"/><path d="M${p[0]-42},124 h84 a42,16 0 0 1 -84,0z" fill="#e2e8f0" stroke="${INK}" stroke-width="2.5"/>`});
    o+=EMO(v.e,60,100,v.es||40);
    const ws=v.ws,ww=30,x0=240-ws.length*ww/2;
    ws.forEach((w,i)=>{const x=x0+i*ww;o+=`<path d="M${x+5},122 l3,-30 h14 l3,30z" fill="#fbbf24" stroke="${INK}" stroke-width="2"/><rect x="${x+10}" y="86" width="10" height="7" rx="2" fill="#f59e0b" stroke="${INK}" stroke-width="1.5"/>`+T(x+15,110,w,`font-size="12" font-weight="800" fill="${INK}"`)});
    return SV(300,200,o)+`<div class="leg">Số trên mỗi quả cân là số ki-lô-gam</div>`;}
  case 'scale':{ /* {kg,max,e} cân đồng hồ */
    const max=v.max||10,cx=110,cy=128,r=58;let o='';
    o+=`<rect x="52" y="60" width="116" height="12" rx="6" fill="#cbd5e1" stroke="${INK}" stroke-width="2.5"/><rect x="100" y="70" width="20" height="14" fill="#94a3b8" stroke="${INK}" stroke-width="2"/>`+EMO(v.e||'🍉',110,36,44);
    o+=`<rect x="38" y="84" width="144" height="112" rx="22" fill="#fecaca" stroke="${INK}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy+12}" r="${r-8}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
    const c2=cy+12,rr=r-8,ang=k=>(-135+k/max*270)*Math.PI/180;
    for(let k=0;k<=max;k++){const a=ang(k);o+=`<line x1="${cx+rr*Math.sin(a)}" y1="${c2-rr*Math.cos(a)}" x2="${cx+(rr-7)*Math.sin(a)}" y2="${c2-(rr-7)*Math.cos(a)}" stroke="${INK}" stroke-width="2"/>`+T(cx+(rr-17)*Math.sin(a),c2-(rr-17)*Math.cos(a),k,`font-size="11" font-weight="800" fill="${INK}"`)}
    const a=ang(v.kg);o+=`<line x1="${cx}" y1="${c2}" x2="${cx+(rr-12)*Math.sin(a)}" y2="${c2-(rr-12)*Math.cos(a)}" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${c2}" r="5" fill="${INK}"/>`+T(cx,c2+26,'kg',`font-size="11" font-weight="800" fill="#b91c1c"`);
    return SV(220,204,o);}
  case 'jug':{ /* {ls:[3,5],op} các can, bình ghi số lít */
    const n=v.ls.length,c=78,W=16+n*c+(v.op?(n-1)*14:0);let o='';
    v.ls.forEach((l,i)=>{const x=10+i*(c+(v.op?14:0));o+=`<path d="M${x+14},26 h38 v8 l8,12 v58 a8,8 0 0 1 -8,8 h-38 a8,8 0 0 1 -8,-8 v-58 l8,-12z" fill="#e0f2fe" stroke="${INK}" stroke-width="2.5"/><rect x="${x+22}" y="16" width="22" height="11" rx="3" fill="#38bdf8" stroke="${INK}" stroke-width="2"/><path d="M${x+8},66 h54 v38 a8,8 0 0 1 -8,8 h-38 a8,8 0 0 1 -8,-8z" fill="#7dd3fc"/>`+T(x+35,88,l+' l',`font-size="19" font-weight="800" fill="${INK}"`);
      if(v.op&&i<n-1)o+=T(x+c+3,74,v.op,`font-size="26" font-weight="800" fill="${ACC}"`)});
    return SV(W,124,o);}
  case 'cal':{ /* {title,days,start(0=Thứ Hai…6=Chủ nhật),mark:[]} tờ lịch tháng */
    const cw=40,ch=30,X=6,Y=54,rows=Math.ceil((v.start+v.days)/7),W=X*2+7*cw,H=Y+rows*ch+8;let o='';
    o+=`<rect x="${X}" y="4" width="${7*cw}" height="${H-8}" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M${X},30 v-14 a12,12 0 0 1 12,-12 h${7*cw-24} a12,12 0 0 1 12,12 v14z" fill="${RED}" stroke="${INK}" stroke-width="2.5"/>`+T(X+7*cw/2,18,esc(v.title),`font-size="16" font-weight="800" fill="#fff"`);
    ['T2','T3','T4','T5','T6','T7','CN'].forEach((d,i)=>{o+=T(X+i*cw+cw/2,42,d,`font-size="12" font-weight="800" fill="${i>4?RED:'#475569'}"`)});
    for(let d=1;d<=v.days;d++){const p=v.start+d-1,x=X+(p%7)*cw+cw/2,y=Y+Math.floor(p/7)*ch+ch/2-2,mk=(v.mark||[]).includes(d);
      if(mk)o+=`<circle cx="${x}" cy="${y}" r="13" fill="#fed7aa" stroke="${ACC}" stroke-width="2"/>`;
      o+=T(x,y+1,d,`font-size="14" font-weight="800" fill="${p%7>4?RED:INK}"`)}
    return SV(W,H,o)+`<div class="leg">T2 là thứ Hai … T7 là thứ Bảy, CN là Chủ nhật</div>`;}
  case 'leaf':{ /* {thu,ngay,thang} tờ lịch ngày */
    let o=`<rect x="10" y="8" width="140" height="150" rx="14" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M10,44 v-22 a14,14 0 0 1 14,-14 h112 a14,14 0 0 1 14,14 v22z" fill="${RED}" stroke="${INK}" stroke-width="2.5"/>`;
    o+=T(80,27,'THÁNG '+v.thang,`font-size="17" font-weight="800" fill="#fff"`)+T(80,92,v.ngay,`font-size="62" font-weight="800" fill="${INK}"`)+T(80,140,esc(v.thu),`font-size="17" font-weight="800" fill="${BLUE}"`);
    return SV(160,166,o);}
  case 'week':{ /* {today,q} dãy bảy ngày trong tuần */
    const D=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'],cw=47;let o='';
    D.forEach((d,i)=>{const x=4+i*cw,on=i===v.today,isq=i===v.q;o+=`<rect x="${x}" y="6" width="${cw-5}" height="46" rx="10" fill="${on?'#fed7aa':isq?'#fff7ed':'#f1f5f9'}" stroke="${on||isq?ACC:'#cbd5e1'}" stroke-width="${on||isq?2.5:1.5}"/>`+
      (isq?T(x+(cw-5)/2,30,'?',`font-size="20" font-weight="800" fill="${ACC}"`):d.split(' ').map((w,k)=>T(x+(cw-5)/2,21+k*16,w,`font-size="11.5" font-weight="800" fill="${i>4?RED:INK}"`)).join(''))});
    return SV(8+7*cw,58,o)+(v.today!=null?`<div class="leg">Ô màu cam là hôm nay</div>`:'');}
  case 'vert':{ /* {a,b,op,r} đặt tính theo cột */
    const A=String(v.a),B=String(v.b),Rr=v.r==null?'':String(v.r),L=Math.max(A.length,B.length,Rr.length),cw=26,X=58,W=X+L*cw+16;let o='';
    const row=(s,y,col)=>{let q='';for(let i=0;i<s.length;i++)q+=T(X+(L-s.length+i)*cw+cw/2,y,s[i],`font-size="28" font-weight="800" fill="${col||INK}"`);return q};
    o+=row(A,26)+row(B,62)+T(30,44,v.op,`font-size="26" font-weight="800" fill="${ACC}"`)+`<line x1="18" y1="84" x2="${W-8}" y2="84" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`+(Rr?row(Rr,110,Rr==='?'?ACC:GREEN):'');
    return SV(W,128,o);}
  case 'money':{ /* {notes:[100,200,500,1000],op} tờ tiền Việt Nam (vẽ giản lược) */
    const n=v.notes.length,cw=96,gap=v.op?20:8,W=10+n*cw+(n-1)*gap;let o='';
    v.notes.forEach((val,i)=>{const x=6+i*(cw+gap);o+=`<rect x="${x}" y="8" width="${cw}" height="48" rx="7" fill="${NOTE_COL[val]||'#e9d5ff'}" stroke="${INK}" stroke-width="2.2"/><rect x="${x+5}" y="13" width="${cw-10}" height="38" rx="4" fill="none" stroke="rgba(30,27,75,.35)" stroke-width="1.2" stroke-dasharray="3 3"/>`+
      T(x+cw/2,28,val,`font-size="20" font-weight="800" fill="${INK}"`)+T(x+cw/2,45,'đồng',`font-size="11" font-weight="800" fill="${INK}"`);
      if(v.op&&i<n-1)o+=T(x+cw+gap/2,32,v.op,`font-size="22" font-weight="800" fill="${ACC}"`)});
    return SV(W,64,o);}
  case 'tally':{ /* {title,rows:[[nhãn,số]…]} bảng kiểm đếm */
    const rowH=34,maxN=Math.max(...v.rows.map(r=>r[1])),W=118+Math.ceil(maxN/5)*46+12;let o='';
    v.rows.forEach((r,i)=>{const y=6+i*rowH;o+=`<rect x="4" y="${y}" width="${W-8}" height="${rowH-4}" rx="8" fill="${i%2?'#f8fafc':'#fff7ed'}" stroke="#e2e8f0"/>`+`<text x="14" y="${y+rowH/2-1}" dominant-baseline="middle" font-size="14" font-weight="800" fill="${INK}">${esc(r[0])}</text>`+tallyMarks(r[1],122,y+4)});
    return (v.title?`<div class="vt">${esc(v.title)}</div>`:'')+SV(W,8+v.rows.length*rowH,o)+`<div class="leg">Mỗi vạch là 1; cứ 5 vạch thì gạch chéo thành một bó</div>`;}
  case 'pos':{ /* {mode:'row'|'col',items:[emoji…]} vị trí trái – phải – giữa, trên – dưới */
    const n=v.items.length;let o='';
    if(v.mode==='col'){const ch=56;v.items.forEach((e,i)=>{const y=6+i*ch;o+=`<rect x="20" y="${y+ch-10}" width="140" height="8" rx="4" fill="#d6a56a" stroke="${INK}" stroke-width="1.8"/>`+EMO(e,90,y+ch/2-6,38)});
      o+=`<rect x="14" y="2" width="8" height="${n*ch+6}" fill="#b07a3e" stroke="${INK}" stroke-width="1.8"/><rect x="158" y="2" width="8" height="${n*ch+6}" fill="#b07a3e" stroke="${INK}" stroke-width="1.8"/>`;return SV(180,n*ch+12,o)}
    const cw=76;v.items.forEach((e,i)=>{o+=EMO(e,12+i*cw+cw/2,36,46)});o+=`<line x1="6" y1="66" x2="${18+n*cw}" y2="66" stroke="#84cc16" stroke-width="6" stroke-linecap="round"/>`;
    return SV(24+n*cw,74,o);}
  case 'groups':{ /* {g,n,e} g nhóm, mỗi nhóm n vật (phép nhân, phép chia) */
    const per=v.n,cols=per>4?Math.ceil(per/2):per,rws=Math.ceil(per/cols),s=32,gw=Math.max(cols*s+18,54),gh=rws*s+18,maxRow=v.g>5?Math.ceil(v.g/2):v.g,R=Math.ceil(v.g/maxRow),W=10+maxRow*(gw+8);let o='';
    for(let g=0;g<v.g;g++){const x=8+(g%maxRow)*(gw+8),y=6+Math.floor(g/maxRow)*(gh+8);o+=`<rect x="${x}" y="${y}" width="${gw}" height="${gh}" rx="14" fill="#fff7ed" stroke="${ACC}" stroke-width="2"/>`;
      for(let i=0;i<per;i++)o+=EMO(v.e,x+(gw-cols*s)/2+(i%cols+.5)*s,y+9+(Math.floor(i/cols)+.5)*s,s*.8)}
    return SV(W,8+R*(gh+8),o);}
  case 'bond':{ /* {w,a,b} sơ đồ tách – gộp số ("mấy và mấy") */
    const cir=(x,y,t,col)=>`<circle cx="${x}" cy="${y}" r="26" fill="${t==='?'?'#fff7ed':col}" stroke="${t==='?'?ACC:INK}" stroke-width="2.5"/>`+T(x,y+1,t,`font-size="26" font-weight="800" fill="${t==='?'?ACC:INK}"`);
    return SV(200,150,`<line x1="100" y1="40" x2="50" y2="110" stroke="${INK}" stroke-width="3"/><line x1="100" y1="40" x2="150" y2="110" stroke="${INK}" stroke-width="3"/>`+cir(100,36,v.w,'#fde68a')+cir(50,112,v.a,'#bfdbfe')+cir(150,112,v.b,'#bbf7d0'));}
  case 'row':{ /* {nums:[…,'?',…]} dãy ô số có ô trống */
    const n=v.nums.length,cw=Math.min(52,300/n);let o='';
    v.nums.forEach((t,i)=>{const q=t==='?';o+=`<rect x="${6+i*cw}" y="6" width="${cw-6}" height="44" rx="10" fill="${q?'#fff7ed':'#eef2ff'}" stroke="${q?ACC:INK}" stroke-width="2.5"/>`+T(6+i*cw+(cw-6)/2,29,t,`font-size="${String(t).length>2?17:22}" font-weight="800" fill="${q?ACC:INK}"`)});
    return SV(12+n*cw,56,o);}
  case 'cmp':{ /* {a,b} hai số và ô tròn chờ điền dấu */
    return SV(230,70,T(52,36,v.a,`font-size="34" font-weight="800" fill="${INK}"`)+`<circle cx="115" cy="35" r="24" fill="#fff7ed" stroke="${ACC}" stroke-width="3" stroke-dasharray="6 5"/>`+T(115,36,'?',`font-size="24" font-weight="800" fill="${ACC}"`)+T(178,36,v.b,`font-size="34" font-weight="800" fill="${INK}"`));}
  case 'bags':{ /* {items:[🔴,🔵…]} hộp/túi đựng bóng (chắc chắn – có thể – không thể) */
    const n=v.items.length,cols=Math.min(n,5),rows=Math.ceil(n/cols),s=36,W=cols*s+44,H=rows*s+40;let o=`<path d="M8,18 h${W-16} l-10,${H-26} a10,10 0 0 1 -10,8 h${-(W-56)} a10,10 0 0 1 -10,-8z" fill="#fef3c7" stroke="${INK}" stroke-width="2.5"/>`;
    v.items.forEach((e,i)=>{o+=EMO(e,22+(i%cols+.5)*s,24+(Math.floor(i/cols)+.5)*s,s*.76)});
    return SV(W,H,o);}
  }
  return null;
}
