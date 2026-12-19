// node _nguon/tools/test-studio.cjs
// Dùng sự kiện của chính trang và bộ nhớ giả lập, không sửa dữ liệu trên máy.
const assert = require('node:assert/strict');
const {load,read} = require('./fixture-oli.cjs');
const memory = new Map(), url = 'xuong/index.html';
let app = load(url,memory), prints=0;
const {OliStudio:M,OliStudioBook:B,HS}=app.env;
const owner=HS.dang().id;
const body=(selector='main')=>app.el(selector).innerHTML;
const click=(a,i)=>app.click('main',{a,i:String(i??'')});
const input=value=>app.el('main').input({target:{id:'answer',value:String(value)}});
const review=(i,checked)=>app.el('main').change({target:{dataset:{review:String(i)},checked}});
const go=x=>app.route('#bai-'+x.id);
const work=x=>HS.doc(owner,'xuongwork',{})[x.id];
const stars=x=>HS.doc(owner,'bk.xuong',{}).s[x.id]||0;
const log=()=>HS.doc(owner,'nk',[]);
const xp=()=>app.env.OLI.trangThai().xp;
const first=M.groups.tdt[0];
function solve(step){
  assert.match(body('#actions'),/data-a="check" disabled/);
  const pick=i=>click('select',i);
  if(step.type==='number'){
    input('1e2');
    assert.match(body('#actions'),/data-a="check" disabled/);
    input(step.answer);
    app.el('main').keydown({target:{id:'answer'},key:'Enter'});
  }else{
    if(step.type==='choice')pick(0);
    if(step.type==='multi'){
      pick(step.count);pick(step.count);
      for(let i=step.count-1;i>=0;i--)pick(i);
    }
    if(step.type==='order'){
      pick(2);pick(2);
      step.items.forEach((_,i)=>pick(i));
    }
    if(step.type==='match'){
      click('left',0);click('right',1);click('right',1);
      for(let i=step.items.length-1;i>=0;i--){click('left',i);click('right',i)}
    }
    click('check');
  }
  assert.match(body('#coach'),/class="why"/,step.q);
  assert.match(body('#actions'),/data-a="next"/);
  click('next');
}

