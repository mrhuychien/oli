(() => {
  'use strict';
  const R=OliRules,C=OliCourse,B=OliBoard, art=oliIcon, M=OliRecall, T=OliTrainer;
  const $=q=>document.querySelector(q);
  const main=$('#app'),dialog=$('#popup');
  const icon=(path)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3" aria-hidden="true"><path d="${path}"/></svg>`;
  const bulb=icon('M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 22h4M12 18v-5l-2-2m2 2 2-2');
  const flipIcon=icon('M3 11a9 9 0 0 1 16-5l1 1m0-5v6h-6M21 13a9 9 0 0 1-16 5l-1-1m0 5v-6h6');
  const undoIcon=icon('M9 4 3 10l6 6M4 10h11a6 6 0 0 1 0 12h-3');
  const back=icon('M15 5l-7 7 7 7');
  const levels=['Mới chơi','Vững tay','Thử thách'];
  const names={w:'Trắng',b:'Đen'};
  const piece=(c,cls='')=>`<span class="piece ${cls}">${OliPiece(c)}</span>`;
  const stars=n=>`<span class="stars" aria-label="${n} sao">${art('star').repeat(n)}</span>`;
  const link=l=>'#bai-'+l.id;
  const button=(a,text,cls='')=>`<button data-action="${a}" class="btn ${cls}">${text}</button>`;
  const paths=['#co-ban','#chien-thuat','#nang-cao','#sieu-nang-cao','#kien-tuong','#dai-kien-tuong','#phong-thu','#khai-cuoc','#phoi-hop','#tan-cuoc'];
  const roadmap=level=>paths[level] || '#lo-trinh';
  const goals=[
    'Đặt quân đúng, thoát chiếu và nhận ra khi nào ván cờ kết thúc.',
    'Nhìn cả hai bên trước khi bắt quân. Tìm đòn đôi, ghim và chiếu mở.',
    'Tính trước nước đáp, từ cuộc đua tốt đến chiếu hết trong ba nước.',
    'Cứu hòa khi kém quân và ép chiếu hết trong bốn đến năm nước.',
    'Đọc thế cờ và chọn kế hoạch qua 12 ván kinh điển từ 1852 đến 2013.',
    'Giải cờ thế, so sánh các cách phong quân và tính chuỗi chiếu tới bảy nước.',
    'Thử tấn công rồi đổi vai. Đỡ mọi đòn chiếu hết ở ngay lượt kế của đối thủ.',
    'Thử cả hai màu quân. Tìm ô cho quân nhẹ, giành trung tâm và đưa vua về chỗ an toàn.',
    'Ghép hai ý tưởng trong một chuỗi nước. Đoán trước đối thủ sẽ đáp thế nào.',
    'Đưa vua vào cuộc, chạy đua phong cấp và tính kỹ trước khi đổi quân.'
  ];
  const band=i=>'tone-'+i;
  const stageName=i=>C.levels[i].topic?'Chuyên đề':'Chặng '+(i+1);
  let board,pos,session,task,game,flipped,last,hint,feedback,busy,timer,done,award;
  let match={level:1,side:'w',local:false};
  function stats() {
    const h=HS.dang(),s=OLI.trangThai();
    $('.stats').innerHTML=`<span class="streak" title="Chuỗi ngày học">${art('flame')}${s.st.n}</span>
      <span class="xp">${art('xp')}${s.xp.toLocaleString('vi-VN')} XP</span>
      <a href="../ho-so.html" aria-label="Hồ sơ học tập" style="background:${h.mau}">${h.hinh}</a>`;
  }
  function landscape(){
    return `<div class="landscape" aria-hidden="true">
      <svg class="hills" viewBox="0 0 590 260" preserveAspectRatio="none">
        <g fill="white" opacity=".85"><path d="M60 95Q55 76 78 74C76 42 127 39 132 70Q160 66 162 95Z"/>
          <path d="M370 58Q366 43 386 43C386 16 431 17 431 43Q449 41 450 58Z"/></g>
        <g fill="#78d7cc"><path d="M448 192V96h44v96M491 177V66h54v111M541 192V106h44v86"/>
          <path d="M436 98V77h14v9h13v-9h14v9h13v-9h13v21M482 67V43h14v10h14V43h16v10h13V43h13v24M531 107V86h14v9h12v-9h14v9h11v-9h14v21"/>
          <path d="M518 50V13" stroke="#67cdbc" stroke-width="5"/><path fill="#ff826b" d="M520 10l35 10-35 10Z"/>
          <path fill="#4fbeae" d="M510 110V88a8 8 0 0 1 16 0v22M462 139v-18a7 7 0 0 1 14 0v18M559 147v-19a7 7 0 0 1 14 0v19"/></g>
        <path fill="#8be0bc" d="M0 260C170 5 243 185 391 153Q538 124 590 162V260"/>
        <path fill="#46c690" d="M40 260Q135 147 275 181T590 144V260"/>
        <path fill="#13ac86" d="M149 260Q217 207 375 211T590 180V260"/>
        <g fill="#fff"><path d="M191 18l5 14 14 5-14 5-5 14-5-14-14-5 14-5ZM406 88l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z"/></g>
      </svg>
      <div class="slab"></div>
      ${piece('P','pawn')}${piece('n','knight')}
      <img src="../oli-sprout.svg" alt="">
      ${piece('K','king')}${piece('p','small')}
    </div>`;
  }
  function map(){
    C.sync();
    document.title='Cờ vua cùng Oli';
    const resume=C.resume(),count=C.lessons.filter(C.score).length;
    const total=C.lessons.length, tasks=C.lessons.reduce((n,l)=>n+l.tasks.length,0);
    const index=paths.indexOf(location.hash);
    const featured=C.levels[index];
    const active=featured && resume.level!==index ? C.lessons.find(l=>l.level===index && !C.score(l)) || C.lessons.find(l=>l.level===index) : resume;
    const levels=C.levels.map(({name,icon,lessons},i)=>{
      const done=lessons.filter(C.score).length;
      return `<section class="stage ${band(i)}" data-level="${i}">
        <div class="level-title">${piece(icon)}
          <div><span class="cap">${stageName(i)} · ${done}/${lessons.length} bài</span><h2>${name}</h2></div>
        </div>
        <div class="aim"><span>${goals[i]}</span><a href="#on-${i+1}">Ôn 5 câu ${art('right')}</a></div>
        <div class="list">${lessons.map((l,j)=>`<a href="${link(l)}" class="row ${C.score(l)?'passed':l.id===active.id?'pending':''}">
          <span class="index">${C.score(l)?art('check'):j+1}</span><span>${l.title}</span>${C.score(l)?stars(C.score(l)):art('right')}
        </a>`).join('')}</div>
      </section>`;
    }).join('');
    main.innerHTML=`<section class="hero${index===5?' grand-hero':index===4?' legend-hero':index===3?' elite-hero':''}">
        <div class="copy"><h1>${featured?.name || 'Cờ vua cùng Oli'}</h1>
          <p>${featured?stageName(index)+' · '+featured.lessons.length+' bài · '+featured.lessons.reduce((n,l)=>n+l.tasks.length,0)+' thử thách':total+' bài học · '+tasks+' thử thách trên bàn cờ'}</p>
          <a class="btn primary" href="${link(active)}">${C.score(active)?'Ôn lại':(featured ? C.last===active.id : count || C.last)?'Học tiếp':'Bắt đầu học'}${art('next')}</a>
        </div>${landscape()}
      </section>
      ${T.strip()}
      <div class="section-heading"><h2>Lộ trình của em</h2><span>${count}/${total} bài đã học</span></div>
      <div class="chips" role="group" aria-label="Chọn chặng">${C.levels.map((l,i)=>`<button data-stage="${i}">${l.name}</button>`).join('')}</div>
      <div class="levels">${levels}</div><p class="source-note">Chủ đề nâng cao được tham khảo từ <a href="https://lichess.org/practice" target="_blank" rel="noopener noreferrer">Lichess Practice</a> và <a href="https://lichess.org/training/themes" target="_blank" rel="noopener noreferrer">Puzzle Themes</a>. Thế cờ và lời giảng bổ sung do Oli tự soạn.</p>`;
    showStage(featured?index:resume.level);
    if(featured)document.title=featured.name+' · Cờ vua cùng Oli';
  }
  function showStage(i){
    document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.stage===i));
    document.querySelectorAll('.stage').forEach(s=>s.classList.toggle('current',+s.dataset.level===i));
  }
  function popup(title,body) {
    dialog.innerHTML=`<div class="pop-head"><h2 id="popup-title">${title}</h2><button data-action="close" aria-label="Đóng">${art('close')}</button></div>${body}`;
    if (!dialog.open) dialog.showModal();
  }
  function reference(){
    const rows=[
      ['K','Đi một ô đến nơi an toàn. Khi nhập thành, vua đi hai ô về phía xe.'],
      ['Q','Đi ngang, dọc hoặc chéo bao nhiêu ô cũng được nếu đường trống.'],
      ['R','Đi thẳng theo hàng hoặc cột, dừng ở bất kỳ ô trống nào trước vật cản.'],
      ['B','Đi chéo và luôn ở trên các ô cùng màu.'],
      ['N','Nhảy hình chữ L, hai ô theo một hướng rồi một ô vuông góc. Mã nhảy qua được quân khác.'],
      ['P','Tiến thẳng một ô, bắt chéo một ô về phía trước. Từ ô xuất phát có thể tiến hai ô nếu đường trống.']
    ];
    popup('Sáu loại quân cờ',`<p>Hai bên đi luân phiên, Trắng đi trước. Em thắng khi vua đối thủ bị chiếu và không còn nước nào để thoát.</p>
      <div class="guide">${rows.map(([code,tip])=>`<div>${piece(code)}${piece(code.toLowerCase())}<p><b>${B.pieceName(code)}</b> ${tip}</p></div>`).join('')}</div>
      <p>Các quân trừ tốt bắt quân địch theo cách chúng di chuyển. Luôn giữ vua mình an toàn sau mỗi nước.</p>`);
  }
  function promote(choices){
    popup('Phong cấp cho tốt',`<div class="promote">${choices.map(m=>`<button data-promotion="${m}">${piece(pos.turn==='w'?m[4].toUpperCase():m[4])}${B.pieceName(m[4])}</button>`).join('')}</div>`);
  }
  function warn(text){
    if (busy || done)return;
    feedback=text ? {kind:'try',text}:null;
    notice();
  }
  function notice(){
    const el=$('#comment');
    if(!el)return;
    el.className=feedback?.kind || '';
    el.textContent=feedback?.text || '';
  }
  function frame(head){
    main.innerHTML=`<div class="work">
      <div class="lead">${head}</div>
      <div class="play">
        <div class="board" id="board"></div>
        <div class="tools"><span id="turn"></span><button data-action="pieces" aria-label="Tra cứu quân cờ">${piece('N')} Quân cờ</button><button data-action="flip" title="Đổi góc nhìn">${flipIcon} Xoay bàn</button></div>
      </div>
      <div id="controls" aria-live="polite"></div>
    </div>`;
    board=new B($('#board'),{warn,play,promote});
  }
  function paint(){
    board.paint({pos,flip:flipped,last,hint,locked:busy || !!done || !!task?.trial || !!task?.demo,tap:!!task?.q.squares});
    const replay=done && task && task.cursor<task.steps.length-1;
    const turn=task?.demo?'Xem mẫu':task?.trial?(task.trial.end?'Chiếu hết':'Nước thử'):replay?'Xem lại':task?.q.squares?'Chạm vào một ô':done?(session?'Đã giải đúng':'Kết thúc ván'):
      (busy?'Oli đang nghĩ…':names[pos.turn]+' đi'+(R.check(pos)?' · Đang bị chiếu':''));
    $('#turn').innerHTML=piece((task?.q.squares ? task.side:pos.turn)==='w'?'P':'p')+turn;
  }
  function clear(){
    BKTTS.stop();
    last=hint='';done=award=feedback=null;busy=false;clearTimeout(timer);
  }
  // Ôn xen kẽ, ưu tiên bài từng cần trợ giúp. Phiên ôn không ghi sao hay XP.
  function quiz(level){
    C.sync();
    const rank=l=>[1,0,0,2][C.score(l)];
    const pool=C.lessons.filter(l=>l.level===level);
    for(let i=pool.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [pool[i],pool[j]]=[pool[j],pool[i]];
    }
    const picked=pool.sort((a,b)=>rank(a)-rank(b)).slice(0,5);
    const tasks=picked.map(l=>{
      const index=Math.floor(Math.random()*l.tasks.length);
      return {index,origin:l,id:l.id+'~'+index};
    });
    session={quiz:true,prior:[],l:{level,title:'Ôn 5 câu',tasks,intro:'Tự giải trước khi xem gợi ý. Lượt ôn không cộng XP và không đổi sao của bài học.'}};
    prepare();
  }
  function memoryRound(tasks,mode){
    if(!tasks.length)return T.hub();
    const {origin}=tasks[0];
    const title=T.modes[mode] || 'Ôn thế cờ';
    session={quiz:true,memory:mode,prior:[],l:{level:origin.level,title,tasks}};
    prepare();
  }
  function remember(kind){
    if(HS.dang().id!==C.owner){location.reload();return}
    if(!M.record(C.owner,task.id,kind))task.temporary=true;
  }
  function needsHelp(){
    if(!task.assisted)remember('miss');
    task.assisted=true;
  }
  function pinButton(){
    const on=M.read(C.owner).cards[task.id]?.pin;
    return `<button data-action="pin" aria-pressed="${!!on}">${on?'✓ Đã ghim':'Ghim thế này'}</button>`;
  }
  function tools(){
    const audio=BKTTS.hasVi()?'<button data-action="listen">Nghe đọc</button>':'';
    const demo=done||busy||task.q.squares?'':'<button data-action="demo">Xem mẫu</button>';
    return `<div class="recall-tools">${pinButton()}${audio}${demo}</div>
      ${task.temporary || !HS.ok?'<p class="notice">Lịch ôn chỉ lưu trong lần mở này.</p>':''}`;
  }
  function listen(){
    if(!task)return;
    const speech=done?(task.q.after?.[task.steps.at(-1).move]||task.q.why):task.demo?task.demo.text:feedback?.text || task.q.prompt;
    const letters=['a','bê','xê','đê','e','ép','gờ','hát'];
    const message=speech.replace(/([a-h])([1-8])/g,(_,col,row)=>letters[col.charCodeAt(0)-97]+' '+row+' ')
      .replace(/→/g,' đến ').replace(/×/g,' bắt tại ');
    BKTTS.speak(message,{lang:'vi',rate:0.85,raw:true});
  }
  // Tách hẳn bàn xem mẫu khỏi lịch sử nước tự đi. Không bắt học sinh nhớ
  // đúng một biến nếu bài có nhiều cách giải hợp lệ.
  function demo(){
    if(busy || done || task.demo || task.q.squares)return;
    const sample=C.task({l:task.origin},task.index);
    const line=sample.lines.find(line=>line[0]===task.q.prefer) || sample.lines[0];
    let p=sample.pos;
    const frames=[{pos:p,move:'',text:'Nhìn thế cờ rồi xem từng nước. Sau đó em sẽ tự đi lại.'}];
    for(const move of line){
      const text=names[p.turn]+' đi '+B.describe(p,move)+'.';
      p=R.move(p,move);
      frames.push({pos:p,move,text});
    }
    if(session.memory!=='show')frames[0].text='Bấm “Xem nước tiếp” sẽ tính là dùng gợi ý. Em cũng có thể tự đi ngay.';
    task.demo={frames};
    demoStep(0);
  }
  function demoStep(i){
    const d=task.demo, f=d.frames[i];
    if(!f)return;
    if(i>0 && !task.shown){
      task.shown=true;
      if(session.memory==='show')remember('show');
      else needsHelp();
    }
    d.cursor=i;
    d.text=f.text;
    pos=f.pos;last=f.move;hint='';
    paint();
    const n=d.frames.length-1;
    $('#controls').innerHTML=`<section class="answer sample">
      <h2>Đi mẫu · ${i}/${n}</h2><p>${f.text}</p>${i===n?'<p>'+task.q.why+'</p>':''}</section>
      <div class="actions">${i?button('demoBack','Lùi một bước'):''}${i<n?button('demoNext','Xem nước tiếp','primary'):button('tryAlone','Em tự đi lại','primary')}</div>
      <div class="recall-tools">${i<n?'<button data-action="tryAlone">Tự đi ngay</button>':''}${BKTTS.hasVi()?'<button data-action="listen">Nghe đọc</button>':''}</div>`;
  }
  function prepare(skipDemo=false){
    clear();
    const origin=session.l.tasks[session.prior.length].origin;
    if(origin){
      const q=session.l.tasks[session.prior.length];
      task=C.task({l:origin},q.index);
    }else task=C.task(session);
    task.origin=origin||session.l;
    task.index=origin?session.l.tasks[session.prior.length].index:session.prior.length;
    task.id=task.origin.id+'~'+task.index;
    pos=task.pos;flipped=pos.turn==='b';
    const {l,prior}=session;
    document.title=l.title+' · Cờ vua · Oli';
    const path=session.memory?'#luyen-nho':roadmap(l.level);
    frame(`<div class="eyebrow ${band(task.origin.level)}"><a href="${path}">${back}${session.memory?'Phòng luyện':C.levels[l.level].name}</a><span>${session.memory?l.title:session.quiz?'Tự kiểm tra':'Bài '+(l.i+1)+' / '+C.levels[l.level].lessons.length}</span></div>
      <h1>${session.memory?task.origin.title:l.title}</h1>
      ${(origin||l).author?`<div class="game-source">${(origin||l).author} · <a href="${(origin||l).source}" target="_blank" rel="noopener noreferrer">Nguồn cờ thế ↗</a></div>`:''}
      ${task.q.history?`<div class="game-source">${(origin||l).event} · Nước ${task.q.from}${task.origin.source?` <a href="${task.origin.source}" target="_blank" rel="noopener noreferrer">Biên bản ↗</a>`:''}</div>`:''}
      ${session.memory?'':`<div class="coach"><img src="../oli-sprout.svg" alt=""><p>${l.intro}</p></div>`}
      <div class="meter">${l.tasks.map((_,i)=>`<i class="${i<prior.length?'filled':i===prior.length?'now':''}"></i>`).join('')}</div>
      <div class="question"><span class="cap">Thử thách ${prior.length+1} / ${l.tasks.length} · ${task.q.squares?'Tìm ô':'Em cầm '+B.color(task.side)}</span><h2>${task.q.prompt}</h2></div>`);
    if(session.memory==='show' && !skipDemo)demo();
    else practice();
    scrollTo(0,0);
  }
  // Xem lại nước của cả hai bên mà không chấm lại bài hay phát thưởng.
  function review(index) {
    const steps=task.steps;
    if(!done || !steps[index])return;
    task.cursor=index;
    pos=steps[index].pos;
    last=steps[index].move;
    paint();
    $('#playback .caption').textContent=index ? steps[index-1].pos.fullmove+'. '+names[steps[index-1].pos.turn]+' · '+B.describe(steps[index-1].pos,last) : 'Thế xuất phát';
    $('#playback .count').textContent=index+' / '+(steps.length-1);
    $('[data-action="previousMove"]').disabled=index===0;
    $('[data-action="nextMove"]').disabled=index===steps.length-1;
  }
  function practice(){
    paint();
    const {q}=task;
    const {l}=session;
    const next=session.quiz?null:C.lessons[C.lessons.indexOf(l)+1];
    const controls=$('#controls');
    if(done){
      $('.now')?.classList.add('filled');
      controls.innerHTML=`<section class="answer" role="status">
        <h2>${art('check')}${award?(session.quiz?'Đã ôn xong!':'Hoàn thành bài học!'):'Đúng rồi!'}</h2>
        <p>${q.after?.[last] || q.why}</p>
        ${session.quiz&&award?`<div class="study-result">${session.memory==='show'?'Đi lại sau khi xem mẫu':'Tự giải'} ${award.right}/${l.tasks.length} · ${award.repeat.length?'Nên luyện lại':'Đã xong cả lượt!'}
          ${award.repeat.map(({origin,index})=>`<a href="#thu-${origin.id}~${index}">${origin.title} · Thế ${index+1} →</a>`).join('')}</div>`:award?`<div class="prize">${stars(award.rating)}<b>+${award.xp} XP</b><span>Tự giải ${award.right}/${l.tasks.length} câu</span></div>`:''}</section>
        ${task.steps.length>2?`<div id="playback">${q.history?`<div class="jumps"><button data-action="firstMove">Đầu ván</button><button data-action="startTask">Đề bài</button><button data-action="lastMove">Lời giải</button></div>`:''}<div class="caption"></div><div class="replay">
          <button data-action="previousMove" aria-label="Xem nước trước">${back}</button>
          <span>Xem lại · <b class="count"></b></span>
          <button data-action="nextMove" aria-label="Xem nước sau">${art('right')}</button>
        </div></div>`:''}
        ${session.quiz && award?.repeat?.length?button('repeatMissed','Luyện lại '+award.repeat.length+' thế khó','soft repeat-now'):''}
        <div class="actions">${award?button('again',session.memory?'Tập lại':session.quiz?'Ôn lượt mới':'Học lại'):''}
        ${!award?button('next','Câu tiếp theo'+art('next'),'primary'):`<a class="btn primary" href="${session.memory?'#luyen-nho':next?link(next):roadmap(l.level)}">${session.memory?'Về phòng luyện':next?'Bài tiếp theo':'Xem lộ trình'}${art('next')}</a>`}</div>
        ${tools()}
        ${!session.memory?`<a class="mini-origin" href="#luyen-nho">Mở sổ thế cờ →</a>`:''}`;
      if(task.steps.length>2)review(task.steps.length-1);
      stats();
      const c=controls.querySelector('.primary');
      c.focus({preventScroll:true});
      c.scrollIntoView({block:'nearest'});
    } else {
      const progress=task.total>1?`<div class="analysis-line"><b>Nước ${Math.min(task.total,Math.ceil(task.steps.length/2))}/${task.total}</b><span>${q.checksOnly?'Chiếu liên tiếp':q.mateIn?'Chiếu hết bắt buộc':q.history&&!q.opening?'Theo ván gốc':'Biến mẫu'}</span></div>`:'';
      controls.innerHTML=`${progress}<div id="comment" role="status"></div>
        <div class="actions">${button('retry','Làm lại')+button('hint',bulb+(task.seen?(q.squares?'Chỉ ô đúng':'Chỉ nước đi'):'Gợi ý'),'soft')}</div>
        <p class="help">${q.defend?'Mọi nước tránh được chiếu hết ngay lượt đáp đều được tính.':q.squares?'Chạm ô đúng để trả lời.':'Chọn quân rồi chạm ô đích. Các chấm tròn chỉ nước đi hợp lệ.'}</p>
        ${tools()}
        ${!q.squares&&!busy?`<p class="help"><button class="try-line" data-action="explore">Đấu thử từ đây</button> · Tính là dùng trợ giúp</p>`:''}`;
      notice();
    }
  }
  function clue(){
    const m=task.lines[0][0], start=m.slice(0,2), next=R.move(pos,m);
    const unit=B.pieceName(pos.board[start]);
    const action=R.check(next) ? (R.legal(next).length?'tạo một nước chiếu':'chiếu hết') :
      m[4]?'phong cấp đúng quân':pos.board[m.slice(2,4)]?'bắt quân đối phương':'đổi vị trí để chuẩn bị bước tiếp theo';
    return unit+' ở '+start+' có thể '+action+'. Em thử tìm ô đến nhé.';
  }
  function hintLesson(){
    needsHelp();
    if(task.seen){
      hint=task.q.prefer || task.lines[0][0];
      feedback={kind:'tip',text:B.describe(pos,hint)+'. Em thử làm theo trên bàn cờ nhé.'};
    }else{
      task.seen=true;
      feedback={kind:'tip',text:task.steps.length===1 ? task.q.hint : clue()};
    }
    practice();
  }
  // Xem lại đúng hai nước trên bàn. Nước thử không tham gia biên bản bài giải.
  function showTrial(end) {
    const t=task.trial;
    t.end=end;
    const start=task.pos, tried=R.move(start,t.move);
    pos=end?R.move(tried,t.reply):tried;
    last=end?t.reply:t.move;
    hint='';
    paint();
    const controls=$('#controls');
    controls.innerHTML=`<section class="answer counter" role="status">
        <h2>${end?'Vua bị chiếu hết':'Sau nước em thử'}</h2>
        <p>${names[start.turn]} đi ${B.describe(start,t.move)}. ${end?names[tried.turn]+' đáp '+B.describe(tried,t.reply)+' và chiếu hết.':'Em thấy đối thủ có thể chiếu hết ở đâu không?'}</p>
      </section><div class="actions">${button('trial',end?'Xem nước đi':'Xem nước đáp')+button('returnToTask','Thử cách khác','primary')}</div>`;
    const btn=controls.querySelector('[data-action="trial"]');
    btn.focus({preventScroll:true});
    btn.scrollIntoView({block:'nearest'});
  }
  function returnToTask(){
    task.trial=null;
    pos=task.pos;
    feedback=null;
    last='';
    practice();
    $('#board .sq[tabindex="0"]')?.focus({preventScroll:true});
    $('#board').scrollIntoView({block:'nearest'});
  }
  function play(m){
    if(busy || done || task?.demo || (m.length>2 && !R.legal(pos).includes(m))) return;
    if(game) return gameMove(m);
    const result=C.step(task,m);
    if(result.wrong){
      if(result.counter){
        needsHelp();
        task.trial={move:m,reply:result.counter};
        return showTrial(true);
      }
      const trap=task.q.traps?.[m];
      const alternative=trap && R.move(pos,m);
      if(!alternative || !R.check(alternative) || R.legal(alternative).length)needsHelp();
      const text=task.q.squares?'Em vừa chọn ô '+m+'. Thử tìm lại theo cột và hàng nhé.':
        B.describe(pos,m)+(task.q.history&&!task.q.opening?' hợp lệ nhưng khác ván gốc. Hãy thử tìm nước của kỳ thủ.':' đúng luật. Em thử tìm nước khác để đạt mục tiêu của câu nhé.');
      const missedCheck=task.q.checksOnly&&!R.check(R.move(pos,m));
      feedback={kind:'try',text:trap || (missedCheck?'Nước này không chiếu vua. Hãy giữ nhịp chiếu ở mọi lượt.':text)};
      practice();
      return;
    }
    hint='';last=m;
    if(!task.q.squares){
      pos=R.move(pos,m);
      task.steps.push({pos,move:m});
    }
    if(result.reply){
      busy=true;
      feedback={kind:'tip',text:'Đúng rồi! Đợi Oli đáp lại nhé.'};
      practice();
      timer=setTimeout(()=>{
        const reply=result.reply;
        const desc=B.describe(pos,reply);
        pos=R.move(pos,reply);last=reply;busy=false;
        task.steps.push({pos,move:reply});
        if(result.complete) return complete();
        task.seen=false;
        feedback={kind:'tip',text:'Oli đi '+desc+'. Đến lượt em.'};
        practice();
      },480);
    } else complete();
  }
  function complete(){
    if(HS.dang().id!==C.owner){location.reload();return}
    if(!task.assisted && !task.shown)remember('solve');
    done=true;
    if(session.quiz){
      session.prior.push(!task.assisted);
      if(session.prior.length===session.l.tasks.length){
        const right=session.prior.filter(Boolean).length;
        award={right,repeat:session.l.tasks.filter((_,i)=>!session.prior[i])};
      }
    }else award=C.finish(session,!task.assisted);
    if(task.q.history){
      let p=R.read();
      const start=[{pos:p,move:''}];
      for(const move of task.q.history){
        p=R.move(p,move);
        start.push({pos:p,move});
      }
      task.steps=start.concat(task.steps.slice(1));
    }
    practice();
  }

  const E=OliElo, signed=n=>n>0?'+'+n:String(n);
  function trend(p){
    if(!p.log.length)return '<p>Đồ thị sẽ xuất hiện sau ván đầu tiên.</p>';
    const rows=p.log.slice(-10), scores=[rows[0].after-rows[0].delta,...rows.map(r=>r.after)];
    const low=Math.min(...scores),high=Math.max(...scores);
    const points=scores.map((n,i)=>[6+i*288/(scores.length-1),high===low?35:63-56*(n-low)/(high-low)]);
    return `<svg class="trend" viewBox="0 0 300 70" role="img" aria-label="Điểm Elo lần lượt là ${scores.join(', ')}">
      <path d="M6 7H294M6 35H294M6 63H294" stroke="#cee4ed" stroke-dasharray="4 4"/>
      <polyline fill="none" stroke="#087761" stroke-width="3" stroke-linejoin="round" points="${points.join(' ')}"/>
      ${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#00755d"/>`).join('')}</svg>
      <p>${scores[0]} → ${p.rating} · ${signed(p.rating-scores[0])} điểm qua ${rows.length} ván gần nhất</p>`;
  }
  function arena(message=''){
    clear();game=task=session=board=null;
    const p=E.read(C.owner),n=E.total(p),a=p.active;
    document.title='Elo Oli · Cờ vua';
    if(dialog.open)dialog.close();
    match={level:a?.level||E.recommended(p),side:a?.side||(n%2?'b':'w'),local:false};
    main.innerHTML=`<section class="arena">
      <div class="rating">
        <div class="ranktop"><div><span class="cap">Elo Oli · ${n<E.placement?'Tạm tính':'Cá nhân'}</span>
          <h1>${p.rating}</h1></div>${piece('K')}</div>
        <p>${n<E.placement?'Định hạng · '+n+'/'+E.placement+' ván':'Đã đấu '+n+' ván'} · Cao nhất ${p.peak}</p>
        <div class="wdl"><span><b>${p.w}</b> Thắng</span><span><b>${p.d}</b> Hòa</span><span><b>${p.l}</b> Thua</span></div>
        ${trend(p)}
      </div>
      <div class="setup rated"><h2>${a?'Ván đang chơi':'Đấu xếp hạng'}</h2>
        ${message?`<p class="notice" role="alert">${message}</p>`:''}
        <p>Không dùng gợi ý hay đi lại. Rời trang để tạm dừng. Xin thua được tính như một ván thua.</p>
        <div id="ratedOptions"></div>
        <p class="rating-note">Điểm nội bộ trên thiết bị này. Mức của máy do Oli đặt, chưa hiệu chuẩn theo Elo FIDE.</p>
      </div>
      <div class="past"><h2>Lịch sử xếp hạng</h2>
        ${p.log.length?p.log.slice().reverse().map(r=>`<div class="past-row">
          <span>${new Date(r.at).toLocaleDateString('vi-VN')}</span>
          <span>${names[r.side]} · Oli ${E.bots[r.level-1]}</span>
          <b>${r.result===1?'Thắng':r.result===0?'Thua':'Hòa'}</b>
          <strong class="${r.delta<0?'down':''}">${signed(r.delta)}</strong><b>${r.after}</b>
        </div>`).join(''):'<p>Chưa có kết quả. Hãy chơi một ván để bắt đầu.</p>'}
      </div>
      <details><summary>Cách tính điểm</summary>
        <p>Khởi đầu 1.000 điểm. Năm ván đầu dùng hệ số 40, các ván sau dùng 24. Thắng được 1, hòa 0,5 và thua 0. Điểm mới bằng điểm cũ cộng hệ số nhân với chênh lệch giữa kết quả và điểm kỳ vọng, làm tròn đến số nguyên, tối thiểu 100.</p>
        <p>Kỳ vọng = 1 / (1 + 10<sup>((điểm máy − điểm em) / 400)</sup>). Hòa với máy mạnh hơn có thể tăng điểm. Chỉ ván xếp hạng mới tính Elo. Hồ sơ lưu 30 kết quả gần nhất. Sao lưu mang theo điểm đã chốt, ván dở chỉ lưu trên trình duyệt hiện tại.</p>
      </details></section>`;
    ratedOptions();
  }
  function ratedOptions(){
    const p=E.read(C.owner),a=p.active;
    $('#ratedOptions').innerHTML=!HS.ok?'<p>Hãy cho phép lưu dữ liệu để đấu xếp hạng.</p>':
      (a?`<h2>Em cầm ${names[a.side]} · Oli ${E.bots[a.level-1]}</h2><p>Đã đi ${a.moves.length} lượt.</p>`:
      `<h2>Chọn đối thủ</h2>${setting('level',levels.map((name,i)=>[i+1,name+'<br>'+E.bots[i]]),match.level)}
      <h2>Em cầm quân</h2>${setting('side',[['w',piece('K')+'Trắng'],['b',piece('k')+'Đen']],match.side)}`)+
      `<p class="forecast">Thắng ${signed(E.change(p,match.level,1))} · Hòa ${signed(E.change(p,match.level,.5))} · Thua ${signed(E.change(p,match.level,0))}</p>`+
      button('rated',a?'Tiếp tục ván đấu':'Bắt đầu tính Elo','primary');
  }
  function rated(){
    const a=E.open(C.owner,match.level,match.side);
    if(!a)return arena('Chưa lưu được ván. Kiểm tra dung lượng hoặc tải lại trang.');
    clear();
    match={level:a.level,side:a.side,local:false};
    flipped=a.side==='b';
    pos=R.read();
    game={rated:a,moves:a.moves.slice(),history:[pos],keys:[C.positionKey(pos)]};
    for(const m of a.moves){
      if(!R.legal(pos).includes(m))return arena('Không thể đọc biên bản đã lưu.');
      pos=R.move(pos,m);
      game.keys.push(C.positionKey(pos));game.history.push(pos);
    }
    frame(`<div class="eyebrow"><button data-action="pause">‹ Tạm dừng</button><span>Xếp hạng · ${E.read(C.owner).rating} Elo</span></div>
      <h1>Oli · ${E.bots[a.level-1]}</h1><p>Em cầm ${names[a.side]} · ${levels[a.level-1]}</p>`);
    refreshMatch();
    scrollTo(0,0);
  }
  function finishRated(result,reason,move=''){
    if(dialog.open)dialog.close();
    clearTimeout(timer);busy=false;
    const row=E.commit(C.owner,game.rated,move,result);
    if(!row)return arena('Không thể ghi kết quả. Kiểm tra ván đang lưu hoặc thẻ khác.');
    done=reason;
    paint();
    $('#controls').innerHTML=`<section class="answer rated-result" role="status">
      <h2>${result===1?'Em thắng!':result===0?'Em thua ván này':'Hòa cờ'}</h2>
      <p>${reason}</p><strong>${row.after-row.delta} → ${row.after} Elo (${signed(row.delta)})</strong>
      <p>${result===1?'Hãy thử sức với đối thủ tiếp theo.':'Xem lại biên bản để tìm thời điểm thế cờ thay đổi.'}</p></section>
      <div class="actions">${button('pause','Xem bảng Elo','primary')}</div>
      <div class="notation"><h2>Biên bản</h2><div class="record" tabindex="0">${game.moves.map((m,i)=>`<span>${i%2?'':Math.floor(i/2)+1+'. '}${B.describe(game.history[i],m)}</span>`).join('')}</div></div>`;
    stats();
  }

  function setting(name,values,active) {
    return `<div class="options">${values.map(([key,label])=>`<button data-option="${name}" data-value="${key}" aria-pressed="${key===active}">${label}</button>`).join('')}</div>`;
  }
  function lobby(){
    clear();game=null;task=null;session=null;
    pos=R.read();flipped=!match.local && match.side==='b';
    document.title='Đấu tập · Cờ vua · Oli';
    frame(`<div class="eyebrow"><a href="#lo-trinh">${back} Về lộ trình</a></div><h1>Đấu tập</h1>
      <p>Đấu tập không tính điểm. <a class="try-line" href="#elo">Đấu xếp hạng Elo →</a></p>`);
    busy=true;
    board.paint({pos,flip:flipped,locked:true});
    $('#turn').textContent='Trắng đi trước';
    choices();
  }
  function choices(){
    $('#controls').innerHTML=`<div class="setup">
      <h2>Bạn chơi</h2>${setting('local',[[false,'Đấu với Oli'],[true,'Hai người']],match.local)}
      ${match.local?'<p>Hai bạn lần lượt đi quân trên cùng một thiết bị. Có thể xoay bàn sau mỗi lượt.</p>':
        `<h2>Độ khó</h2>${setting('level',levels.map((v,i)=>[i+1,v]),match.level)}
        <h2>Em cầm quân</h2>${setting('side',[['w',piece('K')+'Trắng'],['b',piece('k')+'Đen']],match.side)}`}
      ${button('start','Bắt đầu ván cờ'+art('next'),'primary')}
      </div>`;
  }
  // Tách ván thử ra khỏi bài. Khi quay lại, giữ nguyên lượt đang tính.
  function explore(){
    if(busy || done || !task || task.q.squares)return;
    needsHelp();
    const paused={session,task,pos,flipped,last,match,head:$('.lead').innerHTML};
    match={side:pos.turn,local:false,level:3};
    clear();
    task=session=null;
    game={paused,moves:[],history:[pos],keys:[C.positionKey(pos)]};
    frame(`<div class="eyebrow"><button data-action="restore" style="display:flex">${back} Quay lại</button><span>Đấu thử</span></div>
      <h1>Thử phương án khác</h1><p>Em cầm ${names[pos.turn]}. Oli tự chọn nước đáp ở mức Thử thách. Em có thể đi lại bất cứ lúc nào.</p>`);
    refreshMatch();
  }
  function restore(){
    clear();
    const paused=game.paused;
    ({session,task,pos,flipped,last,match}=paused);
    game=null;
    frame(paused.head);
    practice();
  }
  function begin(){
    clear();
    pos=R.read();flipped=!match.local && match.side==='b';
    game={moves:[],history:[pos],keys:[C.positionKey(pos)]};
    frame(`<div class="eyebrow"><a href="#lo-trinh">${back} Về lộ trình</a><span>Đấu tập</span></div>
      <h1>${match.local?'Hai người chơi':'Oli · '+levels[match.level-1]}</h1>`);
    refreshMatch();
    scrollTo(0,0);
  }
  function gameMove(m) {
    pos=R.move(pos,m);
    game.history.push(pos);
    game.keys.push(C.positionKey(pos));
    game.moves.push(m);
    if(game.rated){
      const reason=C.outcome(pos,game.keys);
      if(reason){
        const mate=R.check(pos)&&!R.legal(pos).length;
        return finishRated(mate?Number(pos.turn!==match.side):.5,reason,m);
      }
      const updated=E.commit(C.owner,game.rated,m);
      if(!updated)return arena('Ván đã thay đổi hoặc chưa lưu được. Hãy mở lại ván đang lưu.');
      game.rated=updated;
    }
    feedback=null;hint='';
    refreshMatch();
  }
  function refreshMatch() {
    const {moves,keys,history}=game;
    pos=history.at(-1);last=moves.at(-1)||'';
    done=C.outcome(pos,keys);
    busy=!done && !match.local && pos.turn!==match.side;
    paint();
    const message=busy?'Oli đang nghĩ…':match.local?'Đến lượt '+names[pos.turn]:'Đến lượt em · '+names[pos.turn];
    const claim=pos.halfmove>=100 || keys.filter(k=>k===keys.at(-1)).length>=3;
    const canUndo=moves.length>(!match.local && history[0].turn!==match.side?1:0);
    const log=moves.map((m,i)=>`<span>${history[i].turn==='b'&&i?'':`<b>${history[i].fullmove}${history[i].turn==='b'?'…':'.'}</b> `}${B.describe(history[i],m)}</span>`).join('');
    $('#controls').innerHTML=`<div class="match" role="status">
      <h2>${done || message}</h2>
      <p>${done?'Em có thể xem lại các nước đã đi hoặc thử một ván mới.':R.check(pos)?'Vua '+B.color(pos.turn)+' đang bị chiếu. Tìm nước bảo vệ vua nào!':
        last ? names[history.at(-2).turn]+' vừa đi '+B.describe(history.at(-2),last)+'.':'Chạm quân muốn đi, rồi chạm vào một ô được đánh dấu.'}</p>
      </div><div id="comment" role="status"></div>
      ${!done && !busy && claim?button('claim','Yêu cầu hòa','soft'):''}
      ${game.rated?`<div class="actions">${button('pause','Tạm dừng')+button('resign','Xin thua')}</div>`:`<div class="actions">
        <button class="btn" data-action="undo" ${!canUndo?'disabled':''}>${undoIcon} Đi lại</button>
        ${game.paused?button('restore','Trở lại bài','primary'):done?button('restart','Ván mới','primary'):`<button class="btn soft" data-action="suggest" ${busy?'disabled':''}>${bulb} Gợi ý</button>`}
      </div>`}
      <div class="notation"><div><h2>Biên bản</h2>${!game.rated&&!game.paused&&!done?button('reset','Ván mới','link'):''}</div>
      <div class="record" tabindex="0">${log || '<p>Chưa có nước đi</p>'}</div></div>`;
    const list=$('.record');list.scrollTop=list.scrollHeight;
    notice();
    if(busy)timer=setTimeout(()=>{
      const m=OliOpponent(pos,match.level);
      if(m)gameMove(m);
    },420);
  }
  function undo() {
    if(game?.rated)return;
    clear();
    const {history,moves,keys}=game;
    do {
      if(!moves.length) break;
      history.pop();moves.pop();keys.pop();
    } while (!match.local && history.at(-1).turn!==match.side);
    refreshMatch();
  }
  function route(){
    clear();
    if (dialog.open)dialog.close();
    if(game?.paused)match=game.paused.match;
    game=task=session=board=null;
    T.leave();
    const hash=location.hash;
    const item=/^#thu-(.+)$/.exec(hash);
    const special=item && M.all().find(x=>x.id===item[1]);
    const training=!!special || ['#luyen-nho','#nho-vi-tri','#ma-tim-sao'].includes(hash);
    $('#training').setAttribute('aria-current',training?'page':'false');
    const lesson=C.lessons.find(l=>link(l)===hash);
    $('#map').setAttribute('aria-current',(training||hash==='#dau-tap'||hash==='#elo')?'false':'page');
    $('#match').setAttribute('aria-current',hash==='#dau-tap'?'page':'false');
    stats();
    $('#elo').setAttribute('aria-current',hash==='#elo'?'page':'false');
    const drill=/^#on-([1-9]\d*)$/.exec(hash);
    if(lesson){session=C.start(lesson);prepare()}
    else if(drill && C.levels[+drill[1]-1])quiz(+drill[1]-1);
    else if(special)memoryRound([special],'single');
    else if(hash==='#luyen-nho')T.hub();
    else if(hash==='#nho-vi-tri')T.start('photo');
    else if(hash==='#ma-tim-sao')T.start('horse');
    else if(hash==='#dau-tap')lobby();
    else if(hash==='#elo')arena();
    else map();
    if(!C.saved) main.insertAdjacentHTML('afterbegin','<p class="notice">Trình duyệt đang chặn lưu tiến độ. Em vẫn có thể học trong lần mở này.</p>');
    scrollTo(0,0);
  }
  function restartTask(){
    if(busy)return;
    const {assisted,shown,temporary}=task;
    prepare(true);
    Object.assign(task,{assisted,shown,temporary});
  }
  const actions={
    explore,restore,rated,returnToTask,
    listen,demo,
    demoBack:()=>demoStep(task.demo.cursor-1),
    demoNext:()=>demoStep(task.demo.cursor+1),
    tryAlone:restartTask,
    repeatMissed:()=>memoryRound(award.repeat.slice(),'hard'),
    pin:()=>{
      if(!M.toggle(C.owner,task.id))task.temporary=true;
      const b=$('[data-action="pin"]');
      b.outerHTML=pinButton();
      $('[data-action="pin"]')?.focus({preventScroll:true});
    },
    trial:()=>showTrial(!task.trial.end),
    pause:()=>{arena();scrollTo(0,0)},
    resign:()=>{if(game?.rated&&!done)popup('Xin thua ván này?',`<p>Kết quả thua sẽ được tính vào Elo Oli.</p><div class="actions">${button('close','Chơi tiếp')+button('confirmLoss','Xin thua','primary')}</div>`)},
    confirmLoss:()=>{dialog.close();if(game?.rated&&!done)finishRated(0,'Em đã xin thua.')},

    close:()=>dialog.close(),
    pieces:reference,
    firstMove:()=>review(0),
    startTask:()=>review(task.q.history.length),
    lastMove:()=>review(task.steps.length-1),
    previousMove:()=>review(task.cursor-1),
    nextMove:()=>review(task.cursor+1),
    flip:()=>{flipped=!flipped;paint();if(!game && !task) $('#turn').textContent='Trắng đi trước'},
    next:()=>prepare(),
    again:()=>{if(session.memory)return memoryRound(session.l.tasks.slice(),session.memory);if(session.quiz)return quiz(session.l.level);session=C.start(session.l,true);prepare()},
    hint:()=>{if(!busy)hintLesson()},
    retry:restartTask,
    start:begin,
    reset:()=>{if(!game.moves.length)lobby();else popup('Bắt đầu ván mới?',`<p>Ván đang chơi sẽ kết thúc.</p><div class="actions">${button('close','Chơi tiếp')+button('restart','Ván mới','primary')}</div>`)},
    restart:()=>{dialog.close();lobby();scrollTo(0,0)},
    undo,
    suggest:()=>{
      if(game?.rated)return;
      hint=OliOpponent(pos,3);
      feedback={kind:'tip',text:'Oli gợi ý '+B.describe(pos,hint)+'.'};
      paint();notice();
    },
    claim:()=>{
      if(game?.rated){
        if(!busy&&!done&&(pos.halfmove>=100||game.keys.filter(k=>k===game.keys.at(-1)).length>=3))
          finishRated(.5,'Hai bên hòa cờ theo yêu cầu.');
        return;
      }
      done='Hai bên hòa cờ.';
      paint();
      $('.match').innerHTML='<h2>Hòa cờ</h2><p>'+ (pos.halfmove>=100?'Mỗi bên đã đi 50 nước không đi tốt hay bắt quân.':'Thế cờ đã xuất hiện ít nhất 3 lần.')+'</p>';
      $('[data-action="claim"]').remove();
      $('.actions').innerHTML=game.paused?button('restore','Trở lại bài','primary'):button('restart','Ván mới','primary');
      $('.notation .link')?.remove();feedback=null;notice();
    }
  };
  document.addEventListener('click',e=>{
    if((location.hash==='#luyen-nho' || location.hash.startsWith('#thu-')) &&
        e.target.closest('a')?.getAttribute?.('href')===location.hash){
      e.preventDefault();
      return route();
    }
    const el=e.target.closest('button');
    if(!el || el.disabled)return;
    const d=el.dataset;
    if(d.train)return T.run(d.train,memoryRound);
    if(d.stage!==undefined) {
      location.hash=roadmap(+d.stage);
    }
    if(d.promotion){dialog.close();play(d.promotion)}
    if(d.option){
      match[d.option]=d.option==='local'?d.value==='true':d.option==='level'?+d.value:d.value;
      if(location.hash==='#elo')ratedOptions();
      else{
        flipped=!match.local && match.side==='b';
        board.paint({pos,flip:flipped,locked:true});
        choices();
      }
      $('button[data-option="'+d.option+'"][aria-pressed="true"]').focus({preventScroll:true});
    }
    if(d.action)actions[d.action]();
  });
  function sync(){
    if(HS.dang().id!==C.owner)location.reload();
    else stats();
  }
  window.addEventListener('hashchange',route);
  window.addEventListener('pageshow',e=>{if(e.persisted)sync()});
  window.addEventListener('storage',e=>{
    if(e.key==='hs.'+C.owner+'/bk.co-vua' || e.key==='hs.'+C.owner+'/'+M.key){
      C.sync();
      if(!board && location.hash==='#luyen-nho')T.hub();
      else if(!board && (paths.includes(location.hash)||!location.hash||location.hash==='#lo-trinh'))map();
    }
    else if(e.key==='hs.'+C.owner+'/'+E.key && location.hash==='#elo')arena('Kết quả hoặc ván đang chơi đã thay đổi ở thẻ khác.');
    else if(e.key==='tuSach.hoSo')sync();
  });
  BKTTS.onChange(()=>{if(task && !task.demo && !task.trial && !done && !busy)practice()});
  window.addEventListener('pagehide',()=>BKTTS.stop());
  try{if(localStorage.getItem('tuSach.fx')==='0')document.body.classList.add('still')}catch{}
  route();
})();
