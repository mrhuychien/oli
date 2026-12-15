/* Sổ tay mở rộng (Toán tư duy, Tư duy máy tính và AI) – Oli.
   Mỗi bài: [số bài, tên bài, [[tiêu đề thẻ, nội dung, hình]…], [câu soạn sẵn…], ôn lại các bài nào, [[bộ sinh, tham số]…], nhãn số, ghi chú nhỏ]
   Hình của thẻ: chuỗi bắt đầu bằng '<' là HTML; chuỗi khác là emoji; mảng [tên, [tham số…]] do MRGen.ve vẽ.
   Câu soạn sẵn: ['Câu hỏi?','đúng','sai','sai'(,'=giải thích')] · ['+','phát biểu đúng'] · ['-','phát biểu sai','vì sao'] · ['>','Đề bài',['bước 1','bước 2'…],'giải thích'] (xếp đúng thứ tự) */
window.SOTAY_MR=function(cfg){
  "use strict";
  const G=window.MRGen;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
  const goi=cfg.goi||'Bài',cd=[],byId={};
  cfg.cd.forEach(c=>{const o={ten:c[0],isl:c[1],tap:c[2],bai:[]};if(c[4])o.nhan=c[4];if(c[5])o.mo=c[5];
    c[3].forEach(b=>{const so=b[6]||b[0],x={id:b[0],no:String(so),so:goi+' '+so,ten:b[1],the:b[2]||[],hoi:b[3]||[],on:b[4]||null,g:b[5]||[],sgk:b[7]||''};o.bai.push(x);byId[x.id]=x});
    cd.push(o)});
  const ranges=b=>!b.on?[]:(typeof b.on[0]==='number'?[b.on]:b.on);
  const onList=b=>{const out=[];ranges(b).forEach(r=>{for(let i=r[0];i<=r[1];i++){const x=byId[i];if(x&&!x.on)out.push(x)}});return out};
  const hoi=b=>b.hoi.concat(...onList(b).map(x=>x.hoi));
  const gens=b=>b.g.concat(...onList(b).map(x=>x.g));
  const V=v=>!v?'':(Array.isArray(v)?G.ve(v[0],v[1]):(String(v).charAt(0)==='<'?v:'<div class="emo" style="font-size:52px;letter-spacing:.08em;line-height:1.25">'+v+'</div>'));
  function cards(b){
    const out=b.the.map(c=>({t:c[0],d:c[1],vis:V(c[2])}));
    if(b.on&&!out.length){const ns=onList(b);
      out.push({t:'Cùng ôn lại nào!',d:'<p>Trong bài này, em ôn lại:</p><ul>'+ns.slice(0,8).map(x=>'<li>'+esc(x.ten)+'</li>').join('')+(ns.length>8?'<li>… và các bài khác đã học</li>':'')+'</ul><p>Bấm <em>Luyện tập</em> để thử sức nhé!</p>'})}
    const seen={};let k=0;
    for(const sp of shuffle(gens(b))){if(k>=2)break;if(seen[sp[0]])continue;seen[sp[0]]=1;const x=G.make(sp[0],sp[1]);if(x.type==='order')continue;
      out.push({t:'Ví dụ',d:'<p><b>'+esc(x.q)+'</b></p><p>Trả lời: <em>'+esc(x.opts[0])+'</em></p>'+(x.ex?'<p>💡 '+esc(x.ex)+'</p>':''),vis:x.vis||'',say:(x.say||x.q)+'. Trả lời: '+x.opts[0]+'. '+(x.ex||'')});k++}
    return out}
  function toQ(it){
    if(it[0]==='+'||it[0]==='-')return {type:'mc',q:'Đúng hay sai? '+it[1],opts:['Đúng','Sai'],ans:it[0]==='+'?0:1,keep:true,ex:it[2]||'',tag:'Đúng hay sai'};
    if(it[0]==='>')return {type:'order',q:it[1],words:it[2].slice(),sep:' → ',ex:it[3]||'',tag:'Xếp đúng thứ tự'};
    const o=it.slice(1);let ex='';if(o.length&&String(o[o.length-1]).charAt(0)==='=')ex=String(o.pop()).slice(1);
    return {type:'mc',q:it[0],opts:o,ex:ex,tag:'Chọn đáp án đúng'}}
  function luyen(b,n){
    const hs=shuffle(hoi(b)),gs=gens(b);
    if(!gs.length)return hs.slice(0,n).map(toQ);
    const nh=Math.min(hs.length,hs.length<=3?2:Math.max(1,Math.round(n*hs.length/(hs.length+4*gs.length)))),out=hs.slice(0,nh).map(toQ),seen=new Set(),order=shuffle(gs);let i=0,guard=0;
    while(out.length<n&&guard++<n*20){const sp=order[i++%order.length],x=G.make(sp[0],sp[1]),key=x.q+'|'+(x.vis||'')+'|'+(x.opts?x.opts[0]:x.words.join(' '));if(seen.has(key))continue;seen.add(key);
      out.push(x.type==='order'?x:{type:'mc',q:x.q,say:x.say,opts:x.opts,ex:x.ex,vis:x.vis||'',tag:x.tag})}
    return shuffle(out)}
  window.SOTAY={key:cfg.key,title:cfg.title,grade:cfg.grade,read:cfg.read,nq:cfg.nq,loi:cfg.loi,sub:cfg.sub,cd:cd,cards:cards,luyen:luyen,_hoi:hoi,_gens:gens};
};
