module.exports=async(page,shot)=>{
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  await shot('start');await tap('#startBtn');await page.waitForTimeout(500);
  for(let i=0;i<3;i++){await tap('#opts .opt');await page.waitForTimeout(300);await tap('#nextBtn');await page.waitForTimeout(300)}
  await shot('q');
};
