// node _nguon/tools/test-times.cjs
// Bảng cửu chương: đi trọn các lượt học trong mô hình DOM tối giản, kiểm tra điểm, mức thuộc, hồ sơ và sao lưu.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const {load,read}=require('./fixture-oli.cjs');
const T=require('../../Ban-gop/cuu-chuong/core.js');
const memory=new Map(),url='cuu-chuong/index.html';
const app=load(url,memory),{env,el,route}=app;
// Số ngẫu nhiên có hạt giống để lượt nào cũng ra cùng một đề. Đổi hạt bằng biến môi trường SEED khi cần thử đề khác.
const SEED=+process.env.SEED||20261219;
vm.runInContext('(()=>{let a='+SEED+'>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()',env);
const click=(act,i)=>app.click('document',{act,i:String(i??'')});
const key=k=>el('document').keydown({key:k,preventDefault(){}});
const owner=env.HS.dang().id;
const saved=()=>env.HS.doc(owner,'bk.cuu-chuong',{s:{}}).s;
const work=()=>env.HS.doc(owner,'ccwork',{f:{},best:0});
const xp=()=>env.OLI.trangThai().xp;
const log=()=>env.HS.doc(owner,'nk',[]);
const html=()=>el('main').innerHTML;
// Dữ liệu sinh trong trang thuộc một «thế giới» khác của node:vm, đưa về dạng thường rồi mới so sánh.
const plain=x=>JSON.parse(JSON.stringify(x));
// Đọc phép tính đang hỏi từ trang rồi tự tính lại.
function asked(){
  const m=html().match(/<span>(\d+) ([×:]) (\d+) =<\/span>/);
  assert(m,'Không thấy phép tính');
  const a=+m[1],b=+m[3];
  return {a,b,op:m[2],ans:m[2]==='×'?a*b:a/b,text:m[1]+' '+m[2]+' '+m[3]};
}
function type(n){for(const d of String(n))click('key',d)}
function answer(ok=true){
  const q=asked();
  type(ok?q.ans:q.ans+1);
  click('ok');
  assert.equal(el('#status').className,ok?'good':'bad',q.text);
  if(!ok)assert(el('#status').textContent.includes(q.text+' = '+q.ans),el('#status').textContent);
  click('next');
  return q;
}

// Danh mục và lộ trình
assert.equal(env.OliTimesBook.b.length,30);
assert.deepEqual(plain(env.OliTimesBook.b).map(b=>b[0]),T.lessons.map(l=>l.id));
assert.match(html(),/0\/30 bài · thuộc 0\/80 phép nhân/);
assert.match(html(),/href="#bai-2-hoc">Bắt đầu học/);
assert.doesNotMatch(html(),/undefined|NaN/);
for(const l of T.lessons)assert(html().includes('href="#bai-'+l.id+'"'),l.id);

// Bài đầu của mỗi bảng mở bằng trang đọc bảng
route('#bai-2-hoc');
assert.match(html(),/class="table"/);
assert.match(html(),/2 × 7 = <b>14<\/b>/);
assert.doesNotMatch(html(),/class="pad"/);
assert.equal(xp(),0);
click('start');
assert.match(html(),/Câu 1\/10/);
// Chưa nhập số thì chưa chấm; tối đa ba chữ số; số 0 đứng đầu được thay
click('ok');assert.match(html(),/Câu 1\/10/);assert.equal(el('#status').className,undefined);
type(12345);assert.equal(el('#slot').textContent,'123');
click('del');click('del');click('del');assert.equal(el('#slot').textContent,'?');
click('key',0);click('key',7);assert.equal(el('#slot').textContent,'7');
click('del');
// Bàn phím máy tính
key('1');key('8');key('Backspace');assert.equal(el('#slot').textContent,'1');
key('Backspace');key('2');key('Enter');
assert.equal(el('#status').className,'good');
key('Enter');
assert.match(html(),/Câu 2\/10/);
const order=[];
for(let k=2;k<=10;k++){const q=answer();order.push(q.text)}
assert.deepEqual(order,[2,3,4,5,6,7,8,9,10].map(k=>'2 × '+k));
assert.match(html(),/class="st-kq result"/);
assert.match(html(),/Tuyệt vời!/);
assert.match(html(),/Đúng ngay <b>10\/10<\/b> phép/);
assert.match(html(),/href="#bai-2-thuoc">Bài tiếp theo/);
assert.equal(saved()['2-hoc'],3);
const first=xp();
assert(first>0);
assert.deepEqual(plain(log().at(-1)).slice(1),['cuu-chuong','2-hoc',10,10,3]);
for(let k=1;k<=10;k++)assert.equal(work().f['2x'+k],1);

