// Đảo Mở rộng: bản đồ → bấm đảo nhỏ → màn hình đảo; kiểm tra các đảo khác không bị ảnh hưởng
module.exports=async(page,shot)=>{
  await page.waitForTimeout(900);await shot('map');
  const info=async()=>page.evaluate(()=>{const d=document.getElementById('dao');return {hash:location.hash,title:document.title,isl:[...d.querySelectorAll('a.nhi-isl')].map(a=>a.textContent.trim()+' → '+a.getAttribute('href')),book:[...d.querySelectorAll('.book')].length,choi:!!d.querySelector('#h-choi'),chung:!!d.querySelector('#mon-chung'),moi:!!d.querySelector('#mon-moi'),und:/undefined|NaN/.test(d.innerText)}});
  await page.evaluate(()=>document.querySelector('#map .sign[data-go="mo-rong"]').click());await page.waitForTimeout(900);await shot('morong');
  console.log('mo-rong',JSON.stringify(await info()));
  await page.evaluate(()=>{const e=document.getElementById('ke');if(e)e.scrollIntoView({block:'center'})});await page.waitForTimeout(400);await shot('morong-ke');
  for(const k of ['lop-1','lop-3','phong-choi']){await page.evaluate(h=>{location.hash=h},k);await page.waitForTimeout(900);const r=await info();r.isl=r.isl.length;console.log(k,JSON.stringify(r))}
  await page.evaluate(()=>{history.pushState(null,'',location.pathname);dispatchEvent(new PopStateEvent('popstate'))});await page.waitForTimeout(600);
  console.log('quick',JSON.stringify(await page.evaluate(()=>({nut:[...document.querySelectorAll('.quick button')].map(b=>b.textContent),mini:[...document.querySelectorAll('.mini')].map(b=>b.textContent.trim()+'@'+b.style.left+','+b.style.top),mapHidden:document.getElementById('ban-do').hidden,meta:document.querySelector('meta[name="claude:search"]').content.length}))));
};