assert.equal(M.lessons.size,54);
assert.equal(B.b.length,54);
assert.equal(Object.keys(M.groups).length,9);
assert.match(body(),/0\/54 tình huống/);
assert.match(read(url),/href="\.\.\/index.html#mo-rong"/);
assert.doesNotMatch(read(url),/https?:\/\//);
app.route('#bai-khong-ton-tai');
assert.match(body(),/Chọn môn/);
app.route('#mon');
click('level',1);
app.env.hashchange();
assert.match(body(),/href="#mon-tdt-1"/);
assert.equal((body().match(/0\/2 tình huống/g)||[]).length,9);
app.route('#mon-tdt-1');
assert.equal((body().match(/class="mission"/g)||[]).length,2);

// Thử sai, xem gợi ý, tải lại ở giữa bài và phục hồi từ bản sao lưu.
go(first);
click('select',1);click('check');click('check');
assert.match(body('#coach'),/class="clue"/);
assert.match(body('#coach'),/Xem cách làm/);
assert.equal(work(first).done,0);
click('select',0);click('check');
assert.equal(work(first).done,1);
assert.equal(xp(),0);
const home=load('index.html',memory);
home.route('#mo-rong');
assert(home.el('#main').innerHTML.includes(url+'#bai-'+first.id));
const profile=load('ho-so.html',memory).env.HS;
const snapshot=profile.xuat(owner);
const restored=profile.nhap(snapshot).hoSo;
assert.deepEqual(profile.doc(restored.id,'xuongwork',{}),profile.doc(owner,'xuongwork',{}));
app=load(url,memory);
assert.match(body(),/Học tiếp/);
go(first);
assert.match(body(),/Bước 2\/3/);
click('hint');
assert.match(body('#coach'),/class="clue"/);
solve(first.steps[1]);
solve(first.steps[2]);
assert.equal(stars(first),1);
assert.equal(log()[0][3],1);
assert(xp()>0);
const before=xp();
review(0,true);review(1,true);
assert.equal(work(first).check,3);
review(0,false);
assert.equal(work(first).check,2);
app=load(url,memory);
go(first);
assert.match(body(),/data-review="1" checked/);
assert.equal(xp(),before);
app.route('#mon');
assert.match(body(),/Thử lại để thêm sao/);
app.env.print=()=>prints++;

// Kiểm tra liên kết hai chiều và giải đủ các bài qua giao diện.
let steps=0;
for(const [key,lessons] of Object.entries(M.groups)){
  const book=load('st/'+key+'.html',memory);
  assert.equal(book.el('a').href,'../'+url+'#mon-'+key);
  app.route('#mon-'+key);
  assert.equal(lessons.length,6);
  const links=body();
  for(const lesson of lessons){
    assert(links.includes('#bai-'+lesson.id));
    book.route('#bai-'+lesson.base);
    assert.match(book.el('#st-main').innerHTML,/class="st-bh"/);
    assert.equal(book.el('a').href,'../'+url+'#bai-'+lesson.id);
    assert.equal(book.el('a').hidden,false);
    go(lesson);
    assert(body().includes('../st/'+key+'.html#bai-'+lesson.base));
    if(lesson===first)click('again');
    click('print');
    assert.equal((body('#paper').match(/<section>/g)||[]).length,3);
    assert.doesNotMatch(body('#paper'),/undefined|NaN/);
    const prev=xp();
    for(const [i,p] of lesson.steps.entries()){
      assert(body().includes('Bước '+(i+1)+'/3'));
      assert.doesNotMatch(body()+body('#puzzle'),/undefined|NaN/);
      solve(p);
      assert.equal(work(lesson).done,i+1);
      if(i<2)assert.equal(xp(),prev);
      steps++;
    }
    assert.match(body(),/Hoàn thành cả 3 bước/);
    assert.equal(stars(lesson),3);
    assert(xp()>prev);
    assert.equal(log().at(-1)[2],lesson.id);
  }
}
assert.equal(prints,54);
assert.equal(steps,162);
assert.equal(log().length,55); // Bài đầu được tăng từ một lên ba sao.
const earned=xp();
go(first);
click('again');
first.steps.forEach(solve);
assert.equal(work(first).check,2);
assert.equal(log().length,55);
assert.equal(xp(),earned);
app.route('#mon');
assert.match(body(),/54\/54 tình huống/);
assert.doesNotMatch(body(),/Thử lại để thêm sao/);
const hs=load('ho-so.html',memory);
assert.match(hs.el('#so').innerHTML,/Xưởng thực hành/);
const copy=hs.env.HS.nhap(hs.env.HS.xuat(owner)).hoSo;
assert.equal(HS.doc(copy.id,'bk.xuong',{}).s[first.id],3);
assert.equal(HS.doc(copy.id,'xuongwork',{})[first.id].check,2);
const other=HS.them({ten:'Hai',lop:4});
HS.chon(other.id);
app=load(url,memory);
assert.equal(xp(),0);
assert.match(body(),/0\/54 tình huống/);
assert.match(body(),/Lớp 4–5/);
assert.equal(HS.doc(other.id,'xuongwork',null),null);
assert.equal(stars(first),3);
console.log('OK · 9 môn · 54 tình huống · 162 bước · gợi ý, in phiếu, tự đánh giá, sao, XP, hồ sơ và sao lưu');


// Mô hình minh họa là vùng thử riêng. Kiểm tra các phép thay đổi mà không chấm điểm.
const sandbox=load(url);
const tool=(tool,times=1)=>{
  for(let i=0;i<times;i++)sandbox.click('main',{tool});
  return sandbox.el('#material').innerHTML;
};
for(const [id,act,n,pattern] of [
  ['tdt-hai-to','plus',3,/Mây · 7 sao[\s\S]+Nắng · 7 sao/],
  ['tdt-ban-hoi','plus',7,/66 ghế/],
  ['khoa-thuoc-mo','plus',3,/6 cm và 12 cm/],
  ['tien-quay-but','two',2,/còn giữ 6 nghìn/],
  ['tien-con-heo','plus',5,/Tuần 5<b>52/],
  ['tdm-nhac-truong','plus',9,/3 lượt trọn vẹn/]
]){
  sandbox.route('#bai-'+id);
  assert.match(sandbox.el('main').innerHTML,/Thử trên mô hình/);
  assert.match(tool(act,n),pattern);
}
assert.equal(sandbox.env.OLI.trangThai().xp,0);
assert.equal(sandbox.env.HS.doc(sandbox.env.HS.dang().id,'nk',[]).length,0);
console.log('OK · 6 mô hình tương tác độc lập với điểm');
