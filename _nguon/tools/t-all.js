// Chạy thử mọi bài của một sổ tay ngay trong trình duyệt: dựng thẻ + câu hỏi, vẽ ra trang, bắt lỗi
module.exports=async(page,shot)=>{
  const r=await page.evaluate(()=>{const S=window.SOTAY,bad=[];let n=0,cards=0,qs=0,vis=0;const box=document.createElement('div');document.body.appendChild(box);
    S.cd.forEach(c=>c.bai.forEach(b=>{n++;try{for(let i=0;i<4;i++){const cs=S.cards(b);cards+=cs.length;cs.forEach(x=>{box.innerHTML=(x.t||'')+(x.big||'')+(x.d||'')+(x.vis||'')+(x.more||'');if(x.vis)vis++;if(/undefined|NaN/.test(box.innerHTML))throw new Error('thẻ có undefined/NaN: '+(x.t||''))});
        const q=S.luyen(b,S.nq);qs+=q.length;q.forEach(x=>{box.innerHTML=(x.vis||'');if(/undefined|NaN/.test(box.innerHTML+x.q))throw new Error('câu có undefined/NaN: '+x.q)})}}catch(e){bad.push(b.id+' '+b.ten+': '+e.message)}}));
    box.remove();return {bai:n,the:cards,cau:qs,hinh:vis,loi:bad}});
  console.log(JSON.stringify(r));
};
