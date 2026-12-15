/* Sổ tay Tiếng Anh – Oli. Mỗi unit: [số, tên, 'từ|nghĩa|hình, …', [[câu tiếng Anh, nghĩa tiếng Việt]…], ôn các unit nào].
   Thẻ từ vựng bấm để nghe; câu hỏi sinh tự động: nghĩa của từ, nhìn hình chọn từ, nghe chọn từ, điền từ, xếp câu. */
window.SOTAY_EN=function(cfg){
  "use strict";
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a};
  const sample=(a,n)=>shuffle(a).slice(0,n),uniq=a=>Array.from(new Set(a));
  const cd=[],byId={},all=[];
  cfg.cd.forEach(c=>{const o={ten:c[0],isl:c[1],tap:c[2],bai:[]};if(c[4])o.nhan=c[4];if(c[5])o.mo=c[5];
    c[3].forEach(b=>{const x={id:b[0],no:b[4]?'★':String(b[0]),so:b[4]?'Review':'Unit '+b[0],ten:b[1],
        tu:String(b[2]||'').split(', ').filter(Boolean).map(s=>{const p=s.split('|');return {w:p[0],v:p[1]||'',e:p[2]||''}}),mau:b[3]||[],on:b[4]||null,sgk:cfg.sgk&&!b[4]?cfg.sgk+' · unit '+b[0]:''};
      x._i=all.length;o.bai.push(x);byId[x.id]=x;all.push(x)});cd.push(o)});
  const units=b=>{if(!b.on)return [b];const out=[];for(let i=b.on[0];i<=b.on[1];i++){const x=byId[i];if(x&&!x.on)out.push(x)}return out};
  const near=b=>{const us=all.filter(x=>!x.on&&Math.abs(x._i-b._i)<=5);return [].concat(...us.map(x=>x.tu))};
  const big=e=>'<div class="emo" style="font-size:72px;letter-spacing:0;line-height:1.2">'+e+'</div>';
  const chips=ws=>'<div class="st-words">'+ws.map(x=>'<button type="button" class="st-word" data-say="'+esc(x.w)+'" data-lang="en">'+(x.e?'<i>'+x.e+'</i>':'')+'<span>'+esc(x.w)+'</span><small>'+esc(x.v)+'</small></button>').join('')+'</div>';
  const cau=m=>'<div class="st-cau">'+esc(m[0])+' <button type="button" class="st-nghe" data-say="'+esc(m[0])+'" data-lang="en" aria-label="Nghe câu này">🔈</button><small>'+esc(m[1])+'</small></div>';
  function cards(b){const out=[];
    if(b.on){const us=units(b);out.push({t:'Cùng ôn lại nào!',d:'<p>Em ôn lại:</p><ul>'+us.map(x=>'<li>'+esc(x.so+': '+x.ten)+'</li>').join('')+'</ul>'});
      const ws=sample([].concat(...us.map(x=>x.tu)),8);if(ws.length)out.push({t:'Đọc lại các từ',d:'<p>Bấm vào từng thẻ để nghe, rồi đọc theo nhé.</p>',more:chips(ws),en:ws.map(x=>x.w).join('. ')+'.'});return out}
    for(let i=0;i<b.tu.length;i+=6){const g=b.tu.slice(i,i+6);out.push({t:'Từ vựng'+(b.tu.length>6?' ('+(i/6+1)+')':''),d:'<p>Bấm vào từng thẻ để nghe, rồi đọc theo nhé.</p>',more:chips(g),en:g.map(x=>x.w).join('. ')+'.'})}
    for(let i=0;i<b.mau.length;i+=2){const g=b.mau.slice(i,i+2);out.push({t:'Mẫu câu',d:'<p>Bấm 🔈 để nghe, rồi nói theo cả câu.</p>'+g.map(cau).join(''),en:g.map(m=>m[0]).join(' ')})}
    return out}
  const Q=(q,opts,ex,o)=>Object.assign({type:'mc',q:q,opts:opts,ex:ex||''},o||{});
  function luyen(b,n){
    const us=units(b),ws=[].concat(...us.map(x=>x.tu)),ms=[].concat(...us.map(x=>x.mau)),pool=near(b).concat(ws);
    const others=(w,f)=>uniq(pool.filter(x=>x.w.toLowerCase()!==w.w.toLowerCase()&&x.v!==w.v).map(f).filter(Boolean));
    const gens=[];
    if(ws.length){
      gens.push(()=>{const w=pick(ws),ds=others(w,x=>x.v);return ds.length<2?null:Q('Từ «'+w.w+'» nghĩa là gì?',[w.v].concat(sample(ds,3)),'«'+w.w+'» nghĩa là «'+w.v+'».',{tag:'Từ vựng',en:w.w})});
      gens.push(()=>{const w=pick(ws),ds=others(w,x=>x.w);return ds.length<2?null:Q('«'+w.v+'» tiếng Anh là gì?',[w.w].concat(sample(ds,3)),'«'+w.v+'» là «'+w.w+'».',{tag:'Từ vựng'})});
      const we=ws.filter(x=>x.e);if(we.length)gens.push(()=>{const w=pick(we),ds=uniq(pool.filter(x=>x.w.toLowerCase()!==w.w.toLowerCase()&&x.v!==w.v&&x.e!==w.e).map(x=>x.w));return ds.length<2?null:Q('Hình này tiếng Anh là gì?',[w.w].concat(sample(ds,3)),'Đây là «'+w.w+'»: '+w.v+'.',{vis:big(w.e),tag:'Nhìn hình, chọn từ'})});
      if(window.BKTTS&&BKTTS.has('en'))gens.push(()=>{const w=pick(ws),ds=others(w,x=>x.w);return ds.length<2?null:Q('🔊 Nghe và chọn từ em nghe được',[w.w].concat(sample(ds,3)),'Từ vừa đọc là «'+w.w+'»: '+w.v+'.',{tag:'Nghe',en:w.w,auto:true})})}
    const mo=ms.filter(m=>{const k=m[0].split(/\s+/).length;return k>=3&&k<=8});
    if(mo.length)gens.push(()=>{const m=pick(mo),x=/^(.*?)([.!?]?)$/.exec(m[0].trim());return {type:'order',q:'Xếp thành câu: «'+m[1]+'»',words:x[1].split(/\s+/),end:x[2],tag:'Xếp câu',en:m[0]}});
    if(ms.length&&ws.length)gens.push(()=>{const m=pick(ms),lo=m[0].toLowerCase(),hit=ws.filter(w=>{const k=w.w.toLowerCase(),i=lo.indexOf(k);return i>=0&&!/[a-z]/.test(lo.charAt(i-1)||' ')&&!/[a-z]/.test(lo.charAt(i+k.length)||' ')});if(!hit.length)return null;
      const w=pick(hit),i=lo.indexOf(w.w.toLowerCase()),ds=others(w,x=>x.w);if(ds.length<2)return null;
      return Q('Điền từ còn thiếu: «'+m[0].slice(0,i)+'___'+m[0].slice(i+w.w.length)+'» ('+m[1]+')',[w.w].concat(sample(ds,3)),'Câu đúng: '+m[0]+' ('+m[1]+')',{tag:'Điền từ'})});
    const out=[],seen=new Set();let i=0,miss=0;const gs=shuffle(gens);
    while(out.length<n&&gs.length&&miss<60+gs.length*10){const q=gs[i++%gs.length]();if(!q){miss++;continue}const key=q.q+'|'+(q.opts?q.opts[0]:q.words.join(' '));if(seen.has(key)){miss++;continue}seen.add(key);out.push(q)}
    return shuffle(out)}
  window.SOTAY={key:cfg.key,title:cfg.title,grade:cfg.grade,lang:'en',read:cfg.read,nq:cfg.nq,loi:cfg.loi,sub:cfg.sub,cd:cd,cards:cards,luyen:luyen};
};
