// node _nguon/tools/build-garden.cjs [thư mục bản gộp]
const fs=require('node:fs'), path=require('node:path');
const src=path.resolve(__dirname,'../gop');
const out=path.resolve(process.argv[2] || path.join(__dirname,'../../Ban-gop'));
const copy=(source,target=source)=>fs.copyFileSync(path.join(src,source),path.join(out,target));
fs.mkdirSync(path.join(out,'vuon'),{recursive:true});
for (const file of ['legacy.js','memory.js','questions.js','special.js','art.js','art.css','garden.js','garden.css'])
  copy('vuon/'+file);
for (const file of ['index.html','home.js','home.css','ho-so.html']) copy(file);
copy('vuon/index.html','st/vuon.html');
copy('../shared/sotay.js','st/sotay.js');
