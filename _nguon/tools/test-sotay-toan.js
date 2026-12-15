// Kiểm tra dữ liệu sổ tay Toán: mọi bài đều sinh được thẻ và đủ câu luyện tập, không lỗi
const fs=require('fs'),vm=require('vm');const SH='/home/claude/bk/work/shared',DATA='/home/claude/bk/work/data';
for(const g of [1,2]){
  const G=require(SH+'/gen-toan.js');const win={BKGen:G,BKVis:{draw:v=>{if(!v||!v.k)throw new Error('hình thiếu k');return '<svg/>'}}};
  const ctx=vm.createContext({window:win,console});
  vm.runInContext(fs.readFileSync(SH+'/sotay-toan.js','utf8')+'\nvar SOTAY_TOAN=window.SOTAY_TOAN;\n'+fs.readFileSync(DATA+'/toan'+g+'.js','utf8'),ctx);
  const S=win.SOTAY;let nb=0,err=0,ids=[];const nq=S.nq;
  S.cd.forEach(c=>c.bai.forEach(b=>{nb++;ids.push(b.id);
    try{for(let i=0;i<25;i++){const cs=S.cards(b);if(cs.length<2)throw new Error('ít thẻ: '+cs.length);cs.forEach(x=>{if(/undefined|NaN/.test((x.t||'')+(x.d||'')))throw new Error('thẻ hỏng: '+x.d)});
      const qs=S.luyen(b,nq);if(qs.length<nq)throw new Error('thiếu câu: '+qs.length+'/'+nq);
      qs.forEach(q=>{if(q.opts.length<2||new Set(q.opts.map(String)).size!==q.opts.length)throw new Error('đáp án hỏng: '+q.q+' '+JSON.stringify(q.opts));if(/undefined|NaN/.test(q.q+q.ex+q.opts.join()))throw new Error('câu hỏng: '+q.q)})}}
    catch(e){err++;console.log('  LỖI bài '+b.id+' ('+b.ten+'): '+e.message)}}));
  const seq=ids.every((x,i)=>x===i+1);
  console.log('Toán '+g+': '+S.cd.length+' chủ đề, '+nb+' bài, số bài liên tục: '+seq+', lỗi: '+err);
}
