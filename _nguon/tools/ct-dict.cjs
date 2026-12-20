// node _nguon/tools/ct-dict.cjs <tệp danh sách từ tiếng Việt, mỗi dòng một từ>
// Đối chiếu kho chính tả với một danh sách từ ở ngoài kho mã (ví dụ Viet74K của duyet/vietnamese-wordlist).
// Cách viết đúng nên có trong danh sách; cách viết sai mà cũng có trong danh sách là LỖI vì khi đó nó là một từ có nghĩa.
// Mục là câu hoặc cụm «từ chỉ loại + tên» không tra được nguyên cụm thì được liệt kê để người soạn tự đọc lại.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const file=process.argv[2];
if(!file){console.error('Thiếu đường dẫn tới danh sách từ.');process.exit(2)}
const words=new Set(fs.readFileSync(file,'utf8').split(/\r?\n/).map(w=>w.trim().toLowerCase().normalize('NFC')).filter(Boolean));
const env={};env.window=env;vm.createContext(env);
for(const f of ['gen-mr.js','gen-mr-ct.js'])vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../shared',f),'utf8'),env,{filename:f});
const {KHO,tach}=env.MRGen.CT;
const has=w=>words.has(w.toLowerCase().normalize('NFC'));
let total=0,exact=0;const bad=[],manual=[];
for(const [k,list] of Object.entries(KHO))for(const s of list){
  const x=tach(s),sentence=/[.!?]$/.test(x.cuoi);
  total++;
  // Với câu, chỉ xét cụm hai tiếng chứa chỗ cần điền; cụm sai mà là một từ có nghĩa thì người soạn phải đọc lại câu.
  const around=form=>{
    const t=form.replace(/[.!?,]/g,'').split(' '),right=x.dung.replace(/[.!?,]/g,'').split(' ');
    const i=t.findIndex((w,j)=>w!==right[j]);
    return i<0?[]:[t.slice(i-1,i+1).join(' '),t.slice(i,i+2).join(' ')].filter(p=>p.includes(' '));
  };
  if(!sentence){
    if(has(x.dung))exact++;else manual.push(k+': '+x.dung);
    for(const w of x.sai)if(has(w))bad.push(k+': «'+w+'» (cách viết sai của «'+x.dung+'») có trong danh sách từ');
  }else for(const w of x.sai)for(const p of around(w))if(has(p))manual.push(k+': trong câu «'+x.dung+'», cụm sai «'+p+'» lại là một từ có nghĩa');
}
console.log('Kho chính tả: '+total+' mục · '+exact+' từ đúng có trong danh sách · '+manual.length+' mục cần người đọc lại · '+bad.length+' lỗi');
if(process.argv.includes('--chi-tiet'))console.log(manual.join('\n'));
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
