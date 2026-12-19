(()=>{
  'use strict';
  const B=window.OliStudioBook, M=window.OliStudio, art=window.oliIcon;
  const $=sel=>document.querySelector(sel), main=$('main');
  const esc=value=>String(value).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const levels=['Lớp 1–2','Lớp 3','Lớp 4–5'];
  const names=['Khởi động','Vận dụng','Thử thách'];
  const islands={tdt:'t5w03',tdm:'t3w04',kns:'t3w02',tien:'t3w08',tin:'t4w09',khoa:'t5w07',noi:'t3w11',phon:'t4w05',duan:'t5w08'};
  const types={number:'Điền số',order:'Xếp thứ tự',match:'Ghép cặp',choice:'Chọn một',multi:'Chọn nhiều'};
  const subject=k=>esc(B.books[k].name);
  const url=m=>'#bai-'+m.id;
  const all=Array.from(M.lessons.values());
  const owner=HS.dang().id;
  const memo='bk.'+B.k;
  let progress,work,m,step,tour,level=-1,points=0;
  let canSave=HS.ok;
  function current(){
    if(HS.dang().id===owner)return true;
    location.reload();
    return false;
  }
  function read(){
    const v=HS.doc(owner,memo,null);
    progress={last:M.lessons.has(v?.last)?v.last:'',s:{}};
    for(const {id} of all)if([1,2,3].includes(v?.s?.[id]))progress.s[id]=v.s[id];
    work=B.clean(HS.doc(owner,'xuongwork',null));
  }
  function save(){
    if(!current()||!canSave)return;
    try{
      localStorage.setItem(memo,JSON.stringify(progress));
      localStorage.setItem('xuongwork',JSON.stringify(work));
    }catch{canSave=false}
    notice();
  }
  function notice(){
    $('#notice').textContent=canSave?'':'Trình duyệt chưa lưu được. Em vẫn có thể luyện tập trong trang này.';
  }
  function head(){
    $('#profile').innerHTML=`${art('xp')}${OLI.trangThai().xp} XP <i>${esc(HS.dang().hinh)}</i>`;
    notice();
  }
  function show(title,html){
    document.title=title+' · Oli';
    main.innerHTML=html;
    main.focus({preventScroll:true});
    scrollTo(0,0);
    head();
  }
  const done=list=>list.filter(x=>progress.s[x.id]).length;
  const inProgress=x=>work[x.id]?.done<3;
  const meter=(n,max)=>`<span class="track" aria-hidden="true"><i style="width:${Math.round(100*n/max)}%"></i></span>`;
  const status=x=>inProgress(x)?'Bước '+(work[x.id].done+1)+'/3':progress.s[x.id]?progress.s[x.id]+' ★':'';
  const back=(href,label)=>`<a class="trail" href="${href}">‹ ${label}</a>`;
  function suggested(list){
    const last=list.find(x=>x.id===progress.last);
    const first=list.find(inProgress);
    if(last&&inProgress(last))return last;
    if(first)return first;
    const grade=HS.dang().lop;
    const pref=grade>=4?2:grade===3?1:0;
    const near=last?list.filter(x=>x.key===last.key&&x.index>last.index):[];
    return near.find(x=>!progress.s[x.id])||list.find(x=>x.level===pref&&!progress.s[x.id])||
      list.find(x=>!progress.s[x.id])||list.find(x=>progress.s[x.id]<3)||list[0];
  }
  function filters(){
    return `<div class="filters" role="group" aria-label="Mức thực hành">${['Tất cả',...levels].map((t,i)=>
      `<button data-a="level" data-i="${i-1}" aria-pressed="${level===i-1}">${t}</button>`).join('')}</div>`;
  }
  function row(x,withSubject=false){
    return `<a class="mission" href="${url(x)}"><span class="tile">${withSubject?art(x.key):x.index+1}</span>
      <span><b>${esc(x.title)}</b><small>${withSubject?subject(x.key)+' · ':''}${esc(x.skill)}</small></span>
      <span class="score">${status(x)}</span>${art('right')}</a>`;
  }
  function lobby(){
    const list=all.filter(x=>level===-1||x.level===level);
    const x=suggested(list), count=done(all);
    const review=all.filter(y=>progress.s[y.id]&&progress.s[y.id]<3);
    const todo=all.filter(inProgress);
    const link=`<a class="btn" href="${url(x)}">${inProgress(x)?'Học tiếp':progress.s[x.id]?'Xem lại':'Thử sức'} ${art('next')}</a>`;
    const cards=Object.keys(B.books).map(k=>{
      const part=list.filter(y=>y.key===k);
      const how=done(part);
      return `<a href="#mon-${k}${level<0?'':'-'+level}" class="isle">
        <img alt="" width="120" height="106" src="../st/img/isl/${islands[k]}.webp">
        <span><b>${subject(k)}</b><small>${how}/${part.length} tình huống</small>${meter(how,part.length)}</span></a>`;
    }).join('');
    show(B.t,`<section class="hero">
      <div><div class="tag">${art('chest')} ${count}/${all.length} tình huống</div>
        <h1>Xưởng thực hành</h1>
        <p>${esc(x.title)} · ${levels[x.level]}</p>
        ${link}</div>
      <img class="guide" src="../oli-sprout.svg" alt=""></section>
      <div class="heading"><h2>Chọn môn của em</h2>${filters()}</div>
      <div class="islands">${cards}</div>
      ${todo.length?`<h2 class="extra">Đang làm · ${todo.length}</h2><div class="rows">${todo.map(y=>row(y,true)).join('')}</div>`:''}
      ${review.length?`<h2 class="extra">Thử lại để thêm sao</h2><div class="rows">${review.map(y=>row(y,true)).join('')}</div>`:''}`);
  }
  function course(k){
    const list=M.groups[k];
    const blocks=levels.map((t,i)=>{
      if(level!==-1&&i!==level)return '';
      return `<section class="group"><h2>${names[i]} <small>${t}</small></h2>
        <div class="rows">${list.filter(x=>x.level===i).map(x=>row(x)).join('')}</div></section>`;
    }).join('');
    show(B.books[k].name,`${back('#mon','Xưởng thực hành')}
      <section class="subject"><img alt="" width="144" height="124" src="../st/img/isl/${islands[k]}.webp">
        <div><h1>${subject(k)}</h1><p>${done(list)}/${list.length} tình huống đã xong</p>${meter(done(list),list.length)}</div>
        <a class="book" href="../st/${k}.html">${art('book')} Mở sổ tay</a></section>
      <div class="heading"><h2>Chọn tình huống</h2>${filters()}</div>${blocks}`);
  }
  function table(x){
    if(!x.table)return '';
    const cell=(tag,text)=>`<${tag}>${esc(text)}</${tag}>`;
    return `<table><thead><tr>${x.table[0].map(c=>cell('th',c)).join('')}</tr></thead><tbody>`+
      x.table.slice(1).map(r=>`<tr>${r.map(c=>cell('td',c)).join('')}</tr>`).join('')+'</tbody></table>';
  }
  function audio(){
    if(!m.audio)return '';
    return `<div class="clips" lang="en">${m.audio.map((word,i)=>
      `<button data-a="hear" data-i="${i}" ${BKTTS.hasEn()?'':'disabled'}>♪ ${esc(word)}</button>`).join('')}</div>`+
      (BKTTS.hasEn()?'':'<small>Máy chưa có giọng đọc tiếng Anh. Em có thể tự đọc từng từ.</small>');
  }
  function intro(){
    return `<div class="crumbs">${back('#mon-'+m.key,subject(m.key))}<button class="plain" data-a="print">In phiếu</button></div>
      <div class="spread"><aside class="story"><div class="tag">${art(m.key)} ${levels[m.level]} · Bài ${m.index+1}</div>
      <h1>${esc(m.title)}</h1><p>${esc(m.story)}</p>${table(m)}${studyTool(m.id,Math.min(2,work[m.id].done))}<div id="clips">${audio()}</div>
      <a class="ref" href="../st/${m.key}.html#bai-${m.base}">${art('book')}<span>Ôn bài ${m.base}<b>${esc(m.ref)}</b></span>${art('right')}</a>
      </aside>`;
  }
  function begin(){
    BKTTS.stop();
    const w=work[m.id];
    if(w.done===3){result();return}
    step=m.steps[w.done];
    tour={i:w.done,order:M.layout(step),selected:step.type==='number'?'':[],left:null,
      hint:!!(w.help&(1<<w.done)),wrong:0,feedback:'',solved:false};
    show(m.title,`${intro()}<section class="exercise" aria-labelledby="question">
      <div class="stephead"><b>Bước ${w.done+1}/3 · ${types[step.type]}</b>${meter(w.done+1,3)}</div>
      <h2 id="question">${esc(step.q)}</h2>
      <div id="puzzle"></div>
      <div id="coach" role="status"></div>
      <div id="actions" class="actions"></div>
      </section></div><div id="paper"></div>`);
    puzzle();coach();
  }
  function pick(text,act,i,active=false,extra=''){
    return `<button class="pick${active?' active':''}" aria-pressed="${active}" data-a="${act}" data-i="${i}" ${extra}>${text}</button>`;
  }
  function puzzle(){
    const {selected:s,order:{left,right}}=tour;
    const a=step.items;
    let html='';
    if(step.type==='number'){
      html=`<label class="number"><input id="answer" inputmode="numeric" autocomplete="off" maxlength="12" aria-label="Điền một số" value="${esc(s)}"> ${esc(step.unit)}</label>`;
    }else if(step.type==='match'){
      const col=(order,side)=>order.map(i=>{
        const pair=s.findIndex(p=>p[side]===i),used=pair!==-1;
        const dot=used?`<em>${pair+1}</em>`:'';
        return pick(dot+esc(a[i][side]),side?'right':'left',i,used||(!side&&i===tour.left),
          used?'data-linked':(side&&tour.left===null?'disabled':''));
      }).join('');
      html=`<p class="tip">Chọn bên trái rồi bên phải. Chạm cặp đã nối để gỡ.</p>
        <div class="pairs"><div>${col(left,0)}</div><div>${col(right,1)}</div></div>`;
    }else if(step.type==='order'){
      const line=s.map((i,j)=>pick(`<em>${j+1}</em>`+esc(a[i]),'select',i,true)).join('');
      html=`<p class="tip">Chọn lần lượt. Chạm thẻ đã xếp để gỡ.</p>
        <div class="sequence">${line||'Bắt đầu từ thẻ đầu tiên'}</div>
        <div class="bank">${left.filter(i=>!s.includes(i)).map(i=>pick(esc(a[i]),'select',i)).join('')}</div>`;
    }else{
      const multi=step.type==='multi';
      html=(multi?`<p class="tip">Chọn ${step.count} đáp án · Đã chọn ${s.length}</p>`:'')+
        `<div class="choices">${left.map((i,j)=>pick(`<em>${s.includes(i)?'✓':'ABCDĐE'[j]}</em>`+esc(a[i]),'select',i,s.includes(i))).join('')}</div>`;
    }
    $('#puzzle').innerHTML=html;
  }
  function answerText(p){
    if(p.type==='number')return p.answer+' '+p.unit;
    if(p.type==='match')return p.items.map(([a,b])=>a+' → '+b).join(' · ');
    if(p.type==='order')return p.items.join(' → ');
    return p.items.slice(0,p.count||1).join(' · ');
  }
  function coach(){
    const t=tour;
    const can=M.ready(step,t.selected);
    if(t.solved){
      $('#puzzle').innerHTML=`<p class="correct">${art('check')}${esc(answerText(step))}</p>`;
      $('#coach').innerHTML=`<div class="why"><b>Em làm đúng rồi!</b><p>${esc(step.why)}</p></div>`;
      $('#actions').innerHTML=`<button class="btn" data-a="next">${t.i===2?'Xem kết quả':'Bước tiếp theo'} ${art('next')}</button>`;
      return;
    }
    $('#coach').innerHTML=(t.feedback?`<p class="error">${esc(t.feedback)}</p>`:'')+
      (t.hint?`<div class="clue"><b>Gợi ý của Oli</b><p>${esc(step.hint)}</p></div>`:'')+
      (t.wrong>=2?`<details><summary>Xem cách làm</summary><p>${esc(answerText(step))}</p><p>${esc(step.why)}</p></details>`:'');
    $('#actions').innerHTML=`${t.hint?'':'<button class="plain" data-a="hint">Gợi ý</button>'}
      <button class="btn" data-a="check" ${can?'':'disabled'}>Kiểm tra ${art('check')}</button>`;
  }
  function assist(){
    tour.hint=true;
    work[m.id].help|=1<<tour.i;
    save();
  }
  function grade(){
    if(tour.solved||!M.ready(step,tour.selected))return;
    if(!M.correct(step,tour.selected)){
      tour.wrong++;
      const s=tour.selected;
      let message='Chưa đúng rồi. Em thử lại nhé!';
      if(step.type==='multi')message=`Đúng ${s.filter(i=>i<step.count).length}/${step.count} lựa chọn. Chạm thẻ để đổi.`;
      if(step.type==='match')message=`Đúng ${s.filter(([a,b])=>a===b).length}/${s.length} cặp. Chạm thẻ để ghép lại.`;
      if(step.type==='order')message=`Xem lại từ vị trí ${1+s.findIndex((v,i)=>v!==i)} nhé.`;
      tour.feedback=message;
      assist();
    }else{
      tour.solved=true;
      const w=work[m.id];
      w.done++;
      const stars=M.grade(w);
      const old=progress.s[m.id]||0;
      if(stars>old){
        const before=OLI.trangThai().xp;
        progress.s[m.id]=stars;
        HS.log(B.k,m.id,M.independent(w),3,stars,old);
        points=OLI.trangThai().xp-before;
        head();
      }
      save();
    }
    coach();
    $('#actions').scrollIntoView({block:'nearest'});
    if(tour.solved)$('[data-a="next"]').focus({preventScroll:true});
  }
  function result(){
    const w=work[m.id], best=progress.s[m.id]||M.grade(w);
    const other=M.groups[m.key].filter(x=>x.id!==m.id&&!progress.s[x.id]);
    const next=other.find(x=>x.index>m.index)||other[0];
    show(m.title,`${intro()}<section class="exercise">
      <div class="stars" aria-label="Kỉ lục ${best} sao">${art('star').repeat(best)}
        ${points?`<b>+${points} XP</b>`:''}</div>
      <h2>Hoàn thành cả 3 bước!</h2>
      <p>Em tự giải ${M.independent(w)}/3 bước trong lượt này. Kỉ lục của em là ${best} sao.</p>
      <details><summary>Ôn lại cách giải</summary>${m.steps.map((p,i)=>`<h3>${i+1}. ${esc(p.q)}</h3><b>${esc(answerText(p))}</b><p>${esc(p.why)}</p>`).join('')}</details>
      <div class="apply"><h3>Đến lượt em làm thử</h3><p>${esc(m.task)}</p>
        ${m.check.map((c,i)=>`<label><input type="checkbox" data-review="${i}" ${w.check&(1<<i)?'checked':''}>${esc(c)}</label>`).join('')}
        <small id="self" role="status">${reviewText(w)}</small></div>
      <div class="actions"><button class="plain" data-a="again">Làm lại</button>
        <a class="btn" href="${next?url(next):'#mon'}">${next?'Bài tiếp':'Chọn môn'} ${art('next')}</a></div>
      </section></div><div id="paper"></div>`);
    tour=null;
  }
  const reviewText=w=>w.check===3?'Em đã tự kiểm tra cả hai mục!':'Em tự đánh dấu sau khi làm. Phần này không tính sao.';
  function paper(){
    const task=p=>{
      const {left,right}=M.layout(p);
      if(p.type==='match')return `<div class="print-pairs">${left.map((n,i)=>`<span>${esc(p.items[n][0])}</span><span>${esc(p.items[right[i]][1])}</span>`).join('')}</div>`;
      if(p.type==='number')return `<p>________________ ${esc(p.unit)}</p>`;
      return `<p>${left.map(i=>`<span>□ ${esc(p.items[i])}</span>`).join('　')}</p>`;
    };
    $('#paper').innerHTML=`<b>Oli · ${subject(m.key)} · ${levels[m.level]}</b><h1>${esc(m.title)}</h1>
      <p>${esc(m.story)}</p>${table(m)}${m.steps.map((p,i)=>`<section><h3>${i+1}. ${esc(p.q)}</h3>${task(p)}</section>`).join('')}
      <h3>Thực hành</h3><p>${esc(m.task)}</p>${m.check.map(s=>`<p>□ ${esc(s)}</p>`).join('')}
      <div class="lines"></div><small>Em có thể ôn lại bài ${m.base} · ${esc(m.ref)}.</small>`;
    window.print();
  }
  function choose(a,i){
    const t=tour, s=t.selected;
    if(!Number.isInteger(i)||i<0||i>=step.items.length)return;
    t.feedback='';
    if(a==='select'){
      if(step.type==='choice')t.selected=[i];
      else if(s.includes(i))s.splice(s.indexOf(i),1);
      else if(step.type==='multi'&&s.length>=step.count)t.feedback='Em bỏ một lựa chọn rồi chọn thẻ khác nhé.';
      else s.push(i);
    }else{
      const side=a==='left'?0:1;
      const k=s.findIndex(p=>p[side]===i);
      if(k>=0){s.splice(k,1);t.left=null}
      else if(!side)t.left=t.left===i?null:i;
      else if(t.left!==null){s.push([t.left,i]);t.left=null}
    }
    puzzle();coach();
    const focus=t.left!==null?'[data-a="right"]:not([data-linked])':
      step.type==='match'?'[data-a="left"]:not([data-linked])':
      step.type==='order'?'.bank .pick':`[data-a="select"][data-i="${i}"]`;
    ($(focus)||$('[data-a="check"]')).focus({preventScroll:true});
  }
  function route(){
    if(!current())return;
    if(canSave)read();
    BKTTS.stop();
    const hash=location.hash.slice(1);
    m=M.lessons.get(hash.startsWith('bai-')?hash.slice(4):'');
    points=0;tour=null;
    if(m){
      progress.last=m.id;
      if(!work[m.id])work[m.id]=M.empty();
      save();
      begin();
      return;
    }
    const path=/^mon(?:-([a-z]+))?(?:-([012]))?$/.exec(hash);
    level=path?.[2]===undefined?-1:Number(path[2]);
    const key=path?.[1];
    if(Object.hasOwn(B.books,key))course(key);
    else lobby();
  }
  main.addEventListener('click',e=>{
    const target=e.target.closest('button[data-a],button[data-tool]');
    if(!target||target.disabled||!current())return;
    if(target.dataset.tool){studyTool.tap(target);return}
    const a=target.dataset.a,i=Number(target.dataset.i);
    if(a==='level'){
      const root=location.hash.match(/^#mon(?:-[a-z]+)?(?=-[012]$|$)/)?.[0]||'#mon';
      location.hash=root+(i<0?'':'-'+i);
      return;
    }
    if(!m)return;
    if(a==='hear'){BKTTS.speak(m.audio[i],{lang:'en'});return}
    if(a==='print'){paper();return}
    if(a==='again'&&work[m.id].done===3){
      work[m.id]={...M.empty(),check:work[m.id].check};
      points=0;save();begin();return;
    }
    if(!tour)return;
    if(a==='next'&&tour.solved){begin();return}
    if(tour.solved)return;
    if(a==='hint'){assist();coach();$('#actions').scrollIntoView({block:'nearest'});return}
    if(a==='check'){grade();return}
    if(['select','left','right'].includes(a))choose(a,i);
  });
  main.addEventListener('input',e=>{
    if(e.target.id!=='answer'||!tour||tour.solved)return;
    tour.selected=e.target.value.trim();
    tour.feedback=tour.selected&&!M.ready(step,tour.selected)?'Em nhập số bằng các chữ số từ 0 đến 9 nhé.':'';
    coach();
  });
  main.addEventListener('keydown',e=>{
    if(e.target.id==='answer'&&e.key==='Enter'&&current()&&tour)grade();
  });
  main.addEventListener('change',e=>{
    if(e.target.dataset.review===undefined||!m||!current())return;
    const w=work[m.id],bit=1<<Number(e.target.dataset.review);
    w.check=e.target.checked?w.check|bit:w.check&~bit;
    save();
    $('#self').textContent=reviewText(w);
  });
  BKTTS.onChange(()=>{if(m&&$('#clips'))$('#clips').innerHTML=audio()});
  addEventListener('storage',e=>{
    if(e.key==='tuSach.hoSo'){current();return}
    if(e.key==='hs.'+owner+'/xuongwork')route();
  });
  addEventListener('hashchange',route);
  addEventListener('pageshow',e=>{if(e.persisted)route()});
  addEventListener('pagehide',()=>BKTTS.stop());
  read();
  route();
})();
