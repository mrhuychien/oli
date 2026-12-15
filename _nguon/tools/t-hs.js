// Trang Hồ sơ với dữ liệu mẫu: hai bé, bé lớp 3 đã học nhiều ngày
module.exports=async(page,shot)=>{
  await page.evaluate(()=>{
    const a=HS.dang();HS.sua(a.id,{ten:'Chip',lop:3,hinh:'🦊',mau:'#2F7FD0'});const b=HS.them({ten:'Kiến',lop:1});
    const set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));const day=86400000,now=Date.now(),nk=[];
    const P=(n,f)=>{const s={};for(let i=1;i<=n;i++)s[i]=f(i);return {s:s,read:true,last:n}};
    set('bk.sotay-tnxh3',P(14,i=>i%5===0?1:(i%2?3:2)));set('bk.sotay-ta3',P(6,i=>i===4?1:3));set('bk.sotay-tdt',P(9,i=>i===7?1:2));set('bk.sotay-kns',P(3,i=>3));set('bk.sotay-dd3',P(10,i=>3));
    [[0,'sotay-tdt',4],[0,'sotay-kns',2],[1,'sotay-tnxh3',3],[2,'sotay-ta3',5],[2,'sotay-tdt',2],[4,'sotay-tnxh3',6],[5,'sotay-dd3',1],[6,'sotay-dd3',2]].forEach(([d,k,n])=>{for(let i=0;i<n;i++)nk.push([now-d*day-i*60000,k,String(i+1),5,6,2])});
    nk.sort((x,y)=>x[0]-y[0]);set('nk',nk);set('tuSach.v2',{ten:'Chip',log:[{d:'2026-12-01',id:'tnxh-3',k:'book',m:'tnxh'},{d:'2026-12-02',id:'ta-3',k:'book',m:'ta'}]});
  });
  await page.reload({waitUntil:'load'});await page.waitForTimeout(500);await shot('a');
  await page.evaluate(()=>scrollTo(0,document.getElementById('h-tiep').getBoundingClientRect().top+scrollY-70));await page.waitForTimeout(200);await shot('b');
  await page.evaluate(()=>scrollTo(0,document.getElementById('h-so').getBoundingClientRect().top+scrollY-70));await page.waitForTimeout(200);await shot('c');
  await page.evaluate(()=>scrollTo(0,document.getElementById('h-luu').getBoundingClientRect().top+scrollY-70));await page.waitForTimeout(200);await shot('d');
  console.log(JSON.stringify(await page.evaluate(()=>({o:[...document.querySelectorAll('.o b')].map(x=>x.textContent),tiep:[...document.querySelectorAll('#tiep a')].map(x=>x.getAttribute('href')),luyen:document.querySelectorAll('#luyen a').length,mo:[...document.querySelectorAll('#so details[open] summary')].map(x=>x.textContent.trim()),tran:document.documentElement.scrollWidth>innerWidth+1}))));
};
