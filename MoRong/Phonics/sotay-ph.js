/* Sổ tay Phonics – Oli.
   Mỗi bài: [số, tên, âm hiển thị, mô tả cách đọc (HTML), 'từ có [âm] đánh dấu|nghĩa|hình, …', [[câu tiếng Anh, nghĩa]…], ôn các bài nào, [câu soạn sẵn…]]
   Mỗi đảo: [tên, mã ảnh, nhãn nhóm, [bài…], nhóm âm]. Nhóm âm quyết định cách ra đề:
   dau = âm đầu (mỗi chữ một âm) · ngan = nguyên âm ngắn (thêm đề vần, đề ghép âm) · doi = hai chữ một âm (mỗi cụm chữ một âm)
   e, dai, r = mỗi bài một âm · tu = từ hay gặp (không ra đề về âm). Đề chỉ lấy từ gây nhiễu trong cùng nhóm âm;
   tools/test-ph.js đối chiếu từ điển phát âm để chắc rằng từ gây nhiễu không chứa âm đang hỏi. */
window.SOTAY_PH=function(cfg){
  "use strict";
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a};
  const sample=(a,n)=>shuffle(a).slice(0,n),uniq=a=>Array.from(new Set(a));
  const TACH={dau:1,doi:1},cd=[],byId={},all=[],nhom={};
  cfg.cd.forEach(c=>{const o={ten:c[0],isl:c[1],tap:c[2],bai:[]},nh=c[4]||'tu';
    c[3].forEach(b=>{const x={id:b[0],no:b[6]?'★':String(b[0]),so:b[6]?'Ôn tập':'Bài '+b[0],ten:b[1],am:b[2]||'',mota:b[3]||'',nhom:nh,mau:b[5]||[],on:b[6]||null,hoi:b[7]||[],sgk:''};
      x.tu=String(b[4]||'').split(', ').filter(Boolean).map(s=>{const p=s.split('|'),raw=p[0],m=/\[([^\]]+)\]/.exec(raw),g=m?m[1]:'';
        return {w:raw.replace(/[\[\]]/g,''),v:p[1]||'',e:p[2]||'',g:g,i:m?m.index:-1,u:x,k:nh==='tu'||!g?'':(TACH[nh]?(nh==='dau'&&g==='c'?'k':g.toLowerCase()):'b'+x.id)}});
      o.bai.push(x);byId[x.id]=x;all.push(x);if(!x.on)(nhom[nh]=nhom[nh]||[]).push(...x.tu)});
    cd.push(o)});
  const ranges=b=>!b.on?[]:(typeof b.on[0]==='number'?[b.on]:b.on);
  const units=b=>{if(!b.on)return [b];const out=[];ranges(b).forEach(r=>{for(let i=r[0];i<=r[1];i++){const x=byId[i];if(x&&!x.on)out.push(x)}});return out};
  const duoiE=w=>w.u.nhom==='e'&&/e$/.test(w.w)&&w.i+w.g.length<w.w.length;
  const hl=(w,a,z)=>w.i<0?esc(w.w):esc(w.w.slice(0,w.i))+a+esc(w.g)+z+(duoiE(w)?esc(w.w.slice(w.i+w.g.length,-1))+a+'e'+z:esc(w.w.slice(w.i+w.g.length)));
  const blank=w=>w.w.slice(0,w.i)+'___'+w.w.slice(w.i+w.g.length);
  const rime=w=>w.w.slice(w.i).toLowerCase();
  const KIEU='text-align:center;font-family:var(--display);font-weight:800;line-height:1.2;letter-spacing:.03em;';
  const bigAm=t=>'<div style="'+KIEU+'font-size:60px;color:var(--acc-d)">'+esc(t)+'</div>';
  const bigW=w=>'<div style="'+KIEU+'font-size:54px">'+hl(w,'<u style="text-decoration:none;color:var(--acc)">','</u>')+'</div>';
  const bigE=e=>'<div class="emo" style="font-size:72px;letter-spacing:0;line-height:1.2">'+e+'</div>';
  const chips=ws=>'<div class="st-words">'+ws.map(x=>'<button type="button" class="st-word" data-say="'+esc(x.w)+'" data-lang="en">'+(x.e?'<i>'+x.e+'</i>':'')+'<span>'+hl(x,'<u>','</u>')+'</span><small>'+esc(x.v)+'</small></button>').join('')+'</div>';
  const cau=m=>'<div class="st-cau">'+esc(m[0])+' <button type="button" class="st-nghe" data-say="'+esc(m[0])+'" data-lang="en" aria-label="Nghe câu này">🔈</button><small>'+esc(m[1])+'</small></div>';
  function cards(b){const out=[];
    if(b.on){const us=units(b);out.push({t:'Cùng ôn lại nào!',d:'<p>Em ôn lại:</p><ul>'+us.slice(0,9).map(x=>'<li>'+esc(x.ten)+'</li>').join('')+(us.length>9?'<li>… và các bài khác đã học</li>':'')+'</ul>'});
      const ws=sample([].concat(...us.map(x=>x.tu)),8);if(ws.length)out.push({t:'Đọc lại các từ',d:'<p>Bấm vào từng thẻ để nghe, rồi đọc theo nhé.</p>',more:chips(ws),en:ws.map(x=>x.w).join('. ')+'.'});return out}
    if(b.mota)out.push({t:b.ten,d:b.mota,vis:b.am?bigAm(b.am):''});
    for(let i=0;i<b.tu.length;i+=6){const g=b.tu.slice(i,i+6);out.push({t:'Đọc từ'+(b.tu.length>6?' ('+(i/6+1)+')':''),d:'<p>Bấm vào từng thẻ để nghe, rồi đọc theo.'+(b.nhom!=='tu'?' Phần tô đỏ là âm của bài.':'')+'</p>',more:chips(g),en:g.map(x=>x.w).join('. ')+'.'})}
    if(b.nhom==='ngan'){const fam={};b.tu.forEach(w=>{(fam[rime(w)]=fam[rime(w)]||[]).push(w.w)});const ks=Object.keys(fam).filter(k=>fam[k].length>1);
      if(ks.length)out.push({t:'Các từ cùng vần',d:'<p>Những từ có phần cuối giống nhau thì <b>vần</b> với nhau.</p>'+ks.map(k=>'<p><b>-'+esc(k)+'</b>: '+fam[k].map(esc).join(', ')+'</p>').join(''),en:ks.map(k=>fam[k].join(', ')).join('. ')+'.'})}
    for(let i=0;i<b.mau.length;i+=2){const g=b.mau.slice(i,i+2);out.push({t:'Đọc câu',d:'<p>Bấm 🔈 để nghe, rồi tự đọc cả câu.</p>'+g.map(cau).join(''),en:g.map(m=>m[0]).join(' ')})}
    return out}
  const Q=(q,opts,ex,o)=>Object.assign({type:'mc',q:q,opts:opts,ex:ex||''},o||{});
  function toQ(it){
    if(it[0]==='+'||it[0]==='-')return {type:'mc',q:'Đúng hay sai? '+it[1],opts:['Đúng','Sai'],ans:it[0]==='+'?0:1,keep:true,ex:it[2]||'',tag:'Đúng hay sai'};
    const o=it.slice(1);let ex='';if(o.length&&String(o[o.length-1]).charAt(0)==='=')ex=String(o.pop()).slice(1);
    return {type:'mc',q:it[0],opts:o,ex:ex,tag:'Chọn đáp án đúng'}}
  const sim=(a,b)=>{a=a.toLowerCase();b=b.toLowerCase();let s=a.length===b.length?1:0;const n=Math.min(a.length,b.length);for(let i=0;i<n;i++){if(a[i]===b[i])s++;if(a[a.length-1-i]===b[b.length-1-i])s++}return s};
  const gan=(w,pool,n)=>{const c=shuffle(pool.filter(x=>x.w.toLowerCase()!==w.w.toLowerCase())).sort((x,y)=>sim(y.w,w.w)-sim(x.w,w.w));return sample(c.slice(0,Math.max(n+2,6)),n)};
  function luyen(b,n){
    const us=units(b),ws=[].concat(...us.map(x=>x.tu)),ms=[].concat(...us.map(x=>x.mau)),hs=shuffle([].concat(...us.map(x=>x.hoi)));
    const P=w=>nhom[w.u.nhom]||[],wk=ws.filter(x=>x.k),A=[],B=[];
    if(wk.length){
      A.push(()=>{const w=pick(wk),ds=uniq(P(w).filter(x=>x.k&&x.k!==w.k).map(x=>x.g.toLowerCase())).filter(g=>g!==w.g.toLowerCase());if(ds.length<2)return null;
        return Q('Chọn chữ điền vào chỗ trống để được từ «'+w.v+'»: '+blank(w),[w.g].concat(sample(ds,3)),'Từ đúng là «'+w.w+'»: '+w.v+'.',{tag:'Điền chữ',vis:w.e?bigE(w.e):'',en:w.w})});
      A.push(()=>{const m=pick(wk),dau=m.u.nhom==='dau',same=P(m).filter(x=>x.k===m.k&&x.w!==m.w),diff=P(m).filter(x=>x.k&&x.k!==m.k);if(!same.length||diff.length<2)return null;const c=pick(same);
        return Q(dau?'Từ nào bắt đầu bằng âm giống từ này?':'Từ nào có âm giống phần tô màu trong từ này?',[c.w].concat(sample(diff,3).map(x=>x.w)),
          '«'+m.w+'» và «'+c.w+'» '+(dau?'bắt đầu bằng cùng một âm'+(m.g===c.g?' (chữ «'+m.g+'»).':' (chữ «'+m.g+'» và chữ «'+c.g+'» ở đây đọc giống nhau).'):'cùng có âm của «'+(m.g===c.g?m.g:m.g+'», «'+c.g)+'».'),{tag:'Cùng âm',vis:bigW(m),en:m.w,auto:true})});
      A.push(()=>{const m=pick(wk),dau=m.u.nhom==='dau',same=P(m).filter(x=>dau?x.g===m.g:x.k===m.k),diff=P(m).filter(x=>x.k&&x.k!==m.k);if(same.length<3||!diff.length)return null;
        const odd=pick(diff),rest=same.filter(x=>x!==m),ba=sample(rest.length>=3?rest:same,3);
        return Q(dau?'Từ nào KHÔNG bắt đầu bằng âm «'+m.g+'»?':'Từ nào KHÔNG có âm «'+m.g+'» như trong «'+m.w+'»?',[odd.w].concat(ba.map(x=>x.w)),
          '«'+ba.map(x=>x.w).join('», «')+'» đều '+(dau?'bắt đầu bằng âm «'+m.g+'»':'có âm giống «'+m.g+'» trong «'+m.w+'»')+'; «'+odd.w+'» thì không.',{tag:'Âm khác',en:dau?'':m.w})});
      const wn=wk.filter(x=>x.u.nhom==='ngan');
      if(wn.length){
        A.push(()=>{const w=pick(wn),same=P(w).filter(x=>x.w!==w.w&&rime(x)===rime(w)),diff=P(w).filter(x=>rime(x)!==rime(w));if(!same.length||diff.length<2)return null;const c=pick(same);
          return Q('Từ nào vần với «'+w.w+'»?',[c.w].concat(gan(w,diff,3).map(x=>x.w)),'«'+w.w+'» và «'+c.w+'» cùng kết thúc bằng «-'+rime(w)+'» nên vần với nhau.',{tag:'Vần',en:w.w+', '+c.w})});
        A.push(()=>{const w=pick(wn),ds=gan(w,P(w),3),lt=w.w.split('').join(' · ');if(ds.length<2)return null;
          return Q('Ghép các âm «'+lt+'» ta được từ nào?',[w.w].concat(ds.map(x=>x.w)),'«'+lt+'» ghép lại thành «'+w.w+'»: '+w.v+'.',{tag:'Ghép âm',en:w.w})})}}
    if(ws.length){
      if(window.BKTTS&&BKTTS.has('en'))A.push(()=>{const w=pick(ws),ds=gan(w,P(w),3);return ds.length<2?null:Q('🔊 Nghe và chọn từ em nghe được',[w.w].concat(ds.map(x=>x.w)),'Từ vừa đọc là «'+w.w+'»: '+w.v+'.',{tag:'Nghe',en:w.w,auto:true})});
      const we=ws.filter(x=>x.e);if(we.length)B.push(()=>{const w=pick(we),ds=uniq(P(w).filter(x=>x.w.toLowerCase()!==w.w.toLowerCase()&&x.v!==w.v&&x.e!==w.e).map(x=>x.w));return ds.length<2?null:Q('Hình này tiếng Anh là gì?',[w.w].concat(sample(ds,3)),'Đây là «'+w.w+'»: '+w.v+'.',{vis:bigE(w.e),tag:'Nhìn hình, chọn từ'})});
      B.push(()=>{const w=pick(ws),ds=uniq(P(w).filter(x=>x.w.toLowerCase()!==w.w.toLowerCase()&&x.v!==w.v).map(x=>x.v));return ds.length<2?null:Q('Từ «'+w.w+'» nghĩa là gì?',[w.v].concat(sample(ds,3)),'«'+w.w+'» nghĩa là «'+w.v+'».',{tag:'Từ vựng',en:w.w})})}
    const mo=ms.filter(m=>{const k=m[0].split(/\s+/).length;return k>=3&&k<=8});
    if(mo.length)B.push(()=>{const m=pick(mo),x=/^(.*?)([.!?]?)$/.exec(m[0].trim());return {type:'order',q:'Xếp thành câu: «'+m[1]+'»',words:x[1].split(/\s+/),end:x[2],tag:'Xếp câu',en:m[0]}});
    const out=hs.slice(0,Math.min(hs.length,b.on?1:2)).map(toQ),seen=new Set(),gs=shuffle(A.concat(A,B));let i=0,miss=0;
    while(out.length<n&&gs.length&&miss<80+gs.length*10){const q=gs[i++%gs.length]();if(!q){miss++;continue}const key=q.q+'|'+(q.vis||'')+'|'+(q.opts?q.opts[0]:q.words.join(' '));if(seen.has(key)){miss++;continue}seen.add(key);out.push(q)}
    return shuffle(out)}
  window.SOTAY={key:cfg.key,title:cfg.title,grade:cfg.grade,lang:'en',read:cfg.read,nq:cfg.nq,loi:cfg.loi,sub:cfg.sub,cd:cd,cards:cards,luyen:luyen,_nhom:nhom,_all:all};
};
