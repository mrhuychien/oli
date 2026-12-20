// node _nguon/tools/build-studio.cjs [thư mục bản gộp]
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const src = path.resolve(__dirname,'../gop/xuong');
const root = path.resolve(process.argv[2] || path.join(__dirname,'../../Ban-gop'));
const out = path.join(root,'xuong');
const catalog = {window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'hs-data.js'),'utf8'),catalog);
// Sổ mở rộng chưa có tệp tình huống (ví dụ Chính tả) thì chưa có lối vào xưởng.
const subjects = catalog.window.HS_SACH.filter(s=>s.n==='mo-rong' && fs.existsSync(path.join(src,s.k.replace(/^sotay-/,'')+'.js')));
const books = {}, b = [], ids = new Set(), questions = new Set();
const files = ['index.html','studio.js','studio.css','model.js','bridge.js','materials.js'];
const pages = new Map();
const words = v=>typeof v==='string' && v.trim().length>0;
const unique = a=>a.every(words)&&new Set(a.map(s=>s.trim().toLowerCase())).size===a.length;
assert.equal(subjects.length,9);
for(const s of subjects){
  const key = s.k.replace(/^sotay-/,'');
  const file = key+'.js';
  files.push(file);
  const add = (name,missions)=>{
    assert.equal(name,key);
    assert(!books[key]);
    assert.equal(missions.length,6);
    books[key]={name:s.t.replace(/^Sổ tay /,''),lessons:[]};
    for(const m of missions){
      const id = key+'-'+m.id;
      assert.match(id,/^[a-z0-9-]{1,20}$/,id);
      assert(!ids.has(id),id);
      ids.add(id);
      const ref = s.b.find(x=>x[0]===m.base && !x[2]);
      assert(ref,id+' · bài gốc '+m.base);
      assert([m.title,m.skill,m.story,m.task,...m.check].every(words),id);
      assert.equal(m.check.length,2,id);
      assert.equal(m.steps.length,3,id);
      assert(new Set(m.steps.map(p=>p.type)).size>=2,id);
      if(m.audio)assert(m.audio.every(words),id);
      if(m.table)assert(m.table.length>=2 && m.table.every(row=>row.length===m.table[0].length && row.every(words)),id);
      for(const p of m.steps){
        const label = id+' · '+p.q;
        assert([p.q,p.why,p.hint].every(words),label);
        assert(!questions.has(m.story+p.q),label);
        questions.add(m.story+p.q);
        const a = p.items;
        switch(p.type){
          case 'number': assert(Number.isSafeInteger(p.answer)&&p.answer>=0&&words(p.unit),label);break;
          case 'choice': assert(unique(a)&&a.length>=3&&a.length<=4,label);break;
          case 'order': assert(unique(a)&&a.length>=3&&a.length<=5,label);break;
          case 'multi': assert(unique(a)&&a.length>=4&&a.length<=6&&Number.isInteger(p.count)&&p.count>1&&p.count<a.length,label);break;
          case 'match': assert(a.length>=3&&a.length<=4&&a.every(x=>x.length===2)&&[0,1].every(i=>unique(a.map(x=>x[i]))),label);break;
          default: throw Error(label);
        }
      }
      books[key].lessons.push({id,title:m.title,base:m.base,ref:ref[1]});
      b.push([id,m.title,0]);
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(src,file),'utf8'),{window:{OliStudio:{add}}},{filename:file});
  assert(books[key],key);
  const page = path.join(root,s.u);
  const html = fs.readFileSync(page,'utf8');
  const hook = '<script src="sotay.js"></script>';
  const bridge = '\n<script src="../xuong/book.js"></script>\n<script src="../xuong/bridge.js"></script>';
  assert(html.includes(hook),s.u);
  pages.set(page,html.replace(bridge,'').replace(hook,hook+bridge));
}
const book={k:'xuong',t:'Xưởng thực hành',n:'mo-rong',u:'xuong/index.html',m:'#00876f',b,books};
fs.mkdirSync(out,{recursive:true});
for(const file of files){
  const data=fs.readFileSync(path.join(src,file),'utf8');
  assert(!/https?:\/\//.test(data),file);
  fs.writeFileSync(path.join(out,file),data);
}
fs.writeFileSync(path.join(out,'book.js'),'// Sinh bằng build-studio.cjs\nwindow.OliStudioBook='+JSON.stringify(book,null,1)+';\n');
for(const [page,html] of pages)fs.writeFileSync(page,html);
for(const file of ['index.html','ho-so.html','home.js']){
  fs.copyFileSync(path.join(src,'..',file),path.join(root,file));
}
console.log(`Xưởng thực hành · ${subjects.length} môn · ${b.length} tình huống · ${questions.size} bước`);
