// Kiểm tra bộ sinh câu hỏi: mỗi bộ sinh chạy nhiều lần, soát đáp án, in mẫu
const G=require('/home/claude/bk/work/shared/gen-toan.js');
const R=G.mkR(G.RNG(20261213));
const P={dem:[{max:5},{max:10,min:0}],dayso:[{max:10},{max:100,min:10},{step:2,max:40,align:1},{step:5,max:100,align:1,desc:1},{step:10,min:0,max:100,align:1}],nhieuIt:[{}],soSanh:[{max:10},{min:10,max:100},{min:100,max:1000}],lonNhat:[{max:10},{min:10,max:100},{min:100,max:999}],xepThuTu:[{max:10},{min:10,max:100},{min:100,max:999}],mayVaMay:[{max:10}],
 hinhPhang:[{}],tuGiac:[{}],demHinh:[{}],doVatHinh:[{}],khoi:[{},{set:['cube','box','cyl','sph']}],doVatKhoi:[{},{set:['cube','box','cyl','sph']}],viTri:[{}],viTri2:[{}],
 tinh:['c5','c10','c10z','t5','t10','t10z','c20q','t20q','tc','ttc','c21','c22','t21','t22','c21n','c22n','t21n','t22n','tt','ttt','c3','c3n','t3','t3n'].map(k=>({kind:k})).concat([{kind:'c10',pic:1},{kind:'t10',pic:1}]),
 dienSo:[{kind:'c10'},{kind:'t10'},{kind:'c20q'},{kind:'t20q'},{kind:'c22'}],tinhDay:[{max:10},{max:20}],phepTinhDung:[{max:10},{max:20}],
 chucDonVi:[{}],tramChucDonVi:[{}],docSo:[{},{min:100,max:999}],vietSo:[{},{min:100,max:999}],lienTruocSau:[{},{min:100,max:999}],tiaSo:[{},{step:10,max:100}],tronChuc:[{},{tram:1}],doiHang:[{}],vietTong:[{}],
 daiNgan:[{}],doCm:[{}],tinhDonVi:[{u:'cm',kind:'c21'},{u:'kg',kind:'t22'},{u:'l',kind:'c20q'},{u:'dm',kind:'c22n'},{u:'m',kind:'t3'}],kg:[{}],lit:[{}],doiDoDai:[{}],chonDonVi:[{}],tien:[{}],
 gioDung:[{}],gioKim:[{}],gioPhut:[{}],doiGio:[{}],ngayTuan:[{}],toLich:[{}],lichThang:[{}],soNgayThang:[{}],
 loiVan:['c10','t10','c20q','t20q','c22','t22','c22n','t22n','c3','t3'].map(k=>({kind:k})),honKem:[{},{max:100}],nhieuHonItHon:[{}],
 yNghiaNhan:[{}],bangNhan:[{t:[2]},{t:[5]}],yNghiaChia:[{}],bangChia:[{t:[2]},{t:[5]}],tenGoiNhanChia:[{}],tenGoiCongTru:[{}],loiVanNhanChia:[{}],
 duong:[{}],thangHang:[{}],gapKhuc:[{}],kiemDem:[{}],bieuDoTranh:[{}],khaNang:[{}]};
let bad=0,total=0;const missing=Object.keys(G.G).filter(k=>!P[k]);if(missing.length)console.log('CHƯA TEST:',missing);
const show=process.argv[2];
for(const name of Object.keys(P))for(const p of P[name]){
  for(let i=0;i<400;i++){let q;try{q=G.make(name,p,R)}catch(e){console.log('LỖI',name,JSON.stringify(p),e.message);bad++;break}
    total++;const s=JSON.stringify(q);let err='';
    if(/undefined|NaN|null|Infinity/.test(s))err='undefined/NaN';
    else if(!q.q||!q.ex||!q.topic)err='thiếu trường';
    else if(!Array.isArray(q.opts)||q.opts.length<2||q.opts.length>4)err='số đáp án '+(q.opts&&q.opts.length);
    else if(new Set(q.opts.map(String)).size!==q.opts.length)err='đáp án trùng';
    else if(q.opts.some(o=>String(o).trim()===''))err='đáp án rỗng';
    else if(/-\d/.test(q.opts.join('|')))err='đáp án âm';
    if(err){bad++;if(bad<40)console.log('SAI',name,JSON.stringify(p),err,s.slice(0,300))}
    if(show&&(show==='all'||show===name)&&i<(show==='all'?1:6))console.log(name,JSON.stringify(p),'→',q.q,'|',q.opts.join(' ; '),'|',q.ex,q.vis?'| VIS '+JSON.stringify(q.vis):'')}}
console.log('tổng',total,'lỗi',bad);
// kiểm tra tính đúng số học của G.tinh
let wrong=0;for(const k of ['c5','c10','c10z','t5','t10','t10z','c20q','t20q','tc','ttc','c21','c22','t21','t22','c21n','c22n','t21n','t22n','tt','ttt','c3','c3n','t3','t3n'])for(let i=0;i<500;i++){const q=G.make('tinh',{kind:k},R);const m=/^(\d+) ([+−]) (\d+) = \?$/.exec(q.q);if(!m){wrong++;console.log('fmt',q.q);continue}
  const a=+m[1],b=+m[3],r=m[2]==='+'?a+b:a-b;if(String(r)!==q.opts[0]||r<0){wrong++;console.log('SAI SỐ HỌC',k,q.q,q.opts)}
  if(k==='c20q'&&!(a<10&&b<10&&r>10))console.log('c20q phạm vi',q.q);if(k==='t20q'&&!(a>10&&a<19&&b<10&&r<10&&r>0))console.log('t20q phạm vi',q.q);
  if(/^c2[12]$/.test(k)&&((a%10)+(b%10)>9||r>99))console.log('có nhớ ngoài ý',k,q.q);if(/^c2[12]n$/.test(k)&&((a%10)+(b%10)<=9||r>100))console.log('thiếu nhớ',k,q.q);
  if(/^t2[12]$/.test(k)&&(a%10)<(b%10))console.log('mượn ngoài ý',k,q.q);if(/^t2[12]n$/.test(k)&&(a%10)>=(b%10))console.log('thiếu mượn',k,q.q);
  if(/3/.test(k)&&r>999)console.log('vượt 1000',k,q.q)}
console.log('sai số học',wrong);
for(const n of [0,5,10,11,14,15,20,21,24,25,34,40,44,55,99,100,101,104,105,110,115,121,204,255,300,999,1000])process.stdout.write(n+': '+G.docSo(n)+' | ');console.log();
