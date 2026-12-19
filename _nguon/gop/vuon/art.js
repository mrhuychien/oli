/* Tranh Vườn trí nhớ. Hình trang trí dùng lại ở thẻ môn và bộ sưu tập. */
window.GardenArt=(()=>{
  'use strict';
  const navy='#273c5b', cream='#fff6d6', white='#fff', orange='#ff9826', yellow='#ffcf36';
  const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const clamp=(n,max)=>Number.isInteger(n)?Math.max(0,Math.min(n,max)):0;
  const p=(color,d)=>`<path fill="${color}" d="${d}"/>`;
  const line=(color,d,w=3)=>`<path fill="none" stroke="${color}" stroke-width="${w}" d="${d}"/>`;
  const oval=(color,x,y,w,h=w)=>`<ellipse fill="${color}" cx="${x}" cy="${y}" rx="${w}" ry="${h}"/>`;
  const at=(x,y,body,scale=1,a=0)=>`<g transform="translate(${x} ${y}) scale(${scale}) rotate(${a})">${body}</g>`;
  const mirror=(body,width=0)=>body+`<g transform="translate(${width} 0) scale(-1 1)">${body}</g>`;
  const motion=(name,body)=>`<g class="gr-${name}">${body}</g>`;
  const svg=(cls,w,h,body)=>`<svg class="gr-${cls}" aria-hidden="true" focusable="false" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  const sparkle=p('#fffbd7','M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10');
  const eyes=mirror(oval(navy,8,0,2.6,3.6)+oval(white,7.3,-1.5,.9));
  const smile=eyes+line(navy,'M-3 4Q0 8 3 4',2)+mirror(oval('#ff9781',13,4,3,2));
  // Các bạn nhỏ trong vườn. Hình đặt ở tâm khung vuông 72 đơn vị.
  const antenna=mirror(line(navy,'M4-13Q6-26 14-27',2.6)+oval(navy,14,-27,3.5));
  const friends=[
    // Bọ rùa
    antenna+mirror(line(navy,'M10 20L16 27M19 4L28-2M20 14L30 17',4))+
      oval(navy,0,8,24,23)+oval('#405b7d',0,-9,18,16)+
      mirror(p('#cb365e','M0-1C17-14 36 10 20 25Q8 36 2 18Z')+
        p('#ff5860','M1-1C14-12 35 6 19 21Q8 30 3 16Z')+oval(navy,11,4,4.5)+oval(navy,16,15,4)+oval('#ff9994',17,0,2))+
      at(0,-11,oval(cream,0,1,14,10)+at(0,-1,smile,.82)),
    // Ong mật
    mirror(p('#76daf0','M4-6C6-42 38-37 28-17Q24-9 7-4')+p('#defaff','M5-10C11-39 35-32 25-18Q20-12 5-10'))+
      p(navy,'M19 3L34 9L19 13')+oval('#ec8f13',-3,7,27,21)+oval(yellow,-3,4,27,20)+
      p(navy,'M3-15Q14-1 4 23L11 21Q20 8 13-12ZM18-8Q22 1 17 18Q26 10 23-1Z')+
      at(-10,-1,antenna,.84)+oval('#ffdd54',-12,3,18,17)+at(-12,3,smile,.94)+line(cream,'M-25-4L-20-8',3),
    // Bướm tím
    antenna+mirror(p('#6847d7','M2-4C26-47 48-14 24 4C41 23 13 42 3 15Z')+
      p('#aa7dff','M4 1Q12-19 23-20C34-22 33-7 22 1L5 6Z')+
      p('#fa8ec3','M6 8C33-4 34 21 19 23Q9 25 6 8')+
      oval('#eddbff',22,-11,5)+oval('#ffde7d',19,14,4)+oval(white,14,-4,2))+
      oval(navy,0,9,5,15)+oval(navy,0,-5,10)+at(0,-5,oval(cream,0,0,8,7)+at(0,-1,smile,.55)),
    // Chim xanh
    mirror(line('#de7429','M7 20V27L11 30M7 27L4 30',3))+
      p('#197ad5','M10 10Q24 0 32 5L24 11L33 13Q23 24 10 23')+
      p('#2da6ee','M-11-17Q-14-26-6-31L-1-24L6-29L8-15')+
      oval('#137dd4',-3,3,25,24)+oval('#48caff',-3,0,25,23)+
      oval('#dcfbff',-9,6,18,16)+at(-10,0,eyes)+
      p(orange,'M-17 5L-10 2L-3 5L-10 10Z')+p(yellow,'M-17 5L-10 2L-3 5Z')+
      p('#2388de','M5 6Q21-2 25 15C13 24 3 18 5 6')+line('#92eaff','M11 9L17 11',3),
    // Thỏ trắng
    mirror(at(12,-13,oval('#b6d5ed',0,0,9,20)+oval(white,-1,-1,8,19)+oval('#ffb4c3',-1,-3,4,13),1,13))+
      oval('#b6d5ed',0,10,26,21)+oval(white,0,7,25,21)+at(0,6,eyes,1.32)+
      mirror(oval('#ffb4c3',16,13,5,3)+line(navy,'M0 13Q3 18 6 14',1.8))+
      p('#f17e95','M-3 10Q0 8 3 10Q1 16-3 10'),
    // Cáo nhỏ
    mirror(p('#e77e2e','M8-17Q22-34 28-29Q33-26 26-4L10 1')+
      p('#783b47','M14-15L24-25Q27-21 22-8')+
      p(orange,'M0-19Q23-21 31 9Q25 28 0 29Z')+
      p(cream,'M0 12Q8 1 31 6Q28 26 0 29Z')+oval('#ffb297',17,15,4,2.2))+
      at(0,2,eyes,1.45)+line(navy,'M-4 19Q0 23 4 19',2)+
      p(navy,'M-5 12Q0 8 5 12Q3 17 0 17Q-3 17-5 12')
  ];
  const prize=i=>svg('prize',72,72,at(36,36,friends[clamp(i,5)]));
  // Chồi, lá, nụ, hoa và quả của năm luống cây.
  const blooms=[
    ['#dd3d5b','#ff6970','#ffb093'], ['#ec8a15','#ffd646','#fff6a4'], ['#724acc','#a483ff','#d7bcff'],
    ['#de4185','#ff80b9','#ffbfdd'], ['#1f79d0','#4bc9ff','#baf4ff']
  ];
  const leaf=p('#097e54','M0 0C-22 8-37-5-37-24C-16-27-1-17 0 0Z')+
    p('#28ba53','M0-2C-23 1-32-10-37-24C-17-27-3-20 0-2Z')+
    p('#91ed53','M-2-4Q-13-18-37-24Q-8-29-2-4')+line('#cff994','M-30-22L-24-20',2.6);
  const leaves=(y,size)=>at(0,y,at(1,0,leaf,size,4)+`<g transform="scale(-1 1)">${at(0,-6,leaf,size,-5)}</g>`);
  const soil=oval('#925335',0,4,36,10)+oval('#c78149',0,1,36,10)+oval('#9c5737',0,1,24,6)+
    oval('#f5b970',-24,-2,4,1.8)+oval('#f5b970',15,7,3,1.4)+oval('#edac64',26,1,2.5,1.5)+oval('#b77346',-8,3,3,1.6);
  function top(stage,kind){
    const [dark,light,glint]=blooms[kind];
    if(stage===3)return p(dark,'M0 12Q-24 9-14-11L-7-8L0-17L8-8L14-11Q24 9 0 12')+
      p(light,'M3 9Q-13 9-9-6L0-17L8-6Q10 5 3 9')+line(glint,'M-4-3L-1-8',3)+
      p('#07965a','M0 15Q-12 14-14 5L-4 8L0 3L5 8L14 5Q13 14 0 15');
    if(stage===4)return range(6,i=>at(0,0,oval(dark,0,-19,11,12)+oval(light,0,-18,11,10)+oval(glint,0,-24,4,2),1,i*60))+
      oval(orange,0,2,16)+oval(kind===1?cream:'#ffdf54',0,0,16)+at(0,-1,smile,.86);
    return at(0,-23,leaf,.48,-6)+line('#935431','M0-19L4-33',4)+
      p(dark,'M0-22C-35-38-37 10-17 25Q-10 31 0 28Q11 31 17 25C37 10 35-38 0-22Z')+
      p(light,'M0-22C-36-38-34 13-16 20Q-7 25 0 22Q8 26 16 19C33 6 32-36 0-22Z')+
      line(glint,'M-21-10Q-19-17-12-17',5)+oval(glint,-22,-3,2.5)+at(0,1,smile,1.26)+at(31,-22,sparkle,.83);
  }
  function growth(stage,kind){
    if(!stage)return '';
    if(stage===1)return line('#148e56','M0 1Q2-6 0-13',6)+leaves(-9,.69);
    if(stage===2)return line('#148e56','M0 0Q-4-17 0-27',7)+leaves(-24,.68)+leaves(-2,.87);
    const y=stage===3?-45:-50;
    return line('#0e8956',`M0 0Q-5-18 0 ${y}`,8)+line('#74d036',`M-2-1Q-7-18 -2 ${y}`,3)+
      leaves(-4,1)+at(0,y,top(stage,kind));
  }
  // Đồi xanh, Vịnh biển, Hoàng hôn và Đêm sao.
  const themes=[
    ['#72d7ff','#ddfcff','#fff','#85e3c3','#46c795','#acee65','#7ddb54','#41be62','#138d56'],
    ['#3ebfeb','#afffff','#fff','#26c9eb','#5cdabb','#f0f479','#abdd59','#48ba65','#118863'],
    ['#ffa092','#fff09a','#fff7cc','#ffb267','#ef905e','#ffd360','#e9b73d','#db7442','#aa505b'],
    ['#2e3078','#9985ff','#a6a5ef','#555cc3','#574caa','#65d6a0','#46b395','#358585','#1c596e']
  ];
  const cloud=p('currentColor','M-42 0C-60-1-54-21-32-18C-32-44 8-50 15-26Q35-33 38-14C57-18 63 0 45 0Z');
  const sun=range(12,i=>at(0,0,line(yellow,'M0-31V-37',5),1,i*30))+
    oval(orange,0,2,26)+oval('#ffe546',0,0,26)+line(cream,'M-17-10Q-14-16-6-18',4)+at(0,2,smile,1.2);
  const moon=oval('#ffed9f',0,0,30)+oval('#ffd575',-19,-7,5)+oval('#ffd575',7,-18,3)+
    oval('#ffd575',17,13,6)+at(0,1,smile,1.15)+at(26,-17,sparkle,1.2);
  const mill=p('#fff3cd','M-18 0L-11-48H11L18 0Z')+p('#ed6b49','M-20-41L0-61L20-41Z')+
    p('#ba7953','M-6 0V-10A6 6 0 0 1 6-10V0')+
    at(0,-41,motion('spin',range(4,i=>at(0,0,line('#b46640','M0 0V-34',4)+
      p(cream,'M0-10L11-16V-34H0Z'),1,90*i+28)))+oval('#ed6b49',0,0,6)+oval(yellow,0,0,3));
  const lighthouse=p(cream,'M-20 0L-11-70H11L20 0Z')+p('#fc514c','M-17-18L-15-34H15L17-18ZM-13-49L-12-61H12L13-49Z')+
    p('#22779b','M-10-66V-83H10V-66ZM-5 0V-12H5V0Z')+p(yellow,'M-7-67V-81H7V-67Z')+
    line('#22779b','M-16-67H16',5)+p('#fc514c','M-16-82L0-95L16-82Z');
  const balloon=mirror(line('#945347','M6 19L3 31',2)+p('#fc5e5c','M0 23C34 3 22-23 0-23Z')+
    p(cream,'M0 23C14-1 12-23 0-23Z'))+p('#995643','M-7 28H7L5 36H-5Z')+line('#e78330','M-6 28H6',3);
  const pine=(color)=>p(color,'M-14 0L-8-15H-12L-5-29H-9L0-49L9-29H5L12-15H8L14 0Z');
  function sky(t,colors){
    const [, ,mist,far,mid]=colors;
    let detail=at(198,117,mill);
    if(t===1)detail=at(195,118,lighthouse,.97)+line('#9dfff8','M0 98H65M22 106H92M244 110H263M300 104H365M526 112H580M710 100H800',4);
    if(t===2)detail=at(188,42,motion('hover',balloon),1.1)+at(386,59,balloon,.6);
    if(t===3)detail=range(5,i=>at(147+i*24,119,pine(mid),[.9,1.1,1.5,.95,.76][i]));
    return `<g color="${mist}">`+motion('drift',at(21,71,cloud,1.44)+at(280,42,cloud,.72)+
      at(463,82,cloud,1.22)+at(739,52,cloud,1.05))+'</g>'+
      at(620,46,t===3?moon:sun)+
      (t===3?range(24,i=>at((i*83+16)%800,(i*41)%89+6,sparkle,.25+i%4*.22)):
        at(355,27,line('#41809a','M-10-4Q-3-5 0 2Q3-5 10-4',2.6))+at(335,41,line('#41809a','M-7-3Q-2-4 0 1Q2-4 7-3',2.4)))+
      p(far,t===1?'M0 87H800V168H0Z':'M0 88Q88 51 203 110Q313 60 430 115Q550 120 685 73Q745 57 800 98V163H0Z')+
      detail+p(mid,'M0 93Q58 66 137 112Q179 95 236 116Q386 160 523 117Q583 98 647 114Q732 62 800 78V173H0Z');
  }
  const daisy=range(5,i=>at(0,0,oval(cream,0,-5,4),1,i*72))+oval(orange,0,0,4);
  function hedges(light,dark){
    return mirror(p(dark,'M0 0V-147Q39-174 50-132Q75-134 79-103Q98-103 103-83H0Z')+
      p(light,'M0-157Q30-177 43-149Q18-150 0-132Z')+oval('#ff8984',18,-120,6)+oval(yellow,36,-134,4)+at(53,-115,daisy,.92)+
      p(dark,'M0 0V-53Q26-91 61-33Q86-44 109-11Q132-27 156 0Z')+
      p(light,'M0 0V-17Q18-56 46-26Q87-18 92 0Z')+at(26,-40,daisy,1.36)+at(52,-20,daisy)+oval(yellow,92,-9,5),800);
  }
  function pot(kind){
    const [dark,light,glint]=blooms[kind];
    return oval('#283c6024',0,27,49,8)+p('#a45039','M-33 4L-28 24Q-23 35 0 35Q23 35 28 24L33 4Z')+
      p('#df7846','M-31 9L-26 22Q-21 31 0 31Q23 31 25 21L30 9Z')+
      oval('#c15b37',0,6,38,13)+oval('#ffab63',0,2,39,13)+soil+
      oval(dark,0,22,7)+oval(light,0,21,6)+oval(glint,-2,19,2);
  }
  function plant(stage,kind=0){
    const n=clamp(stage,5), k=clamp(kind,4);
    return svg('plant',104,104,at(52,[40,52,57,64,71,72][n],pot(k)+growth(n,k),n>=4 ? .82 : 1));
  }
  let uid=0;
  function scene(stages,season){
    const t=clamp(season,3);
    const colors=themes[t], [skyTop,skyBase,,,,grass,turf,light,dark]=colors;
    const id=`gr-sky-${++uid}`;
    return svg('scene',800,245,
      `<defs><linearGradient id="${id}" x2="0%" y2="100%"><stop stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBase}"/></linearGradient></defs>`+
      p(`url(#${id})`,'M0 0H800V151H0Z')+sky(t,colors)+
      p(grass,'M0 144Q210 106 400 135Q652 101 800 142V245H0Z')+
      p(turf,'M0 179Q189 132 408 163Q615 127 800 168V245H0Z')+
      range(16,i=>at((i*187)%800,167+(i*79)%73,line(grass,'M-7-4L-4 0M0-6L1-2M5 1L8-2',3)))+
      at(0,245,hedges(light,dark))+
      range(5,i=>{
        const stage=clamp(stages?.[i],5);
        return at(118+i*141,[174,187,194,187,174][i],pot(i)+(stage?motion('sway',growth(stage,i)):''),1.28);
      })+
      at(320,69,motion('hover',at(0,0,friends[1],.59,12)))+
      at(682,32,motion('hover',at(0,0,friends[2],.65,-13)))+
      at(415,23,sparkle)+at(107,40,sparkle,1.12)+at(755,73,sparkle,.75));
  }
  return {scene,plant,prize};
})();
