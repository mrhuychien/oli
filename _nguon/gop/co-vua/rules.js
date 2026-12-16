// Bàn cờ dùng tọa độ a1–h8. Quân trắng viết hoa, nước đi dùng UCI (ví dụ e7e8n).
(function (root) {
  'use strict';
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const files = 'abcdefgh';
  const square = (x,y) => x >= 0 && x < 8 && y >= 1 && y <= 8 ? files[x] + y : null;
  const other = c => c === 'w' ? 'b' : 'w';
  const color = p => p === p.toUpperCase() ? 'w' : 'b';
  const piece = (p,c) => c === 'w' ? p.toUpperCase() : p;

  function read(fen = START) {
    const fields = fen.trim().split(/\s+/);
    const [placement,turn,castle,ep,half='0',full='1'] = fields;
    const rows = placement.split('/');
    if (![4,6].includes(fields.length) || rows.length !== 8 || !/^[wb]$/.test(turn) ||
        !/^(?:-|[KQkq]+)$/.test(castle) || !/^(?:-|[a-h][36])$/.test(ep) ||
        !/^\d+$/.test(half) || !/^[1-9]\d*$/.test(full)) throw Error('FEN không hợp lệ: ' + fen);
    const board = {};
    rows.forEach((row,i) => {
      let x = 0;
      for (const p of row) {
        if (/[1-8]/.test(p)) x += Number(p);
        else if (/[kqrbnp]/i.test(p)) board[square(x++,8-i)] = p;
        else throw Error('Quân không hợp lệ: ' + p);
      }
      if (x !== 8) throw Error('Hàng không đủ 8 ô: ' + row);
    });
    return {board,turn,castle,ep,halfmove:+half,fullmove:+full};
  }

  function fen({board,turn,castle,ep,halfmove,fullmove}) {
    const rows = [];
    for (let y=8; y>0; --y) {
      let row = '';
      for (const f of files) row += board[f+y] || '.';
      rows.push(row.replace(/\.+/g,s=>String(s.length)));
    }
    return [rows.join('/'),turn,castle,ep,halfmove,fullmove].join(' ');
  }

  // Tính sẵn các đường ngang, dọc, chéo và nước nhảy để không thể đi vòng mép bàn.
  const dirs = [[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]];
  const jumps = [[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]];
  const rays = {}, steps = {n:{},k:{},w:{},b:{}};
  for (let x=0; x<8; ++x) for (let y=1; y<=8; ++y) {
    const s = square(x,y);
    rays[s] = dirs.map(([dx,dy]) => {
      const path = [];
      for (let d=1; square(x+d*dx,y+d*dy); ++d) path.push(square(x+d*dx,y+d*dy));
      return path;
    });
    const step = list => list.map(([dx,dy]) => square(x+dx,y+dy)).filter(Boolean);
    steps.n[s] = step(jumps);
    steps.k[s] = step(dirs);
    steps.w[s] = step([[-1,1],[1,1]]);
    steps.b[s] = step([[-1,-1],[1,-1]]);
  }

  // Quân bị ghim vẫn khống chế ô. Không gọi legal() để xét vùng cấm của vua.
  function attacked({board:b}, s, by) {
    const n = piece('n',by), p = piece('p',by), k = piece('k',by);
    for (const a of steps.n[s]) if (b[a] === n) return true;
    for (const a of steps[other(by)][s]) if (b[a] === p) return true;
    for (const a of steps.k[s]) if (b[a] === k) return true;
    const q = piece('q',by), r = piece('r',by), bishop = piece('b',by);
    for (let i=0; i<8; ++i) {
      for (const a of rays[s][i]) {
        const m = b[a];
        if (!m) continue;
        if (m === q || m === (i<4 ? r : bishop)) return true;
        break;
      }
    }
    return false;
  }
  function king(board,c) {
    const k = piece('k',c);
    for (const s in board) if (board[s] === k) return s;
  }
  function check(pos,c=pos.turn) {
    const s = king(pos.board,c);
    return !!s && attacked(pos,s,other(c));
  }

  const rights = {a1:'Q',h1:'K',a8:'q',h8:'k'};
  const castles = {e1g1:'h1f1',e1c1:'a1d1',e8g8:'h8f8',e8c8:'a8d8'};

  // Hàm này chỉ nhận nước đã kiểm tra bằng legal(). Vị trí đầu vào luôn được giữ nguyên.
  function move(pos,uci) {
    const {turn,ep,halfmove,fullmove} = pos;
    const board = {...pos.board}, from = uci.slice(0,2), to = uci.slice(2,4);
    const unit = board[from], kind = unit.toLowerCase(), capture = !!board[to];
    let castle = pos.castle;
    if (kind === 'k') {
      castle = castle.replace(turn === 'w' ? /[KQ]/g : /[kq]/g,'');
      const rook = castles[uci];
      if (rook) {
        board[rook.slice(2)] = board[rook.slice(0,2)];
        delete board[rook.slice(0,2)];
      }
    }
    for (const s of [from,to]) if (rights[s]) castle = castle.replace(rights[s],'');
    if (kind === 'p' && to === ep && from[0] !== to[0]) delete board[to[0]+from[1]];
    delete board[from];
    board[to] = uci[4] ? piece(uci[4],turn) : unit;
    const double = kind === 'p' && Math.abs(to[1]-from[1]) === 2;
    return {board,turn:other(turn),castle:castle || '-',
      ep:double ? from[0]+(turn==='w' ? '3':'6') : '-',
      halfmove:kind==='p' || capture ? 0 : halfmove+1,
      fullmove:fullmove+(turn==='b' ? 1:0)};
  }

  function legal(pos) {
    const {board:b,turn,ep,castle} = pos;
    const enemy = other(turn), ours = king(b,turn), theirs = piece('k',enemy);
    const list = [], trial = {board:{...b}}, tmp = trial.board;
    // Chỉ thử trên một bản sao. Phong cấp không đổi việc ô vua nhà có bị chiếu hay không.
    function add(from,to,promote=false,passant=null) {
      if (b[to] && (color(b[to]) === turn || b[to] === theirs)) return;
      tmp[from] = undefined;
      tmp[to] = b[from];
      if (passant) tmp[passant] = undefined;
      if (!ours || !attacked(trial,from===ours ? to:ours,enemy)) {
        if (promote) for (const suffix of 'qrbn') list.push(from+to+suffix);
        else list.push(from+to);
      }
      tmp[from] = b[from];
      tmp[to] = b[to];
      if (passant) tmp[passant] = b[passant];
    }
    for (const from in b) {
      const unit = b[from];
      if (color(unit) !== turn) continue;
      const kind = unit.toLowerCase();
      if (kind === 'p') {
        const y = +from[1], dy = turn==='w' ? 1 : -1;
        const to = from[0]+(y+dy), promote = y+dy===1 || y+dy===8;
        if (y === 1 || y === 8) continue;
        if (!b[to]) {
          add(from,to,promote);
          const two = from[0]+(y+2*dy);
          if (y === (turn==='w' ? 2:7) && !b[two]) add(from,two);
        }
        for (const dest of steps[turn][from]) {
          const victim = dest[0]+from[1];
          if (b[dest]) add(from,dest,promote);
          else if (dest===ep && y===(turn==='w' ? 5:4) && b[victim]===piece('p',enemy))
            add(from,dest,false,victim);
        }
      } else if (kind==='k' || kind==='n') {
        for (const to of steps[kind][from]) add(from,to);
      } else {
        for (let i = kind==='b' ? 4:0; i < (kind==='r' ? 4:8); ++i) {
          for (const to of rays[from][i]) {
            add(from,to);
            if (b[to]) break;
          }
        }
      }
    }

    const rank = turn==='w' ? '1':'8';
    if (castle!=='-' && ours==='e'+rank && !attacked(pos,ours,enemy)) {
      for (const [side,corner,via,to] of [['k','h','f','g'],['q','a','d','c']]) {
        if (!castle.includes(piece(side,turn)) || b[corner+rank]!==piece('r',turn)) continue;
        if (b[via+rank] || b[to+rank] || (side==='q' && b['b'+rank])) continue;
        if (!attacked(pos,via+rank,enemy) && !attacked(pos,to+rank,enemy))
          list.push(ours+to+rank);
      }
    }
    return list;
  }

  // Chỉ xét thiếu quân chiếu hết. Hết nước, lặp vị trí và số nước đi xét riêng.
  function draw({board}) {
    let knights = 0, bishops = 0;
    for (const s in board) {
      const kind = board[s].toLowerCase();
      if (kind==='k') continue;
      if (kind==='n') ++knights;
      else if (kind==='b') bishops |= 1 << ((files.indexOf(s[0]) + Number(s[1])) % 2);
      else return false;
    }
    return knights===0 ? bishops!==3 : knights===1 && bishops===0;
  }

  const api = {START,read,legal,move,check,fen,draw,attacked};
  root.OliRules = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
