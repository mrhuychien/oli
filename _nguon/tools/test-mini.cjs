// node _nguon/tools/test-mini.cjs
const assert = require('node:assert/strict');
const {load,read} = require('./fixture-oli.cjs');
const mini = require('../shared/mini.js');
const home=load('index.html');
const {HS_SACH}=home.env;
const tally = {race:0,reveal:0,train:0,pairs:0};
const valid=html=>assert.doesNotMatch(html,/\bundefined\b|\bNaN\b|\[object Object\]/);
const send=(g,a,i)=>assert.ok(mini.turn(g,a,i),g.mode+' / '+a+' / '+i);

function solve(g) {
  valid(mini.playView(g));
  if(g.mode==='pairs') {
    const cards=g.cards;
    const first=cards.findIndex(x=>x.en);
    const wrong=cards.findIndex(x=>!x.en && x.pair!==cards[first].pair);
    send(g,'flip',first);
    assert.equal(mini.turn(g,'flip',first),false);
    send(g,'flip',wrong);
    assert.equal(g.hits,0);assert.equal(mini.turn(g,'flip',wrong),false);
    send(g,'hide');
    for(const [i,c] of cards.entries()) if(c.en){
      send(g,'flip',i);
      send(g,'flip',cards.findIndex(o=>!o.en&&o.pair===c.pair));
    }
    assert.equal(g.turns,1+g.total);
  }else{
    for (const q of g.rounds) {
      assert.ok(q.answer);
      assert.ok(q.order||q.choices.includes(q.answer));
      if(g.mode==='race')send(g,'answer',q.choices.indexOf(q.answer));
      if(g.mode==='reveal')send(g,'decide',Number(q.claim===q.answer));
      if(g.mode==='train') {
        const t=q.train;
        assert.equal(t.pieces.join(t.sep)+t.end,q.answer);
        send(g,'add',0);assert.equal(mini.turn(g,'add',0),false);send(g,'remove',0);
        send(g,'hint');
        for (let j=t.put.length;j<t.pieces.length;j++) {
          const index=t.pool.findIndex((x,k)=>x===t.pieces[j]&&!t.put.includes(k));
          assert.notEqual(index,-1);send(g,'add',index);
        }
        send(g,'check');
      }
      valid(mini.playView(g));assert.ok(g.feedback.ok);
      assert.equal(mini.turn(g,'answer',0),false);
      send(g,'next');
    }
    if(g.mode==='reveal'){
      assert.ok(g.guessing);valid(mini.playView(g));
      for(let i=0;!g.done&&i<4;i++)send(g,'guess',i);
    }
  }
  assert.ok(g.done);
  assert.equal(g.total,g.hits);
  assert.equal(mini.turn(g,'next'),false);
  valid(mini.summary(g,{xp:3}));
  tally[g.mode]++;
}
for(const s of HS_SACH){
  const {env,el,route}=load(s.u), D=env.SOTAY;
  for(const lesson of D.cd.flatMap(c=>c.bai)){
    route('#bai-'+lesson.id);
    assert.match(el('#st-main').innerHTML,/data-act="games"/);
    const modes=D.lang==='en'?['race','reveal','train','pairs']:['race','reveal','train'];
    for(const mode of modes){
      const g=mini.make(D,lesson,mode);
      assert.ok(g,D.key+' / '+lesson.id+' / '+mode);
      solve(g);
    }
  }
}
for(let i=1;i<=5;i++){
  home.route('#lop-'+i);home.route('#phong-choi');
  assert.ok(home.el('#main').innerHTML.includes('st/ta'+i+'.html#choi-1-pairs'));
  for(const s of HS_SACH.filter(s=>s.n==='lop-'+i||['chung','mo-rong'].includes(s.n))){
    home.env.document.change({target:{id:'mg-book',value:s.k}});
    const last=s.b.at(-1)[0];
    home.env.document.change({target:{id:'mg-lesson',value:String(last)}});
    const html=home.el('#mg-launch').innerHTML;
    for(const mode of ['race','reveal','train'])assert.ok(html.includes(s.u+'#choi-'+last+'-'+mode));
    assert.equal(html.includes('-pairs"'),/^st\/(ta[1-5]|phon)\.html$/.test(s.u));
  }
}
const book=load('st/toan1.html'), env=book.env;
const sample={luyen:()=>[{q:'3 < 4?',keep:true,opts:['Đúng','Sai'],ans:0},{q:'4 < 3?',keep:true,opts:['Đúng','Sai'],ans:1}]};
const race=mini.make(sample,{},'race');
for(const q of race.rounds){send(race,'answer',q.choices.indexOf('Đúng'));send(race,'next')}
assert.equal(race.hits,1);
assert.match(mini.summary(race,null),/4 &lt; 3/);
const first=env.HS.dang().id, xp=env.OLI.trangThai().xp;
assert.equal(env.OLI.mini().xp,3);
assert.equal(env.OLI.trangThai().xp,xp+3);
assert.equal(env.OLI.trangThai().day.n,0);
assert.deepEqual(Object.keys(env.OLI.trangThai().bai),[]);
assert.equal(env.HS.doc(first,'nk',[]).length,0);
const sibling=env.HS.them({ten:'Hai',lop:4});
env.HS.chon(sibling.id);assert.equal(env.OLI.trangThai().xp,0);
assert.equal(read('st/mini.js'),read('../_nguon/shared/mini.js'));
assert.equal(read('st/mini.css'),read('../_nguon/shared/mini.css'));
console.log('OK · '+HS_SACH.length+' sổ tay',tally,'· 5 lớp · 2 hồ sơ');
