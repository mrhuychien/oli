// Kiểm LÕI của Oli (work/gop/oli.js) bằng mô phỏng: kịch bản từng bước + 300 lượt chạy ngẫu nhiên nhiều ngày, đối chiếu với cách tính độc lập.
const fs=require('fs'),vm=require('vm');const sb={};vm.createContext(sb);vm.runInContext(fs.readFileSync('/home/claude/bk/work/gop/oli.js','utf8'),sb);
const O=sb.OLI_LOI;let loi=0,dem=0;const ok=(c,m,x)=>{dem++;if(!c){loi++;if(loi<=40)console.log('  LỖI '+m+(x!==undefined?' → '+JSON.stringify(x):''))}};
const canon=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((o,k)=>(o[k]=v[k],o),{}):v),eq=(a,b)=>canon(a)===canon(b);
const T0=Date.UTC(2026,11,14,3,0,0),NG=864e5,gio=(ng,h)=>T0+ng*NG+(h||0)*36e5;   // 10 giờ sáng giờ Việt Nam ngày 14/12/2026 (thứ Hai) nếu máy đặt UTC+7; phép kiểm không phụ thuộc múi giờ
const ev=(k,b,r,n,cu)=>({k:k,b:String(b),r:r,n:n,st:r/n>=.9?3:r/n>=.6?2:1,cu:cu||0,nhom:/^sotay-(kns|tdt)/.test(k)?'mo-rong':'lop-1'});
/* ---- 1. bảng số ---- */
ok(O.capCua(0)===1&&O.capCua(49)===1&&O.capCua(50)===2&&O.capCua(149)===2&&O.capCua(150)===3&&O.capCua(2250)===10,'ngưỡng cấp');
for(let L=1;L<40;L++)ok(O.capCua(O.xpCap(L))===L&&(L===1||O.capCua(O.xpCap(L)-1)===L-1),'cấp '+L);
ok(O.xpBai(6,6,0,1)===27&&O.xpBai(6,6,3,1)===22&&O.xpBai(4,6,2,1)===13&&O.xpBai(0,6,0,1)===10&&O.xpBai(6,6,3,3)===3,'XP một bài',[O.xpBai(6,6,0,1),O.xpBai(6,6,3,1),O.xpBai(4,6,2,1),O.xpBai(0,6,0,1)]);
ok(O.wIdx(O.dIdx(Date.UTC(2026,11,14,12)))!==O.wIdx(O.dIdx(Date.UTC(2026,11,13,12)))&&O.wIdx(O.dIdx(Date.UTC(2026,11,14,12)))===O.wIdx(O.dIdx(Date.UTC(2026,11,20,12))),'tuần bắt đầu từ thứ Hai');
ok(O.thu(O.dIdx(Date.UTC(2026,11,14,12)))===1&&O.thu(O.dIdx(Date.UTC(2026,11,13,12)))===0,'thứ trong tuần');
/* ---- 2. kịch bản từng bước ---- */
let s=O.moi();const ctx={ma:'abc123',khac:()=>[]},co=()=>0.99;   // co(): không trúng khiên trong rương, ngọc rương = 10 + 20
let e=O.nhan(s,ev('sotay-toan1',1,6,6,0),gio(0),ctx,co);
ok(e.xp===27&&s.xp===27&&s.day.xp===27&&s.wk.xp===27,'bài đầu tiên 27 XP',e);ok(e.chuoi&&e.chuoi.n===1&&s.st.n===1&&s.st.best===1,'chuỗi 1');ok(s.day.q.length===3&&s.day.q[0].id==='xp'&&new Set(s.day.q.map(q=>q.id)).size===3,'ba nhiệm vụ khác nhau',s.day.q);
ok(eq(O.taoNV(O.moi(),5,'x'),O.taoNV(O.moi(),5,'x'))&&[1,2,3,4,5,6,7,8].some(d=>!eq(O.taoNV(O.moi(),d,'x'),O.taoNV(O.moi(),d+1,'x'))),'nhiệm vụ cố định theo bé và ngày, đổi theo ngày');
e=O.nhan(s,ev('sotay-toan1',1,6,6,3),gio(0,1),ctx,co);ok(e.xp===22&&!e.chuoi,'làm lại lần 2: 22 XP, chuỗi không tăng hai lần',e);
e=O.nhan(s,ev('sotay-toan1',1,6,6,3),gio(0,2),ctx,co);ok(e.xp===3,'làm lại lần 3 trong ngày chỉ 3 XP',e);
ok(s.day.goal===1&&s.tot.goal===1,'đạt mục tiêu 40 XP');
let g0=s.gem;for(let i=2;i<12;i++)e=O.nhan(s,ev(i%2?'sotay-kns':'sotay-tv1',i,6,6,0),gio(0,3),ctx,co);
ok(s.day.q.every(q=>q.done)||s.day.q.some(q=>q.id==='on'||q.id==='len'),'nhiệm vụ trong ngày hoàn thành (trừ loại cần bài cũ)',s.day.q);
s=O.moi();let tong=0;for(let i=1;i<=30;i++){const r=O.nhan(s,ev(i%3?'sotay-kns':'sotay-tv1',i,6,6,0),gio(0,0),ctx,co);tong+=r.gem}
ok(s.gem===tong&&s.day.chest===1&&s.tot.chest===1,'ngọc bằng tổng phần thưởng, rương chỉ mở một lần',{gem:s.gem,tong:tong,q:s.day.q});
O.nhan(s,ev('sotay-kns',99,6,6,0),gio(1),ctx,co);ok(s.st.n===2&&s.day.chest===0&&s.day.xp===27,'ngày 2: chuỗi 2, nhiệm vụ mới');
ok(O.capNhat(s,gio(3),ctx)===true&&s.st.n===2&&s.st.fz===0&&s.st.vua===1&&s.st.bg.length===1,'nghỉ 1 ngày: tự dùng khiên, chuỗi còn',s.st);
ok(/khiên/.test(O.loiNhac(s,gio(3),{ten:'Chip',gio:10}).t),'Oli báo đã dùng khiên');
O.nhan(s,ev('sotay-kns',100,5,6,0),gio(3),ctx,co);ok(s.st.n===3&&s.st.vua===0,'học lại: chuỗi 3');
O.capNhat(s,gio(6),ctx);ok(s.st.n===0&&s.st.mat===3&&s.st.best===3,'nghỉ 2 ngày, hết khiên: chuỗi dừng',s.st);
let L=O.loiNhac(s,gio(6),{ten:'Chip',gio:10});ok(L.k==='mat'&&/Không sao/.test(L.t)&&!/buồn|thất vọng|tệ/.test(L.t),'lời nhắc khi mất chuỗi không trách móc',L);
e=O.nhan(s,ev('sotay-kns',101,6,6,0),gio(6),ctx,co);ok(e.chuoi.n===1&&e.chuoi.sauKhiMat===3&&s.st.mat===0,'bắt đầu chuỗi mới');
/* nâng sao và ôn bài cũ */
s=O.moi();O.nhan(s,ev('sotay-kns',1,3,6,0),gio(0),ctx,co);O.nhan(s,ev('sotay-kns',1,6,6,1),gio(4),ctx,co);ok(s.day.up===1&&s.day.on===1&&s.tot.up===1&&s.bai['sotay-kns#1'][1]===3,'nâng sao + ôn bài cũ được ghi nhận',s.day);ok(s.day.mr===1,'bài ở Đảo Mở rộng được đếm');
/* cửa hàng */
s=O.moi();s.gem=100;ok(O.mua(s,'khien').ok&&s.st.fz===2&&s.gem===60,'mua khiên');ok(O.mua(s,'khien').loi&&s.gem===60,'không mua quá 2 khiên');
ok(O.mua(s,'a:🐬').ok&&O.coVat(s,'🐬')&&s.gem===30&&O.mua(s,'a:🐬').loi&&s.gem===30,'mua con vật, không mua trùng');ok(O.mua(s,'k:lua').loi&&O.mua(s,'xyz').loi&&s.gem===30,'thiếu ngọc hoặc món lạ thì không trừ');
/* đổi mục tiêu: đủ XP theo mức mới thì đạt ngay, mỗi ngày một lần */
s=O.moi();O.nhan(s,ev('sotay-kns',1,6,6,0),gio(0),ctx,co);ok(s.day.xp===27&&!s.day.goal,'27 XP chưa đạt mức 40');
let dm=O.doiMuc(s,20,gio(0),ctx);ok(dm&&dm.mucTieu&&dm.gem===3+dm.huyHieu.reduce((a,h)=>a+h.gem,0)&&s.goal===20&&s.day.goal===1&&s.tot.goal===1&&dm.huyHieu.some(h=>h.id==='hen'),'hạ mục tiêu xuống 20: đạt ngay, +3 ngọc, huy hiệu Đúng hẹn',dm);
dm=O.doiMuc(s,100,gio(0),ctx);ok(dm&&!dm.mucTieu&&dm.gem===0&&s.goal===100&&s.day.goal===1,'nâng lên 100: không thưởng lần hai');dm=O.doiMuc(s,20,gio(0),ctx);ok(!dm.mucTieu&&s.tot.goal===1,'hạ lại: vẫn chỉ một lần');
ok(O.doiMuc(s,33,gio(0),ctx)===null&&s.goal===20,'mức lạ bị từ chối');ok(O.loiNhac(s,gio(0),{ten:'Chip',gio:9}).k!=='muctieu','đạt rồi thì Oli không nhắc mục tiêu nữa');
s=O.moi();s.goal=20;O.capNhat(s,gio(0),ctx);s.day.xp=25;ok(O.loiNhac(Object.assign(s,{st:Object.assign(s.st,{hoc:s.day.d})}),gio(0),{ten:'Chip',gio:9}).k!=='muctieu','không bao giờ nói «còn số âm XP»');
/* trò chơi và lượt ngắn «luyện lại câu sai» */
s=O.moi();e=O.nhan(s,{k:'toan-vui-1',b:'luot',r:9,n:10,st:3,cu:0,nhom:'lop-1',tro:1},gio(0),ctx,co);
ok(e.xp===5+11+5&&s.day.n===1&&s.tot.n===1&&Object.keys(s.so).length===0&&Object.keys(s.day.so).length===0&&s.st.n===1&&s.bai['toan-vui-1#luot'][1]===3,'một ván trò chơi: có XP, giữ chuỗi, không tính là một sổ tay',[e.xp,s.day,s.so]);
e=O.nhan(s,{k:'toan-vui-1',b:'luot',r:2,n:2,st:3,cu:3,nhom:'lop-1',tro:1,mini:1},gio(0,1),ctx,co);
ok(e.xp===3&&e.mini&&s.day.n===1&&s.day.perf===0&&s.day.s3===1&&s.tot.n===1&&s.xp===24&&!s.day.l['toan-vui-1#luot']===false&&s.day.l['toan-vui-1#luot']===1,'lượt ngắn: 3 XP, không tính thành một bài, không tính «đúng hết»',[e,s.day]);
s=O.moi();e=O.nhan(s,{k:'toan-vui-1',b:'luot',r:1,n:3,st:0,cu:0,nhom:'lop-1',tro:1,mini:1},gio(0),ctx,co);ok(e.xp===3&&e.chuoi&&e.chuoi.n===1&&s.st.n===1&&s.day.n===0&&!s.bai['toan-vui-1#luot'],'lượt ngắn vẫn giữ chuỗi',[e,s.st]);
/* mạch câu đúng */
s=O.moi();let ch=0;[1,1,1,0,1,1,1,1,1].forEach(v=>{ch=O.cau(s,!!v,ch,gio(0),ctx)});ok(ch===5&&s.day.combo===5&&s.tot.combo===5,'mạch câu đúng dài nhất',[ch,s.day.combo]);
/* vô địch tuần */
s=O.moi();O.nhan(s,ev('sotay-kns',1,6,6,0),gio(0),ctx,co);const kia=O.moi();O.nhan(kia,ev('sotay-kns',1,3,6,0),gio(0),{ma:'k'},co);
const g1=s.gem;O.capNhat(s,gio(7),{ma:'abc123',khac:()=>[kia]});ok(s.tot.vd===1&&s.gem===g1+20&&s.hist.length===1&&s.wk.xp===0,'sang tuần: đứng đầu được 20 ngọc',s.tot);
ok(O.loiNhac(s,gio(7),{ten:'Chip',gio:9}).k==='vd','Oli báo tin vô địch');
const g2=kia.gem;O.capNhat(kia,gio(7),{ma:'k',khac:()=>[s]});ok(kia.tot.vd===0&&kia.gem===g2,'bé xếp sau không được thưởng');
/* làm sạch dữ liệu */
ok(eq(O.sach(null),O.moi())&&eq(O.sach('x'),O.moi())&&eq(O.sach({xp:'<b>',gem:-5,goal:7,st:{fz:99,n:'a'},inv:['a:🐬','<img>','khien','a:🐬'],khung:'lua',bai:{'<x>':[1,2],'sotay-kns#1':[5,9]},ach:{lua:99,la:3},tb:{x:1}}),
  Object.assign(O.moi(),{inv:['a:🐬'],bai:{'sotay-kns#1':[5,3]},ach:{lua:8},st:Object.assign(O.moi().st,{fz:2})})),'dữ liệu bẩn bị ép về khuôn');
