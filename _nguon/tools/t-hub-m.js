module.exports=async(page,shot)=>{
  await page.waitForTimeout(800);await shot('map');
  await page.evaluate(()=>{location.hash='lop-2'});await page.waitForTimeout(700);await shot('lop2');
};
