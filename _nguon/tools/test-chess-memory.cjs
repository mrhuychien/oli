// Sau build-chess.cjs. Chơi trực tiếp bằng API bàn cờ, không thêm thư viện.
const vm=require('node:vm'), assert=require('node:assert/strict');
const {load,read}=require('./fixture-oli.cjs');
function open(storage=new Map()){
  const {env,route,el,click}=load('co-vua/index.html',storage);
  el('.squares').append=()=>{};
  let cell=0;
  env.document.createElement=t=>el(t+'-'+cell++);
  env.setTimeout=f=>f();
  for(const [,src] of read('co-vua/index.html').matchAll(/<script defer src="([^"]+)"/g))
    vm.runInContext(read('co-vua/'+src),env,{filename:src});
  const act=action=>click('document',{action});
  const train=train=>click('document',{train});
  const tap=square=>click('.squares',{square});
  const solve=line=>{
    for(let i=0;i<line.length;i+=2){
      const m=line[i];
      tap(m.slice(0,2));
      if(m.length>2)tap(m.slice(2,4));
      if(m.length===5)click('document',{promotion:m});
    }
  };
  return {env,el,route,act,train,tap,solve};
}
const storage=new Map(), {env,route,act,train,tap,solve,el}=open(storage);
const {OliCourse:C,OliRecall:M,OliTrainer:T,OliBoard:B,HS,OLI}=env;
const owner=C.owner, day=M.today(), html=()=>el('#app').innerHTML, controls=()=>el('#controls').innerHTML;
const all=M.all(), first=all[0].id;
assert.equal(C.lessons.length,118);
assert.equal(all.length,298);
assert.equal(new Set(all.map(i=>i.id)).size,298);
assert.equal(env.OliChessBook.counts.reduce((a,b)=>a+b,0),298);
assert.match(html(),/#luyen-nho/);
const old={s:Object.fromEntries(C.lessons.slice(0,82).map(l=>[l.id,3])),last:C.lessons[81].id};
env.localStorage.setItem('bk.co-vua',JSON.stringify(old));
C.sync();
assert.equal(C.resume().id,'kc-y');
assert(M.picks('mix',7).every(i=>C.score(i.origin)===3));
const sample=M.clean(null);
let d=day-55;
for(const gap of [1,3,7,14,30]){
  M.update(sample,first,'solve',d);
  M.update(sample,first,'solve',d);
  assert.equal(M.date(sample.cards[first]),d+gap);
  if(gap>1)assert.equal(sample.days[d].due,1);
  d+=gap;
}
assert.equal(d,day);
M.update(sample,first,'miss',day);
M.update(sample,first,'solve',day);
assert.equal(sample.days[day].correct,0);
assert.equal(sample.days[day].due,1);
assert.equal(sample.cards[first].step,0);
assert(sample.cards[first].hard);
assert.equal(M.date(sample.cards[first]),day+1);
M.update(sample,first,'solve',day+1);
assert(!sample.cards[first].hard);
assert.equal(sample.days[day+1].correct,1);
M.update(sample,first,'show',day+4);
assert.equal(sample.days[day+4],undefined);
assert.equal(M.date(sample.cards[first]),day+5);
assert.equal(Object.keys(M.clean(sample).cards).length,0);
const bad=M.clean({v:1,cards:{'not-a-task':{pin:true},[first]:{last:day,pin:true,step:55,html:'<script>'}}});
assert.equal(Object.keys(bad.cards).length,1);
assert.equal(bad.cards[first].step,0);
assert(!JSON.stringify(bad).includes('script'));
const seeded=M.clean(null);
M.update(seeded,'kc-y~1','miss',day-1);
M.save(owner,seeded);
assert.equal(M.picks('mix',3)[0].id,'kc-y~1');
assert.equal(M.summary(owner).due,1);
const snapshot=()=>JSON.stringify([HS.doc(owner,'bk.co-vua',null),HS.doc(owner,'nk',[]),
  OLI.trangThai().xp,env.OliElo.read(owner)]);
const before=snapshot();
route('#thu-kc-y~1');
assert.match(html(),/Khai cuộc mẫu/);
assert.doesNotMatch(html(),/Biên bản|undefined|NaN/);
act('demo');act('tryAlone');
assert.equal(M.summary(owner).due,1);
act('pin');
assert.equal(M.summary(owner).pins,1);
act('hint');
assert.equal(M.summary(owner).attempts,1);
assert.equal(M.summary(owner).correct,0);
const kc=C.lessons.find(l=>l.id==='kc-y');
solve(kc.tasks[1].lines[0]);
assert.match(controls(),/Tự giải 0\/1/);
assert.match(controls(),/#thu-kc-y~1/);
act('repeatMissed');
solve(kc.tasks[1].lines[0]);
assert.match(controls(),/Tự giải 1\/1/);
assert(M.read(owner).cards['kc-y~1'].hard);
assert.equal(snapshot(),before);
route('#luyen-nho');
assert.match(el('#notes').innerHTML,/#thu-kc-y~1/);
train('tab-pins');train('list');
assert.match(html(),/Ván Ý/);
assert.match(html(),/Thử thách 1 \/ 1/);
act('pin');
assert.equal(M.summary(owner).pins,0);
route('#luyen-nho');
train('size-5');
el('#recall-level').change({target:{value:'7'}});
train('show');
assert.match(controls(),/Đi mẫu · 0/);
assert.match(html(),/Khai cuộc mẫu/);
act('demoNext');act('demoBack');act('demoNext');act('flip');act('tryAlone');
assert.doesNotMatch(controls(),/Đi mẫu ·/);
assert.equal(snapshot(),before);
// Mọi thế học đều dùng được trong một phiên riêng. Gồm tìm ô, nhập thành,
// bắt qua đường, phong cấp, đổi lượt, nước đáp tự động và hòa bí.
let demos=0;
for(const {origin,index,id} of all){
  route('#thu-'+id);
  const {q,lines}=C.task({l:origin},index);
  assert(!html().includes('undefined'),id);
  if(!q.squares && origin.level>=7){
    act('demo');
    const limit=+controls().match(/Đi mẫu · 0\/(\d+)/)[1];
    for(let i=0;i<limit;i++)act('demoNext');
    assert.match(controls(),/Em tự đi lại/);
    act('tryAlone');act('retry');
    assert.match(controls(),/Gợi ý/);
    demos++;
  }
  solve(lines[0]);
  assert.match(controls(),/Đã ôn xong/,id);
  assert.match(controls(),origin.level>=7?/Tự giải 0\/1/:/Tự giải 1\/1/,id);
}
assert.equal(demos,108);
assert.equal(snapshot(),before);
assert.equal(Object.keys(M.read(owner).cards).length,298);
// Trò nhớ vị trí. Vua có thể bị ẩn, bàn quan sát không được báo chiếu.
let painting;
const paint=B.prototype.paint;
B.prototype.paint=function(o){painting=o;return paint.call(this,o)};
for(const difficulty of [1,2,3]){
  route('#luyen-nho');train('difficulty-'+difficulty);
  route('#nho-vi-tri');
  for(let round=1;round<=3;round++){
    const pieces=painting.pos.board;
    assert(painting.locked && painting.puzzle);
    train('hide');
    if(round===1){train('peek');train('hide')}
    const removed=Object.keys(pieces).filter(s=>!painting.pos.board[s]);
    assert.equal(removed.length,difficulty);
    for(let n=0;n<difficulty;n++){
      train('clue');
      const sq=painting.hint;
      assert(removed.includes(sq));
      tap(sq);
    }
    assert.deepEqual({...painting.pos.board},{...pieces});
    assert.match(controls(),/Đủ quân rồi/);
    assert.match(controls(),/Tự làm 0\//);
    if(round<3)train('advance');
  }
  route('#ma-tim-sao');
  for(let round=1;round<=3;round++){
    const text=el('#mini-prompt').textContent;
    const [,from,goal]=text.match(/từ (\w\d) đến ngôi sao ở (\w\d)/);
    const distances=T.distances(goal);
    assert.equal(distances[from],difficulty+1);
    let sq=from;
    while(sq!==goal){
      const dest=T.jumps[sq].find(v=>distances[v]===distances[sq]-1);
      tap(dest);
      assert.equal(painting.pos.board[dest],'N');
      sq=dest;
    }
    assert.match(controls(),/Đã lấy sao/);
    assert.match(controls(),new RegExp('Tự làm '+round+'/'+round));
    if(round<3)train('advance');
  }
}
for(const [src,moves] of Object.entries(T.jumps)){
  const dist=T.distances(src);
  assert.equal(Object.keys(dist).length,64);
  for(const dest of moves){
    const [a,b]=[Math.abs(src.charCodeAt(0)-dest.charCodeAt(0)),Math.abs(src[1]-dest[1])].sort();
    assert.deepEqual([a,b],[1,2]);
    assert.equal(dist[dest],1);
  }
}
assert.equal(snapshot(),before);
// Sau khi đổi hồ sơ, thẻ cũ không ghi vào sổ của bé khác.
const kid=HS.them({ten:'Test'}).id;
const profile=load('ho-so.html',storage);
assert.match(profile.el('#chess-rank').innerHTML,/0\/1 thế/);
const backup=JSON.parse(JSON.stringify(profile.env.HS.xuat(owner)));
assert(backup.dl.chessmemo);
const imported=profile.env.HS.nhap(backup).hoSo;
assert.equal(Object.keys(M.read(imported.id).cards).length,298);
HS.chon(kid);
assert(!M.record(owner,first,'miss'));
assert.equal(M.summary(kid).hard,0);
assert.equal(HS.doc(kid,M.key,null),null);
console.log('OK · 298 thế luyện riêng · 108 lượt xem mẫu · lịch 55 ngày · 18 vòng quan sát · 64 ô mã · sao lưu và tách điểm');
