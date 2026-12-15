// Kiểm tra dữ liệu sổ tay Tiếng Anh: node tools/test-en.js ta3 [ta4 …]
const fs=require('fs'),vm=require('vm'),R='/home/claude/bk/work/';
for(const k of process.argv.slice(2)){
  const w={BKTTS:{has:()=>true}};w.window=w;vm.createContext(w);
  vm.runInContext(fs.readFileSync(R+'shared/sotay-en.js','utf8'),w);vm.runInContext(fs.readFileSync(R+'data/'+k+'.js','utf8'),w);
  const S=w.SOTAY,loi=[],E=(b,m)=>loi.push((b?b.so+' ':'')+m);let nb=0,nt=0,nq=0,min=99,tags={};
  S.cd.forEach(c=>c.bai.forEach(b=>{nb++;
    if(!b.on){if(b.tu.length<3)E(b,'ít từ: '+b.tu.length);if(b.mau.length<3)E(b,'ít mẫu câu');
      b.tu.forEach(t=>{nt++;if(!t.w||!t.v)E(b,'từ thiếu nghĩa: '+JSON.stringify(t));if(/[|,]/.test(t.w+t.v+t.e))E(b,'từ chứa dấu phân cách: '+t.w);if(t.w!==t.w.trim()||t.v!==t.v.trim())E(b,'thừa khoảng trắng: '+t.w)});
      const seen={};b.tu.forEach(t=>{const key=t.w.toLowerCase();if(seen[key])E(b,'trùng từ '+t.w);seen[key]=1});
      b.mau.forEach(m=>{if(m.length!==2||!m[0]||!m[1])E(b,'mẫu câu hỏng');if(!/[.!?]$/.test(m[0]))E(b,'câu thiếu dấu kết: '+m[0])})}
    const cs=S.cards(b);if(!cs.length)E(b,'không có thẻ');cs.forEach(c=>{if(/undefined|NaN/.test(JSON.stringify(c)))E(b,'thẻ có undefined')});
    for(let r=0;r<40;r++){const qs=S.luyen(b,S.nq);min=Math.min(min,qs.length);if(qs.length<S.nq)E(b,'thiếu câu: '+qs.length+'/'+S.nq);
      qs.forEach(q=>{nq++;tags[q.tag]=(tags[q.tag]||0)+1;if(/undefined|NaN/.test(JSON.stringify(q)))E(b,'câu có undefined');
        if(q.type==='mc'){if(q.opts.length<3||q.opts.length>4)E(b,'số lựa chọn '+q.opts.length+': '+q.q);if(new Set(q.opts.map(x=>x.toLowerCase())).size!==q.opts.length)E(b,'lựa chọn trùng: '+q.q+' '+q.opts.join('/'))}
        else if(q.type==='order'){if(q.words.length<3)E(b,'xếp câu quá ngắn')}else E(b,'kiểu lạ '+q.type)})}}));
  const u=[...new Set(loi)];console.log(k+': '+S.cd.length+' đảo, '+nb+' mục, '+nt+' từ, '+nq+' câu thử (ít nhất '+min+'/lượt), lỗi: '+u.length+'  '+JSON.stringify(tags));u.slice(0,12).forEach(x=>console.log('  ! '+x));
}
