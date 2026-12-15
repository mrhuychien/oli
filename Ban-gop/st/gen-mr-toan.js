/* Bộ sinh câu hỏi Toán tư duy (nạp sau gen-mr.js) – Oli.
   Bốn mạch: tính nhẩm – tính nhanh, sơ đồ đoạn thẳng, quy luật và suy luận, bài toán kinh điển. Đề bài và lời giải đều tự soạn. */
(function(M){
"use strict";
const ri=M.ri,pick=M.pick,shuffle=M.shuffle,so=M.so,TEN=M.TEN,DO=M.DO,hai=M.hai,thanh=M.thanh,can=M.can,HINH=M.HINH;
const T1='Tính nhẩm',T2='Sơ đồ đoạn thẳng',T3='Suy luận',T4='Bài toán kinh điển',T5='Quy luật',T6='Tính nhanh',VANG='#fde68a';
const rep=(x,n)=>{const a=[];for(let i=0;i<n;i++)a.push(x);return a};
const ucln=(a,b)=>b?ucln(b,a%b):a;
const NANG=[['quả dưa hấu','🍉'],['quả dứa','🍍'],['quả cam','🍊'],['quả chanh','🍋'],['quả dâu','🍓']];
M.them({
/* ================= tính nhẩm bậc 1 ================= */
tach10(p){const c=p.hai?ri(1,7)*10:0,a=ri(6,9),b=ri(11-a,9),bu=10-a,du=b-bu,A=c+a,ans=A+b;
  if(ri(0,2)===0)return {q:'Để tính '+A+' + '+b+', em tách '+b+' thành '+bu+' và mấy để có số tròn chục?',opts:so(du,[bu,b,a]),ex:A+' + '+bu+' = '+(A+bu)+', còn lại '+du+': '+(A+bu)+' + '+du+' = '+ans+'.',tag:T1};
  return {q:'Tính nhẩm: '+A+' + '+b+' = ?',opts:so(ans,[ans-1,ans+1,ans+10,ans-10]),ex:'Tách '+b+' = '+bu+' + '+du+'. '+A+' + '+bu+' = '+(A+bu)+', rồi '+(A+bu)+' + '+du+' = '+ans+'.',tag:T1}},
cong9(p){const k=pick(p.so||[9]),tr=Math.ceil(k/10)*10,bu=tr-k,x=ri(12,(p.max||99)-k),ans=x+k;
  return {q:'Tính nhẩm: '+x+' + '+k+' = ?',opts:so(ans,[x+tr,ans-1,ans-10,ans+10]),ex:'Cộng '+tr+' trước: '+x+' + '+tr+' = '+(x+tr)+', rồi bớt '+bu+': '+ans+'.',tag:T1}},
tru9(p){const k=pick(p.so||[9]),tr=Math.ceil(k/10)*10,bu=tr-k,x=ri(tr+3,p.max||99),ans=x-k;
  return {q:'Tính nhẩm: '+x+' − '+k+' = ?',opts:so(ans,[x-tr,ans+1,ans+10,ans-10]),ex:'Trừ '+tr+' trước: '+x+' − '+tr+' = '+(x-tr)+', rồi thêm lại '+bu+': '+ans+'.',tag:T1}},
demtoi(p){const tr=ri(2,9)*10,l=ri(1,4),r=ri(1,5),b=tr-l,a=tr+r,ans=l+r;
  return {q:'Tính nhẩm: '+a+' − '+b+' = ?',opts:so(ans,[ans+10,Math.abs(r-l)||ans+2,ans+1,ans-1]),ex:'Đếm thêm từ '+b+': đến '+tr+' là '+l+', đến '+a+' là thêm '+r+' nữa. Hiệu là '+l+' + '+r+' = '+ans+'.',tag:T1}},
gopcap(p){const a=ri(1,9),c=ri(2,9),A=(p.hai?ri(1,6)*10:0)+a,b=10-a,t=A+b;
  if(p.bon){const d=10-c,ans=t+10;return {q:'Tính nhẩm bằng cách ghép cặp: '+A+' + '+c+' + '+b+' + '+d+' = ?',opts:so(ans,[ans-10,ans+10,ans-1,ans+1]),ex:'Ghép '+A+' + '+b+' = '+t+' và '+c+' + '+d+' = 10. Cộng lại: '+t+' + 10 = '+ans+'.',tag:T1}}
  const ans=t+c;return {q:'Tính nhẩm bằng cách ghép cặp: '+A+' + '+c+' + '+b+' = ?',opts:so(ans,[ans-10,ans+10,ans-1,ans+1]),ex:'Ghép '+A+' + '+b+' = '+t+' trước, rồi cộng '+c+': '+ans+'.',tag:T1}},
/* ================= tính nhẩm bậc 2 ================= */
nhan5(p){const n=ri(6,44)*2,ans=5*n;return {q:'Tính nhẩm: 5 × '+n+' = ?',opts:so(ans,[ans+10,ans-10,ans+5,10*n]),ex:'Nhân 5 là nhân 10 rồi chia đôi: '+n+' × 10 = '+(10*n)+', một nửa là '+ans+'.',tag:T1}},
nhan9(p){const n=ri(12,p.max||35),ans=9*n;return {q:'Tính nhẩm: 9 × '+n+' = ?',opts:so(ans,[10*n-1,11*n,ans+10,ans-9]),ex:'Nhân 9 là nhân 10 rồi bớt đi chính số đó: '+(10*n)+' − '+n+' = '+ans+'.',tag:T1}},
nhan11(p){let a,b;do{a=ri(1,9);b=ri(1,9)}while(p.nho?(a+b<10||a===9):(a+b>9));const n=10*a+b,s=a+b,ans=11*n;
  return {q:'Tính nhẩm: 11 × '+n+' = ?',opts:so(ans,shuffle([ans+110,ans-110,ans+11,ans-11,ans+10,ans-10])),
   ex:s<10?('Viết '+a+', rồi viết '+a+' + '+b+' = '+s+' vào giữa, rồi viết '+b+': '+ans+'.'):(a+' + '+b+' = '+s+': viết '+(s-10)+' vào giữa và nhớ 1 sang hàng trăm ('+a+' + 1 = '+(a+1)+'), cuối cùng là '+b+': '+ans+'.'),tag:T1}},
gapdoi(p){const k=p.k||pick([4,4,8]),n=k===4?ri(13,49):ri(12,25),ans=k*n;
  return {q:'Tính nhẩm: '+k+' × '+n+' = ?',opts:so(ans,[2*n,ans+4,ans-4,ans+10]),ex:k===4?('Gấp đôi hai lần: '+n+' → '+(2*n)+' → '+ans+'.'):('Gấp đôi ba lần: '+n+' → '+(2*n)+' → '+(4*n)+' → '+ans+'.'),tag:T1}},
nhantach(p){const a=ri(3,9),c=pick(p.chuc||[1,1,2]),b=ri(2,9),n=10*c+b,ans=a*n;
  return {q:'Tính nhẩm: '+a+' × '+n+' = ?',opts:so(ans,[a*10*c+b,ans+a,ans-a,ans+10]),ex:'Tách '+n+' = '+(10*c)+' + '+b+': '+a+' × '+(10*c)+' = '+(a*10*c)+', '+a+' × '+b+' = '+(a*b)+'. Cộng lại: '+ans+'.',tag:T1}},
chia5(p){const k=ri(12,60),n=5*k;return {q:'Tính nhẩm: '+n+' : 5 = ?',opts:so(k,[k+2,k-2,k+10,k-1]),ex:'Chia 5 là nhân 2 rồi chia 10: '+n+' × 2 = '+(2*n)+', '+(2*n)+' : 10 = '+k+'.',tag:T1}},
/* ================= tính nhanh bậc 3 ================= */
nhan25(p){const m=ri(2,12),n=4*m,ans=25*n;return {q:'Tính nhẩm: 25 × '+n+' = ?',opts:so(ans,[ans+100,ans-100,ans+25,10*n]),ex:'25 × 4 = 100. Vì '+n+' = 4 × '+m+' nên 25 × '+n+' = 100 × '+m+' = '+ans+'.',tag:T1}},
nhan99(p){const n=ri(3,25),ans=99*n;return {q:'Tính nhẩm: 99 × '+n+' = ?',opts:so(ans,[100*n-1,101*n,ans-100,ans+10]),ex:'99 = 100 − 1 nên 99 × '+n+' = '+(100*n)+' − '+n+' = '+ans+'.',tag:T1}},
nhan101(p){const n=ri(12,89),ans=101*n;return {q:'Tính nhẩm: 101 × '+n+' = ?',opts:so(ans,[100*n+1,110*n,ans+100,ans-101]),ex:'101 = 100 + 1 nên 101 × '+n+' = '+(100*n)+' + '+n+' = '+ans+'.',tag:T1}},
nhom(p){const t=ri(0,3);
  if(t===0){const a=ri(12,89),b=ri(2,8),c=10-b,ans=a*10;return {q:'Tính nhanh: '+a+' × '+b+' + '+a+' × '+c+' = ?',opts:so(ans,[ans+a,ans-a,a*b+c,ans+100]),ex:'Hai tích cùng có thừa số '+a+': '+a+' × ('+b+' + '+c+') = '+a+' × 10 = '+ans+'.',tag:T6}}
  if(t===1){const a=ri(12,89),c=ri(2,9),b=c+10,ans=a*10;return {q:'Tính nhanh: '+a+' × '+b+' − '+a+' × '+c+' = ?',opts:so(ans,[ans+a,ans-a,ans+100,a*b-c]),ex:'Hai tích cùng có thừa số '+a+': '+a+' × ('+b+' − '+c+') = '+a+' × 10 = '+ans+'.',tag:T6}}
  if(t===2){const k=ri(3,19),ans=100*k;return {q:'Tính nhanh: 25 × '+k+' × 4 = ?',opts:so(ans,[ans+100,ans-100,25*k,10*k]),ex:'Đổi chỗ để nhân 25 × 4 = 100 trước: 100 × '+k+' = '+ans+'.',tag:T6}}
  const k=ri(3,12),ans=1000*k;return {q:'Tính nhanh: 125 × '+k+' × 8 = ?',opts:so(ans,[ans+1000,ans-1000,100*k,125*k]),ex:'Đổi chỗ để nhân 125 × 8 = 1000 trước: 1000 × '+k+' = '+ans+'.',tag:T6}},
gauss(p){const t=ri(0,2);
  if(t===0){const n=pick([10,20,30,40,50,100]),ans=n*(n+1)/2;return {q:'Tính nhanh: 1 + 2 + 3 + … + '+n+' = ?',opts:so(ans,[n*(n+1),n*n/2,ans-n,ans+n]),ex:'Ghép cặp đầu – cuối: 1 + '+n+' = '+(n+1)+', 2 + '+(n-1)+' = '+(n+1)+'… Có '+(n/2)+' cặp nên tổng là '+(n+1)+' × '+(n/2)+' = '+ans+'.',tag:T6}}
  if(t===1){const m=pick([10,20,25,30,50]),ans=m*(m+1);return {q:'Tính nhanh: 2 + 4 + 6 + … + '+(2*m)+' = ?',opts:so(ans,[ans/2,m*m,ans+2*m,ans-2*m]),ex:'Dãy có '+m+' số. Tổng = (số đầu + số cuối) × số các số : 2 = (2 + '+(2*m)+') × '+m+' : 2 = '+ans+'.',tag:T6}}
  const d=pick([5,10,3]),m=pick([10,20]),ans=d*m*(m+1)/2;return {q:'Tính nhanh: '+d+' + '+(2*d)+' + '+(3*d)+' + … + '+(d*m)+' = ?',opts:so(ans,[d*m*(m+1),ans-d*m,ans+d*m,m*(m+1)/2]),ex:'Dãy có '+m+' số. Tổng = (số đầu + số cuối) × số các số : 2 = ('+d+' + '+(d*m)+') × '+m+' : 2 = '+ans+'.',tag:T6}},
bp5(p){const a=ri(1,9),n=10*a+5,ans=n*n;return {q:'Tính nhẩm: '+n+' × '+n+' = ?',opts:so(ans,[a*a*100+25,ans+100,ans-100,ans+25]),ex:'Lấy '+a+' × '+(a+1)+' = '+(a*(a+1))+', viết thêm 25 vào sau: '+ans+'.',tag:T1}},
/* ================= quy luật ================= */
ql_vitri(p){const m=pick([[0,1],[0,1,2],[0,0,1],[0,1,2,3],[0,1,1]]),tk=shuffle([0,1,2,3]),u=m.map(i=>tk[i]),L=u.length,N=ri(3*L+1,p.max||30),r=N%L,a=u[(N-1)%L],seq=[];
  for(let i=0;i<2*L;i++)seq.push(u[i%L]);
  return {q:'Các hình cứ lặp lại theo quy luật như hình vẽ. Hình thứ '+N+' là hình gì?',opts:[HINH[a].n].concat(shuffle([0,1,2,3].filter(k=>k!==a)).slice(0,2).map(k=>HINH[k].n)),vis:M.dayhinh(seq),
   ex:'Mỗi nhóm lặp có '+L+' hình. '+N+' : '+L+' = '+Math.floor(N/L)+(r?' (dư '+r+') nên hình thứ '+N+' giống hình thứ '+r+' của nhóm.':' (không dư) nên hình thứ '+N+' giống hình cuối của nhóm.'),tag:T5}},
ql_tang(p){const t=ri(0,p.kho?4:2),s=[];let ex='';
  if(t===0){let a=ri(1,5);const d=ri(1,2);for(let i=0;i<6;i++){s.push(a);a+=d+i}ex='Khoảng cách giữa hai số liền nhau tăng dần: +'+d+', +'+(d+1)+', +'+(d+2)+'…'}
  else if(t===1){let a=ri(1,5);for(let i=0;i<6;i++){s.push(a);a*=2}ex='Mỗi số gấp đôi số đứng trước.'}
  else if(t===2){let a=ri(1,3),b=a+ri(1,3);for(let i=0;i<6;i++){s.push(a);const c=a+b;a=b;b=c}ex='Từ số thứ ba, mỗi số bằng tổng hai số đứng ngay trước nó.'}
  else if(t===3){const k=ri(1,4);for(let i=0;i<6;i++)s.push((i+k)*(i+k));ex='Đây là các số '+k+' × '+k+', '+(k+1)+' × '+(k+1)+', '+(k+2)+' × '+(k+2)+'…'}
  else{let a=ri(1,3);for(let i=0;i<6;i++){s.push(a);a=a*2+1}ex='Mỗi số bằng số đứng trước nhân 2 rồi cộng 1.'}
  const ans=s[5];return {q:'Số tiếp theo của dãy: '+s.slice(0,5).join(', ')+', … là số nào?',opts:so(ans,[2*s[4]-s[3],ans+1,ans-1,ans+2]),ex:ex+' Số tiếp theo là '+ans+'.',tag:T5}},
may_so(p){const lv=p.lv||1;let f,ex,lo=1;
  if(lv===1){const k=ri(2,9),tru=ri(0,2)===0;f=x=>tru?x-k:x+k;ex='Quy tắc của máy: '+(tru?'bớt đi ':'cộng thêm ')+k+'.';if(tru)lo=k+1}
  else{const k=ri(2,5),c=lv===2?0:ri(1,5),tru=lv===3&&ri(0,1)===1;f=x=>k*x+(tru?-c:c);ex='Quy tắc của máy: nhân với '+k+(c?(tru?' rồi bớt ':' rồi cộng ')+c:'')+'.';if(tru)lo=3}
  const xs=shuffle([0,1,2,3,4,5,6,7,8].map(i=>lo+i)).slice(0,4),h=xs[3],ins=xs.slice(0,3).sort((a,b)=>a-b),ans=f(h);
  return {q:'Chiếc máy biến số theo một quy tắc bí mật: '+ins.map(x=>x+' → '+f(x)).join(', ')+'. Bỏ số '+h+' vào thì ra số mấy?',opts:so(ans,[ans+1,ans-1,2*h,h+ins[0]]),ex:ex+' Vậy '+h+' → '+ans+'.',tag:T5}},
/* ================= sơ đồ đoạn thẳng bậc 1 ================= */
sd_gop(p){const n=hai(),d=pick(DO),lon=(p.max||20)>20,a=lon?ri(12,55):ri(3,11),b=lon?ri(11,Math.min(44,99-a)):ri(2,9),ans=a+b;
  return {q:n[0]+' có '+a+' '+d+', '+n[1]+' có '+b+' '+d+'. Hỏi cả hai bạn có bao nhiêu '+d+'?',opts:so(ans,[Math.abs(a-b),ans+1,ans-1,ans+10]),vis:thanh([{p:[[a,String(a)],[b,String(b)]]}],{duoi:'?'}),ex:'Gộp hai phần lại: '+a+' + '+b+' = '+ans+'.',tag:T2}},
sd_phan(p){const n=hai(),d=pick(DO),lon=(p.max||20)>20,a=lon?ri(12,55):ri(3,11),b=lon?ri(11,Math.min(44,99-a)):ri(2,9),T=a+b;
  return {q:'Hai bạn '+n[0]+' và '+n[1]+' có tất cả '+T+' '+d+', trong đó '+n[0]+' có '+a+' '+d+'. Hỏi '+n[1]+' có bao nhiêu '+d+'?',opts:so(b,[T+a,b+1,b-1,a]),vis:thanh([{p:[[a,String(a)],[b,'?','?']]}],{duoi:String(T)}),ex:'Lấy tất cả bớt đi phần đã biết: '+T+' − '+a+' = '+b+'.',tag:T2}},
sd_hon(p){const n=hai(),d=pick(DO),lon=(p.max||20)>20,a=lon?ri(15,60):ri(5,12),k=lon?ri(6,Math.min(25,a-5)):ri(2,Math.min(6,a-2));
  if(ri(0,1)){const ans=a-k;return {q:n[0]+' có '+a+' '+d+'. '+n[1]+' có ít hơn '+n[0]+' '+k+' '+d+'. Hỏi '+n[1]+' có bao nhiêu '+d+'?',opts:so(ans,[a+k,ans+1,ans-1,k]),vis:thanh([{n:n[0],p:[[ans,''],[k,String(k),VANG]],t:String(a)},{n:n[1],p:[[ans,'?','?']]}]),ex:'Ít hơn thì bớt đi: '+a+' − '+k+' = '+ans+'.',tag:T2}}
  const ans=a+k;return {q:n[0]+' có '+a+' '+d+'. '+n[1]+' có nhiều hơn '+n[0]+' '+k+' '+d+'. Hỏi '+n[1]+' có bao nhiêu '+d+'?',opts:so(ans,[a-k,ans+1,ans-1,k]),vis:thanh([{n:n[0],p:[[a,String(a)]]},{n:n[1],p:[[a,''],[k,String(k),VANG]],t:'?'}]),ex:'Nhiều hơn thì thêm vào: '+a+' + '+k+' = '+ans+'.',tag:T2}},
sd_bay(p){const n=hai(),d=pick(DO),lon=(p.max||20)>20,a=lon?ri(20,60):ri(6,12),k=lon?ri(6,Math.min(25,a-5)):ri(2,Math.min(5,a-3));
  if(ri(0,1)){const ans=a-k;return {q:n[0]+' có '+a+' '+d+'. '+n[0]+' có nhiều hơn '+n[1]+' '+k+' '+d+'. Hỏi '+n[1]+' có bao nhiêu '+d+'?',opts:so(ans,[a+k,ans+1,ans-1,k]),vis:thanh([{n:n[0],p:[[ans,''],[k,String(k),VANG]],t:String(a)},{n:n[1],p:[[ans,'?','?']]}]),ex:n[0]+' nhiều hơn '+n[1]+' nghĩa là '+n[1]+' ít hơn '+n[0]+': '+a+' − '+k+' = '+ans+'.',tag:T2}}
  const ans=a+k;return {q:n[0]+' có '+a+' '+d+'. '+n[0]+' có ít hơn '+n[1]+' '+k+' '+d+'. Hỏi '+n[1]+' có bao nhiêu '+d+'?',opts:so(ans,[a-k,ans+1,ans-1,k]),vis:thanh([{n:n[0],p:[[a,String(a)]]},{n:n[1],p:[[a,''],[k,String(k),VANG]],t:'?'}]),ex:n[0]+' ít hơn '+n[1]+' nghĩa là '+n[1]+' nhiều hơn '+n[0]+': '+a+' + '+k+' = '+ans+'.',tag:T2}},
sd_2buoc(p){const n=hai(),d=pick(DO),lon=(p.max||20)>20,a=lon?ri(12,40):ri(4,9),k=lon?ri(5,Math.min(18,a-4)):ri(1,Math.min(4,a-2)),kem=ri(0,1)===1,b=kem?a-k:a+k,ans=a+b;
  return {q:n[0]+' có '+a+' '+d+'. '+n[1]+' có '+(kem?'ít hơn ':'nhiều hơn ')+n[0]+' '+k+' '+d+'. Hỏi cả hai bạn có bao nhiêu '+d+'?',opts:so(ans,[b,2*a,a+k,ans+1]),
   vis:thanh(kem?[{n:n[0],p:[[b,''],[k,String(k),VANG]]},{n:n[1],p:[[b,'']]}]:[{n:n[0],p:[[a,String(a)]]},{n:n[1],p:[[a,''],[k,String(k),VANG]]}],{tong:'?'}),
   ex:'Bước 1: '+n[1]+' có '+a+(kem?' − ':' + ')+k+' = '+b+'. Bước 2: cả hai bạn có '+a+' + '+b+' = '+ans+'.',tag:T2}},
sd_cho(p){const n=hai(),d=pick(DO),c=ri(2,p.lon?12:5),b=ri(3,p.lon?30:9),a=b+2*c;
  return {q:n[0]+' có '+a+' '+d+'. Nếu '+n[0]+' cho '+n[1]+' '+c+' '+d+' thì hai bạn có số '+d+' bằng nhau. Hỏi lúc đầu '+n[1]+' có bao nhiêu '+d+'?',opts:so(b,[a-c,a+c,b+1,b-1]),
   vis:thanh([{n:n[0],p:[[b,''],[c,String(c),VANG],[c,String(c),VANG]],t:String(a)},{n:n[1],p:[[b,'?','?']]}]),
   ex:'Cho đi '+c+' mà vẫn bằng bạn, nghĩa là lúc đầu '+n[0]+' nhiều hơn '+n[1]+' hai lần '+c+', tức là '+(2*c)+'. Vậy '+n[1]+' có '+a+' − '+(2*c)+' = '+b+'.',tag:T2}},
/* ================= sơ đồ đoạn thẳng bậc 2: gấp – giảm ================= */
sd_gap(p){const n=hai(),d=pick(DO),a=ri(3,p.max||9),k=ri(2,p.k||5),v=p.v!=null?p.v:ri(0,2),B=k*a,rows=[{n:n[0],p:[[1,String(a)]]},{n:n[1],p:rep([1,''],k)}];
  const dau=n[0]+' có '+a+' '+d+'. Số '+d+' của '+n[1]+' gấp '+k+' lần số '+d+' của '+n[0]+'. ';
  if(v===0){rows[1].t='?';return {q:dau+'Hỏi '+n[1]+' có bao nhiêu '+d+'?',opts:so(B,[a+k,B+a,B-a,B+1]),vis:thanh(rows),ex:n[1]+' có '+k+' phần, mỗi phần '+a+': '+a+' × '+k+' = '+B+'.',tag:T2}}
  if(v===1){const ans=B+a;return {q:dau+'Hỏi cả hai bạn có bao nhiêu '+d+'?',opts:so(ans,[B,B-a,a+k,ans+a]),vis:thanh(rows,{tong:'?'}),ex:'Có tất cả 1 + '+k+' = '+(k+1)+' phần bằng nhau, mỗi phần '+a+': '+a+' × '+(k+1)+' = '+ans+'.',tag:T2}}
  const ans=B-a;return {q:dau+'Hỏi '+n[1]+' có nhiều hơn '+n[0]+' bao nhiêu '+d+'?',opts:so(ans,[B,B+a,k,a]),vis:thanh(rows),ex:n[1]+' hơn '+n[0]+' '+k+' − 1 = '+(k-1)+' phần, mỗi phần '+a+': '+a+' × '+(k-1)+' = '+ans+'.',tag:T2}},
sd_giam(p){const n=hai(),d=pick(DO),k=ri(2,5),a=ri(3,9),B=k*a;
  return {q:n[1]+' có '+B+' '+d+'. Số '+d+' của '+n[0]+' bằng số '+d+' của '+n[1]+' giảm đi '+k+' lần. Hỏi '+n[0]+' có bao nhiêu '+d+'?',opts:so(a,[B-k,B*k,a+1,a-1]),
   vis:thanh([{n:n[1],p:rep([1,''],k),t:String(B)},{n:n[0],p:[[1,'?','?']]}]),ex:'Giảm đi '+k+' lần là chia cho '+k+': '+B+' : '+k+' = '+a+'.',tag:T2}},
sd_tongti(p){const n=hai(),d=pick(DO),k=ri(2,p.k||4),a=ri(3,p.max||12),T=(k+1)*a,hoi=ri(0,1),ans=hoi?k*a:a;
  return {q:'Hai bạn '+n[0]+' và '+n[1]+' có tất cả '+T+' '+d+'. Số '+d+' của '+n[1]+' gấp '+k+' lần số '+d+' của '+n[0]+'. Hỏi '+n[hoi]+' có bao nhiêu '+d+'?',opts:so(ans,[hoi?a:k*a,T-k,Math.floor(T/k),ans+1]),
   vis:thanh([{n:n[0],p:[[1,hoi?'':'?',hoi?null:'?']]},{n:n[1],p:rep([1,''],k)}],{tong:String(T)}),
   ex:'Coi số '+d+' của '+n[0]+' là 1 phần thì của '+n[1]+' là '+k+' phần, tất cả '+(k+1)+' phần. Một phần: '+T+' : '+(k+1)+' = '+a+'.'+(hoi?' '+n[1]+' có '+a+' × '+k+' = '+(k*a)+'.':''),tag:T2}},
sd_hieuti(p){const n=hai(),d=pick(DO),k=ri(2,p.k||4),a=ri(3,p.max||12),H=(k-1)*a,hoi=ri(0,1),ans=hoi?k*a:a;
  return {q:n[1]+' có nhiều hơn '+n[0]+' '+H+' '+d+'. Số '+d+' của '+n[1]+' gấp '+k+' lần số '+d+' của '+n[0]+'. Hỏi '+n[hoi]+' có bao nhiêu '+d+'?',opts:so(ans,[hoi?a:k*a,H,H+k,ans+1]),
   vis:thanh([{n:n[0],p:[[1,hoi?'':'?',hoi?null:'?']]},{n:n[1],p:[[1,'']].concat(rep([1,'',VANG],k-1))}]),
   ex:n[1]+' hơn '+n[0]+' '+k+' − 1 = '+(k-1)+' phần, ứng với '+H+'. Một phần: '+H+' : '+(k-1)+' = '+a+'.'+(hoi?' '+n[1]+' có '+a+' × '+k+' = '+(k*a)+'.':''),tag:T2}},
/* ================= suy luận ================= */
can_don(p){const i=ri(0,3),j=ri(i+1,4),A=NANG[i],B=NANG[j],m=ri(2,3),k=ri(2,4);
  return {q:m+' '+A[0]+' nặng bằng '+(m*k)+' '+B[0]+'. Hỏi 1 '+A[0]+' nặng bằng mấy '+B[0]+'?',opts:so(k,[m*k-m,m*k,k+1,k-1]),vis:can(rep(A[1],m),rep(B[1],m*k)),ex:'Chia đều cho '+m+': '+(m*k)+' : '+m+' = '+k+'.',tag:T3}},
can_bot(p){const i=ri(0,3),j=ri(i+1,4),A=NANG[i],B=NANG[j],m=ri(1,3),x=ri(2,4),n=m+x;
  return {q:'Cân thăng bằng: một bên có 1 '+A[0]+' và '+m+' '+B[0]+', bên kia có '+n+' '+B[0]+'. Hỏi 1 '+A[0]+' nặng bằng mấy '+B[0]+'?',opts:so(x,[n,n+m,x+1,x-1]),vis:can([A[1]].concat(rep(B[1],m)),rep(B[1],n)),ex:'Bớt '+m+' '+B[0]+' ở cả hai bên, cân vẫn thăng bằng: 1 '+A[0]+' = '+n+' − '+m+' = '+x+' '+B[0]+'.',tag:T3}},
can_baccau(p){const i=ri(0,2),A=NANG[i],B=NANG[i+1],C=NANG[i+2],a=ri(2,4),b=ri(2,4),ans=a*b;
  return {q:'1 '+A[0]+' nặng bằng '+a+' '+B[0]+'. 1 '+B[0]+' nặng bằng '+b+' '+C[0]+'. Hỏi 1 '+A[0]+' nặng bằng mấy '+C[0]+'?',opts:so(ans,[a+b,ans+a,ans-1,ans+1]),ex:'Thay mỗi '+B[0]+' bằng '+b+' '+C[0]+': '+a+' × '+b+' = '+ans+'.',tag:T3}},
thutu(p){const n=p.n||3,ns=shuffle(TEN).slice(0,n),tt=pick([['cao hơn','thấp hơn','cao nhất','thấp nhất'],['nặng hơn','nhẹ hơn','nặng nhất','nhẹ nhất'],['nhiều tuổi hơn','ít tuổi hơn','nhiều tuổi nhất','ít tuổi nhất'],['chạy nhanh hơn','chạy chậm hơn','chạy nhanh nhất','chạy chậm nhất']]),cau=[];
  for(let i=0;i<n-1;i++)cau.push(ri(0,1)?ns[i]+' '+tt[0]+' '+ns[i+1]:ns[i+1]+' '+tt[1]+' '+ns[i]);
  const hoi=ri(0,1),ans=hoi?ns[n-1]:ns[0];
  return {q:shuffle(cau).join('. ')+'. Hỏi ai '+tt[hoi?3:2]+'?',opts:[ans].concat(shuffle(ns.filter(x=>x!==ans))),ex:'Xếp theo thứ tự từ '+tt[2]+' đến '+tt[3]+': '+ns.join(' → ')+'.',tag:T3}},
xephang(p){const ten=pick(TEN),v=ri(0,2),a=ri(2,9),b=ri(2,9);
  if(v===0){const ans=a+b+1;return {q:'Các bạn xếp một hàng dọc. Đứng trước '+ten+' có '+a+' bạn, đứng sau '+ten+' có '+b+' bạn. Hỏi hàng đó có tất cả bao nhiêu bạn?',opts:so(ans,[a+b,ans+1,ans-2]),ex:'Đừng quên đếm cả '+ten+': '+a+' + 1 + '+b+' = '+ans+'.',tag:T3}}
  if(v===1){const ans=a+b-1;return {q:'Trong một hàng dọc, '+ten+' đứng thứ '+a+' tính từ đầu hàng và đứng thứ '+b+' tính từ cuối hàng. Hỏi hàng đó có bao nhiêu bạn?',opts:so(ans,[a+b,a+b+1,ans-1]),ex:ten+' được đếm hai lần nên phải bớt 1: '+a+' + '+b+' − 1 = '+ans+'.',tag:T3}}
  const n=a+b,ans=n-a+1;return {q:'Một hàng dọc có '+n+' bạn. '+ten+' đứng thứ '+a+' tính từ đầu hàng. Hỏi tính từ cuối hàng thì '+ten+' đứng thứ mấy?',opts:so(ans,[n-a,ans+1,a]),ex:'Sau '+ten+' có '+n+' − '+a+' = '+(n-a)+' bạn, nên tính từ cuối hàng '+ten+' đứng thứ '+(n-a)+' + 1 = '+ans+'.',tag:T3}},
loaitru(p){const ns=shuffle(TEN).slice(0,3),bo=pick([['nuôi',['mèo','chó','thỏ'],'mỗi bạn nuôi một con vật khác nhau'],['thích ăn',['táo','cam','chuối'],'mỗi bạn thích ăn một loại quả khác nhau'],['thích',['màu đỏ','màu xanh','màu vàng'],'mỗi bạn thích một màu khác nhau'],['chơi',['bóng đá','cầu lông','cờ vua'],'mỗi bạn chơi một môn khác nhau']]),v=bo[0],it=shuffle(bo[1]),k=ri(0,2),ans=ns[k];
  return {q:'Ba bạn '+ns[0]+', '+ns[1]+', '+ns[2]+', '+bo[2]+': '+shuffle(it).join(', ')+'. '+ns[0]+' không '+v+' '+it[1]+' và cũng không '+v+' '+it[2]+'. '+ns[1]+' không '+v+' '+it[2]+'. Hỏi ai '+v+' '+it[k]+'?',opts:[ans].concat(shuffle(ns.filter(x=>x!==ans))),
   ex:ns[0]+' chỉ còn '+it[0]+'. '+ns[1]+' không '+v+' '+it[2]+', cũng không thể là '+it[0]+' nên là '+it[1]+'. Còn lại '+ns[2]+' '+v+' '+it[2]+'.',tag:T3}},
dirichlet(p){const v=ri(0,2),m=pick([['đỏ','xanh'],['đỏ','xanh','vàng']]),k=m.length,sl=m.map(()=>ri(3,8)),ds=m.map((c,i)=>sl[i]+' viên bi '+c),
   mo='Trong hộp kín có '+(k===2?ds.join(' và '):ds[0]+', '+ds[1]+' và '+ds[2])+', các viên bi to như nhau. Không nhìn vào hộp, phải lấy ra ít nhất bao nhiêu viên để chắc chắn ';
  if(v===0){const ans=k+1;return {q:mo+'có 2 viên cùng màu?',opts:so(ans,[k,2,Math.min.apply(null,sl)+1,ans+1]),ex:'Xui nhất là '+k+' viên đầu mỗi viên một màu. Viên thứ '+(k+1)+' chắc chắn trùng màu với một viên đã lấy.',tag:T3}}
  if(v===1){const mx=Math.max.apply(null,sl),ans=mx+1;return {q:mo+'có 2 viên khác màu?',opts:so(ans,[2,mx,k+1,ans+1]),ex:'Xui nhất là lấy toàn bi của màu nhiều nhất ('+mx+' viên). Viên thứ '+(mx+1)+' chắc chắn khác màu.',tag:T3}}
  const tong=sl.reduce((a,b)=>a+b,0),ans=tong-sl[0]+1;return {q:mo+'có ít nhất 1 viên bi '+m[0]+'?',opts:so(ans,[sl[0],tong-sl[0],k+1,sl[0]+1]),ex:'Xui nhất là lấy hết '+(tong-sl[0])+' viên không phải màu '+m[0]+' trước. Viên tiếp theo chắc chắn là bi '+m[0]+'.',tag:T3}},
latin(p){const cyc=[[0,1,2],[1,2,0],[2,0,1]],rp=shuffle([0,1,2]),cp=shuffle([0,1,2]),sp=shuffle([1,2,3]),sq=[];
  for(let r=0;r<3;r++)for(let c=0;c<3;c++)sq.push(sp[cyc[rp[r]][cp[c]]]);
  const cell=ri(0,8),r=Math.floor(cell/3),c=cell%3,show={},x=sq[cell];let ex;
  if(p.kho){const c2=pick([0,1,2].filter(i=>i!==c)),a=sq[r*3+c2],r2=[0,1,2].filter(i=>i!==r&&sq[i*3+c]!==a)[0],b=sq[r2*3+c];show[r*3+c2]=1;show[r2*3+c]=1;
    shuffle([0,1,2,3,4,5,6,7,8].filter(i=>Math.floor(i/3)!==r&&i%3!==c)).slice(0,2).forEach(i=>{show[i]=1});
    ex='Ô ? không thể là '+a+' (đã có trong hàng) và không thể là '+b+' (đã có trong cột), nên là '+x+'.'}
  else{const hang=ri(0,1)===1;[0,1,2].forEach(i=>{const j=hang?r*3+i:i*3+c;if(j!==cell)show[j]=1});
    shuffle([0,1,2,3,4,5,6,7,8].filter(i=>i!==cell&&!show[i])).slice(0,2).forEach(i=>{show[i]=1});
    ex=(hang?'Hàng':'Cột')+' có ô ? đã có '+[1,2,3].filter(v=>v!==x).join(' và ')+' nên ô ? là '+x+'.'}
  return {q:'Mỗi hàng, mỗi cột đều có đủ ba số 1, 2, 3, mỗi số đúng một lần. Số ở ô có dấu ? là số mấy?',opts:[String(x)].concat([1,2,3].filter(v=>v!==x).map(String)),vis:M.oso(sq.map((v,i)=>i===cell?'?':(show[i]?v:''))),_t:{g:sq.map((v,i)=>i===cell?'?':(show[i]?v:''))},ex:ex,tag:T3}},
demhinh(p){const k=p.k||pick(['tg','doan','cn','vuong']);
  if(k==='vuong'){const n=p.n||pick([2,2,3]);return n===2?{q:'Hình bên có tất cả bao nhiêu hình vuông?',opts:so(5,[4,6,8]),vis:M.demhinh('vuong',2),ex:'4 hình vuông nhỏ và 1 hình vuông lớn: 4 + 1 = 5.',tag:'Đếm hình'}:{q:'Hình bên có tất cả bao nhiêu hình vuông?',opts:so(14,[9,10,13]),vis:M.demhinh('vuong',3),ex:'9 hình vuông nhỏ, 4 hình vuông gồm 4 ô và 1 hình vuông lớn: 9 + 4 + 1 = 14.',tag:'Đếm hình'}}
  const n=p.n||ri(2,4),ans=n*(n+1)/2,tong=[];for(let i=n;i>=1;i--)tong.push(i);const cong=tong.join(' + ')+' = '+ans;
  if(k==='doan')return {q:'Trên hình có '+(n+1)+' điểm thẳng hàng. Hỏi có tất cả bao nhiêu đoạn thẳng?',opts:so(ans,[n,n+1,ans+1]),vis:M.demhinh('doan',n+1),ex:'Đếm theo độ dài: '+n+' đoạn ngắn nhất, rồi các đoạn ghép dài dần. Tất cả: '+cong+'.',tag:'Đếm hình'};
  return {q:'Hình bên có tất cả bao nhiêu hình '+(k==='tg'?'tam giác':'chữ nhật')+'?',opts:so(ans,[n,n+1,ans+1]),vis:M.demhinh(k,n),ex:'Đếm hình đơn rồi đến hình ghép 2, ghép 3…: '+cong+'.',tag:'Đếm hình'}},
/* ================= bài toán kinh điển ================= */
tonghieu(p){const be=ri(8,45),H=ri(2,20),lon=be+H,S=be+lon,hoi=ri(0,1),ans=hoi?lon:be,ct=ri(0,2),nh=[['Số bé','Số lớn'],['4B','4A'],['Rộng','Dài']][ct];
  const de=ct===0?'Tổng của hai số là '+S+', hiệu của hai số là '+H+'. Tìm số '+(hoi?'lớn':'bé')+'.':
   ct===1?'Hai lớp trồng được '+S+' cây. Lớp 4A trồng nhiều hơn lớp 4B '+H+' cây. Hỏi lớp '+(hoi?'4A':'4B')+' trồng được bao nhiêu cây?':
   'Một mảnh vườn hình chữ nhật có nửa chu vi là '+S+' m, chiều dài hơn chiều rộng '+H+' m. Hỏi chiều '+(hoi?'dài':'rộng')+' là bao nhiêu mét?';
  return {q:de,opts:so(ans,[hoi?be:lon,S-H,Math.floor(S/2),ans+H]),vis:thanh([{n:nh[0],p:[[be,'']]},{n:nh[1],p:[[be,''],[H,String(H),VANG]]}],{tong:String(S)}),
   ex:hoi?('Số lớn = (tổng + hiệu) : 2 = ('+S+' + '+H+') : 2 = '+lon+'.'):('Số bé = (tổng − hiệu) : 2 = ('+S+' − '+H+') : 2 = '+be+'.'),tag:T4}},
tongti(p){let m,n;do{m=ri(1,4);n=ri(2,7)}while(m>=n||ucln(m,n)>1);const u=ri(2,12),S=(m+n)*u,hoi=ri(0,1),ans=hoi?n*u:m*u,ct=ri(0,1);
  return {q:ct?'Trang trại có tất cả '+S+' con gà và vịt. Số gà bằng '+m+'/'+n+' số vịt. Hỏi có bao nhiêu con '+(hoi?'vịt':'gà')+'?':'Tổng của hai số là '+S+'. Tỉ số của số bé và số lớn là '+m+'/'+n+'. Tìm số '+(hoi?'lớn':'bé')+'.',
   opts:so(ans,[hoi?m*u:n*u,u,S-ans+u,ans+u]),vis:thanh([{n:ct?'Gà':'Số bé',p:rep([1,''],m)},{n:ct?'Vịt':'Số lớn',p:rep([1,''],n)}],{tong:String(S)}),
   ex:'Tổng số phần bằng nhau: '+m+' + '+n+' = '+(m+n)+'. Một phần: '+S+' : '+(m+n)+' = '+u+'. Đáp số: '+u+' × '+(hoi?n:m)+' = '+ans+'.',tag:T4}},
hieuti(p){let m,n;do{m=ri(1,4);n=ri(2,7)}while(m>=n||ucln(m,n)>1);const u=ri(2,12),H=(n-m)*u,hoi=ri(0,1),ans=hoi?n*u:m*u,ct=ri(0,1);
  return {q:ct?'Sợi dây xanh dài hơn sợi dây đỏ '+H+' cm. Sợi dây đỏ dài bằng '+m+'/'+n+' sợi dây xanh. Hỏi sợi dây '+(hoi?'xanh':'đỏ')+' dài bao nhiêu xăng-ti-mét?':'Hiệu của hai số là '+H+'. Tỉ số của số bé và số lớn là '+m+'/'+n+'. Tìm số '+(hoi?'lớn':'bé')+'.',
   opts:so(ans,[hoi?m*u:n*u,u,H,ans+u]),vis:thanh([{n:ct?'Đỏ':'Số bé',p:rep([1,''],m)},{n:ct?'Xanh':'Số lớn',p:rep([1,''],m).concat(rep([1,'',VANG],n-m))}]),
   ex:'Hiệu số phần bằng nhau: '+n+' − '+m+' = '+(n-m)+', ứng với '+H+'. Một phần: '+H+' : '+(n-m)+' = '+u+'. Đáp số: '+u+' × '+(hoi?n:m)+' = '+ans+'.',tag:T4}},
tbc(p){const v=ri(0,2);
  if(v===0){const Mm=ri(8,40),a=Mm-ri(1,6),b=Mm+ri(1,6),c=3*Mm-a-b;return {q:'Trung bình cộng của ba số '+a+', '+b+' và '+c+' là bao nhiêu?',opts:so(Mm,[a+b+c,Mm+1,Mm-1,Mm+2]),ex:'('+a+' + '+b+' + '+c+') : 3 = '+(3*Mm)+' : 3 = '+Mm+'.',tag:T4}}
  if(v===1){const Mm=ri(10,40),a=Mm-ri(1,7),b=Mm+ri(1,7),c=3*Mm-a-b;return {q:'Trung bình cộng của ba số là '+Mm+'. Biết hai số đầu là '+a+' và '+b+'. Tìm số thứ ba.',opts:so(c,[Mm,3*Mm-a,c+1,c-1]),ex:'Tổng ba số: '+Mm+' × 3 = '+(3*Mm)+'. Số thứ ba: '+(3*Mm)+' − '+a+' − '+b+' = '+c+'.',tag:T4}}
  const Mm=ri(12,45),a=Mm-ri(2,9),b=2*Mm-a;return {q:'Trung bình cộng của hai số là '+Mm+'. Số thứ nhất là '+a+'. Tìm số thứ hai.',opts:so(b,[Mm-a,Mm+a,2*Mm,Mm]),ex:'Tổng hai số: '+Mm+' × 2 = '+(2*Mm)+'. Số thứ hai: '+(2*Mm)+' − '+a+' = '+b+'.',tag:T4}},
trongcay(p){const v=p.v!=null?p.v:ri(0,4),d=pick([2,3,4,5,6,8,10]),k=ri(4,15),L=d*k;
  if(v===0)return {q:'Đoạn đường dài '+L+' m. Người ta trồng cây dọc một bên đường, cây nọ cách cây kia '+d+' m, trồng ở cả hai đầu đường. Hỏi trồng được bao nhiêu cây?',opts:so(k+1,[k,k-1,k+2]),ex:'Số khoảng cách: '+L+' : '+d+' = '+k+'. Trồng cả hai đầu thì số cây hơn số khoảng cách 1: '+k+' + 1 = '+(k+1)+'.',tag:T4};
  if(v===1)return {q:'Đoạn đường dài '+L+' m nối hai ngôi nhà. Người ta trồng cây dọc một bên đường, cây nọ cách cây kia '+d+' m, hai đầu đường là nhà nên không trồng cây. Hỏi trồng được bao nhiêu cây?',opts:so(k-1,[k,k+1,k-2]),ex:'Số khoảng cách: '+L+' : '+d+' = '+k+'. Không trồng ở hai đầu thì số cây kém số khoảng cách 1: '+k+' − 1 = '+(k-1)+'.',tag:T4};
  if(v===2)return {q:'Quanh một cái hồ có đường đi dài '+L+' m. Người ta trồng cây quanh hồ, cây nọ cách cây kia '+d+' m. Hỏi trồng được bao nhiêu cây?',opts:so(k,[k+1,k-1,k+2]),ex:'Trồng theo đường khép kín thì số cây bằng số khoảng cách: '+L+' : '+d+' = '+k+'.',tag:T4};
  if(v===3){const n=ri(4,9),t=ri(2,6),ans=(n-1)*t;return {q:'Bác thợ cưa một khúc gỗ thành '+n+' đoạn. Mỗi lần cưa hết '+t+' phút. Hỏi bác cưa xong trong bao nhiêu phút?',opts:so(ans,[n*t,(n+1)*t,ans-t]),ex:'Cưa thành '+n+' đoạn chỉ cần '+n+' − 1 = '+(n-1)+' lần cưa: '+(n-1)+' × '+t+' = '+ans+' phút.',tag:T4}}
  const n=ri(4,9),b=pick([10,12,15,18,20]),ans=(n-1)*b;return {q:'Nhà '+pick(TEN)+' ở tầng '+n+'. Từ một tầng lên tầng kế tiếp phải bước '+b+' bậc thang. Hỏi đi từ tầng 1 lên tầng '+n+' phải bước bao nhiêu bậc?',opts:so(ans,[n*b,(n+1)*b,ans-b]),ex:'Từ tầng 1 lên tầng '+n+' chỉ đi qua '+n+' − 1 = '+(n-1)+' đoạn cầu thang: '+(n-1)+' × '+b+' = '+ans+' bậc.',tag:T4}},
gacho(p){if(ri(0,1)){const H=ri(6,20),x=ri(1,H-1),C=2*H+2*x,hoi=ri(0,1),ans=hoi?H-x:x;
    return {q:'Vừa gà vừa chó có '+H+' con, đếm được tất cả '+C+' cái chân. Hỏi có bao nhiêu con '+(hoi?'gà':'chó')+'?',opts:so(ans,[hoi?x:H-x,C-2*H,ans+1,ans-1]),ex:'Giả sử cả '+H+' con đều là gà thì có '+(2*H)+' chân, còn thiếu '+C+' − '+(2*H)+' = '+(2*x)+' chân. Mỗi con chó hơn mỗi con gà 2 chân nên số chó là '+(2*x)+' : 2 = '+x+(hoi?', số gà là '+H+' − '+x+' = '+(H-x):'')+'.',tag:T4}}
  const H=ri(6,18),x=ri(1,H-1),W=2*H+x,hoi=ri(0,1),ans=hoi?H-x:x;
  return {q:'Bãi xe có '+H+' chiếc gồm xe đạp và xe ba bánh, đếm được tất cả '+W+' bánh xe. Hỏi có bao nhiêu chiếc xe '+(hoi?'đạp':'ba bánh')+'?',opts:so(ans,[hoi?x:H-x,W-H,ans+1,ans-1]),ex:'Giả sử cả '+H+' chiếc đều là xe đạp thì có '+(2*H)+' bánh, còn thiếu '+W+' − '+(2*H)+' = '+x+' bánh. Mỗi xe ba bánh hơn xe đạp 1 bánh nên có '+x+' xe ba bánh'+(hoi?', còn lại '+H+' − '+x+' = '+(H-x)+' xe đạp':'')+'.',tag:T4}},
tuoi(p){const v=ri(0,3),ten=pick(TEN);
  if(v===0){const C=ri(6,11),Me=C+ri(22,30),k=ri(3,10),ans=Me-C;return {q:'Năm nay mẹ '+Me+' tuổi, '+ten+' '+C+' tuổi. Hỏi '+k+' năm nữa mẹ hơn '+ten+' bao nhiêu tuổi?',opts:so(ans,[ans+k,ans-k,ans+2*k]),ex:'Mỗi năm cả hai mẹ con cùng thêm 1 tuổi nên hiệu số tuổi không đổi: '+Me+' − '+C+' = '+ans+'.',tag:T4}}
  if(v===1){const C=ri(6,12),D=ri(22,30),S=2*C+D;return {q:'Tổng số tuổi của mẹ và '+ten+' là '+S+'. Mẹ hơn '+ten+' '+D+' tuổi. Hỏi '+ten+' bao nhiêu tuổi?',opts:so(C,[C+D,S-D,C+1,C-1]),ex:'Tuổi con = (tổng − hiệu) : 2 = ('+S+' − '+D+') : 2 = '+C+'.',tag:T4}}
  if(v===2){const b=ri(5,9),a=b+ri(2,6),A=a+ri(4,12),e=A-(a-b);return {q:'Năm nay anh '+a+' tuổi, em '+b+' tuổi. Hỏi khi anh '+A+' tuổi thì em bao nhiêu tuổi?',opts:so(e,[A,A-b,e+1,e-1]),ex:'Anh luôn hơn em '+a+' − '+b+' = '+(a-b)+' tuổi. Khi anh '+A+' tuổi, em '+A+' − '+(a-b)+' = '+e+' tuổi.',tag:T4}}
  const c2=ri(11,15),D=2*c2,y=ri(2,5),C=c2-y,Me=C+D;return {q:'Năm nay mẹ '+Me+' tuổi, '+ten+' '+C+' tuổi. Hỏi mấy năm nữa thì tuổi mẹ gấp 3 lần tuổi '+ten+'?',opts:so(y,[c2,y+1,y-1,y+2]),ex:'Mẹ luôn hơn '+ten+' '+D+' tuổi. Khi tuổi mẹ gấp 3 lần tuổi con thì hiệu ứng với 2 phần, một phần là '+D+' : 2 = '+c2+' (tuổi con lúc đó). Vậy còn '+c2+' − '+C+' = '+y+' năm nữa.',tag:T4}},
chuyendong(p){if(ri(0,1)){const v1=pick([30,36,40,42,45,48,50]),v2=pick([10,12,14,15,18,20]),t=ri(2,5),s=(v1+v2)*t;
    return {q:'Hai nơi A và B cách nhau '+s+' km. Một ô tô đi từ A với vận tốc '+v1+' km/giờ, một xe đạp đi từ B với vận tốc '+v2+' km/giờ. Hai xe xuất phát cùng lúc và đi ngược chiều nhau. Sau mấy giờ hai xe gặp nhau?',opts:so(t,[t+1,t-1,t+2]),ex:'Mỗi giờ hai xe gần nhau thêm '+v1+' + '+v2+' = '+(v1+v2)+' km. Thời gian gặp nhau: '+s+' : '+(v1+v2)+' = '+t+' giờ.',tag:T4}}
  const v2=pick([10,12,15]),v1=v2+pick([20,24,25,30]),t=ri(1,4),s=(v1-v2)*t;
  return {q:'Xe đạp đang ở phía trước xe máy '+s+' km. Vận tốc xe máy là '+v1+' km/giờ, xe đạp là '+v2+' km/giờ. Hai xe xuất phát cùng lúc và đi cùng chiều. Sau mấy giờ xe máy đuổi kịp xe đạp?',opts:so(t,[t+1,t+2,t+3]),ex:'Mỗi giờ xe máy gần xe đạp thêm '+v1+' − '+v2+' = '+(v1-v2)+' km. Thời gian đuổi kịp: '+s+' : '+(v1-v2)+' = '+t+' giờ.',tag:T4}}
});
})(window.MRGen);
