// node _nguon/tools/build-times.cjs [thư-mục-bản-gộp]
// Tự giải lại mọi đề của Bảng cửu chương rồi chép khóa học sang bản gộp.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=path.resolve(__dirname,'../gop/cuu-chuong');
const out=path.resolve(process.argv[2]||path.join(__dirname,'../../Ban-gop'),'cuu-chuong');
const T=require(src+'/core.js');
const {lessons,units}=T;
assert.equal(lessons.length,30);
assert.equal(new Set(lessons.map(l=>l.id)).size,30);
assert.deepEqual(units.flatMap(u=>u.rows),lessons);
let made=0;
for(const l of lessons){
  assert.match(l.id,/^[a-z0-9-]{1,20}$/);
  assert(l.title&&l.intro&&units[l.u].rows.includes(l),l.id);
  for(let seed=1;seed<=300;seed++){
    const qs=T.make(l,T.rng(seed));
    assert.equal(qs.length,10,l.id);
    for(const q of qs){
      // Tính lại bằng phép cộng lặp, không dùng lại phép nhân của bộ sinh.
      let sum=0;
      for(let i=0;i<q.k;i++)sum+=q.t;
      assert(l.tables.includes(q.t)&&q.k>=1&&q.k<=10,l.id);
      if(q.op==='x'){
        assert.equal(q.ans,sum);
        assert.deepEqual([q.a,q.b].sort(),[q.t,q.k].sort());
      }else{
        assert.equal(q.op,':');
        assert.deepEqual([q.a,q.b,q.ans],[sum,q.t,q.k]);
      }
      assert(T.explain(q).includes(String(q.ans)));
      made++;
    }
    const ks=qs.map(q=>q.k);
    if(l.kind==='hoc')assert.deepEqual(qs.map(q=>[q.a,q.b]),ks.map((_,i)=>[l.tables[0],i+1]));
    if(['hoc','thuoc','chia'].includes(l.kind))assert.deepEqual([...ks].sort((a,b)=>a-b),[1,2,3,4,5,6,7,8,9,10]);
    if(l.kind==='chia'||l.kind==='tongchia')assert(qs.every(q=>q.op===':'));
    if(l.kind==='tron'){
      for(const t of l.tables)assert.equal(qs.filter(q=>q.t===t).length,5);
      assert.equal(qs.filter(q=>q.op===':').length,3);
    }
    if(l.kind.startsWith('tong')){
      assert.equal(new Set(qs.map(q=>Math.min(q.t,q.k)+'·'+Math.max(q.t,q.k))).size,10);
      assert.equal(qs.filter(q=>q.t>=6&&q.k>=6).length,5);
    }
  }
}
assert.equal(T.cells().length,80);
fs.mkdirSync(out,{recursive:true});
for(const file of ['index.html','core.js','book.js','times.js','times.css']){
  const data=fs.readFileSync(path.join(src,file),'utf8');
  assert(!/https?:\/\//.test(data),file);
  fs.writeFileSync(path.join(out,file),data);
}
console.log('Bảng cửu chương · '+lessons.length+' bài · '+units.length+' chặng · '+made+' câu đã tự giải lại');
