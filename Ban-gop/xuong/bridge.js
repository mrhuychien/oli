// Cùng dùng trên trang hồ sơ, trang học, sổ tay và xưởng.
(()=>{
  const B=window.OliStudioBook;
  const clean=raw=>{
    const result={};
    for(const [id] of B.b){
      const v=raw?.[id];
      if(!v||!Number.isInteger(v.done)||v.done<0||v.done>3)continue;
      const bits=(n,mask)=>Number.isInteger(n)?n&mask:0;
      result[id]={done:v.done,help:bits(v.help,(1<<Math.min(3,v.done+1))-1),check:bits(v.check,3)};
    }
    return result;
  };
  B.clean=clean;
  HS.locThem('xuongwork',clean);
  // Đặt lối vào cạnh sổ tay, bên ngoài vùng thay đổi khi làm bài.
  if(!window.SOTAY)return;
  const key=SOTAY.key.replace(/^sotay-/,'');
  const book=B.books[key];
  if(!book)return;
  const link=document.createElement('a');
  link.className='st-tiep';
  link.style.cssText='background:#f0edff;color:#43328a;box-shadow:0 3px #d9d1ff;margin:0 0 16px;font-size:17px;line-height:1.3';
  const main=document.querySelector('#st-main');
  main.before?.(link);
  function paint(){
    const stars=HS.doc(HS.dang().id,'bk.xuong',null)?.s||{};
    const done=book.lessons.filter(m=>stars[m.id]).length;
    const base=Number(location.hash.match(/^#bai-(\d+)$/)?.[1]);
    const related=book.lessons.filter(m=>m.base===base);
    const m=related.find(x=>!stars[x.id])||related[0];
    link.hidden=!!location.hash&&!m;
    link.href='../'+B.u+'#'+(m?'bai-'+m.id:'mon-'+key);
    link.innerHTML='<span>Xưởng thực hành<small></small></span> →';
    link.querySelector('small').textContent=m?m.title:`${done}/${book.lessons.length} tình huống · ${book.name}`;
  }
  addEventListener('hashchange',paint);
  addEventListener('pageshow',paint);
  paint();
})();
