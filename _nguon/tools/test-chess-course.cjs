// node _nguon/tools/test-chess-course.cjs (sau build-chess.cjs)
// Chạy bản phát hành cùng bộ nhớ hồ sơ thật của Oli, không phụ thuộc phần vẽ bàn cờ.
'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {load,read} = require('./fixture-oli.cjs');
const memory = new Map();
function open(storage=memory) {
  const {env} = load('index.html',storage);
  for (const name of ['rules','basics','tactics','master','elite','legends','grand','defense','openings','combinations','endgames','answers','course']) {
    const filename = 'co-vua/'+name+'.js';
    vm.runInContext(read(filename),env,{filename});
  }
  return env;
}

const env = open();
const {OliRules:R,OliCourse:C,HS,OLI,OliChessBook:book} = env;
assert.equal(C.levels.filter(l=>!l.topic).length,6);
assert.equal(C.levels.find(l=>l.topic).lessons.length,8);
assert.equal(C.levels[3].lessons.length,12);
assert.ok(C.levels.every(level=>level.lessons.length));
assert.deepEqual(Array.from(book.b,b=>b[0]),Array.from(C.lessons,l=>l.id));
assert.equal(new Set(C.lessons.map(l=>l.id)).size,C.lessons.length);
const first = C.owner;
const progress = id => HS.doc(id,'bk.co-vua',null);
const log = id => HS.doc(id,'nk',[]);
const xp = () => OLI.trangThai().xp;
assert.equal(xp(),0);
assert.equal(C.resume(),C.lessons[0]);

// Thử mọi nhánh, cả đáp án thay thế và nước đáp của đối thủ.
let tasks=0, variants=0, replies=0, wrongMoves=0, saves=0, counters=0;
function solve(session) {
  const {q,lines} = C.task(session);
  const label = session.l.id+'-'+session.prior.length;
  assert.ok(q.prompt && q.hint && q.why && lines.length,label);
  tasks++;
  if(q.defend){
    const state=C.task(session);
    for(const m of [q.prefer,...Object.keys(q.after||{})].filter(Boolean)){
      assert(lines.some(line=>line[0]===m),label+' · gợi ý '+m);
    }
    for(const m of R.legal(state.pos)){
      const after=R.move(state.pos,m);
      const mates=R.legal(after).filter(reply=>{
        const end=R.move(after,reply);
        return R.check(end)&&!R.legal(end).length;
      });
      const verdict=C.step(state,m);
      // Mọi đáp án tránh được chiếu hết đều đúng. Mọi lời phản bác phải chiếu hết thật.
      if(mates.length){
        assert(verdict.wrong && mates.includes(verdict.counter),label+' '+m);
        counters++;
      }else{
        assert(verdict.complete && !verdict.wrong && !verdict.reply,label+' '+m);
        saves++;
      }
    }
  }
  for (const line of lines) {
    variants++;
    const state = C.task(session);
    assert.equal(state.pos.turn,state.side);
    const keys=[C.positionKey(state.pos)];
    assert.equal(line.length%2,q.goal==='stalemate'?0:1,label);
    if (q.mate || q.mateIn) assert.equal(line.length,2*(q.mateIn||1)-1,label);
    for (let i=0; i<line.length; i+=2) {
      const pos = state.pos;
      assert.equal(pos.turn,state.side,label);
      const candidates = q.squares ? ['a1','a8','h1','h8'] : R.legal(pos);
      const miss = candidates.find(m=>!state.lines.some(a=>a[0]===m));
      if (miss) wrongMoves++;
      const before = JSON.stringify(state.lines);
      assert.equal(C.step(state,miss || 'a0').wrong,true,label);
      assert.equal(JSON.stringify(state.lines),before,label);
      const move = line[i], answer = C.step(state,move);
      assert.ok(!answer.wrong,label);
      assert.equal(answer.reply,line[i+1],label);
      assert.equal(answer.complete,i+2>=line.length,label);
      if (q.squares) {
        assert.ok(q.squares.includes(move),label);
        continue;
      }
      assert.ok(candidates.includes(move),label+' '+move);
      state.pos = R.move(pos,move);
      keys.push(C.positionKey(state.pos));
      if (answer.reply) {
        replies++;
        assert.ok(R.legal(state.pos).includes(answer.reply),label);
        state.pos = R.move(state.pos,answer.reply);
        keys.push(C.positionKey(state.pos));
      }
    }
    if(q.goal==='stalemate') assert.match(C.outcome(state.pos,keys),/Hòa bí/,label);
    if(q.goal==='repeat') assert.equal(keys.filter(k=>k===keys.at(-1)).length,3,label);
    if(q.goal==='bare') assert(R.draw(state.pos),label);
    if (q.mate || q.mateIn || q.goal==='mate') assert.match(C.outcome(state.pos,[]),/Chiếu hết/,label);
  }
}
for (const l of C.lessons) {
  const n = l.tasks.length, priorXP = xp(), entries = log(first).length;
  assert.equal(C.resume(),l);
  const session = C.start(l);
  assert.equal(session.prior.length,0);
  for (let i=0; i<n; i++) {
    assert.equal(C.task(session).q,l.tasks[i]);
    solve(session);
    const result = C.finish(session,true);
    if (i<n-1) {
      assert.equal(result,undefined);
      assert.equal(C.score(l),0);
      assert.equal(xp(),priorXP);
      assert.equal(log(first).length,entries);
    } else {
      assert.equal(result.rating,3);
      assert.equal(result.right,n);
      assert.equal(result.xp,env.OLI_LOI.xpBai(n,n,0,1));
      assert.equal(xp(),priorXP+result.xp);
      assert.equal(C.score(l),3);
      assert.equal(OLI.trangThai().bai['co-vua#'+l.id][1],3);
      assert.deepEqual(Array.from(log(first).at(-1)).slice(1),['co-vua',l.id,n,n,3]);
      assert.equal(C.finish(session,true),undefined);
      assert.equal(log(first).length,entries+1);
      assert.equal(xp(),priorXP+result.xp);
    }
  }
}
assert.ok(wrongMoves && replies && saves && counters);
assert.equal(Object.keys(progress(first).s).length,C.lessons.length);
assert.equal(C.resume(),C.lessons[0]);
assert.equal(OLI.trangThai().day.n,C.lessons.length);
const totalXP = xp();

