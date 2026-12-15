/* Oli – bộ vẽ Đảo Lớp bằng SVG, nét «hoạt hình 3D cách điệu»: mọi hình đều tô khối bằng chuyển sắc (sáng từ trên-trái, tối dưới-phải,
   ánh hắt từ mặt đất, bóng đổ mềm), không dùng bộ lọc làm mờ để máy yếu vẫn chạy êm. Mỗi môn là một NHÂN VẬT có tay chân,
   mắt to có tròng trắng – tròng màu – con ngươi – đốm sáng – mí, có lông mày và một nét mặt riêng; rê chuột vào thì đổi nét mặt.
   · CT[mã môn](tuỳ chọn) trả về một nhân vật vẽ quanh gốc toạ độ: (0,0) là tâm mặt bệ, trục y hướng lên là số âm,
     bề ngang khoảng −110…110, cao tối đa khoảng 185.
   · DaoVe.canh({lop, mon:[…], kieu, tvui, anh}) dựng cả hòn đảo và trả về {svg, w, h, kieu, o:[{k,x,y,s}], ben:[…]} để trang đặt nhãn và
     vùng bấm (thẻ HTML) đúng chỗ. anh[mã môn] = địa chỉ ảnh thì dùng ảnh ấy thay cho hình vẽ. DaoVe.MAU[mã môn] là màu nhấn của môn.
   · DaoVe.xem(mã môn, tuỳ chọn) trả về một thẻ <svg> hoàn chỉnh của riêng một nhân vật (để xem thử).
   Mọi nhân vật đều tự nghĩ ra và tự vẽ, không dựa theo nhân vật của phim hay ứng dụng nào. */
(function(root){
'use strict';
const f=n=>Math.round(n*10)/10;
function mix(hex,t,sang){const n=parseInt(hex.slice(1),16),T=sang?255:0,g=v=>Math.round(v+(T-v)*t);return '#'+((1<<24)+(g(n>>16)<<16)+(g(n>>8&255)<<8)+g(n&255)).toString(16).slice(1)}
const dam=(c,t)=>mix(c,t==null?.2:t,0),nhat=(c,t)=>mix(c,t==null?.3:t,1);
const A=o=>o?' '+o:'';
const R=(x,y,w,h,r,c,o)=>'<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" rx="'+r+'" fill="'+c+'"'+A(o)+'/>';
const C=(x,y,r,c,o)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+c+'"'+A(o)+'/>';
const E=(x,y,a,b,c,o)=>'<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(a)+'" ry="'+f(b)+'" fill="'+c+'"'+A(o)+'/>';
const P=(d,c,o)=>'<path d="'+d+'" fill="'+c+'"'+A(o)+'/>';
const L=(d,c,w,o)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+A(o)+'/>';
const T=(x,y,s,t,c,o)=>'<text x="'+f(x)+'" y="'+f(y)+'" font-size="'+f(s)+'" fill="'+c+'" text-anchor="middle" font-family="\'Baloo 2\',\'Nunito\',sans-serif" font-weight="800"'+A(o)+'>'+t+'</text>';
const G=(t,s)=>'<g transform="'+t+'">'+s+'</g>';
const bo=(c,w)=>'stroke="'+c+'" stroke-width="'+(w||10)+'" stroke-linejoin="round"';

/* ---------- chuyển sắc, khung cắt: gom vào <defs>, cái nào giống nhau thì dùng chung ---------- */
let DEFS={};
const bam=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h^s.charCodeAt(i))>>>0;return h.toString(36)};
function dn(k,mk){let id='v'+bam(k);while(DEFS[id]&&DEFS[id].k!==k)id+='x';if(!DEFS[id])DEFS[id]={k:k,s:mk(id)};return id}
const defs=()=>'<defs>'+Object.keys(DEFS).map(i=>DEFS[i].s).join('')+'</defs>';
const st=a=>a.map(x=>'<stop offset="'+x[0]+'" stop-color="'+x[1]+'"'+(x[2]!=null?' stop-opacity="'+x[2]+'"':'')+'/>').join('');
const lin=(a,x1,y1,x2,y2)=>'url(#'+dn('l'+JSON.stringify([a,x1,y1,x2,y2]),id=>'<linearGradient id="'+id+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+st(a)+'</linearGradient>')+')';
const rad=(a,cx,cy,r,fx,fy)=>'url(#'+dn('r'+JSON.stringify([a,cx,cy,r,fx,fy]),id=>'<radialGradient id="'+id+'" cx="'+cx+'" cy="'+cy+'" r="'+r+'"'+(fx!=null?' fx="'+fx+'" fy="'+fy+'"':'')+'>'+st(a)+'</radialGradient>')+')';
const cat=(d,s)=>'<g clip-path="url(#'+dn('c'+d,id=>'<clipPath id="'+id+'"><path d="'+d+'"/></clipPath>')+')">'+s+'</g>';
const rr=(x,y,w,h,r)=>'M'+f(x+r)+' '+f(y)+'H'+f(x+w-r)+'A'+r+' '+r+' 0 0 1 '+f(x+w)+' '+f(y+r)+'V'+f(y+h-r)+'A'+r+' '+r+' 0 0 1 '+f(x+w-r)+' '+f(y+h)+'H'+f(x+r)+'A'+r+' '+r+' 0 0 1 '+f(x)+' '+f(y+h-r)+'V'+f(y+r)+'A'+r+' '+r+' 0 0 1 '+f(x+r)+' '+f(y)+'Z';
const el=(cx,cy,rx,ry)=>'M'+f(cx-rx)+' '+f(cy)+'A'+f(rx)+' '+f(ry)+' 0 1 0 '+f(cx+rx)+' '+f(cy)+'A'+f(rx)+' '+f(ry)+' 0 1 0 '+f(cx-rx)+' '+f(cy)+'Z';

/* ---------- tô khối ---------- */
const tk=(c,m)=>lin([[0,nhat(c,m==null?.34:m)],[.45,c],[1,dam(c,.27)]],.12,0,.88,1);            /* thân khối: sáng trên-trái → tối dưới-phải */
const cau=c=>rad([[0,nhat(c,.62)],[.3,nhat(c,.2)],[.7,c],[1,dam(c,.34)]],.5,.5,.74,.33,.27);     /* khối cầu */
const bs=(a,c)=>rad([[0,c||'#fff',a],[1,c||'#fff',0]],.5,.5,.5);                                 /* vệt sáng (hay tối) mềm, tan dần ra mép */
const tru=(c,a,b)=>lin([[0,nhat(c,a==null?.25:a)],[1,dam(c,b==null?.28:b)]],0,0,1,0);          /* khối trụ đứng: sáng bên trái → tối bên phải */
const xuoi=(c,a,b)=>lin([[0,nhat(c,a==null?.25:a)],[1,dam(c,b==null?.22:b)]],0,0,0,1);
/* một khối bất kì: nền chuyển sắc + vùng tối dưới-phải + ánh hắt từ đất + bóng sáng trên-trái + viền sáng. b = [x, y, rộng, cao] của hình */
function khoi(d,c,b,o){o=o||{};const x=b[0],y=b[1],w=b[2],h=b[3];
  return P(d,o.to||tk(c))+cat(d,
    E(x+w*.9,y+h*.92,w*.72,h*.56,bs(o.toi==null?.5:o.toi,o.toiMau||dam(c,.58)))+
    E(x+w*.42,y+h*1.05,w*.6,h*.2,bs(.3,'#FFF3BF'))+
    E(x+w*.27,y+h*.15,w*.36,h*.2,bs(o.bong==null?.62:o.bong))+(o.them||''))+
    P(d,'none','stroke="'+lin([[0,'#fff',.8],[.42,'#fff',0]],0,0,1,1)+'" stroke-width="'+(o.vien||3)+'"')}

