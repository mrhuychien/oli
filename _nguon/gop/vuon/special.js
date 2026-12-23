// Chỉ đọc dữ liệu và bộ luật, không khởi động màn học hay ghi điểm môn.
(() => {
  'use strict';
  const scripts = new Map();
  function load(path) {
    if (!scripts.has(path)) {
      const promise = new Promise((resolve,reject) => {
        const tag = document.createElement('script');
        tag.src = `../${path}.js`;
        tag.onload = resolve;
        tag.onerror = () => reject(new Error('Chưa tải được dữ liệu ôn tập.'));
        document.head.appendChild(tag);
      });
      scripts.set(path,promise.catch(err => {
        scripts.delete(path);
        throw err;
      }));
    }
    return scripts.get(path);
  }
  const esc = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const pick = (arr,seed) => arr[seed % arr.length];
  function rotate(arr,seed) {
    const i = seed % arr.length;
    return arr.slice(i).concat(arr.slice(0,i));
  }
  function numbers(answer,unit,seed) {
    const gap = answer >= 1000 ? 100 : 1;
    const diff = rotate([1,-1,2,-2],seed).map(x => answer + gap*x).filter(x => x >= 0);
    return [answer,...diff.slice(0,2)].map(v => `${v} ${unit}`.trim());
  }

  // Xưởng thực hành. Chỉ nạp tập chứa bài sau khi bộ đăng ký đã sẵn sàng.
  const groups = ['tdt','tdm','kns','tien','tin','khoa','noi','phon','duan'];
  function story(lesson) {
    const table = lesson.table?.map((row,i) => {
      const cell = i ? 'td' : 'th';
      return '<tr>' + row.map(v =>
        `<${cell} style="border:1px solid #afcfc9;padding:4px 6px">${esc(v)}</${cell}>`
      ).join('') + '</tr>';
    }).join('');
    return `<div style="line-height:1.45;text-align:left;font-size:1rem;font-weight:500;overflow-wrap:anywhere">${esc(lesson.story)}` +
      (table ? `<table style="width:100%;border-collapse:collapse;margin-top:8px;font-size:.94rem">${table}</table>` : '') + '</div>';
  }
  async function studio(id,seed) {
    const group = id.split('-')[0];
    if (!groups.includes(group)) return [];
    if (!window.OliStudioBook) await load('xuong/book');
    await load('xuong/model');
    await load('xuong/'+group);
    const lesson = window.OliStudio.lessons.get(id);
    if (!lesson) return [];
    const vis = story(lesson);
    return lesson.steps.map(({type,q,items,why:ex,answer,unit,count},i) => {
      const card = {q,ex,vis};
      if (lesson.audio) card.en = lesson.audio.join('. ');
      if (type === 'number') card.opts = numbers(answer,unit,seed+i);
      if (type === 'choice') card.opts = [...items];
      if (type === 'order') {
        card.words = [...items];
        card.sep = group === 'phon' && items[0].length < 3 ? '' : ' → ';
        card.end = '';
      }
      if (type === 'match') {
        const [[left,right], ...rest] = rotate(items,seed+i);
        card.q = `${q} Với thẻ “${left}”, em chọn thẻ nào?`;
        card.opts = [right, ...rest.map(pair => pair[1])];
      }
      if (type === 'multi') {
        // Mỗi nhóm sai thay một thẻ đúng bằng một thẻ ngoài đáp án.
        const correct = items.slice(0,count);
        const wrong = rotate(items.slice(count),seed+i);
        const options = [correct, ...correct.map((_,j) =>
          correct.map((v,k) => j === k ? pick(wrong,j) : v))];
        card.opts = options.map((group,j) => rotate(group,seed+j).join(' • '));
        card.q = `${q} Chọn một cặp.`;
      }
      return card;
    });
  }

  // Bàn cờ nhìn từ phía Trắng, dùng lại hình quân của môn Cờ vua.
  const files = 'abcdefgh';
  const piece = {k:'Vua',q:'Hậu',b:'Tượng',n:'Mã',r:'Xe',p:'Tốt'};
  function board(pos,marked) {
    let body = '';
    const names = [];
    for (let i=0; i<8; i++) {
      body += `<text x="9" y="${32*i+21}">${8-i}</text><text x="${32*i+34}" y="273">${files[i]}</text>`;
      for (let j=0; j<8; j++) {
        const sq = files[j] + (8-i), p = pos.board[sq];
        const x = 32*j+18, y = 32*i;
        body += `<rect x="${x}" y="${y}" width="32" height="32" fill="${(i+j)%2 ? '#79b1a0' : '#f8efd6'}"/>`;
        if (p) {
          names.push(`${piece[p.toLowerCase()]} ${p === p.toUpperCase() ? 'trắng' : 'đen'} ${sq}`);
          body += window.OliPiece(p).replace('<svg ',`<svg x="${x}" y="${y}" width="32" height="32" `);
        }
        if (sq === marked) {
          body += `<rect x="${x+2}" y="${y+2}" width="28" height="28" rx="4" fill="none" stroke="#b53916" stroke-width="3"/>`;
          names.push(`Ô khoanh ở cột thứ ${j+1} từ trái, hàng thứ ${8-i} từ dưới`);
        }
      }
    }
    return `<svg role="img" aria-label="${esc(names.join(', '))}" viewBox="0 0 276 276" style="display:block;width:100%;max-width:300px;margin:auto" fill="#254a55" text-anchor="middle" font-size="14" font-weight="bold">${body}</svg>`;
  }
  function describe(move,pos) {
    const from = move.slice(0,2);
    const promo = move[4] ? `, phong ${piece[move[4]].toLowerCase()}` : '';
    return `${piece[pos.board[from].toLowerCase()]} ${from} → ${move.slice(2,4)}${promo}`;
  }
  const goals = {
    'quan-xe-0':'Xe d4 tiến ba ô về phía hàng 8. Xe dừng ở đâu?',
    'quan-tuong-0':'Tượng c1 đi chéo bốn ô về phía cột h. Tượng tới ô nào?',
    'quan-hau-0':'Hậu d4 đi chéo ba ô về phía góc h8. Hậu tới ô nào?',
    'quan-ma-0':'Mã b1 nhảy qua hàng tốt để đến cột c. Mã tới ô nào?',
    'quan-vua-0':'Vua e1 bước chéo một ô về phía cột h và hàng 8. Vua tới ô nào?',
    'chieu-het-1':'Nước nào làm Đen hết nước đi nhưng vua đen không bị chiếu?'
  };
  function chessCard(l,t,i,seed) {
    const R = window.OliRules;
    const key = `${l.id}-${i}`, pos = R.read(t.fen === 'start' ? R.START : t.fen);
    if (t.squares) {
      const target = pick(t.squares,seed);
      const mark = l.id === 'ban-co';
      const others = mark ? [target[0]+(9-Number(target[1])),files[7-files.indexOf(target[0])]+target[1]]
        : rotate(['d1','e1','d8','e8','c1','g8','b8','f1'].filter(s => !t.squares.includes(s)),seed);
      return {q:mark ? 'Ô có viền đỏ tên là gì?' : t.prompt,
        opts:[target,...others.slice(0,2)],ex:t.why,vis:board(pos,mark && target)};
    }
    // Không dùng nước đầu của bất kỳ biến đúng nào làm phương án sai.
    const lines = t.lines || window.OliMates[key] || t.accept.map(m => [m]);
    const first = new Set(lines.map(line => line[0]));
    const line = pick(lines,seed), correct = line[0];
    const candidates = R.legal(pos).filter(m => !first.has(m));
    const same = m => m.slice(0,2) === correct.slice(0,2);
    const wrong = [...rotate(candidates.filter(same),seed), ...rotate(candidates.filter(m => !same(m)),seed)];
    const side = pos.turn === 'w' ? 'Trắng' : 'Đen';
    const goal = goals[key] || t.prompt;
    const q = `Lượt ${side}. ${goal}` + (line.length > 1 ? ' Chọn nước đầu theo cách giải trong bài.' : '');
    let ex = t.why;
    if (line.length > 1) {
      let current = pos;
      const sample = line.map(m => {
        const name = describe(m,current);
        current = R.move(current,m);
        return name;
      });
      ex = `${sample.join(' · ')}. ${ex}`;
    }
    return {q,opts:[correct,...wrong.slice(0,2)].map(m => describe(m,pos)),ex,vis:board(pos)};
  }
  async function chess(id,seed) {
    // legends.js và grand.js dựng thế cờ bằng bộ luật ngay khi nạp.
    await load('co-vua/rules');
    await Promise.all(['pieces','basics','tactics','master','elite','legends','grand','defense','openings','combinations','endgames','answers']
      .map(name => load('co-vua/'+name)));
    const lesson = [window.OliBasics,window.OliTactics,window.OliMaster,window.OliElite,window.OliLegends,
      window.OliGrand,window.OliDefense,window.OliOpenings,window.OliCombinations,window.OliEndgames].flat().find(l => l.id === id);
    return lesson ? lesson.tasks.map((t,i) => chessCard(lesson,t,i,seed+i)) : [];
  }

  // Mỗi câu đọc vết chạy thật của chương trình trên một bản đồ của bài.
  const arrows = {U:'↑',D:'↓',L:'←',R:'→'};
  function instructions(blocks,blank) {
    return blocks.map(b => {
      if (b === blank) return '□';
      if (arrows[b.op]) return arrows[b.op];
      if (b.op === 'A') return 'Gọi A';
      if (b.op === '+' || b.op === '-') return b.op+'1';
      const body = instructions(b.y,blank);
      if (b.n) return `Nếu đi ${arrows[b.op[1]]} được thì [${body}] nếu không [${instructions(b.n,blank)}]`;
      return (b.op === 'T' ? 'Lặp đến cờ' : `Lặp ${b.op} lần`) + ` [${body}]`;
    }).join('  ');
  }
  function island(map,program,blank) {
    const marks = {S:'M',F:'⚑','*':'★','#':'','.' :''};
    const cells = [...map].map((v,i) => {
      const fill = v === '#' ? '#a4d9f4' : v === 'S' ? '#b9efd0' : '#fffbec';
      const ink = v === '*' ? '#9a5900' : v === 'F' ? '#be2a37' : '#184351';
      return `<g transform="translate(${(i%6)*28} ${Math.floor(i/6)*28})"><rect x=".5" y=".5" width="27" height="27" rx="4" fill="${fill}"/><text x="14" y="21" fill="${ink}">${esc(marks[v] ?? v)}</text></g>`;
    }).join('');
    const rows = map.match(/.{6}/g).map(row => [...row].map(v =>
      ({S:'Mầm',F:'cờ','*':'sao','#':'nước','.':'đất'})[v] || 'cổng '+v).join(', '));
    const gates = /\d/.test(map) ? ' Bộ đếm bắt đầu từ 0. Cổng số chỉ mở khi số đếm bằng số trên cổng.' : '';
    const call = program.a.length ? `<div>Hàm A · ${esc(instructions(program.a,blank))}</div>` : '';
    return `<svg role="img" aria-label="${esc(rows.join('. Hàng kế tiếp, '))}" viewBox="0 0 168 168" style="display:block;width:100%;max-width:195px;margin:auto" text-anchor="middle" font-size="19" font-weight="bold">${cells}</svg>` +
      `<div style="font-size:.91rem;font-weight:500">M là Mầm, ⚑ là đích, ★ là sao. Ô xanh dương là nước.${gates}</div>` +
      `<div style="font-size:1.08rem;line-height:1.55;font-weight:700">Chạy · ${esc(instructions(program.m,blank))}${call}</div>`;
  }
  const parse = ([m,a]) => ({m:window.CodeBot.parse(m),a:window.CodeBot.parse(a)});
  const trail = steps => steps.map(frame => arrows[frame.block.op]).join(' ');
  // Chỉ ẩn một khối đã chạy. Thử cả bốn hướng và giữ các phương án thực sự sai.
  function missing(map,program,steps,seed) {
    const bot = window.CodeBot;
    for (const {block} of rotate(steps,seed)) {
      const good = block.op;
      const wrong = Object.keys(arrows).filter(op => {
        block.op = op;
        return !!bot.run(map,program).error;
      });
      block.op = good;
      if (wrong.length >= 2) {
        const opts = [good,...rotate(wrong,seed).slice(0,2)].map(op => `${arrows[op]} Đi ${bot.names[op]}`);
        return {vis:island(map,program,block),q:'Điền hướng nào vào □ để Mầm nhặt đủ sao và dừng ở cờ?',
          opts,ex:`Điền ${arrows[good]} rồi chạy từ đầu. Đường đi của Mầm là ${trail(steps)}.`};
      }
    }
  }
  function debug(l,seed) {
    const bot = window.CodeBot;
    const program = parse(l.start);
    const tests = l.maps.map(map => ({map,...bot.run(map,program)})).filter(t => t.error);
    const {map,frames,error} = pick(tests,seed);
    const moves = frames.filter(f => arrows[f.block?.op]);
    const done = moves.at(-1).pos === map.indexOf('F') && moves.at(-1).message !== error;
    const q = 'Chạy chương trình này trên đảo trong hình. Điều gì xảy ra?';
    const blocked = 'Mầm thử bước xuống nước.';
    const missed = 'Mầm dừng ở cờ nhưng còn sao chưa nhặt.';
    const opts = [done ? missed : blocked, done ? blocked : missed, 'Mầm dừng ở cờ và nhặt đủ sao.'];
    const path = done ? trail(moves) : trail(moves.slice(0,-1));
    const ex = `${path ? `Mầm đi ${path}. ` : ''}${error} ${l.why}`;
    return {q,opts,ex,vis:island(map,program)};
  }
  async function coding(id,seed) {
    await Promise.all([load('lap-trinh/engine'),load('lap-trinh/missions')]);
    const l = window.OliCoding.lessons.find(l => l.id === id);
    if (!l) return [];
    const map = pick(l.maps,seed), program = parse(l.demo);
    const {frames,error} = window.CodeBot.run(map,program);
    if (error) throw new Error(error);
    const vis = island(map,program);
    const moves = frames.filter(f => arrows[f.block?.op]);
    const path = `Đường đi của Mầm là ${trail(moves)}.`;
    const count = op => frames.filter(f => f.block?.op === op).length;
    const cards = [missing(map,program,moves,seed)];
    const ask = (q,n,unit,ex) => cards.push({q,opts:numbers(n,unit,seed),ex,vis});
    if (l.u === 1 || l.u === 6) cards.push(debug(l,seed));
    if (count('T')) {
      const n = count('T') - 1;
      ask('Mầm chạy nhóm lệnh trong khối Lặp đến cờ mấy lượt?',n,'lượt',
        `${path} Sau ${n} lượt, Mầm kiểm tra thấy mình ở cờ nên dừng trước khi chạy thêm.`);
    }
    if (count('+')) {
      const changes = frames.filter(f => ['+','-'].includes(f.block?.op)).map(f => f.value);
      ask('Khi chương trình kết thúc, bộ đếm hiện số nào?',frames.at(-1).value,'',
        `Chỉ +1 và -1 làm thay đổi bộ đếm. Theo từng lần đổi, ta có 0 → ${changes.join(' → ')}.`);
    }
    if (count('A')) {
      const n = count('A');
      ask('Trong cả lần chạy, Mầm gọi hàm A mấy lần?',n,'lần',
        `Mỗi lần gặp Gọi A, Mầm chạy nhóm lệnh trong hàm một lần. Có ${n} lượt gọi. ${path}`);
    }
    const checks = frames.flatMap((frame,i) => frame.block?.n ? [i] : []);
    if (checks.length) {
      const j = Math.floor(seed/l.maps.length) % checks.length;
      const index = checks[j], check = frames[index];
      const next = frames[index+1].block.op;
      const branches = [check.block.y[0].op,check.block.n[0].op];
      const directions = [next, ...new Set([...branches,...Object.keys(arrows)].filter(op => op !== next))];
      const opts = directions.slice(0,3).map(op => `${arrows[op]} Đi ${window.CodeBot.names[op]}`);
      cards.push({q:`Khi gặp khối Nếu lần thứ ${j+1}, Mầm sẽ đi hướng nào ngay sau khi kiểm tra?`,
        opts,vis,ex:`${check.message} Bước tiếp theo là ${arrows[next]}. ${path}`});
    } else if (moves.some((f,i) => f.got.length > (moves[i-1]?.got.length || 0))) {
      const stars = moves.flatMap((f,i) => f.got.length > (moves[i-1]?.got.length || 0) ? [i+1] : []);
      const j = seed % stars.length;
      ask(`Chỉ đếm bước di chuyển. Mầm nhặt ngôi sao thứ ${j+1} ở bước thứ mấy?`,stars[j],'',
        `Đếm từ lúc rời ô M đến ngôi sao này, Mầm đi ${trail(moves.slice(0,stars[j]))}.`);
    }
    ask('Từ lúc xuất phát đến khi dừng, Mầm di chuyển tất cả bao nhiêu bước?',moves.length,'bước',
      `${path} Mỗi mũi tên đã chạy tính một bước.`);
    return cards.filter(Boolean);
  }

  window.OliSpecial = {
    async get(key,lessonId,seed) {
      const id = String(lessonId), n = seed >>> 0;
      if (key === 'co-vua') return chess(id,n);
      if (key === 'lap-trinh') return coding(id,n);
      if (key === 'xuong') return studio(id,n);
      return [];
    }
  };
})();
