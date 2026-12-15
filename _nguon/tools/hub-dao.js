// Tủ sổ tay (hub): Đảo Lớp 1–5 vẽ bằng SVG nét «dễ thương», mỗi môn một nhân vật đứng trên bệ tròn, đủ mọi môn của lớp (kể cả Âm nhạc, Mĩ thuật, Thể chất, Trải nghiệm, Toán Vui).
// Bộ vẽ nằm ở work/hub/dao-ve.js (chạy trong trình duyệt). Tệp này chỉ gắn nó vào trang: kiểu dáng, hàm renderLop và đường rẽ trong renderIsland.
// Đảo Mở rộng (renderNhi) và Phòng chơi (renderBan) giữ nguyên.
const fs=require('fs');
module.exports=(s,L,{OUT,ROOT})=>{
  const repN=(a,b,n)=>{const c=s.split(a).length-1;if(c!==n)throw new Error('hub-dao: cần '+n+' chỗ, thấy '+c+': '+a.slice(0,80));s=s.split(a).join(b)};
  fs.copyFileSync(ROOT+'/work/hub/dao-ve.js',OUT+'/dao-ve.js');
  /* ảnh nhân vật, cảnh vật (work/hub/nv/*.webp, cắt bằng tools/cat-anh.py): có ảnh của môn nào thì đảo dùng ảnh ấy thay cho hình vẽ.
     work/hub/nv/cfg.json (không bắt buộc) chỉnh từng ảnh: {"toan":{"s":1.05,"dy":4}, "be":{"w":230,"dy":0}} */
  const NVD=ROOT+'/work/hub/nv',NV={},CVN={};let NVC={};
  if(fs.existsSync(NVD)){const MON=['toan','tv','ta','tnxh','kh','lsdl','dd','th','cn','an','mt','tc','tn','tvui'];
    if(fs.existsSync(NVD+'/cfg.json'))NVC=JSON.parse(fs.readFileSync(NVD+'/cfg.json','utf8'));
    const KT=fs.existsSync(NVD+'/_kt.json')?JSON.parse(fs.readFileSync(NVD+'/_kt.json','utf8')):{},kt=k=>KT[k]?{pw:KT[k][0],ph:KT[k][1]}:{};
    const ds=fs.readdirSync(NVD).filter(f=>/^[a-z0-9-]+\.webp$/.test(f)).sort();
    if(ds.length){fs.mkdirSync(OUT+'/nv',{recursive:true});ds.forEach(f=>{fs.copyFileSync(NVD+'/'+f,OUT+'/nv/'+f);const k=f.replace(/\.webp$/,'');
      if(MON.includes(k))NV[k]=Object.assign({u:'nv/'+f},kt(k),NVC[k]||{});else{const g=k.replace(/-?\d+$/,'');(CVN[g]=CVN[g]||[]).push(Object.assign({u:'nv/'+f},kt(k),NVC[k]||{}))}})}}
  repN('<link rel="stylesheet" href="fonts.css">','<link rel="stylesheet" href="fonts.css">\n<script src="dao-ve.js"></script>',1);
  const CSS=`<style>
/* ---- Đảo Lớp 1–5 (newdesign): Sân khấu Diorama 3D & thẻ tên nhân vật Tactile Toybox ---- */
.inner.wide.lopw{gap:12px}
.lop-dau{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap}
.lop-dau .plaque{margin:0;font-size:clamp(23px,4vw,36px);align-self:center}
.lop-sub{
  margin:0;background:rgba(255,253,248,.92);backdrop-filter:blur(8px);
  border:2px solid #FFFFFF;border-radius:15px;padding:5px 14px;
  font-weight:800;font-size:14px;color:#18263A;
  box-shadow:0 3.5px 0 rgba(15,55,100,.14);
  min-width:0;flex:0 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
}
.lop-nut{margin-left:auto;display:inline-flex;gap:8px;align-items:center}
.lop-dau .back,.lop-nut .kebtn{box-shadow:inset 0 1.5px 0 #FFFFFF,0 4px 0 rgba(14,50,92,.18),0 8px 16px -6px rgba(10,36,72,.22)}
.lop-canh{
  border:4px solid rgba(255,255,255,.94);border-radius:30px;overflow:hidden;background:#3BB6F3;
  box-shadow:0 8px 0 rgba(16,62,112,.18),0 24px 46px -16px var(--shadow);
}
.lop-map{position:relative;width:100%;margin:0 auto;font-size:9px;line-height:1.1;-webkit-user-select:none;user-select:none}
.lop-map.doc{max-width:640px}
.lop-map svg.dv{display:block;width:100%;height:auto}
.lop-a{position:absolute;display:block;text-decoration:none;color:#fff;border-radius:2em;-webkit-tap-highlight-color:transparent;pointer-events:none}
.lop-v{position:absolute;left:4%;right:4%;top:3%;bottom:21%;border-radius:2em;pointer-events:auto;cursor:pointer;z-index:1}
.lop-a:focus-visible{outline:none}.lop-a:focus-visible .lop-b{outline:.32em solid #18263A;outline-offset:.22em}
.lop-b{
  position:absolute;z-index:2;pointer-events:auto;cursor:pointer;left:50%;bottom:0;transform:translateX(-50%);
  background:linear-gradient(180deg,#FFFFFF 0%,#F7FBFF 100%);
  border:.18em solid #FFFFFF;border-radius:1.85em;padding:.54em 1.55em .42em;text-align:center;
  box-shadow:0 .5em 0 color-mix(in srgb,var(--m,#94A3B8) 42%,#B9C6D8),0 1.15em 1.45em -.48em rgba(14,65,24,.5);
  white-space:nowrap;transition:transform .18s cubic-bezier(.34,1.56,.64,1),box-shadow .18s;
}
.lop-b b{display:block;font-family:var(--display);font-weight:800;font-size:2.7em;line-height:1.05;color:#1E293B}
.lop-b small{display:block;font-weight:800;font-size:1.8em;color:#525E72;line-height:1.2}
.lop-tt{display:block;height:.82em;border-radius:.42em;background:#E2E8F2;margin:.32em 0 .2em;overflow:hidden;box-shadow:inset 0 .08em .16em rgba(15,35,65,.12)}
.lop-tt i{display:block;height:100%;border-radius:.42em;background:var(--m,#22B573)}
.lop-a:hover .lop-b,.lop-a:focus-visible .lop-b{
  transform:translateX(-50%) translateY(-.5em);
  box-shadow:0 .54em 0 var(--m,#94A3B8),0 1.35em 1.5em -.45em rgba(14,65,24,.52);
}
.lop-a:active .lop-b{transform:translateX(-50%) translateY(.25em);box-shadow:0 .2em 0 var(--m,#94A3B8)}
.lop-hn{
  position:absolute;z-index:3;right:4%;top:22%;
  background:linear-gradient(180deg,#28B86A 0%,#16874B 100%);color:#fff;
  border:.12em solid #FFFFFF;
  font-family:var(--display);font-weight:800;font-size:1.7em;line-height:1;
  padding:.36em .68em .26em;border-radius:99px;box-shadow:0 .2em 0 #0F5E34;white-space:nowrap;
}
.lop-ben{
  position:absolute;transform:translateY(-50%);
  border:.14em solid #FFF7C8;
  background:linear-gradient(180deg,#FFE268 0%,#FFC824 100%);
  color:#4A3200;font-family:var(--display);font-weight:800;font-size:1.95em;line-height:1;
  padding:.52em .88em .4em;border-radius:1.15em;
  box-shadow:0 .35em 0 #C78D00,0 .75em 1.2em rgba(10,42,82,.26);
  cursor:pointer;white-space:nowrap;transition:transform .14s,filter .14s;
}
.lop-ben:hover{filter:brightness(1.04);transform:translateY(-54%)}
.lop-ben:focus-visible{outline:.25em solid #18263A;outline-offset:.15em}
#map .hot polygon.on,#bmap .hot polygon.on{fill:rgba(255,255,255,0);stroke:rgba(255,255,255,0);animation:none}
/* ---- BẢN ĐỒ CHÍNH liền một khối ---- */
body:has(#ban-do:not([hidden])){--sea:#1096FB;background:radial-gradient(58% 36% at 0% 100%,rgba(255,255,255,.9),rgba(255,255,255,0) 72%) fixed,radial-gradient(58% 36% at 100% 100%,rgba(255,255,255,.9),rgba(255,255,255,0) 72%) fixed,linear-gradient(0deg,rgba(255,255,255,.8) 0,rgba(255,255,255,.35) 9%,rgba(255,255,255,0) 22%) fixed,linear-gradient(180deg,#1096FB 0,#1096FB 12%,#17A3FA 50%,#2FB0F7 100%) fixed}
.stage{position:relative}
.stage::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:url(map-trai.webp) calc(50% - var(--mw) * .625) 0/calc(var(--mw) * .35) 100% no-repeat,url(map-phai.webp) calc(50% + var(--mw) * .625) 0/calc(var(--mw) * .35) 100% no-repeat}
@media (max-aspect-ratio:1/1){.stage::before{display:none}body:has(#ban-do:not([hidden])){background:linear-gradient(180deg,#1096FB 0,#1096FB 14%,#1E9CEC 100%) fixed}}
#map>img,#map>.fx{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 2.6%,#000 97.4%,transparent 100%),linear-gradient(180deg,transparent 0,#000 3%,#000 95%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 2.6%,#000 97.4%,transparent 100%),linear-gradient(180deg,transparent 0,#000 3%,#000 95%,transparent 100%);mask-composite:intersect}
.sign.nho{padding:.22em .5em}
/* ---- Tương phản chữ WCAG AA ---- */
.under p{display:table;margin:0 auto 9px;padding:4px 15px 3px;border-radius:99px;background:rgba(8,52,102,.62);border:1.5px solid rgba(255,255,255,.28);backdrop-filter:blur(6px);text-shadow:none}
:root{--go:#158456}
.nhi-b{background:linear-gradient(180deg,#A26833 0%,#7E4A1E 100%)}
a.game.g1{color:#18263A}
a.game.g2{--c:#2B75AF;--cd:#1C5A8A}
a.game.g3{--c:#C04971;--cd:#962E53}
.game small{opacity:1}
/* ---- Hoạt ảnh nhân vật 3D trên Đảo Lớp ---- */
.dv .dv-ct{transition:transform .22s cubic-bezier(.3,1.6,.5,1);transform-box:fill-box;transform-origin:50% 100%}
.dv .dv-ct.on{transform:scale(1.07)}
.dv .dv-nv{animation:dvNhun 3.2s ease-in-out infinite;animation-delay:var(--tre,0s);transform-box:fill-box;transform-origin:50% 100%}
@keyframes dvNhun{0%,100%{transform:translateY(0) scale(1.012,.988)}50%{transform:translateY(-4px) scale(.994,1.006)}}
.dv .dv-ct.on .dv-nv{animation:dvVui .6s ease-in-out infinite}
@keyframes dvVui{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-9px) rotate(-4deg)}75%{transform:translateY(-9px) rotate(4deg)}}
.dv .dv-m1{display:none}.dv .dv-ct.on .dv-m1{display:inline}.dv .dv-ct.on .dv-m0{display:none}
.dv .dv-long{transition:transform .2s;transform-box:fill-box;transform-origin:50% 50%}.dv .dv-ct.on .dv-long{transform:translateY(-2.5px)}
.dv .dv-mat{animation:dvChop 4.2s infinite;animation-delay:var(--tre,0s);transform-box:fill-box;transform-origin:50% 50%}
@keyframes dvChop{0%,93%,100%{transform:scaleY(1)}96.5%{transform:scaleY(.12)}}
.dv .dv-may{animation:dvMay 70s linear infinite alternate}.dv .dv-may2{animation-duration:96s;animation-direction:alternate-reverse}
@keyframes dvMay{from{transform:translateX(-30px)}to{transform:translateX(64px)}}
.dv .dv-thuyen{animation:dvThuyen 4.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 92%}
@keyframes dvThuyen{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg) translateY(-3px)}}
#dao .lopw #ke{margin-top:8px}
@media (max-width:939px){.lop-nut .next{display:none}}
@media (min-width:621px){.lop-dau{flex-wrap:nowrap}.lop-dau>*{flex-shrink:0}.lop-dau .lop-sub{flex-shrink:1}}
@media (max-width:620px){.lop-canh{border-radius:20px;border-width:3px}.lop-dau{gap:8px}.lop-dau .plaque{font-size:24px}.lop-sub{font-size:12.5px;order:6;flex:1 1 100%;white-space:normal}.lop-nut{order:5;margin-left:auto}.lop-nut .next{display:none}}
@media (max-width:380px){.lop-dau .plaque{font-size:21px}.lop-dau .back.big{padding-left:10px;padding-right:10px}}
@media (prefers-reduced-motion:reduce){.dv .dv-may,.dv .dv-thuyen,.dv .dv-nv,.dv .dv-mat,.dv .dv-ct.on .dv-nv{animation:none}.dv .dv-ct,.lop-b{transition:none}}
</style>
</head><body>`;
  repN('</head><body>',CSS,1);
  const JS=`  /* ---------- Đảo Lớp vẽ bằng SVG: mỗi môn một nhân vật (bộ vẽ ở dao-ve.js) ---------- */
  var NV_ANH=${JSON.stringify(NV)},CV_ANH=${JSON.stringify(CVN)};
  var THU_TU=['toan','tv','ta','tnxh','kh','lsdl','dd','th','cn','an','mt','tc','tn'];
  var TEN_MON={toan:'Toán',tv:'Tiếng Việt',ta:'Tiếng Anh',tnxh:'Tự nhiên · Xã hội',kh:'Khoa học',lsdl:'Lịch sử · Địa lí',dd:'Đạo đức',th:'Tin học',cn:'Công nghệ',an:'Âm nhạc',mt:'Mĩ thuật',tc:'Thể chất',tn:'Trải nghiệm'};
  var BAN={toan:'Bạn máy tính',tv:'Bạn sách',ta:'Bạn bong bóng lời nói',tnxh:'Bạn hoa hướng dương',kh:'Bạn bình thí nghiệm',lsdl:'Bạn địa cầu',dd:'Bạn trái tim',th:'Bạn máy vi tính',cn:'Bạn bánh răng',an:'Đôi bạn nốt nhạc',mt:'Bạn bảng màu',tc:'Bạn quả bóng',tn:'Bạn lều trại',tvui:'Bạn tay cầm trò chơi'};
  function phuDe(x){var i=x.indexOf(' · ');if(i<0)return x;x=x.slice(i+3);return x.charAt(0).toUpperCase()+x.slice(1)}
  function monLop(k){var d=DAO[k],a=[],chung=typeof CHUNG==='undefined'?[]:CHUNG;
    THU_TU.forEach(function(m){var b=null;d.so.forEach(function(x){if(x.m===m)b=x});if(!b)chung.forEach(function(x){if(x.m===m)b=x});
      if(b)a.push({k:m,u:b.u,id:b.id,kind:'book',mon:b.m,t:TEN_MON[m],s:phuDe(b.s),toa:BAN[m]||'',day:'Sổ tay '+TEN_MON[m]+(b.bd?'':' '+d.ten.toLowerCase())})});
    d.choi.forEach(function(x){var g=GAMES[x],gm=g&&GM[g.id];if(gm)a.push({k:'tvui',u:g.u,id:g.id,kind:'game',mon:'',t:g.t.replace(' lớp ',' '),s:'Chơi mà học',toa:BAN.tvui,day:'Trò chơi '+g.t,mau:gm.mau,lv:gm.lv})});
    return a}
  /* tiến độ của bé đang học (chỉ có ở bản gộp, nơi sổ tay nằm cùng trang) */
  function tienDo(u){if(!window.HS||!window.HS_SACH)return null;var sk=null;HS_SACH.forEach(function(x){if(x.u===u)sk=x});if(!sk)return null;
    var P=HS.doc(HS.dang().id,'bk.'+sk.k,null),sao=P&&typeof P==='object'&&P.s&&typeof P.s==='object'?P.s:{},n=0;sk.b.forEach(function(b){if(sao[b[0]]>=1)n++});return {xong:n,tong:sk.b.length}}
  /* chọn bố cục theo chỗ trống: điện thoại → dọc hai cột; cỡ vừa (máy tính bảng dọc, khung xem hẹp) → ba cột so le; màn rộng và đủ cao → ba hàng; màn rộng mà thấp → hai hàng, thấy cả đảo không phải cuộn */
  function kieuLop(el){var w=Math.min((el.clientWidth||innerWidth)-32,1248),cao=innerHeight-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar'))||64)-112;
    if(w<640)return 'doc';if(w<908)return 'c3';if(w*1100/1536<=cao+36)return 'n3';return w>=1100?'n2':'n3'}
  function renderLop(k){
    var d=DAO[k],el=$('#dao'),ten='Đảo '+d.ten,so=+k.slice(4),ms=monLop(k),nSo=ms.filter(function(m){return m.kind==='book'}).length,chung=typeof CHUNG==='undefined'?[]:CHUNG;
    var kieu=kieuLop(el),ngang=kieu==='n3'||kieu==='n2',tv=ms.filter(function(m){return m.k==='tvui'})[0];
    var c=DaoVe.canh({lop:so,mon:ms.map(function(m){return m.k}),kieu:kieu,tvui:tv?{mau:tv.mau,lv:tv.lv}:null,anh:NV_ANH,cv:CV_ANH});
    var truoc=DAO['lop-'+(so-1)]?'lop-'+(so-1):'',sau=DAO['lop-'+(so+1)]?'lop-'+(so+1):(DAO['mo-rong']?'mo-rong':''),tenDao=function(g){return g==='phong-choi'?'Phòng chơi':'Đảo '+DAO[g].ten};
    var a=c.o.map(function(o,i){var m=ms[i],td=m.kind==='book'?tienDo(m.u):null,W=236*o.s,H=268*o.s;
      return '<a class="lop-a" href="'+m.u+'" target="_top" data-id="'+m.id+'" data-kind="'+m.kind+'" data-mon="'+m.mon+'" data-g="'+m.k+'" style="left:'+((o.x-W/2)/c.w*100).toFixed(2)+'%;top:'+((o.y-196*o.s)/c.h*100).toFixed(2)+'%;width:'+(W/c.w*100).toFixed(2)+'%;height:'+(H/c.h*100).toFixed(2)+'%;--m:'+(m.mau||(DaoVe.MAU&&DaoVe.MAU[m.k])||'#C9D1DE')+'" aria-label="'+esc(m.day+(td?', đã học '+td.xong+' trên '+td.tong+' bài':', '+m.s)+'. '+m.toa)+'">'+
        '<span class="lop-v"></span><span class="lop-b"><b>'+esc(m.t)+'</b><small>'+esc(td&&td.xong?td.xong+'/'+td.tong+' bài':m.s)+'</small>'+(td&&td.xong?'<i class="lop-tt"><i style="width:'+Math.round(100*td.xong/Math.max(1,td.tong))+'%"></i></i>':'')+'</span>'+
        (homNay([m.id])?'<span class="lop-hn">✓ Hôm nay</span>':'')+'</a>'}).join('');
    var ben=c.ben.map(function(b){var go=b.truoc?truoc:sau,nhan=b.truoc?(truoc?'← '+tenDao(truoc):'← Bản đồ'):(sau?tenDao(sau)+' →':''),traiPhai=b.truoc||!b.phai?'left:1%':'right:1%';
      if(!nhan||(!ngang&&b.truoc))return '';
      return '<button class="lop-ben" type="button" data-go="'+go+'" style="'+traiPhai+';top:'+((b.y+(ngang?-54:150))/c.h*100).toFixed(2)+'%">'+esc(nhan)+'</button>'}).join('');
    var h='<div class="inner wide lopw"><div class="lop-dau"><button class="back big" type="button" data-go="">← Bản đồ</button><h2 class="plaque" id="tieu-de-dao" tabindex="-1">'+esc(ten)+'</h2>'+
      '<p class="lop-sub">'+esc(d.h)+' · '+nSo+' sổ tay'+(tv?' và trò chơi Toán Vui':'')+'</p>'+
      '<span class="lop-nut"><button class="kebtn" type="button" id="nut-ke" aria-expanded="false" aria-controls="ke">Kệ sách</button>'+(sau?'<button class="back big next" type="button" data-go="'+sau+'">'+esc(tenDao(sau))+' →</button>':'')+'</span></div>'+
      '<section class="lop-canh" id="canh" aria-label="'+esc(ten)+': bấm vào một bạn nhân vật để mở sổ tay"><div class="lop-map'+(kieu==='doc'?' doc':'')+'" id="lop-map">'+c.svg+a+ben+'</div></section>'+
      '<div id="ke" hidden><section class="sec" aria-labelledby="h-so"><h3 id="h-so">Sổ tay '+esc(d.ten.toLowerCase())+' <small>Bấm vào bìa để mở sổ tay</small></h3><div class="shelf"><div class="row">'+d.so.concat(chung).map(bookHTML).join('')+'</div><div class="plank" aria-hidden="true"></div></div></section>'+
      (d.choi.length?'<section class="sec" aria-labelledby="h-choi" style="margin-top:18px"><h3 id="h-choi">Trò chơi '+esc(d.ten.toLowerCase())+'</h3><div class="games">'+d.choi.map(function(x,i){return gameHTML(GAMES[x],i+nSo)}).join('')+'</div></section>':'')+'</div>'+
      '<p class="note">Bấm vào một bạn nhân vật để mở sổ tay của môn đó. Sổ tay và trò chơi mở ngay trong trang này.</p></div>';
    el.innerHTML=h; if(window.bkBind)window.bkBind();
    var map=$('#lop-map'),ke=$('#ke'),nk=$('#nut-ke'),s0=c.o.length?c.o[0].s:1;
    nk.onclick=function(){ke.hidden=!ke.hidden;nk.setAttribute('aria-expanded',String(!ke.hidden));nk.textContent=ke.hidden?'Kệ sách':'Ẩn kệ sách';if(!ke.hidden)ke.scrollIntoView({behavior:'smooth',block:'start'})};
    function co(){var w=map.clientWidth;if(w)map.style.fontSize=(w/c.w*10*s0).toFixed(3)+'px'}
    co();
    /* rê chuột hay chuyển tiêu điểm tới nhãn thì nhân vật nhảy mừng */
    map.querySelectorAll('.lop-a').forEach(function(x){var g=map.querySelector('.dv-ct[data-g="'+x.getAttribute('data-g')+'"]');if(!g)return;
      ['pointerenter','focus'].forEach(function(ev){x.addEventListener(ev,function(){g.classList.add('on')})});['pointerleave','blur'].forEach(function(ev){x.addEventListener(ev,function(){g.classList.remove('on')})})});
    /* đổi cỡ màn: giữ cỡ chữ theo bản đồ; qua ngưỡng ngang/dọc thì dựng lại */
    var doi=function(){if(!el.clientWidth||el.hidden)return;if(kieuLop(el)!==kieu){renderLopLai(k);return}co()},ro=window.ResizeObserver?new ResizeObserver(doi):null;if(ro)ro.observe(el);addEventListener('resize',doi);
    huy=function(){if(ro)ro.disconnect();removeEventListener('resize',doi)};
  }
  function renderLopLai(k){stop3d();if(location.hash.slice(1)===k)renderLop(k)}
`;
  repN("  function renderIsland(k){\n    stop3d(); $('#dao').classList.remove('full');\n    if(DAO[k].nhi){renderNhi(k);return}",
       JS+"  function renderIsland(k){\n    stop3d(); $('#dao').classList.remove('full');\n    if(/^lop-[1-5]$/.test(k)&&window.DaoVe){renderLop(k);return}\n    if(DAO[k].nhi){renderNhi(k);return}",1);

  /* ---- BẢN ĐỒ CHÍNH liền một khối (work/hub/bd, dựng bằng tools/ban-do.py) ----
     Ba đảo nhỏ Lớp 1, Lớp 2, Mở rộng trước đây là ba ảnh «đảo bay» dán đè lên tranh (nút .mini); nay đã vẽ thẳng vào tranh thành đảo biển
     có biển gỗ, nên ở đây: thay ảnh bản đồ + mặt nạ nước, bỏ ba nút .mini, thêm vùng bấm (.hot polygon) và chữ trên biển (.sign.nho)
     đúng kiểu ba đảo lớn, và sửa cấu hình cảnh động (tàu, thuyền buồm, cá voi đã rời tranh; thuyền con, bóng cá, vòng sóng tránh đảo mới). */
  const BD=ROOT+'/work/hub/bd';
  if(fs.existsSync(BD+'/bd.json')){
    const bd=JSON.parse(fs.readFileSync(BD+'/bd.json','utf8'));
    for(const f of ['map.webp','fx-nuoc-map.png','map-trai.webp','map-phai.webp'])fs.copyFileSync(BD+'/'+f,OUT+'/'+f);
    const cu=s.match(/[ \t]*<button class="mini" type="button" data-go="(?:lop-1|lop-2|mo-rong)"[^\n]*?<\/button>\n/g)||[];
    if(cu.length!==3)throw new Error('hub-dao: cần 3 nút .mini trên bản đồ, thấy '+cu.length);
    cu.forEach(x=>{s=s.split(x).join('')});
    const da=k=>'        <polygon data-go="'+k+'" points="'+bd[k].da+'"/>\n',
      chu=k=>'      <button class="sign nho" type="button" data-go="'+k+'" aria-label="'+bd[k].ten+'" style="left:'+bd[k].x+'%;top:'+bd[k].y+'%;font-size:'+bd[k].co+'em">'+bd[k].chu+'</button>\n';
    repN('        <polygon data-go="phong-choi" points="700,520 1000,500 1160,540 1260,650 1210,840 920,900 660,820 640,650"/>\n','        <polygon data-go="phong-choi" points="700,520 1000,500 1160,540 1260,650 1210,840 920,900 660,820 640,650"/>\n'+da('lop-1')+da('lop-2')+da('mo-rong'),1);
    repN('      <button class="sign" type="button" data-go="lop-3"',chu('lop-1')+chu('lop-2')+'      <button class="sign" type="button" data-go="lop-3"',1);
    repN('      <button class="hit" type="button" data-go="phong-choi"',chu('mo-rong')+'      <button class="hit" type="button" data-go="phong-choi"',1);
    repN("bob:[[46.5,46,56,59.5,'b'],[26.8,77,31.5,84.7,'b'],[75.5,56.5,82.5,67,'w'],[40,58,43.6,68.5,'k']]","bob:[[40,58,43.6,68.5,'k']]",1);
    repN("fish:[[38,52,46,56],[26,75,37,76],[86,57,96,58],[36,92.5,52,95]],ring:[[43,52],[56,47],[32,73],[20,78.5],[86,62],[47,95],[65,19],[88,64]]","fish:[[38,52,43.2,54.6],[56.8,49,58.8,55],[86,57,96,58],[36,92.5,52,95]],ring:[[43,52],[56,47],[37.9,71.2],[20,78.5],[73.2,57.6],[47,95],[65,19],[88,64]]",1);
    repN("boat:[[38,58,97,3.4,46],[62,68,22.5,1.5,30],[80,89,58.8,2.2,32]]","boat:[[38,58,97,3.4,46],[62,68,22.5,1.5,30],[39,43,53.8,2.2,32]]",1);
  }
  return s};
