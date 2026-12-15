// in danh sách tệp của một thư mục đã đóng gói, đúng dạng tham số "files" của công cụ xuất bản
const fs=require('fs'),path=require('path');const dir=path.resolve(process.argv[2]);const out=[];
(function walk(d){for(const f of fs.readdirSync(d).sort()){const p=path.join(d,f),s=fs.statSync(p);if(s.isDirectory())walk(p);else out.push({as:path.relative(dir,p).split(path.sep).join('/'),path:p})}})(dir);
const only=process.argv[3];console.log(JSON.stringify(only?out.filter(x=>new RegExp(only).test(x.as)):out));
