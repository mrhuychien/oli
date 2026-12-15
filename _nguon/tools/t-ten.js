// Tên trên thanh chào: mặc định mới, đổi tên mặc định cũ đã lưu, giữ tên tự đặt, lưu tên rỗng
module.exports=async(page,shot)=>{
  const ten=()=>page.evaluate(()=>({ten:document.getElementById('ten').textContent,sao:document.getElementById('so-sao').textContent,cut:(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)(document.getElementById('ten')),dong:(e=>Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight)))(document.getElementById('ten'))}));
  const nap=async v=>{await page.evaluate(x=>{if(x===null)localStorage.removeItem('tuSach.v2');else localStorage.setItem('tuSach.v2',JSON.stringify(x))},v);await page.reload({waitUntil:'load'});await page.waitForTimeout(500)};
  const d=await page.evaluate(()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')});
  await nap(null);console.log('A máy mới      ',JSON.stringify(await ten()));
  await nap({log:[{d:d,id:'toan-1',k:'book',m:'toan'}],ten:'Bơ Khoai'});console.log('B đã lưu tên cũ',JSON.stringify(await ten()));
  await nap({log:[],ten:'Na'});console.log('C tên tự đặt   ',JSON.stringify(await ten()));
  await page.evaluate(()=>{document.getElementById('nut-cd').click();document.getElementById('o-ten').value='  ';document.getElementById('luu-ten').click()});await page.waitForTimeout(200);
  console.log('D lưu tên rỗng ',JSON.stringify(await ten()),await page.evaluate(()=>JSON.parse(localStorage.getItem('tuSach.v2')).ten));
  await nap(null);await page.screenshot({path:process.env.OUTP,type:'jpeg',quality:80,clip:{x:0,y:0,width:Math.min(page.viewportSize().width,640),height:64}});
};
