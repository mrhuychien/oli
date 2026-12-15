/* Sổ tay Toán lớp 1 – 2: ghép dữ liệu bài học với bộ sinh câu hỏi (BKGen) và hình vẽ (BKVis).
   Mỗi bài: [số bài, tên bài, [[tiêu đề thẻ, nội dung, hình]…], [[bộ sinh, tham số]…], ôn lại các bài nào] */
window.SOTAY_TOAN=function(cfg){
  "use strict";
  const G=window.BKGen,R=G.mkR(Math.random),V=v=>v?String(window.BKVis.draw(v)).replace(/max-width:(\d+(?:\.\d+)?)px/,(m,w)=>'max-width:'+Math.round(w*1.35)+'px'):'';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const cd=[],byId={};
  cfg.cd.forEach(c=>{const o={ten:c[0],isl:c[1],tap:c[2],bai:[]};
    c[3].forEach(b=>{const x={id:b[0],no:String(b[0]),so:'Bài '+b[0],ten:b[1],the:b[2]||[],g:b[3]||[],on:b[4]||null,sgk:'SGK Toán '+cfg.grade+' · '+c[2].toLowerCase()+' · bài '+b[0]};o.bai.push(x);byId[x.id]=x});
    cd.push(o)});
  function ranges(b){if(!b.on)return[];return typeof b.on[0]==='number'?[b.on]:b.on}
  function onList(b){const out=[];ranges(b).forEach(r=>{for(let i=r[0];i<=r[1];i++){const x=byId[i];if(x&&!x.on)out.push(x)}});return out}
  function gens(b){let out=b.g.slice();onList(b).forEach(x=>{out=out.concat(x.g)});return out}
  function cards(b){
    const out=b.the.map(c=>({t:c[0],d:c[1],vis:V(c[2])}));
    if(b.on&&!out.length){const ns=onList(b);
      out.push({t:'Cùng ôn lại nào!',d:'<p>Trong bài này, em ôn lại:</p><ul>'+ns.slice(0,8).map(x=>'<li>'+esc(x.ten)+'</li>').join('')+(ns.length>8?'<li>… và các bài khác đã học</li>':'')+'</ul><p>Xem ví dụ rồi bấm <em>Luyện tập</em> để thử sức nhé!</p>'})}
    const seen={};let k=0;
    for(const sp of R.shuffle(gens(b))){if(k>=2)break;if(seen[sp[0]])continue;seen[sp[0]]=1;const x=G.make(sp[0],sp[1],R);
      out.push({t:'Ví dụ',d:'<p><b>'+esc(x.q)+'</b></p><p>Trả lời: <em>'+esc(x.opts[0])+'</em></p>'+(x.ex?'<p>💡 '+esc(x.ex)+'</p>':''),vis:V(x.vis),say:x.q+'. Trả lời: '+x.opts[0]+'. '+(x.ex||'')});k++}
    return out}
  function luyen(b,n){const gs=gens(b);if(!gs.length)return[];const out=[],seen=new Set(),order=R.shuffle(gs);let i=0,guard=0;
    while(out.length<n&&guard++<n*15){const sp=order[i++%order.length],x=G.make(sp[0],sp[1],R),key=x.q+'|'+JSON.stringify(x.vis||0)+'|'+x.opts[0];if(seen.has(key))continue;seen.add(key);
      out.push({type:'mc',q:x.q,opts:x.opts,ex:x.ex,vis:V(x.vis),tag:x.topic})}
    return out}
  window.SOTAY={key:cfg.key,title:cfg.title,grade:cfg.grade,read:cfg.read,nq:cfg.nq,loi:cfg.loi,sub:cfg.sub,cd:cd,cards:cards,luyen:luyen,_gens:gens};
};
