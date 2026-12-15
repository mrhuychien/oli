// Kiểm tra dữ liệu sổ tay Tiếng Việt: mỗi âm/vần có từ minh hoạ, mọi bài sinh được thẻ và đủ câu luyện tập
const fs=require('fs'),vm=require('vm');const SH='/home/claude/bk/work/shared',DATA='/home/claude/bk/work/data';
const which=process.argv[2]||'tv1',verbose=process.argv[3];
const win={};const ctx=vm.createContext({window:win,console,globalThis:win});
vm.runInContext(fs.readFileSync(SH+'/tv.js','utf8').replace("typeof window!=='undefined'?window:globalThis",'window')+'\nvar SOTAY_TV=window.SOTAY_TV;\n'+fs.readFileSync(DATA+'/'+which+'.js','utf8'),ctx);
const S=win.SOTAY,T=win.BKTV;let nb=0,err=0,warn=0;const ids=new Set();
if(verbose==='syl'){for(const w of ['giường','gì','quả','quyển','nghiêng','thuyền','yến','ươi','oăt','khuỷu','Việt','ệ','ngoặt','đĩa'])console.log(w,JSON.stringify(T.syl(w)));}
S.cd.forEach(c=>c.bai.forEach(b=>{nb++;if(ids.has(b.id)){err++;console.log('  TRÙNG id '+b.id)}ids.add(b.id);
  try{
    if(b.am){b.am.forEach(t=>{const ws=b.tu.filter(x=>T.has(x.w,t));if(!ws.length){err++;console.log('  bài '+b.id+': không có từ cho «'+t+'»')}else if(ws.length<2){warn++;if(verbose)console.log('  (bài '+b.id+': chỉ 1 từ cho «'+t+'»: '+ws[0].w+')')}});
      b.tu.forEach(x=>{if(!b.am.some(t=>T.has(x.w,t))){err++;console.log('  bài '+b.id+': từ «'+x.w+'» không chứa âm/vần nào của bài')}})}
    for(let i=0;i<40;i++){const cs=S.cards(b);if(!cs.length)throw new Error('không có thẻ');cs.forEach(x=>{if(/undefined|NaN|\[object/.test((x.t||'')+(x.d||'')+(x.more||'')+(x.big||'')))throw new Error('thẻ hỏng: '+(x.t||''))});
      const qs=S.luyen(b,S.nq);if(qs.length<Math.min(S.nq,6))throw new Error('thiếu câu: '+qs.length+'/'+S.nq);
      qs.forEach(q=>{if(/undefined|NaN|\[object/.test(q.q+(q.ex||'')+(q.opts||[]).join()+(q.words||[]).join()))throw new Error('câu hỏng: '+q.q);
        if(q.type==='mc'){if(q.opts.length<2||new Set(q.opts).size!==q.opts.length)throw new Error('đáp án hỏng: '+q.q+' '+JSON.stringify(q.opts))}})}
  }catch(e){err++;console.log('  LỖI bài '+b.id+' ('+b.ten+'): '+e.message)}}));
console.log(which+': '+S.cd.length+' đảo, '+nb+' bài, lỗi: '+err+', nhắc: '+warn);
if(verbose==='mau'){const b=S.cd[+process.argv[4]||0].bai[+process.argv[5]||0];console.log(b.ten);S.luyen(b,S.nq).forEach(q=>console.log(' -',q.type,q.q,q.opts?JSON.stringify(q.opts):(q.words||q.glyph),'|',q.ex||''))}
