// Giao diện Bảng cửu chương. Lõi tính toán ở core.js, hồ sơ và thưởng dùng chung với Oli.
(() => {
  'use strict';
  const T=OliTimes,B=OliTimesBook,{units,lessons}=T;
  const main=document.querySelector('main');
  const $=s=>document.querySelector(s);
  const owner=HS.dang().id,key='bk.'+B.k;
  const btn=(act,label,cls='',opts='')=>`<button type="button" class="${cls}" data-act="${act}" ${opts}>${label}</button>`;
  const link=l=>'#bai-'+l.id;
  const stars=n=>'<span class="stars" aria-label="'+n+' sao">'+'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i></span>';
  const names=['Chưa luyện','Đang học','Gần thuộc','Đã thuộc'];
  const tips={
    2:'Nhân 2 là gấp đôi: 2 × 6 chính là 6 + 6.',
    5:'Tích của bảng 5 luôn tận cùng là 0 hoặc 5.',
    3:'Cộng các chữ số của mỗi tích sẽ được 3, 6 hoặc 9. Thử với 3 × 7 = 21: 2 + 1 = 3.',
    4:'Nhân 4 là gấp đôi hai lần: 4 × 6 → 12 → 24.',
    6:'Nhân 6 là nhân 3 rồi gấp đôi: 6 × 7 → 21 → 42.',
    7:'Bảng 7 hay quên nhất. Nhớ dãy 5, 6, 7, 8: 56 = 7 × 8.',
    8:'Nhân 8 là gấp đôi ba lần: 8 × 6 → 12 → 24 → 48.',
    9:'Chữ số hàng chục tăng 1 thì hàng đơn vị giảm 1: 18, 27, 36… Tổng hai chữ số luôn bằng 9.'
  };
  let state,work,S=null,timer,stored=!!HS.ok;

  function sync(){
    if(HS.dang().id!==owner){location.reload();return false}
    if(stored||!state){
      const saved=HS.doc(owner,key,{}),s={};
      for(const [id,n] of Object.entries(saved?.s||{}))if([1,2,3].includes(n)&&lessons.some(l=>l.id===id))s[id]=n;
      state={s,last:saved?.last};
      work=T.clean(HS.doc(owner,'ccwork',null));
    }
    return true;
  }
  function write(k,obj){
    if(HS.dang().id!==owner){location.reload();return}
    try{localStorage.setItem(k,JSON.stringify(obj))}catch{stored=false}
  }
  function profile(){
    const h=HS.dang();
    $('.profile').innerHTML=oliIcon('xp')+OLI.trangThai().xp+' XP <b style="background:'+h.mau+'">'+h.hinh+'</b>';
  }
  const score=l=>state.s[l.id]||0;
  const upNext=()=>{
    const from=Math.max(0,lessons.findIndex(l=>l.id===state.last));
    return lessons.slice(from).find(l=>!score(l))||lessons.find(l=>!score(l))||lessons[0];
  };
  // Mười ô nhỏ cho thấy mức thuộc của một bảng.
  const strip=t=>'<span class="strip" role="img" aria-label="Bảng '+t+': thuộc '+T.cells().filter(([a,k])=>a===t&&T.level(work.f,a,k)===3).length+' trên 10 phép">'+
    Array.from({length:10},(_,i)=>'<i class="lv'+T.level(work.f,t,i+1)+'"></i>').join('')+'</span>';

  function roadmap(){
    document.title='Bảng cửu chương · Oli';
    const done=lessons.filter(score).length,known=T.known(work.f),next=upNext();
    main.innerHTML=`<section class="hero"><div><span class="tag">LỚP 2 – 4 · ${lessons.length} BÀI</span>
      <h1>Bảng cửu chương</h1><p>Học từng bảng nhân, bảng chia rồi luyện đến khi nhớ ngay.</p>
      <div class="row"><a class="btn primary" href="${link(next)}">${done===lessons.length?'Ôn lại':done?'Học tiếp':'Bắt đầu học'} ${oliIcon('next')}</a>
      <a class="btn" href="#yeu">Luyện phép yếu</a><a class="btn" href="#dua">Thử thách 60 giây</a></div>
      </div><div class="scene" aria-hidden="true"><b>7</b><b>×</b><b>8</b><b>56</b></div></section>
      <div class="summary"><h2>Hành trình của em</h2><span>${done}/${lessons.length} bài · thuộc ${known}/80 phép nhân</span></div>
      <progress max="${lessons.length}" value="${done}" aria-label="Bài đã hoàn thành"></progress>
      <div class="units">${units.map(u=>{
        const n=u.rows.filter(score).length,open=u.rows.find(l=>!score(l));
        return `<section class="unit ${u.tone}"><div class="unitHead"><span class="emblem">${u.table||'★'}</span>
          <div><span class="tag">${n}/${u.rows.length} BÀI</span><h2>${u.name}</h2></div></div>
          <p>${u.info}</p>${u.table?strip(u.table):''}
          <div class="nodes">${u.rows.map(l=>`<a href="${link(l)}" class="${score(l)?'passed':l===next?'pending':''}" aria-label="${l.title}, ${score(l)} sao"><span>${l.kind==='hoc'?'×':l.kind==='thuoc'?'★':l.kind==='chia'||l.kind==='tongchia'?':':'±'}</span><small>${l.title}${score(l)?stars(score(l)):''}</small></a>`).join('')}</div>
          <a class="openUnit" href="${link(open||u.rows[0])}">${open?open.title:'Ôn lại chặng này'} ${oliIcon('right')}</a></section>`;
      }).join('')}</div>`;
  }

  function grid(){
    document.title='Bảng theo dõi · Bảng cửu chương · Oli';
    const known=T.known(work.f),rows=T.TABLES.slice().sort((a,b)=>a-b);
    main.innerHTML=`<section class="sheet"><div class="crumb"><a href="#lo-trinh">‹ Lộ trình</a><span>Thuộc ${known}/80 phép nhân</span></div>
      <h1>Bảng theo dõi</h1><p>Mỗi ô là một phép nhân. Chạm vào ô để xem kết quả. Ô đổi màu khi em trả lời đúng ngay, không cần gợi ý.</p>
      <div class="legend">${names.map((n,i)=>'<span><i class="lv'+i+'"></i>'+n+'</span>').join('')}</div>
      <div class="grid" role="table" aria-label="Mức thuộc của 80 phép nhân">${rows.map(t=>'<div role="row">'+
        Array.from({length:10},(_,i)=>btn('cell',t+'×'+(i+1),'lv'+T.level(work.f,t,i+1),'data-i="'+t+'-'+(i+1)+'" role="cell" aria-label="'+t+' nhân '+(i+1)+', '+names[T.level(work.f,t,i+1)].toLowerCase()+'"')).join('')+'</div>').join('')}</div>
      <p id="status" role="status">Chưa chọn ô nào.</p>
      <div class="row"><a class="btn primary" href="#yeu">Luyện phép yếu</a><a class="btn" href="#dua">Thử thách 60 giây</a></div></section>`;
  }

  // Bài «Bảng nhân n» mở bằng một trang đọc bảng trước khi luyện.
  function study(l){
    const [t]=l.tables;
    main.innerHTML=`<section class="sheet ${units[l.u].tone}"><div class="crumb"><a href="#lo-trinh">‹ Lộ trình</a><span>${units[l.u].name} · ${l.title}</span></div>
      <h1>${l.title}</h1><p>${l.intro}</p>
      <ol class="table">${Array.from({length:10},(_,i)=>'<li>'+t+' × '+(i+1)+' = <b>'+t*(i+1)+'</b></li>').join('')}</ol>
      <p class="tip"><b>Đếm thêm ${t}:</b> ${Array.from({length:10},(_,i)=>t*(i+1)).join(', ')}.</p>
      <p class="tip"><b>Mẹo nhớ:</b> ${tips[t]}</p>
      <div class="row">${btn('start','Bắt đầu luyện ›','btn primary')}</div></section>`;
  }

  function begin(mode,l){
    const rand=Math.random;
    S={mode,lesson:l,i:0,right:0,missed:[],input:'',locked:false,hinted:false,retry:false};
    if(mode==='dua'){
      S.q=T.sprint(state.s,rand);S.end=Date.now()+60000;S.asked=0;
      draw();tick();return;
    }
    S.qs=mode==='yeu'?T.weak(work.f,state.s,rand):T.make(l,rand);
    S.total=S.qs.length;
    if(mode==='bai'){state.last=l.id;write(key,state)}
    draw();
  }
  const current=()=>S.mode==='dua'?S.q:S.qs[S.i];
  const title=()=>S.mode==='bai'?S.lesson.title:S.mode==='yeu'?'Luyện phép yếu':'Thử thách 60 giây';
  const left=()=>Math.max(0,Math.ceil((S.end-Date.now())/1000));
  function draw(){
    const q=current(),sprint=S.mode==='dua';
    document.title=title()+' · Oli';
    const where=S.mode==='bai'?units[S.lesson.u].name+' · '+S.lesson.title:title();
    main.innerHTML=`<section class="drill ${S.mode==='bai'?units[S.lesson.u].tone:'gold'}"><div class="crumb"><a href="#lo-trinh">‹ Lộ trình</a><span>${where}</span></div>
      <div class="meter">${sprint?'<b id="clock">Còn '+left()+' giây</b><span id="tally">Đúng '+S.right+'</span>':
        '<span class="track"><i style="width:'+(100*S.i/S.qs.length)+'%"></i></span><b>'+(S.retry?'Sửa lại · ':'')+'Câu '+(S.i+1)+'/'+S.qs.length+'</b>'}</div>
      <div class="ask" aria-live="polite"><span>${T.text(q)} =</span><output id="slot" class="${S.input?'':'empty'}">${S.input||'?'}</output></div>
      <p id="status" role="status">${S.mode==='yeu'&&!S.i&&!S.retry?'Oli chọn những phép em cần luyện thêm.':'Bấm số rồi chọn Trả lời.'}</p>
      <div id="hint"></div>
      <div class="pad">${[1,2,3,4,5,6,7,8,9].map(d=>btn('key',d,'digit','data-i="'+d+'"')).join('')}${btn('del','⌫','digit soft','aria-label="Xoá một chữ số"')}${btn('key',0,'digit','data-i="0"')}${btn('ok','✓','digit go','aria-label="Trả lời"')}</div>
      <div id="actions" class="row">${sprint?'':btn('hint','Gợi ý','btn')}${btn('ok','Trả lời','btn primary')}</div></section>`;
  }
  function paint(){
    const slot=$('#slot');
    slot.textContent=S.input||'?';
    slot.className=S.input?'':'empty';
  }
  function hint(){
    if(S.locked||S.mode==='dua')return;
    const q=current();
    S.hinted=true;
    $('#hint').innerHTML='<div class="chips">'+T.line(q).map(v=>'<i>'+v+'</i>').join('')+'</div>';
    $('#status').className='';
    $('#status').textContent=q.op===':'?q.b+' nhân mấy thì bằng '+q.a+'? Đếm thêm '+q.t+' cho tới '+q.a+'.':
      'Đếm thêm '+q.t+', đủ '+q.k+' lần thì dừng lại.';
  }
  function tick(){
    clearTimeout(timer);
    if(!S||S.mode!=='dua')return;
    if(Date.now()>=S.end)return finish();
    $('#clock').textContent='Còn '+left()+' giây';
    timer=setTimeout(tick,250);
  }
  function submit(){
    if(!S||S.locked||!S.input)return;
    const q=current(),ok=Number(S.input)===q.ans;
    if(S.mode==='dua'){
      if(Date.now()>=S.end)return finish();
      S.asked++;
      if(ok)S.right++;else S.missed.push(q);
      const told=ok?'':'Chưa đúng: '+T.text(q)+' = '+q.ans+'.';
      S.q=T.sprint(state.s,Math.random,q);S.input='';
      draw();
      $('#status').className=ok?'good':'bad';
      $('#status').textContent=ok?'Đúng rồi!':told;
      return;
    }
    S.locked=true;
    const clean=ok&&!S.hinted;
    if(!S.retry){
      if(clean)S.right++;else S.missed.push(q);
      // Đúng nhờ gợi ý thì giữ nguyên mức thuộc, sai thì quay về mức đang học.
      if(clean||!ok){T.mark(work.f,q,ok);write('ccwork',work)}
      if(S.mode==='bai')OLI.cau(clean);
    }
    const last=S.i===S.qs.length-1&&(S.retry||!S.missed.length);
    $('#slot').className=ok?'right':'wrong';
    $('#status').className=ok?'good':'bad';
    $('#status').textContent=ok?(S.hinted?'Đúng rồi. Lần sau thử tự nhớ nhé!':'Đúng rồi!'):'Chưa đúng. '+T.explain(q);
    $('#actions').innerHTML=btn('next',last?'Xem kết quả ›':'Câu tiếp theo ›','btn primary');
  }
  function advance(){
    if(!S||!S.locked)return;
    S.locked=false;S.hinted=false;S.input='';
    if(++S.i<S.qs.length)return draw();
    // Mỗi phép chưa nhớ quay lại một lần ở cuối lượt, không tính thêm điểm.
    if(!S.retry&&S.missed.length){
      S.retry=true;S.qs=T.shuffle(S.missed,Math.random);S.i=0;
      return draw();
    }
    finish();
  }
  function finish(){
    clearTimeout(timer);
    if(!sync())return;
    const R=S;S=null;
    const before=OLI.trangThai().xp;
    let rating=0,note='';
    if(R.mode==='bai'){
      const old=score(R.lesson);
      rating=T.stars(R.right,R.total);
      if(rating>old)state.s[R.lesson.id]=rating;
      state.last=R.lesson.id;
      write(key,state);
      HS.log(B.k,R.lesson.id,R.right,R.total,rating,old);
    }else{
      if(R.mode==='dua'){
        R.total=R.asked;
        if(R.right>work.best){work.best=R.right;write('ccwork',work);note='Kỉ lục mới của em!'}
        else note='Kỉ lục của em: '+work.best+' phép.';
      }
      // Lượt luyện thêm chỉ nhận XP và giữ chuỗi, không ghi sao.
      if(R.right)OLI.mini();
    }
    const xp=OLI.trangThai().xp-before;
    profile();
    const next=R.mode==='bai'&&lessons[R.lesson.idx+1];
    const praise=R.mode==='dua'?R.right+' phép đúng trong 60 giây':rating===3||(!rating&&R.right===R.total)?'Tuyệt vời!':rating===2||R.right>=R.total*.6?'Giỏi lắm!':'Cố gắng thêm nhé!';
    const again=R.mode==='bai'?link(R.lesson):'#'+R.mode;
    document.title='Kết quả · '+(R.mode==='bai'?R.lesson.title:R.mode==='yeu'?'Luyện phép yếu':'Thử thách 60 giây')+' · Oli';
    main.innerHTML=`<section class="st-kq result"><img src="../oli-sprout.svg" alt=""><h2>${praise}</h2>
      ${rating?'<div class="big">'+stars(rating)+'</div>':''}
      <p>${R.mode==='dua'?note:'Đúng ngay <b>'+R.right+'/'+R.total+'</b> phép'}${xp?' · <b>+'+xp+' XP</b>':''}</p>
      ${R.missed.length?'<div class="missed"><h3>Phép cần nhớ thêm</h3><ul>'+[...new Set(R.missed.map(q=>T.text(q)+' = '+q.ans))].slice(0,10).map(x=>'<li>'+x+'</li>').join('')+'</ul></div>':''}
      <div class="st-nav row">${btn('again','Làm lại','btn','data-i="'+again+'"')}${next?'<a class="btn primary" href="'+link(next)+'">Bài tiếp theo ›</a>':'<a class="btn primary" href="#lo-trinh">Về lộ trình ›</a>'}</div>
      <div class="st-nav row"><a class="textlink" href="#bang">Xem bảng theo dõi</a></div></section>`;
  }

  document.addEventListener('click',e=>{
    const button=e.target.closest('button[data-act]');
    if(!button||button.disabled)return;
    const {act,i}=button.dataset;
    switch(act){
      case 'start':{
        const l=lessons.find(x=>link(x)===location.hash);
        if(l)begin('bai',l);
        break;
      }
      case 'key':
        if(!S||S.locked||S.input.length>=3)break;
        S.input=S.input==='0'?String(i):S.input+i;
        paint();break;
      case 'del':if(S&&!S.locked){S.input=S.input.slice(0,-1);paint()}break;
      case 'ok':submit();break;
      case 'hint':if(S)hint();break;
      case 'next':advance();break;
      case 'again':
        if(location.hash===i)route();else location.hash=i;
        break;
      case 'cell':{
        const [t,k]=i.split('-').map(Number);
        $('#status').textContent=t+' × '+k+' = '+t*k+' · '+names[T.level(work.f,t,k)]+'.';
        break;
      }
    }
  });
  document.addEventListener('keydown',e=>{
    if(!S||e.ctrlKey||e.metaKey||e.altKey)return;
    if(/^[0-9]$/.test(e.key)){
      if(!S.locked&&S.input.length<3){S.input=S.input==='0'?e.key:S.input+e.key;paint()}
    }else if(e.key==='Backspace'){
      if(!S.locked){S.input=S.input.slice(0,-1);paint()}
    }else if(e.key==='Enter'){
      if(S.locked)advance();else submit();
    }else return;
    e.preventDefault();
  });
  function route(){
    if(!sync())return;
    clearTimeout(timer);S=null;
    profile();
    const hash=location.hash,l=lessons.find(x=>link(x)===hash);
    document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',(a.hash==='#bang')===(hash==='#bang')?'page':'false'));
    if(l){if(l.kind==='hoc')study(l);else begin('bai',l)}
    else if(hash==='#bang')grid();
    else if(hash==='#yeu')begin('yeu');
    else if(hash==='#dua')begin('dua');
    else roadmap();
    scrollTo(0,0);
  }
  addEventListener('hashchange',route);
  addEventListener('pageshow',e=>{if(e.persisted)route()});
  addEventListener('storage',e=>{if(e.key==='tuSach.hoSo'||!e.key)sync()});
  route();
})();