/* ---------- khuôn mặt ---------- */
const NET=c=>dam(c,.62);
/* một con mắt. o: mau (tròng), nhin [x,y] trong −1…1, mi (mí trên sụp 0…1), mn (mí nghiêng), md (mí dưới đẩy lên), da (màu mí), nham (nhắm cười) */
function mat(x,y,r,o){o=o||{};const ry=r*(o.det||1.12),mau=o.mau||'#7A4A21',n=o.nhin||[0,0],ir=r*(o.trong||.62),ix=x+n[0]*(r-ir)*.9,iy=y+n[1]*(ry-ir)*.8+ry*.05,da=o.da||'#999',net=o.net||'#2B2230',d=el(x,y,r,ry);
  if(o.nham)return '<g class="dv-mat">'+L('M'+f(x-r*.82)+' '+f(y+ry*.18)+'Q'+f(x)+' '+f(y-ry*.8)+' '+f(x+r*.82)+' '+f(y+ry*.18),net,f(r*.24))+'</g>';
  const yt=y-ry,ym=yt+2*ry*(o.mi||0),tl=(o.mn||0)*ry*.45,yb=y+ry-2*ry*(o.md||0);
  let s=C(ix,iy,ir,rad([[0,nhat(mau,.42)],[.5,mau],[.84,dam(mau,.5)],[1,dam(mau,.72)]],.5,.64,.58))+C(ix,iy,ir*.5,'#14141C')+
    C(ix-ir*.4,iy-ir*.44,ir*.3,'#fff')+C(ix+ir*.36,iy+ir*.36,ir*.13,'#fff','opacity=".85"')+
    E(x,yt+ry*.1,r*1.25,ry*.62,bs(.42,'#1F2A44'));
  if(o.mi)s+=P('M'+f(x-r-3)+' '+f(yt-3)+'H'+f(x+r+3)+'V'+f(ym+tl)+'Q'+f(x)+' '+f(ym+ry*.2)+' '+f(x-r-3)+' '+f(ym-tl)+'Z',da)+L('M'+f(x-r-1)+' '+f(ym-tl)+'Q'+f(x)+' '+f(ym+ry*.2)+' '+f(x+r+1)+' '+f(ym+tl),net,f(r*.13));
  if(o.md)s+=P('M'+f(x-r-3)+' '+f(y+ry+3)+'H'+f(x+r+3)+'V'+f(yb)+'Q'+f(x)+' '+f(yb-ry*.3)+' '+f(x-r-3)+' '+f(yb)+'Z',da);
  return '<g class="dv-mat">'+E(x+r*.06,y+ry*.1,r*1.16,ry*1.14,bs(.34,'#000'))+E(x,y,r,ry,rad([[0,'#FFFFFF'],[.68,'#F5F8FC'],[1,'#B9C6DA']],.42,.4,.68))+cat(d,s)+
    (o.mi?'':L('M'+f(x-r*.9)+' '+f(y-ry*.5)+'Q'+f(x)+' '+f(y-ry*1.34)+' '+f(x+r*.9)+' '+f(y-ry*.5),net,f(r*.1),'opacity=".85"'))+'</g>'}
const may=(x,y,w,goc,c,day)=>'<g class="dv-long">'+G('translate('+f(x)+' '+f(y)+') rotate('+f(goc)+')',L('M'+f(-w/2)+' 1.5Q0 '+f(-w*.26)+' '+f(w/2)+' 0',c,day||f(w*.22)))+'</g>';
const ma=(x,y,r)=>E(x,y,r,r*.64,bs(.62,'#FF6F8E'));
/* miệng: 'cuoi' mỉm · 'meo' cười nửa miệng · 'o' tròn miệng · 'nhe' nhe răng · 'ha' há miệng cười thấy răng và lưỡi */
function mieng(x,y,w,k,net){
  if(k==='cuoi')return L('M'+f(x-w/2)+' '+f(y)+'Q'+f(x)+' '+f(y+w*.46)+' '+f(x+w/2)+' '+f(y),net,f(w*.14));
  if(k==='meo')return L('M'+f(x-w/2)+' '+f(y+w*.1)+'Q'+f(x+w*.08)+' '+f(y+w*.4)+' '+f(x+w/2)+' '+f(y-w*.14),net,f(w*.14))+L('M'+f(x+w/2+1)+' '+f(y-w*.27)+'q'+f(w*.1)+' '+f(w*.1)+' '+f(w*.02)+' '+f(w*.22),net,f(w*.09));
  if(k==='o')return E(x,y+w*.24,w*.25,w*.3,'#5A1626')+E(x,y+w*.4,w*.14,w*.1,'#FF7B8A');
  if(k==='nhe'){const d='M'+f(x-w/2)+' '+f(y)+'Q'+f(x)+' '+f(y+w*.16)+' '+f(x+w/2)+' '+f(y)+'Q'+f(x+w*.46)+' '+f(y+w*.44)+' '+f(x)+' '+f(y+w*.48)+'Q'+f(x-w*.46)+' '+f(y+w*.44)+' '+f(x-w/2)+' '+f(y)+'Z';
    return P(d,lin([[0,'#FFFFFF'],[1,'#DCE5F1']],0,0,0,1),bo(net,f(w*.09)))+L('M'+f(x-w*.4)+' '+f(y+w*.22)+'Q'+f(x)+' '+f(y+w*.36)+' '+f(x+w*.4)+' '+f(y+w*.22),net,f(w*.05),'opacity=".5"')}
  const d='M'+f(x-w/2)+' '+f(y)+'Q'+f(x)+' '+f(y+w*.14)+' '+f(x+w/2)+' '+f(y)+'Q'+f(x+w*.5)+' '+f(y+w*.62)+' '+f(x)+' '+f(y+w*.66)+'Q'+f(x-w*.5)+' '+f(y+w*.62)+' '+f(x-w/2)+' '+f(y)+'Z';
  return P(d,lin([[0,'#3F0F1C'],[1,'#7A2236']],0,0,0,1),bo(net,f(w*.08)))+cat(d,R(x-w*.34,y-w*.04,w*.68,w*.25,f(w*.07),'#fff')+E(x+w*.03,y+w*.62,w*.3,w*.2,rad([[0,'#FF9AA8'],[1,'#F0637A']],.5,.4,.6)))}
/* cả khuôn mặt. q: x,y = điểm giữa hai mắt; r = bán kính mắt; kc = nửa khoảng cách hai mắt; c = màu thân (để suy ra màu mí, lông mày, nét miệng);
   mau = màu tròng; nhin; mi, mn (>0 quả quyết, <0 dịu dàng), md; may:[độ cao theo r, «đầu trong nhướn lên» theo độ, lệch cao thấp]; mayT, mayP: xoay thêm từng bên;
   mieng:[kiểu, rộng, xuống, lệch ngang]; vui:[kiểu, rộng, xuống] = miệng khi được rê chuột tới; trai, phai: ghi đè riêng từng mắt; ma:false bỏ má hồng */
function khuon(q){const x=q.x,y=q.y,r=q.r,kc=q.kc||r*1.04,c=q.c,da=q.da||dam(c,.1),net=q.net||NET(c),
  e=(sx,o)=>mat(x+sx*kc,y,r,Object.assign({mau:q.mau,nhin:q.nhin,mi:q.mi,mn:(q.mn||0)*-sx,md:q.md,da:da,net:q.netMat||'#2B2230',trong:q.trong},o||{})),
  my=q.may||[1.75,0,0],mc=q.mayMau||dam(c,.5),mw=r*1.5,m=q.mieng||['cuoi',r*1.7,r*1.75],v=q.vui||['ha',r*2];
  return (q.ma===false?'':ma(x-kc-r*1.05,y+r*1.3,r*.62)+ma(x+kc+r*1.05,y+r*1.3,r*.62))+e(-1,q.trai)+e(1,q.phai)+
    may(x-kc,y-r*my[0]-(my[2]||0),mw,-(my[1]||0)+(q.mayT||0),mc)+may(x+kc,y-r*my[0]+(my[2]||0),mw,(my[1]||0)+(q.mayP||0),mc)+
    '<g class="dv-m0">'+mieng(x+(m[3]||0),y+m[2],m[1],m[0],net)+'</g><g class="dv-m1">'+mieng(x,y+(v[2]==null?m[2]:v[2]),v[1],v[0],net)+'</g>'}

/* ---------- tay, chân, bệ ---------- */
const tay=(d,c,w)=>L(d,dam(c,.3),w)+L(d,nhat(c,.1),f(w*.46),'transform="translate(-1.2 -1.4)" opacity=".9"');
const nam=(x,y,r,c)=>C(x+r*.14,y+r*.2,r*1.08,bs(.32,'#000'))+C(x,y,r,cau(c));
const giay=(x,y,c,s)=>G('translate('+f(x)+' '+f(y)+') scale('+(s||1)+')',E(1,4,18,6,bs(.5,'#000'))+P('M-15 2Q-16 -13 -2 -14Q16 -14 17 2Z',tk(c),bo(dam(c,.3),1.5))+R(-16,0,34,5.5,2.7,'#fff')+E(-4,-9,6,3,bs(.7)));
const be=()=>E(4,22,128,40,bs(.5,'#0E3B14'))+R(-100,4,200,15,0,tru('#DDB964',.22,.3))+E(0,19,100,30,tru('#DDB964',.22,.3))+
  E(0,4,100,30,lin([[0,'#FFFDF0'],[1,'#F3DFA6']],.15,0,.85,1))+E(0,4,84,23,'none','stroke="#fff" stroke-width="2.5" opacity=".7"')+E(8,7,64,15,bs(.42,'#5F4410'));
