module.exports=async(page,shot)=>{
  await page.waitForTimeout(900);await shot('map');
  await page.evaluate(()=>{document.querySelector('#map .sign[data-go="lop-1"]').click()});await page.waitForTimeout(700);await shot('lop1');
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await page.waitForTimeout(300);await shot('lop1-ke');
  await page.evaluate(()=>{document.querySelector('.back.next').click()});await page.waitForTimeout(600);
  console.log(JSON.stringify(await page.evaluate(()=>({hash:location.hash,title:document.title,links:[...document.querySelectorAll('#dao a[data-id]')].map(a=>a.dataset.id+'→'+a.getAttribute('href').slice(-14))}))));
  await page.evaluate(()=>{location.hash='lop-4'});await page.waitForTimeout(900);await shot('lop4');
  await page.evaluate(()=>{location.hash='phong-choi'});await page.waitForTimeout(700);
  console.log(JSON.stringify(await page.evaluate(()=>({hash:location.hash,title:document.title,daoHidden:document.getElementById('dao').hidden}))));
};
