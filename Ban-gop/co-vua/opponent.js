// Bạn tập cờ trên máy. Ba mức dùng chung luật và không sửa bàn của người chơi.
(function (root) {
  'use strict';
  const value = {p:100, n:315, b:330, r:500, q:900, k:0};
  const mate = 100000;
  const center = s => 7 - Math.abs(s.charCodeAt(0)-100.5) - Math.abs(s[1]-4.5);

  // Tốt tiến, quân nhẹ ra khỏi hàng nhà, vua ẩn sau tốt rồi ra giữa khi tàn cuộc.
  function evaluate(pos) {
    const b = pos.board;
    let white = 0, force = 0, wk, bk;
    for (const s in b) {
      const piece = b[s], kind = piece.toLowerCase(), side = piece===kind ? -1 : 1;
      const rank = side>0 ? +s[1] : 9-s[1];
      if (kind==='k') {
        if (side>0) wk = s;
        else bk = s;
        continue;
      }
      const middle = center(s);
      let bonus = 0;
      if (kind==='p') {
        bonus = [0,0,0,3,8,14,32,85][rank] + 2*middle;
        if ('de'.includes(s[0]) && rank>=4) bonus += 18;
      } else {
        force += value[kind];
        if (kind==='n') bonus = 7*middle - (rank===1 ? 15 : 0);
        if (kind==='b') bonus = 4*middle - (rank===1 ? 12 : 0);
        if (kind==='r') bonus = rank===7 ? 18 : middle;
        if (kind==='q') bonus = middle;
      }
      white += side*(value[kind]+bonus);
    }
    if (force>1600) {
      const shelter = (s,home) => s[1]===home && 'bgc'.includes(s[0]) ? 41 : -6*center(s);
      white += shelter(wk,'1') - shelter(bk,'8');
    } else {
      white += 8*(center(wk)-center(bk));
      if (Math.abs(white)>300) {
        const distance = Math.max(Math.abs(wk.charCodeAt(0)-bk.charCodeAt(0)),Math.abs(wk[1]-bk[1]));
        white += Math.sign(white)*(6*(7-distance)-7*center(white>0 ? bk : wk));
      }
    }
    return pos.turn==='w' ? white : -white;
  }

  // Xét phong cấp và bắt quân trước để sớm bỏ qua các nhánh kém hơn.
  function priority(pos,m) {
    const target = m.slice(2,4), attacker = pos.board[m.slice(0,2)].toLowerCase();
    const victim = pos.board[target]?.toLowerCase() || (target===pos.ep && attacker==='p' ? 'p' : null);
    return (victim ? 10*value[victim]-value[attacker] : 0) + (m[4] ? value[m[4]] : 0);
  }

  root.OliOpponent = function (pos,level=1) {
    const R = root.OliRules;
    const now = () => root.performance?.now() ?? Date.now();
    const deadline = now() + (level===3 ? 165 : 80);
    const legal = R.legal(pos);
    if (!legal.length || R.draw(pos)) return null;
    if (legal.length===1) return legal[0];
    // Mức đầu thỉnh thoảng đi tự do để bé có cơ hội nhận ra sai sót.
    if (level===1 && Math.random()<0.38) return legal[Math.floor(Math.random()*legal.length)];

    const candidates = [];
    for (const m of legal) {
      const next = R.move(pos,m), replies = R.legal(next);
      if (!replies.length && R.check(next)) return m;
      const draw = !replies.length || R.draw(next);
      const noise = Math.floor(Math.random()*(level===1 ? 140 : level===2 ? 32 : 8));
      let score = draw ? 0 : -evaluate(next)+noise;
      if (!draw && level>1) {
        // Nhìn xem đối phương có thể bắt quân nào mà không bị bắt lại.
        let risk = 0;
        for (const reply of replies) {
          const after = R.move(next,reply);
          if (R.check(after) && !R.legal(after).length) { risk=mate; break; }
          if (!priority(next,reply)) continue;
          const to = reply.slice(2,4), from = reply.slice(0,2);
          const loss = value[next.board[to]?.toLowerCase()] || (to===next.ep ? value.p : 0);
          const defended = R.attacked(after,to,pos.turn);
          const cost = value[next.board[from].toLowerCase()];
          risk = Math.max(risk,loss-(defended ? cost : 0)+(reply[4] ? value[reply[4]]-value.p : 0));
        }
        score -= risk;
      }
      candidates.push({m,next,replies,score,noise});
      if (now()>=deadline) break;
    }
    candidates.sort((a,b)=>b.score-a.score);
    let best = candidates[0].m;
    if (level!==3) return best;

    // Mức ba dùng negamax và cắt tỉa alpha-beta. Nếu hết giờ, giữ lần tìm đã hoàn tất.
    const timeout = {};
    function search(p,moves,depth,ply,alpha,beta) {
      if (now()>=deadline) throw timeout;
      if (!moves.length) return R.check(p) ? 10*ply-mate : 0;
      if (R.draw(p)) return 0;
      let options = moves.map(m=>[m,priority(p,m)]);
      if (depth<=0) {
        // Theo tiếp tối đa hai lượt đổi quân để không đánh giá nhầm một quân được bảo vệ.
        if (depth===-2) return evaluate(p);
        if (!R.check(p)) {
          alpha = Math.max(alpha,evaluate(p));
          if (alpha>=beta) return alpha;
          options = options.filter(([,n])=>n>0);
        }
      }
      options.sort((a,b)=>b[1]-a[1]);
      for (const [m] of options) {
        const q = R.move(p,m);
        const score = -search(q,R.legal(q),depth-1,ply+1,-beta,-alpha);
        alpha = Math.max(alpha,score);
        if (alpha>=beta) break;
      }
      return alpha;
    }
    try {
      for (let depth=2; depth<=5; depth++) {
        let high = -Infinity, winner;
        for (const c of candidates) {
          const result = c.noise-search(c.next,c.replies,depth-1,1,-Infinity,c.noise-high);
          if (result>high) { high=result; winner=c; }
        }
        best = winner.m;
        if (high>mate/2) break;
        candidates.splice(candidates.indexOf(winner),1);
        candidates.unshift(winner);
      }
    } catch (error) {
      if (error!==timeout) throw error;
    }
    return best;
  };
})(globalThis);
