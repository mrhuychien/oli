// node _nguon/tools/test-garden-questions.cjs — chạy các bộ sinh thật, không cần trình duyệt hay mạng.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.resolve(__dirname, '../..', file), 'utf8');
const catalog = {};
vm.runInNewContext(read('Ban-gop/hs-data.js'), {window:catalog});
const books = catalog.HS_SACH;
const lessons = books.flatMap(book => book.b.map(([id]) => [book.k, id]));
const baseURI = 'https://oli.test/st/vuon.html';

function session(failOnce) {
  const files = [], frames = new Set();
  const document = {
    baseURI,
    createElement(type) {
      assert.equal(type, 'iframe');
      const child = vm.createContext({});
      const win = vm.runInContext('window = globalThis', child);
      win.document = {
        createElement(name) { assert.equal(name, 'script'); return {}; },
        head: { appendChild(tag) {
          const file = tag.src.slice(baseURI.lastIndexOf('/') + 1);
          assert.match(file, /^[a-z0-9-]+\.js$/);
          assert.equal(tag.src, new URL(file, baseURI).href);
          files.push(file);
          queueMicrotask(() => {
            if (file === failOnce) { failOnce = null; tag.onerror(); return; }
            vm.runInContext(read('Ban-gop/st/' + file), child, {filename:file});
            tag.onload();
          });
        }}
      };
      return {contentWindow:win, setAttribute(){}, remove(){ frames.delete(this); }};
    },
    body: { appendChild(frame) { assert(frame.hidden); frames.add(frame); } }
  };
  const parent = vm.createContext({document, URL, setTimeout, clearTimeout});
  const page = vm.runInContext('window = globalThis', parent);
  const random = page.Math.random;
  page.SOTAY = 'trang chính';
  page.BKTTS = {has:() => true};
  vm.runInContext(read('_nguon/gop/vuon/questions.js'), parent);
  function check() {
    assert.equal(frames.size, 1);
    assert.equal(page.Math.random, random);
    assert.equal(page.SOTAY, 'trang chính');
    assert.equal(page.MRGen, undefined);
    assert.equal(page.BKGen, undefined);
  }
  return {api:page.OliQuestions, files, check};
}

async function test() {
  assert.equal(books.length, 36);
  assert.equal(lessons.length, 1057);
  const {api, files, check} = session();
  await assert.rejects(api.get('../bad', 1, 0));
  await assert.rejects(api.get('__proto__', 1, 0));
  assert.deepEqual(files, []);
  assert.throws(() => api.sync(...lessons[0], 0));
  const seed = 0xf348afbc;
  const batch = await Promise.all(lessons.map(([key,id]) => api.get(key, id, seed)));
  check();
  const expected = new Set();
  for (const book of books) {
    const src = [...read('Ban-gop/' + book.u).matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
    src.slice(src.indexOf('tts.js') + 1, src.indexOf('sotay.js')).forEach(f => expected.add(f));
  }
  assert.deepEqual(files, [...expected]);
  await assert.rejects(api.get(lessons[0][0], -999, 0));
  const hands = api.sync('sotay-dd1', '1', 0);
  assert.equal(hands.find(c => c.q.includes('Chơi đất cát xong')).opts[0], 'Sai');
  assert.equal(hands.find(c => c.q.includes('Tay sạch giúp em')).opts[0], 'Đúng');
  let count = 0, orders = 0, readings = 0, trueFalse = 0, pictures = 0, min = Infinity;
  for (const [i, [key, id]] of lessons.entries()) {
    const cards = batch[i], name = key + '/' + id;
    assert(cards.length, name);
    min = Math.min(min, cards.length);
    assert.deepEqual(api.sync(key, String(id), seed | 0), cards, name);
    for (const card of cards) {
      count++;
      assert.doesNotMatch(JSON.stringify(card), /\b(?:undefined|NaN)\b/, name);
      assert.equal(typeof card.q, 'string');
      assert(card.q.trim() && card.tag !== 'Nghe', name);
      assert(['mc', 'order'].includes(card.type));
      const items = card.opts || card.words;
      assert(items.length > 1 && items.every(s => typeof s === 'string' && s.trim()), name);
      assert(new Set(items).size > 1, name);
      if (card.type === 'order') {
        assert(card.words && !card.opts, name);
        orders++;
      } else {
        assert(card.opts && !card.words, name);
        assert.equal(new Set(items).size, items.length, name);
        assert(!card.keep && !card.ans);
        if (card.tag === 'Đúng hay sai' && items[0] === 'Sai') trueFalse++;
      }
      if (card.tag === 'Đọc hiểu') {
        assert.match(card.q, /^«.+»\n.+/);
        readings++;
      }
      if (card.vis) {
        assert.doesNotMatch(card.vis, /<script|\son\w+=|(?:src|href)="https?:/i);
        pictures++;
      }
    }
  }
  assert(orders && trueFalse && pictures && readings);
  // Đổi hạt giống, nạp ngược thứ tự, sau đó ôn lại đúng câu cũ ở phiên mới.
  const fresh = session();
  const snapshots = batch.map(cards => JSON.stringify(cards));
  const reverse = [...lessons.keys()].reverse();
  for (const i of reverse) {
    const lesson = lessons[i];
    const changed = await fresh.api.get(...lesson, 0);
    assert(changed.length);
    assert.equal(JSON.stringify(changed), JSON.stringify(api.sync(...lesson, 0)));
    assert.equal(JSON.stringify(await fresh.api.get(...lesson, seed)), snapshots[i], lesson.join('/'));
  }
  fresh.check();
  assert.notEqual(JSON.stringify(api.sync(...lessons[0], 0)), snapshots[0]);
  // Không chia sẻ mảng đáp án giữa các lượt.
  batch[0][0].opts.reverse();
  assert.equal(JSON.stringify(await api.get(...lessons[0], seed)), snapshots[0]);
  assert.deepEqual(files, [...expected]);

  // Mất một tập lệnh: báo lỗi đúng lượt rồi khởi tạo lại cho lượt kế tiếp.
  const retry = session('d-toan1.js');
  const failed = retry.api.get(...lessons[0], seed);
  const recovered = retry.api.get(...lessons[0], seed);
  await assert.rejects(failed, /d-toan1/);
  assert.equal(JSON.stringify(await recovered), snapshots[0]);
  retry.check();
  console.log('Vườn ôn tập:', books.length, 'sổ,', lessons.length, 'bài,', count,
    'câu, ít nhất', min, 'câu/bài;', orders, 'câu xếp thứ tự,', readings, 'câu đọc hiểu,', pictures, 'hình.');
}

test().catch(error => { console.error(error); process.exitCode = 1; });
