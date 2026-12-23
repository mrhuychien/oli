// node _nguon/tools/test-garden-special.cjs
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const env = vm.createContext({HS:{locThem(){}}});
const page = vm.runInContext('window = globalThis',env);
function run(file) {
  const filename = path.resolve(__dirname,'../..',file);
  vm.runInContext(fs.readFileSync(filename,'utf8'),env,{filename});
}
const files = [];
let fail = true;
page.document = {
  createElement(name) { assert.equal(name,'script'); return {}; },
  head:{appendChild(tag) {
    assert.match(tag.src,/^\.\.\/(co-vua|lap-trinh|xuong)\/[a-z]+\.js$/);
    const schedule = tag.src.endsWith('rules.js') ? setImmediate : queueMicrotask;
    schedule(() => {
      if (fail) { fail = false; tag.onerror(); return; }
      files.push(tag.src);
      run('Ban-gop/'+tag.src.slice(3));
      tag.onload();
    });
  }}
};
for (const b of ['co-vua','lap-trinh','xuong']) run(`Ban-gop/${b}/book.js`);
run('_nguon/gop/vuon/special.js');
const {get} = page.OliSpecial;

function checkChess(id,cards) {
  const lessons = [page.OliBasics,page.OliTactics,page.OliMaster,page.OliElite,page.OliLegends,
    page.OliGrand,page.OliDefense,page.OliOpenings,page.OliCombinations,page.OliEndgames].flat();
  const lesson = lessons.find(l => l.id === id);
  assert.equal(lesson.tasks.length,cards.length);
  lesson.tasks.forEach((t,i) => {
    const {opts,vis} = cards[i];
    assert.match(vis,/viewBox="0 0 276 276"/);
    assert.match(vis,/viewBox="0 0 64 64"/);
    const pos = page.OliRules.read(t.fen === 'start' ? page.OliRules.START : t.fen);
    const key = `${id}-${i}`;
    const good = t.squares || t.accept || (t.lines || page.OliMates[key]).map(line => line[0]);
    const legal = page.OliRules.legal(pos);
    opts.forEach((opt,j) => {
      const promo = opt.split('phong ')[1];
      const move = opt.match(/[a-h][1-8]/g).join('') + (promo ? {hậu:'q',mã:'n',xe:'r',tượng:'b'}[promo] : '');
      if (!t.squares) assert(legal.includes(move),key+' '+move);
      assert.equal(good.includes(move),j===0,key+' '+move);
      if (j && t.defend) assert(page.OliCounters[key][move]);
      if (t.mate || key === 'chieu-het-1') {
        const next = page.OliRules.move(pos,move);
        const win = !page.OliRules.legal(next).length && page.OliRules.check(next) === !!t.mate;
        assert.equal(win,j===0,key+' '+move);
      }
    });
  });
}
function checkStudio(id,cards) {
  const lesson = page.OliStudio.lessons.get(id);
  assert.equal(cards.length,lesson.steps.length);
  lesson.steps.forEach(({type,items,count,answer,why},i) => {
    const {q,ex,vis,opts,words} = cards[i];
    assert.equal(ex,why);
    if (lesson.table) assert.match(vis,/<table/);
    if (type === 'order') assert.deepEqual(words,items);
    if (type === 'choice') assert.deepEqual(opts,items);
    if (type === 'number') assert.equal(parseInt(opts[0],10),answer);
    if (type === 'match') assert(q.includes(items.find(pair => pair[1] === opts[0])[0]));
    if (type === 'multi') opts.forEach((v,j) => {
      const pair = v.split(' • ');
      assert.equal(pair.length,count);
      assert.equal(pair.every(x => items.slice(0,count).includes(x)),j===0);
    });
  });
}
function checkCoding(id,cards,seed) {
  const lesson = page.OliCoding.lessons.find(l => l.id === id);
  const bot = page.CodeBot;
  const [m,a] = lesson.demo;
  const program = {m:bot.parse(m),a:bot.parse(a)};
  const map = lesson.maps[(seed >>> 0) % lesson.maps.length];
  const trial = bot.run(map,program);
  assert(!trial.error);
  // Đối chiếu vị trí □ trên màn hình với cây lệnh. Chạy cả phương án sai
  // để một đường đi thay thế hợp lệ cũng không bị chấm nhầm.
  const visual = cards[0].vis.split('Chạy · ')[1].match(/[↑↓→←□]/g);
  const blocks = bot.flatten([...program.m,...program.a]).filter(b => /[UDRL]/.test(b.op));
  assert.equal(visual.length,blocks.length,id);
  assert.equal(visual.filter(x => x === '□').length,1,id);
  const block = blocks[visual.indexOf('□')];
  const old = block.op;
  cards[0].opts.forEach((opt,j) => {
    block.op = {'↑':'U','↓':'D','→':'R','←':'L'}[opt[0]];
    if (!j) assert.equal(block.op,old,id);
    assert.equal(!!bot.run(map,program).error,j !== 0,id);
  });
  block.op = old;
  const moves = trial.frames.filter(f => /^[UDRL]$/.test(f.block?.op));
  assert.equal(parseInt(cards.at(-1).opts[0],10),moves.length);
  const checks = trial.frames.flatMap((f,i) => f.block?.n ? [i] : []);
  if (checks.length) {
    const card = cards.at(-2);
    const n = Number(card.q.match(/lần thứ (\d+)/)[1]);
    const next = trial.frames[checks[n-1]+1].block.op;
    assert.equal(card.opts[0][0],{R:'→',L:'←',U:'↑',D:'↓'}[next],id);
  }
  if (lesson.u === 1 || lesson.u === 6) {
    const [m,a] = lesson.start;
    const trial = bot.run(map,{m:bot.parse(m),a:bot.parse(a)});
    if (trial.error) {
      assert.equal(cards[1].opts[0].includes('nước'),trial.error.includes('nước'));
      assert.equal(cards[1].opts[0].includes('sao'),trial.error.includes('sao'));
    }
  }
}

