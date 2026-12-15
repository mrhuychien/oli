// Kiểm tra bộ sinh câu hỏi của các sổ tay mở rộng (gen-mr*.js):
//  1) cấu trúc: đề, 2–4 lựa chọn khác nhau, lời giải, hình SVG không hỏng;
//  2) tự giải lại từng đề bằng cách khác (tính biểu thức, vét cạn, mô phỏng Robot…) rồi đối chiếu với đáp án của bộ sinh.
// Chạy: node tools/test-mr-gen.js   (N=5000 node … để tăng số lần thử)
const fs=require('fs'),vm=require('vm');const SH='/home/claude/bk/work/shared';
const win={};const ctx=vm.createContext({window:win,console});
for(const f of ['gen-mr.js','gen-mr-toan.js','gen-mr-may.js','gen-mr-tien.js','gen-mr-khoa.js'].filter(f=>fs.existsSync(SH+'/'+f)))vm.runInContext(fs.readFileSync(SH+'/'+f,'utf8'),ctx,{filename:f});
const G=win.MRGen,N=+process.env.N||2000;
const nums=s=>(String(s).match(/\d+/g)||[]).map(Number);
const A=x=>x.opts[0],eq=(a,b)=>a!=null&&String(a)===String(b);
const HU={'→':[1,0],'←':[-1,0],'↑':[0,-1],'↓':[0,1]};
const run=(st,cm,w,h,da)=>{let x=st[0],y=st[1],ok=true;for(const c of cm){if(!HU[c])return {ok:false};x+=HU[c][0];y+=HU[c][1];if(x<0||y<0||x>=w||y>=h)ok=false;if(da&&x===da[0]&&y===da[1])ok=false}return {x,y,ok}};
const expr=s=>{if(s.includes('…')){const m=nums(s),d=m[1]-m[0],last=m[m.length-1];let t=0;for(let v=m[0];v<=last;v+=d)t+=v;return t}
  if(!/^[\d\s+−×:()]+$/.test(s))throw new Error('biểu thức lạ: '+s);return Function('"use strict";return ('+s.replace(/×/g,'*').replace(/:/g,'/').replace(/−/g,'-')+')')()};
const perms=a=>a.length<2?[a]:a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v].concat(p)));
const HINHTEN=['Hình tròn','Hình vuông','Hình tam giác','Ngôi sao'];
const docHinh=vis=>(vis.match(/<circle|rx="2"|H[\d.]+z|(?:L[\d. ]+){9}z|stroke-dasharray/g)||[]).map(t=>t==='<circle'?0:t==='rx="2"'?1:/^H/.test(t)?2:/^L/.test(t)?3:'?');
const chuKi=s=>{const out=[];for(let L=1;L<=Math.floor(s.length/2);L++)if(s.every((v,i)=>i<L||v===s[i-L]))out.push(L);return out};
const VATN={'🍎':'Quả táo','⭐':'Ngôi sao','🌸':'Bông hoa','🐟':'Con cá','🔑':'Chìa khoá','🎈':'Bóng bay','🍄':'Cây nấm','💎':'Viên ngọc'};
function quanhe(q){const m1=/^(\S+) có (\d+) /.exec(q),m2=/\. (\S+) có (nhiều hơn|ít hơn) (\S+) (\d+) /.exec(q);if(!m1||!m2)return null;
  const val={};val[m1[1]]=+m1[2];const S=m2[1],O=m2[3],k=+m2[4],hon=m2[2]==='nhiều hơn';
  if(val[S]!=null)val[O]=hon?val[S]-k:val[S]+k;else if(val[O]!=null)val[S]=hon?val[O]+k:val[O]-k;else return null;return val}