const nv=s=>'<g class="dv-nv">'+s+'</g>';
const timD=(cx,cy,s)=>'M'+cx+' '+f(cy+s*.42)+'C'+f(cx-s*.72)+' '+f(cy-s*.02)+' '+f(cx-s*.52)+' '+f(cy-s*.62)+' '+cx+' '+f(cy-s*.22)+'C'+f(cx+s*.52)+' '+f(cy-s*.62)+' '+f(cx+s*.72)+' '+f(cy-s*.02)+' '+cx+' '+f(cy+s*.42)+'Z';
const saoD=(cx,cy,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;d+=(i?'L':'M')+f(cx+q*Math.cos(a))+' '+f(cy+q*Math.sin(a))}return d+'Z'};
const lap=(x,y,r,c)=>P('M'+x+' '+f(y-r)+'Q'+x+' '+y+' '+f(x+r)+' '+y+'Q'+x+' '+y+' '+x+' '+f(y+r)+'Q'+x+' '+y+' '+f(x-r)+' '+y+'Q'+x+' '+y+' '+x+' '+f(y-r)+'Z',c,bo(c,2));
const MAU={toan:'#FF6B6B',tv:'#7950F2',ta:'#339AF0',tnxh:'#F2A900',kh:'#20C997',lsdl:'#4DABF7',dd:'#FF7EB6',th:'#4C6EF5',cn:'#FF9F1C',an:'#CC5DE8',mt:'#F08C00',tc:'#FA5252',tn:'#4C6EF5',tvui:'#FF922B'};

