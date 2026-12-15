// chụp kệ dùng chung ở đảo lớp 1 và lớp 4
module.exports=async(page,shot)=>{
  await page.waitForTimeout(800);
  for(const k of ['lop-1','lop-4']){
    await page.evaluate(h=>{location.hash=h},k);await page.waitForTimeout(900);
    await page.evaluate(()=>{const e=document.getElementById('mon-chung');if(e)e.scrollIntoView({block:'center'})});await page.waitForTimeout(500);await shot(k+'-chung');
  }
};
