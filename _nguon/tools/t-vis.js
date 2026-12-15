module.exports=async(page,shot)=>{await page.setViewportSize({width:1500,height:1100});await page.waitForTimeout(400);
  const h=await page.evaluate(()=>document.documentElement.scrollHeight);
  for(let y=0,i=1;y<h;y+=1100,i++){await page.evaluate(yy=>scrollTo(0,yy),y);await page.waitForTimeout(150);await shot('p'+i)}};