async function main() {
  assert.equal(files.length,0);
  await assert.rejects(get('xuong','tdt-day-co',1),/Chưa tải/);
  assert.equal((await get('xuong','tdt-day-co',1)).length,3);
  const books = [page.OliChessBook,page.OliCodeBook,page.OliStudioBook];
  assert.deepEqual(books.map(b => b.b.length),[118,48,54]);
  const all = books.flatMap(book => book.b.map(([id]) => [book.k,id]));
  const total = {};
  await Promise.all(all.map(async ([key,id]) => {
    let first;
    for (const seed of [0,1,2,3,-1,0]) {
      const cards = await get(key,id,seed);
      if (!first) {
        first = cards;
        total[key] = (total[key] || 0) + cards.length;
      } else if (!seed) assert.deepEqual(cards,first);
      assert(cards.length >= 2,id);
      for (const card of cards) {
        const choices = card.opts || card.words;
        assert(choices.length >= 3,id);
        assert.equal(new Set(choices).size,choices.length,id);
        for (const text of [card.q,card.vis,card.ex,...choices]) {
          assert.equal(typeof text,'string',id);
          assert(text.trim(),id);
          assert.doesNotMatch(text,/undefined|NaN|<script|\bon\w+=/i,id);
        }
      }
      if (key === 'co-vua') checkChess(id,cards);
      if (key === 'xuong') checkStudio(id,cards);
      if (key === 'lap-trinh') checkCoding(id,cards,seed);
    }
  }));
  assert.equal(new Set(files).size,files.length);
  assert.equal(files.length,25);
  for (const key of [...books.map(b => b.k),'unknown']) assert.equal((await get(key,'unknown',0)).length,0);
  console.log('Đã kiểm tra',all.length,'bài, 5 hạt giống và lượt lặp lại.',total);
}
main().catch(err => {console.error(err); process.exitCode=1;});
