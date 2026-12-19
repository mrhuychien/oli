(() => {
  'use strict';
  const {units,lessons}=OliCoding, M=CodeBot, B=OliCodeBook;
  const main=document.querySelector('main'),dialog=document.querySelector('dialog');
  const $=s=>document.querySelector(s);
  const owner=HS.dang().id,key='bk.'+B.k;
  const icons=['→','⌕','↻','?','A','±','✓','↺'];
  const arrows={U:'↑',R:'→',D:'↓',L:'←'};
  const star='<svg class="star" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5L30 17L44 19L34 29L37 43L24 36L11 43L14 29L4 19L18 17Z" fill="#efa016" stroke="#efa016" stroke-width="6" stroke-linejoin="round"/><path d="M24 4L30 16L42 18L33 27L35 39L24 33L13 39L15 27L6 18L18 16Z" fill="#ffdb34" stroke="#ffdb34" stroke-width="4" stroke-linejoin="round"/><path d="M16 20L21 19L24 12" fill="none" stroke="#fff69e" stroke-width="4" stroke-linecap="round"/></svg>';
  const flag='<svg class="flag" viewBox="0 0 50 54" aria-hidden="true"><ellipse cx="21" cy="47" rx="15" ry="4" fill="#00685e" opacity=".22"/><path d="M15 45V7" stroke="#315b76" stroke-width="5" stroke-linecap="round"/><path d="M17 9Q25 3 34 9Q40 12 46 8V28Q39 33 32 28Q22 24 17 29Z" fill="#ff5a63"/><circle cx="15" cy="6" r="4" fill="#ffc421"/><path d="M24 18L28 22L37 15" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const btn=(a,t,c='',opts='')=>`<button type="button" class="${c}" data-act="${a}" ${opts}>${t}</button>`;
  const link=l=>'#bai-'+l.id;
  let state,lesson,free,program,help,mapIndex,cursor,tab,repeat,dir,history,paintMode,brush;
  let run,timer,playing,won,stored=!!HS.ok;
  function sync(){
    if(HS.dang().id!==owner){location.reload();return false}
    const saved=HS.doc(owner,key,{});
    if(stored||!state){
      const s={};
      for(const [id,n] of Object.entries(saved?.s||{}))if([1,2,3].includes(n))s[id]=n;
      state={s,last:saved?.last};
    }
    return true;
  }
  const score=l=>state.s[l.id]||0;
  function profile(){
    const h=HS.dang();
    $('.profile').innerHTML=oliIcon('xp')+OLI.trangThai().xp+' XP <b style="background:'+h.mau+'">'+h.hinh+'</b>';
  }
  function write(k,obj){
    if(HS.dang().id!==owner){location.reload();return}
    try{localStorage.setItem(k,JSON.stringify(obj))}catch{stored=false}
    if(!stored&&$('#save'))$('#save').textContent='Chưa lưu được. Hãy kiểm tra bộ nhớ trình duyệt.';
  }
  function save(){
    const bank={...HS.doc(owner,'codework',{})};
    bank[lesson.id]={m:M.encode(program.m),a:M.encode(program.a),help,...(free?{map:lesson.maps[0]}:{})};
    write('codework',bank);
    if(!free&&sync()){state.last=lesson.id;write(key,state)}
  }
  function roadmap(){
    document.title='Tư duy lập trình · Oli';
    const n=lessons.filter(score).length;
    const from=Math.max(0,lessons.findIndex(l=>l.id===state.last));
    const next=lessons.slice(from).find(l=>!score(l))||lessons.find(l=>!score(l))||lessons[0];
    main.innerHTML=`<section class="hero"><div><span class="tag">KHÁM PHÁ · LỚP 1–5</span>
      <h1>Tư duy lập trình</h1><p>Ghép lệnh đưa rô-bốt Mầm qua ${units.length} hòn đảo.</p>
      <a class="btn primary" href="${link(next)}">${n===lessons.length?'Ôn lại':state.last?'Học tiếp':'Bắt đầu học'} ${oliIcon('next')}</a>
      </div><div class="scene" aria-hidden="true"><div class="island"></div><div class="cloud"></div><img src="bot.svg" alt=""><i>→</i><i>↻</i>${star}</div></section>
      <div class="summary"><h2>Hành trình của em</h2><span>${n}/${lessons.length} bài</span></div>
      <progress max="${lessons.length}" value="${n}" aria-label="Bài đã hoàn thành"></progress>
      <div class="isles">${units.map(([name,info,color],i)=>{
        const rows=lessons.filter(l=>l.u===i);
        return `<section class="unit ${color}"><div class="unitHead"><span class="emblem">${icons[i]}</span>
          <div><span class="tag">ĐẢO ${i+1} · ${rows.filter(score).length}/6 BÀI</span><h2>${name}</h2></div></div>
          <p>${info}</p><div class="nodes">${rows.map(l=>`<a href="${link(l)}" title="${l.title}" aria-label="Bài ${l.idx+1}, ${l.title}, ${score(l)} sao" class="${score(l)?'passed':l===next?'pending':''}"><span>${l.idx+1}</span><small>${star.repeat(score(l))}</small></a>`).join('')}</div>
          <a class="openUnit" href="${link(rows.find(l=>!score(l))||rows[0])}">${rows.find(l=>!score(l))?.title||'Ôn lại đảo này'} ${oliIcon('right')}</a></section>`;
      }).join('')}</div>
      <a class="lablink" href="#xuong"><b>＋</b><span><strong>Xưởng sáng tạo</strong>Vẽ bản đồ và thử chương trình do em tự nghĩ ra.</span>${oliIcon('right')}</a>`;
  }
  const emptyMap='######'+'#...F#'+'#..*.#'+'#....#'+'#S...#'+'######';
  const base=()=>({m:M.parse(lesson.start[0]),a:M.parse(lesson.start[1])});
  function open(l){
    free=!l;
    lesson=l||{id:'xuong',u:5,maps:[emptyMap],start:['',''],title:'Xưởng sáng tạo',limit:48,intro:'Vẽ đảo của em rồi thử thách bạn ghép lệnh nhặt hết sao và về cờ.'};
    document.title=lesson.title+' · Oli';
    const saved=HS.doc(owner,'codework',{})?.[lesson.id];
    if(free&&M.grid(saved?.map))lesson.maps[0]=saved.map;
    program=base();help=0;
    if(saved&&[saved.m,saved.a].every(x=>typeof x==='string'&&x.length<=240)){
      try{
        const p={m:M.parse(saved.m),a:M.parse(saved.a)};
        if(M.check(p)){program=p;help=[1,2].includes(saved.help)?saved.help:0}
      }catch{}
    }
    repeat=lesson.u===2?4:3;dir='R';tab='m';history=[];mapIndex=0;paintMode=false;brush='.';
    homeCursor();save();
    const prev=lessons[lessons.indexOf(l)-1],next=lessons[lessons.indexOf(l)+1];
    main.innerHTML=`<section class="mission ${units[lesson.u][2]}">
      <div class="crumb"><a href="#lo-trinh">‹ Lộ trình</a>${free?'Tự do':`<span>Đảo ${lesson.u+1} · ${units[lesson.u][0]} · Bài ${lesson.idx+1}/6</span>`}</div>
      <div class="intro"><div><h1>${lesson.title}</h1><p>${lesson.intro}</p></div>${free?btn('paint','Vẽ bản đồ','btn soft'):btn('hint','Gợi ý','btn soft')}</div>
      <div class="desk"><div class="play">
        <div class="metrics"><div id="maps"></div><span id="count"></span></div>
        <div class="board" aria-label="Đảo sáu hàng, sáu cột"></div>
        <div id="tools"></div><p id="goal">Nhặt hết sao và dừng ở cờ${lesson.maps.length>1?' trên cả '+lesson.maps.length+' bản đồ':''}.</p>
      </div><div class="work">
        <div class="label"><h2>Chương trình</h2>${btn('guide','?','guide','aria-label="Cách ghép lệnh"')}<span id="size"></span></div>
        <div id="tabs"></div><div id="blocks"></div>
        <div class="edits"></div><div id="palette"></div>
        <p id="status" role="status"></p>
        <div id="actions"></div>
      </div></div><div class="footer"><span id="save">${stored?'Tự lưu theo hồ sơ trên trình duyệt này.':'Trình duyệt đang chặn lưu tiến độ.'}</span>
        ${free?'Không tính XP':`<div>${prev?`<a href="${link(prev)}">‹ Bài trước</a>`:''}${next?`<a href="${link(next)}">Bài sau ›</a>`:''}</div>`}</div></section>`;
    reset();
  }
  function homeCursor(){cursor={seq:program[tab],i:program[tab].length}}
  function show(text,style=''){
    $('#status').className=style;$('#status').textContent=text;
  }
  function reset(message){
    stop();won=false;run=null;
    island();editor();controls();
    show(message||(paintMode?'Chọn bút rồi chạm vào ô cần vẽ.':lesson.start[0]?'Chạy thử để tìm lỗi. Chạm khối lệnh để gỡ.':'Chạm mũi tên để thêm lệnh. Chạm khối đã ghép để gỡ.'));
  }
  function island(){
    const map=lesson.maps[mapIndex];
    $('#maps').innerHTML=lesson.maps.length===1?'<b>Bản đồ</b>':'Bản đồ '+lesson.maps.map((_,i)=>btn('map',i+1,'pill','data-i="'+i+'" aria-pressed="'+(mapIndex===i)+'"')).join('');
    const tile={S:'điểm đầu',F:'cờ','*':'sao','.':'đất','#':'nước'};
    $('.board').innerHTML=[...map].map((c,i)=>{
      const type=c==='#'?'water':c==='S'?'start':'land';
      const html=c==='F'?flag:c==='*'?star:Number(c)?'<b class="gate">'+c+'</b>':c==='S'?'<i></i>':'';
      const label='Hàng '+(Math.floor(i/6)+1)+', cột '+(i%6+1)+', '+(tile[c]||'cổng '+c);
      return paintMode?btn('tile',html,'tile '+type,`data-i="${i}" aria-label="${label}"`):`<div class="tile ${type}" aria-label="${label}">${html}</div>`;
    }).join('')+'<img class="bot" src="bot.svg" alt="Mầm">';
    const tools=[['.','Đất'],['#','Nước'],['*','Sao'],['S','Mầm'],['F','Cờ'],...['1','2','3','4','5'].map(x=>[x,'Cổng '+x])];
    $('#tools').innerHTML=paintMode?tools.map(([id,n])=>btn('brush',n,'pill',`data-i="${id}" aria-pressed="${brush===id}"`)).join(''):'';
    position({pos:map.indexOf('S'),got:[],value:0});
  }
  function position(f){
    const map=lesson.maps[mapIndex];
    const bot=$('.bot');
    bot.style.transform='translate('+(f.pos%6)*100+'%,'+Math.floor(f.pos/6)*100+'%)';
    bot.alt='Mầm ở hàng '+(Math.floor(f.pos/6)+1)+', cột '+(f.pos%6+1);
    document.querySelectorAll('.tile').forEach((cell,i)=>{
      cell.classList.toggle('got',f.got.includes(i));
      cell.classList.toggle('unlocked',!!Number(map[i])&&+map[i]===f.value);
    });
    $('#count').innerHTML=(lesson.u>=5?'<b>Biến = '+f.value+'</b>':'')+star+f.got.length+'/'+(map.split('*').length-1);
  }
  const label=op=>op==='T'?'Đến cờ':arrows[op]?'Đi '+M.names[op]:op==='A'?'Gọi A':op==='+'?'+1':op==='-'?'−1':op.startsWith('?')?'Nếu đi '+M.names[op[1]]+' được':'Lặp '+op+' lần';
  const kind=op=>op==='T'?'until':arrows[op]?'move':op==='A'?'call':op==='+'||op==='-'?'counter':op.startsWith('?')?'ask':'loop';
  let gaps,nodes;
  function renderCode(seq,active){
    function gap(i){
      const at=gaps.push({seq,i})-1,on=seq===cursor.seq&&i===cursor.i;
      return btn('gap','+','gap'+(on?' here':''),`data-i="${at}" aria-label="Chèn lệnh tại vị trí ${i+1}"`);
    }
    return '<div class="sequence">'+seq.map((b,i)=>{
      const at=nodes.push({seq,i,b})-1;
      const remove=btn('remove',b.y?'×':arrows[b.op]||label(b.op),b.y?'del':'chunk '+kind(b.op)+(active===b?' active':''),`data-i="${at}" title="Gỡ ${label(b.op)}" aria-label="Gỡ ${label(b.op)}"`);
      if(!b.y)return gap(i)+remove;
      return gap(i)+`<div class="nested ${kind(b.op)}${active===b?' active':''}"><div>${b.op==='T'?'<span class="head">Đến cờ</span>':btn('cycle',label(b.op)+' ▾','head','data-i="'+at+'"')}${remove}</div>
        ${b.n?'<small>Thì</small>':''}${renderCode(b.y,active)}
        ${b.n?'<small>Nếu không</small>'+renderCode(b.n,active):''}</div>`;
    }).join('')+gap(seq.length)+'</div>';
  }
  function editor(active){
    const n=M.count(program);
    $('#size').textContent=n+' / '+lesson.limit+' khối';
    $('#size').className=n>lesson.limit?'over':'';
    $('#tabs').innerHTML=lesson.u>=4?['m','a'].map(t=>btn('tab',t==='m'?'Chính':'Hàm A','pill',`data-i="${t}" aria-pressed="${tab===t}"`)).join(''):'';
    gaps=[];nodes=[];
    $('#blocks').innerHTML=renderCode(program[tab],active);
    if(active){
      const elem=$('#blocks .active');
      if(elem)$('#blocks').scrollTop=Math.max(0,elem.offsetTop-60);
    }
    const disabled=history.length?'':'disabled';
    $('.edits').innerHTML=(cursor.seq!==program[tab]?btn('out','Xong nhóm','leave'):'')+btn('undo','↶ Hoàn tác','',disabled)+btn('reset','Làm lại');
    const cmd=op=>btn('add',arrows[op]||label(op),'chunk '+kind(op),`data-i="${op}" aria-label="${label(op)}" title="${label(op)}"`);
    const choice=(id,title,arr,v)=>`<select id="${id}" aria-label="${title}">${arr.map(o=>`<option value="${o}" ${o===v?'selected':''}>${arrows[o]||o}</option>`).join('')}</select>`;
    $('#palette').innerHTML=`<div class="keys">${['L','U','D','R'].map(cmd).join('')}${lesson.u>=5?cmd('+')+cmd('-'):''}</div>
      ${lesson.u>=2?`<div class="sets"><div class="loop">${btn('add','Lặp','',`data-i="${repeat}" aria-label="Thêm vòng lặp"`)}${choice('repeat','Số lần lặp',[2,3,4,5,6],repeat)}</div>
        ${lesson.u>=3?`<div class="ask">${btn('add','Nếu','',`data-i="?${dir}" aria-label="Thêm điều kiện"`)}${choice('dir','Hướng cần kiểm tra',['R','U','D','L'],dir)}</div>`:''}
        ${lesson.u>=4&&tab==='m'?cmd('A'):''}${lesson.u>=7||free?cmd('T'):''}</div>`:''}`;
  }
  function controls(){
    $('.mission').classList.toggle('watching',!!run);
    if(run?.inspect){
      const last=run.at===run.inspect.frames.length-1;
      $('#actions').innerHTML=btn('back','‹ Lùi','btn soft',run.at?'':'disabled')+
        btn('forward','Tiến ›','btn soft',last?'disabled':'')+btn('stop','Sửa lệnh','btn primary');
    }else $('#actions').innerHTML=playing?btn('pause','Tạm dừng','btn soft')+btn('stop','Dừng','btn'):
      won?btn('stop','Thử lại','btn')+(free?btn('paint','Vẽ tiếp','btn primary'):nextLink()):
      (run?btn('stop','Từ đầu','btn'):lesson.maps.length>1?btn('test','Thử nhanh','btn'):'')+btn('step','Từng bước','btn soft')+btn('run',run?'Chạy tiếp':'▶ Chạy','btn primary');
    document.querySelectorAll('#palette button,#palette select,#tabs button,#blocks button,.edits button,#maps button,[data-act="hint"],.intro [data-act="paint"]').forEach(b=>{b.disabled=!!run||(b.dataset.act==='undo'&&!history.length)});
  }
  function nextLink(){
    const next=lessons[lessons.indexOf(lesson)+1];
    return `<a class="btn primary" href="${next?link(next):'#lo-trinh'}">${next?'Bài tiếp theo':'Về lộ trình'} ›</a>`;
  }
  function stop(){clearTimeout(timer);playing=false}
  function remember(){
    history.push(JSON.stringify([program,lesson.maps[0],tab]));
    if(history.length>60)history.shift();
  }
  function edit(message){
    if(!M.check(program)){
      undo();show('Tối đa 48 khối, lồng tối đa 4 nhóm.','bad');return;
    }
    save();reset(message);
  }
  function undo(){
    if(!history.length)return;
    [program,lesson.maps[0],tab]=JSON.parse(history.pop());
    homeCursor();save();reset('Đã quay lại một bước.');
  }
  function exitGroup(){
    const n=nodes.find(({b})=>b.y===cursor.seq||b.n===cursor.seq);
    if(!n)return;
    cursor=n.b.n&&cursor.seq===n.b.y?{seq:n.b.n,i:n.b.n.length}:{seq:n.seq,i:n.i+1};
    editor();show(cursor.seq===n.b.n?'Ghép lệnh cho nhánh Nếu không.':'Thêm lệnh bên ngoài nhóm.');
  }
  function modal(title,body){
    dialog.innerHTML=`<div class="dialogTop"><h2 id="modalName">${title}</h2>${btn('close','×','x','aria-label="Đóng"')}</div>${body}`;
    if(!dialog.open)dialog.showModal();
  }
  function reward(){
    if(!sync())return;
    const rating=3-help,old=score(lesson),before=OLI.trangThai().xp;
    if(rating>old){
      state.s[lesson.id]=rating;
      state.last=lesson.id;
      write(key,state);
      HS.log(B.k,lesson.id,rating,3,rating,old);
      profile();
    }
    const xp=OLI.trangThai().xp-before;
    modal('Đến đích rồi!',`<div class="results">${star.repeat(rating)}${xp?'<b>+'+xp+' XP</b>':''}</div>
      <p>${lesson.why}</p><p class="muted">${rating<3?'Chọn Làm lại và tự ghép lệnh để thử sức lấy 3 sao.':'Em đã tự giải bài này.'}</p>
      <div class="row">${btn('close','Xem lại','btn soft')}${nextLink()}</div>`);
  }
  function finish(error){
    stop();run=null;won=!error;
    controls();
    show(error||(free?'Đã vượt thử thách của em! Hãy vẽ thêm một đường đi mới.':'Tuyệt lắm! '+lesson.why),error?'bad':'good');
    if(won&&!free)reward();
  }
  function frame(trial){
    const f=trial.frames[run.at];
    const current=M.flatten(program.a).includes(f.block)?'a':'m';
    if(tab!==current){tab=current;homeCursor()}
    position(f);editor(f.block);
    const error=run.at===trial.frames.length-1&&trial.error;
    show('Bước '+run.at+' · '+(error||f.message),error?'bad':'');
  }
  function focusBoard(){
    if(window.matchMedia?.('(max-width:790px)').matches){
      $('.mission').classList.add('watching');
      $('.desk').scrollIntoView({block:'start'});
    }
  }
  function quickTest(){
    if(!program.m.length)return show('Hãy thêm một lệnh vào chương trình chính.','bad');
    // Xét toàn bộ chương trình, cả giới hạn khối và các lệnh bắt buộc, như khi bấm Chạy.
    const result=M.grade(lesson,program);
    if(result.ok){
      mapIndex=lesson.maps.length-1;island();
      position(result.trials[mapIndex].frames.at(-1));
      return finish('');
    }
    const passed=result.trials.filter(t=>!t.error).length;
    const rows=result.trials.map((t,i)=>{
      const end=t.frames.at(-1);
      const note=t.error||('Đã nhặt đủ '+end.got.length+' sao và dừng ở cờ.');
      return `<li class="${t.error?'miss':'pass'}"><div><b>Bản đồ ${i+1} · ${t.error?'Cần sửa':'Đạt'}</b><p>${note}</p></div>`+
        (t.error?btn('inspect','Xem lỗi','pill',`data-i="${i}" aria-label="Xem lỗi bản đồ ${i+1}"`):'')+'</li>';
    });
    modal('Đúng đường '+passed+'/'+lesson.maps.length,`<ol class="tests">${rows.join('')}</ol>
      <p>${result.error||'Chọn Xem lỗi rồi bấm Lùi để tìm bước đầu tiên đi sai.'}</p>
      ${btn('close','Sửa chương trình','btn primary')}`);
  }
  function inspect(i){
    const trial=M.run(lesson.maps[i],program);
    if(!trial.error)return;
    dialog.close();mapIndex=i;island();
    // Xem lại là chế độ chỉ đọc, không thể bỏ qua một bản đồ để nhận điểm.
    run={inspect:trial,at:trial.frames.length-1};
    frame(trial);controls();focusBoard();
  }
  function advance(){
    if(!run)return;
    const trial=run.result.trials[mapIndex];
    if(run.at===trial.frames.length-1){
      if(trial.error)return finish(trial.error);
      if(mapIndex===lesson.maps.length-1)return finish(run.result.error);
      mapIndex++;run.at=0;island();
      show('Đã qua bản đồ '+mapIndex+'. Thử tiếp bản đồ '+(mapIndex+1)+' nhé!');
    }else{
      run.at++;
      frame(trial);
      if(!playing&&run.at===trial.frames.length-1&&
         (trial.error||mapIndex===lesson.maps.length-1))return finish(trial.error||run.result.error);
    }
    controls();
    if(playing)timer=setTimeout(advance,window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?180:490);
  }
  function play(auto){
    if(playing)return;
    if(!run){
      if(paintMode)paint(false);
      mapIndex=0;island();
      run={result:M.grade(lesson,program),at:0};
      focusBoard();
    }
    playing=auto;
    advance();
  }
  function hint(){
    help=Math.max(help,1);save();
    modal('Manh mối',`<p>${lesson.hint}</p>
      <p class="muted">Tự giải được 3 sao. Dùng gợi ý được 2 sao. Lắp bài mẫu được 1 sao và thay các lệnh hiện tại.</p>
      <div class="row">${btn('demo','Lắp bài mẫu','btn soft')}${btn('close','Để em thử','btn primary')}</div>`);
  }
  function guide(){
    modal('Cách ghép lệnh',`<p>Đưa Mầm qua tất cả các sao rồi dừng ở cờ. Mỗi mũi tên đi một ô đất. Chạm dấu <b>+</b> để chọn chỗ chèn, chạm một lệnh để gỡ.</p>
      <p><b>Từng bước</b> giúp em xem từng lệnh. Bấm <b>Từ đầu</b> để dừng và sửa. Số khối được tính cả trong hàm và các nhóm.</p>
      ${lesson.u>=2?'<p><b>Lặp</b> · Chọn số lần rồi bấm Lặp. Ghép lệnh vào trong và bấm Xong nhóm. Chạm tên khối đã đặt để đổi số lần.</p>':''}
      ${lesson.u>=3?'<p><b>Nếu</b> · Chọn hướng cần kiểm tra rồi bấm Nếu. Ghép lệnh khi đi được, bấm Xong nhóm rồi ghép lệnh khi bị chặn. Bấm Xong nhóm lần nữa để ra ngoài.</p>':''}
      ${lesson.u>=4?'<p><b>Hàm A</b> · Mở thẻ Hàm A để viết một nhóm lệnh. Về thẻ Chính, thêm Gọi A ở nơi muốn dùng nhóm đó.</p>':''}
      ${lesson.u>=5?'<p><b>Biến</b> · Bộ đếm bắt đầu từ 0 ở mỗi bản đồ. Dùng +1 hoặc −1 để thay đổi giá trị. Cổng chỉ mở khi số trên cổng bằng giá trị biến.</p>':''}
      ${lesson.maps.length>1?'<p><b>Thử nhanh</b> · Kiểm tra tất cả bản đồ cùng lúc. Chọn Xem lỗi để xem từng bước đã chạy, sau đó bấm Sửa lệnh để trở lại.</p>':''}
      ${lesson.u>=7||free?'<p><b>Đến cờ</b> · Trước mỗi lượt, nếu Mầm đã đứng ở cờ thì thoát nhóm, nếu chưa thì chạy cả nhóm. Mầm sẽ dừng thử sau tối đa 240 bước.</p>':''}
      ${free?'<p><b>Vẽ bản đồ</b> · Chọn Đất để xóa sao hoặc cổng. Chọn Mầm hoặc Cờ rồi chạm ô mới để dời vị trí.</p>':'<p>Tự giải được 3 sao, mở Gợi ý được 2 sao, lắp bài mẫu được 1 sao. Em có thể Làm lại để cải thiện kết quả.</p>'}
      ${btn('close','Em hiểu rồi','btn primary')}`);
  }
  function paint(on){
    paintMode=on;
    $('.intro [data-act="paint"]').textContent=on?'Xong bản đồ':'Vẽ bản đồ';
    reset();
  }
  function place(i){
    const map=[...lesson.maps[0]];
    if('SF'.includes(map[i]))return show('Chọn bút Mầm hoặc Cờ rồi chạm ô mới để dời vị trí.');
    remember();
    if('SF'.includes(brush))map[map.indexOf(brush)]='.';
    map[i]=brush;
    lesson.maps[0]=map.join('');
    edit('Đã vẽ. Chạm Xong bản đồ để ghép lệnh.');
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('button[data-act]');
    if(!button||button.disabled||!lesson)return;
    const {act,i}=button.dataset;
    if(run?.inspect&&!['back','forward','stop','close','guide'].includes(act))return;
    if(run&&!run.inspect&&!['pause','stop','step','run','close','guide'].includes(act))return;
    switch(act){
      case 'close':dialog.close();break;
      case 'guide':if(playing){stop();controls()}guide();break;
      case 'hint':if(!free)hint();break;
      case 'demo':
        if(free)break;
        dialog.close();remember();help=2;
        program={m:M.parse(lesson.demo[0]),a:M.parse(lesson.demo[1])};
        tab='m';homeCursor();edit('Đọc bài mẫu rồi chạy từng bước xem Mầm đi đâu nhé.');break;
      case 'tab':tab=i;homeCursor();editor();break;
      case 'gap':cursor=gaps[i];editor();show('Chọn lệnh muốn chèn vào dấu cộng màu xanh.');break;
      case 'out':exitGroup();break;
      case 'add':{
        remember();
        const node=M.block(i);
        cursor.seq.splice(cursor.i++,0,node);
        if(node.y)cursor={seq:node.y,i:0};
        edit(node.y?'Ghép lệnh vào nhóm rồi bấm Xong nhóm.':cursor.seq!==program[tab]?'Bấm Xong nhóm khi đã ghép đủ lệnh.':'Thêm lệnh hoặc chạy thử chương trình.');
        const caret=$('#blocks .here');
        if(caret)$('#blocks').scrollTop=Math.max(0,caret.offsetTop-85);
        break;
      }
      case 'remove':{
        remember();const n=nodes[i];n.seq.splice(n.i,1);
        cursor={seq:n.seq,i:n.i};edit('Đã gỡ khối. Thêm lệnh mới tại dấu cộng màu xanh.');break;
      }
      case 'cycle':{
        remember();const b=nodes[i].b;
        b.op=b.n?'?'+'RDLU'[('RDLU'.indexOf(b.op[1])+1)%4]:String(+b.op===6?2:+b.op+1);
        edit('Đã đổi thành '+label(b.op)+'.');break;
      }
      case 'undo':undo();break;
      case 'reset':
        history=[];program=base();help=0;tab='m';homeCursor();edit('Bắt đầu lại với chương trình ban đầu.');break;
      case 'map':mapIndex=+i;reset('Khi bấm Chạy, Mầm sẽ thử lần lượt từ bản đồ đầu tiên.');break;
      case 'paint':if(free)paint(!paintMode);break;
      case 'brush':brush=i;island();break;
      case 'tile':if(paintMode)place(+i);break;
      case 'test':quickTest();break;
      case 'inspect':inspect(+i);break;
      case 'back':case 'forward':
        if(!run?.inspect)break;
        run.at=Math.max(0,Math.min(run.inspect.frames.length-1,run.at+(act==='back'?-1:1)));
        frame(run.inspect);controls();break;
      case 'step':play(false);break;
      case 'run':play(true);break;
      case 'pause':stop();controls();break;
      case 'stop':reset('Em có thể chỉnh lệnh và chạy lại.');break;
    }
  });
  document.addEventListener('change',e=>{
    if(run||!lesson)return;
    if(e.target.id==='repeat')repeat=Number(e.target.value);
    else if(e.target.id==='dir')dir=e.target.value;
    else return;
    editor();
  });
  function route(){
    if(!sync())return;
    stop();run=null;won=false;lesson=null;
    if(dialog.open)dialog.close();
    profile();
    const hash=location.hash,l=lessons.find(x=>link(x)===hash);
    document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',
      (a.hash==='#xuong')===(hash==='#xuong')?'page':'false'));
    if(l||hash==='#xuong')open(l);
    else roadmap();
    scrollTo(0,0);
  }
  addEventListener('hashchange',route);
  addEventListener('pageshow',e=>{if(e.persisted)route()});
  addEventListener('storage',e=>{if(e.key==='tuSach.hoSo'||!e.key)sync()});
  route();
})();
