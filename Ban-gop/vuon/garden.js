(() => {
  'use strict';
  const G=OliGarden, art=GardenArt, $=s=>document.querySelector(s), main=$('#garden');
  const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const friends=['Bọ rùa','Ong mật','Bướm tím','Chim xanh','Thỏ trắng','Cáo nhỏ'];
  const views=['Đồi xanh','Vịnh biển','Hoàng hôn','Đêm sao'];
  const stages=['Đất mới','Mầm nhỏ','Lá non','Nụ xinh','Hoa nở','Kết quả'];
  const drop=`<svg class="water" viewBox="0 0 26 32" aria-hidden="true"><path fill="#269ade" d="M13 0C11 6 1 14 1 20a12 12 0 0 0 24 0C25 14 15 6 13 0Z"/><path stroke="#d1f7ff" fill="none" stroke-linecap="round" stroke-width="3" d="M6 21q0 4 4 5"/></svg>`;
  const button=(act,label,cls='',v='',attrs='')=>
    `<button type="button" class="${cls}" data-act="${act}" data-v="${esc(v)}" ${attrs}>${label}</button>`;
  const option=(id,title,current)=>`<option value="${esc(id)}" ${id===current?'selected':''}>${esc(title)}</option>`;
  const when=d=>d<=G.today()?'Hôm nay':d===G.today()+1?'Ngày mai':OLI_LOI.dStr(d).slice(5).split('-').reverse().join('/');
  const link=i=>`<a class="text" href="../${esc(i.url)}">${i.book.lessons?'Mở môn học':'Xem bài gốc'} →</a>`;
  let owner,grade,state,filter='',size=3,round,plan,token=0,offline=false,showAll=false;
  function read() {
    if (!offline) state=G.read(owner);
  }
  function save() {
    if (!G.save(owner,state)) {
      offline=true;
      $('#storage').hidden=false;
      return false;
    }
    return true;
  }
  function paint(html,top=true) {
    main.innerHTML=html;
    if (top) {
      main.focus({preventScroll:true});
      scrollTo(0,0);
    }
  }
  function open() {
    const h=HS.dang();
    owner=h.id;
    offline=false;
    $('#storage').hidden=HS.ok;
    grade=+(location.search.match(/[?&]lop=([1-5])(?:&|$)/)?.[1] || h.lop || 1);
    filter=location.hash.startsWith('#bai-') ? location.hash.slice(5) : '';
    const item=G.skills.get(filter);
    if (!item) filter='';
    else if (item.book.n.startsWith('lop-')) grade=+item.book.n.slice(-1);
    $('#profile').textContent=h.hinh+' '+HS.goi(h);
    try {document.body.classList.toggle('still',localStorage.getItem('tuSach.fx')==='0')} catch {}
    dashboard();
  }
  function guard() {
    if (HS.dang().id!==owner) {open(); return false}
    if (round && round.day!==G.today()) {dashboard(); return false}
    return true;
  }
  function journalRow(i) {
    const p=state.skills[i.id];
    return `<li><span class="mini">${art.plant(p.stage,i.index%5)}</span>
      <span><small>${esc(i.book.t)} · ${p.weak?'Ôn kỹ hơn':stages[p.stage]}</small>
      <strong>${esc(i.title)}</strong></span>
      ${button('focus',when(p.due)+' ›',p.due<=G.today()?'ready':'',i.id,`aria-label="Ôn ${esc(i.title)} · ${when(p.due)}"`)}</li>`;
  }
  function choices(what,names,milestones) {
    return names.map((name,i)=>{
      const locked=state.drops<milestones[i];
      const icon=what==='friend'?art.prize(i):`<span class="swatch color${i}"></span>`;
      return button(what,`${icon}${name}${locked?`<small>${milestones[i]} giọt</small>`:''}`,'',i,
        locked?'disabled':`aria-pressed="${state[what]===i}"`);
    }).join('');
  }
  function dashboard(top=true,focus='') {
    ++token;
    BKTTS.stop();
    round=null;
    read();
    const d=G.today(), c=state.days[d] || {tried:0,drops:0};
    $('#home').href='../index.html#lop-'+grade;
    const single=G.skills.get(filter), book=single?.book || G.books.get(filter);
    const eligible=[...G.books.values()].filter(b=>G.inGrade(b,grade));
    const entries=G.list(state).filter(i=>G.inGrade(i.book,grade));
    const seen=entries.filter(i=>single?single.id===i.id:!book||i.book===book);
    const due=seen.filter(i=>i.p.due<=d);
    plan=G.plan(state,grade,filter,size);
    const pots=entries.slice().sort((a,b)=>b.p.last-a.p.last || b.p.tried-a.p.tried).slice(0,5);
    const scene=art.scene(Array.from({length:5},(_,i)=>pots[i]?.p.stage || 0),state.season);
    const next=G.prizes.find(n=>n>state.drops);
    const allDone=seen.length && !due.length && seen.every(i=>i.p.tried===d);
    const prompts=single?single.title:due.length?`${due.length} bài đến lượt ôn`:allDone?'Đã tưới xong hôm nay!':
      seen.length?'Cùng ôn trước ngày hẹn':book||entries.length?'Gieo mầm mới':'Cùng gieo mầm đầu tiên';
    const help=due.length?'Mỗi bài một câu. Câu chưa nhớ sẽ quay lại cuối lượt.':
      seen.length?`Hẹn ôn · ${when(Math.min(...seen.map(i=>i.p.due)))}. Em có thể nghỉ hoặc luyện thêm.`:
      'Tự nghĩ đáp án, rồi chọn. Mỗi bài là một mầm cây.';
    const group=(key,title)=>`<optgroup label="${title}">${eligible.filter(b=>b.n===key)
      .map(b=>option(b.k,b.t,book?.k)).join('')}</optgroup>`;
    paint(`<div class="title-line"><h1>Vườn trí nhớ</h1><span class="balance">${drop}${state.drops} giọt</span></div>
      <div class="layout">
        <section class="garden-box vista">
          <div class="scene">${scene}${state.drops?`<span class="buddy" role="img" aria-label="${friends[state.friend]}">${art.prize(state.friend)}</span>`:''}</div>
          <div class="scene-info">
            <div class="row"><strong>${pots.length?'Cây em vừa chăm':'Vườn của em'}</strong>
              <span class="count">${c.drops}/${G.maxDrops} giọt hôm nay</span></div>
            <div class="meter"><i style="width:${c.drops/G.maxDrops*100}%"></i></div>
            <p>${next?`Thêm ${next-state.drops} giọt để đón ${friends[G.prizes.indexOf(next)]}.`:'Em đã đón đủ 6 người bạn!'}
              ${pots.length?'Ôn đúng vào ngày hẹn để cây lớn.':'Trả lời đúng hoặc sửa đúng để nhận giọt nước.'}</p>
          </div>
        </section>
        <section class="garden-box play">
          <div class="row"><label class="grade">Lớp <select data-choice="grade" aria-label="Chọn lớp">${[1,2,3,4,5].map(i=>option(i,i,grade)).join('')}</select></label>
            ${single?button('mix','Ôn nhiều môn','text'):`<div class="pills" aria-label="Số câu tối đa">${[3,5,7].map(n=>button('size',n+' câu','',n,`aria-pressed="${size===n}"`)).join('')}</div>`}</div>
          <select data-choice="book" aria-label="Chọn môn ôn tập">${option('','Ôn xen kẽ các môn',book?.k || '')}
            ${group('lop-'+grade,'Lớp '+grade)+group('chung','Học chung')+group('mo-rong','Khám phá')}</select>
          ${book?`<select data-choice="lesson" aria-label="Chọn bài">${option(book.k,'Oli chọn bài cho em',filter)}
            ${book.items.map(i=>option(i.id,i.title,filter)).join('')}</select>`:''}
          <h2>${esc(prompts)}</h2><p>${help}</p>
          ${!single?`<div class="tags">${[...new Set(plan.map(i=>i.book.t))].map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
          ${button('start',(allDone?'Luyện thêm':'Bắt đầu')+' · '+plan.length+' câu →','go')}
          ${single?link(single):book?.lessons?'<small>Bộ câu ôn riêng của Vườn. '+link(book.items[0])+'</small>':''}
        </section>
        <section class="garden-box notebook"><h2>Lịch chăm cây</h2>
          ${entries.length?`<ul>${entries.slice(0,showAll?entries.length:5).map(journalRow).join('')}</ul>
            ${entries.length>5?button('more',showAll?'Thu gọn':`Xem cả ${entries.length} bài`,'text'):''}`:
            `<p>Chọn một môn để gieo mầm, hoặc học từ <a class="text" href="../index.html#lop-${grade}">trang học</a> rồi quay lại đây.</p>`}
          <details ${entries.length?'':'open'}><summary>Cây lớn thế nào?</summary>
            <div class="progression">${stages.slice(1).map((t,i)=>`<span>${art.plant(i+1,i)}${t}</span>`).join('')}</div>
            <p>Khi em tự nhớ đúng vào ngày hẹn, cây lớn thêm một bậc. Các lần ôn cách nhau 1, 3, 7, 14, rồi 30 ngày. Nếu quên, ngày mai mình thử lại. Cây vẫn còn nguyên.</p>
          </details>
        </section>
        <section class="garden-box collection"><h2>Bạn trong vườn</h2>
          <p>Chạm vào một bạn đã mở để rủ bạn ấy vào vườn.</p>
          <div class="friends">${choices('friend',friends,G.prizes)}</div>
          <h3>Đổi phong cảnh</h3>
          <div class="seasons">${choices('season',views,G.seasons)}</div>
          <small>Trả lời đúng hoặc sửa đúng được 1 giọt và 3 XP. Mỗi bài tính một lần, tối đa 5 bài mỗi ngày.</small>
        </section>
      </div>`,top);
    if (focus) $(focus)?.focus({preventScroll:true});
  }

  function shuffled(values) {
    const out=values.slice();
    for (let i=out.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [out[i],out[j]]=[out[j],out[i]];
    }
    return out;
  }
  async function getCard(item) {
    const {book,key,id,index}=item, prev=state.skills[id];
    const revisit=!!(prev?.weak && prev.seed);
    const seed=revisit?prev.seed:1+Math.floor(Math.random()*4294967294);
    const cards=book.lessons?book.lessons[index].cards:
      await (book.k.startsWith('sotay-')?OliQuestions:OliSpecial).get(book.k,key,seed);
    if (!cards?.length) throw new Error('Chưa có thẻ');
    let pos=revisit ? prev.pos % cards.length : Math.floor(Math.random()*cards.length);
    if (!revisit && prev?.seed && pos===prev.pos) pos=(pos+1)%cards.length;
    return {item,seed,pos,q:cards[pos]};
  }
  function prompt(label) {
    return `<div class="row"><b>${label}</b>${button('exit','Về vườn','text')}</div>`;
  }
  async function next() {
    const ticket=++token;
    BKTTS.stop();
    const r=round;
    if (r.at>=r.queue.length) return finish(r);
    const job=r.queue[r.at];
    const label=job.retry?`Thử lại · ${r.at-r.total+1}/${r.queue.length-r.total}`:`Câu ${r.at+1} / ${r.total}`;
    r.current=null;
    paint(`<section class="quiz garden-box">${prompt(label)}<p role="status">Đang mở câu hỏi…</p></section>`);
    try {
      const c=job.retry?job:await getCard(job.item);
      if (ticket!==token || !guard()) return;
      const {q,item}=c;
      r.current=c;
      c.order=shuffled(q.words || q.opts);
      if (q.words && c.order.every((w,i)=>w===q.words[i])) c.order.push(c.order.shift());
      c.picked=[];
      c.done=false;
      // Nhiều sổ dùng lời đọc như một gợi ý. Trước khi chấm, chỉ đọc đề ở các dạng này.
      const hideVoice=q.words || ['Ghép âm','Vần','Điền chữ'].includes(q.tag);
      c.voice=hideVoice?q.q:(q.en||q.say||q.q);
      c.lang=!hideVoice && q.en?'en':'vi';
      const audio=BKTTS.has(c.lang)?button('say','Nghe đọc','text'):'';
      const long=q.q.length>95?'long':'';
      paint(`<section class="quiz garden-box">${prompt(label)}
        <div class="meter"><i style="width:${100*r.at/r.queue.length}%"></i></div>
        <div class="row"><span class="topic">${esc(item.book.t)} · ${esc(item.title)}</span>${audio}</div>
        <h1 class="${long}">${esc(q.q)}</h1>
        ${q.vis?`<div class="st-vis">${q.vis}</div>`:''}
        <div id="answers"><p>${q.words?'Mở các mảnh rồi xếp theo thứ tự nhé.':'Em thử nói đáp án trước nhé.'}</p>
          ${button('reveal',q.words?'Mở các mảnh ghép':'Hiện lựa chọn','go')}</div>
        <div id="result" role="status" tabindex="-1"></div></section>`);
    } catch {
      if (ticket===token) paint(`<section class="quiz garden-box">${prompt(label)}
        <h2>Chưa mở được câu này</h2><p>Em thử tải lại hoặc xem bài học nhé.</p>
        ${button('reload','Thử lại','go')}${link(job.item)}</section>`);
    }
  }
  function answers(c) {
    const {q,picked,order}=c;
    c.visible=true;
    const pieces=q.words?`<div class="built">${picked.map(i=>button('undo',esc(order[i]),'piece',i)).join('')||'Chạm vào từng mảnh để sắp xếp.'}</div>
      <div class="pieces">${order.map((w,i)=>button('put',esc(w),'piece',i,picked.includes(i)?'disabled':'')).join('')}</div>
      ${button('check','Kiểm tra','go','',picked.length===order.length?'':'disabled')}`:
      `<div class="options ${order.some(s=>s.length>16)?'wide':''}">${order.map((w,i)=>button('answer',`<span>${'ABCD'[i]}</span>${esc(w)}`,'',i)).join('')}</div>`;
    $('#answers').innerHTML=pieces+button('pass','Em chưa nhớ','text');
    $('#answers button:not(:disabled)')?.focus({preventScroll:true});
  }
  function reflection(c) {
    const key=c.item.book.k;
    if (c.q.words) return 'Đọc cả câu vừa xếp. Em thử nhắc lại khi không nhìn các mảnh nhé.';
    if (c.q.vis) return 'Chỉ vào phần hình giúp em tìm được đáp án nhé.';
    if (/^(sotay-(ta|phon)|gd-tv)/.test(key)) return 'Em thử nói thêm một câu có từ vừa ôn nhé.';
    if (c.q.opts[0]==='Sai') return 'Em sẽ đổi chỗ nào để câu này đúng?';
    if (c.q.opts[0]==='Đúng') return 'Em thử nghĩ một ví dụ giống câu này nhé.';
    return 'Nếu bạn hỏi “Vì sao?”, em sẽ giải thích thế nào?';
  }
  function gradeAnswer(c,choice) {
    if (c.done) return;
    c.done=true;
    BKTTS.stop();
    const {q,item,seed,pos,retry}=c;
    const answer=q.words?q.words.join(q.sep??' ')+(q.end||''):q.opts[0];
    const ok=choice!==null && (q.words ? c.picked.every((n,i)=>c.order[n]===q.words[i]) : choice===answer);
    const r=round;
    read();
    const result=G.record(state,item.id,ok,seed,pos,retry);
    const synced=save();
    let xp=0;
    if (result.reward) {
      r.drops++;
      if (synced && window.OLI) xp=OLI.mini()?.xp || 0;
    }
    if (!retry) {
      if (ok) r.correct++;
      else r.queue.push({item,seed,pos,q,retry:true});
    } else if (ok) r.fixed++;
    if (result.grew) r.grown++;
    const msg=ok?(retry?'Em đã sửa đúng!':result.grew?'Cây lớn thêm một bậc!':'Đúng rồi!'):
      retry?'Mai mình thử lại nhé!':'Cùng xem lại nhé!';
    $('#answers').innerHTML='';
    const selected=choice!==null && !ok ? `<p>Em chọn <s>${esc(choice)}</s></p>`:'';
    $('#result').innerHTML=`<div class="feedback ${ok?'yes':'again'}">
      <div class="row"><strong>${msg}</strong>${result.reward?`<b class="balance">${drop}+1${xp?' · +'+xp+' XP':''}</b>`:''}</div>
      ${selected}<p>Đáp án đúng <b>${esc(answer)}</b></p>
      <p>${esc(q.ex || reflection(c))}</p>
      <small>${!ok&&!retry?'Cuối lượt, em thử lại câu này nhé.':'Hẹn ôn · '+when(result.due)}</small></div>
      ${button('next',r.at===r.queue.length-1?'Xem kết quả':r.at+1===r.total?'Thử lại câu vừa quên':'Câu tiếp theo →','go')}`;
    $('#result').focus({preventScroll:true});
    $('#result').scrollIntoView({block:'nearest'});
  }
  function finish(r) {
    const newFriend=G.prizes.some(n=>r.before<n && n<=state.drops)?state.friend:-1;
    const due=r.queue.slice(0,r.total).map(({item})=>({...item,p:state.skills[item.id]}));
    const title=newFriend>=0?`Chào ${friends[newFriend]}!`:r.grown?'Cây của em lớn rồi!':r.fixed?'Em đã sửa được câu khó!':'Xong một lượt rồi!';
    const artEnd=newFriend>=0?art.prize(newFriend):art.plant(due[0].p.stage,1);
    round=null;
    paint(`<section class="quiz garden-box end">
      <div class="prize">${artEnd}</div><h1>${title}</h1>
      <p>Đúng ngay ${r.correct}/${r.total} câu${r.fixed?' · Sửa đúng '+r.fixed+' câu':''}${r.drops?' · +'+r.drops+' giọt':''}</p>
      <p>${r.grown?r.grown+' cây lớn thêm một bậc. ':''}Em nghỉ mắt một chút nhé.</p>
      ${button('exit','Về vườn xem cây','go')}
      <h2>Lần ôn tiếp theo</h2>
      <ul>${due.map(i=>`<li><span><small>${esc(i.book.t)} · ${when(i.p.due)}</small><strong>${esc(i.title)}</strong></span>${link(i)}</li>`).join('')}</ul>
    </section>`);
  }

  main.addEventListener('change',e=>{
    if (!guard() || round) return;
    const {choice}=e.target.dataset, v=e.target.value;
    if (choice==='grade') {grade=+v;filter=''}
    else if (choice==='book' || choice==='lesson') filter=v;
    showAll=false;
    dashboard(false,`[data-choice="${choice}"]`);
  });
  main.addEventListener('click',e=>{
    const b=e.target.closest('button[data-act]');
    if (!b || b.disabled || !guard()) return;
    const {act,v}=b.dataset, n=+v, r=round, c=r?.current;
    if (act==='exit' || act==='mix') {filter='';dashboard();return}
    if (act==='start' && !r) {
      round={queue:plan.map(item=>({item})),total:plan.length,at:0,day:G.today(),
        before:state.drops,correct:0,fixed:0,drops:0,grown:0};
      return next();
    }
    if (!r) {
      if (act==='size') size=n;
      if (act==='focus') {filter=v;return dashboard()}
      if (act==='more') showAll=!showAll;
      if (act==='friend'||act==='season') {
        read();
        if (state.drops<(act==='friend'?G.prizes:G.seasons)[n]) return;
        state[act]=n;
        save();
      }
      return dashboard(false,`[data-act="${act}"][data-v="${v}"]`);
    }
    if (act==='reload') return next();
    if (!c) return;
    if (act==='say') return BKTTS.speak(c.voice,{lang:c.lang});
    if (act==='next' && c.done) {r.at++;return next()}
    if (c.done) return;
    if (act==='reveal') return answers(c);
    if (!c.visible) return;
    if (act==='pass') return gradeAnswer(c,null);
    if (act==='answer' && c.q.opts && c.order[n]!=null) return gradeAnswer(c,c.order[n]);
    if (!c.q.words) return;
    if (act==='put' && !c.picked.includes(n) && c.order[n]!=null) c.picked.push(n);
    if (act==='undo') c.picked=c.picked.filter(i=>i!==n);
    if (act==='check' && c.picked.length===c.order.length)
      return gradeAnswer(c,c.picked.map(i=>c.order[i]).join(c.q.sep??' ')+(c.q.end||''));
    answers(c);
  });
  addEventListener('hashchange',open);
  addEventListener('pageshow',e=>{if(e.persisted && guard() && !round) dashboard(false)});
  addEventListener('storage',()=>{ if (guard() && !round) dashboard(false) });
  open();
})();
