// node _nguon/tools/test-content.cjs — không cần mạng hoặc thư viện ngoài.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const app = (name, file = 'index.html') => read('Ban-gop/app/' + name + '/' + file);

function assignment(source, marker) {
  const start = source.indexOf(marker);
  assert(start >= 0, marker);
  const rest = source.slice(start + marker.length).trimStart();
  const end = rest.search(/;(?=\n|<\/script>)/);
  return JSON.parse(end < 0 ? rest.replace(/;\s*$/, '') : rest.slice(0, end));
}

// Dùng số nguyên để phân biệt cả những phân số khác cách viết.
function fraction(s) {
  const [a, b = '1'] = s.split('/');
  assert(+b > 0 && Number.isSafeInteger(+a) && Number.isSafeInteger(+b), s);
  return [BigInt(a), BigInt(b)];
}
function equal([a,b], [c,d]) { return a*d === b*c; }
function arithmetic() {
  const html = app('toanvui-5');
  const bank = assignment(html, 'const BANK=');
  const prepare = vm.runInNewContext([
    html.match(/const shuffle=.*$/m)[0],
    html.slice(html.indexOf('const FIXED_ORDER='),html.indexOf('/* ---------- Vòng chơi')),
    'prepare'
  ].join('\n'));
  let checked = 0;
  for (const [, , prompt, opts, ans] of bank.q) {
    const m = prompt.match(/Tính (\d+\/\d+) ([+−×:]) (\d+\/\d+)\./);
    if (!m) continue;
    const [a,b] = fraction(m[1]), [c,d] = fraction(m[3]);
    const expected = ({'+':[a*d+c*b,b*d],'−':[a*d-c*b,b*d],'×':[a*c,b*d],':':[a*d,b*c]})[m[2]];
    assert(expected[1] > 0n);
    const choices = opts.map(fraction);
    for (const [i,x] of choices.entries()) {
      assert.equal(equal(x, expected), i === ans, prompt);
      assert(!choices.slice(0,i).some(y => equal(x,y)), prompt);
    }
    for (let n=0;n<10;n++) {
      const {view, correctPos} = prepare({opts,ans});
      assert(equal(fraction(view[correctPos].t),expected),prompt);
    }
    checked++;
  }
  assert.equal(checked,800);
  const cash = assignment(app('toanvui-3'),'const BANK=').q[6239];
  assert.equal(+cash[3][cash[4]] * 2000, 6000);
  assert.match(cash[2],/6 000.*2 000/);
  assert.match(cash[5],/6 000 : 2 000 = 3/);
  const maths = n => assignment(app('toan-'+n,'luyen-data.js'),'window.__BK_LUYEN=');
  const mapTasks = maths(5).bai37.tl.filter(q => q.q.includes('Một đoạn đường dài'));
  assert.equal(mapTasks.length,2);
  for (const problem of mapTasks) {
    const cm = problem.q.match(/đoạn đường dài (\d+) cm/)[1];
    assert(problem.g[1].includes('đoạn '+cm+' cm'));
  }
  const travel = maths(5).bai61.tl[6];
  for(const field of [travel.q,travel.g[0],travel.s[0]]) assert.match(field,/157,5/);
  assert.equal(6*60+15+157.5/45*60+15,600);
  assert.equal(travel.d,'10 giờ.');
  const sum = maths(4)['l3-1'].mc[1];
  assert.match(sum.q,/3 hộp.*9 viên bi/);
  assert.equal(sum.o[sum.a],'9 + 9 + 9');
  console.log('Toán · 800 phép tính × 10 lượt đảo · đổi tiền, giờ đến và nhóm bằng nhau');
}

function science() {
  const records = {
    'kh-4': {'KH-C01-B01-Q17':true,'KH-C03-B16-Q07':true,'KH-C06-B30-Q05':true,'KH-C02-B11-Q05':false,'KH-C05-B25-Q10':false},
    'lsdl-4': {'LSDL-C03-B13-Q07':true,'LSDL-C03-B08-Q13':true},
    'kh-5': {'KH-C02-B07-Q09':true},
    'lsdl-5': {'LSDL-C05-B23-Q05':true,'LSDL-C05-B23-Q06':false}
  };
  for(const [name, expected] of Object.entries(records)) {
    const html = app(name);
    for(const [id,key] of Object.entries(expected)) {
      const lesson = id.slice(0,-4);
      const get = type => assignment(html, 'SOTAY.'+type+'["'+lesson+'"]=');
      const q = get('questions').find(x => x.qid===id);
      const a = get('answers')[id];
      assert.equal(q.type,'tf',id);
      assert.equal(a.answer,key,id);
      assert(a.explain.startsWith(key ? 'Đúng.' : 'Sai.'),id);
    }
    if (name==='lsdl-5') assert.doesNotMatch(html,/môn-gô-lô-it|nê-grô-it|ơ-rô-pê-ô-it|ba chủng tộc chính/i);
    if (name==='kh-5') assert.doesNotMatch(html,/có thể tạo ra năng lượng/i);
  }
  console.log('Khoa học và Lịch sử – Địa lí · khớp câu hỏi, khóa và phản hồi');
}

