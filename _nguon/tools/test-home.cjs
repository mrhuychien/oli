// node _nguon/tools/test-home.cjs
// Kiểm thử dữ liệu, điều hướng và HTML sinh ra. Không giả lập bố cục của trình duyệt.
const assert = require('node:assert/strict');
const {load}=require('./fixture-oli.cjs');

const memory = new Map();
const {env,el,route,click}=load('index.html',memory);
const hrefs = () => [...el('#main').innerHTML.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
const all = new Set();
for(const key of ['lop-1','lop-2','lop-3','lop-4','lop-5','mo-rong','phong-choi']) {
  route('#'+key);
  assert.equal(hrefs().filter(u=>u.startsWith('st/vuon.html?lop=')).length,1);
  const subjectUrls=hrefs().filter(u=>!u.startsWith('st/vuon.html?lop='));
  const urls=key==='phong-choi'?subjectUrls.filter(u=>!u.includes('#choi-')):subjectUrls.slice(1);
  if(key==='phong-choi') assert.equal(hrefs().filter(u=>u.includes('#choi-')).length,4);
  const d=env.DAO[key];
  // Khóa học hiện theo lớp: Sẵn sàng vào lớp 1 ở lớp 1, Bảng cửu chương ở lớp 2 – 4 và ở Khám phá.
  const courses=key==='mo-rong' ? env.KHOA.filter(k=>k.id==='cuu-chuong') :
    env.KHOA.filter(k=>k.lop.includes(Number(key.slice(4))));
  const expected=key==='phong-choi' ? Object.values(env.GAMES) :
    d.so.concat(courses,key==='mo-rong'?[]:[...env.CHUNG,env.GAMES[d.choi[0]]]);
  assert.deepEqual(urls.sort(),Array.from(expected,b=>b.u).concat('co-vua/index.html',key==='mo-rong'?['lap-trinh/index.html','xuong/index.html']:[]).sort(),key);
  assert.match(el('#navigation').innerHTML,/co-vua\/index\.html/);
  assert.doesNotMatch(el('#main').innerHTML,/undefined|NaN|href="https?:/);
  urls.forEach(u=>all.add(u.split('#')[0]));
}
assert.equal(all.size,57);
route('#lop-1');
assert.equal(hrefs().filter(u=>!u.startsWith('st/vuon.html'))[1],'st/vl1.html');
assert.match(el('#main').innerHTML,/0 \/ 40 bài/);
route('#lop-3');
assert.match(el('#main').innerHTML,/0 \/ 30 bài/);
route('#lop-5');
assert.doesNotMatch(el('#main').innerHTML,/cuu-chuong|vl1\.html/);
route('#lop-1');
assert.equal(hrefs()[0],'st/toan1.html#bai-1');
click('document',{panel:'grades'});
assert.equal(el('#sheet').innerHTML.match(/href="#lop-/g).length,5);
click('document',{mode:''});
assert.match(el('[data-mode]').innerHTML,/Dạng lưới/);
const id = env.HS.dang().id;
env.HS.sua(id,{ten:'A & B',lop:1});
const second=env.HS.them({ten:'Hai',lop:2});
env.HS.chon(id);
const quiz=load('st/toan1.html',memory);
quiz.route('#bai-1');
quiz.click('#st-main',{ph:'luyen'});
for(let i=0;i<8;i++){
  assert.match(quiz.el('#st-main').innerHTML,/class="st-opt"/);
  quiz.click('#st-main',{act:'opt',i:'0'});
  assert.match(quiz.el('#st-fb').innerHTML,/nextq/);
  quiz.click('#st-main',{act:'nextq'});
}
assert.match(quiz.el('#st-main').innerHTML,/class="st-kq"/);
route('#lop-1');
assert.equal(hrefs()[0],'st/toan1.html#bai-2');
assert.match(el('#main').innerHTML,/Chào A &amp; B!/);
assert.match(el('#main').innerHTML,/1 \/ 41 bài/);
assert.ok(env.OLI.trangThai().xp > 0);
assert.equal(env.OLI.trangThai().st.n,1);
const state=env.OLI.trangThai();
state.day.xp=Math.max(150,state.goal*3);
env.localStorage.setItem('oli',JSON.stringify(state));
route('#lop-1');
assert.match(el('#main').innerHTML,/nghỉ mắt/);
assert.doesNotMatch(el('#main').innerHTML,/class="primary"/);
click('document',{panel:'accounts'});
assert.ok(el('#sheet').open);
click('document',{profile:second.id});
assert.ok(!el('#sheet').open);
assert.equal(env.HS.dang().id,second.id);
assert.equal(el('#grade-label').textContent,'Lớp 2');
assert.equal(hrefs()[0],'st/toan2.html#bai-1');
const other=load('index.html',memory);
assert.equal(other.el('#grade-label').textContent,'Lớp 2');
assert.equal(other.env.OLI.trangThai().xp,0);
assert.match(other.el('#main').innerHTML,/0 \/ 75 bài/);

let count=0;
for(const s of env.HS_SACH) {
  const book=load(s.u);
  assert.equal(book.env.SOTAY.key,s.k);
  assert.match(book.el('#st-main').innerHTML,/<progress /);
  for(const [id] of s.b) {
    book.route('#bai-'+id);
    const html=book.el('#st-main').innerHTML;
    assert.match(html,/class="st-bh"/,s.u+'#bai-'+id);
    assert.doesNotMatch(html,/NaN|href="undefined/);
    count++;
  }
}
console.log('OK · 7 mục · '+all.size+' ứng dụng · '+env.HS_SACH.length+' sổ tay · '+count+' bài · 8 câu luyện tập · 2 hồ sơ');
