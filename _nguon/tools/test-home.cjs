// node _nguon/tools/test-home.cjs
// Kiểm thử dữ liệu, điều hướng và HTML sinh ra. Không giả lập bố cục của trình duyệt.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../../Ban-gop');
const read = file => fs.readFileSync(path.resolve(root,file),'utf8');

function load(file, memory = new Map()) {
  class Storage {
    getItem(k) {return memory.get(k) ?? null}
    setItem(k,v) {memory.set(k,String(v))}
    removeItem(k) {memory.delete(k)}
    get length() {return memory.size}
    key(i) {return [...memory.keys()][i]}
  }
  const nodes = new Map();
  function el(selector) {
    if(nodes.has(selector)) return nodes.get(selector);
    const node = {
      style:{}, dataset:{}, classList:{toggle(){},add(){},contains(){return false}},
      contains:()=>true, setAttribute(k,v){this[k]=v}, addEventListener(k,fn){this[k]=fn},
      querySelector:el, querySelectorAll:()=>[], prepend(){}, scrollIntoView(){},
      getBoundingClientRect:()=>({width:370,height:180}), getContext:()=>({}),
      showModal(){this.open=true}, close(){this.open=false}, focus(){}
    };
    nodes.set(selector,node);
    return node;
  }
  const document = Object.assign(el('document'),{body:el('body'),getElementById:id=>el('#'+id),createElement:el});
  const env = {
    Storage, localStorage:new Storage(), document, location:{hash:'',pathname:'/',search:''},
    history:{replaceState(_state,_title,url) {env.location.hash=new URL(url,'https://oli.test').hash}},
    setTimeout(){},clearTimeout(){},scrollTo(){},addEventListener(name,fn){env[name]=fn}
  };
  env.window=env;
  vm.createContext(env);
  for(const [,src,inline] of read(file).matchAll(/<script(?: src="([^"]+)")?[^>]*>([\s\S]*?)<\/script>/g)) {
    if(inline.includes('claude.ai')) continue;
    const script = src?path.join(path.dirname(file),src):file;
    vm.runInContext(src?read(script):inline,env,{filename:script});
  }
  const click = (node,dataset) => el(node).click({target:{closest:()=>({dataset,closest:()=>null,classList:{contains:()=>false}})}});
  const route = hash=>{env.location.hash=hash;env.hashchange()};
  return {env,el,click,route};
}

const memory = new Map();
const {env,el,route,click}=load('index.html',memory);
const hrefs = () => [...el('#main').innerHTML.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
const all = new Set();
for(const key of ['lop-1','lop-2','lop-3','lop-4','lop-5','mo-rong','phong-choi']) {
  route('#'+key);
  const urls=hrefs().slice(1);
  const d=env.DAO[key];
  const expected=key==='phong-choi' ? Object.values(env.GAMES) :
    d.so.concat(key==='mo-rong'?[]:[...env.CHUNG,env.GAMES[d.choi[0]]]);
  assert.deepEqual(urls.sort(),Array.from(expected,b=>b.u).sort(),key);
  assert.doesNotMatch(el('#main').innerHTML,/undefined|NaN|href="https?:/);
  urls.forEach(u=>all.add(u.split('#')[0]));
}
assert.equal(all.size,51);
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
