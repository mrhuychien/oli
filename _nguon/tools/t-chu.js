// Rà chữ khó đọc: với mỗi màn, ghi lại mọi dòng chữ đang hiện (vị trí, màu, cỡ, viền) + một ảnh chụp ĐÃ ẨN CHỮ để biết nền thật sau lưng chữ.
// Phần chấm điểm tương phản làm ở tools/ra-chu.py (ở đó cũng loại những dòng chữ thật ra không hiện: bị che, bị cắt, cuộn khuất –
// bằng cách so ảnh có chữ với ảnh ẩn chữ; ở đây không dò «phần tử trên cùng» vì các lớp phủ trong suốt làm sai kết quả).
//   BO=hub|sotay|khac  node tools/shot.js http://127.0.0.1:8766/index.html /tmp/s/x tools/t-chu.js 1280 800
// Kết quả: /tmp/s/chu/<cỡ màn>-<tên màn>.{json,png (ẩn chữ),-co.png (có chữ)}
const fs=require('fs');
module.exports=async(page,shot)=>{
  const B=page.url().replace(/[^/]*$/,''),vp=page.viewportSize(),CO=vp.width+'x'+vp.height,RA='/tmp/s/chu';fs.mkdirSync(RA,{recursive:true});
  const cho=ms=>page.waitForTimeout(ms);
  if(process.env.TOI)await page.emulateMedia({colorScheme:'dark'}); /* TOI=1: thử giao diện tối (máy để chế độ tối) */
  async function ghi(ten){
    await cho(350);
    /* đứng hình: đảo nhún, mây trôi… mà chạy tiếp thì ảnh có chữ và ảnh ẩn chữ lệch nhau */
    const dung=await page.addStyleTag({content:'*,*::before,*::after{animation-play-state:paused!important;transition:none!important}'});await cho(80);
    const ds=await page.evaluate(()=>{
      const out=[],vw=innerWidth,vh=innerHeight;
      const ky=el=>{const a=[];let e=el,i=0;while(e&&e!==document.body&&i<3){a.unshift(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):''));e=e.parentElement;i++}return a.join('>')};
      const mau=c=>{const m=/rgba?\(([^)]+)\)/.exec(c);if(!m)return null;const p=m[1].split(/[,\/ ]+/).filter(Boolean).map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1]};
      /* đang mở hộp thoại kiểu chặn màn thì chỉ xét chữ trong hộp trên cùng (chữ phía sau bị phủ mờ, không phải để đọc) */
      const hop=[...document.querySelectorAll('dialog[open]')].filter(d=>{try{return d.matches(':modal')}catch(e){return true}}).pop()||null;
      const w=document.createTreeWalker(hop||document.body,NodeFilter.SHOW_TEXT);let n;
      while((n=w.nextNode())){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t||!/[\p{L}\p{N}]/u.test(t))continue;
        const el=n.parentElement;if(!el||/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(el.tagName))continue;
        if(el.checkVisibility&&!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}))continue;
        const cs=getComputedStyle(el);
        if(el.closest('.sr,.sr-only,[hidden]')||(cs.position==='absolute'&&(cs.clipPath!=='none'||(cs.clip&&cs.clip!=='auto'))))continue; /* chữ chỉ dành cho trình đọc màn hình */
        if(el.closest('#st-trace'))continue; /* chữ mẫu mờ để bé tô theo: cố ý nhạt */
        let op=1;for(let e=el;e&&e.nodeType===1;e=e.parentElement)op*=parseFloat(getComputedStyle(e).opacity||'1');if(op<.05)continue;
        const svg=el instanceof SVGElement,c=mau(svg?cs.fill:cs.color);if(!c||c[3]*op<.05)continue;
        /* viền chữ: text-shadow có từ 3 bóng không nhoè cùng màu (kiểu chữ trên biển gỗ) hoặc -webkit-text-stroke / paint-order stroke */
        let vien=null;const sh=cs.textShadow&&cs.textShadow!=='none'?cs.textShadow.split(/,(?![^(]*\))/):[];
        const cung=sh.map(s=>({m:mau(s),p:s.replace(/rgba?\([^)]+\)/,'').trim().split(/\s+/).map(parseFloat)})).filter(s=>s.m&&s.p.length>=2&&(s.p[2]||0)<=1&&s.m[3]>=.8);
        if(cung.length>=3)vien=cung[0].m;
        const sw=parseFloat(cs.webkitTextStrokeWidth||'0');if(!vien&&sw>=1)vien=mau(cs.webkitTextStrokeColor);
        if(!vien&&svg&&cs.stroke&&cs.stroke!=='none'&&parseFloat(cs.strokeWidth||'0')>=1.5)vien=mau(cs.stroke);
        const bong=!vien&&sh.length?sh.map(s=>mau(s)).filter(Boolean)[0]:null;
        const r=document.createRange();r.selectNodeContents(n);
        for(const b of r.getClientRects()){if(b.width<6||b.height<7)continue;if(b.right<=2||b.bottom<=2||b.left>=vw-2||b.top>=vh-2)continue;
          out.push({t:t.slice(0,46),x:b.left,y:b.top,w:b.width,h:b.height,c:[c[0],c[1],c[2],+(c[3]*op).toFixed(3)],fs:parseFloat(cs.fontSize),fw:parseInt(cs.fontWeight)||400,vien,bong,k:ky(el)})}}
      return out});
    await page.screenshot({path:RA+'/'+CO+'-'+ten+'-co.png',type:'png'});
    const an=await page.addStyleTag({content:'*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;-webkit-text-stroke:0 transparent!important;caret-color:transparent!important}svg text,svg tspan{fill:transparent!important;stroke:transparent!important}*::placeholder{color:transparent!important}'});
    await cho(120);await page.screenshot({path:RA+'/'+CO+'-'+ten+'.png',type:'png'});await an.evaluate(e=>e.remove());
    await dung.evaluate(e=>e.remove());
    fs.writeFileSync(RA+'/'+CO+'-'+ten+'.json',JSON.stringify(ds));console.log('  '+ten+': '+ds.length+' dòng chữ')}
  const di=async(u,ms)=>{await page.goto(B+u,{waitUntil:'load'});await cho(ms||1500)};
  const BO=(process.env.BO||'hub').split(',');
  if(BO.includes('hub')){
    await di('index.html',2200);await ghi('ban-do');
    /* màn dọc: bản đồ cuộn ngang – xem cả đoạn giữa và đoạn cuối */
    const cuon=await page.evaluate(()=>{const s=document.querySelector('#stage');return s.scrollWidth-s.clientWidth});
    if(cuon>40){for(const [i,f] of [[1,.5],[2,1]]){await page.evaluate((f)=>{const s=document.querySelector('#stage');s.scrollLeft=(s.scrollWidth-s.clientWidth)*f},f);await ghi('ban-do-cuon'+i)}}
    for(const k of ['lop-1','lop-3','lop-5','mo-rong','phong-choi']){await page.evaluate((k)=>{location.hash=k},k);await cho(1300);await ghi(k);
      const dai=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
      if(dai>200){await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await cho(400);await ghi(k+'-cuoi');await page.evaluate(()=>scrollTo(0,0))}
      if(k==='lop-1'){const co=await page.evaluate(()=>{const b=document.querySelector('#nut-ke');if(!b)return false;b.click();return true});if(co){await cho(900);await ghi('lop-1-ke')}}}
    await page.evaluate(()=>{location.hash=''});await cho(900);
    /* các hộp thoại mở từ thanh trên cùng và dải lời Oli */
    const n=await page.evaluate(()=>document.querySelectorAll('.bar button,.bar a,#oli-noi button').length);
    for(let i=0;i<n;i++){const ok=await page.evaluate((i)=>{const b=document.querySelectorAll('.bar button,.bar a,#oli-noi button')[i];if(!b||b.tagName==='A'||b.classList.contains('oli-x'))return null;b.click();return (b.id||b.className||b.textContent).toString().trim().slice(0,24)},i);
      if(!ok)continue;await cho(700);
      const mo=await page.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')];return d.length?d.map(x=>x.id||x.className).join('+'):(location.hash||'')});
      if(mo&&!/^#/.test(mo)){await ghi('hop-'+i+'-'+mo.replace(/[^a-z0-9-]/gi,'').slice(0,18));
        const cuonHop=await page.evaluate(()=>{const d=document.querySelector('dialog[open]');if(!d)return 0;const e=[d,...d.querySelectorAll('*')].find(x=>x.scrollHeight-x.clientHeight>80&&/auto|scroll/.test(getComputedStyle(x).overflowY));if(!e)return 0;e.scrollTop=e.scrollHeight;return 1});
        if(cuonHop){await cho(300);await ghi('hop-'+i+'-cuoi')}}
      await page.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());if(location.hash)location.hash=''});await cho(450)}
    await di('ho-so.html',1500);await ghi('ho-so');
    const dai=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);if(dai>200){await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await cho(400);await ghi('ho-so-cuoi')}}
  if(BO.includes('sotay')){
    for(const a of (process.env.SO||'toan1,tv1,ta1,tnxh1,phon,tdm,an').split(',')){
      await di('st/'+a+'.html',1500);await ghi(a+'-nha');
      await page.evaluate(()=>{location.hash='cd-1'});await cho(900);await ghi(a+'-cd');
      await page.evaluate(()=>{location.hash='bai-1'});await cho(1100);await ghi(a+'-bai');
      const lt=await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Luyện|Làm bài|Bắt đầu/.test(x.textContent)&&x.offsetParent);if(!b)return '';b.click();return b.textContent.trim().slice(0,20)});
      if(lt){await cho(1000);await ghi(a+'-luyen');
        /* trả lời một câu để xem lời nhận xét, rồi bấm cho tới màn kết quả (tối đa 40 lượt) */
        const buoc=()=>page.evaluate(()=>{const hien=x=>x&&x.offsetParent&&!x.disabled;const kq=document.querySelector('.st-kq,.st-done,[class*="st-kq"]');if(kq&&kq.offsetParent)return 'kq';
          const t=[...document.querySelectorAll('#st-main button,#st-main a')].find(x=>hien(x)&&/^(Tiếp|Câu tiếp|Xem kết quả|Kiểm tra|Xong|Hoàn thành)/.test(x.textContent.trim()));if(t){t.click();return 'tiep'}
          const o=[...document.querySelectorAll('.st-opt,.st-chip,.st-o')].find(hien);if(o){o.click();return 'chon'}return ''});
        let b=await buoc();await cho(600);if(b){await ghi(a+'-traloi')}
        for(let i=0;i<40&&b&&b!=='kq';i++){b=await buoc();await cho(380)}
        if(b==='kq'){await cho(700);await ghi(a+'-ketqua')}}}}
  if(BO.includes('khac')){
    for(const g of ['g1','g2']){await di(g+'/index.html',1800);await ghi(g+'-dau');
      const b=await page.evaluate(()=>{const x=[...document.querySelectorAll('button,a')].find(y=>/^\s*(bắt đầu|chơi)/i.test(y.textContent)&&y.offsetParent);if(!x)return '';x.click();return x.textContent.trim().slice(0,20)});
      if(b){await cho(1500);await ghi(g+'-choi');
        /* trả lời một câu (đúng hay sai đều được) để xem bảng nhận xét, lời giải */
        const tl=await page.evaluate(()=>{const o=[...document.querySelectorAll('button')].find(y=>y.offsetParent&&!y.disabled&&/^(opt|ans|choice)/.test(y.className||'')||y.offsetParent&&y.closest('.opts,.answers,#opts,#answers'));if(!o)return '';o.click();return (o.className||'')+' '+o.textContent.trim().slice(0,12)});
        if(tl){await cho(1300);await ghi(g+'-traloi')}}}}
  console.log('xong '+CO)};
