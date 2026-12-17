// node _nguon/tools/build-code.cjs [thư-mục-bản-gộp]
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=path.resolve(__dirname,'../gop/lap-trinh');
const out=path.resolve(process.argv[2]||path.join(__dirname,'../../Ban-gop'),'lap-trinh');
const M=require(src+'/engine.js');
require(src+'/missions.js');
const {lessons,units}=OliCoding;
const maps=new Set(),ids=new Set();
assert.equal(lessons.length,units.length*6);
for(const l of lessons){
  assert(!ids.has(l.id)&&l.hint&&l.why&&l.intro,l.id);
  ids.add(l.id);
  for(const map of l.maps){
    assert(!maps.has(map)&&M.grid(map)&&map.includes('*'),l.id);
    maps.add(map);
  }
  const parse=([m,a])=>({m:M.parse(m),a:M.parse(a)});
  const demo=parse(l.demo);
  assert.deepEqual([M.encode(demo.m),M.encode(demo.a)],l.demo);
  assert(M.grade(l,demo).ok,'Bài mẫu bị kẹt ở '+l.id);
  assert(M.check(parse(l.start))&&!M.grade(l,parse(l.start)).ok,'Kiểm tra lại đề '+l.id);
}
fs.mkdirSync(out,{recursive:true});
for(const file of ['index.html','bot.svg','book.js','engine.js','lab.js','missions.js','lab.css']){
  fs.copyFileSync(path.join(src,file),path.join(out,file));
}
console.log('Tư duy lập trình · '+lessons.length+' bài · '+maps.size+' bản đồ');
