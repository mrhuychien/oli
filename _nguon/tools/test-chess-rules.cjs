// node _nguon/tools/test-chess-rules.cjs
'use strict';
const assert = require('node:assert/strict');
const R = require('../gop/co-vua/rules.js');
assert.equal(globalThis.OliRules,R);
assert.equal(R.fen(R.read()),R.START);
assert.throws(()=>R.read('7/8/8/8/8/8/8/8 w - -'));
assert.throws(()=>R.read('8/8/8/8/8/8/8/8 x - -'));

function perft(p,depth) {
  const moves = R.legal(p);
  if (depth===1) return moves.length;
  return moves.reduce((sum,m)=>sum + perft(R.move(p,m),depth-1),0);
}
const cases = [
  [R.START,[20,400,8902,197281]],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',[48,2039,97862]],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',[14,191,2812,43238]],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1',[6,264,9467]],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8',[44,1486,62379]]
];
for (const [fen,counts] of cases) {
  const p = R.read(fen);
  Object.freeze(p.board);
  Object.freeze(p);
  counts.forEach((n,i)=>assert.equal(perft(p,i+1),n,fen + ' depth ' + (i+1)));
  assert.equal(R.fen(p),fen);
}

function play(fen,...moves) {
  return moves.reduce((p,m)=>{
    assert.ok(R.legal(p).includes(m),m+' in '+R.fen(p));
    return R.move(p,m);
  },R.read(fen));
}
function forbid(fen,m) {
  assert.ok(!R.legal(R.read(fen)).includes(m),m+' in '+fen);
}

// Nhập thành, đi qua ô bị tấn công, mất quyền nhập thành sau khi di chuyển hoặc mất xe.
const open = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq -';
assert.equal(R.fen(play(open,'e1g1','e8c8')),'2kr3r/8/8/8/8/8/8/R4RK1 w - - 2 2');
assert.equal(R.fen(play(open,'e1c1','e8g8')),'r4rk1/8/8/8/8/8/8/2KR3R w - - 2 2');
assert.equal(play(open,'a1a8').castle,'Kk');
assert.equal(play(open,'e1e2','h8h7','e2e1','h7h8').castle,'q');
forbid('4k3/8/8/8/8/8/8/4K3 w K -','e1g1');
forbid('4kr2/8/8/8/8/8/8/4K2R w K -','e1g1');
forbid('4k1r1/8/8/8/8/8/8/4K2R w K -','e1g1');
forbid('3kr3/8/8/8/8/8/8/4K2R w K -','e1g1');
play('1r2k3/8/8/8/8/8/8/R3K3 w Q -','e1c1');

// Bắt qua đường chỉ ở lượt hợp lệ, xử lý cả trường hợp làm lộ vua hoặc giải chiếu.
const ep = play(R.START,'e2e4','a7a6','e4e5','d7d5');
assert.equal(ep.ep,'d6');
const epCapture = play(R.fen(ep),'e5d6');
assert.equal(epCapture.board.d5,undefined);
assert.equal(epCapture.board.d6,'P');
assert.equal(epCapture.halfmove,0);
assert.equal(epCapture.ep,'-');
forbid(R.fen(play(R.fen(ep),'g1f3','a6a5')),'e5d6');
forbid('7k/8/8/K2pP2r/8/8/8/8 w - d6','e5d6');
assert.equal(R.check(play('7k/8/8/3pP3/4K3/8/8/8 w - d6','e5d6')),false);
assert.equal(play('7k/8/8/8/3pP3/8/8/K7 b - e3','d4e3').board.e4,undefined);

// Phong cấp cả hai màu, gồm bắt quân và chọn mã.
const promo = '1r5k/P7/8/8/8/8/8/7K w - -';
for (const suffix of 'qrbn') {
  assert.equal(play(promo,'a7b8'+suffix).board.b8,suffix.toUpperCase());
  assert.equal(play('7k/8/8/8/8/8/p7/7K b - -','a2a1'+suffix).board.a1,suffix);
}
forbid(promo,'a7a8');

// Không để lộ vua, không bắt vua, không đi vào vùng khống chế của quân bị ghim.
forbid('4r2k/8/8/8/8/8/4R3/4K3 w - -','e2f2');
forbid('4k3/8/8/8/8/8/4R3/4K3 w - -','e2e8');
forbid('8/8/8/4k3/8/4K3/8/8 w - -','e3e4');
const pin = '4k3/4n3/8/8/2K5/8/8/4R3 w - -';
assert.ok(R.attacked(R.read(pin),'d5','b'));
forbid(pin,'c4d5');

const mate = play(R.START,'f2f3','e7e5','g2g4','d8h4');
assert.ok(R.check(mate));
assert.deepEqual(R.legal(mate),[]);
const stalemate = R.read('k7/2Q5/2K5/8/8/8/8/8 b - -');
assert.ok(!R.check(stalemate));
assert.deepEqual(R.legal(stalemate),[]);
for (const [row,dead] of [['8',true],['2N5',true],['2b5',true],['2b1B3',true],
                            ['2bB4',false],['2N1N3',false],['2b1N3',false],['2P5',false]]) {
  assert.equal(R.draw(R.read('7k/8/8/8/'+row+'/8/8/K7 w - -')),dead,row);
}
console.log('OK · 5 thế perft · nhập thành, bắt qua đường, phong cấp, ghim, chiếu hết, hòa');