function safety() {
  const copies = {kns:'MoRong/Ki-Nang-Song',dd1:'Lop1/Dao-Duc-1',cn5:'Lop5/Cong-Nghe-5',tc:'Chung/Giao-Duc-The-Chat',khoa:'MoRong/Nha-Khoa-Hoc-Nhi'};
  for(const [k,dir] of Object.entries(copies)) {
    const s = read('_nguon/data/'+k+'.js');
    assert(s===read('Ban-gop/st/d-'+k+'.js') && s===read(dir+'/data.js'),k);
    new vm.Script(s);
    if (['kns','dd1'].includes(k)) {
      assert.match(s,/gọi người lớn ngay.*vòi nước sạch, mát.*20 phút/i);
      assert.doesNotMatch(s,/ngâm chỗ bỏng|15 đến 20 phút/);
    }
    if (['kns','cn5'].includes(k)) {
      for (let i=111;i<=115;i++) assert(s.includes(String(i)));
      assert.match(s,/112.*thiên tai/);
    }
    if (['kns','tc'].includes(k)) assert.match(s,/Chỉ ném phao.*đứng vững.*an toàn/);
    if (k==='kns') assert.match(s,/Không dừng tìm khăn/);
    if (k==='khoa') assert.equal(s.split('Không ngửi, nếm hay chạm vào chất lạ').length,3);
  }
  console.log('An toàn · 5 môn × 3 bản đồng nhất');
}

// Chạy đúng bộ dựng nút ở trang, dùng các nút giả để kiểm tra đáp án sau trộn.
function choiceRenderer(source) {
  const context = {
    SND:{click(){}}, R:{}, Event:class {}, esc:String,
    h(html) { return {html,children:[],dataset:{},dispatchEvent(){},
      appendChild(b){this.children.push(b)},classList:{toggle(){},add(){}}}; }
  };
  const start = source.indexOf('  R.choice = function');
  const end = source.indexOf('  R.truefalse = function',start);
  assert(start>0 && end>start);
  return vm.runInNewContext(source.match(/function shuffle\(a.*$/m)[0]+'\n'+source.slice(start,end)+'\nR.choice',context);
}
function vietnamese(n) {
  const html = app('tv-'+n);
  const get = k => assignment(html,'TV'+n+'.'+k+' = ');
  const questions = get('questions'), curriculum=get('curriculum'), {lessons,weeks} = get('lessons');
  const render=choiceRenderer(html);
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
  assert.equal(curriculum.weeks.length,35);
  assert.match(html,/ct: stSpelling/);
  for (const w of curriculum.weeks) {
    const data=weeks[w.week], label='TV'+n+' tuần '+w.week;
    assert(w.ready && data,label);
    assert.doesNotMatch(JSON.stringify(data),/\{specs\[/);
    const pool=questions.filter(q=>q.week===w.week);
    for(const set of w.review?['review']:['quiz','practice','reading'])
      assert(pool.some(q=>q.set===set),label+' '+set);
    if (!w.review) {
      assert(w.lessons.some(x=>lessons[x.id].speaking),label+' nói');
      assert(data.workshop && data.workshop.sample,label+' viết');
    }
    if (n===3 && w.week>=19) {
      assert(data.spelling.words.length && data.dictation.text && pool.some(q=>q.set==='spelling'),label);
      if (!w.review) assert.equal(new Set(pool.filter(q=>q.set==='quiz').map(q=>q.strand)).size,6,label);
    }
  }
  let changed=0;
  for(const q of questions) {
    if(q.lessonId) assert.equal(lessons[q.lessonId]?.week,q.week,q.id);
    if(q.oliText) assert(lessons[q.oliText].reading.summary,q.id);
    if(q.type!=='choice')continue;
    const opts=q.data.options, orig=JSON.stringify(q);
    assert.equal(new Set(opts).size,opts.length,q.id);
    assert(opts[q.answer],q.id);
    if(q.set!=='reading' && !q.oliPractice)continue;
    if(n===4 && q.set==='reading')changed++;
    for (const correct of [true,false]) {
      const r=render(q), answer=opts[q.answer];
      const buttons=r.el.children;
      const idx=buttons.findIndex(b=>b.html.endsWith('<span>'+answer+'</span></button>'));
      assert(idx>=0,q.id);
      buttons[correct?idx:(idx+1)%opts.length].onclick();
      const result=r.check();
      assert.equal(result.ok,correct,q.id);
      assert.equal(result.ans,answer,q.id);
      assert.equal(JSON.stringify(q),orig,q.id);
    }
  }
  if(n===4) {
    assert.equal(changed,342);
    assert.equal(questions.filter(q=>!q.lessonId && [9,18,27,35].includes(q.week) && ['review','spelling'].includes(q.set)).length,68);
  } else {
    const course=Object.values(lessons).filter(l=>n===5||l.week>=19);
    assert.equal(course.length,n===5?62:30);
    assert.equal(new Set(course.map(l=>l.reading.summary)).size,course.length);
    for(const l of course) {
      const rq=questions.filter(q=>q.set==='reading'&&q.lessonId===l.id);
      assert(l.reading.supplement && l.reading.page>0,l.id);
      assert.equal(rq.length,15);
      assert(rq.every(q=>q.oliText===l.id && q.explanation),l.id);
      assert.deepEqual(new Set(rq.map(q=>q.type)),new Set(['choice','order','match']));
    }
  }
  console.log('Tiếng Việt '+n+' · 35 tuần · '+questions.length+' câu');
}
arithmetic();
science();
safety();
[3,4,5].forEach(vietnamese);
