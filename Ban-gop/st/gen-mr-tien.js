/* Bộ sinh câu hỏi về tiền (nạp sau gen-mr.js) – Sổ tay Tiền bạc cho trẻ, Oli.
   Đếm tiền, đổi tiền, tiền trả lại, đủ hay thiếu, tiết kiệm theo mục tiêu, ba chiếc lọ, bảng giá, đơn giá, giảm giá, tiền lãi, lãi khi bán hàng.
   Số tiền viết kiểu sách giáo khoa: 15 000 đồng (cách bằng dấu cách không xuống dòng). Tờ tiền chỉ là hình chữ nhật ghi số, không vẽ lại tiền thật. */
(function(M){
"use strict";
const ri=M.ri,pick=M.pick,shuffle=M.shuffle,so=M.so,TEN=M.TEN,esc=M.esc;
const NB=' ',N=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,NB),T=n=>N(n)+NB+'đồng';
const doc=s=>String(s).replace(/(\d) (?=\d{3})/g,'$1').replace(/(\d+)000000 đồng/g,'$1 triệu đồng').replace(/(\d+)000 đồng/g,'$1 nghìn đồng');
const tso=(ans,c)=>so(ans/1000,(c||[]).map(x=>x/1000)).map(x=>T(+x*1000));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const HANG=[['cái bút chì',3000,5000],['cục tẩy',2000,4000],['quyển vở',6000,12000],['cái thước kẻ',5000,8000],['hộp sữa',7000,9000],['chiếc bánh mì',10000,20000],['gói bim bim',5000,7000],['quyển truyện',20000,45000],['hộp bút màu',25000,60000],['cái kẹp tóc',4000,9000],['quả bóng bay',2000,5000]];
const gia=h=>ri(h[1]/1000,h[2]/1000)*1000;
const MAUTO={1000:'#eadfbf',2000:'#dccdb8',5000:'#bcd5f2',10000:'#f4e28e',20000:'#abc9f6',50000:'#f4b9d5',100000:'#b8e4b3',200000:'#f1baa4',500000:'#aae1e7'};
/* các tờ tiền: mỗi tờ một hình chữ nhật ghi mệnh giá */
function totien(ds){const w=92,h=42,per=Math.min(3,ds.length),rows=Math.ceil(ds.length/per);let s='';
  ds.forEach((v,i)=>{const x=4+(i%per)*(w+8),y=4+Math.floor(i/per)*(h+8);
    s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+(MAUTO[v]||'#eee')+'" stroke="#475569" stroke-width="1.6"/><rect x="'+(x+5)+'" y="'+(y+5)+'" width="'+(w-10)+'" height="'+(h-10)+'" rx="3" fill="none" stroke="#475569" stroke-width=".8" stroke-dasharray="3 2"/><text x="'+(x+w/2)+'" y="'+(y+27)+'" text-anchor="middle" font-size="'+(v>=100000?15:17)+'" font-weight="800" fill="#1f2937">'+N(v)+'</text>'});
  return M.svg(8+per*(w+8)-8,8+rows*(h+8)-8,s,'Các tờ tiền: '+ds.map(N).join(', ')+' đồng')}
/* bảng giá */
function banggia(rows){const W=288,h=30;let s='<rect x="2" y="2" width="'+(W-4)+'" height="'+(rows.length*h+34)+'" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="2"/><text x="'+(W/2)+'" y="24" text-anchor="middle" font-size="15" font-weight="800" fill="#92400e">BẢNG GIÁ</text>';
  rows.forEach((r,i)=>{const y=34+i*h;s+='<path d="M12 '+y+'H'+(W-12)+'" stroke="#e7c98a" stroke-width="1"/><text x="16" y="'+(y+21)+'" font-size="15" font-weight="700" fill="#1f2937">'+esc(r[0])+'</text><text x="'+(W-16)+'" y="'+(y+21)+'" text-anchor="end" font-size="15" font-weight="800" fill="#b91c1c">'+T(r[1])+'</text>'});
  return M.svg(W,rows.length*h+38,s,'Bảng giá: '+rows.map(r=>r[0]+' '+T(r[1])).join('; '))}
M.VE.totien=totien;M.VE.banggia=banggia;
M.them({
dem_tien(p){const menh=p.de?[1000,2000,5000,10000]:(p.lon?[10000,20000,50000,100000]:[1000,2000,5000,10000,20000,50000]),a=shuffle(menh).slice(0,2).sort((x,y)=>y-x),n1=ri(1,3),n2=ri(1,4),tong=a[0]*n1+a[1]*n2,ten=pick(TEN),ds=[];
  for(let i=0;i<n1;i++)ds.push(a[0]);for(let i=0;i<n2;i++)ds.push(a[1]);
  const q=ten+' có '+n1+' tờ '+T(a[0])+' và '+n2+' tờ '+T(a[1])+'. Hỏi '+ten+' có tất cả bao nhiêu tiền?';
  return {q:q,say:doc(q),opts:tso(tong,[a[0]+a[1],tong+a[1],tong-a[1],(n1+n2)*a[0]]),vis:totien(ds),ex:n1+' × '+N(a[0])+' = '+N(a[0]*n1)+' và '+n2+' × '+N(a[1])+' = '+N(a[1]*n2)+'. Cộng lại được '+T(tong)+'.',tag:'Đếm tiền'}},
doi_tien(p){const cap2=[[10000,5000],[10000,2000],[10000,1000],[20000,10000],[20000,5000],[20000,2000],[50000,10000],[50000,5000],[100000,50000],[100000,20000],[100000,10000],[200000,100000],[200000,50000],[500000,100000],[500000,50000]],c=pick(p.de?cap2.slice(0,8):cap2),ans=c[0]/c[1],q='Một tờ '+T(c[0])+' đổi được mấy tờ '+T(c[1])+'?';
  return {q:q,say:doc(q),opts:so(ans,[ans+1,ans-1,ans*2]),vis:totien([c[0]]),ex:N(c[1])+' × '+ans+' = '+N(c[0])+', nên đổi được '+ans+' tờ.',tag:'Đổi tiền'}},
tien_thua(p){const h=pick(HANG),g=gia(h),to=[10000,20000,50000,100000,200000,500000].filter(x=>x>g),dua=to[ri(0,Math.min(1,to.length-1))],thua=dua-g,ten=pick(TEN);
  const q=ten+' mua một '+h[0]+' giá '+T(g)+' và đưa cô bán hàng tờ '+T(dua)+'. Cô trả lại '+ten+' bao nhiêu tiền?';
  return {q:q,say:doc(q),opts:tso(thua,[dua+g,thua+1000,thua-1000,g]),ex:'Tiền trả lại = tiền đưa − giá hàng: '+N(dua)+' − '+N(g)+' = '+T(thua)+'.',tag:'Tiền trả lại'}},
du_tien(p){const hs=shuffle(HANG).slice(0,2),g=hs.map(gia),tong=g[0]+g[1],ten=pick(TEN),mua=ten+' mua một '+hs[0][0]+' giá '+T(g[0])+' và một '+hs[1][0]+' giá '+T(g[1])+'. ',cong='Hai món hết '+N(g[0])+' + '+N(g[1])+' = '+T(tong)+'. ';
  if(p.con||ri(0,1)){const co=tong+ri(1,15)*1000,q=ten+' có '+T(co)+'. '+mua+'Hỏi '+ten+' còn lại bao nhiêu tiền?';
    return {q:q,say:doc(q),opts:tso(co-tong,[co-g[0],co-g[1],tong,co-tong+1000]),ex:cong+'Còn lại: '+N(co)+' − '+N(tong)+' = '+T(co-tong)+'.',tag:'Tính tiền'}}
  const lech=pick([-5,-3,-2,-1,0,1,2,3,5,8])*1000,co=tong+lech,vd='Vừa đủ, không thừa đồng nào',q=ten+' có '+T(co)+'. '+ten+' muốn mua một '+hs[0][0]+' giá '+T(g[0])+' và một '+hs[1][0]+' giá '+T(g[1])+'. Hỏi '+ten+' có đủ tiền không?';
  const o=lech>0?['Đủ, còn thừa '+T(lech),'Thiếu '+T(lech),vd]:(lech<0?['Thiếu '+T(-lech),'Đủ, còn thừa '+T(-lech),vd]:[vd,'Đủ, còn thừa '+T(1000),'Thiếu '+T(1000)]);
  return {q:q,say:doc(q),opts:o,ex:cong+(lech>0?'Em có nhiều hơn '+T(lech)+' nên đủ tiền.':(lech<0?'Em có ít hơn '+T(-lech)+' nên chưa đủ.':'Đúng bằng số tiền em có.')),tag:'Đủ hay thiếu'}},
tiet_kiem(p){const v=ri(0,2),ten=pick(TEN),mon=pick(['bộ xếp hình','quả bóng đá','chiếc cặp mới','bộ bút màu','quyển truyện tranh','con gấu bông']);
  if(v===0){const tuan=pick([5000,10000,15000,20000]),k=ri(3,9),g=tuan*k,q=ten+' muốn mua '+mon+' giá '+T(g)+'. Mỗi tuần '+ten+' để dành '+T(tuan)+'. Sau mấy tuần thì '+ten+' đủ tiền?';
    return {q:q,say:doc(q),opts:so(k,[k+1,k-1,k+2]),ex:N(g)+' : '+N(tuan)+' = '+k+' tuần.',tag:'Tiết kiệm'}}
  if(v===1){const tuan=pick([5000,10000,20000]),k=ri(2,7),co=tuan*ri(1,4),g=co+tuan*k,q=ten+' muốn mua '+mon+' giá '+T(g)+'. '+ten+' đã có '+T(co)+' và mỗi tuần để dành thêm '+T(tuan)+'. Còn mấy tuần nữa thì '+ten+' đủ tiền?';
    return {q:q,say:doc(q),opts:so(k,[g/tuan,k+1,k-1]),ex:'Còn thiếu '+N(g)+' − '+N(co)+' = '+T(g-co)+'. '+N(g-co)+' : '+N(tuan)+' = '+k+' tuần.',tag:'Tiết kiệm'}}
  const ngay=pick([1000,2000,3000,5000]),t=ri(2,4),tong=ngay*7*t,q='Mỗi ngày '+ten+' bỏ lợn '+T(ngay)+'. Sau '+t+' tuần, '+ten+' để dành được bao nhiêu tiền?';
  return {q:q,say:doc(q),opts:tso(tong,[ngay*t,ngay*7,tong+ngay*7,tong-ngay*7]),ex:t+' tuần có '+(7*t)+' ngày. '+N(ngay)+' × '+(7*t)+' = '+T(tong)+'.',tag:'Tiết kiệm'}},
ba_lo(p){const tong=pick([50000,100000,200000,500000]),chia=pick([[5,4,1],[6,3,1],[4,4,2],[5,3,2],[7,2,1]]),lo=['tiết kiệm','chi tiêu','chia sẻ'],k=ri(0,2),phan=tong/10,ans=phan*chia[k],ten=pick(TEN);
  const q=ten+' được mừng tuổi '+T(tong)+' và chia thành 10 phần bằng nhau: '+chia[0]+' phần vào lọ tiết kiệm, '+chia[1]+' phần vào lọ chi tiêu, '+chia[2]+' phần vào lọ chia sẻ. Hỏi lọ '+lo[k]+' có bao nhiêu tiền?';
  return {q:q,say:doc(q),opts:tso(ans,[phan*chia[(k+1)%3],phan*chia[(k+2)%3],phan,tong]),ex:'Mỗi phần: '+N(tong)+' : 10 = '+T(phan)+'. Lọ '+lo[k]+': '+N(phan)+' × '+chia[k]+' = '+T(ans)+'.',tag:'Ba chiếc lọ'}},
gia_tong(p){const hs=shuffle(HANG).slice(0,3),g=hs.map(gia),n1=ri(1,3),n2=ri(1,2),tong=g[0]*n1+g[1]*n2,ten=pick(TEN),bang=shuffle(hs.map((h,i)=>[cap(h[0]),g[i]]));
  const q=ten+' xem bảng giá rồi mua '+n1+' '+hs[0][0]+' và '+n2+' '+hs[1][0]+'. Hỏi '+ten+' phải trả bao nhiêu tiền?';
  return {q:q,opts:tso(tong,[g[0]+g[1],tong+g[2],g[0]*n1,tong+1000]),vis:banggia(bang),_t:{bang:bang,mua:[[cap(hs[0][0]),n1],[cap(hs[1][0]),n2]]},ex:n1+' × '+N(g[0])+' = '+N(g[0]*n1)+' và '+n2+' × '+N(g[1])+' = '+N(g[1]*n2)+'. Cộng lại: '+T(tong)+'.',tag:'Bảng giá'}},
don_gia(p){const mon=pick([['chiếc bánh','Gói'],['hộp sữa','Lốc'],['cái bút','Hộp'],['quyển vở','Tập']]),u1=ri(2,9)*1000,lech=pick([0,-1000,1000,2000,-2000,1000,-1000]),u2=u1+lech>=1000?u1+lech:u1+1000,n1=ri(2,6);let n2=ri(2,8);if(n2===n1)n2++;
  const A=mon[1]+' A',B=mon[1]+' B',nhau='Hai loại như nhau',dung=u1<u2?A:(u2<u1?B:nhau);
  const q=A+' có '+n1+' '+mon[0]+', giá '+T(u1*n1)+'. '+B+' có '+n2+' '+mon[0]+', giá '+T(u2*n2)+'. Mua loại nào thì mỗi '+mon[0]+' rẻ hơn?';
  return {q:q,say:doc(q),opts:[dung].concat([A,B,nhau].filter(x=>x!==dung)),ex:A+': '+N(u1*n1)+' : '+n1+' = '+T(u1)+' một '+mon[0]+'. '+B+': '+N(u2*n2)+' : '+n2+' = '+T(u2)+' một '+mon[0]+'.',tag:'So sánh giá'}},
giam_gia(p){if(ri(0,3)===0){const g=ri(4,12)*1000,mon=pick([['hộp sữa chua','hộp'],['gói bánh','gói'],['chai nước','chai']]),q='Cửa hàng bán '+mon[0]+' giá '+T(g)+' một '+mon[1]+', đang có khuyến mãi mua 2 tặng 1. Lấy 3 '+mon[0]+' thì phải trả bao nhiêu tiền?';
    return {q:q,say:doc(q),opts:tso(2*g,[3*g,g,2*g+1000]),ex:'Mua 2 tặng 1 nghĩa là lấy 3 mà chỉ trả tiền 2: '+N(g)+' × 2 = '+T(2*g)+'.',tag:'Khuyến mãi'}}
  const pct=pick([10,20,25,50]),goc=pct===25?ri(1,10)*40000:ri(2,30)*10000,giam=goc*pct/100,mon=pick(['chiếc cặp','đôi giày','chiếc áo','bộ đồ chơi','chiếc mũ bảo hiểm']),hoi=ri(0,1),ans=hoi?giam:goc-giam;
  const q='Một '+mon+' giá '+T(goc)+', đang được giảm giá '+pct+'%. '+(hoi?'Hỏi người mua được giảm bao nhiêu tiền?':'Hỏi giá sau khi giảm là bao nhiêu?');
  return {q:q,say:doc(q),opts:tso(ans,[hoi?goc-giam:giam,goc-pct*1000,goc+giam,ans+10000]),ex:'Số tiền được giảm: '+N(goc)+' × '+pct+' : 100 = '+T(giam)+'.'+(hoi?'':' Giá sau khi giảm: '+N(goc)+' − '+N(giam)+' = '+T(goc-giam)+'.'),tag:'Giảm giá'}},
lai(p){const tr=pick([1,2,5,10,20,50]),r=pick([4,5,6,8,10]),l=tr*1000000*r/100,v=ri(0,1),ans=v?tr*1000000+l:l;
  const q='Bố gửi tiết kiệm '+tr+' triệu đồng ở ngân hàng với lãi suất '+r+'% một năm. Sau một năm, '+(v?'bố nhận về cả gốc và lãi':'tiền lãi')+' là bao nhiêu?';
  return {q:q,say:doc(q),opts:tso(ans,v?[tr*1000000+r*1000,l,tr*1000000+l*10]:[l/10,l*10,r*1000]),ex:'Tiền lãi: '+N(tr*1000000)+' × '+r+' : 100 = '+T(l)+'.'+(v?' Cả gốc và lãi: '+T(tr*1000000+l)+'.':''),tag:'Tiền lãi'}},
loi_nhuan(p){const sp=pick([['cốc nước chanh','cốc'],['chiếc vòng tay','chiếc'],['tấm thiệp','tấm'],['túi bánh quy','túi']]),n=ri(5,20),von=ri(2,6)*1000,ban=von+ri(1,5)*1000,chi=von*n,thu=ban*n,l=thu-chi,ten=pick(TEN);
  const q=ten+' làm '+n+' '+sp[0]+' để bán ở hội chợ của trường. Tiền mua nguyên liệu hết '+T(chi)+'. '+ten+' bán mỗi '+sp[1]+' giá '+T(ban)+' và bán hết. Hỏi '+ten+' lãi bao nhiêu tiền?';
  return {q:q,say:doc(q),opts:tso(l,[thu,chi,thu+chi,l+1000]),ex:'Tiền bán được: '+N(ban)+' × '+n+' = '+T(thu)+'. Tiền lãi = tiền bán được − tiền vốn: '+N(thu)+' − '+N(chi)+' = '+T(l)+'.',tag:'Vốn và lãi'}}
});
})(window.MRGen);
