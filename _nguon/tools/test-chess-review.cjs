// node _nguon/tools/test-chess-review.cjs sau build-chess.cjs
const {load,read}=require('./fixture-oli.cjs');
const vm=require('node:vm'),assert=require('node:assert/strict');
const {env,route,el,click}=load('co-vua/index.html');
el('.squares').append=()=>{};
env.setTimeout=fn=>fn();
vm.runInContext('Math.random=()=>0.48',env);
for(const [,src] of read('co-vua/index.html').matchAll(/<script defer src="([^"]+)"/g)){
  vm.runInContext(read('co-vua/'+src),env,{filename:src});
}
const C=env.OliCourse, R=env.OliRules;
const act=action=>click('document',{action});
const tap=square=>click('.squares',{square});
function solve(line){
  for(let i=0;i<line.length;i+=2){
    const m=line[i];
    tap(m.slice(0,2));
    if(m.length>2)tap(m.slice(2,4));
    if(m.length===5)click('document',{promotion:m});
  }
}
route('#phong-thu');
assert.match(el('#app').innerHTML,/Chuyên đề · 8 bài · 24 thử thách/);
for(const l of C.lessons.filter(l=>C.levels[l.level].topic)){
  route('#bai-'+l.id);
  for(const [i,q] of l.tasks.entries()){
    if(i)act('next');
    const state=C.task({l},i), xp=env.OLI.trangThai().xp;
    if(q.defend){
      const wrong=Object.keys(state.counters)[0];
      solve([wrong]);
      assert.match(el('#controls').innerHTML,/Vua bị chiếu hết/);
      act('trial');
      assert.match(el('#controls').innerHTML,/Sau nước em thử/);
      act('flip');act('trial');
      assert.match(el('#controls').innerHTML,/Vua bị chiếu hết/);
      act('returnToTask');
      assert.equal(env.OLI.trangThai().xp,xp);
      assert.equal(C.score(l),0);
    }
    solve(state.lines[0]);
    assert.match(el('#controls').innerHTML,/Đúng rồi|Hoàn thành bài học/);
  }
  assert.equal(C.score(l),1);
}
route('#kien-tuong');
assert.match(el('#app').innerHTML,/Chặng 5 · 12 bài · 24 thử thách/);
route('#dai-kien-tuong');
assert.match(el('#app').innerHTML,/Chặng 6 · 12 bài · 24 thử thách/);
for(const l of C.lessons.filter(l=>l.level===5)){
  route('#bai-'+l.id);
  for(const [i,q] of l.tasks.entries()){
    if(i)act('next');
    const moves=C.task({l},i).lines[0];
    solve(moves);
    assert.match(el('#controls').innerHTML,/Xem nước trước/);
    act('previousMove');act('nextMove');
    assert.equal(el('#playback .count').textContent,moves.length+' / '+moves.length);
  }
  assert.equal(C.score(l),3);
}
for(const l of C.lessons.filter(l=>l.level===4)){
  route('#bai-'+l.id);
  for(const [i,q] of l.tasks.entries()){
    if(i)act('next');
    solve(q.lines[0]);
    assert.match(el('#controls').innerHTML,/Đầu ván/);
    act('firstMove');
    assert.match(el('#playback .caption').textContent,/Thế xuất phát/);
    act('startTask');
    assert.equal(el('#playback .count').textContent.split(' / ')[0],String(q.history.length));
    act('lastMove');
  }
  assert.equal(C.score(l),3);
}
env.performance={now:()=>Date.now()};
for(const id of ["morphy","carlsen"]){
  route("#bai-"+id);
  const q=C.lessons.find(l=>l.id===id).tasks[0];
  const xp=env.OLI.trangThai().xp;
  act("explore");
  solve(q.lines[0].slice(0,1));
  assert.match(el("#controls").innerHTML,/Trở lại bài/);
  act("undo");act("restore");
  solve(q.lines[0]);
  assert.match(el("#controls").innerHTML,/Đầu ván/);
  assert.equal(env.OLI.trangThai().xp,xp);
}
const before=JSON.stringify(env.HS.doc(C.owner,'bk.co-vua',{})),xp=env.OLI.trangThai().xp;
const task=C.task;
let current;
C.task=(...args)=>current=task(...args);
for(let level=1;level<=C.levels.length;level++){
  route('#on-'+level);
  const seen=new Set();
  for(let i=0;i<5;i++){
    if(i)act('next');
    const lesson=C.lessons.find(l=>l.tasks.includes(current.q));
    assert.equal(lesson.level,level-1);
    seen.add(lesson.id);
    if(i===0)act('hint');
    solve(current.lines[0]);
  }
  assert.equal(seen.size,5);
  assert.match(el('#controls').innerHTML,/Tự giải 4\/5/);
  act('again');
  assert.equal(env.OLI.trangThai().xp,xp);
  assert.equal(JSON.stringify(env.HS.doc(C.owner,'bk.co-vua',{})),before);
}
console.log('OK · 12 ván · 24 thử thách Đại kiện tướng · 8 bài phòng thủ · 7 lượt ôn · không đổi XP và tiến độ');
