// node _nguon/tools/test-garden-legacy.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./fixture-oli.cjs');
const { env } = load('index.html');
const catalog = {};
const file = path.resolve(__dirname, '../gop/vuon/legacy.js');
vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: catalog }, { filename: file });

const seen = new Set();
const questions = new Set();
const books = catalog.OliLegacy;
const curriculum = ['lop-3', 'lop-4', 'lop-5'].flatMap(n => env.DAO[n].so
  .filter(s => s.u.startsWith('app/')).map(s => n + '/' + s.u));
let lessons = 0;
for (const book of books) {
  assert.match(book.k, /^gd-[a-z]+[345]$/);
  assert(!seen.has(book.k), book.k);
  seen.add(book.k);
  assert(book.t.endsWith('lớp ' + book.n.slice(-1)), book.t);
  assert.match(book.m, /^#[a-f0-9]{6}$/i);
  assert(book.lessons.length >= 3, book.k);
  const ids = new Set(), titles = new Set();
  for (const { id, title, cards } of book.lessons) {
    assert(typeof id === 'string' && id && !ids.has(id), book.k + '/' + id);
    ids.add(id);
    assert(title.trim() && !titles.has(title), title);
    titles.add(title);
    lessons++;
    assert(cards.length >= 3, title);
    for (const { q, opts, ex } of cards) {
      assert(q.trim() && !questions.has(q), q);
      questions.add(q);
      assert.equal(opts.length, 3, q);
      assert.equal(new Set(opts.map(o => o.trim().toLowerCase())).size, 3, q);
      assert(opts.every(o => o.trim().length > 0), q);
      assert(ex.trim().length >= 20 && !opts.includes(ex), q);
    }
  }
}
// Bao gồm cả phần #lop3 hoặc #lop4 của sổ Tin học dùng chung.
assert.deepEqual(Array.from(books, b => b.n + '/' + b.u).sort(), curriculum.sort());
console.log('Vườn trí nhớ · app/ · ' + books.length + ' sổ, ' + lessons + ' bài, ' + questions.size + ' câu.');
