// node _nguon/tools/test-code.cjs
const assert=require('node:assert/strict');
const {load,read}=require('./fixture-oli.cjs');
const M=require('../../Ban-gop/lap-trinh/engine.js');
require('../../Ban-gop/lap-trinh/missions.js');
const {lessons}=OliCoding;
const memory=new Map(),url='lap-trinh/index.html';
const app=load(url,memory),{env,el,route}=app;
const click=(act,i)=>app.click('document',{act,i:String(i??'')});
const goto=id=>route('#bai-dao-'+id);
const prog=(m='',a='')=>({m:M.parse(m),a:M.parse(a)});
const owner=env.HS.dang().id;
const saved=()=>env.HS.doc(owner,'bk.lap-trinh',{s:{}}).s;
const draft=id=>env.HS.doc(owner,'codework',{})[id];
const xp=()=>env.OLI.trangThai().xp;
const tasks=new Map();
let next=0;
env.setTimeout=(fn,ms)=>{if(ms===490)tasks.set(++next,fn);return next};
env.clearTimeout=id=>tasks.delete(id);
function run(){
  click('run');
  for(let i=0;tasks.size&&i<800;i++){
    const [id,fn]=tasks.entries().next().value;
    tasks.delete(id);fn();
  }
  assert.equal(tasks.size,0);
}
assert.equal(lessons.length,48);
assert.equal(env.OliCodeBook.b.length,48);
assert.match(el('main').innerHTML,/0\/48 bài/);
assert.equal(new Set(lessons.flatMap(l=>l.maps)).size,85);
for(const [idx,l] of lessons.entries()){
  const [id,title]=env.OliCodeBook.b[idx];
  assert.equal(l.id,id);assert.equal(l.title,title);
  const p=prog(...l.demo);
  assert(M.grade(l,p).ok,l.id);
  assert(!M.grade(l,prog(...l.start)).ok,l.id);
  assert(M.flatten(p.m.concat(p.a)).every(b=>l.u>=2||'LRUD'.includes(b.op)));
  assert.equal(M.encode(p.m),l.demo[0]);
  assert.equal(M.encode(p.a),l.demo[1]);
}
// Các bài kiểm thử đều yêu cầu so sánh trường hợp đạt với hai trường hợp trượt.
for(const l of lessons.filter(l=>l.u===6)){
  const starter=M.grade(l,prog(...l.start));
  assert.deepEqual(starter.trials.map(t=>!t.error),[true,false,false],l.id);
}
for(const l of lessons.filter(l=>l.u===7)){
  const result=M.grade(l,prog(...l.demo));
  assert(result.trials.every(t=>t.used.has('T')),l.id);
  assert.equal(new Set(result.trials.map(t=>t.frames.length)).size,3,l.id);
}
assert(!M.check(prog('A','2(A)')));
assert(!M.check(prog('2(3(4(2(2(R)))))')));
assert(!M.check(prog('R'.repeat(49))));
assert(!M.check(prog('x')));
assert.throws(()=>M.parse('?R(U)'));
assert(!M.grid('F'.repeat(36)));
const map=lessons[0].maps[0];
assert.match(M.run(map,prog('A')).error,/trống/);
assert.match(M.run(map,prog('T()')).error,/trống/);
assert.match(M.run(map,prog('T(?D(D:))')).error,/nguyên ô/);
assert.match(M.run(map,prog('T(RL)')).error,/nguyên ô/);
assert.match(M.run(map,prog('T(+)')).error,/240/);
assert.equal(M.run(map,prog('T(+)')).frames.length,241);
assert.equal(M.run(map,prog('RRT(U)')).error,''); // Đã đến cờ trước lượt đầu.
assert.match(M.run(map,prog('T(RRR)')).error,/nước/); // Chỉ xét cờ ở đầu lượt.
assert.throws(()=>M.parse('T(R'));
assert.deepEqual(M.grade(lessons[42],prog('T(R)')).trials.map(t=>t.frames.filter(f=>f.block?.op==='R').length),[2,3,5]);

