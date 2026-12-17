// Chạy sau build-chess.cjs. Tách kết quả đấu xếp hạng khỏi bài và ván tập.
'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm');
const {load,read}=require('./fixture-oli.cjs');
function open(memory=new Map()){
  const {env,route,el,click}=load('co-vua/index.html',memory);
  el('.squares').append=()=>{};
  env.setTimeout=f=>f();
  for(const [,src] of read('co-vua/index.html').matchAll(/<script defer src="([^"]+)"/g)){
    vm.runInContext(read('co-vua/'+src),env,{filename:src});
  }
  const act=action=>click('document',{action});
  const play=m=>{
    for(const square of [m.slice(0,2),m.slice(2,4)])click('.squares',{square});
  };
  const id=env.OliCourse.owner,E=env.OliElo, state=()=>E.read(id);
  const replies=(...moves)=>env.OliOpponent=p=>{
    const m=moves.shift();
    assert(env.OliRules.legal(p).includes(m),String(m));
    return m;
  };
  return {env,E,id,state,act,play,route,el,replies,click};
}
const memory=new Map();
const a=open(memory),{E,id,env,state}=a;
const fresh=state();
assert.equal(fresh.rating,1000);
assert.equal(E.change(fresh,2,1),20);
assert.equal(E.change(fresh,2,0),-20);
assert.equal(E.change(fresh,2,.5),0);
assert.equal(E.change({...fresh,w:5},2,1),12);
assert(E.change(fresh,3,1)>E.change(fresh,1,1));
assert(E.change(fresh,3,.5)>0);
assert.equal(E.change({...fresh,rating:100},3,0),0);
a.route('#elo');a.act('rated');
assert.doesNotMatch(a.el('#controls').innerHTML,/Gợi ý|Đi lại/);
const stale=state().active;
a.replies('e7e5');
a.play('f2f3');
assert.equal(state().active.moves.length,2);
assert.equal(E.commit(id,stale,'',0),null);
a.act('pause');
const b=open(memory);
b.route('#elo');
assert.match(b.el('#ratedOptions').innerHTML,/Tiếp tục/);
b.act('rated');b.replies('d8h4');b.play('g2g4');
assert.equal(state().rating,980);
assert.equal(state().l,1);
assert.equal(state().active,null);
assert.match(b.el('#controls').innerHTML,/1000 → 980/);
assert.equal(E.commit(id,stale,'',1),null);
// Đổi màu. Đen chiếu hết trên h4.
b.act('pause');b.replies('f2f3','g2g4');b.act('rated');
b.play('e7e5');b.play('d8h4');
assert.equal(state().w,1);
assert.match(b.el('#controls').innerHTML,/Em thắng/);
// Lặp vị trí, yêu cầu hòa sau lần thứ ba.
b.act('pause');b.act('rated');b.act('claim');
assert(state().active);
b.replies('g8f6','f6g8','g8f6','f6g8');
for(const m of ['g1f3','f3g1','g1f3','f3g1'])b.play(m);
assert.match(b.el('#controls').innerHTML,/Yêu cầu hòa/);
b.act('claim');assert.equal(state().d,1);
// Đấu tập, trợ giúp và tiến độ không chạm vào điểm.
const prior=JSON.stringify(state());
b.route('#dau-tap');b.click('document',{option:'local',value:'true'});b.act('start');
for(const m of ['f2f3','e7e5','g2g4','d8h4'])b.play(m);
assert.equal(JSON.stringify(state()),prior);
b.route('#elo');b.replies('e2e4');b.act('rated');b.act('resign');b.act('close');
assert.equal(state().l,1);
b.act('resign');b.act('confirmLoss');
assert.equal(state().l,2);
assert.equal(E.total(state()),4);
const original=state().rating;
const active=E.open(id,2,'w');
const other=env.HS.them({ten:'B'}).id;
env.HS.chon(other);
assert.equal(E.commit(id,active,'',1),null);
assert.equal(E.read(other).rating,1000);
assert.equal(E.read(other).active,null);
const backup=env.HS.xuat(id),copy=env.HS.nhap(backup);
assert(!copy.loi);
assert.equal(E.read(copy.hoSo.id).rating,original);
assert.equal(E.read(copy.hoSo.id).log.length,4);
assert.equal(E.read(copy.hoSo.id).active,null);
for(let i=0;i<35;i++)E.commit(other,E.open(other,2,'b'),'',i%2);
assert.equal(E.read(other).log.length,30);
assert.equal(E.total(E.read(other)),35);
console.log('OK · Elo · thắng, thua, hòa, xin thua, đấu tập, tải lại, thẻ cũ, đổi hồ sơ và sao lưu');
