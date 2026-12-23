// Chấm theo mục tiêu của bài tập. Nước hợp lệ còn có thể chưa đúng yêu cầu.
(() => {
  'use strict';
  const R = OliRules;
  const levels = [
    {name:'Cơ bản', icon:'P', lessons:OliBasics},
    {name:'Chiến thuật', icon:'N', lessons:OliTactics},
    {name:'Nâng cao', icon:'Q', lessons:OliMaster},
    {name:'Siêu nâng cao', icon:'K', lessons:OliElite},
    {name:'Kiện tướng', icon:'k', lessons:OliLegends},
    {name:'Đại kiện tướng', icon:'R', lessons:OliGrand},
    {name:'Phòng thủ', icon:'B', lessons:OliDefense, topic:true},
    {name:'Khai cuộc thực chiến', icon:'n', lessons:OliOpenings, topic:true},
    {name:'Chuỗi đòn phối hợp', icon:'b', lessons:OliCombinations, topic:true},
    {name:'Tàn cuộc thực chiến', icon:'K', lessons:OliEndgames, topic:true}
  ];
  const lessons = levels.flatMap(({lessons},level)=>lessons.map((l,i)=>({...l,level,i})));
  const key = 'bk.co-vua';
  const owner = HS.dang().id;
  const data = HS.doc(owner,key,{});
  let stars = data?.s || {}, last = data?.last, saved = !!HS.ok;
  const score = l => [1,2,3].includes(stars[l.id]) ? stars[l.id] : 0;
  const partial = (l,i)=>l.id+'-t'+i;
  function sync(){
    const other=HS.doc(owner,key,{});
    if (saved && other?.s) {
      stars=other.s;
      last=other.last;
    }
  }
  function write(l) {
    if (HS.dang().id !== owner) return location.reload();
    last = l.id;
    try {localStorage.setItem(key,JSON.stringify({s:stars,last}))}
    catch {saved=false}
  }
  function resume(){
    const start=Math.max(0,lessons.findIndex(l=>l.id===last));
    return lessons.slice(start).find(l=>!score(l)) || lessons.find(l=>!score(l)) || lessons[0];
  }
  function start(l, replay=false) {
    sync();
    const prior = [];
    if (!score(l) && !replay) {
      for (let i=0;i<l.tasks.length-1;i++) {
        const old = stars[partial(l,i)];
        if (![1,2].includes(old)) break;
        prior.push(old===2);
      }
    }
    write(l);
    return {l,prior};
  }
  function task(session,index=session.prior.length) {
    const {l}=session;
    const q=l.tasks[index];
    const pos=R.read(q.fen==='start' ? R.START : q.fen);
    const label=l.id+'-'+index;
    const lines=q.lines || OliMates[label] || (q.accept || q.squares).map(m=>[m]);
    return {q,pos,lines,counters:q.defend?OliCounters[label]:null,side:pos.turn,assisted:false,steps:[{pos,move:''}],total:Math.ceil(lines[0].length/2)};
  }
  function step(state,m) {
    const valid=state.lines.filter(line=>line[0]===m);
    if (!valid.length) return {wrong:true,counter:state.counters?.[m]};
    const reply=valid[0][1];
    if (reply) state.lines=valid.filter(line=>line[1]===reply).map(line=>line.slice(2));
    return {reply,complete:valid[0].length<=2};
  }
  function finish(session,clean) {
    if (HS.dang().id!==owner) {location.reload();return}
    const {l,prior}=session;
    const total=l.tasks.length;
    if (prior.length>=total) return;
    sync();
    const old=score(l);
    if (!old) stars[partial(l,prior.length)]=clean ? 2 : 1;
    prior.push(clean);
    if (prior.length<total) {write(l);return}
    const right=prior.filter(Boolean).length;
    const rating=right===total ? 3 : right>=total/2 ? 2 : 1;
    stars[l.id]=Math.max(old,rating);
    l.tasks.forEach((_,i)=>delete stars[partial(l,i)]);
    write(l);
    const before=OLI.trangThai().xp;
    HS.log('co-vua',l.id,right,total,rating,old);
    return {rating,right,xp:OLI.trangThai().xp-before};
  }
  // So sánh cả quyền nhập thành và khả năng thực sự bắt tốt qua đường.
  function positionKey(pos) {
    const [layout,side,rights]=R.fen(pos).split(' ');
    const ep=pos.ep!=='-' && R.legal(pos).some(m=>m.slice(2,4)===pos.ep && /p/i.test(pos.board[m.slice(0,2)]));
    return [layout,side,rights,ep ? pos.ep : '-'].join(' ');
  }
  function outcome(pos,keys) {
    if (!R.legal(pos).length) return R.check(pos) ?
      'Chiếu hết! '+(pos.turn==='w'?'Đen':'Trắng')+' thắng.' : 'Hòa bí. Vua không bị chiếu và bên đến lượt hết nước hợp lệ.';
    if (R.draw(pos)) return 'Hòa vì không còn đủ quân để chiếu hết.';
    if (pos.halfmove>=150) return 'Hòa sau 75 nước mỗi bên không đi tốt hay bắt quân.';
    if (keys.filter(k=>k===keys[keys.length-1]).length>=5) return 'Hòa vì thế cờ đã lặp lại 5 lần.';
    return '';
  }
  globalThis.OliCourse={levels,lessons,owner,score,sync,start,resume,finish,task,step,positionKey,outcome,
    get saved(){return saved}, get last(){return last}};
})();