assert.match(M.run(map,prog('2()')).error,/trống/);
assert.match(M.run(map,prog('6(6(6(6(+))))')).error,/240/);
assert.match(M.run('.....SF'+'#'.repeat(29),prog('R')).error,/ngoài/);
assert.match(M.run(lessons[1].maps[0],prog('RU')).error,/còn sao/);
assert.match(M.run(lessons[30].maps[0],prog('RRR')).error,/Cổng/);
assert.match(M.grade(lessons[12],prog('RRRR')).error,/khối lặp/);
assert.match(M.grade(lessons[12],prog('2(R)RR')).error,/Rút gọn/);
assert.deepEqual(M.grade(lessons[18],prog('RR')).trials.map(t=>!!t.error),[false,true]);
assert.match(M.grade(lessons[35],prog('4(+?R(RU:UR))')).error,/Gọi A/);
assert.doesNotMatch(read(url),/https?:\/\//);
goto('1-1');
click('add','R');click('add','R');click('run');click('pause');
assert.equal(tasks.size,0);assert.equal(xp(),0);
click('step');
assert.equal(saved()['dao-1-1'],3);
assert(xp()>0);const first=xp();
click('close');click('stop');run();
assert.equal(xp(),first);
const home=load('index.html',memory);
home.route('#mo-rong');
assert.match(home.el('#main').innerHTML,/lap-trinh\/index.html#bai-dao-1-2/);
assert.match(home.el('#main').innerHTML,/1 \/ 48 bài/);
const hs=load('ho-so.html',memory);
assert.match(hs.el('#tiep').innerHTML,/lap-trinh\/index.html#bai-dao-1-2/);
assert.match(hs.el('#so').innerHTML,/Tư duy lập trình/);
goto('2-1');run();
assert.equal(el('#status').className,'bad');
click('remove',3);click('undo');assert.equal(draft('dao-2-1').m,'RRRR');
click('remove',3);run();
assert.equal(saved()['dao-2-1'],3);
goto('3-1');click('add','4');click('add','R');click('out');run();
assert.equal(saved()['dao-3-1'],3);
goto('4-1');click('add','?R');click('add','R');click('out');click('add','U');click('out');click('add','R');
assert.equal(draft('dao-4-1').m,'?R(R:U)R');
run();assert.equal(saved()['dao-4-1'],3);
goto('5-1');click('hint');click('close');
click('tab','a');for(const d of 'RRU')click('add',d);
click('tab','m');click('add','A');click('add','A');run();
assert.equal(saved()['dao-5-1'],2);
goto('6-6');click('hint');click('demo');run();
assert.equal(saved()['dao-6-6'],1);
goto('7-2');
const beforeTest=xp();
click('test');
assert.match(el('dialog').innerHTML,/Đúng đường 1\/3/);
assert.match(el('dialog').innerHTML,/còn sao/);
click('inspect',1);
assert.match(el('#status').textContent,/còn sao/);
assert.match(el('#actions').innerHTML,/Sửa lệnh/);
const finalStep=el('#status').textContent;
click('back');assert.notEqual(el('#status').textContent,finalStep);
click('forward');assert.equal(el('#status').textContent,finalStep);
click('stop');
assert.equal(xp(),beforeTest);
goto('7-6');
assert.match(el('#palette').innerHTML,/data-i="\+"/);
click('tab','a');click('add','-');click('test');
assert.equal(saved()['dao-7-6'],3);
click('close');
goto('8-1');
assert.match(el('#palette').innerHTML,/Đến cờ/);
click('remove',0);click('add','T');click('add','R');click('out');
assert.equal(draft('dao-8-1').m,'T(R)');
run();assert.equal(saved()['dao-8-1'],3);
click('close');click('stop');
const earned=xp();
click('test');assert.equal(xp(),earned);click('close');
goto('8-3');click('test');click('inspect',0);
assert.match(el('#status').textContent,/nguyên ô/);
click('stop');
goto('8-6');click('hint');click('demo');click('test');
assert.equal(saved()['dao-8-6'],1);
assert.match(el('dialog').innerHTML,/Về lộ trình/);
click('close');
goto('6-1');click('add','+');click('run');
route('#xuong');assert.equal(tasks.size,0);
const before=xp();
click('paint');click('brush','*');click('tile',20);
assert.equal(draft('xuong').map[20],'*');
click('paint');for(const d of 'URURRU')click('add',d);
run();assert.equal(el('#status').className,'good');
assert.equal(xp(),before);
const reload=load(url,memory);reload.route('#xuong');
assert.match(reload.el('#count').innerHTML,/0\/2/);
assert.match(reload.el('#size').textContent,/6 \/ 48/);
reload.route('#bai-dao-6-1');
assert.match(reload.el('#size').textContent,/1 \/ 5/);
const copy=hs.env.HS.xuat(owner);
assert(copy.dl.codework);
const restored=hs.env.HS.nhap(copy).hoSo;
assert.equal(hs.env.HS.doc(restored.id,'codework',{})['dao-8-1'].m,'T(R)');
assert.equal(hs.env.HS.doc(restored.id,'codework',{})['dao-8-6'].a,'+?L(LD:DL)');
assert.equal(hs.env.HS.doc(restored.id,'codework',{}).xuong.map,draft('xuong').map);
assert.equal(hs.env.HS.doc(restored.id,'bk.lap-trinh',{}).s['dao-1-1'],3);
const other=env.HS.them({ten:'Hai',lop:3});
env.HS.chon(other.id);
const second=load(url,memory);
assert.match(second.el('main').innerHTML,/0\/48 bài/);
assert.equal(second.env.OLI.trangThai().xp,0);
assert.equal(second.env.HS.doc(other.id,'codework',null),null);
// Thử hết 12 bài mới trong giao diện với cùng một hồ sơ, không ảnh hưởng hồ sơ cũ.
const solve=load(url),attempt=act=>solve.click('document',{act});
for(const l of lessons.slice(36)){
  solve.route('#bai-'+l.id);
  assert.doesNotMatch(solve.el('main').innerHTML,/undefined|NaN/);
  assert.equal(solve.el('#maps').innerHTML.match(/data-act="map"/g).length,3);
  assert.equal(solve.el('#palette').innerHTML.includes('data-i="T"'),l.u===7);
  assert.match(solve.el('#actions').innerHTML,/Thử nhanh/);
  attempt('hint');attempt('demo');attempt('test');
  assert.equal(solve.el('#status').className,'good',l.id);
  assert.match(solve.el('dialog').innerHTML,/Đến đích rồi!/);
  attempt('close');
}
solve.route('#lo-trinh');
assert.match(solve.el('main').innerHTML,/12\/48 bài/);
console.log('OK · 48 bài · 85 bản đồ · chạy từng bước, xem lại lỗi, thử nhanh, lặp đến cờ, điểm, xưởng, hồ sơ và sao lưu');