/* ---------- 14 nhân vật ---------- */
const CT={
/* Toán – chiếc máy tính bỏ túi lém lỉnh: một bên lông mày nhướn, cười nửa miệng, giơ ngón tay «ra đáp số rồi!» */
toan:()=>{const c='#FF6B6B',d=rr(-56,-162,112,152,28);return be()+nv(G('rotate(-3)',
  L('M-22 -16V-2',dam(c,.38),11)+L('M22 -16V-2',dam(c,.38),11)+giay(-24,2,'#3B5BDB')+giay(24,2,'#3B5BDB')+
  tay('M-54 -94Q-86 -82 -67 -55',c,11)+nam(-65,-53,9.5,c)+tay('M54 -98Q82 -104 85 -130',c,11)+
  khoi(d,c,[-56,-162,112,152])+
  R(-41,-155,82,33,11,dam(c,.4))+R(-38,-152,76,27,8,lin([[0,'#F4FFF8'],[1,'#BDEED4']],0,0,0,1))+T(0,-132,18,'1+2=3','#1F5140')+R(-33,-149,32,5.5,2.7,'#fff','opacity=".7"')+
  khuon({x:0,y:-84,r:17,c:c,mau:'#7A4A21',nhin:[.3,-.15],mi:.14,may:[1.62,-3,3],mayP:-14,mieng:['meo',30,31],vui:['ha',32,27]})+
  [-33,-11,11,33].map((x,i)=>R(x-8,-32,16,12,4.5,dam(c,.32))+R(x-8,-34.5,16,12,4.5,i===3?'#FFE066':'#FFE3E3')).join('')+
  nam(86,-134,10,c)+L('M88 -141L91 -157',dam(c,.3),8)+L('M87.4 -141.6L90.4 -157.6',nhat(c,.1),4)+lap(100,-170,7,'#FFE066')+lap(-80,-140,6,'#FFFFFF')))},
/* Tiếng Việt – quyển sách dịu dàng, mắt mơ màng nhìn lên, tay ôm cây bút chì, tay kia vẫy */
tv:()=>{const c='#7950F2',d=rr(-58,-158,104,148,16);return be()+nv(G('rotate(3)',
  L('M-24 -16V-2',dam(c,.38),11)+L('M16 -16V-2',dam(c,.38),11)+giay(-26,2,'#FF922B')+giay(18,2,'#FF922B')+
  tay('M-56 -90Q-82 -94 -80 -118',c,11)+nam(-80,-122,9.5,c)+
  khoi(rr(-46,-152,106,146,13),'#FFFDF5',[-46,-152,106,146],{toiMau:'#8F8566'})+L('M54 -136V-22M49 -138V-20','#D8D2C4',2.2)+
  khoi(d,c,[-58,-158,104,148])+P('M-42 -158H-39V-10H-42A16 16 0 0 1 -58 -26V-142A16 16 0 0 1 -42 -158Z',tru(dam(c,.12),.1,.25))+
  R(-29,-148,64,28,9,lin([[0,'#FFFFFF'],[1,'#ECE5FF']],0,0,0,1))+T(3,-128,19,'a ă â',dam(c,.15))+
  khuon({x:4,y:-84,r:16.5,c:c,mau:'#2F9E63',nhin:[.3,-.4],mi:.1,mn:-.25,may:[1.66,7,0],mieng:['cuoi',26,30],vui:['ha',30,26]})+
  P('M12 -16h16v30l-8 -8l-8 8Z',xuoi('#FF6B6B',.2,.2))+
  G('rotate(12 66 -60)',R(60,-112,13,84,3,tru('#FFD43B',.3,.25))+P('M60 -112L66.5 -129L73 -112Z','#F6D7A8')+P('M64 -122.5L66.5 -129L69 -122.5Z','#3B3F51')+R(60,-36,13,6,0,tru('#CBD2DB'))+R(60,-31,13,11,4,tru('#FF8FA3')))+
  tay('M44 -84Q66 -80 62 -62',c,11)+nam(62,-58,9.5,c)))},
/* Tiếng Anh – bong bóng lời nói hồ hởi, vẫy tay chào */
ta:()=>{const c='#339AF0',d='M-92 -128Q-92 -156 -64 -156H16Q44 -156 44 -128V-72Q44 -44 16 -44H-30L-62 -12L-55 -44H-64Q-92 -44 -92 -72Z',
  d2='M4 -168Q4 -184 20 -184H82Q98 -184 98 -168V-150Q98 -134 82 -134H48L30 -114L34 -134H20Q4 -134 4 -150Z';
  return be()+nv(tay('M40 -92Q62 -90 72 -110',c,11)+khoi(d,c,[-92,-156,136,144])+
  khuon({x:-24,y:-112,r:17.5,c:c,mau:'#1F5FBF',nhin:[.4,-.35],may:[1.74,3,0],mieng:['ha',34,27],vui:['ha',40,25]})+
  khoi(d2,'#FFFFFF',[4,-184,94,70],{toi:.35,toiMau:'#5B7FA8'})+T(51,-151,21,'Hello!','#1C7ED6')+
  nam(74,-114,10,c)+L('M90 -112q7 5 6 14M98 -120q11 9 8 24','#fff',3,'opacity=".85"'))},
/* Tự nhiên và Xã hội – bông hướng dương rạng rỡ, lá làm tay */
tnxh:()=>{const cx=0,cy=-108,g='#40C057';let s='',s2='';
  for(let i=0;i<14;i++)s2+=E(cx,cy-44,15,27,lin([[0,'#FFC233'],[1,'#EE8F00']],0,0,0,1),'transform="rotate('+f(i*25.714+12.86)+' '+cx+' '+cy+')"');
  for(let i=0;i<14;i++)s+=E(cx,cy-46,14,26,lin([[0,'#FFEE99'],[.55,'#FFD43B'],[1,'#FFA91F']],0,0,0,1),'transform="rotate('+f(i*25.714)+' '+cx+' '+cy+')"');
  return be()+nv(L('M2 -2Q-11 -36 0 -72',dam(g,.32),13)+L('M0.6 -3Q-12.4 -37 -1.4 -73',nhat(g,.1),6)+
  P('M-5 -34C-20 -66 -50 -70 -66 -54C-52 -32 -26 -24 -5 -34Z',tk(g))+L('M-8 -36Q-34 -52 -58 -54',dam(g,.32),2.4,'opacity=".7"')+
  P('M1 -46C22 -70 50 -62 60 -42C42 -26 20 -32 1 -46Z',tk('#51CF66'))+L('M4 -46Q30 -52 54 -43',dam(g,.32),2.4,'opacity=".7"')+
  s2+s+C(cx+2,cy+5,44,bs(.5,'#A85F00'))+C(cx,cy,42,cau('#FFDFA0'))+
  khuon({x:cx,y:cy-8,r:14.5,c:'#E0962A',da:'#F4C877',mau:'#7A4A21',md:.16,may:[1.72,4,0],mieng:['ha',32,23],vui:['ha',38,22]}))},
/* Khoa học – bình thí nghiệm tò mò, tròn mắt nhìn bong bóng của chính mình */
kh:()=>{const c='#20C997',g='M-17 -150H17V-112L60 -34Q70 -6 42 -6H-42Q-70 -6 -60 -34L-17 -112Z',lq='M-37 -78Q-18 -90 0 -78T37 -78L60 -34Q70 -6 42 -6H-42Q-70 -6 -60 -34Z',bt=(x,y,r)=>C(x,y,r,cau(nhat(c,.35)))+C(x-r*.3,y-r*.3,r*.28,'#fff','opacity=".9"');
  return be()+nv(P(g,lin([[0,'#FFFFFF',.95],[1,'#C8EEF4',.9]],0,0,1,1))+
  cat(g,P(lq,tk(c))+E(44,-16,56,44,bs(.5,dam(c,.6)))+E(-18,-62,44,12,bs(.55,nhat(c,.7)))+E(-10,-4,50,10,bs(.4,'#FFF3BF')))+
  P('M-37 -78Q-18 -90 0 -78T37 -78Q18 -69 0 -76T-37 -78Z',nhat(c,.6),'opacity=".9"')+
  P(g,'none','stroke="'+lin([[0,'#FFFFFF',.95],[.5,'#FFFFFF',.2],[1,'#6FBFCB',.9]],0,0,1,1)+'" stroke-width="3.5"')+
  L('M-27 -104L-46 -68','#fff',7,'opacity=".9"')+L('M-51 -54L-54 -44','#fff',6,'opacity=".75"')+L('M11 -144V-118','#fff',3,'opacity=".6"')+
  R(-25,-162,50,15,7.5,tk('#CFF3F7'))+R(-21,-160,26,4,2,'#fff','opacity=".8"')+
  bt(-3,-98,5.5)+bt(7,-121,4.5)+bt(-4,-139,3.5)+bt(9,-173,6.5)+bt(23,-183,4.2)+
  khuon({x:0,y:-50,r:15.5,c:c,mau:'#0F7A66',nhin:[.15,-.6],may:[1.72,5,2],mayP:6,mieng:['o',22,23],vui:['ha',30,23]}))},
/* Lịch sử và Địa lí – ông địa cầu hiền từ, đeo kính, lông mày bạc */
lsdl:()=>{const c='#4DABF7',w='#D9A257',g='#69DB7C',k='#8A5A2B',ld=d=>P(d,tk(g));return be()+nv(
  khoi(rr(-38,-18,76,16,8),w,[-38,-18,76,16])+R(-7.5,-38,15,24,4,tru(w))+
  L('M47.2 -140.9A68 68 0 0 1 -14.1 -25.5',dam(w,.28),11)+L('M46 -140A66.6 66.6 0 0 1 -14 -27',nhat(w,.3),4,'opacity=".9"')+
  C(4,-86,58,bs(.42,'#000'))+C(0,-92,56,cau(c))+
  cat(el(0,-92,56,56),ld('M-46 -118C-42 -140 -18 -150 -2 -142C8 -136 2 -126 -8 -124C-12 -114 -24 -108 -34 -110C-44 -110 -48 -112 -46 -118Z')+
    ld('M26 -72C40 -82 60 -74 58 -58C56 -44 42 -36 30 -40C18 -46 16 -62 26 -72Z')+ld('M-42 -62C-30 -70 -18 -62 -22 -50C-26 -40 -42 -42 -48 -52C-50 -58 -46 -60 -42 -62Z')+
    E(34,-56,62,52,bs(.45,'#0B3A7A'))+E(-22,-124,22,13,bs(.55),'transform="rotate(-32 -22 -124)"'))+
  khuon({x:-2,y:-96,r:15,c:c,mau:'#6B4423',mi:.3,mn:-.12,may:[1.86,3,0],mayMau:'#F1F3F5',mieng:['cuoi',24,28],vui:['ha',28,24]})+
  C(-17.6,-96,19.5,'none','stroke="'+k+'" stroke-width="3.4"')+C(13.6,-96,19.5,'none','stroke="'+k+'" stroke-width="3.4"')+L('M-3 -100Q-2 -103 -1 -100',k,3)+L('M-37 -99L-50 -104M33 -99L46 -104',k,3)+
  L('M14 -146V-174','#9A6B3C',4.5)+R(16,-176,32,21,4.5,xuoi('#FF4D4D',.15,.2))+P(saoD(32,-165.5,5.6),'#FFE066'))},
/* Đạo đức – trái tim trìu mến, mắt long lanh, hai tay chắp trước ngực */
dd:()=>{const c='#FF7EB6',s=154,cy=-76,d=timD(0,cy,s);return be()+nv(
  L('M-13 -26V-2',dam(c,.38),10)+L('M13 -26V-2',dam(c,.38),10)+giay(-15,2,'#E64980',.86)+giay(15,2,'#E64980',.86)+
  khoi(d,c,[-77,cy-s*.45,154,s*.87])+
  khuon({x:0,y:-94,r:16.5,c:c,mau:'#8A5A2B',trong:.7,nhin:[0,-.1],mi:.06,mn:-.3,may:[1.72,9,0],mieng:['cuoi',20,31],vui:['ha',28,26]})+
  tay('M-50 -66Q-42 -40 -14 -40',c,10)+tay('M50 -66Q42 -40 14 -40',c,10)+nam(-9,-40,9,c)+nam(9,-40,9,c)+
  lap(66,-142,10,'#FFE066')+lap(-70,-134,7,'#FFE066')+lap(78,-108,5,'#FFFFFF'))},
/* Tin học – chiếc máy vi tính tinh nghịch, khuôn mặt sáng lên trên màn hình */
th:()=>{const k='#EEF1F5',d=rr(-70,-162,140,108,22),sc=rr(-59,-152,118,86,14),v='#8AE9FF';return be()+nv(
  khoi(rr(-60,-22,120,22,9),'#E3E7EC',[-60,-22,120,22])+[-40,-20,0,20,40].map(x=>R(x-7.5,-13,15,3,1.5,'#AEB7C4')+R(x-7.5,-19,15,8,3.5,'#fff')).join('')+
  L('M62 -10Q76 -22 84 -8',dam(k,.35),3)+E(88,0,14,9,bs(.4,'#000'))+E(86,-4,13,9,cau('#F1F3F5'))+L('M86 -12V-5','#AEB7C4',1.6)+
  R(-11,-60,22,34,5,tru('#C9D0DA'))+khoi(rr(-36,-40,72,13,6.5),'#D5DBE3',[-36,-40,72,13])+
  khoi(d,k,[-70,-162,140,108],{toiMau:'#5B6B85'})+
  P(sc,lin([[0,'#3B5078'],[1,'#1E2A45']],0,0,1,1))+cat(sc,E(0,-112,76,56,bs(.55,'#3FC1F0'))+P('M-59 -152H-8L-38 -66H-59Z','#fff','opacity=".07"'))+
  khuon({x:0,y:-116,r:16,c:'#2B3A55',da:'#22304D',mau:'#1FA4C7',nhin:[-.25,.1],may:[1.66,-3,2],mayMau:v,mayT:10,mieng:['nhe',30,25],vui:['ha',32,24],net:v,netMat:'#0F172A'})+
  L('M50 -164q10 -9 20 0','#4DABF7',5.5)+L('M42 -174q18 -16 36 0','#4DABF7',5.5))},
/* Công nghệ – bánh răng xông xáo, tay cầm cờ lê, mặt quả quyết */
cn:()=>{const c='#FFA94D',cx=-8,cy=-90,m='#74C0FC';let rg='';
  for(let i=0;i<8;i++){const a=i*45+22.5,t=Math.cos((a-315)*Math.PI/180);rg+='<rect x="'+(cx-15)+'" y="'+(cy-72)+'" width="30" height="34" rx="6" fill="'+(t>0?nhat(c,t*.24):dam(c,-t*.26))+'" transform="rotate('+a+' '+cx+' '+cy+')"/>'}
  return be()+nv(L('M-26 -24V-2',dam(c,.4),11)+L('M10 -24V-2',dam(c,.4),11)+giay(-28,2,'#3B5BDB')+giay(12,2,'#3B5BDB')+
  tay('M'+(cx-50)+' -86Q-96 -78 -78 -52',c,11)+nam(-76,-50,10,c)+
  G('rotate(16 72 -72)',R(64.5,-130,15,86,7.5,tru(m,.35,.3))+P('M52 -136a20 20 0 1 0 40 0a20 20 0 1 0 -40 0ZM65 -160h14v24h-14Z',tk(m),'fill-rule="evenodd"'))+
  C(cx+4,cy+6,60,bs(.4,'#000'))+rg+C(cx,cy,56,cau(c))+C(cx,cy,41,'none','stroke="'+dam(c,.3)+'" stroke-width="3" opacity=".5"')+C(cx,cy,39.5,cau(nhat(c,.42)))+
  khuon({x:cx,y:cy-6,r:14.5,c:c,mau:'#6B4423',mi:.16,mn:.5,may:[1.62,-12,0],mieng:['nhe',30,23],vui:['ha',32,22]})+
  tay('M'+(cx+50)+' -92Q76 -96 76 -78',c,11)+nam(75,-74,10.5,c))},
/* Âm nhạc – đôi nốt nhạc: một bạn nhắm mắt hát say sưa, một bạn nhìn sang cười */
an:()=>{const c='#CC5DE8',hd=(x,y)=>E(x+3,y+5,35,28,bs(.4,'#000'),'transform="rotate(-16 '+x+' '+y+')"')+E(x,y,34,27,cau(c),'transform="rotate(-16 '+x+' '+y+')"');
  return be()+nv(R(-14,-152,13,124,6.5,tru(c,.3,.3))+R(64,-164,13,124,6.5,tru(c,.3,.3))+
  P('M-12 -154L75 -167V-147L-12 -134Z',xuoi(c,.32,.22),bo(dam(c,.08),6))+L('M-10 -153L73 -165.5','#fff',2.5,'opacity=".55"')+
  hd(-38,-30)+hd(40,-42)+
  khuon({x:-39,y:-36,r:10.5,kc:11.5,c:c,trai:{nham:1},phai:{nham:1},may:[2.05,8,0],mieng:['o',19,13],vui:['ha',20,12]})+
  khuon({x:39,y:-48,r:10.5,kc:11.5,c:c,mau:'#5F3DC4',nhin:[-.6,.1],may:[1.85,3,0],mieng:['cuoi',16,17],vui:['ha',19,13]})+
  E(-80,-112,9,7,cau('#FFD43B'),'transform="rotate(-16 -80 -112)"')+L('M-72.5 -114V-142','#F0B400',4.5)+L('M-72.5 -144q14 2 14 14','#F0B400',4.5)+lap(100,-116,8,'#FFE066')+lap(22,-120,5,'#FFFFFF'))},
/* Mĩ thuật – bảng pha màu mơ mộng, mắt dõi theo đầu cọ */
mt:()=>{const c='#F6C177',d='M-76 -88C-80 -134 -34 -160 16 -154C62 -148 86 -112 72 -76C64 -56 44 -62 34 -46C24 -28 2 -14 -28 -20C-58 -26 -74 -54 -76 -88Z',
  bl=(x,y,r,k)=>E(x+1.6,y+2.8,r,r*.86,dam(k,.4),'opacity=".8"')+E(x,y,r,r*.86,cau(k));
  return be()+nv(L('M-38 -24V-2',dam(c,.42),11)+L('M-8 -18V-2',dam(c,.42),11)+giay(-40,2,'#845EF7')+giay(-10,2,'#845EF7')+
  L('M50 -28L84 -140',dam('#B9833F',.3),11)+L('M48.8 -29L82.8 -141','#E3B573',5)+
  khoi(d,c,[-78,-158,160,144])+E(40,-58,11,9.5,dam(c,.5))+E(41.5,-56.5,8,7,dam(c,.66))+
  bl(-46,-120,12.5,'#FF6B6B')+bl(-13,-139,12.5,'#FFD43B')+bl(23,-137,12.5,'#51CF66')+bl(53,-112,12.5,'#4DABF7')+bl(-60,-86,11,'#CC5DE8')+
  khuon({x:-6,y:-90,r:14.5,c:c,mau:'#2F9E63',nhin:[.65,-.45],may:[1.72,2,3],mayP:-8,mieng:['cuoi',24,26],vui:['ha',28,23]})+
  L('M78.5 -116L84 -137',tru('#CBD2DB'),12)+P('M76.5 -139L90.5 -143Q98 -161 96 -177Q81 -163 76.5 -139Z',tk('#FF6B6B'),bo('#E64949',2))+
  nam(63,-72,10,c))},
/* Giáo dục thể chất – quả bóng hăng hái: băng đô đỏ, gồng hai tay, cười nhe răng */
tc:()=>{const cx=0,cy=-80,r=58,nv2='#343A52';let ng='';[-18,54,126,198].forEach(a=>{const x=cx+46*Math.cos(a*Math.PI/180),y=cy+46*Math.sin(a*Math.PI/180);let d='';for(let i=0;i<5;i++){const t=(a+180+i*72)*Math.PI/180;d+=(i?'L':'M')+f(x+12*Math.cos(t))+' '+f(y+12*Math.sin(t))}ng+=P(d+'Z',nv2,bo(nv2,5))});
  return be()+nv(L('M-20 -26V-4',nv2,8)+L('M20 -26V-4',nv2,8)+giay(-22,2,'#FA5252')+giay(22,2,'#FA5252')+
  L('M-52 -70Q-84 -72 -78 -104',nv2,8)+L('M52 -70Q84 -72 78 -104',nv2,8)+
  C(cx+4,cy+6,r+1,bs(.42,'#000'))+C(cx,cy,r,rad([[0,'#FFFFFF'],[.55,'#F4F6F9'],[1,'#B4BECD']],.5,.5,.74,.33,.27))+
  cat(el(cx,cy,r,r),ng+E(cx+36,cy+42,62,52,bs(.4,'#1F2A44'))+
    P('M-56 -100Q0 -122 56 -100L50 -116Q0 -140 -50 -116Z',xuoi('#FA5252',.25,.25))+L('M-54 -103Q0 -125 54 -103','#fff',2,'opacity=".35"'))+
  P('M48 -112q16 -10 22 2q-10 4 -20 8Z',tk('#FA5252'))+P('M50 -106q18 0 20 14q-12 0 -22 -6Z',tk('#E03131'))+
  khuon({x:0,y:-80,r:15,c:'#8E9AB0',da:'#E3E8EF',mau:'#2F7DD1',mi:.14,mn:.45,may:[1.55,-10,0],mayMau:nv2,mieng:['nhe',34,23],vui:['ha',34,22],net:nv2})+
  nam(-78,-108,10.5,'#FFFFFF')+nam(78,-108,10.5,'#FFFFFF'))},
/* Hoạt động trải nghiệm – túp lều ham khám phá, trong lều hắt ra ánh đèn ấm, bên cạnh là đống lửa */
tn:()=>{const c='#4C6EF5',x=-10,tg='M'+x+' -148L'+(x+78)+' -10H'+(x-78)+'Z',lt=nhat(c,.5);
  return be()+nv(L('M'+x+' -150V-175','#9A6B3C',4.5)+P('M'+(x+2)+' -176l26 9l-26 9Z',tk('#FFD43B'),bo('#F0B400',2))+
  P(tg,tk(c),'stroke="'+tk(c)+'" stroke-width="13" stroke-linejoin="round"')+P('M'+x+' -148L'+(x+78)+' -10H'+(x+28)+'Z',dam(c,.3),'opacity=".5" '+bo(dam(c,.3),13))+
  L('M'+(x-4)+' -150L'+(x-80)+' -14','#fff',3,'opacity=".5"')+
  P('M'+(x-24)+' -8L'+x+' -58L'+(x+24)+' -8Z',rad([[0,'#FFC46B'],[.45,'#B5562A'],[1,'#27314F']],.5,1,.95),bo('#27314F',8))+
  P('M'+(x-24)+' -8L'+x+' -58L'+(x-9)+' -8Z',tk(lt),bo(lt,7))+
  khuon({x:x,y:-94,r:13.5,c:c,mau:'#6B4423',nhin:[-.45,-.55],may:[1.78,7,0],mieng:['cuoi',18,25],vui:['o',18,22],ma:false})+
  E(86,-20,36,32,bs(.55,'#FFB347'))+L('M70 -5L100 -12','#8A5A2B',8)+L('M70 -12L100 -5','#B9833F',8)+
  P('M85 -50C98 -34 102 -26 98 -17C93 -8 77 -8 72 -17C68 -27 79 -32 85 -50Z',lin([[0,'#FFB02E'],[1,'#F76707']],0,0,0,1))+P('M85 -31C91 -25 93 -19 90 -15C86 -10 79 -12 79 -18C79 -23 83 -25 85 -31Z','#FFE066'))},
/* Toán Vui – chiếc tay cầm trò chơi láu lỉnh, nháy một mắt (màu theo lớp) */
tvui:q=>{const c=(q&&q.mau)||'#FF922B',d='M-84 -100Q-84 -132 -52 -132H52Q84 -132 84 -100L92 -52Q96 -22 72 -22Q56 -22 46 -46H-46Q-56 -22 -72 -22Q-96 -22 -92 -52Z';
  return be()+nv(G('translate(0 14)',khoi(d,c,[-94,-132,188,110])+
  R(-72,-98,36,13,6.5,dam(c,.42))+R(-60.5,-109.5,13,36,6.5,dam(c,.42))+R(-72,-101,36,13,6.5,'#fff')+R(-60.5,-112.5,13,36,6.5,xuoi('#FFFFFF',0,.12))+
  C(48,-100,10,dam(c,.45))+C(48,-103,9.5,cau('#FFD43B'))+C(67,-82,10,dam(c,.45))+C(67,-85,9.5,cau('#F1F3F5'))+
  khuon({x:0,y:-98,r:13,kc:14,c:c,mau:'#6B4423',nhin:[.45,.05],trai:{nham:1},may:[1.74,-2,2],mayT:-8,mieng:['meo',22,21],vui:['ha',26,19]}))+
  C(0,-150,34,bs(.6,'#FFE066'))+P(saoD(0,-150,17),tk('#FFD43B',.5),bo('#F5B700',4))+lap(-46,-150,7.5,'#fff')+lap(48,-158,6,'#fff'))}
};

