// Kiểm tra dữ liệu sổ tay môn kiến thức (sotay-kt.js) và Tiếng Anh (sotay-en.js)
const fs=require('fs'),vm=require('vm');const SH='/home/claude/bk/work/shared',DATA='/home/claude/bk/work/data';
const APPS=require(DATA+'/apps.js');
const which=process.argv.slice(2).length?process.argv.slice(2):Object.keys(APPS).filter(k=>['kt','en'].includes(APPS[k].mon)&&fs.existsSync(DATA+'/'+APPS[k].data));
let bad=0;
for(const k of which){const a=APPS[k],win={BKTTS:{has:()=>true}};const ctx=vm.createContext({window:win,console});
  const glue=a.mon==='en'?'sotay-en.js':'sotay-kt.js',fn=a.mon==='en'?'SOTAY_EN':'SOTAY_KT';
  vm.runInContext(fs.readFileSync(SH+'/'+glue,'utf8')+'\nvar '+fn+'=window.'+fn+',BKTTS=window.BKTTS;\n'+fs.readFileSync(DATA+'/'+a.data,'utf8'),ctx);
  const S=win.SOTAY;let nb=0,err=0,nq=0,nc=0;const ids=new Set(),isl=new Set();
  S.cd.forEach(c=>{isl.add(c.isl);c.bai.forEach(b=>{nb++;if(ids.has(b.id)){err++;console.log('  TRÙNG id '+b.id)}ids.add(b.id);
    try{
      if(a.mon==='kt'){const pool=S._pool(b);nq+=b.on?0:pool.length;if(pool.length<(b.on?6:5))throw new Error('ít câu hỏi: '+pool.length);
        pool.forEach(it=>{if(it[0]==='+'||it[0]==='-'){if(!it[1]||it.length>3)throw new Error('câu đúng/sai hỏng: '+JSON.stringify(it))}
          else{const o=it.slice(1).filter(x=>String(x).charAt(0)!=='=');if(o.length<2||o.length>4||new Set(o).size!==o.length)throw new Error('đáp án hỏng: '+it[0]);if(!/[?:…]$/.test(it[0].trim()))throw new Error('câu hỏi thiếu dấu kết: '+it[0])}})}
      for(let i=0;i<12;i++){const cs=S.cards(b);if(!cs.length)throw new Error('không có thẻ');nc+=i?0:cs.length;cs.forEach(x=>{if(/undefined|NaN|\[object/.test((x.t||'')+(x.d||'')+(x.more||'')+(x.vis||'')))throw new Error('thẻ hỏng: '+x.t)});
        const qs=S.luyen(b,S.nq);if(qs.length<Math.min(S.nq,5))throw new Error('thiếu câu luyện: '+qs.length);
        qs.forEach(q=>{if(/undefined|NaN|\[object/.test(q.q+(q.ex||'')+(q.opts||[]).join()+(q.words||[]).join()))throw new Error('câu hỏng: '+q.q);if(q.type==='mc'&&(q.opts.length<2||new Set(q.opts).size!==q.opts.length))throw new Error('đáp án trùng: '+q.q+' '+JSON.stringify(q.opts))})}
    }catch(e){err++;console.log('  LỖI '+k+' bài '+b.id+' ('+b.ten+'): '+e.message)}})});
  bad+=err;console.log(k+': '+S.cd.length+' đảo, '+nb+' bài, '+nc+' thẻ, '+nq+' câu soạn sẵn, lỗi: '+err);
  if(process.env.MAU){const b=S.cd[0].bai[+process.env.MAU||0];console.log(b.ten);S.luyen(b,S.nq).forEach(q=>console.log(' -',q.q,q.opts?JSON.stringify(q.opts):q.words.join(' / '),q.en?'[en:'+q.en+']':''))}
}
process.exit(bad?1:0);
