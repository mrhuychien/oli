/* Sổ tay môn kiến thức (Tự nhiên và Xã hội, Đạo đức, Công nghệ, Tin học…) – Oli.
   Mỗi bài: [số bài, tên bài, [[tiêu đề thẻ, nội dung, hình bằng emoji]…], [câu hỏi…], ôn lại các bài nào]
   Câu hỏi: ['Câu hỏi?','đáp án đúng','sai','sai'(,'=giải thích')]  hoặc  ['+','phát biểu đúng']  /  ['-','phát biểu sai','vì sao sai'] */
window.SOTAY_KT=function(cfg){
  "use strict";
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
  const goi=cfg.goi||'Bài',cd=[],byId={};
  cfg.cd.forEach(c=>{const o={ten:c[0],isl:c[1],tap:c[2],bai:[]};if(c[4])o.nhan=c[4];if(c[5])o.mo=c[5];
    c[3].forEach(b=>{const so=b[5]||b[0],x={id:b[0],no:String(so),so:goi+' '+so,ten:b[1],the:b[2]||[],hoi:b[3]||[],on:b[4]||null,sgk:cfg.sgk?cfg.sgk+' · '+goi.toLowerCase()+' '+so:''};o.bai.push(x);byId[x.id]=x});
    cd.push(o)});
  const ranges=b=>!b.on?[]:(typeof b.on[0]==='number'?[b.on]:b.on);
  const onList=b=>{const out=[];ranges(b).forEach(r=>{for(let i=r[0];i<=r[1];i++){const x=byId[i];if(x&&!x.on)out.push(x)}});return out};
  const pool=b=>b.hoi.concat(...onList(b).map(x=>x.hoi));
  function cards(b){
    const out=b.the.map(c=>({t:c[0],d:c[1],vis:c[2]?'<div class="emo" style="font-size:52px;letter-spacing:.08em;line-height:1.25">'+c[2]+'</div>':''}));
    if(b.on&&!out.length){const ns=onList(b);
      out.push({t:'Cùng ôn lại nào!',d:'<p>Trong bài này, em ôn lại:</p><ul>'+ns.slice(0,8).map(x=>'<li>'+esc(x.ten)+'</li>').join('')+(ns.length>8?'<li>… và các bài khác đã học</li>':'')+'</ul><p>Bấm <em>Luyện tập</em> để thử sức nhé!</p>'})}
    return out}
  function toQ(it){
    if(it[0]==='+'||it[0]==='-')return {type:'mc',q:'Đúng hay sai? '+it[1],opts:['Đúng','Sai'],ans:it[0]==='+'?0:1,keep:true,ex:it[2]||'',tag:'Đúng hay sai'};
    const o=it.slice(1);let ex='';if(o.length&&String(o[o.length-1]).charAt(0)==='=')ex=String(o.pop()).slice(1);
    return {type:'mc',q:it[0],opts:o,ex:ex,tag:'Chọn đáp án đúng'}}
  function luyen(b,n){return shuffle(pool(b)).slice(0,n).map(toQ)}
  window.SOTAY={key:cfg.key,title:cfg.title,grade:cfg.grade,read:cfg.read,nq:cfg.nq,loi:cfg.loi,sub:cfg.sub,cd:cd,cards:cards,luyen:luyen,_pool:pool};
};
