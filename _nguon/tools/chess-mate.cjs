// Phân tích trước khi phát hành để máy của bé không phải duyệt cây nước đi.
// Giữ mọi đáp án đúng của học sinh và một cách phòng thủ kéo dài mỗi biến.
const R = require('../gop/co-vua/rules.js');

function solve(pos, depth, checksOnly=false) {
  const memo = new Map();
  function winning(p, left, all) {
    const key = left+'|'+R.fen(p).split(' ').slice(0,4).join(' ');
    if (!all && memo.has(key)) return memo.get(key);
    const solutions = [];
    for (const m of R.legal(p)) {
      const next = R.move(p,m);
      const check = R.check(next);
      if ((checksOnly || left === 1) && !check) continue;
      const replies = R.legal(next);
      if (!replies.length) {
        if (!check) continue;
        solutions.push([m]);
      } else {
        if (left === 1 || R.draw(next)) continue;
        let best = null;
        // Từng cách đỡ của đối thủ đều phải dẫn tới chiếu hết trong hạn.
        for (const reply of replies) {
          const again = R.move(next,reply);
          let canWin = false;
          for (let d=1; d<left; ++d) {
            if (!winning(again,d,false)) continue;
            canWin = true;
            if (!best || d > best.d) best = {d,reply,again};
            break;
          }
          if (!canWin) {best=null;break}
        }
        if (!best) continue;
        if (all) {
          const tail = winning(best.again,best.d,true);
          for (const line of tail) solutions.push([m,best.reply,...line]);
        }
      }
      if (!all) {memo.set(key,true);return true}
    }
    if (all) return solutions;
    memo.set(key,false);
    return false;
  }
  for (let d=1;d<depth;++d) if (winning(pos,d,false)) throw Error('Thế cờ có lời giải ngắn hơn, chỉ cần '+d+' nước');
  const lines = winning(pos,depth,true);
  if (!lines.length) throw Error('Chưa có lời giải chiếu hết trong '+depth+' nước');
  return lines;
}
module.exports = solve;
