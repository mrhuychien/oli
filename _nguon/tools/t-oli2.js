// Oli trên nhiều loại sổ tay: mỗi sổ làm trọn một bài (hai bài với sổ có nhiều dạng câu), xem dải thưởng có hiện và số liệu có khớp
// Chạy: node tools/shot.js http://127.0.0.1:8766/index.html /tmp/s/o2 tools/t-oli2.js 390 780      (KEYS="toan1 phon" để chọn sổ)
module.exports=async(page,shot)=>{
  const B=page.url().split('/index.html')[0],R=[];let hong=0;
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  const ds=await page.evaluate(()=>HS_SACH.map(s=>({u:s.u,k:s.k,t:s.t,b:s.b.map(b=>b[0])})));
  const chon=(process.env.KEYS||'').split(/\s+/).filter(Boolean),xs=chon.length?ds.filter(s=>chon.includes(s.u.replace(/^st\/|\.html$/g,''))):ds;
  for(const s of xs){const bai=[s.b[0],s.b[Math.min(s.b.length-1,Math.floor(s.b.length/2))]];
    for(const b of bai){await page.goto(B+'/'+s.u+'#bai-'+encodeURIComponent(b),{waitUntil:'load'});await page.waitForTimeout(350);
      const s0=await page.evaluate(()=>JSON.parse(JSON.stringify(OLI.trangThai())));
      await page.evaluate(()=>{if(!window.__cau){const g=OLI.cau;OLI.cau=function(v){window.__cau.push(!!v);return g.apply(this,arguments)}}window.__cau=[]});
      if(!(await tap('[data-ph="luyen"]'))){R.push('· '+s.t+' bài '+b+': không có phần luyện tập');continue}
      await page.waitForTimeout(250);let buoc=0;
      for(;buoc<40;buoc++){if(await page.$('.st-kq'))break;
        const cv=await page.$('.st-trace canvas');
        if(cv){const bb=await cv.boundingBox();await page.mouse.move(bb.x+10,bb.y+10);await page.mouse.down();for(let i=1;i<=24;i++)await page.mouse.move(bb.x+10+(bb.width-20)*(i%2),bb.y+10+(bb.height-20)*i/24,{steps:4});await page.mouse.up();await tap('[data-act="traced"]')}
        else if(await page.$('.st-opt'))await tap('.st-opt');else{let g=0;while(await tap('#st-bank .st-chip')&&g++<40)await page.waitForTimeout(30)}
        await page.waitForTimeout(120);if(!(await tap('[data-act="nextq"]')))await tap('[data-act="next"]');await page.waitForTimeout(170)}
      await page.waitForTimeout(250);
      const k=await page.evaluate(()=>{const kq=document.querySelector('.st-kq');if(!kq)return null;const m=/(\d+)\/(\d+)/.exec(kq.querySelector('p').textContent);return {r:+m[1],n:+m[2],cau:window.__cau.length,dung:window.__cau.filter(Boolean).length,dai:kq.querySelectorAll('.oli-thuong').length,xp:+(/\+(\d+) XP/.exec((kq.querySelector('.oli-xp')||{}).textContent||'')||[])[1],tran:document.documentElement.scrollWidth>innerWidth+1}});
      const s1=await page.evaluate(()=>JSON.parse(JSON.stringify(OLI.trangThai())));
      const id=s.k+'#'+b,dat=k&&k.dai===2&&k.cau===k.n&&k.dung===k.r&&k.xp===s1.xp-s0.xp&&k.xp>=3&&!!s1.bai[id]&&!k.tran&&s1.so[s.k]===1;
      if(!dat)hong++;R.push((dat?'✓ ':'✗ ')+s.t+' · bài '+b+(dat?' ('+k.r+'/'+k.n+', +'+k.xp+' XP)':' → '+JSON.stringify({k:k,d:s1.xp-s0.xp,bai:s1.bai[id]})));
      await page.waitForTimeout(1000);await tap('#oli-mung [data-oli="dong"]')}}
  const s=await page.evaluate(()=>{const s=OLI.trangThai();return {xp:s.xp,n:s.tot.n,so:Object.keys(s.so).length,gem:s.gem,ach:s.ach,cap:OLI_LOI.capCua(s.xp),q:s.day.q.map(q=>q.id+':'+q.got+'/'+q.need+(q.done?'✓':''))}});
  console.log(R.join('\n'));console.log('tổng kết '+JSON.stringify(s));console.log(hong?'HỎNG '+hong+' / '+R.length:'ĐẠT cả '+R.length+' lượt');
  await page.goto(B+'/index.html',{waitUntil:'load'});await page.waitForTimeout(700);await page.evaluate(()=>document.querySelector('#oli-thanh .oli-c').click());await page.waitForTimeout(300);await shot('homnay');
  await page.evaluate(()=>document.querySelector('#oli-dlg [data-t="hh"]').click());await page.waitForTimeout(250);await shot('huyhieu');
};
