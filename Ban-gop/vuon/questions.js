/* Dùng lại câu luyện tập của các sổ tay. Vườn chỉ cần lưu mã sách, bài,
   hạt giống và vị trí câu, không lưu hình/HTML vào hồ sơ. */
(function () {
  'use strict';

  // Chỉ nạp các tệp đã biết, theo cùng thứ tự như trang của từng sổ tay.
  const scripts = new Map();
  function group(names, ...deps) {
    for (const name of names.split(' ')) scripts.set('sotay-' + name, [...deps, 'd-' + name]);
  }
  group('toan1 toan2', 'vis', 'gen-toan', 'sotay-toan');
  group('tv1 tv2', 'tv');
  group('tnxh1 tnxh2 tnxh3 dd1 dd2 dd3 dd4 dd5 cn3 cn4 cn5 th5 an mt tc tn', 'sotay-kt');
  group('ta1 ta2 ta3 ta4 ta5', 'sotay-en');
  group('phon', 'sotay-ph');
  group('kns tin noi duan', 'gen-mr', 'sotay-mr');
  group('tdt', 'gen-mr', 'gen-mr-toan', 'sotay-mr');
  group('tdm', 'gen-mr', 'gen-mr-may', 'sotay-mr');
  group('khoa', 'gen-mr', 'gen-mr-khoa', 'sotay-mr');
  group('tien', 'gen-mr', 'gen-mr-tien', 'sotay-mr');
  group('ct', 'gen-mr', 'gen-mr-ct', 'sotay-mr');
  group('vl1', 'gen-mr', 'gen-mr-vl1', 'sotay-mr');

  const books = new Map(), loaded = new Set();
  let frame, state = 0, queue = Promise.resolve();

  // Mulberry32. Sổ Toán giữ tham chiếu Math.random ngay khi khởi tạo,
  // nên đặt một hàm cố định trong cửa sổ riêng và chỉ đổi trạng thái.
  function random() {
    state = (state + 0x6D2B79F5) | 0;
    let x = Math.imul(state ^ (state >>> 15), 1 | state);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  }

  function script(name) {
    return new Promise((resolve, reject) => {
      const doc = frame.contentWindow.document;
      const tag = doc.createElement('script');
      tag.src = new URL(name + '.js', document.baseURI).href;
      const timer = setTimeout(() => tag.onerror(), 20000);
      tag.onload = () => { clearTimeout(timer); resolve(); };
      tag.onerror = () => { clearTimeout(timer); reject(new Error('Không tải được ' + name + '.js')); };
      doc.head.appendChild(tag);
    });
  }

  async function load(key) {
    if (!scripts.has(key)) throw new Error('Không có sổ tay này.');
    if (books.has(key)) return;
    try {
      if (!frame) {
        frame = document.createElement('iframe');
        frame.hidden = true;
        frame.tabIndex = -1;
        frame.setAttribute('aria-hidden', 'true');
        document.body.appendChild(frame);
        frame.contentWindow.Math.random = random;
      }
      const scope = frame.contentWindow;
      scope.SOTAY = null;
      for (const name of scripts.get(key)) {
        if (loaded.has(name)) continue;
        state = 0;
        await script(name);
        loaded.add(name);
      }
      const book = scope.SOTAY;
      if (!book || book.key !== key) throw new Error('Không đọc được sổ tay.');
      books.set(key, book);
    } catch (error) {
      // Không giữ lại sổ nạp dở hoặc chạy tiếp tập lệnh của lần tải quá hạn.
      if (frame) frame.remove();
      frame = null;
      books.clear();
      loaded.clear();
      throw error;
    }
  }

  function normalize(card, lesson) {
    const result = {type: card.type, q: card.q};
    for (const k of ['tag', 'ex', 'vis', 'en', 'say', 'sep', 'end']) {
      if (card[k]!=null && card[k]!==false) result[k] = String(card[k]);
    }
    if (card.type === 'order') {
      result.words = Array.from(card.words, String);
    } else {
      // Kể cả Đúng/Sai, đưa đáp án đúng lên đầu để bên chơi trộn lại.
      const opts = Array.from(card.opts, String);
      const [answer] = opts.splice(card.ans || 0, 1);
      result.opts = [...new Set([answer, ...opts])];
    }
    // Ở sổ tay con đã đọc đoạn văn trước khi chơi, ở đây cần đưa kèm đề.
    if (card.tag === 'Đọc hiểu') {
      const passage = lesson.parts.find(p => p.p === 'doc' && p.hoi.some(h => h[0] === card.q));
      if (passage) result.q = '«' + passage.van + '»\n' + card.q;
    }
    return result;
  }

  function sync(key, lessonId, seed) {
    const book = books.get(key);
    if (!book) throw new Error('Chưa nạp sổ tay.');
    const lesson = book.cd.flatMap(c => c.bai).find(b => String(b.id) === String(lessonId));
    if (!lesson) throw new Error('Không tìm thấy bài học.');
    state = seed | 0;
    return Array.from(book.luyen(lesson, book.nq || 8))
      .filter(c => c.type === 'mc' || c.type === 'order')
      .map(c => normalize(c, lesson));
  }

  function get(key, lessonId, seed) {
    // Các tệp d-*.js cùng ghi vào SOTAY. Xếp lượt kể cả sau khi một lượt lỗi.
    const task = async () => {
      await load(key);
      return sync(key, lessonId, seed);
    };
    queue = queue.then(task, task);
    return queue;
  }

  window.OliQuestions = {get, sync};
})();
