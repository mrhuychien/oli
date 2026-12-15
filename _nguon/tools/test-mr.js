// Kiểm tra dữ liệu các sổ tay mở rộng (sotay-mr.js + gen-mr*.js): thẻ, câu soạn sẵn, bộ sinh được gọi, đủ câu cho mỗi lượt luyện
const fs=require('fs'),vm=require('vm');const SH='/home/claude/bk/work/shared',DATA='/home/claude/bk/work/data';
const APPS=require(DATA+'/apps.js');
const which=process.argv.slice(2).length?process.argv.slice(2):Object.keys(APPS).filter(k=>/^mr/.test(APPS[k].mon));
const hong=s=>/undefined|NaN|\[object|Infinity/.test(s);
let bad=0;
for(const k of which){const a=APPS[k],win={};const ctx=vm.createContext({window:win,console});
  for(const f of ['gen-mr.js'].concat({mrt:['gen-mr-toan.js'],mrm:['gen-mr-may.js'],mrtien:['gen-mr-tien.js'],mrkhoa:['gen-mr-khoa.js']}[a.mon]||[],['sotay-mr.js']))vm.runInContext(fs.readFileSync(SH+'/'+f,'utf8'),ctx,{filename:f});
  vm.runInContext('var SOTAY_MR=window.SOTAY_MR;\n'+fs.readFileSync(DATA+'/'+a.data,'utf8'),ctx,{filename:a.data});
  const S=win.SOTAY,G=win.MRGen;let nb=0,err=0,nh=0,nc=0,nOn=0;const ids=new Set(),dung=new Set(),all={};
  S.cd.forEach(c=>c.bai.forEach(b=>{all[b.id]=b}));
  S.cd.forEach(c=>{if(!/^t\dw\d\d$/.test(c.isl)){err++;console.log('  ảnh đảo lạ: '+c.isl)}
    c.bai.forEach(b=>{nb++;if(ids.has(b.id)){err++;console.log('  TRÙNG id '+b.id)}ids.add(b.id);
    try{
      if(b.on){nOn++;const rs=typeof b.on[0]==='number'?[b.on]:b.on;rs.forEach(r=>{for(let i=r[0];i<=r[1];i++)if(!all[i])throw new Error('ôn bài không có: '+i)});if(b.the.length||b.hoi.length||b.g.length)throw new Error('bài ôn không nên có nội dung riêng')}
      else{if(b.the.length<1)throw new Error('không có thẻ');if(!b.g.length&&b.hoi.length<S.nq)throw new Error('bài không có bộ sinh mà chỉ có '+b.hoi.length+' câu soạn sẵn');nh+=b.hoi.length}
      b.g.forEach(sp=>{if(!G.G[sp[0]])throw new Error('không có bộ sinh '+sp[0]);dung.add(sp[0])});
      b.the.forEach(t=>{if(!t[0]||!t[1]||!/^<p>/.test(t[1])||!/<\/p>$/.test(t[1]))throw new Error('thẻ hỏng: '+t[0]);if((t[1].match(/<b>/g)||[]).length!==(t[1].match(/<\/b>/g)||[]).length||(t[1].match(/<em>/g)||[]).length!==(t[1].match(/<\/em>/g)||[]).length||(t[1].match(/<p>/g)||[]).length!==(t[1].match(/<\/p>/g)||[]).length)throw new Error('thẻ HTML không cân: '+t[0])});
      b.hoi.forEach(it=>{
        if(it[0]==='+'||it[0]==='-'){if(!it[1]||it.length>3||(it[0]==='-'&&!it[2]))throw new Error('câu đúng/sai hỏng: '+JSON.stringify(it));if(!/[.!…»]$/.test(it[1].trim()))throw new Error('phát biểu thiếu dấu chấm: '+it[1])}
        else if(it[0]==='>'){if(!Array.isArray(it[2])||it[2].length<3||new Set(it[2]).size!==it[2].length||!/\.$/.test(it[1]))throw new Error('câu sắp xếp hỏng: '+it[1])}
        else{const o=it.slice(1).filter(x=>String(x).charAt(0)!=='=');if(o.length<3||o.length>4||new Set(o).size!==o.length)throw new Error('đáp án hỏng: '+it[0]);if(!/[?:…]$/.test(it[0].trim()))throw new Error('câu hỏi thiếu dấu kết: '+it[0])}});
      for(let i=0;i<40;i++){const cs=S.cards(b);if(!cs.length)throw new Error('không dựng được thẻ');nc+=i?0:cs.length;
        cs.forEach(x=>{if(hong((x.t||'')+(x.d||'')+(x.vis||'')+(x.say||'')))throw new Error('thẻ có undefined/NaN: '+x.t)});
        const qs=S.luyen(b,S.nq);if(qs.length!==S.nq)throw new Error('lượt luyện có '+qs.length+' câu, cần '+S.nq);
        const seen=new Set();qs.forEach(q=>{const key=q.q+'|'+(q.vis||'')+'|'+(q.opts?q.opts.join('/'):q.words.join('/'));if(seen.has(key))throw new Error('câu lặp trong một lượt: '+q.q);seen.add(key);
          if(hong(q.q+(q.ex||'')+(q.opts||[]).join()+(q.words||[]).join()+(q.vis||'')))throw new Error('câu hỏng: '+q.q);
          if(q.type==='mc'&&(q.opts.length<2||q.opts.length>4||new Set(q.opts).size!==q.opts.length))throw new Error('đáp án trùng: '+q.q+' '+JSON.stringify(q.opts));
          if(q.type==='order'&&(!q.words||q.words.length<3))throw new Error('câu sắp xếp hỏng: '+q.q);if(!q.tag)throw new Error('thiếu nhãn: '+q.q)})}
    }catch(e){err++;console.log('  LỖI '+k+' bài '+b.id+' ('+b.ten+'): '+e.message)}})});
  const thua=Object.keys(G.G).filter(n=>!dung.has(n));
  bad+=err;console.log(k+': '+S.cd.length+' đảo, '+nb+' bài ('+nOn+' bài ôn), '+nc+' thẻ, '+nh+' câu soạn sẵn, '+dung.size+' bộ sinh được dùng'+(thua.length?', chưa dùng: '+thua.join(' '):'')+', lỗi: '+err);
  if(process.env.MAU){const b=all[+process.env.MAU];console.log(b.ten);S.luyen(b,S.nq).forEach(q=>console.log(' -',q.q,q.opts?JSON.stringify(q.opts):q.words.join(' / '),'|',q.ex))}
}
process.exit(bad?1:0);