/* ---------- nền đảo ---------- */
function rng(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function vien(cx,cy,rx,ry,e,song,lech,n){const pts=[];n=n||72;for(let i=0;i<n;i++){const t=i/n*6.2832,c=Math.cos(t),s=Math.sin(t),q=Math.pow(Math.pow(Math.abs(c),e)+Math.pow(Math.abs(s),e),-1/e);
    let m=1;for(const w of song)m+=w[2]*Math.sin(w[0]*t+w[1]);pts.push([cx+(rx*m+lech)*q*c,cy+(ry*m+lech)*q*s])}return pts}
function muot(p,dong){const n=p.length;let d='M'+f(p[0][0])+' '+f(p[0][1]);const g=i=>dong?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
  for(let i=0;i<(dong?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+='C'+f(b[0]+(c[0]-a[0])/6)+' '+f(b[1]+(c[1]-a[1])/6)+' '+f(c[0]-(e[0]-b[0])/6)+' '+f(c[1]-(e[1]-b[1])/6)+' '+f(c[0])+' '+f(c[1])}return d+(dong?'Z':'')}
function trong(p,x,y){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function mepX(p,y,phai){let r=null;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)){const x=(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0];if(r==null||(phai?x>r:x<r))r=x}}return r}
const HANG={8:[3,3,2],9:[3,3,3],10:[3,4,3],11:[4,4,3],12:[4,4,4],13:[4,5,4],14:[5,5,4],15:[5,5,5]};
const dat=(x,y,s,h)=>G('translate('+f(x)+' '+f(y)+') scale('+f(s)+')',h);
const BD='#0E3B14',GO2='#B9833F';   /* màu bóng đổ trên cỏ, màu thân cây */
const cayTron=(x,y,s,c)=>dat(x,y,s,E(9,3,27,8,bs(.5,BD))+R(-5,-26,10,28,5,tru(GO2))+C(-11,-38,18,cau(dam(c,.12)))+C(12,-37,17,cau(dam(c,.18)))+C(0,-52,22,cau(c)));
const cayNon=(x,y,s,c)=>dat(x,y,s,E(8,3,24,7.5,bs(.5,BD))+R(-4.5,-16,9,18,4.5,tru(GO2))+P('M-23 -15L0 -52L23 -15Z',tru(c,.3,.34),bo(dam(c,.1),8))+P('M-17 -40L0 -72L17 -40Z',tru(nhat(c,.1),.36,.3),bo(c,8))+L('M-3 -66L-14 -42','#fff',3,'opacity=".3"'));
const bui=(x,y,s,c)=>dat(x,y,s,E(4,2,22,6,bs(.45,BD))+C(-12,-8,11,cau(dam(c,.14)))+C(11,-9,12,cau(dam(c,.08)))+C(0,-15,13,cau(c)));
const hoa=(x,y,c)=>E(x+1,y+3,7,2.5,bs(.4,BD))+[0,1,2,3,4].map(i=>C(x+4.8*Math.cos(i*1.2566-1.57),y+4.8*Math.sin(i*1.2566-1.57),3.6,c)).join('')+C(x,y,2.8,cau('#FFD43B'));
const namCay=(x,y,s)=>dat(x,y,s,E(3,1,13,4,bs(.45,BD))+R(-4.5,-9,9,10,4.5,tru('#FFF3D6',.1,.2))+P('M-13 -8Q-13 -26 0 -26Q13 -26 13 -8Z',cau('#FA5252'))+C(-5.5,-15,2.7,'#fff')+C(5,-18,2.3,'#fff')+C(1,-11,1.9,'#fff'));
const da=(x,y,s)=>dat(x,y,s,E(3,1,15,4.5,bs(.45,BD))+E(0,-6,13,9,cau('#CBD2DB')));
const co=(x,y,c)=>L('M'+f(x-5)+' '+f(y)+'q1 -7 -2 -10M'+f(x)+' '+f(y)+'v-12M'+f(x+5)+' '+f(y)+'q-1 -7 2 -10',c,2.8,'opacity=".8"');
const thuyen=(x,y,s,c)=>dat(x,y,s,'<g class="dv-thuyen">'+E(2,20,40,8,bs(.35,'#0B3A7A'))+P('M-32 0H32L24 15Q0 21 -24 15Z',tk(c),bo(dam(c,.2),3))+L('M0 0V-56','#8A5A2B',4.5)+P('M5 -52L31 -8H5Z',lin([[0,'#FFFFFF'],[1,'#DCE9F7']],0,0,1,1))+P('M-5 -44L-24 -8H-5Z',lin([[0,'#FFF3C4'],[1,'#F2D38A']],0,0,1,1))+P('M1 -58l13 5l-13 5Z','#FF6B6B')+'</g>');
const cumMay=(x,y,s,lop)=>dat(x,y,s,'<g class="dv-may'+(lop?' dv-may2':'')+'">'+E(6,34,62,12,bs(.22,'#0B3A7A'))+[[-24,-6,20],[30,-4,18],[4,-18,26]].map(m=>C(m[0],m[1],m[2],lin([[0,'#FFFFFF'],[.5,'#FFFFFF'],[1,'#CFE4F8']],0,0,0,1))).join('')+R(-46,-8,92,24,12,lin([[0,'#FFFFFF'],[1,'#CBE1F6']],0,0,0,1))+'</g>');
const benTau=(x,y,d)=>{let s=E(x+d*40,y+16,56,10,bs(.3,'#0B3A7A'));for(let i=0;i<5;i++){const px=x+d*i*19-(d<0?17:0);s+=R(px,y-13,17,32,5,'#8A5A2B')+R(px,y-13,17,26,5,xuoi(i%2?'#E3B573':'#D9A257',.2,.16))}return s};
/* mỗi lớp một sắc cỏ và kiểu cây cỏ: co = màu cỏ, la = màu cây, hoa = màu hoa, non = tỉ lệ cây nón, nam = tỉ lệ nấm */
const BANG={1:{co:'#86D95C',la:['#4CC25A','#3DB34F','#62CF6C'],hoa:['#FF6B6B','#FFFFFF','#FF8FB8'],non:.1,nam:.05,hat:11,ca:[.7,.1,.2]},
  2:{co:'#7AD676',la:['#35B98A','#2FAE7A','#4CC79A'],hoa:['#4DABF7','#FFFFFF','#FFD43B'],non:.3,nam:.1,hat:22,ca:[.45,.4,.15]},
  3:{co:'#9BD955',la:['#45BF55','#38AE4A','#5CCB5F'],hoa:['#FFD43B','#FF922B','#FFFFFF'],non:.2,nam:.3,hat:33,ca:[.35,.15,.5]},
  4:{co:'#72D289',la:['#2FB380','#27A372','#45C294'],hoa:['#CC5DE8','#FFFFFF','#FFD43B'],non:.55,nam:.12,hat:44,ca:[.3,.6,.1]},
  5:{co:'#8FD768',la:['#3DB34F','#2FA35F','#55C566'],hoa:['#FF7EB6','#4DABF7','#FFFFFF'],non:.7,nam:.2,hat:55,ca:[.25,.5,.25]}};
