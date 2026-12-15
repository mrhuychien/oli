// Sổ tay Phonics: chụp đủ các thẻ của một bài (BAI) và mỗi loại đề một ảnh (dò tới khi gặp đủ nhãn trong TAGS)
module.exports=async(page,shot)=>{
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  const b=process.env.BAI||'10';
  await page.evaluate(x=>{location.hash='#bai-'+x},b);await page.waitForTimeout(350);
  for(let i=1;i<=5;i++){await shot('the'+i);if(!(await tap('[data-act="next"]')))break;await page.waitForTimeout(200);if(await page.$('.st-q'))break}
  const want=new Set((process.env.TAGS||'Điền chữ,Cùng âm,Âm khác,Vần,Ghép âm,Nghe').split(','));let guard=0;
  while(want.size&&guard++<40){
    await page.evaluate(x=>{location.hash='#';location.hash='#bai-'+x},b);await page.waitForTimeout(250);await tap('[data-ph="luyen"]');await page.waitForTimeout(250);
    for(let k=0;k<6&&want.size;k++){
      const tag=await page.evaluate(()=>{const e=document.querySelector('.st-q .tag');return e?e.textContent:''});
      const hit=[...want].find(t=>tag.includes(t));if(hit){want.delete(hit);await shot('q-'+hit.replace(/[^a-zA-Z]/g,'')+want.size)}
      if(await page.$('.st-opt'))await tap('.st-opt');else{let g=0;while(await tap('#st-bank .st-chip')&&g++<20)await page.waitForTimeout(40)}
      await page.waitForTimeout(200);if(hit&&process.env.FB)await shot('fb-'+want.size);
      if(!(await tap('[data-act="nextq"],[data-act="next"]')))break;await page.waitForTimeout(200)}
  }
  console.log('còn thiếu loại đề: '+[...want].join(', '));
};