ok(O.sach({}).st.fz===1&&O.sach({khung:'lua',inv:['k:lua']}).khung==='lua'&&O.sach({khung:'lua'}).khung==='','khuôn mặc định và khung phải có trong đồ đã mua');
/* dựng từ nhật kí cũ */
const tk=O.tuNhatKi([[gio(-2),'sotay-kns','1',6,6,3],[gio(-1),'sotay-kns','2',4,6,2],[gio(-1),'sotay-kns','2',6,6,3],[gio(-9),'x y','1',1,1,1],'rác'],gio(0));
ok(tk.xp===27+18+22&&tk.tot.n===3&&tk.st.n===2&&tk.tot.up===1&&Object.keys(tk.bai).length===2,'dựng trạng thái từ nhật kí bài đã làm',{xp:tk.xp,st:tk.st.n,tot:tk.tot});
/* ---- 3. mô phỏng ngẫu nhiên, đối chiếu chuỗi và ngọc bằng cách tính độc lập ---- */
let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
for(let lan=0;lan<300;lan++){const p=.35+rnd()*.6;s=O.moi();s.goal=[20,40,60,100][lan%4];let ngoc=0,xp=0;const c2={ma:'m'+lan,khac:()=>[]};
  for(let d=0;d<120;d++){const hoc=rnd()<p;if(!hoc&&rnd()<.5)O.capNhat(s,gio(d),c2);
    if(hoc){const k=1+Math.floor(rnd()*4);for(let i=0;i<k;i++){const r=Math.floor(rnd()*7),b=1+Math.floor(rnd()*25),id='sotay-kns#'+b,cu=s.bai[id]?s.bai[id][1]:0,f0=s.st.fz,x0=s.xp,g0=s.gem,x=O.nhan(s,ev('sotay-kns',b,r,6,cu),gio(d,i),c2,rnd);
        ngoc+=x.gem;xp+=x.xp;const f1=f0+(x.ruong&&x.ruong.khien?1:0);
        ok(s.st.fz<=f1&&s.xp===x0+x.xp&&s.gem===g0+x.gem&&s.day.q.length===3&&s.st.hoc===O.dIdx(gio(d,i)),'bất biến sau mỗi bài');
        let dung=0;x.nv.forEach(q=>{dung+=q.gem});ok(x.gem===dung+(x.ruong?x.ruong.gem:0)+(x.mucTieu?3:0)+(x.cap?10*(x.cap.den-x.cap.tu):0)+x.huyHieu.reduce((a,h)=>a+h.gem,0),'ngọc một lượt bằng tổng từng khoản thưởng',x);
        if(rnd()<.08){const m=O.doiMuc(s,[20,40,60,100][Math.floor(rnd()*4)],gio(d,i),c2);ngoc+=m.gem;ok(m.gem===(m.mucTieu?3:0)+m.huyHieu.reduce((a,h)=>a+h.gem,0)&&(s.day.goal===1||s.day.xp<s.goal),'đổi mục tiêu: ngọc đúng, không còn cảnh đủ XP mà chưa đạt',[m,s.day.xp,s.goal])}
        if(rnd()<.1){const m=O.nhan(s,{k:'toan-vui-2',b:'luot',r:Math.floor(rnd()*11),n:10,st:Math.floor(rnd()*4),cu:0,nhom:'lop-2',tro:1,mini:rnd()<.3?1:0},gio(d,i),c2,rnd);ngoc+=m.gem;xp+=m.xp}}}}
  ok(s.xp===xp&&s.gem===ngoc,'XP và ngọc bằng tổng các lượt',[s.xp,xp,s.gem,ngoc]);ok(s.st.fz>=0&&s.st.fz<=2&&s.st.n<=s.st.best&&s.gem>=0,'giới hạn');
  ok(eq(O.sach(JSON.parse(JSON.stringify(s))),JSON.parse(JSON.stringify(s))),'làm sạch không làm đổi trạng thái hợp lệ')}
/* 3b. chuỗi: đối chiếu với máy trạng thái viết riêng (mỗi ngày: học / không; khiên cấp tay) */
for(let lan=0;lan<400;lan++){s=O.moi();const c3={ma:'z'+lan,khac:()=>[]};let n=0,fz=1,den=-1,best=0;const d0=O.dIdx(gio(0));
  for(let d=0;d<90;d++){const hoc=rnd()<.6,them=rnd()<.15;
    if(them&&s.st.fz<2){s.st.fz++;fz++}
    if(hoc){ // máy độc lập
      const lo=d-1-den;if(n>0&&lo>0){if(fz>=lo)fz-=lo;else n=0}n++;den=d;best=Math.max(best,n);
      O.nhan(s,ev('sotay-kns',1+d%9,6,6,1),gio(d),c3,()=>0.99);
      ok(s.st.n===n&&s.st.fz===fz&&s.st.best===best,'chuỗi khớp máy độc lập (ngày '+d+')',{oli:[s.st.n,s.st.fz],rieng:[n,fz]})}}}
console.log('test-oli: '+dem+' phép kiểm, lỗi: '+loi);process.exit(loi?1:0);
