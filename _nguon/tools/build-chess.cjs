// node _nguon/tools/build-chess.cjs [thư-mục-bản-gộp]
// Không cần trình duyệt hay mạng. Dựng danh mục và phân tích các bài chiếu hết.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const src = path.join(__dirname,'../gop/co-vua');
const out = path.resolve(process.argv[2] || path.join(__dirname,'../../Ban-gop'),'co-vua');
const R = require(src+'/rules.js'), solve = require('./chess-mate.cjs');
for (const name of ['basics','tactics','master','elite','legends','grand','defense','openings','combinations','endgames']) require(src+'/'+name+'.js');
const levels = [OliBasics,OliTactics,OliMaster,OliElite,OliLegends,OliGrand,OliDefense,OliOpenings,OliCombinations,OliEndgames];
const book = {t:'Cờ vua',k:'co-vua',u:'co-vua/index.html',m:'#00a586',n:'chung',b:[],counts:[]};
const answers = {}, counters = {};
// Bài phòng thủ chỉ xét nguy cơ chiếu hết ở lượt đáp ngay sau nước đi.
// Với mỗi cách đỡ sai, ghi một nước phản đòn thật để trẻ xem trên bàn.
function mateReply(p) {
  return R.legal(p).find(m=>{
    const next=R.move(p,m);
    return R.check(next) && !R.legal(next).length;
  });
}
function defend(p,label) {
  assert(mateReply({...p,turn:p.turn==='w'?'b':'w'}),label+' · không có đòn chiếu hết');
  const safe=[], replies=counters[label]={};
  for (const m of R.legal(p)) {
    const reply=mateReply(R.move(p,m));
    if (reply) replies[m]=reply;
    else safe.push([m]);
  }
  assert(Object.keys(replies).length,label+' · không có nước sai');
  return safe;
}
let total=0;
for (const lesson of levels.flat()) {
  assert.match(lesson.id,/^[a-z0-9-]{1,20}$/);
  assert(!book.b.some(([id])=>id===lesson.id),'Trùng mã '+lesson.id);
  assert(lesson.tasks.length>=2 && lesson.title && lesson.intro);
  book.counts.push(lesson.tasks.length);
  book.b.push([lesson.id,lesson.title,0]);
  for (const [i,t] of lesson.tasks.entries()) {
    const label = lesson.id+'-'+i;
    total++;
    assert(t.hint && t.prompt && t.why,label);
    const p=R.read(t.fen==='start' ? R.START : t.fen);
    const validate = pos => {
      for (const k of ['K','k']) assert.equal(Object.values(pos.board).filter(x=>x===k).length,1,label);
      assert(!R.check(pos,pos.turn==='w'?'b':'w'),label+' · vua bên vừa đi bị chiếu');
      assert(!Object.entries(pos.board).some(([s,c])=>/[18]/.test(s[1]) && /p/i.test(c)),label);
    };
    validate(p);
    if(t.history){
      let at=R.read();
      for(const m of t.history){
        assert(R.legal(at).includes(m),label+" · sai biên bản "+m);
        at=R.move(at,m);
      }
      assert.equal(R.fen(at),t.fen);
      assert.equal(at.fullmove,t.from);
    }
    assert.equal([t.squares,t.accept,t.lines,t.mate,t.mateIn,t.defend].filter(Boolean).length,1,label);
    if (t.squares) {
      assert(t.squares.length && t.squares.every(s=>/^[a-h][1-8]$/.test(s)),label);
      continue;
    }
    const lines = t.defend ? answers[label]=defend(p,label) : t.mateIn || t.mate ? answers[label]=solve(p,t.mateIn || 1,t.checksOnly) : t.lines || t.accept.map(m=>[m]);
    assert(lines.length,label);
    if(t.opening || /^(tc|ph)-/.test(lesson.id)){
      // Vườn trí nhớ cần ít nhất hai phương án khác với mọi nước đầu đúng.
      const correct=new Set(lines.map(line=>line[0]));
      assert(R.legal(p).filter(m=>!correct.has(m)).length>=2,label+' · thiếu lựa chọn');
      assert.equal(new Set(lines.map(line=>line.join(' '))).size,lines.length,label+' · trùng biến');
    }
    const replies = new Map();
    for (const line of lines) {
      let pos=p, prefix='';
      assert(line.length && (line.length%2===1 || t.goal==='stalemate'),label);
      const keys = [R.fen(p).split(' ').slice(0,4).join(' ')];
      for (const [ply,m] of line.entries()) {
        if (ply%2) {
          if (replies.has(prefix)) assert.equal(m,replies.get(prefix),label);
          replies.set(prefix,m);
        }
        prefix+=m;
        if (ply%2 && t.forced) assert.deepEqual(R.legal(pos),[m],label);
        assert(!R.draw(pos),label);
        assert(R.legal(pos).includes(m),label+' · '+prefix+' sai luật');
        pos=R.move(pos,m);
        if(t.checksOnly && ply%2===0)assert(R.check(pos),label);
        validate(pos);
        keys.push(R.fen(pos).split(' ').slice(0,4).join(' '));
      }
      if (t.mate || t.mateIn || t.goal==='mate') assert(R.check(pos) && !R.legal(pos).length,label);
      if (t.goal==='stalemate') assert(!R.check(pos) && !R.legal(pos).length,label);
      if (t.goal==='bare') assert(R.draw(pos) && Object.keys(pos.board).length===2,label);
      if (t.goal==='repeat') assert.equal(keys.filter(k=>k===keys.at(-1)).length,3,label);
    }
  }
}
fs.cpSync(src,out,{recursive:true});
for (const [file,name,obj] of [['book','OliChessBook',book],['answers','OliMates',answers]]) {
  const extra=file==='answers'?'globalThis.OliCounters = '+JSON.stringify(counters)+';\n':'';
  fs.writeFileSync(path.join(out,file+'.js'),'// Tự tạo bởi build-chess.cjs\nglobalThis.'+name+' = '+JSON.stringify(obj)+';\n'+extra);
}
console.log('OK · '+levels.map(a=>a.length).join(' + ')+' bài · '+total+' thử thách · '+(Object.keys(answers).length-Object.keys(counters).length)+' thế chiếu hết · '+Object.keys(counters).length+' thế phòng thủ');
