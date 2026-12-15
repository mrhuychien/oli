// Đi một vòng trong sổ tay: trang chủ → chủ đề → bài → thẻ → luyện → kết quả
module.exports=async(page,shot)=>{
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  const bai=process.env.BAI||'1',cd=process.env.CD||'1';
  await shot('home');
  await page.evaluate(c=>{location.hash='#cd-'+c},cd);await page.waitForTimeout(350);await shot('cd');
  await page.evaluate(b=>{location.hash='#bai-'+b},bai);await page.waitForTimeout(400);await shot('the1');
  let n=0;while(await tap('[data-act="next"]')&&n++<8){await page.waitForTimeout(250);if(n===1)await shot('the2')}
  await shot('thecuoi');
  await tap('[data-act="luyen"]');await page.waitForTimeout(400);
  for(let i=0;i<14;i++){
    if(await page.$('.st-kq'))break;
    if(i<3)await shot('q'+i);
    if(await page.$('.st-opt'))await tap('.st-opt');
    else if(await page.$('#st-bank')){let g=0;while(await tap('#st-bank .st-chip')&&g++<20)await page.waitForTimeout(60)}
    else if(await page.$('.st-trace')){const b=await (await page.$('.st-trace canvas')).boundingBox();await page.mouse.move(b.x+60,b.y+60);await page.mouse.down();await page.mouse.move(b.x+200,b.y+140,{steps:8});await page.mouse.move(b.x+320,b.y+80,{steps:8});await page.mouse.up();if(i<6)await shot('trace'+i);await tap('[data-act="traced"]')}
    await page.waitForTimeout(250);if(i===0)await shot('fb');
    await tap('[data-act="nextq"]');await page.waitForTimeout(300)}
  await page.waitForTimeout(300);await shot('kq');
  console.log(JSON.stringify(await page.evaluate(()=>({kq:!!document.querySelector('.st-kq'),sao:document.getElementById('st-sao').textContent,ls:Object.keys(localStorage)}))));
};