// Trang học và hồ sơ đọc được tiến độ
const home=load('index.html',memory);
home.route('#lop-2');
assert.match(home.el('#main').innerHTML,/1 \/ 30 bài/);
assert.match(home.el('#main').innerHTML,/href="cuu-chuong\/index\.html#bai-2-thuoc" class="primary">Học tiếp/);
home.route('#mo-rong');
assert.match(home.el('#main').innerHTML,/data-id="cuu-chuong"/);
home.route('#lop-5');
assert.doesNotMatch(home.el('#main').innerHTML,/data-id="cuu-chuong"/);
const hs=load('ho-so.html',memory);
assert.match(hs.el('#tiep').innerHTML,/cuu-chuong\/index\.html#bai-2-thuoc/);
assert.match(hs.el('#so').innerHTML,/Bảng cửu chương/);

// Sai một phép: giải thích, quay lại ở cuối lượt, không tính thêm điểm
route('#bai-2-thuoc');
assert.doesNotMatch(html(),/class="table"/);
const missed=answer(false);
const cell=missed.a===2?'2x'+missed.b:'2x'+missed.a;
assert.equal(work().f[cell],1);
for(let i=0;i<9;i++)answer();
assert.match(html(),/Sửa lại · Câu 1\/1/);
assert.equal(asked().text,missed.text);
assert.equal(saved()['2-thuoc'],undefined);
answer();
assert.match(html(),/Đúng ngay <b>9\/10<\/b> phép/);
assert.match(html(),/Phép cần nhớ thêm/);
assert(html().includes('<li>'+missed.text+' = '+missed.ans+'</li>'));
assert.equal(saved()['2-thuoc'],3);
assert.equal(work().f[cell],1);
assert.equal(Object.values(work().f).filter(v=>v===2).length,9);

// Dùng gợi ý: đúng vẫn qua câu nhưng không tính là tự nhớ
route('#bai-2-chia');
click('hint');
assert.match(el('#hint').innerHTML,/class="chips"/);
const hinted=asked();
assert.equal(hinted.op,':');
type(hinted.ans);click('ok');
assert.match(el('#status').textContent,/Lần sau thử tự nhớ/);
click('next');
const before=JSON.stringify(work().f);
for(let i=0;i<9;i++)answer();
assert.match(html(),/Sửa lại · Câu 1\/1/);
answer();
assert.match(html(),/Đúng ngay <b>9\/10<\/b> phép/);
assert.equal(work().f['2x'+hinted.ans],JSON.parse(before)['2x'+hinted.ans]);
// Tám phép lên mức «đã thuộc». Phép sai ở bài trước và phép dùng gợi ý ở bài này đứng lại; nếu hai phép ấy trùng nhau thì chỉ một phép đứng lại.
assert.equal(T.known(work().f),cell==='2x'+hinted.ans?9:8);

// Làm lại một bài: sao không giảm, XP vẫn được cộng theo luật của Oli
const again=xp();
click('again','#bai-2-chia');
for(let i=0;i<10;i++)answer(i>4);
for(let i=0;i<5;i++)answer();
assert.match(html(),/Đúng ngay <b>5\/10<\/b> phép/);
assert.equal(saved()['2-chia'],3);
assert(xp()>again);

// Luyện phép yếu: chỉ lấy bảng đã mở, không ghi sao và nhật ký
const logs=log().length,stars=JSON.stringify(saved()),weakXp=xp();
route('#yeu');
assert.match(html(),/Luyện phép yếu/);
for(let i=0;i<10;i++){const q=answer();assert(q.a===2||q.b===2,q.text)}
assert.match(html(),/class="st-kq result"/);
assert.equal(xp(),weakXp+3);
assert.equal(log().length,logs);
assert.equal(JSON.stringify(saved()),stars);

// Thử thách 60 giây: dời đồng hồ của trang
vm.runInContext('globalThis.__now=Date.now',env);
let now=Date.now();
const clock=t=>vm.runInContext('Date.now=()=>'+t,env);
clock(now);
route('#dua');
assert.match(html(),/Còn 60 giây/);
for(let i=0;i<3;i++){const q=asked();type(q.ans);click('ok');assert.equal(el('#status').className,'good')}
{const q=asked();type(q.ans+1);click('ok');assert.equal(el('#status').className,'bad');assert(el('#status').textContent.includes(q.text+' = '+q.ans))}
assert.match(html(),/Đúng 3/);
clock(now+=61000);
type(1);click('ok');
assert.match(html(),/3 phép đúng trong 60 giây/);
assert.match(html(),/Kỉ lục mới của em!/);
assert.equal(work().best,3);
route('#dua');
{const q=asked();type(q.ans);click('ok')}
clock(now+=61000);
type(1);click('ok');
assert.match(html(),/Kỉ lục của em: 3 phép/);
assert.equal(work().best,3);
vm.runInContext('Date.now=globalThis.__now;delete globalThis.__now',env);

// Bảng theo dõi
route('#bang');
assert.equal(html().match(/data-act="cell"/g).length,80);
assert.match(html(),/Thuộc \d+\/80 phép nhân/);
click('cell','7-8');
assert.equal(el('#status').textContent,'7 × 8 = 56 · Chưa luyện.');

// Sao lưu, khôi phục và ép khuôn dữ liệu
const copy=hs.env.HS.xuat(owner);
assert(copy.dl.ccwork&&copy.dl['bk.cuu-chuong']);
const restored=hs.env.HS.nhap(copy).hoSo;
assert.deepEqual(plain(hs.env.HS.doc(restored.id,'ccwork',null)),plain(work()));
assert.equal(hs.env.HS.doc(restored.id,'bk.cuu-chuong',{}).s['2-hoc'],3);
assert.deepEqual(T.clean({f:{'2x3':9,'x':1,'10x10':3,'9x10':2,'2x0':1},best:1e9}),{f:{'9x10':2},best:0});
assert.deepEqual(T.clean('hỏng'),{f:{},best:0});
// Hồ sơ khác bắt đầu từ đầu
const other=env.HS.them({ten:'Hai',lop:3});
env.HS.chon(other.id);
const second=load(url,memory);
assert.match(second.el('main').innerHTML,/0\/30 bài · thuộc 0\/80 phép nhân/);
assert.equal(second.env.HS.doc(other.id,'ccwork',null),null);
assert.equal(second.env.OLI.trangThai().xp,0);

// Lõi: số sao, bảng đã mở, phép yếu
assert.deepEqual([10,9,8,6,5,0].map(r=>T.stars(r,10)),[3,3,2,2,1,1]);
assert.deepEqual(T.opened({}),[2]);
assert.deepEqual(T.opened({'7-hoc':1,'5-hoc':3,'5-chia':3}),[5,7]);
const f={};
for(let k=1;k<=10;k++)f['5x'+k]=3;
f['5x7']=1;f['5x8']=2;
for(let seed=1;seed<=50;seed++){
  // Hai phép chưa thuộc của bảng 5 luôn được chọn trước tám phép đã thuộc.
  assert.deepEqual(T.weak(f,{'5-hoc':3},T.rng(seed),2).map(q=>q.t+'x'+q.k).sort(),['5x7','5x8']);
  const ten=T.weak(f,{'5-hoc':3},T.rng(seed));
  assert.equal(new Set(ten.map(q=>q.t+'x'+q.k)).size,10);
  assert(ten.every(q=>q.t===5&&q.a*q.b===q.ans));
}
for(let i=0;i<200;i++){const a=T.sprint({'3-hoc':1},T.rng(i)),b=T.sprint({'3-hoc':1},T.rng(i+1),a);assert.equal(a.t,3);assert.notEqual(T.text(a),T.text(b))}
// Bản gộp giống nguồn và không gọi máy chủ ngoài
for(const file of ['index.html','core.js','book.js','times.js','times.css']){
  assert.equal(read('cuu-chuong/'+file),read('../_nguon/gop/cuu-chuong/'+file),file);
  assert.doesNotMatch(read('cuu-chuong/'+file),/https?:\/\//);
}
console.log('OK · Bảng cửu chương · 30 bài · đọc bảng, bàn phím số, sửa phép sai, gợi ý, phép yếu, 60 giây, bảng theo dõi, hồ sơ và sao lưu');
