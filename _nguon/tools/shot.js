// Mở một trang đã đóng gói bằng Chrome không đầu, chạy vài thao tác, chụp ảnh, in lỗi console
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
  const [,, url, outPrefix, script, vw, vh]=process.argv;
  const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--disable-sync','--disable-component-update','--no-first-run','--disable-default-apps','--disable-features=OptimizationHints,MediaRouter,Translate','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1']});
  const ctx=await browser.newContext({viewport:{width:+(vw||1280),height:+(vh||800)},deviceScaleFactor:1,hasTouch:(+(vw||1280))<700});
  const page=await ctx.newPage();const errs=[];
  page.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});page.on('pageerror',e=>errs.push('pageerror: '+e.message));
  page.on('requestfailed',r=>errs.push('reqfail: '+r.url().slice(0,120)+' '+(r.failure()||{}).errorText));
  page.on('response',r=>{if(r.status()>=400)errs.push('http '+r.status()+': '+r.url().slice(0,120))});
  await page.goto(url,{waitUntil:'load'});await page.waitForTimeout(700);
  let n=0;const shot=async(name)=>{const f=outPrefix+'-'+(name||++n)+'.jpg';await page.screenshot({path:f,type:'jpeg',quality:72});console.log('ảnh',f)};
  if(script){const fn=require(require('path').resolve(script));await fn(page,shot)}else await shot('1');
  console.log(errs.length?('LỖI ('+errs.length+'):\n'+[...new Set(errs)].slice(0,25).join('\n')):'Không có lỗi console.');
  await browser.close();
})().catch(e=>{console.error('THẤT BẠI',e);process.exit(1)});
