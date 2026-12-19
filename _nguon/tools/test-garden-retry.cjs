// node _nguon/tools/test-garden-retry.cjs
const assert = require('node:assert/strict');
const {load,read} = require('./fixture-oli.cjs');
const fs = require('node:fs');
const path = require('node:path');

assert.equal(read('st/sotay.js'), read('../_nguon/shared/sotay.js'));
const books = fs.readdirSync(path.resolve(__dirname,'../../Ban-gop/st'))
  .filter(f=>f.endsWith('.html') && read('st/'+f).includes('src="sotay.js"'));
assert.ok(books.length >= 34);
for(const file of books) {
  const memory = new Map();
  const {env,el,click,route}=load('st/'+file,memory);
  const book=env.SOTAY, lesson=book.cd[0].bai[0];
  let generated=0,answered=0;
  const credit=env.OLI.cau;
  env.OLI.cau=ok=>{answered++;credit(ok)};
  book.luyen=()=>{
    generated++;
    return [
      {q:'Một cộng hai?',opts:['3','4']},
      {q:'Hai lớn hơn ba?',opts:['Đúng','Sai'],ans:1,keep:true,ex:'Hai bé hơn ba.'},
      {q:'Xếp câu',type:'order',words:['Em','học'],end:'.'},
      {q:'Tập viết',type:'trace',glyph:'A'}
    ];
  };
  const act=(act,i)=>click('#st-main',{act,i,k:i});
  const html=()=>el('#st-main').innerHTML;
  function choose(word) {
    const order=html().includes('id="st-bank"');
    const choices=order
      ? [...el('#st-bank').innerHTML.matchAll(/data-k="(\d+)">([^<]+)<\/button>/g)]
      : [...html().matchAll(/data-i="(\d+)"><span class="L">.<\/span><span class="T">([^<]+)<\/span>/g)];
    const target=choices.find(c=>c[2]===word);
    assert.ok(target,'Thiếu lựa chọn '+word+' / '+file);
    act(order?'chip':'opt',target[1]);
  }
  route('#bai-'+lesson.id);
  act('luyen');
  choose('3');act('nextq');
  choose('Đúng');act('nextq');
  const pen=el('canvas');
  pen.getContext=()=>({beginPath(){},arc(){},fill(){},moveTo(){},lineTo(){},stroke(){}});
  choose('học');choose('Em');act('nextq');
  act('nextq');
  assert.match(html(),/Tập viết/);
  act('traced');
  assert.match(el('#st-fb').innerHTML,/tô theo/);
  pen.onpointerdown({clientX:0,clientY:0,preventDefault(){}});
  pen.onpointermove({clientX:100,clientY:20,preventDefault(){}});
  act('traced');act('nextq');
  assert.match(html(),/Luyện lại 2 câu sai/);
  assert.match(html(),/Đúng <b>2\/4/);
  assert.ok(html().includes('href="vuon.html#bai-'+book.key+'~'+lesson.id+'"'));
  const prior=[...memory], questions=answered, calls=generated;
  act('nextq');
  act('retry');
  const seen=[];
  for(let i=0;i<2;i++){
    assert.ok(html().includes('Luyện lại · Câu '+(i+1)+'/2'));
    if(html().includes('Xếp câu')) {
      seen.push('order');
      choose('Em'); choose('học');
      assert.match(el('#st-fb').innerHTML,/st-fb ok/);
    } else {
      seen.push('mc');
      choose('Đúng');
      assert.match(el('#st-fb').innerHTML,/Hai bé hơn ba/);
    }
    act('nextq');
  }
  assert.deepEqual(seen.sort(),['mc','order']);
  assert.match(html(),/Luyện lại 1 câu sai/);
  act('retry');
  choose('Sai');act('nextq');
  assert.match(html(),/Đúng <b>1\/1/);
  assert.doesNotMatch(html(),/data-act="retry"|class="sao"/);
  assert.equal(answered,questions);
  assert.equal(generated,calls);
  assert.deepEqual([...memory],prior);
  book.luyen=()=>[{q:'Một cộng hai?',opts:['3','4']}];
  act('again');choose('3');act('nextq');
  assert.match(html(),/aria-label="3 sao"/);
  assert.doesNotMatch(html(),/data-act="retry"/);
  assert.equal(env.HS.doc(env.HS.dang().id,'nk',[]).length,2);
  env.OLI_TRANG=undefined;
  act('again');choose('4');act('nextq');
  assert.doesNotMatch(html(),/vuon\.html|data-act="retry"/);
}
console.log('OK · '+books.length+' sổ tay · Luyện lại đúng câu sai · Sao, điểm và nhật ký giữ nguyên');
