// Hub sau khi nối môn mới: đi qua đảo lớp 1, 3, 5 và phòng chơi, chụp ảnh, in danh sách liên kết
module.exports=async(page,shot)=>{
  const ds=async()=>page.evaluate(()=>({hash:location.hash,sub:(document.querySelector('#dao .sub')||{}).textContent||'',
    isl:[...document.querySelectorAll('#dao a.nhi-isl')].length,moi:[...document.querySelectorAll('#mon-moi a.book')].map(a=>a.dataset.id),
    chung:[...document.querySelectorAll('#mon-chung a.book')].map(a=>a.dataset.id+'['+a.querySelector('.badge').textContent+']'),
    ke:[...document.querySelectorAll('#ke a.book')].map(a=>a.dataset.id),undef:/undefined|NaN/.test(document.getElementById('dao').innerHTML)}));
  await page.waitForTimeout(900);
  for(const k of ['lop-1','lop-2','lop-3','lop-4','lop-5','phong-choi']){
    await page.evaluate(h=>{location.hash=h},k);await page.waitForTimeout(900);
    console.log(JSON.stringify(await ds()));
    if(k==='lop-1'||k==='lop-3'||k==='lop-5'){await shot(k);
      const nm=await page.$('#nut-moi');
      if(nm){await page.evaluate(()=>document.getElementById('nut-moi').click());await page.waitForTimeout(900);await shot(k+'-moi')}
      else{await page.evaluate(()=>{const e=document.getElementById('ke');if(e)e.scrollIntoView()});await page.waitForTimeout(400);await shot(k+'-ke')}}
  }
  await page.evaluate(()=>{location.hash=''});await page.waitForTimeout(600);
  console.log(JSON.stringify(await page.evaluate(()=>({hash:location.hash,ten:document.getElementById('ten').textContent}))));
};
