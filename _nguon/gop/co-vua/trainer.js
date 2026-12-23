// Phòng luyện trí nhớ. Hai trò quan sát dùng bàn riêng, không gọi hàm chấm bài/ván.
(() => {
  'use strict';
  const C=OliCourse, R=OliRules, B=OliBoard, M=OliRecall, art=oliIcon;
  const $=s=>document.querySelector(s), main=$('#app');
  const piece=p=>`<span class="piece">${OliPiece(p)}</span>`;
  const side=p=>p===p.toUpperCase()?'trắng':'đen';
  const label=p=>B.pieceName(p)+' '+side(p);
  const btn=(act,text,style='',attrs='')=>`<button class="btn ${style}" data-train="${act}" ${attrs}>${text}</button>`;
  const link=(hash,text,style='')=>`<a class="btn ${style}" href="#${hash}">${text}</a>`;
  let size=3, level=-1, difficulty=1, game, tab='hard';
  const modes={mix:'Ôn xen kẽ',hard:'Thế khó',pins:'Đã ghim',due:'Đến hẹn',show:'Xem rồi đi lại'};
  const palette=(kind,values,selected)=>`<div class="choice-row">${values.map(([k,t])=>
    btn(kind+'-'+k,t,'',`aria-pressed="${k===selected}"`)).join('')}</div>`;
  const options=()=>`<label class="scope">Chọn nhóm bài<select id="recall-level">
    <option value="-1">Tất cả các nhóm</option>${C.levels.map((l,i)=>
      `<option value="${i}" ${i===level?'selected':''}>${l.name}</option>`).join('')}</select></label>`;
  const later=d=>d===M.today()+1?'Ngày mai':OLI_LOI.dStr(d).split('-').reverse().slice(0,2).join('/');
  const countText=n=>n+' thế';
  function strip(){
    const s=M.summary(C.owner);
    return `<a class="train-strip" href="#luyen-nho"><span class="train-tile">${piece('N')}${art('star')}</span>
      <span><strong>Phòng luyện trí nhớ</strong><small>${s.due?countText(s.due)+' đến hẹn':s.hard?
        countText(s.hard)+' cần ôn lại':'Xem rồi đi lại · Nhớ vị trí · Mã tìm sao'}</small></span>${art('next')}</a>`;
  }
  function summary(){
    const s=M.summary(C.owner);
    return `<div class="train-heading"><div><span class="cap">Cờ vua · Luyện trên bàn</span><h1>Phòng luyện trí nhớ</h1>
      <p>${s.due?countText(s.due)+' đến hẹn hôm nay.':s.later?'Lần ôn tiếp theo · '+later(s.later)+'.':'Mình tập vài thế ngắn nhé!'} Các lượt tập giữ nguyên sao, XP và Elo.</p>
      </div><img src="../oli-sprout.svg" alt=""></div>`;
  }
  function showList(){
    const s=M.read(C.owner), d=M.today();
    const items=M.all().filter(x=>{
      const r=s.cards[x.id];
      if(!r)return false;
      return tab==='pins'?r.pin:tab==='hard'?r.hard:tab==='due'?M.date(r) && M.date(r)<=d:r.last;
    }).sort((x,y)=>M.date(s.cards[x.id])-M.date(s.cards[y.id]));
    const counts=M.summary(C.owner);
    const empty={hard:'Khi em đi sai hoặc nhờ gợi ý, Oli sẽ giữ lại đúng thế cờ ấy ở đây.',
      pins:'Bấm “Ghim thế này” trong bài để lưu một thế em muốn tập cùng bố mẹ.',
      due:'Chưa có thế nào đến hẹn. Em có thể chọn một trò bên trên.',all:'Học một bài để xem lịch ôn của từng thế.'};
    $('#notes').innerHTML=`<div class="notetitle"><h2>Sổ thế cờ</h2>${items.length?btn('list','Luyện '+countText(Math.min(size,items.length)),'soft'):''}</div>
      ${palette('tab',[['hard','Thế khó · '+counts.hard],['pins','Đã ghim · '+counts.pins],['due','Đến hẹn · '+counts.due],['all','Lịch ôn']],tab)}
      ${items.length?`<div class="note-list">${items.map(x=>{
        const r=s.cards[x.id], due=M.date(r);
        return `<div class="note-item"><div><span>${x.origin.title} · Thế ${x.index+1}</span>
          <small>${due?(due<=d?'Đến hẹn':later(due)):'Chưa ôn'}${r.pin?' · Đã ghim':''}</small></div>
          <a href="#thu-${x.id}" aria-label="Tập lại ${x.origin.title} thế ${x.index+1}">Tập lại ${art('right')}</a></div>`;
      }).join('')}</div>`:`<p>${empty[tab]}</p>`}
      <details><summary>Oli hẹn ôn thế nào?</summary><p>Sau một ngày, em thử tự giải lại. Khi em làm đúng ngay vào ngày hẹn, lần sau cách 3, 7, 14 rồi 30 ngày. Nếu cần gợi ý, em sẽ gặp lại thế đó vào ngày mai. Em luôn có thể tập trước.</p>
      <p>Mỗi thế được theo dõi riêng từ khi em tập ở phiên bản này. Điểm cũ chỉ dùng để gợi ý bài. Lịch này dành cho việc tự đi quân, tách riêng với câu hỏi chọn đáp án ở Vườn trí nhớ.</p></details>`;
    return items;
  }
  function hub(focus=''){
    game=null;
    C.sync();
    document.title='Phòng luyện trí nhớ · Cờ vua · Oli';
    const s=M.summary(C.owner), mix=M.picks('mix',size,level);
    const demo=M.picks('show',size,level);
    main.innerHTML=`<section class="training">${summary()}
      <div class="train-grid">
        <section class="train-panel daily">
          <div class="notetitle"><h2>Ôn trên bàn cờ</h2>${piece('B')}</div>
          <p>Oli ưu tiên thế đến hẹn và bài em từng cần gợi ý. Em tự đi quân, Oli đáp lại.</p>
          ${options()}
          ${palette('size',[[3,'3 thế'],[5,'5 thế'],[7,'7 thế']],size)}
          ${btn('mix','Tự giải '+countText(mix.length)+art('next'),'primary')}
          ${demo.length?btn('show','Xem rồi đi lại · '+countText(demo.length),'demo-link'):'<small>Chọn nhóm bài có chuỗi nước đi để xem mẫu.</small>'}
          <small>Chọn “Xem rồi đi lại” để xem từng nước mẫu, sau đó tự đi từ đầu.</small>
        </section>
        <section class="train-panel mini-games">
          <div class="notetitle"><h2>Trò chơi quan sát</h2>${piece('N')}</div>
          <p>Chơi 3 vòng ngắn. Không cần chạy đua với đồng hồ.</p>
          ${palette('difficulty',[[1,'Dễ'],[2,'Vừa'],[3,'Khó']],difficulty)}
          <a class="game-pick photo" href="#nho-vi-tri"><span class="train-tile">${piece('Q')}</span>
            <span>Nhớ vị trí<small>Đặt lại ${difficulty} quân vừa biến mất.</small></span>${art('right')}</a>
          <a class="game-pick horse" href="#ma-tim-sao"><span class="train-tile">${piece('N')}${art('star')}</span>
            <span>Mã tìm sao<small>Chạm đích sau ${difficulty+1} bước nhảy.</small></span>${art('right')}</a>
        </section>
      </div>
      <section class="train-panel" id="notes"></section>
      <a href="../st/vuon.html" class="to-garden">Ôn trắc nghiệm trong Vườn trí nhớ →</a>
    </section>`;
    if(!focus)tab=s.due?'due':s.hard?'hard':s.pins?'pins':s.later?'all':'hard';
    showList();
    $('#recall-level').addEventListener('change',e=>{
      level=+e.target.value;
      hub('#recall-level');
    });
    if(focus)$(focus)?.focus({preventScroll:true});
  }
  // Khoảng cách chính xác của mã trên bàn trống. Có thể đi mọi đường ngắn nhất.
  const files='abcdefgh', squares=[...files].flatMap(f=>Array.from({length:8},(_,i)=>f+(i+1)));
  const jumps=Object.fromEntries(squares.map(a=>[a,squares.filter(b=>
    Math.abs((a.charCodeAt(0)-b.charCodeAt(0))*(a[1]-b[1]))===2)]));
  function distances(target){
    const queue=[target], result={[target]:0};
    for(const sq of queue)for(const next of jumps[sq])if(!(next in result)){
      result[next]=result[sq]+1;
      queue.push(next);
    }
    return result;
  }
  function hidePieces(original,n){
    const board={...original.board};
    const available=M.shuffled(Object.keys(board));
    const choices=[];
    for(const s of available)if(!choices.some(t=>board[t]===board[s]) && choices.length<n)choices.push(s);
    for(const s of available)if(!choices.includes(s) && choices.length<n)choices.push(s);
    const missing=choices.map(s=>({sq:s,p:board[s]}));
    for(const s of choices)delete board[s];
    return {pos:{...original,board},missing};
  }
  function start(type){
    // Dùng những thế trong khóa học. Lọc thế đông quân khi bắt đầu ở mức dễ.
    const all=type==='photo'?M.all().filter(x=>!x.origin.tasks[x.index].squares):[];
    const candidates=M.shuffled(all.filter(x=>C.score(x.origin)));
    const pool=[],seen=new Set();
    for(const item of [...candidates,...M.shuffled(all)]){
      const pos=C.task({l:item.origin},item.index).pos;
      const n=Object.keys(pos.board).length, layout=R.fen(pos).split(' ')[0];
      if(n<difficulty+2 || n>[0,6,10,20][difficulty] || seen.has(layout))continue;
      seen.add(layout);
      pool.push({item,pos});
      if(pool.length===3)break;
    }
    game={type,n:0,clean:0,pool,starts:M.shuffled(squares)};
    round();
  }
  function round(){
    const g=game, horse=g.type==='horse';
    document.title=(horse?'Mã tìm sao':'Nhớ vị trí')+' · Cờ vua · Oli';
    g.finished=g.helped=false;
    g.hint='';
    g.message='';
    if(horse){
      g.start=g.starts[g.n];
      const possible=distances(g.start);
      g.goal=M.shuffled(squares.filter(s=>possible[s]===difficulty+1))[0];
      g.distance=distances(g.goal);
      g.path=[g.start];
    }else{
      const {pos,item}=g.pool[g.n];
      g.original=pos;
      g.item=item;
      g.hide=hidePieces(pos,difficulty);
      g.study=true;
      g.index=0;
    }
    main.innerHTML=`<section class="work mini-board"><div class="lead">
      <div class="eyebrow"><a href="#luyen-nho">‹ Phòng luyện</a><span>Vòng ${g.n+1} / 3</span></div>
      <h1>${horse?'Mã tìm sao':'Nhớ vị trí'}</h1>
      <p id="mini-prompt"></p></div>
      <div class="play"><div id="board" class="board"></div></div>
      <div id="controls" aria-live="polite"></div></section>`;
    g.board=new B($('#board'),{play:handleTap});
    renderGame();
    scrollTo(0,0);
  }
  function handleTap(s){
    const g=game;
    if(!g || g.finished || g.study)return;
    if(HS.dang().id!==C.owner)return location.reload();
    g.hint='';
    if(g.type==='horse'){
      const from=g.path.at(-1);
      if(!jumps[from].includes(s)){
        g.helped=true;
        g.message='Mã đi hình chữ L. Đi hai ô theo một hướng, rồi rẽ ngang một ô nhé.';
      }else if(g.distance[s]!==g.distance[from]-1){
        g.helped=true;
        g.message='Mã nhảy được tới '+s+', nhưng sẽ cần nhiều bước hơn. Em thử ô khác nhé.';
      }else{
        g.path.push(s);
        g.message='Đúng rồi! Còn '+g.distance[s]+' bước.';
        g.finished=s===g.goal;
      }
    }else{
      const target=g.hide.missing[g.index];
      if(target.sq!==s){
        g.helped=true;
        g.message=g.hide.pos.board[s]?'Ô này đã có quân. Em chọn một ô trống nhé.':'Chưa đúng vị trí. Thử nhớ quân này ở gần quân nào nhé.';
      }else{
        g.hide.pos.board[s]=target.p;
        g.index++;
        g.finished=g.index===difficulty;
        g.message='Đúng ô '+s+'! Tìm tiếp nào.';
      }
    }
    if(g.finished && !g.helped)g.clean++;
    renderGame();
  }
  function renderGame(){
    const g=game, horse=g.type==='horse', end=g.finished, move=g.path?.at(-1);
    const target=g.hide?.missing[g.index];
    const pos=horse?{board:{[move]:'N'},turn:'w'}:g.study?g.original:g.hide.pos;
    g.board.paint({pos,flip:false,tap:true,puzzle:true,locked:end || !!g.study,hint:g.hint});
    if(!horse){
      for(const cell of g.board.cells){
        const marked=g.study && g.hide.missing.some(o=>o.sq===cell.dataset.square);
        cell.classList.toggle('to-remember',!!marked);
        if(marked)cell.setAttribute('aria-label',cell.dataset.square+' · '+label(cell.dataset.unit)+' · Hãy nhớ vị trí');
      }
    }
    if(horse){
      for(const cell of g.board.cells){
        const goal=cell.dataset.square===g.goal && !end;
        cell.classList.toggle('star-goal',goal);
        if(goal)cell.setAttribute('aria-label',g.goal+' · ngôi sao');
      }
    }
    $('#mini-prompt').textContent=horse?'Chạm ô mã sẽ nhảy đến. Đi từ '+g.start+' đến ngôi sao ở '+g.goal+' trong '+(difficulty+1)+' bước.':
      g.study?'Nhớ vị trí của '+difficulty+' quân viền xanh. Khi sẵn sàng, em bấm “Ẩn quân”.':
        end?'Em đặt lại đủ quân rồi!':'Chạm vào ô ban đầu của '+label(target.p).toLowerCase()+'.';
    const trail=g.hide?.missing.map(o=>label(o.p)+' '+o.sq).join(' · ');
    $('#controls').innerHTML=end?`<section class="answer"><h2>${art('check')}${horse?'Đã lấy sao!':'Đủ quân rồi!'}</h2>
      <p>${horse?g.path.join(' → '):trail}</p>
      <p>Tự làm ${g.clean}/${g.n+1} vòng</p></section>
      ${!horse?`<a class="mini-origin" href="#bai-${g.item.origin.id}">${g.item.origin.title} →</a>`:''}
      <div class="actions">${link('luyen-nho','Về phòng luyện')}${g.n<2?btn('advance','Vòng tiếp →','primary'):btn('restart','Chơi lượt mới','primary')}</div>`:
      `<div class="mini-target">${horse?piece('N')+' Còn '+g.distance[move]+' bước':
        g.study?g.hide.missing.map(o=>piece(o.p)).join(' '):piece(target.p)+label(target.p)+' · '+(g.index+1)+'/'+difficulty}</div>
      <div id="comment" class="${g.hint?'tip':'try'}">${g.message}</div>
      <div class="actions">${g.study?btn('hide','Ẩn quân','primary'):btn(horse?'resetPath':'peek',horse?'Từ đầu':'Nhìn lại')+btn('clue','Gợi ý','soft')}</div>`;
  }
  function run(act,practice){
    if(HS.dang().id!==C.owner)return location.reload();
    if(['mix','show'].includes(act))return practice(M.picks(act,size,level),act);
    if(act==='list')return practice(showList().slice(0,size),tab);
    const [type,value]=act.split('-');
    if(type==='tab'){
      tab=value;
      showList();
      $(`[data-train="${act}"]`)?.focus({preventScroll:true});
      return;
    }
    if(type==='size' || type==='difficulty'){
      if(type==='size')size=+value;
      else difficulty=+value;
      return hub(`[data-train="${act}"]`);
    }
    const g=game;
    if(!g)return;
    if(act==='restart')return start(g.type);
    if(act==='advance' && g.finished && g.n<2){g.n++;return round()}
    if(g.finished)return;
    g.message=g.hint='';
    if(act==='hide')g.study=false;
    if(act==='peek'){g.study=true;g.helped=true}
    if(act==='resetPath')g.path=[g.start];
    if(act==='clue'){
      g.helped=true;
      const current=g.path?.at(-1);
      g.hint=current?jumps[current].find(s=>g.distance[s]===g.distance[current]-1):g.hide.missing[g.index].sq;
      g.message='Em thử ô '+g.hint+' được tô xanh nhé.';
    }
    renderGame();
    if(act==='hide')$('#board .sq[tabindex="0"]')?.focus({preventScroll:true});
  }
  globalThis.OliTrainer={hub,strip,start,run,modes,distances,jumps,hidePieces,leave:()=>{game=null}};
})();
