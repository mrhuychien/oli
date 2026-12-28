// Nội dung bổ sung 28/12/2026, tham chiếu đề cương Lichess.
// Kiểm tra các điều kiện chiến thuật đặc thù, không chỉ tính hợp lệ của nước mẫu.
const assert=require('node:assert/strict');
const R=require('../../Ban-gop/co-vua/rules.js');
for(const n of ['basics','tactics','master','elite','legends','grand','defense','openings']) require('../../Ban-gop/co-vua/'+n+'.js');
require('../../Ban-gop/co-vua/combinations.js');
require('../../Ban-gop/co-vua/endgames.js');
require('../../Ban-gop/co-vua/answers.js');
const c=OliCombinations.slice(12), e=OliEndgames.slice(12), lessons=[...c,...e];
assert.equal(lessons.length,11); assert.equal(lessons.flatMap(l=>l.tasks).length,33);
const existing=new Set([...OliBasics,...OliTactics,...OliMaster,...OliElite,...OliLegends,...OliGrand,...OliDefense,...OliOpenings,...OliCombinations.slice(0,12),...OliEndgames.slice(0,12)].flatMap(l=>l.tasks.map(t=>R.fen(R.read(t.fen==='start'?R.START:t.fen)).split(' ').slice(0,4).join(' '))));
const seen=new Set(); const color=s=>(s.charCodeAt(0)+ +s[1])%2;
function mate(pos){return R.check(pos)&&R.legal(pos).length===0}
function m1(pos){return R.legal(pos).filter(m=>mate(R.move(pos,m)))}
for(const l of lessons) for(const [i,t] of l.tasks.entries()){
  const key=l.id+'-'+i,p=R.read(t.fen),pk=R.fen(p).split(' ').slice(0,4).join(' ');
  assert(!seen.has(pk)&&!existing.has(pk),key+' trùng thế');seen.add(pk);
  const lines=t.lines||OliMates[key]||t.accept.map(m=>[m]);
  if(t.mate){assert.equal(m1(p).length,1,key); assert.deepEqual(lines.map(a=>a[0]),m1(p),key)}
  if(l.id==='ph-nuoc-yen'){
    assert.equal(lines.length,1,key); assert.equal(m1(p).length,0,key);
    const q=R.move(p,lines[0][0]); assert(!R.check(q),key+' không phải nước yên lặng');
    for(const reply of R.legal(q)) assert(m1(R.move(q,reply)).length>0,key+' không buộc được hết');
  }
  if(l.id==='ph-chieu-tra') assert(R.check(p)&&R.check(R.move(p,lines[0][0])),key+' không chiếu trả');
  if(l.id==='tc-tuong-sai-mau'){
    const q=R.move(p,lines[0][0]);const kind=p.turn==='b'?'k':'K',opp=kind==='k'?'B':'b';
    const ks=Object.keys(q.board).find(s=>q.board[s]===kind), bs=Object.keys(q.board).find(s=>q.board[s]===opp);
    assert(['a1','a8','h1','h8'].includes(ks)&&color(ks)!==color(bs),key+' không phải tượng sai màu');
  }
  if(l.id==='tc-hau-ky-thuat'&&i===2){const q=R.move(p,lines[0][0]);assert(!R.check(q)&&!R.legal(q).length,key+' không hòa bí')}
}
console.log('OK · 11 bài / 33 thế riêng · 12 chiếu hết 1 · 3 chiếu hết 2 (mọi nước đáp) · chiếu trả, tượng sai màu, hòa bí');
