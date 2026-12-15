module.exports=async(page,shot)=>{
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  await shot('start');
  await tap('#startBtn');await page.waitForTimeout(500);
  for(let i=0;i<5;i++){await shot('q'+i);
    if(await page.$('#opts .key')){await tap('#opts .key[data-k="7"]');await tap('#opts .key[data-k="ok"]')}else{await tap('#opts .opt')}
    await page.waitForTimeout(450);if(i===1||i===3)await shot('a'+i);
    await tap('#nextBtn');await page.waitForTimeout(400)}
  for(let i=0;i<80;i++){const end=await page.evaluate(()=>!document.getElementById('endScreen').classList.contains('hidden'));if(end)break;
    if(await page.$('#opts .key')){await tap('#opts .key[data-k="3"]');await tap('#opts .key[data-k="ok"]')}else await tap('#opts .opt:not(:disabled)');
    await page.waitForTimeout(100);await tap('#nextBtn');await page.waitForTimeout(100)}
  await page.waitForTimeout(700);await shot('end');
  const info=await page.evaluate(()=>({sub:document.getElementById('subline').textContent,end:document.getElementById('endInfo').textContent,endShown:!document.getElementById('endScreen').classList.contains('hidden'),chips:document.querySelectorAll('#catChips .chip, #catChips button').length,tts:BKTTS.hasVi(),title:document.title}));console.log(JSON.stringify(info));
};
