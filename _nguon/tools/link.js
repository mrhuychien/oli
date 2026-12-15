// ghi liên kết sau khi xuất bản: node tools/link.js <khoá> <url> <slug> <version>  (hoặc: node tools/link.js <khoá> - - <version> để chỉ đổi version)
const fs=require('fs'),F='/home/claude/bk/work/links.json',L=JSON.parse(fs.readFileSync(F,'utf8'));
const a=process.argv.slice(2);for(let i=0;i+3<a.length+0&&i<a.length;i+=4){const [k,url,slug,ver]=a.slice(i,i+4);if(url!=='-')L[k]=url;L['_'+k]=Object.assign(L['_'+k]||{},slug!=='-'?{slug}:{},{version:ver})}
fs.writeFileSync(F,JSON.stringify(L,null,1));console.log(Object.keys(L).filter(k=>k[0]!=='_').length+' liên kết');
