/* Hồ sơ từng bé – Oli (bản gộp một trang).
   Tệp này phải nạp TRƯỚC mọi script khác của trang. Mỗi bé có một ngăn riêng trong bộ nhớ của trình duyệt:
   khoá k mà sổ tay hay trò chơi ghi sẽ được lưu thành «hs.<mã bé>/k», nên các sổ tay không phải sửa gì.
   Dữ liệu chỉ nằm trên máy và trình duyệt này; muốn mang sang máy khác thì dùng phần Sao lưu ở trang Hồ sơ. */
(function(){
  'use strict';
  var SP=Storage.prototype,G=SP.getItem,S=SP.setItem,R=SP.removeItem,LS=null,mem={};
  var REG='tuSach.hoSo',CHUNG={'tuSach.fx':1,'tuSach.hoSo':1},TOI_DA=8,LOAI='tu-sach-chip-gau-kien/ho-so',NHIEU='oli/nhieu-ho-so',chet=false;   /* chet: đã bấm «Xoá sạch», trang không ghi gì nữa cho tới khi tải lại */
  try{LS=window.localStorage;G.call(LS,REG)}catch(e){LS=null}
  var raw={
    get:function(k){try{return LS?G.call(LS,k):(Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:null)}catch(e){return null}},
    set:function(k,v){if(chet)return false;try{if(LS)S.call(LS,k,String(v));else mem[k]=String(v);return true}catch(e){return false}},
    del:function(k){try{if(LS)R.call(LS,k);else delete mem[k]}catch(e){}},
    keys:function(){var o=[];try{if(LS){for(var i=0;i<LS.length;i++)o.push(LS.key(i))}else o=Object.keys(mem)}catch(e){}return o}};
  var HINH=['🐻','🐜','🐰','🐱','🐼','🦊','🐯','🐸','🐵','🦁','🐧','🐢'];
  var HINH2=['🐬','🦋','🐙','🐨','🦒','🐝','🦉','🐳','🦜','🦖','🦄','🐉'],THEM=Object.create(null);   /* HINH2: con vật mua bằng ngọc của Oli; THEM: bộ lọc sao lưu do phần khác đăng kí */
  var MAU=['#E0663A','#2F7FD0','#2F9A5E','#8A5CC7','#E0567A','#0F8B8D','#D98A1E','#5B5BD6'];
  var co=function(a,x){return a.indexOf(x)>=0},coH=function(x){return co(HINH,x)||co(HINH2,x)};
  function ma(){return Math.random().toString(36).slice(2,8)+Math.random().toString(36).slice(2,4)}
  function moi(o,i){o=o||{};var lop=Math.floor(+o.lop)||0;return {id:ma(),ten:String(o.ten==null?'':o.ten).replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,24),lop:lop>=1&&lop<=5?lop:0,
    hinh:coH(o.hinh)?o.hinh:HINH[(i||0)%HINH.length],mau:co(MAU,o.mau)?o.mau:MAU[(i||0)%MAU.length],tao:Date.now()}}
  function luu(r){return raw.set(REG,JSON.stringify(r))}
  function doc(){var r=null;try{r=JSON.parse(raw.get(REG))}catch(e){}
    if(!r||typeof r!=='object'||!Array.isArray(r.ds))r={v:1,ds:[],dang:''};
    r.ds=r.ds.filter(function(h){return h&&typeof h==='object'&&/^[a-z0-9]{4,12}$/.test(h.id)}).slice(0,TOI_DA);
    if(!r.ds.length){r.ds=[moi({},0)];r.dang=r.ds[0].id;luu(r)}
    if(!r.ds.some(function(h){return h.id===r.dang})){r.dang=r.ds[0].id;luu(r)}
    return r}
  var reg=doc();
  function pre(i){return 'hs.'+(i||reg.dang)+'/'}
  function map(k){k=String(k);return CHUNG[k]||k.indexOf('hs.')===0?k:pre()+k}
  function rieng(st){try{return st!==window.sessionStorage}catch(e){return true}}
  SP.getItem=function(k){return G.call(this,rieng(this)?map(k):k)};
  SP.setItem=function(k,v){if(chet&&rieng(this))return;return S.call(this,rieng(this)?map(k):k,v)};
  SP.removeItem=function(k){return R.call(this,rieng(this)?map(k):k)};
  /* dữ liệu nhập từ tệp sao lưu: chỉ nhận những khoá đã biết và ép về đúng khuôn, phần còn lại bỏ */
  var MA=/^[A-Za-z0-9_-]{1,40}$/;
  function sach(k,v){var o;try{o=JSON.parse(v)}catch(e){return null}
    if(THEM[k]){try{var r=THEM[k](o);return r==null?null:JSON.stringify(r)}catch(e){return null}}
    if(/^bk\.[a-z0-9-]{1,40}$/.test(k)){if(!o||typeof o!=='object'||!o.s||typeof o.s!=='object')return null;var s={},n=0;
      Object.keys(o.s).forEach(function(b){var x=o.s[b];if(MA.test(b)&&(x===1||x===2||x===3)&&n++<600)s[b]=x});
      return JSON.stringify({s:s,read:o.read!==false,last:(typeof o.last==='number'&&isFinite(o.last))||(typeof o.last==='string'&&MA.test(o.last))?o.last:0})}
    if(k==='tuSach.v2'){if(!o||typeof o!=='object')return null;var log=(Array.isArray(o.log)?o.log:[]).filter(function(r){return r&&/^\d{4}-\d\d-\d\d$/.test(r.d)&&MA.test(r.id)&&(r.k==='book'||r.k==='game')&&/^[a-z0-9-]{0,12}$/.test(r.m||'')})
        .map(function(r){return {d:r.d,id:r.id,k:r.k,m:r.m||''}}).slice(-3000);
      return JSON.stringify({ten:String(o.ten||'').replace(/[\u0000-\u001f<>]/g,'').slice(0,24),log:log})}
    if(k==='nk'){if(!Array.isArray(o))return null;var num=function(x){return typeof x==='number'&&isFinite(x)&&x>=0};
      return JSON.stringify(o.filter(function(r){return Array.isArray(r)&&r.length===6&&num(r[0])&&MA.test(String(r[1]))&&MA.test(String(r[2]))&&num(r[3])&&num(r[4])&&r[3]<=r[4]&&r[4]<=50&&(r[5]===1||r[5]===2||r[5]===3)}).slice(-600))}
    if(/^toan[12]Best$/.test(k))return typeof o==='number'&&isFinite(o)&&o>=0&&o<1e7?JSON.stringify(Math.floor(o)):null;
    if(/^toan[12]Read$/.test(k))return typeof o==='boolean'?JSON.stringify(o):null;
    return null}
  window.HS={
    ok:!!LS,HINH:HINH.slice(),HINH2:HINH2.slice(),MAU:MAU.slice(),TOI_DA:TOI_DA,
    locThem:function(k,fn){if(/^[a-z]{1,12}$/.test(k)&&typeof fn==='function')THEM[k]=fn},
    ds:function(){reg=doc();return reg.ds.map(function(h){return {id:h.id,ten:String(h.ten||''),lop:+h.lop||0,hinh:coH(h.hinh)?h.hinh:HINH[0],mau:co(MAU,h.mau)?h.mau:MAU[0],tao:+h.tao||0}})},
    dang:function(){var a=this.ds();for(var i=0;i<a.length;i++)if(a[i].id===reg.dang)return a[i];return a[0]},
    goi:function(h){var a=this.ds();for(var i=0;i<a.length;i++)if(a[i].id===h.id)return h.ten||('Bé '+(i+1));return h.ten||'Bé'},
    chon:function(i){reg=doc();if(!reg.ds.some(function(h){return h.id===i}))return false;reg.dang=i;return luu(reg)},
    them:function(o){reg=doc();if(reg.ds.length>=TOI_DA)return null;var h=moi(o,reg.ds.length);reg.ds.push(h);return luu(reg)?h:null},
    sua:function(i,o){reg=doc();var m=moi(o||{},0);reg.ds.forEach(function(h){if(h.id!==i)return;if(o&&'ten' in o)h.ten=m.ten;if(o&&'lop' in o)h.lop=m.lop;if(o&&coH(o.hinh))h.hinh=o.hinh;if(o&&co(MAU,o.mau))h.mau=o.mau});return luu(reg)},
    xoa:function(i){reg=doc();if(reg.ds.length<2||!reg.ds.some(function(h){return h.id===i}))return false;var p=pre(i);raw.keys().forEach(function(k){if(k&&k.indexOf(p)===0)raw.del(k)});
      reg.ds=reg.ds.filter(function(h){return h.id!==i});if(reg.dang===i)reg.dang=reg.ds[0].id;return luu(reg)},
    doc:function(i,k,d){try{var v=raw.get(pre(i)+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
    log:function(k,b,d,t,s){try{var a=this.doc(reg.dang,'nk',[]);if(!Array.isArray(a))a=[];a.push([Date.now(),String(k),String(b),+d||0,+t||0,+s||0]);if(a.length>600)a=a.slice(a.length-600);raw.set(pre()+'nk',JSON.stringify(a))}catch(e){}},
    xuat:function(i){var h=null;this.ds().forEach(function(x){if(x.id===i)h=x});if(!h)return null;var o={loai:LOAI,v:1,luc:new Date().toISOString(),hoSo:{ten:h.ten,lop:h.lop,hinh:h.hinh,mau:h.mau},dl:{}},p=pre(i);
      raw.keys().forEach(function(k){if(k&&k.indexOf(p)===0){var v=sach(k.slice(p.length),raw.get(k));if(v!=null)o.dl[k.slice(p.length)]=v}});return o},
    /* mọi hồ sơ trên máy trong một tệp, dùng cho «Chuyển sang máy khác» */
    xuatNhieu:function(){var t=this,ds=[];t.ds().forEach(function(h){var o=t.xuat(h.id);if(o)ds.push({hoSo:o.hoSo,dl:o.dl})});return {loai:NHIEU,v:1,luc:new Date().toISOString(),ds:ds}},
    nhap:function(o){
      if(o&&typeof o==='object'&&o.loai===NHIEU){   /* tệp nhiều hồ sơ: nhận lần lượt, mỗi hồ sơ thành một hồ sơ mới; máy đầy thì dừng và báo còn sót mấy hồ sơ */
        var ds=(Array.isArray(o.ds)?o.ds:[]).filter(function(x){return x&&typeof x==='object'&&x.hoSo&&typeof x.hoSo==='object'&&x.dl&&typeof x.dl==='object'}).slice(0,TOI_DA),xong=[],so=0,loi='';
        if(!ds.length)return {loi:'Tệp này không có hồ sơ nào đọc được.'};
        for(var i=0;i<ds.length;i++){var r=this.nhap({loai:LOAI,hoSo:ds[i].hoSo,dl:ds[i].dl});if(r.loi){loi=r.loi;break}xong.push(r.hoSo);so+=r.so}
        return xong.length?{hoSo:xong[0],so:so,nhieu:xong,sot:ds.length-xong.length}:{loi:loi}}
      if(!o||typeof o!=='object'||o.loai!==LOAI||!o.hoSo||typeof o.hoSo!=='object'||!o.dl||typeof o.dl!=='object')return {loi:'Tệp này không phải bản sao lưu hồ sơ của Oli.'};
      reg=doc();if(reg.ds.length>=TOI_DA)return {loi:'Đã đủ '+TOI_DA+' hồ sơ. Hãy xoá bớt một hồ sơ rồi thử lại.'};
      var h=moi(o.hoSo,reg.ds.length);reg.ds.push(h);if(!luu(reg))return {loi:'Trình duyệt không cho lưu dữ liệu.'};
      var p=pre(h.id),n=0;Object.keys(o.dl).slice(0,200).forEach(function(k){var v=typeof o.dl[k]==='string'&&o.dl[k].length<600000?sach(k,o.dl[k]):null;if(v!=null&&raw.set(p+k,v))n++});
      return {hoSo:h,so:n}},
    /* «Xoá sạch»: xoá mọi hồ sơ, cài đặt chung và cả tiến độ lưu kiểu cũ (trang rời cùng địa chỉ). Sau lệnh này trang KHÔNG ghi thêm gì cho tới khi tải lại,
       để số liệu còn nằm trong bộ nhớ của trang (điểm, ngọc…) không bị ghi ngược trở lại. Trả về số mục đã xoá. */
    xoaSach:function(){var n=0;raw.keys().forEach(function(k){if(k&&(k.indexOf('hs.')===0||CHUNG[k]||/^(bk\.[a-z0-9-]{1,40}|tuSach\.[A-Za-z0-9]{1,12}|toan\d(Best|Read)|nk|oli)$/.test(k))){raw.del(k);n++}});chet=true;return n}
  };
  /* trong bản gộp, liên kết nội bộ mở ngay trong khung này (không nhảy ra cửa sổ ngoài) */
  document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(a&&a.target==='_top'&&a.origin===location.origin)a.target='_self'},true);
})();

/* Điểm nạp chung duy nhất của 15 ứng dụng gốc. Không thay đổi cách lưu hồ sơ. */
(function (script) {
  if (!script || script.getAttribute('src') !== '../../hs.js') return;
  const route = location.pathname.match(/\/app\/([a-z0-9-]+)\/(?:index\.html)?$/);
  if (!route) return;
  document.documentElement.dataset.oliApp = route[1];
  const theme = document.createElement('link');
  theme.rel = 'stylesheet';
  theme.setAttribute('blocking','render');
  theme.href = new URL('classic.css', script.src).href;
  document.head.appendChild(theme);
})(document.currentScript);
