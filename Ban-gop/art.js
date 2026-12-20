/* Biểu tượng Oli dùng chung khung 64 × 64. */
window.oliIcon = (() => {
  const path = (fill, d) => '<path fill="'+fill+'" d="'+d+'"/>';
  const rect = (fill,x,y,w,h,r=4) => '<rect fill="'+fill+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>';
  const dot = (fill,x,y,r) => '<circle fill="'+fill+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const line = (color,d,w=4) => '<path fill="none" stroke="'+color+'" stroke-width="'+w+'" d="'+d+'"/>';
  const turn = (a,g) => '<g transform="rotate('+a+' 32 32)">'+g+'</g>';
  const white='#fff', navy='#284164', mint='#08b58c', green='#71d654', blue='#39adff', sky='#94eaff', royal='#2374df', purple='#9472f7', red='#ff636a', rose='#d83f61', yellow='#ffd448', orange='#ff9d26';
  const shine = line(white,'M14 23Q15 16 23 13',3);
  const star = 'M29 6Q32 1 35 6L42 20L57 22Q63 23 59 28L48 39L50 54Q51 60 45 57L32 50L18 57Q13 60 14 54L16 39L5 28Q1 23 7 22L22 20Z';
  const face = dot(navy,23,35,2.8)+dot(navy,41,35,2.8)+line(navy,'M28 41Q32 46 36 41',2.8);
  const book = rect(royal,3,14,58,42,6)+rect(blue,3,11,58,41,6)+rect(royal,27,47,10,11)+
    path('#dcf5ff','M8 11Q19 5 32 13Q44 5 56 11V46Q44 43 32 50Q19 43 8 46Z')+
    path(white,'M8 11Q19 6 32 13V49Q20 42 8 46Z')+line('#94cbeb','M15 21Q21 20 25 23M15 29Q21 28 25 31M15 37Q21 36 25 39',3)+path(red,'M41 9L49 8V30L45 26L41 30Z');
  const game = path('#6746bd','M23 16H42Q54 16 58 33L61 48Q60 65 46 55L39 46H25L18 55Q3 65 3 47L7 29Q11 16 23 16')+
    path(purple,'M23 12H42Q56 12 58 31L61 45Q60 59 47 49L40 41H24L17 49Q4 60 3 44L7 27Q10 12 23 12')+
    line(white,'M14 29H26M20 23V35',5)+dot(yellow,43,32,4)+dot('#ff97b6',50,24,4)+line('#c2acff','M14 20L19 17H28',2.8);
  const trophy= line(orange,'M17 13H5Q5 34 23 34M46 13H59Q59 34 41 34M32 36V52',6)+
    path(orange,'M14 11H50Q50 43 32 43T14 11')+path(yellow,'M13 9H51Q48 37 32 37T13 9')+rect(yellow,11,6,42,7)+
    path('#fff8df','M32 13L35 19L42 20L37 25L38 31L32 28L26 31L27 25L22 20L29 19Z')+
    rect(orange,21,47,22,6)+rect('#a55a34',15,51,34,10)+rect(yellow,24,53,16,5,2);
  const compass=dot(royal,32,35,28)+dot(blue,32,31,28)+dot(white,32,31,21)+
    path('#f1eeff','M17 46L46 16Q61 30 47 45Q32 59 17 46')+path(red,'M48 14L39 38L25 25Z')+path(navy,'M25 25L39 38L15 48Z')+dot(white,32,31,4);
  const globe=dot(royal,32,34,27)+dot(blue,32,31,27)+path(green,'M6 25Q8 12 22 6L25 13L18 19L23 24L18 30L17 37L10 32ZM32 4Q51 4 58 24L47 27L42 19Q34 22 31 15L37 10ZM23 32L32 31L38 36L47 39L44 46L37 47L34 54L29 53L28 45L20 40Z')+shine;
  const target=dot(rose,29,36,26)+dot(red,29,33,26)+dot(white,29,33,20)+dot(red,29,33,15)+dot(white,29,33,9)+dot(red,29,33,5)+line(navy,'M30 32L54 9')+path('#16bda4','M45 18L45 9L55 1V10L63 11L54 20Z');
  const calc=turn(-9,rect(royal,10,6,44,55,8)+rect(blue,10,2,44,55,8)+rect('#d8faff',15,8,34,14,4)+
    line(navy,'M24 13L26 11V18M31 13Q35 9 35 14L31 18H36M40 11Q46 11 43 15Q47 19 40 18',2)+
    [16,28,40].map(x=>[27,40].map(y=>rect(x===40?yellow:white,x,y,9,10,3)).join('')).join(''));
  const pencil=turn(39,path('#e08f49','M20 43L32 62L44 43Z')+rect(orange,20,10,24,36,2)+rect(yellow,20,10,16,36,2)+rect(red,20,1,24,15,6)+rect('#cff3ff',20,12,24,7,1)+path('#ffde9a','M20 46L32 60L41 46Z')+path(navy,'M27 55H37L32 62Z')+line('#fff9ab','M25 23V38',3));
  const flower=rect(mint,30,24,5,37)+path(green,'M31 57Q10 56 10 39Q28 39 31 57M34 55Q38 35 56 36Q55 54 34 55')+
    [[32,11],[19,19],[20,32],[42,32],[45,19],[32,38]].map(([x,y])=>dot(orange,x,y,10)+dot(yellow,x,y-2,9)).join('')+dot('#fff5bd',32,22,11)+dot(navy,28,20,1.8)+dot(navy,36,20,1.8)+line(navy,'M29 25Q32 28 35 25',2);
  const heart=path(rose,'M32 59Q-6 35 6 16Q17 1 32 16Q47 1 58 16Q70 35 32 59')+path(red,'M32 53Q-6 31 7 14Q18 1 32 16Q46 1 57 14Q70 31 32 53')+line('#ffb6ae','M13 22Q14 15 21 15',4);
  const flask=path('#93ddf5','M21 7H43V26L58 47Q63 60 49 60H15Q2 60 6 47L21 26Z')+path('#e1f9ff','M25 8H39V28L54 49H10L25 28Z')+path(mint,'M19 37Q26 33 32 37T45 37L55 51Q57 56 50 56H14Q7 55 10 50Z')+rect(blue,17,4,30,8)+dot('#acffd2',23,46,4)+dot('#acffd2',37,49,3)+dot(mint,33,28,3)+dot(blue,50,20,3.5);
  const bot=rect(navy,29,7,6,14)+dot(orange,32,6,5)+rect(royal,1,27,62,20,7)+rect('#94b9e4',6,15,52,42,12)+rect('#d5f1ff',6,13,52,39,12)+rect(navy,11,20,42,25,9)+dot(sky,22,32,4)+dot(sky,42,32,4)+line(sky,'M29 36Q32 39 35 36',2);
  const medal=path(blue,'M5 4H23L44 34H24Z')+path(royal,'M41 4H59L38 35H20Z')+dot(orange,32,41,21)+dot(yellow,32,38,21)+dot(orange,32,38,16)+'<g transform="translate(16 22) scale(.5)">'+path('#fff7c4',star)+'</g>';
  const bag=line(navy,'M24 13V9Q24 4 32 4T40 9V12',5)+rect(royal,3,33,58,22,5)+rect('#187bc3',9,10,46,51,12)+rect(blue,9,10,46,45,12)+rect(sky,24,18,16,7,2)+rect('#eb8b20',15,31,34,21,6)+rect(yellow,15,31,34,17,5)+rect(orange,15,35,34,4,1)+rect(white,38,35,4,8,1);
  const chest=rect('#ac4f2a',5,13,54,45,7)+rect(orange,5,10,54,44,8)+rect('#d96027',10,17,44,32,6)+rect('#ff8739',10,15,44,10,3)+rect(yellow,12,10,7,43,3)+rect(yellow,45,10,7,43,3)+rect('#843c2a',5,29,54,5,1)+rect(yellow,23,25,18,17)+dot('#743531',32,32,3.5)+rect('#743531',30,32,4,6,1);
  const chat=path('#5c46cb','M4 33Q4 12 32 12T60 33Q59 53 33 53L17 61L18 51Q4 46 4 33')+path(purple,'M4 28Q4 7 32 7T60 28Q59 48 33 48L17 56L18 46Q4 41 4 28')+
    line(white,'M19 37L25 20L31 37M21 31H29M46 28Q37 24 37 33Q38 40 46 35M46 27V37',3.4);
  const icons={
    book,game,trophy,compass,target,bag,chest,medal, toan:calc,tv:turn(-7,book),ta:chat,dd:heart,tnxh:flower,kh:flask,lsdl:globe,th:bot,cn:bot,
    khoa:flask,tdt:calc,tdm:bot,kns:heart,noi:chat,phon:chat,duan:pencil,tin:globe,tn:compass,thi:medal,
    star:path(orange,star)+'<g transform="translate(0 -3)">'+path(yellow,star)+'</g>',
    xp:turn(8,path(orange,'M28 4H51L36 26H55L20 62L26 38H9Z')+path(yellow,'M26 3H49L33 25H53L20 58L28 34H9Z')+line('#fff3a9','M29 10L19 27',3)),
    gem:path(royal,'M3 24L15 9H49L61 24L32 58Z')+path(blue,'M3 24H61L32 54Z')+path('#1874e3','M43 24H61L32 54Z')+path('#60d2ff','M21 24H43L32 54Z')+path(sky,'M3 24L15 9H49L61 24Z')+path('#3dbbff','M15 9L21 24L32 9L43 24L49 9Z')+path(white,'M9 23L19 17L18 23Z'),
    flame:path('#ff6325','M30 3Q45 9 46 27Q52 21 51 16Q66 37 52 52Q41 65 24 60Q1 54 8 30Q11 22 18 15Q17 24 22 27Q34 19 30 3')+path(orange,'M28 17Q37 23 36 35Q46 33 46 26Q62 53 33 60Q10 59 13 37Q17 46 24 39Q31 31 28 17')+path('#ffde49','M33 33Q47 45 41 54Q34 64 25 56Q18 49 26 43L28 47Q33 44 33 33'),
    shop:rect('#f59d47',8,19,48,39,4)+rect('#ffe393',8,25,48,29,4)+rect('#b76a45',16,33,14,24,3)+rect(sky,35,33,14,15,3)+[0,1,2,3,4].map(i=>path(i%2?'#fff3de':red,'M'+(10+9*i)+' 7h9l'+(i*2-3)+' 15q0 12-11 5v-5Z')).join(''),
    map:turn(-6,path(mint,'M3 15L22 6L42 14L61 6V50L42 58L22 50L3 58Z')+path('#8ce788','M22 6L42 14V58L22 50Z')+line('#fffbd4','M7 43L21 33L33 45L55 29',5)+path(red,'M40 40Q14 14 40 7Q66 14 40 40')+dot(white,40,19,6)),
    an:turn(-6,path('#9148c8','M21 15L55 8V45Q50 59 36 53Q27 41 46 37V23L28 27V52Q21 65 7 57Q-1 44 21 42Z')+path('#c276fc','M21 12L55 5V43Q50 56 36 50Q27 38 46 34V20L28 24V49Q21 62 7 54Q-1 41 21 39Z')),
    mt:turn(-14,path('#f1a656','M53 45Q44 40 40 51Q38 64 19 55Q-6 41 9 19Q22-1 45 9Q69 20 59 42Q57 46 53 45')+path('#ffdd96','M53 42Q42 36 38 47Q35 60 19 51Q-6 39 9 17Q22-1 45 7Q69 18 59 39Q57 43 53 42')+dot(red,16,29,6)+dot(blue,27,16,6)+dot(mint,43,18,6)+dot(white,29,41,5)),
    tc:dot('#c6d4df',32,34,28)+dot('#f0f6ff',32,30,27)+path(navy,'M22 27L32 19L43 27L39 39H25ZM22 5L32 11L42 5Q31 1 22 5M7 19L14 21L10 35L5 34Q4 25 7 19M57 18L50 21L54 35L59 34Q60 25 57 18M11 47L22 44L26 56ZM53 47L42 44L38 56Z')+line(navy,'M32 22V10M22 28L12 25M42 28L52 25M26 36L20 46M38 36L44 46',2),
    tien:dot(orange,32,35,27)+dot(yellow,32,31,27)+dot(orange,32,31,21)+dot('#ffde5c',32,32,19)+face,
    chess:dot('#99f2dd',32,32,29)+path(navy,'M14 53Q13 45 23 37L29 31L19 35Q15 36 12 32L8 26Q7 24 10 21L23 10V4L32 9Q56 11 51 53Z')+
      path('#486189','M32 13Q51 18 45 46H32Q41 39 38 25Z')+dot(white,21,21,3)+rect('#05897b',9,49,46,11,5)+rect('#27c9a2',9,46,46,9,4)+line(white,'M16 49H27',2),
    vl1:rect('#087f5b',12,21,40,38,11)+rect('#12b886',12,17,40,38,11)+line('#087f5b','M23 19V11Q23 5 32 5T41 11V19',5)+rect('#fff3bf',20,32,24,15,5)+line('#087f5b','M20 39H44',3)+dot(yellow,32,39,4),
    cc:rect('#b23f02',8,13,48,46,13)+rect('#f76707',8,8,48,46,13)+line(white,'M22 21L42 41M42 21L22 41',7)+dot('#ffe066',53,12,9)+dot('#fab005',53,12,5),
    ct:rect('#c2255c',9,11,40,49,7)+rect(white,9,7,40,49,7)+rect('#f783ac',9,7,40,11,7)+line('#f1aec7','M17 27H41M17 36H41M17 45H31',3)+turn(38,rect(yellow,37,10,10,36,2)+path(navy,'M37 46L42 57L47 46Z')+rect(red,37,5,10,8,3)),
    settings:line('#95a8ba','M32 9V55M9 32H55M16 16L48 48M16 48L48 16',11)+dot('#95a8ba',32,32,22)+dot(white,32,32,10),
    bear:dot('#a45d37',13,17,11)+dot('#a45d37',51,17,11)+rect('#d68c55',5,12,54,45,21)+dot(navy,21,32,3.2)+dot(navy,43,32,3.2)+dot('#ffdfb1',32,42,10)+rect('#643720',27,36,10,7,4)+line('#643720','M32 40V45',2),
    more:dot(navy,12,32,5)+dot(navy,32,32,5)+dot(navy,52,32,5),
    next:line('currentColor','M12 32H51M35 15L52 32L35 49',7),
    down:line('currentColor','M14 24L32 41L50 24',7),
    right:line('currentColor','M24 14L42 32L24 50',7),
    check:line('currentColor','M12 34L26 48L53 18',8),
    close:line('currentColor','M15 15L49 49M49 15L15 49',6)
  };
  return name => '<svg class="art art-'+name+'" aria-hidden="true" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round">'+(icons[name]||book)+'</svg>';
})();
