// Chụp thẻ đầu và câu luyện đầu tiên của vài bài (BAIS=7,11,31) để xem hình vẽ; THE=2 chụp thêm thẻ thứ hai
module.exports=async(page,shot)=>{
  const tap=s=>page.evaluate(q=>{const e=document.querySelector(q);if(e){e.click();return true}return false},s);
  for(const b of (process.env.BAIS||'1').split(',')){
    await page.evaluate(x=>{location.hash='#bai-'+x},b);await page.waitForTimeout(350);await shot('b'+b+'-the');
    if(process.env.THE){await tap('[data-act="next"]');await page.waitForTimeout(250);await shot('b'+b+'-the2')}
    await tap('[data-ph="luyen"]');await page.waitForTimeout(350);await shot('b'+b+'-q');
    if(process.env.FB){if(await page.$('.st-opt'))await tap('.st-opt');else{let g=0;while(await tap('#st-bank .st-chip')&&g++<20)await page.waitForTimeout(60)}await page.waitForTimeout(300);await shot('b'+b+'-fb')}
  }
};
