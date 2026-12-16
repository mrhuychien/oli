// node _nguon/tools/test-chess-opponent.cjs
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const R = require('../gop/co-vua/rules.js');

// Cố định thứ tự thử và chi phí mỗi lần đọc đồng hồ để kết quả độc lập tốc độ máy.
const math = Object.create(Math);
let ticks = 0, step = 0.2;
math.random = () => 0.5;
const env = {OliRules:R, Math:math, performance:{now:()=>ticks+=step}};
vm.runInNewContext(fs.readFileSync(require.resolve('../gop/co-vua/opponent.js'),'utf8'),env);

function play(line) {
  return line.split(' ').reduce((p,m)=>{
    assert.ok(R.legal(p).includes(m),m);
    return R.move(p,m);
  },R.read());
}
function choose(p,level) {
  Object.freeze(p.board);
  Object.freeze(p);
  ticks = 0;
  const m = env.OliOpponent(p,level);
  if (R.draw(p) || !R.legal(p).length) assert.equal(m,null);
  else assert.ok(R.legal(p).includes(m),level+' · '+R.fen(p)+' · '+m);
  return m;
}
const mate = p => R.check(p) && !R.legal(p).length;
const black = play('f2f3 e7e5 g2g4');
const white = play('e2e4 e7e5 d1h5 b8c6 f1c4 g8f6');
const danger = play('e2e4 e7e5 d1h5 b8c6 f1c4');
const queen = R.read('4k3/8/8/8/3q4/8/8/3RK3 w - -');
const ending = R.read('8/P7/5k2/8/8/8/8/3K4 w - -');
const passant = R.read('7k/8/8/3pP3/4K3/8/8/8 w - d6');
for (const level of [1,2,3]) {
  choose(R.read(),level);
  choose(R.read('k7/8/1QK5/8/8/8/8/8 b - -'),level);
  choose(R.read('8/8/5k2/8/8/8/8/3K4 w - -'),level);
  choose(R.move(black,'d8h4'),level);
  const promotion = choose(ending,level);
  const ep = choose(passant,level);
  if (level===2) {
    assert.equal(promotion,'a7a8q');
    assert.equal(ep,'e5d6');
  }
  if (level>1) {
    for (const p of [black,white]) assert.ok(mate(R.move(p,choose(p,level))));
    assert.equal(choose(queen,level),'d1d4');
    const safe = R.move(danger,choose(danger,level));
    assert.ok(R.legal(safe).every(m=>!mate(R.move(safe,m))));
  }
}
// Dù đồng hồ đã hết ngay khi xét nước đầu tiên, vẫn phải trả về một nước hợp lệ.
step = 1000;
choose(danger,3);
math.random = () => 0;
choose(black,1);
console.log('OK · 3 mức đối thủ · chiếu hết, phòng thủ, bắt quân, phong cấp, hòa và hết giờ tìm');
