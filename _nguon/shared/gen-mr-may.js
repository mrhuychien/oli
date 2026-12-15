/* Bộ sinh câu hỏi Tư duy máy tính (nạp sau gen-mr.js) – Oli.
   Lệnh cho Robot trên lưới, vòng lặp, điều kiện, hộp nhớ, tìm lỗi, sắp xếp, tìm kiếm chia đôi, số nhị phân, mật mã.
   Không cần máy tính hay ngôn ngữ lập trình nào: mọi "chương trình" đều viết bằng mũi tên và tiếng Việt. */
(function(M){
"use strict";
const ri=M.ri,pick=M.pick,shuffle=M.shuffle,so=M.so,luoi=M.luoi,esc=M.esc;
const HUONG={'→':[1,0],'←':[-1,0],'↑':[0,-1],'↓':[0,1]},MT=['→','←','↑','↓'],DOC={'→':'sang phải','←':'sang trái','↑':'lên','↓':'xuống'};
const VAT=[['🍎','Quả táo'],['⭐','Ngôi sao'],['🌸','Bông hoa'],['🐟','Con cá'],['🔑','Chìa khoá'],['🎈','Bóng bay'],['🍄','Cây nấm'],['💎','Viên ngọc']];
const rep=(x,n)=>{const a=[];for(let i=0;i<n;i++)a.push(x);return a};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const doc=s=>String(s).replace(/[→←↑↓]/g,c=>DOC[c]+',').replace(/🤖|⭐|🚧/g,'');
const di=(st,cm)=>{let x=st[0],y=st[1];cm.forEach(c=>{x+=HUONG[c][0];y+=HUONG[c][1]});return [x,y]};
const trong=(w,h,st,cm)=>{let x=st[0],y=st[1];for(let i=0;i<cm.length;i++){x+=HUONG[cm[i]][0];y+=HUONG[cm[i]][1];if(x<0||y<0||x>=w||y>=h)return false}return true};
const qua=(st,cm,o)=>{let x=st[0],y=st[1];for(let i=0;i<cm.length;i++){x+=HUONG[cm[i]][0];y+=HUONG[cm[i]][1];if(x===o[0]&&y===o[1])return true}return false};
const moRong=(k,b)=>{let s=[];for(let i=0;i<k;i++)s=s.concat(b);return s};
const lap=(k,b)=>'Lặp '+k+' lần ['+b.join(' ')+']';
function bangma(ch,ma){const c=27,W=ch.length*c+6;let s='';
  ch.forEach((x,i)=>{const X=3+i*c;s+='<rect x="'+X+'" y="3" width="'+c+'" height="26" fill="#dbeafe" stroke="#334155" stroke-width="1.5"/><rect x="'+X+'" y="29" width="'+c+'" height="26" fill="#fff" stroke="#334155" stroke-width="1.5"/><text x="'+(X+c/2)+'" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">'+x+'</text><text x="'+(X+c/2)+'" y="48" text-anchor="middle" font-size="15" font-weight="800" fill="#111827">'+ma[x]+'</text>'});
  return M.svg(W,58,s,'Bảng mật mã: mỗi chữ cái ứng với một số',Math.round(W*1.25))}
const TU3=['HOA','CAM','NHO','MAI','LAN','TAI','TAY','ONG','SAO','HAI','KEM','TIM','TRE','VOI','CUA','SEN','DAO','BAY','THU','NAM'];
const T='Lệnh cho Robot';
M.them({
/* Robot đi theo dãy lệnh, dừng ở ô nào */
robot_dich(p){const w=p.w||4,h=p.h||3,n=p.n||ri(3,4);let st,cm,x,y,path,g=0;
  do{st=[ri(0,w-1),ri(0,h-1)];cm=[];x=st[0];y=st[1];path=[x+','+y];
    for(let i=0;i<n;i++){const ok=MT.filter(m=>{const nx=x+HUONG[m][0],ny=y+HUONG[m][1];return nx>=0&&ny>=0&&nx<w&&ny<h&&path.indexOf(nx+','+ny)<0});if(!ok.length)break;const m=pick(ok);x+=HUONG[m][0];y+=HUONG[m][1];path.push(x+','+y);cm.push(m)}
  }while(cm.length<n&&g++<60);
  const end=x+','+y,vat=shuffle(VAT).slice(0,4),v={},cells=[];
  for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const k=xx+','+yy;if(k!==path[0]&&k!==end)cells.push(k)}
  const truoc=path.length>2?path[path.length-2]:null,ds=(truoc?[truoc]:[]).concat(shuffle(cells.filter(k=>k!==truoc))).slice(0,3);
  v[end]=vat[0][0];ds.forEach((k,i)=>{v[k]=vat[i+1][0]});
  const q='Robot 🤖 đi theo dãy lệnh: '+cm.join(' ')+' (mỗi lệnh đi một ô). Robot dừng ở ô có hình gì?';
  return {q:q,say:doc(q),opts:vat.map(a=>a[1]),vis:luoi({w:w,h:h,r:st,v:v}),_t:{w:w,h:h,st:st,cm:cm,v:v},ex:'Đi lần lượt từng lệnh, mỗi lệnh một ô: '+cm.map(c=>DOC[c]).join(', ')+'. Robot dừng ở ô có '+vat[0][1].toLowerCase()+'.',tag:T}},
/* Chọn dãy lệnh đưa Robot tới ngôi sao (p.da: có rào chắn phải tránh) */
robot_lenh(p){const w=p.w||4,h=p.h||3;
  for(let g=0;g<80;g++){const st=[ri(0,w-1),ri(0,h-1)],go=[ri(0,w-1),ri(0,h-1)],dx=go[0]-st[0],dy=go[1]-st[1];
    if(Math.abs(dx)+Math.abs(dy)<(p.min||3)||(p.da&&(!dx||!dy)))continue;
    const need=rep(dx>0?'→':'←',Math.abs(dx)).concat(rep(dy>0?'↓':'↑',Math.abs(dy))),v={};v[go.join()]='⭐';let da=null,good=shuffle(need);
    if(p.da){const box=[];for(let yy=Math.min(st[1],go[1]);yy<=Math.max(st[1],go[1]);yy++)for(let xx=Math.min(st[0],go[0]);xx<=Math.max(st[0],go[0]);xx++)if((xx!==st[0]||yy!==st[1])&&(xx!==go[0]||yy!==go[1]))box.push([xx,yy]);
      da=pick(box);v[da.join()]='🚧';let t=0;while(qua(st,good,da)&&t++<40)good=shuffle(need);if(qua(st,good,da))continue}
    const sai=[],them=c=>{const s=c.join(' ');if(s!==good.join(' ')&&sai.indexOf(s)<0&&c.length){const e=di(st,c);if((e[0]!==go[0]||e[1]!==go[1])||(da&&qua(st,c,da)))sai.push(s)}};
    if(da){let t=0,c=shuffle(need);while(!qua(st,c,da)&&t++<40)c=shuffle(need);if(qua(st,c,da))them(c)}
    const a=good.slice(),i=ri(0,a.length-1);a[i]=pick(MT.filter(m=>m!==a[i]));them(a);
    them(good.slice(0,-1));them(good.concat([pick(need)]));
    const b=good.slice(),j=ri(0,b.length-1);b[j]=pick(MT.filter(m=>m!==b[j]));them(b);
    if(sai.length<2)continue;
    const q='Dãy lệnh nào đưa Robot 🤖 đến đúng ô ngôi sao ⭐ rồi dừng lại?'+(da?' Robot không đi được vào ô có rào chắn 🚧.':'');
    return {q:q,say:doc(q),opts:[good.join(' ')].concat(sai.slice(0,3)),vis:luoi({w:w,h:h,r:st,v:v}),_t:{w:w,h:h,st:st,go:go,da:da},
     ex:'Từ Robot đến ngôi sao phải đi '+Math.abs(dx)+' ô sang '+(dx>0?'phải':'trái')+(dy?' và '+Math.abs(dy)+' ô '+(dy>0?'xuống':'lên'):'')+'.'+(da?' Đường đi đúng phải tránh ô có rào chắn.':''),tag:T}}
  throw new Error('robot_lenh: không dựng được đề')},
/* Robot và vòng lặp */
robot_lap(p){const b=pick(p.don?[['→'],['↓']]:[['→','↓'],['↓','→'],['→','→','↓'],['→','↓','↓']]),dx=b.filter(c=>c==='→').length,dy=b.filter(c=>c==='↓').length,k=(dx>1||dy>1)?2:ri(2,p.don?4:3);
  const w=Math.max(3,k*dx+1+ri(0,1)),h=Math.max(2,k*dy+1+(dy?ri(0,1):0)),st=[0,0],end=[k*dx,k*dy],vat=shuffle(VAT).slice(0,4),v={},ds=[];
  const thu=c=>{const key=c.join();if(c[0]>=0&&c[1]>=0&&c[0]<w&&c[1]<h&&key!=='0,0'&&key!==end.join()&&ds.indexOf(key)<0)ds.push(key)};
  thu([(k-1)*dx,(k-1)*dy]);thu([dx,dy]);thu([k*dx,0]);thu([0,k*dy]);thu(di(st,moRong(k,b).slice(0,-1)));
  let g=0;while(ds.length<3&&g++<60)thu([ri(0,w-1),ri(0,h-1)]);
  v[end.join()]=vat[0][0];ds.slice(0,3).forEach((key,i)=>{v[key]=vat[i+1][0]});
  const q='Robot 🤖 làm theo chương trình: '+lap(k,b)+'. Robot dừng ở ô có hình gì?';
  return {q:q,say:doc(q),opts:vat.slice(0,1+Math.min(3,ds.length)).map(a=>a[1]),vis:luoi({w:w,h:h,r:st,v:v}),_t:{w:w,h:h,k:k,b:b,v:v,end:end},ex:'Viết đầy đủ ra là: '+moRong(k,b).join(' ')+'. Robot dừng ở ô có '+vat[0][1].toLowerCase()+'.',tag:'Vòng lặp'}},
/* Đếm trong vòng lặp */
lap_dem(p){const v=ri(0,p.kho?3:1),k=ri(2,6),a=ri(2,5),b=ri(1,4),c=ri(1,4),con=pick([['Thỏ','nhảy','bước'],['Ếch','nhảy','bước'],['Robot','tiến','bước'],['Chim sẻ','mổ','hạt thóc']]);
  if(v===0)return {q:con[0]+' làm theo lệnh: Lặp '+k+' lần ['+con[1]+' '+a+' '+con[2]+']. Hỏi '+con[0]+' '+con[1]+' tất cả bao nhiêu '+con[2]+'?',opts:so(k*a,[k+a,a,k,k*a+a]),ex:'Mỗi lần '+a+' '+con[2]+', lặp '+k+' lần: '+a+' × '+k+' = '+(k*a)+'.',tag:'Vòng lặp'};
  if(v===1)return {q:'Lệnh: Lặp '+k+' lần [vỗ tay '+a+' cái, giậm chân '+b+' cái]. Hỏi có tất cả bao nhiêu cái vỗ tay?',opts:so(k*a,[a,k*(a+b),k+a,k*b]),ex:'Mỗi lần lặp có '+a+' cái vỗ tay, lặp '+k+' lần: '+a+' × '+k+' = '+(k*a)+'. Giậm chân không tính.',tag:'Vòng lặp'};
  if(v===2)return {q:'Lệnh: Vỗ tay '+c+' cái. Sau đó lặp '+k+' lần [vỗ tay '+a+' cái]. Hỏi có tất cả bao nhiêu cái vỗ tay?',opts:so(c+k*a,[(c+a)*k,k*a,c+a+k,c+a]),ex:'Lệnh nằm ngoài vòng lặp chỉ làm một lần: '+c+' + '+a+' × '+k+' = '+(c+k*a)+'.',tag:'Vòng lặp'};
  const m=ri(2,4);return {q:'Lệnh: Lặp '+k+' lần [lặp '+m+' lần [vỗ tay 1 cái]]. Hỏi có tất cả bao nhiêu cái vỗ tay?',opts:so(k*m,[k+m,k,m,k*m+1]),ex:'Vòng lặp trong vỗ '+m+' cái; vòng lặp ngoài làm việc đó '+k+' lần: '+m+' × '+k+' = '+(k*m)+'.',tag:'Vòng lặp'}},
/* Viết gọn dãy lệnh bằng vòng lặp và ngược lại */
lap_gon(p){const b=pick([['→'],['↑'],['→','↑'],['→','↓'],['↓','→'],['→','→','↓'],['↑','→','→']]),k=ri(b.length>1?2:3,b.length>2?3:5),full=moRong(k,b).join(' '),dung=lap(k,b);
  const ung=[[k+1,b],[k-1,b],[k,b.concat([b[0]])],[k,b.slice().reverse()],[k*b.length,b],[k,[b[0]]],[k+2,b]].filter(x=>x[0]>=1&&moRong(x[0],x[1]).join(' ')!==full);
  if(ri(0,1)){const w=[];ung.forEach(x=>{const t=lap(x[0],x[1]);if(t!==dung&&w.indexOf(t)<0)w.push(t)});const q='Dãy lệnh «'+full+'» viết gọn bằng vòng lặp là gì?';
    return {q:q,say:doc(q),opts:[dung].concat(shuffle(w).slice(0,3)),ex:'Nhóm lệnh ['+b.join(' ')+'] được lặp lại '+k+' lần.',tag:'Vòng lặp'}}
  const w=[];ung.forEach(x=>{const t=moRong(x[0],x[1]).join(' ');if(w.indexOf(t)<0&&t.length<=27)w.push(t)});const q='Lệnh «'+dung+'» nghĩa là làm lần lượt những lệnh nào?';
  return {q:q,say:doc(q),opts:[full].concat(shuffle(w).slice(0,3)),ex:'Làm nhóm lệnh ['+b.join(' ')+'] đúng '+k+' lần liền nhau.',tag:'Vòng lặp'}},
/* Dãy hình do vòng lặp nào tạo ra */
lap_ve(p){const tk=shuffle([0,1,2,3]),b=pick([[0,1],[0,0,1],[0,1,1],[0,1,2]]).map(i=>tk[i]),k=ri(2,3),ten=x=>['tròn','vuông','tam giác','sao'][x],fmt=(k,b)=>'Lặp '+k+' lần ['+b.map(ten).join(', ')+']',full=moRong(k,b).join('');
  const w=[];[[k+1,b],[k-1,b],[k,b.slice().reverse()],[k,[b[1],b[0]].concat(b.slice(2))],[k,b.slice(0,2)],[k,b.concat([b[b.length-1]])]].forEach(x=>{if(x[0]>=1&&moRong(x[0],x[1]).join('')!==full){const t=fmt(x[0],x[1]);if(w.indexOf(t)<0)w.push(t)}});
  return {q:'Dãy hình dưới đây do lệnh nào tạo ra?',opts:[fmt(k,b)].concat(shuffle(w).slice(0,3)),vis:M.dayhinh(moRong(k,b)),_t:{seq:moRong(k,b)},ex:'Nhóm «'+b.map(ten).join(', ')+'» xuất hiện '+k+' lần liền nhau.',tag:'Vòng lặp'}},
/* Điều kiện với số */
neu_so(p){const v=(p.lv||1)===1?ri(0,1):ri(2,3);
  if(v===0){const n=ri(3,30),chan=n%2===0,A=pick([['vỗ tay','giậm chân'],['nhảy lên','ngồi xuống'],['bật đèn xanh','bật đèn đỏ']]);
    return {q:'Robot làm theo luật: nếu gặp số chẵn thì '+A[0]+', nếu không thì '+A[1]+'. Gặp số '+n+', Robot làm gì?',opts:[cap(chan?A[0]:A[1]),cap(chan?A[1]:A[0]),'Không làm gì'],ex:n+' là số '+(chan?'chẵn':'lẻ')+' nên điều kiện '+(chan?'đúng':'sai')+': Robot '+(chan?A[0]:A[1])+'.',tag:'Nếu … thì …'}}
  if(v===1){const t=ri(5,20),n=pick([t-2,t-1,t,t,t+1,t+2]),d=n>t;
    return {q:'Robot làm theo luật: nếu số lớn hơn '+t+' thì nói «TO», nếu không thì nói «NHỎ». Gặp số '+n+', Robot nói gì?',opts:[d?'TO':'NHỎ',d?'NHỎ':'TO','Không nói gì'],ex:n+(d?' lớn hơn ':(n===t?' bằng '+t+', không lớn hơn ':' không lớn hơn '))+t+' nên Robot nói «'+(d?'TO':'NHỎ')+'».',tag:'Nếu … thì …'}}
  if(v===2){const a=ri(3,6),b=a+ri(3,6),n=pick([a-1,a,a+1,b-1,b,b+1]),mau=n<a?'Màu xanh':(n<b?'Màu vàng':'Màu đỏ');
    return {q:'Luật tô màu: nếu số bé hơn '+a+' thì tô màu xanh; nếu không, mà số bé hơn '+b+' thì tô màu vàng; các số còn lại tô màu đỏ. Số '+n+' được tô màu gì?',opts:[mau].concat(['Màu xanh','Màu vàng','Màu đỏ'].filter(x=>x!==mau)),ex:n<a?(n+' bé hơn '+a+' nên tô màu xanh.'):(n<b?(n+' không bé hơn '+a+' nhưng bé hơn '+b+' nên tô màu vàng.'):(n+' không bé hơn '+a+' và cũng không bé hơn '+b+' nên tô màu đỏ.')),tag:'Nếu … thì …'}}
  const t=ri(5,12),ds=shuffle([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].filter(x=>x!==t)).slice(0,4).concat([t]),xs=shuffle(ds),dem=xs.filter(x=>x>t).length;
  return {q:'Robot xét lần lượt các số: '+xs.join(', ')+'. Mỗi lần gặp một số lớn hơn '+t+' thì Robot vỗ tay 1 cái. Hỏi Robot vỗ tay tất cả mấy cái?',opts:so(dem,[dem+1,xs.filter(x=>x<t).length,5]),ex:(dem?'Các số lớn hơn '+t+' là: '+xs.filter(x=>x>t).join(', ')+'.':'Không có số nào lớn hơn '+t+'.')+' Số '+t+' bằng '+t+' nên không tính. Robot vỗ tay '+dem+' cái.',tag:'Nếu … thì …'}},
/* Hộp nhớ (biến) */
bien(p){if(p.hai||(!p.mot&&ri(0,2)===0)){let a=ri(2,9),b=ri(2,9);if(b===a)b=a+1;
    return {q:'Hộp A chứa số '+a+', hộp B chứa số '+b+'. Lệnh 1: lấy số ở A cộng với số ở B rồi cất kết quả vào A. Lệnh 2: chép số đang có ở A sang B (số cũ ở B bị xoá). Cuối cùng hộp B chứa số mấy?',opts:so(a+b,[b,a,a+2*b,2*a+b]),ex:'Sau lệnh 1: A = '+a+' + '+b+' = '+(a+b)+'. Sau lệnh 2: B nhận số của A nên B = '+(a+b)+'.',tag:'Hộp nhớ'}}
  const a=ri(2,9),n=p.n||2,txt=[],vt=[a];let x=a;
  for(let i=0;i<n;i++){const t=ri(0,2),k=ri(2,6);
    if(t===1&&x>k){x-=k;txt.push('bớt '+k+' ở hộp A')}else if(t===2){x*=2;txt.push('gấp đôi số trong hộp A')}else{x+=k;txt.push('thêm '+k+' vào hộp A')}
    vt.push(x)}
  return {q:'Hộp nhớ A đang chứa số '+a+'. '+txt.map((t,i)=>'Lệnh '+(i+1)+': '+t+'.').join(' ')+' Sau '+n+' lệnh, hộp A chứa số mấy?',opts:so(x,[vt[1],a,x+a,x+1]),ex:'Số trong hộp A thay đổi lần lượt: '+vt.join(' → ')+'.',tag:'Hộp nhớ'}},
/* Tìm lệnh sai trong chương trình của Robot */
tim_loi(p){for(let g=0;g<200;g++){const a=ri(1,3),b=ri(1,2),good=shuffle(rep('→',a).concat(rep('↓',b)));if(good.length<3)continue;
    const i=ri(0,good.length-1),bad=good.slice();bad[i]=good[i]==='→'?'↑':'←';const w=a+2,h=b+2,st=[1,1],go=[1+a,1+b];
    if(!trong(w,h,st,bad))continue;
    const fix=[];bad.forEach((c,j)=>{if(MT.some(m=>{if(m===c)return false;const t=bad.slice();t[j]=m;const e=di(st,t);return e[0]===go[0]&&e[1]===go[1]}))fix.push(j)});
    if(fix.length!==1||fix[0]!==i)continue;
    const v={};v[go.join()]='⭐';const q='Robot 🤖 muốn đến ô ngôi sao ⭐ bằng chương trình: '+bad.map((c,j)=>'('+(j+1)+') '+c).join('  ')+'. Robot không tới nơi vì có đúng một lệnh viết sai. Đó là lệnh số mấy?';
    return {q:q,say:doc(q),opts:[String(i+1)].concat(shuffle(bad.map((c,j)=>j).filter(j=>j!==i)).slice(0,3).map(j=>String(j+1))),vis:luoi({w:w,h:h,r:st,v:v}),_t:{w:w,h:h,st:st,go:go,bad:bad,i:i},ex:'Lệnh ('+(i+1)+') phải là «'+good[i]+'» ('+DOC[good[i]]+') thì Robot mới tới được ngôi sao.',tag:'Tìm lỗi'}}
  throw new Error('tim_loi: không dựng được đề')},
/* Sắp xếp: một lượt đổi chỗ cặp cạnh nhau */
noi_bot(p){let a,b;do{a=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,p.n||4);b=a.slice();for(let i=0;i<b.length-1;i++)if(b[i]>b[i+1]){const t=b[i];b[i]=b[i+1];b[i+1]=t}}while(b.join()===a.join());
  const s=x=>x.join(' '),sx=a.slice().sort((x,y)=>x-y),w=[];
  [sx,a,sx.slice().reverse(),shuffle(a),shuffle(a),shuffle(a),shuffle(a)].forEach(x=>{const t=s(x);if(t!==s(b)&&w.indexOf(t)<0)w.push(t)});
  return {q:'Robot sắp xếp bằng cách xét lần lượt từng cặp số đứng cạnh nhau, từ trái sang phải: nếu số bên trái lớn hơn số bên phải thì đổi chỗ hai số. Dãy ban đầu: '+s(a)+'. Sau một lượt như vậy, dãy số là gì?',opts:[s(b)].concat(w.slice(0,3)),ex:'Đổi chỗ từng cặp sai thứ tự. Sau một lượt, số lớn nhất ('+Math.max.apply(null,a)+') đã về cuối dãy: '+s(b)+'.',tag:'Sắp xếp'}},
sap_xep(p){const n=p.n||4,all=[];for(let i=1;i<=(p.max||20);i++)all.push(i);const a=shuffle(all).slice(0,n),giam=!!p.giam&&ri(0,1)===1,s=a.slice().sort((x,y)=>giam?y-x:x-y);
  return {type:'order',q:'Bấm lần lượt để xếp các số theo thứ tự từ '+(giam?'lớn đến bé':'bé đến lớn')+'.',words:s.map(String),sep:', ',ex:'So từng cặp số: số nào '+(giam?'lớn':'bé')+' hơn thì đứng trước.',tag:'Sắp xếp'}},
/* Tìm kiếm chia đôi */
chia_doi(p){const v=ri(0,2);
  if(v===0){const lo=ri(1,30),half=ri(3,12),hi=lo+2*half,mid=lo+half;return {q:'Số bí mật nằm trong các số từ '+lo+' đến '+hi+'. Để tìm nhanh nhất, em nên đoán số đứng chính giữa. Đó là số nào?',opts:so(mid,[lo,hi,mid+1,mid-1]),ex:'Số chính giữa cách đều hai đầu: ('+lo+' + '+hi+') : 2 = '+mid+'. Đoán số này thì dù chưa trúng cũng loại được một nửa.',tag:'Tìm kiếm'}}
  if(v===1){const l1=ri(0,1)===1,g2=l1?75:25,l2=ri(0,1)===1,lo=l1?(l2?76:51):(l2?26:1),hi=l1?(l2?100:74):(l2?49:24),kh=['Từ 1 đến 24','Từ 26 đến 49','Từ 51 đến 74','Từ 76 đến 100'],dung='Từ '+lo+' đến '+hi;
    return {q:'Bạn nghĩ một số từ 1 đến 100. Em đoán 50, bạn nói «số của tớ '+(l1?'lớn':'bé')+' hơn». Em đoán '+g2+', bạn nói «số của tớ '+(l2?'lớn':'bé')+' hơn». Số bí mật nằm trong khoảng nào?',opts:[dung].concat(kh.filter(x=>x!==dung)),ex:(l1?'Lớn hơn 50':'Bé hơn 50')+' và '+(l2?'lớn hơn ':'bé hơn ')+g2+' nên số đó nằm từ '+lo+' đến '+hi+'. Mỗi lần đoán loại được một nửa.',tag:'Tìm kiếm'}}
  const k=ri(3,6),n=Math.pow(2,k),ch=[];for(let x=n;x>=1;x/=2)ch.push(x);
  return {q:'Có '+n+' chiếc hộp xếp thành hàng, kho báu nằm trong một hộp. Mỗi câu hỏi «Kho báu ở nửa bên trái phải không?» loại được một nửa số hộp. Cần hỏi mấy câu để biết chắc hộp có kho báu?',opts:so(k,[n/2,k+1,k-1]),ex:'Mỗi câu hỏi làm số hộp còn lại giảm một nửa: '+ch.join(' → ')+'. Phải chia đôi '+k+' lần.',tag:'Tìm kiếm'}},
/* Số nhị phân bằng dãy đèn */
nhi_phan(p){const n=p.n||4,max=Math.pow(2,n)-1,N=ri(1,max),bits=[],gt=[];for(let i=n-1;i>=0;i--){bits.push((N>>i)&1);gt.push(Math.pow(2,i))}
  const bat=x=>gt.filter(g=>x&g),tenDen=x=>{const a=bat(x);return a.length===1?'Chỉ đèn '+a[0]:'Đèn '+a.join(', ')};
  if(ri(0,1))return {q:'Mỗi đèn có một giá trị ghi bên dưới, đèn vàng là đang bật. Dãy đèn này biểu diễn số mấy?',opts:so(N,[bat(N).length,N+1,N-1,max-N]),vis:M.den(bits),_t:{N:N,n:n},ex:'Cộng giá trị các đèn đang bật: '+bat(N).join(' + ')+(bat(N).length>1?' = '+N:'')+'.',tag:'Số nhị phân'};
  const w=[];[N+1,N-1,N+2,N-2,max-N,ri(1,max),ri(1,max)].forEach(x=>{if(x>=1&&x<=max&&x!==N){const t=tenDen(x);if(w.indexOf(t)<0)w.push(t)}});
  return {q:'Có '+n+' đèn mang giá trị '+gt.join(', ')+'. Muốn biểu diễn số '+N+', cần bật những đèn nào?',opts:[tenDen(N)].concat(w.slice(0,3)),vis:M.den(rep(0,n)),_t:{N:N,n:n},ex:bat(N).length>1?(N+' = '+bat(N).join(' + ')+'.'):('Có sẵn một đèn mang đúng giá trị '+N+', chỉ cần bật đèn đó.'),tag:'Số nhị phân'}},
/* Mật mã thay chữ bằng số */
mat_ma(p){const ws=shuffle(TU3).slice(0,4),ch=Array.from(new Set(ws.join('').split(''))).sort(),num=shuffle(ch.map((c,i)=>i+1)),ma={};ch.forEach((c,i)=>{ma[c]=num[i]});
  const mh=w=>w.split('').map(c=>ma[c]).join(' – '),giai=w=>w.split('').map(c=>c+' = '+ma[c]).join(', ');
  if(ri(0,1))return {q:'Dùng bảng mật mã để giải mã dãy số: '+mh(ws[0])+'. Đó là từ nào?',opts:ws,vis:bangma(ch,ma),_t:{ma:ma,w:ws[0]},ex:'Tra bảng từng số: '+giai(ws[0])+'.',tag:'Mật mã'};
  return {q:'Dùng bảng mật mã, từ «'+ws[0]+'» được viết thành dãy số nào?',opts:ws.map(mh),vis:bangma(ch,ma),_t:{ma:ma,w:ws[0]},ex:'Tra bảng từng chữ: '+giai(ws[0])+'.',tag:'Mật mã'}}
});
M.VE.bangma=bangma;
})(window.MRGen);