const bt=x=>{const m=/^(?:Tính nhẩm|Tính nhanh|Tính nhẩm bằng cách ghép cặp): (.+) = \?$/.exec(x.q);if(!m)return null;const v=expr(m[1]);return eq(v,A(x))?'':'biểu thức ra '+v+', đáp án ghi '+A(x)};
const BT=['cong9','tru9','demtoi','gopcap','nhan5','nhan9','nhan11','gapdoi','nhantach','chia5','nhan25','nhan99','nhan101','nhom','gauss','bp5'];
const robotDung=(x,t,r)=>{if(!r.ok)return 'Robot ra ngoài lưới';const e=t.v[r.x+','+r.y];if(!e||VATN[e]!==A(x))return 'Robot dừng sai ô';const names=Object.values(t.v).map(e=>VATN[e]);return x.opts.every(o=>names.includes(o))&&new Set(Object.values(t.v)).size===Object.values(t.v).length?'':'vật trên lưới không khớp lựa chọn'};
const KT={
 tach10(x){const r=bt(x);if(r!==null)return r;const n=nums(x.q);return (n[0]+n[3])%10===0&&n[3]+ +A(x)===n[1]&&n[2]===n[1]?'':'tách tròn chục sai'},
 ql_hinh(x){const s=docHinh(x.vis);if(s[s.length-1]!=='?')return 'thiếu ô ?';const b=s.slice(0,-1),Ls=chuKi(b),pr=[...new Set(Ls.map(L=>b[b.length-L]))];return Ls.length&&pr.length===1&&HINHTEN[pr[0]]===A(x)?'':'quy luật hình mơ hồ/sai: '+JSON.stringify(pr)},
 ql_vitri(x){const s=docHinh(x.vis),Ls=chuKi(s),n=+/Hình thứ (\d+)/.exec(x.q)[1];if(!Ls.length)return 'không thấy chu kì';const L=Ls[0],pr=[...new Set(Ls.filter(k=>k<=s.length/2).map(k=>s[(n-1)%k]))];return pr.length===1&&HINHTEN[s[(n-1)%L]]===A(x)?'':'vị trí trong dãy lặp sai/mơ hồ'},
 ql_deu(x){const m=/dãy: (.+?) là số nào/.exec(x.q)[1].split(', ').map(s=>s.trim()),i=m.indexOf('…'),v=m.map(Number);let j=0;while(j===i||j+1===i)j++;const d=v[j+1]-v[j];
   return i>=0&&m.every((s,k)=>k===i||v[k]===v[j]+(k-j)*d)&&eq(v[j]+(i-j)*d,A(x))&&d!==0?'':'dãy cách đều sai'},
 ql_tang(x){const s=/dãy: (.+?), … là/.exec(x.q)[1].split(', ').map(Number),c=[],d=s.slice(1).map((v,i)=>v-s[i]);
   if(d.every((v,i)=>i===0||v===d[i-1]+1))c.push(s[4]+d[3]+1);
   if(s.every((v,i)=>i===0||v===2*s[i-1]))c.push(2*s[4]);
   if(s.every((v,i)=>i<2||v===s[i-1]+s[i-2]))c.push(s[4]+s[3]);
   const r=Math.round(Math.sqrt(s[0]));if(s.every((v,i)=>v===(r+i)*(r+i)))c.push((r+5)*(r+5));
   if(s.every((v,i)=>i===0||v===2*s[i-1]+1))c.push(2*s[4]+1);
   if(d.every(v=>v===d[0]))c.push(s[4]+d[0]);
   const u=[...new Set(c)];return u.length===1&&eq(u[0],A(x))?'':'quy luật mơ hồ hoặc sai: '+JSON.stringify(u)+' ← '+s.join(',')},
 may_so(x){const m=[...x.q.matchAll(/(\d+) → (\d+)/g)].map(a=>[+a[1],+a[2]]),h=+/Bỏ số (\d+) vào/.exec(x.q)[1],k=(m[1][1]-m[0][1])/(m[1][0]-m[0][0]),c=m[0][1]-k*m[0][0];
   return m.length===3&&m.every(p=>k*p[0]+c===p[1])&&eq(k*h+c,A(x))&&!m.some(p=>p[0]===h)?'':'máy số sai'},
 sd_gop(x){const n=nums(x.q);return eq(n[0]+n[1],A(x))?'':'gộp sai'},
 sd_phan(x){const n=nums(x.q);return eq(n[0]-n[1],A(x))&&n[0]>n[1]?'':'tìm phần sai'},
 sd_hon(x){const v=quanhe(x.q),ai=/Hỏi (\S+) có bao nhiêu/.exec(x.q)[1];return v&&v[ai]>0&&eq(v[ai],A(x))?'':'quan hệ hơn kém sai'},
 sd_bay(x){return KT.sd_hon(x)},
 sd_2buoc(x){const v=quanhe(x.q),t=v?Object.values(v):[];return t.length===2&&t[0]>0&&t[1]>0&&eq(t[0]+t[1],A(x))?'':'bài toán hai bước sai'},
 sd_cho(x){const n=nums(x.q),a=n[0],c=n[1];let b=null;for(let t=1;t<=a;t++)if(a-c===t+c)b=t;return eq(b,A(x))?'':'cho để bằng nhau sai'},
 sd_gap(x){const n=nums(x.q),a=n[0],k=n[1],B=a*k,e=/cả hai bạn/.test(x.q)?a+B:(/có nhiều hơn/.test(x.q)?B-a:B);return eq(e,A(x))?'':'gấp một số lần sai'},
 sd_giam(x){const n=nums(x.q);return n[0]%n[1]===0&&eq(n[0]/n[1],A(x))?'':'giảm một số lần sai'},
 sd_tongti(x){const m=/Hai bạn (\S+) và (\S+) có tất cả (\d+) .*gấp (\d+) lần.*Hỏi (\S+) có/.exec(x.q),T=+m[3],k=+m[4];let be=null;for(let t=1;t<=T;t++)if(t+k*t===T)be=t;return be!==null&&eq(m[5]===m[1]?be:k*be,A(x))?'':'tổng – gấp sai'},
 sd_hieuti(x){const m=/^(\S+) có nhiều hơn (\S+) (\d+) .*gấp (\d+) lần.*Hỏi (\S+) có/.exec(x.q),H=+m[3],k=+m[4];let be=null;for(let t=1;t<=2*H;t++)if(k*t-t===H)be=t;return be!==null&&eq(m[5]===m[2]?be:k*be,A(x))?'':'hiệu – gấp sai'},
 can_don(x){const n=nums(x.q);return n[1]%n[0]===0&&eq(n[1]/n[0],A(x))?'':'cân chia đều sai'},
 can_bot(x){const n=nums(x.q);return eq(n[2]-n[1],A(x))&&n[2]>n[1]?'':'cân bớt hai bên sai'},
 can_baccau(x){const n=nums(x.q);return eq(n[1]*n[3],A(x))?'':'cân bắc cầu sai'},
 thutu(x){const ph=x.q.split('. Hỏi ai '),cau=ph[0].split('. '),hoi=ph[1].replace('?',''),ns=x.opts.slice(),HON=['cao hơn','nặng hơn','nhiều tuổi hơn','chạy nhanh hơn'],KEM=['thấp hơn','nhẹ hơn','ít tuổi hơn','chạy chậm hơn'],rel=[];
   cau.forEach(c=>{for(const r of HON.concat(KEM)){const i=c.indexOf(' '+r+' ');if(i>0){const X=c.slice(0,i),Y=c.slice(i+r.length+2);rel.push(HON.includes(r)?[X,Y]:[Y,X]);break}}});
   if(rel.length!==cau.length||rel.some(r=>!ns.includes(r[0])||!ns.includes(r[1])))return 'không đọc được câu so sánh';
   const ok=perms(ns).filter(p=>rel.every(r=>p.indexOf(r[0])<p.indexOf(r[1])));if(ok.length!==1)return 'thứ tự không duy nhất: '+ok.length;
   return (/^(cao|nặng|nhiều tuổi|chạy nhanh) nhất$/.test(hoi)?ok[0][0]:ok[0][ns.length-1])===A(x)?'':'thứ tự sai'},
 xephang(x){const n=nums(x.q);let e;if(/Đứng trước/.test(x.q))e=n[0]+n[1]+1;else if(/tính từ đầu hàng và/.test(x.q))e=n[0]+n[1]-1;else{const h=[];for(let i=1;i<=n[0];i++)h.push(i);e=h.reverse().indexOf(n[1])+1}return eq(e,A(x))?'':'xếp hàng sai'},
 loaitru(x){const m=/^Ba bạn (\S+), (\S+), (\S+), [^:]+: ([^.]+)\. (.+?)\. (.+?)\. Hỏi ai (.+)\?$/.exec(x.q);if(!m)return 'không đọc được đề';
   const ns=[m[1],m[2],m[3]],it=m[4].split(', '),co=s=>it.filter(i=>s.includes(' '+i)),c1=co(m[5]),c2=co(m[6]),hoi=co(' '+m[7]);
   if(c1.length!==2||c2.length!==1||hoi.length!==1||!m[5].startsWith(ns[0]+' ')||!m[6].startsWith(ns[1]+' '))return 'gợi ý không khớp';
   const ok=perms(it).filter(p=>!c1.includes(p[0])&&!c2.includes(p[1]));return ok.length===1&&ns[ok[0].indexOf(hoi[0])]===A(x)?'':'loại trừ không duy nhất: '+ok.length},
 dirichlet(x){const m=[...x.q.split(', các viên bi')[0].matchAll(/(\d+) viên bi (đỏ|xanh|vàng)/g)].map(a=>[+a[1],a[2]]),sl=m.map(a=>a[0]);let bad;
   if(/2 viên cùng màu/.test(x.q))bad=sl.length;else if(/2 viên khác màu/.test(x.q))bad=Math.max(...sl);else{const c=/1 viên bi (đỏ|xanh|vàng)\?$/.exec(x.q)[1];bad=m.filter(a=>a[1]!==c).reduce((s,a)=>s+a[0],0)}
   return eq(bad+1,A(x))&&bad+1<=sl.reduce((a,b)=>a+b,0)?'':'Dirichlet sai'},
 latin(x){const g=x._t.g,P=perms([1,2,3]),sols=[];
   for(const a of P)for(const b of P)for(const c of P){const s=a.concat(b,c);let ok=true;for(let j=0;j<3;j++)if(new Set([s[j],s[3+j],s[6+j]]).size!==3)ok=false;if(ok&&s.every((v,i)=>g[i]===''||g[i]==='?'||g[i]===v))sols.push(s[g.indexOf('?')])}
   const u=[...new Set(sols)];return u.length===1&&eq(u[0],A(x))?'':'ô số không duy nhất: '+u.join('/')},
 demhinh(x){let e;if(/đoạn thẳng/.test(x.q)){const m=nums(x.q)[0];e=m*(m-1)/2;if((x.vis.match(/<circle/g)||[]).length!==m)return 'số điểm vẽ sai'}
   else if(/hình vuông/.test(x.q)){const n=(x.vis.match(/<path/g)||[]).length+1;e=0;for(let s=1;s<=n;s++)e+=(n-s+1)*(n-s+1)}
   else{const n=/tam giác/.test(x.q)?(x.vis.match(/M150 10L/g)||[]).length:(x.vis.match(/V78/g)||[]).length+1;e=0;for(let i=0;i<=n;i++)for(let j=i+1;j<=n;j++)e++}
   return eq(e,A(x))?'':'đếm hình sai, đếm lại được '+e},
 tonghieu(x){const n=nums(x.q.replace(/4A|4B/g,'')),S=n[0],H=n[1];let be=null;for(let t=0;t<=S;t++)if(t+t+H===S)be=t;const lon=/số lớn|4A|chiều dài/.test(x.q.split(/Tìm|Hỏi/)[1]);return be!==null&&eq(lon?be+H:be,A(x))?'':'tổng – hiệu sai'},
 tongti(x){const m=/(\d+)\/(\d+)/.exec(x.q),a=+m[1],b=+m[2],S=nums(x.q)[0];let be=null;for(let t=1;t<S;t++)if(t*b===(S-t)*a)be=t;const lon=/Tìm số lớn\.$|con vịt\?$/.test(x.q);return be!==null&&eq(lon?S-be:be,A(x))?'':'tổng – tỉ sai'},
 hieuti(x){const m=/(\d+)\/(\d+)/.exec(x.q),a=+m[1],b=+m[2],H=nums(x.q)[0];let be=null;for(let t=1;t<=3000;t++)if(t*b===(t+H)*a)be=t;const lon=/Tìm số lớn\.$|Hỏi sợi dây xanh/.test(x.q);return be!==null&&eq(lon?be+H:be,A(x))?'':'hiệu – tỉ sai'},
 tbc(x){const n=nums(x.q);let e;if(/^Trung bình cộng của ba số \d+,/.test(x.q))e=(n[0]+n[1]+n[2])/3;else if(/ba số là/.test(x.q))e=3*n[0]-n[1]-n[2];else e=2*n[0]-n[1];return e>0&&eq(e,A(x))?'':'trung bình cộng sai'},
 trongcay(x){const n=nums(x.q);let e=0;if(/cả hai đầu/.test(x.q)){for(let v=0;v<=n[0];v+=n[1])e++}else if(/không trồng cây/.test(x.q)){for(let v=n[1];v<n[0];v+=n[1])e++}else if(/Quanh một cái hồ/.test(x.q)){for(let v=0;v<n[0];v+=n[1])e++}else e=(n[0]-1)*n[1];return eq(e,A(x))?'':'trồng cây sai, đếm lại được '+e},
 gacho(x){const n=nums(x.q),H=n[0],C=n[1];let e=null,sol=0;if(/Vừa gà vừa chó/.test(x.q)){for(let c=0;c<=H;c++)if(4*c+2*(H-c)===C){sol++;e=/con gà\?$/.test(x.q)?H-c:c}}else{for(let b=0;b<=H;b++)if(3*b+2*(H-b)===C){sol++;e=/xe đạp\?$/.test(x.q)?H-b:b}}return sol===1&&eq(e,A(x))?'':'gà và chó sai'},
 tuoi(x){const n=nums(x.q);let e=null;
   if(/năm nữa mẹ hơn/.test(x.q))e=(n[0]+n[2])-(n[1]+n[2]);
   else if(/^Tổng số tuổi/.test(x.q)){for(let c=1;c<60;c++)if(c+c+n[1]===n[0])e=c}
   else if(/^Năm nay anh/.test(x.q)){for(let y=0;y<60;y++)if(n[0]+y===n[2])e=n[1]+y}
   else{for(let y=1;y<60;y++)if(n[0]+y===3*(n[1]+y)){e=y;break}}
   return eq(e,A(x))?'':'bài toán tuổi sai'},
 chuyendong(x){const n=nums(x.q),e=/ngược chiều/.test(x.q)?n[0]/(n[1]+n[2]):n[0]/(n[1]-n[2]);return Number.isInteger(e)&&eq(e,A(x))?'':'chuyển động sai'},
 robot_dich(x){const t=x._t;if(t.v[t.st.join()]||!x.q.includes(t.cm.join(' ')))return 'đề Robot không khớp';return robotDung(x,t,run(t.st,t.cm,t.w,t.h))},
 robot_lenh(x){const t=x._t,good=x.opts.filter(o=>{const r=run(t.st,o.split(' '),t.w,t.h,t.da);return r.ok&&r.x===t.go[0]&&r.y===t.go[1]});return good.length===1&&good[0]===A(x)?'':'số dãy lệnh tới đích: '+good.length},
 robot_lap(x){const t=x._t,m=/Lặp (\d+) lần \[(.+?)\]/.exec(x.q),cm=[];for(let i=0;i<+m[1];i++)cm.push(...m[2].split(' '));return robotDung(x,t,run([0,0],cm,t.w,t.h))},
 lap_dem(x){const n=nums(x.q);let e;if(/\[lặp \d+ lần/.test(x.q))e=n[0]*n[1];else if(/^Lệnh: Vỗ tay/.test(x.q))e=n[0]+n[1]*n[2];else e=n[0]*n[1];return eq(e,A(x))?'':'đếm trong vòng lặp sai'},
 lap_gon(x){const mo=s=>{const m=/^Lặp (\d+) lần \[(.+)\]$/.exec(s);let a=[];for(let i=0;i<+m[1];i++)a=a.concat(m[2].split(' '));return a.join(' ')},trong=/«(.+?)»/.exec(x.q)[1];
   const ok=/viết gọn/.test(x.q)?x.opts.filter(o=>mo(o)===trong):x.opts.filter(o=>o===mo(trong));return ok.length===1&&ok[0]===A(x)?'':'vòng lặp: '+ok.length+' lựa chọn đúng'},
 lap_ve(x){const TH=['tròn','vuông','tam giác','sao'],mo=s=>{const m=/^Lặp (\d+) lần \[(.+)\]$/.exec(s);let a=[];for(let i=0;i<+m[1];i++)a=a.concat(m[2].split(', ').map(n=>TH.indexOf(n)));return a.join('')},full=docHinh(x.vis).join('');
   const ok=x.opts.filter(o=>mo(o)===full);return full===x._t.seq.join('')&&ok.length===1&&ok[0]===A(x)?'':'dãy hình – vòng lặp: '+ok.length+' lựa chọn đúng'},
 neu_so(x){const n=nums(x.q);let e;
   if(/số chẵn/.test(x.q)){const m=/thì (.+?), nếu không thì (.+?)\. Gặp số (\d+)/.exec(x.q);e=(+m[3])%2===0?m[1]:m[2];return e.toLowerCase()===A(x).toLowerCase()?'':'chẵn lẻ sai'}
   if(/nói «TO»/.test(x.q))return (n[1]>n[0]?'TO':'NHỎ')===A(x)?'':'so với ngưỡng sai';
   if(/Luật tô màu/.test(x.q))return (n[2]<n[0]?'Màu xanh':(n[2]<n[1]?'Màu vàng':'Màu đỏ'))===A(x)?'':'tô màu theo điều kiện sai';
   const m=/các số: (.+?)\. Mỗi lần gặp một số lớn hơn (\d+)/.exec(x.q);return eq(m[1].split(', ').map(Number).filter(v=>v>+m[2]).length,A(x))?'':'đếm theo điều kiện sai'},
 bien(x){if(/^Hộp A chứa/.test(x.q)){const n=nums(x.q);let a=n[0],b=n[1];a=a+b;b=a;return eq(b,A(x))?'':'hai hộp nhớ sai'}
   let v=+/chứa số (\d+)/.exec(x.q)[1];const ls=[...x.q.matchAll(/Lệnh \d+: (thêm (\d+)|bớt (\d+)|gấp đôi)/g)];ls.forEach(m=>{if(m[2])v+=+m[2];else if(m[3])v-=+m[3];else v*=2});return ls.length>=2&&v>0&&eq(v,A(x))?'':'hộp nhớ sai'},
 tim_loi(x){const t=x._t,fix=[];t.bad.forEach((c,j)=>{if(['→','←','↑','↓'].some(m=>{if(m===c)return false;const s=t.bad.slice();s[j]=m;const r=run(t.st,s,99,99);return r.x===t.go[0]&&r.y===t.go[1]}))fix.push(j+1)});
   const r0=run(t.st,t.bad,t.w,t.h);return fix.length===1&&eq(fix[0],A(x))&&r0.ok&&!(r0.x===t.go[0]&&r0.y===t.go[1])&&x.opts.every(o=>+o>=1&&+o<=t.bad.length)?'':'lệnh sai không duy nhất: '+fix},
 noi_bot(x){const a=/Dãy ban đầu: ([\d ]+)\./.exec(x.q)[1].split(' ').map(Number),b=a.slice();for(let i=0;i<b.length-1;i++)if(b[i]>b[i+1]){const t=b[i];b[i]=b[i+1];b[i+1]=t}return b.join(' ')===A(x)&&b.join()!==a.join()?'':'một lượt đổi chỗ sai'},
 sap_xep(x){const w=x.words.map(Number),giam=/lớn đến bé/.test(x.q);return w.every((v,i)=>i===0||(giam?v<w[i-1]:v>w[i-1]))?'':'sắp xếp sai'},
 chia_doi(x){const n=nums(x.q);if(/chính giữa/.test(x.q))return (n[1]-n[0])%2===0&&eq((n[0]+n[1])/2,A(x))?'':'số chính giữa sai';
   if(/Bạn nghĩ một số/.test(x.q)){let lo=1,hi=100;[...x.q.matchAll(/đoán (\d+), bạn nói «số của tớ (lớn|bé) hơn»/g)].forEach(a=>{if(a[2]==='lớn')lo=+a[1]+1;else hi=+a[1]-1});return A(x)==='Từ '+lo+' đến '+hi?'':'khoảng còn lại sai'}
   let k=0;for(let v=n[0];v>1;v/=2)k++;return eq(k,A(x))?'':'số lần chia đôi sai'},
 nhi_phan(x){const t=x._t;if(/biểu diễn số mấy/.test(x.q))return eq(t.N,A(x))&&x.vis.split('#fde047').length-1===t.N.toString(2).split('1').length-1?'':'đọc dãy đèn sai';
   const sum=o=>nums(o).reduce((a,b)=>a+b,0),ok=x.opts.filter(o=>sum(o)===t.N);return ok.length===1&&ok[0]===A(x)&&nums(A(x)).every(v=>[1,2,4,8,16].includes(v))&&new Set(nums(A(x))).size===nums(A(x)).length?'':'chọn đèn sai'},
 mat_ma(x){const t=x._t,mh=w=>w.split('').map(c=>t.ma[c]).join(' – ');if(new Set(Object.values(t.ma)).size!==Object.keys(t.ma).length)return 'bảng mã trùng số';
   if(/giải mã/.test(x.q)){const code=/dãy số: (.+?)\. Đó/.exec(x.q)[1],ok=x.opts.filter(o=>mh(o)===code);return ok.length===1&&ok[0]===A(x)?'':'giải mã sai'}
   const w=/«(.+?)»/.exec(x.q)[1];return mh(w)===A(x)&&x.opts.filter(o=>o===mh(w)).length===1?'':'mã hoá sai'}
};
/* ---- tiền bạc: đọc lại số tiền trong đề rồi tự tính ---- */
const tien=s=>[...String(s).matchAll(/(\d[\d\u00a0]*)\u00a0đồng/g)].map(m=>+m[1].replace(/\u00a0/g,''));
const T1=x=>tien(x.opts[0])[0];
Object.assign(KT,{
 dem_tien(x){const m=/có (\d+) tờ .*? và (\d+) tờ /.exec(x.q),t=tien(x.q);return m&&t.length===2&&T1(x)===m[1]*t[0]+m[2]*t[1]&&(x.vis.match(/<rect[^>]*rx="6"/g)||[]).length===+m[1]+ +m[2]?'':'đếm tiền sai'},
 doi_tien(x){const t=tien(x.q);return t[0]%t[1]===0&&eq(t[0]/t[1],A(x))?'':'đổi tiền sai'},
 tien_thua(x){const t=tien(x.q);return t[1]>t[0]&&T1(x)===t[1]-t[0]?'':'tiền trả lại sai'},
 du_tien(x){const t=tien(x.q),lech=t[0]-t[1]-t[2];if(/còn lại bao nhiêu/.test(x.q))return lech>0&&T1(x)===lech?'':'tiền còn lại sai';
   const e=lech>0?'Đủ, còn thừa':(lech<0?'Thiếu':'Vừa đủ');return A(x).startsWith(e)&&(lech===0||T1(x)===Math.abs(lech))?'':'đủ hay thiếu sai'},
 tiet_kiem(x){const t=tien(x.q);let e;if(/bỏ lợn/.test(x.q)){const w=+/Sau (\d+) tuần/.exec(x.q)[1];return T1(x)===t[0]*7*w?'':'bỏ lợn sai'}
   if(/đã có/.test(x.q)){e=0;let co=t[1];while(co<t[0]){co+=t[2];e++}return co===t[0]&&eq(e,A(x))?'':'tiết kiệm (đã có) sai'}
   e=0;let co=0;while(co<t[0]){co+=t[1];e++}return co===t[0]&&eq(e,A(x))?'':'tiết kiệm sai'},
 ba_lo(x){const t=tien(x.q),m=/: (\d+) phần vào lọ tiết kiệm, (\d+) phần vào lọ chi tiêu, (\d+) phần vào lọ chia sẻ\. Hỏi lọ (.+?) có/.exec(x.q),i=['tiết kiệm','chi tiêu','chia sẻ'].indexOf(m[4]);
   return +m[1]+ +m[2]+ +m[3]===10&&i>=0&&T1(x)===t[0]/10*+m[i+1]?'':'ba chiếc lọ sai'},
 gia_tong(x){const b={};x._t.bang.forEach(r=>{b[r[0]]=r[1]});let e=0;x._t.mua.forEach(r=>{e+=b[r[0]]*r[1]});const ok=x._t.mua.every(r=>x.q.includes(r[1]+' '+r[0].charAt(0).toLowerCase()+r[0].slice(1)))&&x._t.bang.every(r=>x.vis.includes('>'+r[0]+'<'));return ok&&T1(x)===e?'':'bảng giá sai'},
 don_gia(x){const t=tien(x.q),m=[...x.q.matchAll(/ có (\d+) /g)].map(a=>+a[1]),u1=t[0]/m[0],u2=t[1]/m[1],a0=/^(\S+) A/.exec(x.q)[1];
   return Number.isInteger(u1)&&Number.isInteger(u2)&&A(x)===(u1<u2?a0+' A':(u2<u1?a0+' B':'Hai loại như nhau'))?'':'so sánh đơn giá sai'},
 giam_gia(x){const t=tien(x.q);if(/mua 2 tặng 1/.test(x.q))return T1(x)===2*t[0]?'':'mua 2 tặng 1 sai';const pct=+/giảm giá (\d+)%/.exec(x.q)[1],g=t[0]*pct/100;return Number.isInteger(g/1000)&&T1(x)===(/được giảm bao nhiêu/.test(x.q)?g:t[0]-g)?'':'giảm giá sai'},
 lai(x){const m=/tiết kiệm (\d+) triệu đồng .* lãi suất (\d+)% /.exec(x.q),goc=m[1]*1000000,l=goc*m[2]/100;return T1(x)===(/cả gốc và lãi/.test(x.q)?goc+l:l)?'':'tiền lãi sai'},
 loi_nhuan(x){const t=tien(x.q),n=+/làm (\d+) /.exec(x.q)[1];return T1(x)===t[1]*n-t[0]&&t[1]*n>t[0]?'':'vốn và lãi sai'}
});
/* ---- nhà khoa học nhí: đo lại trên chính hình vẽ rồi đối chiếu ---- */
const KTN={'cây đỗ có cần ánh sáng để lớn không':['Lượng ánh sáng','Chiều cao của cây sau mỗi tuần'],'cây đỗ có cần nước để lớn không':['Lượng nước tưới','Chiều cao của cây sau mỗi tuần'],'đá tan nhanh hơn ở chỗ nắng hay chỗ râm':['Nơi đặt viên đá','Thời gian để viên đá tan hết'],'đường tan nhanh hơn trong nước nóng hay nước lạnh':['Nhiệt độ của nước','Thời gian để đường tan hết'],'máy bay giấy cánh to hay cánh nhỏ bay xa hơn':['Kích thước cánh','Quãng đường máy bay bay được'],'quả bóng thả từ chỗ cao hơn thì có nảy cao hơn không':['Độ cao thả bóng','Độ cao bóng nảy lên']};
const KDC={'nhiệt độ của cốc nước':['Nhiệt kế','Độ C'],'chiều dài của cái bàn':['Thước','Xăng-ti-mét hoặc mét'],'khối lượng của quả cam':['Cân','Gam hoặc ki-lô-gam'],'thời gian chạy một vòng sân':['Đồng hồ bấm giờ','Giây hoặc phút'],'lượng nước trong một cái chai':['Bình chia độ hoặc ca đong','Mi-li-lít hoặc lít']};
const docCot=vis=>{const nh=[...vis.matchAll(/<text x="38" y="([\d.]+)"[^>]*>(\d+)<\/text>/g)].map(m=>[+m[2],+m[1]-4.5]).sort((a,b)=>a[0]-b[0]),y0=nh[0][1],y1=nh[nh.length-1][1],mx=nh[nh.length-1][0];
  const gt=[...vis.matchAll(/<rect x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="[\d.]+" fill="#(?:60a5fa|f59e0b|34d399|f472b6)"/g)].map(m=>Math.round((y0-+m[1])/(y0-y1)*mx)),cot=[...vis.matchAll(/y="168"[^>]*>([^<]+)</g)].map(m=>m[1]);return {gt,cot}};
Object.assign(KT,{
 nhiet_ke(x){const lon=[...x.vis.matchAll(/<path d="M72 ([\d.]+)H88"/g)].map(m=>+m[1]),y0=Math.max(...lon),y50=Math.min(...lon),yv=+/<rect x="56" y="([\d.]+)"/.exec(x.vis)[1];return lon.length===6&&eq(Math.round((y0-yv)/(y0-y50)*50),A(x))&&eq(x._t.v,A(x))?'':'nhiệt kế vẽ lệch với đáp án'},
 thuoc(x){const nh=[...x.vis.matchAll(/<text x="(\d+)" y="74"[^>]*>(\d+)<\/text>/g)].map(m=>[+m[2],+m[1]]),cm=(nh[15][1]-nh[0][1])/15,m=/<path d="M(\d+) 14H(\d+)L(\d+) 23/.exec(x.vis);return nh.length===16&&eq(Math.round((m[3]-m[1])/cm),A(x))&&eq(Math.round((m[1]-nh[0][1])/cm),x._t.a)?'':'thước vẽ lệch với đáp án'},
 bieu_do(x){const d=docCot(x.vis),g=d.gt;if(g.length!==4||d.cot.length!==4||g.join()!==x._t.gt.join())return 'biểu đồ vẽ lệch: '+g+' ≠ '+x._t.gt;let e;
   const m=/cột «(.+?)» ứng với/.exec(x.q);if(m)e=g[d.cot.indexOf(m[1])];else if(/cột nào cao nhất/.test(x.q))e=d.cot[g.indexOf(Math.max(...g))];else if(/cột nào thấp nhất/.test(x.q))e=d.cot[g.indexOf(Math.min(...g))];else if(/hơn cột thấp nhất/.test(x.q))e=Math.max(...g)-Math.min(...g);else e=g.reduce((a,b)=>a+b,0);
   return eq(e,A(x))?'':'đọc biểu đồ sai'},
 the_tich(x){const r=[...x.vis.matchAll(/<rect x="(\d+)" y="([\d.]+)" width="50" height="[\d.]+" fill="#93c5fd"/g)].map(m=>Math.round((170-+m[2])/1.4));return r.length===2&&eq(r[1]-r[0],A(x))&&r[0]===x._t.v1&&r[1]>r[0]&&r[1]<=100?'':'thể tích sai'},
 tb_lan_do(x){const n=nums(x.q.split('được ')[1]);return eq((n[0]+n[1]+n[2])/3,A(x))?'':'trung bình lần đo sai'},
 dung_cu(x){const k=Object.keys(KDC).find(k=>x.q.includes(k));return k&&A(x)===KDC[k][/dụng cụ nào/.test(x.q)?0:1]?'':'dụng cụ/đơn vị đo sai'},
 cong_bang(x){const k=Object.keys(KTN).find(k=>x.q.includes(k));if(!k)return 'không nhận ra thí nghiệm';if(/điều duy nhất được thay đổi/.test(x.q))return A(x)===KTN[k][0]?'':'biến thay đổi sai';if(/đo hoặc quan sát/.test(x.q))return A(x)===KTN[k][1]?'':'điều cần đo sai';return A(x)!==KTN[k][0]&&A(x)!==KTN[k][1]&&x.opts.includes(KTN[k][0])?'':'điều giữ nguyên sai'}
});
BT.forEach(k=>{KT[k]=x=>{const r=bt(x);return r===null?'không đọc được biểu thức: '+x.q:r}});
const PARAMS={tach10:[{},{hai:1}],cong9:[{},{so:[9,19,29,8,18]}],tru9:[{},{so:[9,19,8,18]}],gopcap:[{},{hai:1},{bon:1},{bon:1,hai:1}],nhan11:[{},{nho:1}],gapdoi:[{},{k:4},{k:8}],nhantach:[{},{chuc:[2,3]}],
 ql_hinh:[{},{de:1}],ql_deu:[{},{giam:1},{giua:1},{giam:1,giua:1,max:50,dmax:9},{d:[10,5,2]}],ql_tang:[{},{kho:1}],may_so:[{lv:1},{lv:2},{lv:3}],
 sd_gop:[{},{max:100}],sd_phan:[{},{max:100}],sd_hon:[{},{max:100}],sd_bay:[{},{max:100}],sd_2buoc:[{},{max:100}],sd_cho:[{},{lon:1}],sd_gap:[{},{v:0},{v:1},{v:2},{max:12,k:6}],sd_tongti:[{},{k:6,max:20}],sd_hieuti:[{},{k:6,max:20}],
 thutu:[{},{n:4}],latin:[{},{kho:1}],demhinh:[{},{k:'tg'},{k:'doan'},{k:'cn'},{k:'vuong'},{k:'tg',n:5},{k:'doan',n:5}],trongcay:[{},{v:0},{v:1},{v:2},{v:3},{v:4}],
 nhiet_ke:[{},{buoc:1}],thuoc:[{},{lech:1}],bieu_do:[{},{v:0},{v:1},{v:2},{v:3},{v:4}],
 dem_tien:[{},{de:1},{lon:1}],doi_tien:[{},{de:1}],du_tien:[{},{con:1}],
 robot_dich:[{},{w:3,h:2,n:2},{w:5,h:4,n:6}],robot_lenh:[{},{da:1},{w:5,h:4,min:4,da:1},{w:3,h:3,min:2}],robot_lap:[{},{don:1}],lap_dem:[{},{kho:1}],neu_so:[{lv:1},{lv:2}],bien:[{},{mot:1,n:3},{hai:1}],noi_bot:[{},{n:5}],sap_xep:[{},{n:5,max:50,giam:1}],nhi_phan:[{},{n:5}]};
const hong=s=>/undefined|NaN|\[object|Infinity/.test(s);
function cauTruc(x){
  if(typeof x.q!=='string'||!x.q||hong(x.q))return 'đề hỏng';
  if(!x.ex||hong(x.ex))return 'lời giải thiếu hoặc hỏng';if(!x.tag)return 'thiếu nhãn';
  if(x.say!=null&&(hong(x.say)||/[→←↑↓]/.test(x.say)))return 'lời đọc hỏng';
  if(x.vis){if(!/^<svg [^>]*viewBox="0 0 \d+ [\d.]+"/.test(x.vis)||!/<\/svg>$/.test(x.vis)||hong(x.vis)||/="-/.test(x.vis.replace(/q-|l-|-\d+ \d+"/g,'')))return 'hình hỏng';
    if((x.vis.match(/</g)||[]).length!==(x.vis.match(/>/g)||[]).length)return 'thẻ SVG không cân'}
  if(x.type==='order')return Array.isArray(x.words)&&x.words.length>=3&&new Set(x.words).size===x.words.length?'':'thẻ sắp xếp hỏng';
  if(!Array.isArray(x.opts)||x.opts.length<2||x.opts.length>4)return 'số lựa chọn: '+(x.opts&&x.opts.length);
  if(x.opts.some(o=>typeof o!=='string'||!o||hong(o)))return 'lựa chọn hỏng: '+JSON.stringify(x.opts);
  if(new Set(x.opts).size!==x.opts.length)return 'lựa chọn trùng: '+JSON.stringify(x.opts);
  return ''}
let tong=0,loi=0,chuaKiem=[];const dong=[];
for(const name of Object.keys(G.G)){if(!KT[name])chuaKiem.push(name);
  let nErr=0,minOpt=9,maxQ=0;const khac=new Set(),mau=[];
  for(const p of (PARAMS[name]||[{}]))for(let i=0;i<N;i++){tong++;let x,e;
    try{x=G.make(name,p);e=cauTruc(x)||(KT[name]?KT[name](x,p):'')}catch(err){e='NÉM LỖI: '+err.message}
    if(e){nErr++;if(mau.length<3)mau.push(e+' | '+(x?x.q+' → '+JSON.stringify(x.opts||x.words):'')+' | '+JSON.stringify(p))}
    else{khac.add(x.q+'|'+(x.opts?x.opts[0]:''));if(x.opts)minOpt=Math.min(minOpt,x.opts.length);maxQ=Math.max(maxQ,x.q.length)}}
  loi+=nErr;dong.push(name.padEnd(12)+' lỗi '+String(nErr).padStart(5)+' · đề khác nhau '+String(khac.size).padStart(5)+' · ít nhất '+(minOpt===9?'-':minOpt)+' lựa chọn · đề dài nhất '+maxQ);
  mau.forEach(m=>console.log('  LỖI '+name+': '+m))}
console.log(dong.join('\n'));
console.log('TỔNG: '+Object.keys(G.G).length+' bộ sinh, '+tong+' đề, lỗi: '+loi+(chuaKiem.length?' · CHƯA có phép kiểm đáp án: '+chuaKiem.join(', '):' · bộ sinh nào cũng có phép kiểm đáp án độc lập'));
process.exit(loi?1:0);