/* Bốn bố cục: 'n3' = ngang ba hàng, đường đi ngoằn ngoèo (màn rộng và cao); 'n2' = ngang hai hàng quanh một đường vòng, bản vẽ dài ra theo số môn
   (màn rộng mà thấp, thấy cả đảo không phải cuộn); 'c3' = ba cột xếp so le kiểu gạch xây, hàng 3 rồi hàng 2 (máy tính bảng dọc, khung xem cỡ vừa);
   'doc' = dọc hai cột so le (điện thoại). */
function canh(q){
  DEFS={};
  const kieu=q.kieu||(q.ngang===false?'doc':'n3'),ngang=kieu==='n3'||kieu==='n2',mon=q.mon,n=mon.length,B=BANG[q.lop]||BANG[1],r=rng(B.hat*977+n),o=[],anh=q.anh||{},cv=q.cv||{};
  /* ảnh thay cho hình vẽ. Mỗi ảnh: {u: địa chỉ, pw, ph: kích thước điểm ảnh, dx, dy: xê dịch, s: phóng}. cv = cảnh vật: be (bệ đá), cay[tròn, thông, cọ], bui, nam, da, thuyen, cau (cầu tàu), may.
     hinhAnh: nhân vật đứng lọt trong khung w×h, chân ở y = day. img: ảnh rộng w, mốc neo = phần chiều cao nằm trên điểm đặt. vatA: cảnh vật cao «cao», có bóng đổ mềm dưới chân. */
  const A1=k=>cv[k]&&cv[k].length?cv[k]:null,
    hinhAnh=(a,w,h,day)=>{const k=a.s||1;return '<image href="'+a.u+'" x="'+f(-w*k/2+(a.dx||0))+'" y="'+f(day-h*k+(a.dy||0))+'" width="'+f(w*k)+'" height="'+f(h*k)+'" preserveAspectRatio="xMidYMax meet"/>'},
    img=(a,w,o)=>{o=o||{};const h=w*(a.ph||1)/(a.pw||1);return '<image href="'+a.u+'" x="'+f(-w/2+(a.dx||0))+'" y="'+f(-(o.neo==null?1:o.neo)*h+(a.dy||0))+'" width="'+f(w)+'" height="'+f(h)+'"'+(o.lat?' transform="scale(-1 1)"':'')+'/>'},
    vatA=(a,cao,x,y,o)=>{const w=cao*(a.pw||1)/(a.ph||1);return dat(x,y,1,E(w*.05,1.5,w*.47,Math.max(4,w*.14),bs(.55,BD))+img(a,w,o))},
    BE=A1('be'),beAnh=BE?E(5,84,130,27,bs(.55,BD))+img(BE[0],BE[0].w||222,{neo:.258})+E(4,9,66,13,bs(.5,'#2B2413')):null;
  let W,H,cx,cy,rx,ry,e,s,vong=null;
  if(kieu==='n3'){W=1536;H=1100;cx=768;cy=614;rx=668;ry=422;e=2.7;s=.95;
    const hang=HANG[n]||[Math.ceil(n/3),Math.ceil(n/3),n-2*Math.ceil(n/3)],Y=[384,646,908];let i=0;
    hang.forEach((m,j)=>{const buoc=m>4?250:m>3?(j===2?262:286):330,x0=768-(m-1)*buoc/2;   /* hàng cuối nằm chỗ đảo thu hẹp: bốn nhân vật thì xếp sát hơn */
      for(let a=0;a<m;a++){const t=j%2?m-1-a:a;o.push({k:mon[i++],x:x0+t*buoc+(r()-.5)*18,y:Y[j]+(r()-.5)*16+(m>4&&t%2?10:0),s:s,h:j})}})}
  else if(kieu==='n2'){const m1=Math.ceil(n/2),m2=n-m1,buoc=m1>6?238:m1>5?250:264,Y=[352,620];s=.95;W=Math.max(1560,(m1-1)*buoc+700);H=826;cx=W/2;cy=458;rx=W/2-104;ry=316;e=3.6;let i=0;
    [m1,m2].forEach((m,j)=>{const x0=cx-(m-1)*buoc/2;for(let a=0;a<m;a++)o.push({k:mon[i++],x:x0+a*buoc+(r()-.5)*12,y:Y[j]+(r()-.5)*8,s:s,h:j})});
    vong={a:cx-(m1-1)*buoc/2-158,b:cx+(m1-1)*buoc/2+158,t:Y[0]+6,d:Y[1]+6}}
  else if(kieu==='c3'){W=1080;s=1.05;cx=540;const X={3:[200,540,880],2:[370,710],1:[540]},hang=[];let con=n,m=n%5===2?2:3;
    while(con>0){const k=Math.min(m,con);hang.push(k);con-=k;m=m===3?2:3}
    let y=336,i=0;hang.forEach((m,j)=>{if(j){const tr=hang[j-1];y+=(tr===m||tr+m===4)?308:274}   /* hàng dưới thẳng cột với hàng trên thì giãn ra */
      for(let a=0;a<m;a++){const t=j%2?m-1-a:a;o.push({k:mon[i++],x:X[m][t]+(r()-.5)*14,y:y+(r()-.5)*12,s:s,h:j})}});
    H=y+252;cy=H/2+22;rx=490;ry=H/2-88;e=5}
  else{W=720;const buoc=166;s=1.12;H=320+(n-1)*buoc+236;cx=360;cy=H/2+22;rx=316;ry=H/2-88;e=6;
    for(let i=0;i<n;i++)o.push({k:mon[i],x:(i%2?522:198)+(r()-.5)*12,y:316+i*buoc,s:s})}
  const song=kieu==='n2'?[[2,r()*6,.01],[3,r()*6,.012],[5,r()*6,.008]]:ngang?[[2,r()*6,.016],[3,r()*6,.02],[5,r()*6,.012]]:[[3,r()*6,.008],[5,r()*6,.01],[8,r()*6,.008]];
  const pCo=vien(cx,cy,rx,ry,e,song,-22),pCat=vien(cx,cy,rx,ry,e,song,4),pNong=vien(cx,cy,rx,ry,e,song,62),pBot=vien(cx,cy,rx,ry,e,song,30),pSau=vien(cx,cy,rx,ry,e,song,104);
  /* đường sỏi nối các bệ. n3, c3 và doc: từ bến bên trái, lần lượt qua từng bệ, ra bến bên kia. n2: một đường vòng, hai bến ở hai đầu. */
  const rong=30,mau=[];let dD,dD2='',xb1,xb2,yb1,yb2,ph;
  if(vong){const v=vong,R0=78,ym=(v.t+v.d)/2;yb1=yb2=ym;xb1=mepX(pCat,ym,false);xb2=mepX(pCat,ym,true);ph=true;
    dD='M'+(v.a+R0)+' '+v.t+'H'+(v.b-R0)+'Q'+v.b+' '+v.t+' '+v.b+' '+(v.t+R0)+'V'+(v.d-R0)+'Q'+v.b+' '+v.d+' '+(v.b-R0)+' '+v.d+'H'+(v.a+R0)+'Q'+v.a+' '+v.d+' '+v.a+' '+(v.d-R0)+'V'+(v.t+R0)+'Q'+v.a+' '+v.t+' '+(v.a+R0)+' '+v.t+'Z';
    dD2='M'+f(xb1+8)+' '+ym+'H'+v.a+'M'+v.b+' '+ym+'H'+f(xb2-8);
    for(let x=v.a;x<=v.b;x+=24){mau.push([x,v.t]);mau.push([x,v.d])}for(let y=v.t;y<=v.d;y+=24){mau.push([v.a,y]);mau.push([v.b,y])}for(let x=xb1;x<v.a;x+=24)mau.push([x,ym]);for(let x=v.b;x<xb2;x+=24)mau.push([x,ym])}
  else{const dau=o[0],cuoi=o[n-1];yb1=dau.y+8;yb2=cuoi.y+8;xb1=mepX(pCat,yb1,false);ph=cuoi.x>cx;xb2=mepX(pCat,yb2,ph);
    const dg=[[xb1+8,yb1]].concat(o.map(a=>[a.x,a.y+6*a.s])).concat([[xb2+(ph?-8:8),yb2]]);dD=muot(dg,false);
    for(let i=0;i<dg.length-1;i++)for(let t=0;t<1;t+=.1)mau.push([dg[i][0]+(dg[i+1][0]-dg[i][0])*t,dg[i][1]+(dg[i+1][1]-dg[i][1])*t])}
  const ban=(x,y,rr)=>o.some(a=>Math.abs(x-a.x)<124*a.s+rr&&y>a.y-196*a.s-rr&&y<a.y+(rr>10?178:86)*a.s+rr)||mau.some(m=>Math.abs(x-m[0])<rong/2+rr+10&&Math.abs(y-m[1])<rong/2+rr+4);
  const vat=[];let thu=0;
  const pTrong=vien(cx,cy,rx,ry,e,song,-62),la=()=>B.la[Math.floor(r()*B.la.length)],CA=A1('cay'),cay=(x,y,sc)=>{if(!CA)return r()<B.non?cayNon(x,y,sc*1.08,la()):cayTron(x,y,sc,la());
      const tl=B.ca||[.6,.25,.15];let t=r(),i=0;while(i<CA.length-1&&t>tl[i]){t-=tl[i];i++}return vatA(CA[i],(i===1?100:i===2?112:96)*sc,x,y,{lat:r()<.5})};
  /* đồi cỏ nhấp nhô: mảng sáng, mảng tối mềm */
  let mang='';for(let i=0;i<(kieu==='c3'?12:10);i++){const x=cx+(r()*2-1)*rx*.8,y=cy+(r()*2-1)*ry*.8,a=90+r()*110,b=34+r()*30;if(trong(pTrong,x-a*.6,y)&&trong(pTrong,x+a*.6,y)&&trong(pTrong,x,y+b*.8)&&trong(pTrong,x,y-b*.8))mang+=E(x,y,a,b,i%3===2?bs(.2,dam(B.co,.5)):bs(.42,nhat(B.co,.5)))}
  while(vat.length<(ngang?20:kieu==='c3'?34:24)&&thu++<1200){const x=cx+(r()*2-1)*(rx+10),y=cy+(r()*2-1)*(ry+10);if(!trong(pTrong,x,y)||ban(x,y,24))continue;if(vat.some(v=>Math.abs(v.x-x)<58&&Math.abs(v.y-y)<40))continue;
    vat.push({x:x,y:y,z:cay(x,y,.9+r()*.4)})}
  if(ngang)[0,1,2].forEach(j=>{const hg=o.filter(a=>a.h===j).sort((a,b)=>a.x-b.x);if(!hg.length)return;const xa=kieu==='n2'?196:158;
    const them=(x,y)=>{if(!trong(pTrong,x,y))return;vat.push({x:x,y:y,z:cay(x,y,.85+r()*.3)})};
    for(let i=0;i<hg.length-1;i++)if(r()<.75)them((hg[i].x+hg[i+1].x)/2+(r()-.5)*10,(hg[i].y+hg[i+1].y)/2-64-r()*30);
    them(hg[0].x-xa-r()*20,hg[0].y-44-r()*40);them(hg[hg.length-1].x+xa+r()*20,hg[hg.length-1].y-44-r()*40)});
  let nho='';thu=0;let dem=0;
  while(dem<(ngang?56:kieu==='c3'?96:66)&&thu++<2200){const x=cx+(r()*2-1)*rx,y=cy+(r()*2-1)*ry;if(!trong(pTrong,x,y)||ban(x,y,6))continue;dem++;const t=r();
    const BU=A1('bui'),NA=A1('nam'),DA=A1('da'),anhNho=(z)=>{vat.push({x:x,y:y,z:z})};
    if(t<.42)nho+=hoa(x,y,B.hoa[Math.floor(r()*B.hoa.length)]);
    else if(t<.68){if(BU){if(!ban(x,y,22)&&r()<.6)anhNho(vatA(BU[0],34+r()*14,x,y,{lat:r()<.5}));else nho+=co(x,y,dam(B.co,.24))}else nho+=bui(x,y,.6+r()*.4,la())}
    else if(t<.68+B.nam){if(NA){if(!ban(x,y,18))anhNho(vatA(NA[0],28+r()*10,x,y,{lat:r()<.5}));else nho+=co(x,y,dam(B.co,.24))}else nho+=namCay(x,y,.8+r()*.3)}
    else if(t<.9)nho+=co(x,y,dam(B.co,.24));
    else{if(DA){if(!ban(x,y,18))anhNho(vatA(DA[0],22+r()*10,x,y,{lat:r()<.5}));else nho+=co(x,y,dam(B.co,.24))}else nho+=da(x,y,.6+r()*.4)}}
  o.forEach((a,i)=>{const hinh=anh[a.k]?(beAnh||be())+nv(hinhAnh(anh[a.k],anh[a.k].w||216,anh[a.k].h||206,beAnh?13:14)):(CT[a.k]||CT.toan)(a.k==='tvui'?q.tvui:null);
    vat.push({x:a.x,y:a.y,z:'<g transform="translate('+f(a.x)+' '+f(a.y)+') scale('+a.s+')"><g class="dv-ct" data-g="'+a.k+'" style="--tre:-'+f((i*.83)%4.2)+'s">'+hinh+'</g></g>'})});
  vat.sort((a,b)=>a.y-b.y);
  /* biển: nông gần bờ, sâu dần ra xa; gợn sóng; mây và bóng mây */
  let bien='';for(let i=0;i<(ngang?40:54);i++){const x=r()*W,y=r()*H;if(trong(pNong,x,y))continue;bien+=L('M'+f(x)+' '+f(y)+'q8 -7 16 0t16 0','#fff',3.4,'opacity="'+f(.25+r()*.3)+'"')}
  const veDuong=d=>L(d,BD,20,'stroke-dasharray="0.1 34" transform="translate(2.5 7)" opacity=".28"')+L(d,'#C9A24E',18,'stroke-dasharray="0.1 34" transform="translate(0 4)"')+L(d,'#FFF6D2',18,'stroke-dasharray="0.1 34"')+L(d,'#fff',7,'stroke-dasharray="0.1 34" transform="translate(-2.5 -3)" opacity=".7"');
  const than=R(0,0,W,H,0,rad([[0,'#7EEBFC'],[.48,'#3BB6F3'],[1,'#1E78D1']],.5,.5,.8))+bien+
    P(muot(pSau,true),'#97EDFB','opacity=".36"')+P(muot(pNong,true),'#B6F3FD','opacity=".66"')+P(muot(pBot,true),'#E2FCFF','opacity=".68"')+
    L(muot(pBot,true),'#fff',5,'opacity=".8" stroke-dasharray="26 22"')+
    '<g transform="translate(0 '+(ngang?30:34)+')">'+P(muot(pCat,true),lin([[0,'#E8BF6E'],[1,'#B07B32']],0,0,0,1))+'</g>'+P(muot(pCat,true),lin([[0,'#FFF9DF'],[1,'#F0CF84']],.15,0,.85,1))+
    '<g transform="translate(0 13)">'+P(muot(pCo,true),lin([[0,dam(B.co,.2)],[1,dam(B.co,.42)]],0,0,0,1))+'</g>'+P(muot(pCo,true),lin([[0,nhat(B.co,.26)],[.5,B.co],[1,dam(B.co,.16)]],.1,0,.9,1))+
    cat(muot(pCo,true),mang)+
    (A1('cau')?dat(xb1-34,yb1+10,1,E(0,14,74,14,bs(.32,'#0B3A7A'))+img(A1('cau')[0],128,{neo:.62,lat:true}))+dat(xb2+(ph?34:-34),yb2+10,1,E(0,14,74,14,bs(.32,'#0B3A7A'))+img(A1('cau')[0],128,{neo:.62,lat:!ph})):benTau(xb1-78,yb1,1)+benTau(xb2+(ph?78:-78),yb2,ph?-1:1))+
    veDuong(dD+dD2)+nho+
    vat.map(v=>v.z).join('')+
    ((T1,tx1,ty1,tx2,ty2)=>T1?dat(tx1,ty1+18,1,E(2,2,46,9,bs(.36,'#0B3A7A'))+'<g class="dv-thuyen">'+img(T1[0],ngang?84:92,{})+'</g>')+dat(tx2,ty2+18,1,E(2,2,40,8,bs(.36,'#0B3A7A'))+'<g class="dv-thuyen">'+img(T1[0],ngang?72:84,{lat:true})+'</g>')
      :thuyen(tx1,ty1,ngang?1.05:1.15,'#FF8A5B')+thuyen(tx2,ty2,ngang?.9:1.05,'#4DABF7'))(A1('thuyen'),Math.max(70,xb1-150),yb1+(ngang?74:96),Math.min(W-70,Math.max(70,xb2+(ph?150:-150))),yb2+(kieu==='n3'?-52:kieu==='n2'?74:92))+
    ((M1,m)=>M1?m(W*.16,ngang?104:112,ngang?212:176,0)+m(W*.8,ngang?84:168,ngang?170:140,1)+(ngang?m(W*.52,62,118,0):''):cumMay(W*.16,ngang?86:92,ngang?1.25:1.1)+cumMay(W*.8,ngang?64:150,ngang?1:.85,1)+(ngang?cumMay(W*.52,48,.7):''))
      (A1('may'),(x,y,w,lop)=>dat(x,y,1,E(8,w*.16,w*.36,w*.06,bs(.2,'#0B3A7A'))+'<g class="dv-may'+(lop?' dv-may2':'')+'">'+img(A1('may')[0],w,{neo:.8,lat:!!lop})+'</g>'))+
    /* ánh nắng ấm rọi từ góc trên-trái, bốn góc tối dịu đi */
    R(0,0,W,H,0,rad([[0,'#FFF4C2',.3],[1,'#FFF4C2',0]],.18,.1,.75),'pointer-events="none"')+R(0,0,W,H,0,rad([[.55,'#0A2A66',0],[1,'#0A2A66',.24]],.5,.5,.78),'pointer-events="none"');
  const svg='<svg class="dv" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">'+defs()+than+'</svg>';
  return {svg:svg,w:W,h:H,kieu:kieu,bien:'#43B8F2',o:o,ben:[{x:xb1-40,y:yb1,truoc:1},{x:xb2+(ph?40:-40),y:yb2,phai:ph}]}}
/* một nhân vật đứng riêng (để xem thử) */
function xem(k,q){DEFS={};const h=(CT[k]||CT.toan)(q);return '<svg class="dv" viewBox="-130 -205 260 270" xmlns="http://www.w3.org/2000/svg">'+defs()+h+'</svg>'}

root.DaoVe={CT:CT,canh:canh,xem:xem,MAU:MAU};
})(typeof window!=='undefined'?window:globalThis);
