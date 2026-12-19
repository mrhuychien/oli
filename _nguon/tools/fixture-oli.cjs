// Chạy các script trong trang bằng mô hình DOM tối giản.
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
    setTimeout(){},clearTimeout(){},scrollTo(){},addEventListener(name,fn){
      const prev=env[name];
      env[name]=prev?(...args)=>{prev(...args);fn(...args)}:fn;
    }
  };
  env.window=env;
  vm.createContext(env);
  for(const [,src,inline] of read(file).matchAll(/<script(?: src="([^"]+)")?[^>]*>([\s\S]*?)<\/script>/g)) {
    if(file!=='ho-so.html'&&inline.includes('claude.ai')) continue;
    const script = src?path.join(path.dirname(file),src):file;
    vm.runInContext(src?read(script):inline,env,{filename:script});
  }
  const click = (node,dataset) => el(node).click({target:{closest:()=>({dataset,closest:()=>null,classList:{contains:()=>false}})}});
  const route = hash=>{env.location.hash=hash;env.hashchange()};
  return {env,el,click,route};
}

module.exports = {load,read};