// Học sinh thứ hai học dở một bài chưa phải bài đầu tiên. Trang cũ không được ghi đè.
const stale = C.start(C.lessons[0]);
const second = HS.them({ten:'Hai',lop:2}).id;
assert.ok(HS.chon(second));
let reloaded = false;
env.location.reload = ()=>{ reloaded=true };
C.finish(stale,true);
assert.ok(reloaded);
assert.equal(progress(second),null);
const other = open();
const D = other.OliCourse;
assert.equal(D.owner,second);
assert.ok(D.lessons.every(l=>D.score(l)===0));
assert.equal(xp(),0);
const l = D.lessons.find(b=>b.level===1);
const part = D.start(l);
assert.equal(D.finish(part,false),undefined);
assert.equal(xp(),0);
assert.equal(log(second).length,0);
assert.equal(progress(second).last,l.id);

// Phục hồi cả bài đang làm và kết quả đã hoàn tất trên bộ nhớ mới.
const fresh = new Map();
const restore = open(fresh).HS;
const backup = JSON.parse(JSON.stringify(HS.xuatNhieu()));
const imported = restore.nhap(backup);
assert.equal(imported.nhieu.length,2);
assert.equal(imported.sot,0);
restore.chon(imported.nhieu[0].id);
const complete = open(fresh);
assert.equal(complete.OLI.trangThai().xp,totalXP);
assert.equal(complete.HS.doc(complete.OliCourse.owner,'nk',[]).length,C.lessons.length);
assert.ok(complete.OliCourse.lessons.every(b=>complete.OliCourse.score(b)===3));
restore.chon(imported.nhieu[1].id);
const copied = open(fresh).OliCourse;
assert.equal(copied.resume().id,l.id);
assert.deepEqual(Array.from(copied.start(copied.resume()).prior),[false]);

const again = open().OliCourse;
const current = again.resume();
assert.equal(current.id,l.id);
const resumed = again.start(current);
assert.deepEqual(Array.from(resumed.prior),[false]);
assert.equal(again.task(resumed).q,current.tasks[1]);
function finish(session,clean) {
  let result;
  while (session.prior.length < session.l.tasks.length) result=again.finish(session,clean);
  return result;
}
assert.equal(finish(resumed,true).rating,2);
assert.equal(again.score(current),2);
assert.equal(finish(again.start(current,true),false).rating,1);
assert.equal(again.score(current),2);
assert.equal(finish(again.start(current,true),true).rating,3);
assert.equal(again.score(current),3);
assert.equal(progress(second).s[current.id],3);
assert.equal(log(second).length,3);
assert.equal(HS.doc(first,'oli',null).xp,totalXP);
assert.equal(log(first).length,C.lessons.length);

// Đếm vị trí trùng chỉ xét quyền nhập thành và khả năng bắt qua đường có thật.
const key = fen => C.positionKey(R.read(fen));
assert.notEqual(key(R.START),key(R.START.replace('KQkq','KQ')));
assert.notEqual(key(R.START),key(R.START.replace(' w ',' b ')));
assert.equal(key(R.START),key(R.START.replace('0 1','12 23')));
for (const [fen,canCapture] of [
  ['7k/8/8/3pP3/8/8/8/K7 w - d6',true],
  ['7k/8/8/3p4/8/8/8/K7 w - d6',false],
  ['7k/8/8/K2pP2r/8/8/8/8 w - d6',false]
]) assert.equal(key(fen)!==key(fen.replace('d6','-')),canCapture);
const result = fen => C.outcome(R.read(fen),[]);
assert.match(result('k7/2Q5/2K5/8/8/8/8/8 b - -'),/Hòa bí/);
assert.match(result('k7/8/2K5/8/8/8/8/8 b - -'),/không còn đủ quân/);
assert.match(result('k7/1Q6/2K5/8/8/8/8/8 b - - 150 90'),/Chiếu hết.*Trắng/);
assert.match(result('k7/8/2K5/8/8/8/8/1R6 b - - 150 90'),/75/);
assert.equal(result('k7/8/2K5/8/8/8/8/1R6 b - - 149 90'),'');
let pos = R.read();
const keys = [C.positionKey(pos)];
for (let loop=1;loop<=4;loop++) {
  for (const m of ['g1f3','g8f6','f3g1','f6g8']) {
    pos = R.move(pos,m);
    keys.push(C.positionKey(pos));
  }
  if (loop<4) assert.equal(C.outcome(pos,keys),'');
}
assert.match(C.outcome(pos,keys),/5 lần/);
console.log('OK · 6 cấp và 4 chuyên đề ·',C.lessons.length,'bài ·',tasks,'thử thách ·',variants,'lời giải ·',replies,'nước đáp ·',saves,'cách đỡ ·',counters,'phản đòn · 2 hồ sơ · sao lưu, XP và kết quả ván');
