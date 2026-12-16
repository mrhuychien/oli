/* Trò chơi của một bài học. Không phụ thuộc vào mạng hay thư viện ngoài. */
(function (root) {
  'use strict';
  const esc = value => String(value).replace(/[&<>"]/g, ch =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[ch]));
  const shuffled = items => {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  };
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const clean = s => String(s).normalize('NFC').trim().replace(/\s+/g,' ');
  const modes = {
    race: ['Đua thuyền','Trả lời đúng để vượt Chim Cánh Cụt.','#d9f6ff','#126e9e'],
    reveal: ['Tranh bí ẩn','Tìm manh mối và đoán bạn thú.','#eee7ff','#7240bc'],
    train: ['Tàu ghép đáp án','Xếp các toa theo đúng thứ tự.','#ffeed5','#a6510b'],
    pairs: ['Lật thẻ song ngữ','Ghép từ tiếng Anh với nghĩa tiếng Việt.','#dcf9eb','#08785a']
  };
  const animals = ['Gấu trúc','Cáo','Mèo','Thỏ'];
  const svg = (body,w=120,h=90) => '<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" fill="none" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
  const star = (x,y,r=1) => '<path transform="translate('+x+' '+y+') scale('+r+')" fill="#ffb52f" d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z"/>';
  function face(k) {
    const fur=['#fff','#ff9744','#ffc640','#fffaf6'][k];
    const ears=['<circle cx="31" cy="28" r="13" fill="#243653"/><circle cx="89" cy="28" r="13" fill="#243653"/>',
      '<path fill="#e86434" d="M27 45 26 10Q52 17 54 39 M93 45 94 10Q68 17 66 39"/>',
      '<path fill="#ffa431" d="M25 48 29 11Q46 17 53 36 M95 48 91 11Q74 17 67 36"/><path fill="#fb7e78" d="M32 35 34 21 45 31M88 35 86 21 75 31"/>',
      '<path stroke="#fffaf6" stroke-width="17" d="M44 34 36 11M76 34 84 11"/><path stroke="#ffb7b9" stroke-width="7" d="M44 34 36 11M76 34 84 11"/>'][k];
    const detail=['<path stroke="#243653" stroke-width="20" d="M40 52 44 47M80 52 76 47"/>',
      '<path fill="#fff9e9" d="M22 51Q45 45 60 60Q75 45 98 51Q91 81 60 81Q29 81 22 51"/>',
      '<path stroke="#e48927" stroke-width="5" d="M51 29 52 34M60 27V35M69 29 68 34M32 60 16 57M32 65 17 69M88 60 104 57M88 65 103 69"/>',
      '<path fill="#fff" stroke="#e5cac5" d="M55 65H65V72H55Z"/>'][k];
    return ears+'<ellipse cx="60" cy="52" rx="38" ry="30" fill="'+fur+'"/>'+detail+
      '<g fill="#23334b"><ellipse cx="43" cy="50" rx="5" ry="6"/><ellipse cx="77" cy="50" rx="5" ry="6"/><path d="M55 56Q60 53 65 56Q60 66 55 56"/></g>'+
      '<path d="M53 63Q57 68 60 62Q63 68 67 63" stroke="#23334b" stroke-width="2.5"/>'+
      '<path d="M32 60h5M83 60h5" stroke="#ff947f" stroke-width="5"/><circle cx="41" cy="48" r="2" fill="white"/><circle cx="75" cy="48" r="2" fill="white"/>';
  }
  function boat(other) {
    const head=other?'<path fill="#22486f" d="M34 58V40a24 24 0 1 1 48 0V58Z"/><path fill="#fff" d="M39 58V41Q39 23 58 35Q77 23 77 41V58Z"/><path fill="#ff9936" d="M52 46 58 42 64 46 58 50Z"/>':
      '<path fill="#24b862" d="M58 21Q27 22 35 3Q55 1 58 21Q63 -1 83 4Q84 21 58 21"/><circle cx="58" cy="43" r="25" fill="#ffd349"/><path stroke="#ff8b51" stroke-width="6" d="M42 47h3M71 47h3"/><path fill="#974349" d="M52 45H64Q58 57 52 45"/>';
    return svg(head+'<g fill="#253550"><ellipse cx="48" cy="38" rx="3" ry="4"/><ellipse cx="68" cy="38" rx="3" ry="4"/></g>'+
      '<path d="M11 54H86L112 47Q104 79 79 79H39Q20 79 11 54" fill="'+(other?'#8564ff':'#ff645a')+'"/><path d="M20 61H86L102 57" stroke="#fff6df" stroke-width="6"/>'+
      '<path d="M5 78q11 7 21 0 11 7 22 0 11 7 22 0 11 7 22 0" stroke="white" stroke-width="6"/>');
  }
  const engine=svg('<rect x="10" y="17" width="45" height="52" rx="6" fill="#fa6154"/><rect x="15" y="22" width="29" height="22" rx="4" fill="#fff7da"/><path d="M10 15H55M74 36V19M67 18H81" stroke="#254767" stroke-width="8"/><rect x="47" y="33" width="49" height="32" rx="9" fill="#16b49f"/><path d="M54 38H87" stroke="#7cf5da" stroke-width="5"/><rect x="88" y="36" width="12" height="24" rx="6" fill="#ffc342"/><path d="M14 64H101L107 71H14" fill="#254767"/><g fill="#244565"><circle cx="33" cy="67" r="16"/><circle cx="78" cy="70" r="12"/></g><g fill="#baf1ff"><circle cx="33" cy="67" r="8"/><circle cx="78" cy="70" r="6"/></g><path d="M78 6h6m11 6h11" stroke="#fff" stroke-width="7"/>');
  const marks={
    race:boat(false), train:engine,
    reveal:svg('<rect x="18" y="10" width="84" height="70" rx="16" fill="#a889ff"/>'+face(2)+'<rect x="12" y="7" width="48" height="39" rx="8" fill="#8057ed"/><path d="M29 21C29 12 45 12 44 21C44 26 36 26 36 31M36 37v.1" stroke="white" stroke-width="5"/>'+star(104,18)+star(17,72)),
    pairs:svg('<g transform="rotate(-14 40 45)"><rect x="14" y="12" width="54" height="69" rx="10" fill="#0eb58d"/><path stroke="white" stroke-width="6" d="M29 60 41 30 53 60M34 49H48"/></g><g transform="rotate(14 80 45)"><rect x="55" y="11" width="51" height="69" rx="10" fill="#5585ed"/><path fill="#ffd046" d="M80 24 86 37 100 40 90 51 92 65 80 58 68 65 70 51 60 40 74 37Z"/></g>'+star(14,13))
  };
  function catalogue(withPairs, url='') {
    return '<div class="mg-grid">'+Object.keys(modes).filter(k=>k!=='pairs'||withPairs).map(k=>{
      const [title,copy,bg,ink]=modes[k];
      const tag=url?'a':'button', action=url?'href="'+esc(url+'-'+k)+'"':'type="button" data-mg="play" data-value="'+k+'"';
      return '<'+tag+' class="mg-choice" '+action+' style="--sky:'+bg+';--deep:'+ink+'">'+
        '<span class="mg-poster">'+marks[k]+'</span><span class="mg-meta"><b>'+title+'</b><small>'+copy+'</small></span><span class="mg-go" aria-hidden="true">›</span></'+tag+'>';
    }).join('')+'</div>';
  }
  // Ôn tập tiếng Anh có thể chứa một khoảng bài hoặc nhiều khoảng bài.
  function vocab(D,b) {
    if(!Array.isArray(b.tu))return [];
    const ranges=!b.on?[]:typeof b.on[0]==='number'?[b.on]:b.on;
    const lessons=b.on?D.cd.flatMap(c=>c.bai).filter(l=>!l.on&&ranges.some(([lo,hi])=>l.id>=lo&&l.id<=hi)):[b];
    const used = new Set(), pairs=[];
    for (const item of shuffled(lessons.flatMap(l=>l.tu||[]))) {
      if (!item.w||!item.v) continue;
      const pair=[clean(item.w),clean(item.v)], keys=pair.map(x=>x.toLowerCase());
      if (keys.some(k=>!k||used.has(k))) continue;
      keys.forEach(k=>used.add(k));pairs.push(pair);
      if(pairs.length===4) break;
    }
    return pairs;
  }
  function questions(D,b) {
    const unique=new Map();
    for (let run=0; run<3; run++) {
      for (const q of D.luyen(b,10)||[]) {
        if (!q.q||q.type==='trace'||q.tag==='Nghe'||/^(?:🔊\s*)?Nghe và chọn/i.test(q.q)) continue;
        const order=q.type==='order';
        if (order && (!q.words || q.words.length<2)) continue;
        if (!order && (!q.opts || q.opts.length<2 || q.opts[q.ans??0]==null)) continue;
        const opts=order?[]:[...new Set(q.opts.map(clean))];
        const answer=order?q.words.join(q.sep||' ')+(q.end||''):clean(q.opts[q.ans??0]);
        if(!answer||(!order&&opts.length<2)) continue;
        const key=JSON.stringify([q.q,q.vis||'',answer]);
        unique.set(key,{...q,order,answer,choices:q.keep?opts:shuffled(opts)});
      }
      if([...unique.values()].filter(q=>!q.order).length>=6)break;
    }
    return shuffled([...unique.values()]);
  }
  // Giữ các cụm dài theo thứ tự bên trong, không tách dấu tiếng Việt khỏi chữ.
  function wagons(q) {
    let pieces, sep=' ';
    if(q.order) {pieces=q.words.map(String); sep=q.sep||' '}
    else {
      pieces=q.answer.split(' ');
      if(pieces.length===1) {pieces=Array.from(q.answer);sep=''}
    }
    if(pieces.length>8) {
      const groups=[],size=Math.ceil(pieces.length/7);
      for(let i=0;i<pieces.length;i+=size) groups.push(pieces.slice(i,i+size).join(sep));
      pieces=groups;
    }
    let pool=pieces.slice();
    if(new Set(pieces).size===1) {
      const extras=q.choices.filter(x=>x!==q.answer && x!==pieces[0]);
      pool.push(...extras.slice(0,3));
    }
    pool=shuffled(pool);
    if(pool.slice(0,pieces.length).every((x,i)=>x===pieces[i])) {
      const swap=pool.findIndex(x=>x!==pool[0]);
      if(swap>0)[pool[0],pool[swap]]=[pool[swap],pool[0]];
    }
    return {pieces,pool,sep,end:q.end||'',put:[],hint:false};
  }
  function make(D,b,mode) {
    const g={mode,i:0,hits:0,done:false,miss:[],feedback:null};
    if(mode==='pairs'){
      const pairs=vocab(D,b);
      if(pairs.length<2)return null;
      g.cards=shuffled(pairs.flatMap(([w,v],pair)=>[{text:w,pair,en:true},{text:v,pair,en:false}]));
      g.faceUp=[];g.matched=new Set();g.turns=0;g.total=pairs.length;
      return g;
    }
    const qs=questions(D,b), mc=qs.filter(q=>!q.order);
    if(mode==='train') {
      const priority=qs.filter(q=>q.order||(!q.keep&&q.answer.length>1));
      g.rounds=priority.concat(qs.filter(q=>!priority.includes(q))).slice(0,4);
      g.rounds.forEach(q=>q.train=wagons(q));
    }else if(mode==='race')g.rounds=mc.slice(0,5);
    else if(mode==='reveal') {
      g.rounds=mc.slice(0,6);
      g.animal=pick(animals);
      g.tiles=shuffled([0,1,2,3,4,5]);
      g.open=[];g.guesses=[];g.guessing=false;
      for(const q of g.rounds){
        q.binary=q.keep && q.choices[0]==='Đúng' && q.choices[1]==='Sai';
        q.claim=q.binary?'Đúng':Math.random()<.5?q.answer:pick(q.choices.filter(x=>x!==q.answer));
      }
    }else return null;
    g.total=g.rounds.length;
    return g.total?g:null;
  }

  // Mỗi thao tác chỉ thay đổi một trạng thái. Điểm tính theo lần thử đầu.
  function record(g,q,ok) {
    if (ok)g.hits++;
    else g.miss.push(q);
    g.feedback={ok};
  }
  function turn(g,act,value) {
    if(g.done)return false;
    const i=Number(value);
    if(g.mode==='pairs'){
      if(act==='hide'&&g.faceUp.length===2){g.faceUp=[];return true}
      if(act!=='flip'||g.faceUp.length===2||!g.cards[i]||g.matched.has(i)||g.faceUp.includes(i))return false;
      g.faceUp.push(i);
      if(g.faceUp.length===2) {
        g.turns++;
        if(g.cards[g.faceUp[0]].pair===g.cards[i].pair) {
          g.faceUp.forEach(n=>g.matched.add(n));g.faceUp=[];g.hits++;
          g.done=g.hits===g.total;
        }
      }
      return true;
    }
    if(g.guessing){
      if(act!=='guess'||!animals[i]||g.guesses.includes(i))return false;
      g.guesses.push(i);
      if(animals[i]===g.animal)g.done=true;
      else if(g.open.length<6)g.open.push(g.tiles[g.open.length]);
      return true;
    }
    const q=g.rounds[g.i];
    if(g.feedback){
      if(act!=='next')return false;
      g.feedback=null;
      if(++g.i===g.total){
        if(g.mode==='reveal'){
          g.guessing=true;
          while(g.open.length<2)g.open.push(g.tiles[g.open.length]);
        }else g.done=true;
      }
      return true;
    }
    if(g.mode==='race'&&act==='answer'&&q.choices[i]!=null){
      record(g,q,q.choices[i]===q.answer);
    }else if(g.mode==='reveal'&&act==='decide'&&(i===0||i===1)){
      const ok=(q.claim===q.answer)===(i===1);
      record(g,q,ok);
      if(ok)g.open.push(g.tiles[g.open.length]);
    }else if(g.mode==='train'){
      const t=q.train;
      if(act==='add'&&t.put.length<t.pieces.length&&t.pool[i]!=null&&!t.put.includes(i)) t.put.push(i);
      else if(act==='remove'&&t.put[i]!=null)t.put.splice(i,1);
      else if(act==='hint'&&t.put.length<t.pieces.length){
        t.hint=true;
        let k=0;
        while(k<t.put.length&&t.pool[t.put[k]]===t.pieces[k])k++;
        t.put.length=k;
        t.put.push(t.pool.findIndex((x,j)=>x===t.pieces[k]&&!t.put.includes(j)));
      }else if(act==='check'&&t.put.length===t.pieces.length){
        record(g,q,t.put.every((x,j)=>t.pool[x]===t.pieces[j]));
      }else return false;
    }else return false;
    return true;
  }
  const button=(act,text,cls='',value='',extra='')=>'<button type="button" class="mg-btn '+cls+'" data-mg="'+act+'" data-value="'+value+'" '+extra+'>'+text+'</button>';
  const imageOf=name=>svg('<path fill="#89e0d2" d="M0 0H120V90H0Z"/><path d="M0 65Q40 42 120 64V90H0Z" fill="#35bc98"/>'+star(12,32)+star(106,15,.8)+face(animals.indexOf(name)));
  const imagePanel=g=>'<div class="mg-mystery" aria-label="Đã mở '+g.open.length+' trong 6 mảnh">'+imageOf(g.animal)+
    '<span class="mg-tiles">'+[0,1,2,3,4,5].map(i=>'<i class="'+(g.open.includes(i)?'cleared':'')+'" aria-hidden="true">?</i>').join('')+'</span></div>';
  function raceTrack(g){
    const steps=g.i+Number(!!g.feedback);
    const lane=(other,start,end)=>'<div class="mg-lane"><div class="mg-boat" style="--from:'+100*start+'%;--at:'+100*end+'%">'+boat(other)+'</div></div>';
    const oldHits=g.hits-Number(!!g.feedback?.ok);
    return '<div class="mg-water" role="img" aria-label="Thuyền của em '+2*g.hits+' bước, Chim Cánh Cụt '+steps+' bước">'+
      lane(false,oldHits/g.total,g.hits/g.total)+lane(true,g.i/(2*g.total),steps/(2*g.total))+'</div>'+
      '<div class="mg-caption"><b>Em · '+2*g.hits+'</b><b>Chim Cánh Cụt · '+steps+'</b></div>';
  }
  function trainBox(g,q){
    const t=q.train, full=t.put.length===t.pieces.length;
    return '<div class="mg-train"><div class="mg-track">'+engine+
      t.pieces.map((x,j)=>j<t.put.length?button('remove',esc(t.pool[t.put[j]]),'mg-wagon',j,
        'aria-label="Gỡ toa '+(j+1)+' · '+esc(t.pool[t.put[j]])+'"'+(g.feedback?' disabled':'')):
        '<span class="mg-empty">'+(j+1)+'</span>').join('')+'</div></div>'+
      (g.feedback?'':'<div class="mg-bank">'+t.pool.map((x,j)=>button('add',esc(x),'mg-piece',j,t.put.includes(j)||full?'disabled':'')).join('')+'</div>'+
      '<p class="mg-sub">'+(full?'Chạm vào toa để gỡ nếu em muốn đổi.':t.pieces.length===1?'Chọn đúng toa để gắn vào tàu.':'Chạm lần lượt để nối '+t.pieces.length+' toa. Chạm vào toa để gỡ.')+'</p>'+
      '<div class="mg-row">'+button('hint','Gợi ý','', '',full?'disabled':'')+button('check','Kiểm tra','mg-main','',full?'':'disabled')+'</div>');
  }
  function memoryBoard(g){
    const status=g.faceUp.length===2?'Chưa khớp. Nhớ vị trí để lật lại nhé!':g.faceUp.length?'Tìm thẻ còn lại của cặp này.':'Lật một thẻ Anh và một thẻ Việt có cùng nghĩa.';
    return '<p class="mg-sub">Đã ghép '+g.hits+'/'+g.total+' cặp · '+g.turns+' lượt</p>'+
      '<div class="mg-cards">'+g.cards.map((c,i)=>{
        const matched=g.matched.has(i), visible=matched||g.faceUp.includes(i), lang=c.en?'Anh':'Việt';
        return button('flip','<small>'+lang+'</small><b lang="'+(c.en?'en':'vi')+'">'+(visible?esc(c.text):'?')+'</b>',
          'mg-flip '+(visible?'turned ':'')+(matched?'paired ':'')+(c.en?'en':'vi'),i,
          'aria-label="Thẻ '+(i+1)+' · '+lang+(visible?' · '+esc(c.text):'')+(matched?' · Đã ghép':'')+'"'+(visible||g.faceUp.length===2?' disabled':''));
      }).join('')+'</div><p role="status" class="mg-sub">'+status+'</p>'+
      (g.faceUp.length===2?button('hide','Úp lại','mg-main mg-wide'):'');
  }
  function prompt(g,q) {
    const text = q.binary?q.q.replace(/^Đúng hay sai\?\s*/i,''):q.q;
    const canSpeak=root.BKTTS?.has('vi');
    return '<section class="mg-task"><div class="mg-ask"><h3>'+esc(text)+'</h3>'+
      (canSpeak?button('read',svg('<path d="M5 10H9L14 5V21L9 16H5ZM18 10Q21 13 18 16M21 6Q28 13 21 20" stroke="currentColor" stroke-width="2.5"/>',28,26),'mg-voice','','aria-label="Nghe câu hỏi"'):'')+'</div>'+
      (q.vis?'<div class="st-vis">'+q.vis+'</div>':'')+'</section>';
  }
  function playView(g) {
    if(g.mode==='pairs')return memoryBoard(g);
    if(g.guessing) return imagePanel(g)+'<h3>Bạn nào đang trốn trong tranh?</h3>'+
      '<p role="status" class="mg-sub">'+(g.guesses.length?'Nhìn kĩ thêm một chút rồi thử lại nhé!':g.hits<2?'Oli mở thêm mảnh tranh giúp em.':'Em đã tìm được '+g.hits+' manh mối.')+'</p>'+
      '<div class="mg-options">'+animals.map((a,i)=>button('guess',a,'',i,g.guesses.includes(i)?'disabled':'')).join('')+'</div>';
    const q=g.rounds[g.i];
    let html='<div class="mg-round"><b>Câu '+(g.i+1)+' / '+g.total+'</b><span>'+
      Array.from({length:g.total},(_,i)=>'<i class="'+(i<g.i||i===g.i&&g.feedback?(g.miss.includes(g.rounds[i])?'miss':'hit'):i===g.i?'now':'')+'"></i>').join('')+'</span></div>';
    if(g.mode==='race')html+=raceTrack(g)+'<p class="mg-sub">Đúng một câu, em tiến 2 bước. Bạn tiến 1 bước mỗi lượt.</p>';
    if(g.mode==='reveal')html+=imagePanel(g);
    html+=prompt(g,q);
    if(g.mode==='race'){
      html+='<div class="mg-options '+(q.choices.some(x=>x.length>23)?'long':'')+'">'+q.choices.map((x,i)=>
        button('answer',esc(x),g.feedback&&x===q.answer?'mg-yes':'',i,g.feedback?'disabled':'')).join('')+'</div>';
    }else if(g.mode==='reveal'){
      if(!q.binary)html+='<div class="mg-claim">Oli chọn <strong>'+esc(q.claim)+'</strong></div>';
      if(!g.feedback)html+='<div class="mg-options">'+button('decide',q.binary?'Đúng':'Đồng ý','mg-yes',1)+button('decide',q.binary?'Sai':'Không đúng','mg-no',0)+'</div>';
    }else html+=trainBox(g,q);
    if(g.feedback){
      const ok=g.feedback.ok;
      html+='<section class="mg-feedback '+(ok?'good':'retry')+'" role="status"><b>'+
        (ok?(g.mode==='reveal'?'Đúng rồi, mở được một mảnh!':g.mode==='train'?'Tàu chuyển bánh!':'Tăng tốc nào!'):'Cùng xem lại nhé!')+
        '</b><p>Đáp án đúng là <strong>'+esc(q.answer)+'</strong></p>'+(q.ex?'<p>'+esc(q.ex)+'</p>':'')+'</section>'+
        button('next',g.i+1===g.total?(g.mode==='reveal'?'Đoán con vật':'Xem kết quả'):'Tiếp theo ›','mg-main mg-wide');
    }
    return html;
  }
  function summary(g,award) {
    const score=g.mode==='pairs'?g.hits+' cặp · '+g.turns+' lượt lật':g.hits+' / '+g.total+' câu đúng';
    let title=g.hits===g.total?'Tuyệt vời!':'Ván chơi đã xong!';
    let extra='';
    if(g.mode==='race'){
      title=g.hits*2>g.total?'Em về nhất!':g.hits*2===g.total?'Hai thuyền về cùng lúc!':'Chim Cánh Cụt về trước!';
      extra='<p>Em '+2*g.hits+' bước · Bạn '+g.total+' bước</p>';
    }else if(g.mode==='reveal') title='Đúng rồi, '+g.animal.toLowerCase()+' đây!';
    else if(g.mode==='pairs') {
      title='Tìm đủ cặp rồi!';
      extra='<div class="mg-dictionary">'+g.cards.filter(c=>c.en).map(c=>'<p><strong>'+esc(c.text)+'</strong> · '+esc(g.cards.find(o=>!o.en&&o.pair===c.pair).text)+'</p>').join('')+'</div>';
    }
    const review=g.miss.length?'<details><summary>Ôn lại '+g.miss.length+' câu</summary>'+
      g.miss.map(q=>'<div class="mg-review">'+esc(q.q)+(q.vis?'<div class="st-vis">'+q.vis+'</div>':'')+
        '<p><b>'+esc(q.answer)+'</b></p>'+(q.ex?'<p>'+esc(q.ex)+'</p>':'')+'</div>').join('')+'</details>':'';
    return '<div class="mg-result">'+(g.mode==='reveal'?imageOf(g.animal):marks[g.mode])+'<h3>'+title+'</h3><strong>'+score+'</strong>'+
      (award?'<span class="mg-xp">+'+award.xp+' XP'+(award.gem?' · +'+award.gem+' ngọc':'')+'</span>':'')+extra+review+
      '<div class="mg-row">'+button('menu','Đổi trò')+button('play','Chơi lại','mg-main',g.mode)+'</div>'+
      button('close','Trở về bài học','mg-wide')+'</div>';
  }


  function open({D,b,mode,beep,hush,read}) {
    if(document.getElementById('mg-dialog')?.open)return;
    hush();
    const dialog=document.createElement('dialog');
    dialog.id='mg-dialog';
    dialog.className='mg';
    dialog.setAttribute('aria-labelledby','mg-title');
    document.body.appendChild(dialog);
    let game=null,award=null;
    function paint(focus) {
      const heading=game?modes[game.mode][0]:'Chơi cùng Oli';
      const body=!game?catalogue(vocab(D,b).length>=2):game.done?summary(game,award):playView(game);
      dialog.innerHTML='<div class="mg-head">'+(game?button('menu','‹','mg-back','','aria-label="Đổi trò"'):'')+
        '<div><h2 tabindex="-1" id="mg-title">'+heading+'</h2><p>'+esc(b.so+' · '+b.ten)+'</p></div>'+
        button('close','×','mg-back','','aria-label="Đóng trò chơi"')+'</div><div class="mg-content">'+body+'</div>';
      if(!dialog.open)dialog.showModal();
      const target=focus?dialog.querySelector(focus):null;
      if(!target)dialog.scrollTop=0;
      (target||dialog.querySelector('h2')).focus({preventScroll:true});
      if(target)target.scrollIntoView({block:'nearest'});
    }
    function start(key) {
      game=make(D,b,key);
      award=null;paint();
      if(!game)dialog.querySelector('.mg-content').insertAdjacentHTML('afterbegin','<p class="mg-sub">Bài này chưa đủ thẻ cho trò vừa chọn. Em chọn trò khác nhé.</p>');
    }
    const close=()=>{hush();dialog.remove();window.removeEventListener('hashchange',leave)};
    const leave=()=>dialog.close();
    window.addEventListener('hashchange',leave);
    dialog.addEventListener('close',close,{once:true});
    dialog.addEventListener('click',e=>{
      const btn=e.target.closest('button[data-mg]');
      if(!btn||btn.disabled||!dialog.contains(btn))return;
      const {mg:act,value}=btn.dataset;
      if(act==='read') {root.BKTTS?.speak(game.rounds[game.i].q,{lang:'vi'});return}
      hush();
      if(act==='close')return leave();
      if(act==='menu'){game=null;paint();return}
      if(act==='play')return start(value);
      const g=game;
      if(!g||!turn(g,act,value))return;
      if(g.done){
        if(g.hits>0)award=root.OLI?.mini?.();
        beep(g.hits?[523,659,784,1047]:[392,523],.14);
        paint();return;
      }
      let focus='';
      if(g.mode==='pairs'){
        const hit=g.faceUp.length===0&&act==='flip';
        beep(hit?[659,880]:[460],.09);
        if (act==='flip'&&read&&g.cards[value].en)root.BKTTS?.speak(g.cards[value].text,{lang:'en'});
        focus=g.faceUp.length===2?'[data-mg="hide"]':'[data-mg="flip"]:not([disabled])';
      }else if(g.feedback){
        beep(g.feedback.ok?[660,880]:[360,300],.12);
        focus='[data-mg="next"]';
      }else if(g.mode==='train'&&act!=='next'){
        beep([510],.07);
        focus='[data-mg="check"]:not([disabled]),[data-mg="add"]:not([disabled])';
      }else if(g.guessing)focus='[data-mg="guess"]:not([disabled])';
      paint(focus);
    });
    if(mode&&Object.hasOwn(modes,mode))start(mode);else paint();
  }
  root.OliMini={open,catalogue};
  if(typeof module!=='undefined'&&module.exports)module.exports={make,turn,vocab,playView,summary,catalogue,marks,face,svg};
})(typeof window==='undefined'?{}:window);
