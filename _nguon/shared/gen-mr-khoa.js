/* Bộ sinh câu hỏi cho Sổ tay Nhà khoa học nhí (nạp sau gen-mr.js) – Oli.
   Đọc nhiệt kế, đo bằng thước, đọc biểu đồ cột, đo thể tích bằng nước dâng, trung bình các lần đo, chọn dụng cụ đo, thí nghiệm công bằng.
   Mọi hình đều tự vẽ bằng SVG. */
(function(M){
"use strict";
const ri=M.ri,pick=M.pick,shuffle=M.shuffle,so=M.so,esc=M.esc,TEN=M.TEN;
const T='stroke="#1f2937" stroke-linecap="round"';
/* nhiệt kế 0 – 50 °C: vạch nhỏ cách nhau `buoc` độ, vạch lớn 10 độ */
function nhietke(v,buoc){const y=d=>200-d*3.6;let s='<rect x="52" y="12" width="16" height="196" rx="8" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="60" cy="216" r="14" fill="#ef4444" stroke="#334155" stroke-width="2"/><rect x="56" y="'+y(v).toFixed(1)+'" width="8" height="'+(206-y(v)).toFixed(1)+'" fill="#ef4444"/>';
  for(let d=0;d<=50;d+=buoc){const lon=d%10===0;s+='<path d="M72 '+y(d).toFixed(1)+'H'+(lon?88:80)+'" '+T+' stroke-width="'+(lon?2:1.2)+'"/>';if(lon)s+='<text x="94" y="'+(y(d)+5).toFixed(1)+'" font-size="14" font-weight="800" fill="#1f2937">'+d+'</text>'}
  s+='<text x="20" y="26" font-size="14" font-weight="800" fill="#b91c1c">°C</text>';
  return M.svg(130,234,s,'Nhiệt kế có vạch chia từ 0 đến 50 độ C',150)}
/* thước 0 – 15 cm và một chiếc bút chì đặt từ vạch a đến vạch b */
function thuoc(a,b){const x=c=>20+c*20;let s='<path d="M'+x(a)+' 14H'+(x(b)-12)+'L'+x(b)+' 23L'+(x(b)-12)+' 32H'+x(a)+'z" fill="#f59e0b" stroke="#334155" stroke-width="1.6" stroke-linejoin="round"/><path d="M'+x(a)+' 42V34M'+x(b)+' 42V26" stroke="#b91c1c" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="10" y="42" width="320" height="40" rx="4" fill="#fde68a" stroke="#334155" stroke-width="2"/>';
  for(let c=0;c<=15;c++){s+='<path d="M'+x(c)+' 42V56" '+T+' stroke-width="1.6"/><text x="'+x(c)+'" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#1f2937">'+c+'</text>';if(c<15)s+='<path d="M'+(x(c)+10)+' 42V50" '+T+' stroke-width="1"/>'}
  s+='<text x="322" y="56" text-anchor="end" font-size="10" font-weight="800" fill="#92400e">cm</text>';
  return M.svg(340,88,s,'Chiếc bút chì đặt trên thước có vạch xăng-ti-mét',400)}
/* biểu đồ cột: tên biểu đồ, tên các cột, giá trị, giá trị lớn nhất của trục */
function bieudo(ten,cot,gt,max){const X0=44,X1=292,Y0=150,Y1=28,y=v=>Y0-(v/max)*(Y0-Y1),w=(X1-X0)/cot.length;let s='<text x="168" y="16" text-anchor="middle" font-size="13" font-weight="800" fill="#1f2937">'+esc(ten)+'</text>';
  for(let i=0;i<=5;i++){const v=max/5*i;s+='<path d="M'+X0+' '+y(v).toFixed(1)+'H'+X1+'" stroke="'+(i?'#cbd5e1':'#334155')+'" stroke-width="'+(i?1:2)+'"/><text x="'+(X0-6)+'" y="'+(y(v)+4.5).toFixed(1)+'" text-anchor="end" font-size="12" font-weight="800" fill="#475569">'+v+'</text>'}
  cot.forEach((c,i)=>{const cx=X0+w*i+w/2;s+='<rect x="'+(cx-w*0.3).toFixed(1)+'" y="'+y(gt[i]).toFixed(1)+'" width="'+(w*0.6).toFixed(1)+'" height="'+(Y0-y(gt[i])).toFixed(1)+'" fill="'+['#60a5fa','#f59e0b','#34d399','#f472b6'][i%4]+'" stroke="#334155" stroke-width="1.5"/><text x="'+cx.toFixed(1)+'" y="168" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1f2937">'+esc(c)+'</text>'});
  return M.svg(300,176,s,'Biểu đồ cột: '+ten,380)}
/* hai bình chia độ 0 – 100 ml: trước và sau khi thả vật */
function haibinh(v1,v2){const y=v=>170-v*1.4;let s='';
  [[20,v1,false,'Lúc đầu'],[170,v2,true,'Sau khi thả sỏi']].forEach(b=>{const x=b[0];
    s+='<rect x="'+(x+30)+'" y="'+y(b[1]).toFixed(1)+'" width="50" height="'+(170-y(b[1])).toFixed(1)+'" fill="#93c5fd"/>'+(b[2]?'<ellipse cx="'+(x+55)+'" cy="161" rx="14" ry="8" fill="#78716c" stroke="#334155" stroke-width="1.2"/>':'')+'<path d="M'+(x+30)+' 22V170H'+(x+80)+'V22" fill="none" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>';
    for(let v=0;v<=100;v+=10){const lon=v%20===0;s+='<path d="M'+(x+30)+' '+y(v).toFixed(1)+'H'+(x+30-(lon?10:6))+'" '+T+' stroke-width="'+(lon?1.8:1)+'"/>';if(lon)s+='<text x="'+(x+16)+'" y="'+(y(v)+4.5).toFixed(1)+'" text-anchor="end" font-size="11.5" font-weight="800" fill="#1f2937">'+v+'</text>'}
    s+='<text x="'+(x+55)+'" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="#1f2937">'+b[3]+'</text><text x="'+(x+55)+'" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">ml</text>'});
  return M.svg(300,194,s,'Hai bình chia độ: trước và sau khi thả viên sỏi',360)}
Object.assign(M.VE,{nhietke:nhietke,thuoc:thuoc,bieudo:bieudo,haibinh:haibinh});
const BD=[['Số hạt đỗ nảy mầm',['Ngày 2','Ngày 3','Ngày 4','Ngày 5'],'hạt'],['Số bạn thích mỗi loại quả',['Cam','Chuối','Xoài','Táo'],'bạn'],['Lượng mưa mỗi ngày (mm)',['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm'],'mm'],['Chiều cao cây đỗ (cm)',['Tuần 1','Tuần 2','Tuần 3','Tuần 4'],'cm'],['Số chim đến máng ăn',['Sáng','Trưa','Chiều','Tối'],'con']];
const TN=[
 {hoi:'cây đỗ có cần ánh sáng để lớn không',doi:'Lượng ánh sáng',giu:['Lượng nước tưới','Loại đất','Loại hạt giống'],do:'Chiều cao của cây sau mỗi tuần'},
 {hoi:'cây đỗ có cần nước để lớn không',doi:'Lượng nước tưới',giu:['Lượng ánh sáng','Loại đất','Loại hạt giống'],do:'Chiều cao của cây sau mỗi tuần'},
 {hoi:'đá tan nhanh hơn ở chỗ nắng hay chỗ râm',doi:'Nơi đặt viên đá',giu:['Kích thước viên đá','Loại đĩa đựng','Thời điểm bắt đầu'],do:'Thời gian để viên đá tan hết'},
 {hoi:'đường tan nhanh hơn trong nước nóng hay nước lạnh',doi:'Nhiệt độ của nước',giu:['Lượng đường','Lượng nước','Cách khuấy'],do:'Thời gian để đường tan hết'},
 {hoi:'máy bay giấy cánh to hay cánh nhỏ bay xa hơn',doi:'Kích thước cánh',giu:['Loại giấy','Người ném và cách ném','Nơi ném'],do:'Quãng đường máy bay bay được'},
 {hoi:'quả bóng thả từ chỗ cao hơn thì có nảy cao hơn không',doi:'Độ cao thả bóng',giu:['Loại bóng','Mặt sàn','Cách thả'],do:'Độ cao bóng nảy lên'}];
const DC=[['nhiệt độ của cốc nước','Nhiệt kế','độ C'],['chiều dài của cái bàn','Thước','xăng-ti-mét hoặc mét'],['khối lượng của quả cam','Cân','gam hoặc ki-lô-gam'],['thời gian chạy một vòng sân','Đồng hồ bấm giờ','giây hoặc phút'],['lượng nước trong một cái chai','Bình chia độ hoặc ca đong','mi-li-lít hoặc lít']];
M.them({
nhiet_ke(p){const b=p.buoc||2,v=ri(2,23)*2,vv=b===1?v+ri(0,1):v,ans=Math.min(48,vv);
  return {q:'Nhiệt kế đang chỉ bao nhiêu độ C?',opts:so(ans,[ans+b,ans-b,ans+10,ans-10]),vis:nhietke(ans,b),_t:{v:ans},ex:'Mỗi vạch nhỏ ứng với '+b+' độ. Đếm từ vạch số gần nhất bên dưới lên mức đỏ, được '+ans+' độ C.',tag:'Đọc nhiệt kế'}},
thuoc(p){const a=p.lech?ri(1,5):0,L=ri(3,p.lech?9:14),b=a+L;
  return {q:'Chiếc bút chì dài bao nhiêu xăng-ti-mét?',opts:so(L,a?[b,L+1,L-1,a]:[L+1,L-1,L+2]),vis:thuoc(a,b),_t:{a:a,b:b},ex:a?('Bút chì bắt đầu ở vạch '+a+', kết thúc ở vạch '+b+'. Độ dài: '+b+' − '+a+' = '+L+' cm. Đừng đọc luôn số '+b+'!'):('Một đầu bút ở vạch 0, đầu kia ở vạch '+L+'. Bút chì dài '+L+' cm.'),tag:'Đo độ dài'}},
bieu_do(p){const d=pick(BD),max=pick([10,20,50]),buoc=max/10;let gt;do{gt=d[1].map(()=>ri(1,10)*buoc)}while(new Set(gt).size<4);
  const v=p.v!=null?p.v:ri(0,4),vis=bieudo(d[0],d[1],gt,max),i=ri(0,3),mx=gt.indexOf(Math.max.apply(null,gt)),mn=gt.indexOf(Math.min.apply(null,gt)),_t={ten:d[0],cot:d[1],gt:gt},tag='Đọc biểu đồ';
  if(v===0)return {q:'Theo biểu đồ, cột «'+d[1][i]+'» ứng với số nào?',opts:so(gt[i],[gt[(i+1)%4],gt[(i+2)%4],gt[i]+buoc]),vis:vis,_t:_t,ex:'Dóng ngang từ đỉnh cột «'+d[1][i]+'» sang trục bên trái, gặp số '+gt[i]+'.',tag:tag};
  if(v===1)return {q:'Theo biểu đồ, cột nào cao nhất?',opts:[d[1][mx]].concat(shuffle(d[1].filter((c,k)=>k!==mx))),vis:vis,_t:_t,ex:'Cột «'+d[1][mx]+'» cao nhất, ứng với '+gt[mx]+' '+d[2]+'.',tag:tag};
  if(v===2)return {q:'Theo biểu đồ, cột nào thấp nhất?',opts:[d[1][mn]].concat(shuffle(d[1].filter((c,k)=>k!==mn))),vis:vis,_t:_t,ex:'Cột «'+d[1][mn]+'» thấp nhất, ứng với '+gt[mn]+' '+d[2]+'.',tag:tag};
  if(v===3){const hieu=gt[mx]-gt[mn];return {q:'Theo biểu đồ, cột cao nhất hơn cột thấp nhất bao nhiêu?',opts:so(hieu,[gt[mx],gt[mn],hieu+buoc,hieu-buoc]),vis:vis,_t:_t,ex:'Cao nhất là '+gt[mx]+', thấp nhất là '+gt[mn]+'. Hiệu: '+gt[mx]+' − '+gt[mn]+' = '+hieu+'.',tag:tag}}
  const tong=gt.reduce((a,b)=>a+b,0);return {q:'Theo biểu đồ, tổng của cả bốn cột là bao nhiêu?',opts:so(tong,[tong+buoc,tong-buoc,gt[mx],tong+max]),vis:vis,_t:_t,ex:'Cộng bốn cột: '+gt.join(' + ')+' = '+tong+'.',tag:tag}},
the_tich(p){const v1=ri(2,12)*5,d=ri(1,6)*5,v2=v1+d;
  return {q:'Thả viên sỏi vào bình nước thì mực nước dâng lên như hình. Thể tích của viên sỏi là bao nhiêu mi-li-lít?',opts:so(d,[v2,v1,d+5,d-5]),vis:haibinh(v1,v2),_t:{v1:v1,v2:v2},ex:'Lúc đầu nước ở vạch '+v1+' ml, sau đó ở vạch '+v2+' ml. Phần nước dâng lên bằng thể tích viên sỏi: '+v2+' − '+v1+' = '+d+' ml.',tag:'Đo thể tích'}},
tb_lan_do(p){const tb=ri(8,40),a=tb-ri(1,3),b=tb+ri(1,3),c=3*tb-a-b,dv=pick([['cm','chiều cao của cây đỗ'],['giây','thời gian viên bi lăn hết máng'],['cm','độ cao quả bóng nảy lên']]),ten=pick(TEN);
  return {q:ten+' đo '+dv[1]+' ba lần, được '+a+' '+dv[0]+', '+b+' '+dv[0]+' và '+c+' '+dv[0]+'. Kết quả trung bình của ba lần đo là bao nhiêu '+dv[0]+'?',opts:so(tb,[a+b+c,tb+1,tb-1,Math.max(a,b,c)]),ex:'Cộng ba lần đo rồi chia cho 3: ('+a+' + '+b+' + '+c+') : 3 = '+tb+' '+dv[0]+'. Đo nhiều lần rồi lấy trung bình thì kết quả đáng tin hơn.',tag:'Đo nhiều lần'}},
dung_cu(p){const i=ri(0,4),d=DC[i],khac=shuffle(DC.filter((x,k)=>k!==i));
  if(ri(0,1))return {q:'Muốn đo '+d[0]+', em dùng dụng cụ nào?',opts:[d[1],khac[0][1],khac[1][1]],ex:d[1]+' dùng để đo '+d[0].split(' của ')[0].split(' trong ')[0]+', đơn vị là '+d[2]+'.',tag:'Dụng cụ đo'};
  return {q:'Khi đo '+d[0]+', em ghi kết quả theo đơn vị nào?',opts:[cap(d[2]),cap(khac[0][2]),cap(khac[1][2])],ex:'Đo '+d[0]+' bằng '+d[1].toLowerCase()+', đơn vị là '+d[2]+'.',tag:'Đơn vị đo'}},
cong_bang(p){const t=pick(TN),k=ri(0,2),la='Màu áo của người làm thí nghiệm';
  if(k===0)return {q:'Các bạn muốn biết '+t.hoi+'. Để thí nghiệm công bằng, điều duy nhất được thay đổi là gì?',opts:[t.doi].concat(shuffle(t.giu).slice(0,2)),ex:'Chỉ thay đổi đúng điều mình muốn tìm hiểu: '+t.doi.toLowerCase()+'. Mọi thứ khác giữ nguyên.',tag:'Thí nghiệm công bằng'};
  if(k===1){const g=pick(t.giu);return {q:'Các bạn muốn biết '+t.hoi+'. Điều nào phải giữ giống nhau trong các lần thử?',opts:[g,t.doi,la],ex:g+' phải giống nhau. Nếu nó cũng khác đi thì không biết kết quả là do đâu.',tag:'Thí nghiệm công bằng'}}
  return {q:'Các bạn muốn biết '+t.hoi+'. Các bạn cần đo hoặc quan sát điều gì?',opts:[t.do,la,pick(t.giu)],ex:'Kết quả cần theo dõi là: '+t.do.toLowerCase()+'.',tag:'Thí nghiệm công bằng'}}
});
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
})(window.MRGen);
