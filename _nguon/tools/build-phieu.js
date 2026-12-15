// Dựng bộ phiếu in «Phiếu dự án liên môn» (A4) từ chính dữ liệu của Sổ tay Dự án liên môn → work/phieu/phieu.html và dist/Phieu-du-an-lien-mon.pdf
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT='/home/claude/bk',OUT=ROOT+'/work/phieu',PDF=ROOT+'/dist/Phieu-du-an-lien-mon.pdf';
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
let cfg=null;vm.runInNewContext(fs.readFileSync(ROOT+'/work/data/duan.js','utf8'),{SOTAY_MR:c=>{cfg=c}});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const duAn=[];cfg.cd.forEach(c=>c[3].forEach(b=>{if(b[2].length===4&&b[2][0][0]==='Em sẽ làm gì?')duAn.push({so:duAn.length+1,ten:b[1],lop:b[7],the:b[2]})}));
if(duAn.length!==14)throw new Error('cần đủ 14 dự án, đang có '+duAn.length);
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT+'/fonts',{recursive:true});fs.mkdirSync(ROOT+'/dist',{recursive:true});
for(const f of fs.readdirSync(ROOT+'/work/shared/fonts'))if(!/playwrite/.test(f))fs.copyFileSync(ROOT+'/work/shared/fonts/'+f,OUT+'/fonts/'+f);
fs.copyFileSync(ROOT+'/work/shared/fonts.css',OUT+'/fonts.css');
fs.copyFileSync(ROOT+'/src/Tu-Sach-Bo-Khoai/Lop3/So-Tay-Toan-3/img/wave.webp',OUT+'/chip.webp');
const dong=n=>Array.from({length:n},()=>'<div class="dong"></div>').join('');
const bang=(cot,n,rong)=>'<table class="b"><colgroup>'+cot.map((c,i)=>'<col style="width:'+(rong?rong[i]:100/cot.length)+'%">').join('')+'</colgroup><thead><tr>'+cot.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+Array.from({length:n},()=>'<tr>'+cot.map(()=>'<td></td>').join('')+'</tr>').join('')+'</tbody></table>';
const o=(nhan,cao)=>'<div class="o" style="min-height:'+cao+'mm"><span>'+nhan+'</span></div>';
const dau=(so,ten,goi)=>'<header><div class="so">Phiếu '+so+'</div><h1>'+ten+'</h1><p>'+goi+'</p></header><div class="ten"><span>Họ và tên: <i></i></span><span>Lớp: <i class="ngan"></i></span><span>Ngày: <i class="ngan"></i></span></div>';
const sao='<span class="sao">'+Array(5).fill('<svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg>').join('')+'</span>';
const P=[];
P.push('<section class="bia"><img src="chip.webp" alt=""><div class="nhan">Oli · Đảo Mở rộng</div><h1>Phiếu dự án<br>liên môn</h1><p class="phu">Bộ phiếu in kèm «Sổ tay Dự án liên môn», dùng cho học sinh lớp 1 đến lớp 5</p>'+
 '<div class="ml"><h2>Trong bộ phiếu này</h2><ol><li>Kế hoạch dự án</li><li>Nhật kí dự án</li><li>Khảo sát và kiểm đếm</li><li>Lưới vẽ biểu đồ cột</li><li>Bảng theo dõi 14 ngày</li><li>Thiết kế, thử và cải tiến</li><li>Sổ thu chi và bảng cân rác</li><li>Nhìn lại và nhận xét</li></ol><p>Tiếp theo là <b>14 thẻ dự án</b>, mỗi thẻ tóm tắt một dự án trong sổ tay: câu hỏi, sản phẩm, đồ cần chuẩn bị, các bước và phần tự đánh giá.</p></div>'+
 '<div class="hd"><h2>Cách dùng</h2><p>Chọn một dự án hợp với lớp của em. In <b>Phiếu 1</b> và <b>Phiếu 2</b> cho mọi dự án; các phiếu còn lại in khi thẻ dự án nhắc tới. Mỗi phiếu có thể in nhiều bản. Những việc dùng kéo to, dao, nước nóng hoặc đi ra đường cần có người lớn làm cùng.</p></div></section>');
P.push('<section>'+dau(1,'Kế hoạch dự án','Điền trước khi bắt đầu. Việc to thì chia thành nhiều việc nhỏ.')+
 '<div class="hai"><div><label>Tên dự án</label>'+dong(1)+'</div><div><label>Thành viên trong nhóm</label>'+dong(1)+'</div></div>'+
 '<label>Câu hỏi lớn của em</label>'+dong(2)+'<label>Sản phẩm em sẽ làm ra</label>'+dong(2)+
 '<label>Các việc cần làm</label>'+bang(['Việc cần làm','Ai làm','Khi nào xong','Xong'],8,[46,22,22,10])+
 '<label>Những thứ cần chuẩn bị</label>'+dong(3)+'<label>Ai có thể giúp em?</label>'+dong(1)+'</section>');
P.push('<section>'+dau(2,'Nhật kí dự án','Mỗi buổi làm việc ghi ba điều. Nhật kí giúp em và nhóm biết mình đang ở đâu.')+
 '<div class="hai"><div><label>Tên dự án</label>'+dong(1)+'</div><div><label>Nhóm</label>'+dong(1)+'</div></div>'+
 bang(['Ngày','Hôm nay em đã làm gì?','Khó khăn gặp phải','Buổi sau làm gì?'],9,[12,34,27,27]).replace('class="b"','class="b cao"')+'</section>');
P.push('<section>'+dau(3,'Khảo sát và kiểm đếm','Hỏi từng người, mỗi câu trả lời đánh một vạch. Cứ đủ bốn vạch thì gạch chéo vạch thứ năm.')+
 '<label>Câu hỏi khảo sát</label>'+dong(2)+
 bang(['Lựa chọn','Đánh vạch','Tổng'],7,[30,55,15]).replace('class="b"','class="b rong"')+
 '<div class="hai"><div><label>Tổng số người được hỏi</label>'+dong(1)+'</div><div><label>Tổng các vạch có bằng số đó không?</label>'+dong(1)+'</div></div>'+
 '<label>Ba điều em phát hiện</label>'+[1,2,3].map(i=>'<div class="danh"><b>'+i+'</b><div>'+dong(2)+'</div></div>').join('')+'</section>');
const luoi=(()=>{const C=12,Rw=13,w=14,h=11,x0=16,y0=6;let s='<svg viewBox="0 0 '+(x0+C*w+6)+' '+(y0+Rw*h+16)+'" class="luoi" role="img" aria-label="Lưới kẻ ô để vẽ biểu đồ cột">';
  for(let i=0;i<=C;i++)s+='<line x1="'+(x0+i*w)+'" y1="'+y0+'" x2="'+(x0+i*w)+'" y2="'+(y0+Rw*h)+'" class="'+(i?'m':'d')+'"/>';
  for(let j=0;j<=Rw;j++)s+='<line x1="'+x0+'" y1="'+(y0+j*h)+'" x2="'+(x0+C*w)+'" y2="'+(y0+j*h)+'" class="'+(j===Rw?'d':'m')+'"/>'+(j<Rw?'<line x1="'+(x0-2)+'" y1="'+(y0+j*h)+'" x2="'+x0+'" y2="'+(y0+j*h)+'" class="d"/>':'');
  return s+'</svg>'})();
P.push('<section>'+dau(4,'Lưới vẽ biểu đồ cột','Viết tên biểu đồ, ghi số vào các vạch ở trục đứng và tên từng cột ở trục ngang rồi tô cột.')+
 '<label>Tên biểu đồ</label>'+dong(1)+'<div class="hai"><div><label>Trục đứng cho biết</label>'+dong(1)+'</div><div><label>Mỗi ô ứng với</label>'+dong(1)+'</div></div>'+luoi+
 '<label>Trục ngang cho biết</label>'+dong(1)+'<label>Nhìn biểu đồ, em thấy điều gì?</label>'+dong(2)+'</section>');
P.push('<section>'+dau(5,'Bảng theo dõi 14 ngày','Dùng cho trạm thời tiết, nhật kí cây hoặc bất kì việc gì cần đo mỗi ngày. Nhớ đo vào cùng một giờ.')+
 '<div class="hai"><div><label>Em theo dõi điều gì?</label>'+dong(1)+'</div><div><label>Giờ đo mỗi ngày</label>'+dong(1)+'</div></div>'+
 bang(['Ngày','Số đo 1<small>(ví dụ: nhiệt độ)</small>','Số đo 2<small>(ví dụ: lượng mưa)</small>','Điều em quan sát được'],14,[14,20,20,46]).replace('class="b"','class="b muoibon"')+
 '<div class="hai"><div><label>Số đo lớn nhất, vào ngày nào?</label>'+dong(1)+'</div><div><label>Số đo nhỏ nhất, vào ngày nào?</label>'+dong(1)+'</div></div></section>');
P.push('<section>'+dau(6,'Thiết kế, thử và cải tiến','Dùng cho cây cầu giấy, đồ chơi tự làm và mọi dự án chế tạo. Chỉ thay đổi một thứ mỗi lần thử.')+
 '<div class="hai"><div>'+o('Vẽ thiết kế của em',66)+'</div><div><label>Em dự đoán điều gì? Vì sao?</label>'+dong(3)+'<label>Những thứ em giữ giống nhau</label>'+dong(2)+'</div></div>'+
 '<label>Kết quả thử</label>'+bang(['Kiểu thiết kế','Lần 1','Lần 2','Lần 3','Trung bình'],4,[36,16,16,16,16]).replace('class="b"','class="b vua"')+
 '<div class="hai"><div><label>Kiểu nào tốt nhất? Vì sao?</label>'+dong(3)+'</div><div>'+o('Vẽ bản cải tiến',54)+'</div></div><label>Sau khi cải tiến, kết quả thế nào?</label>'+dong(2)+'</section>');
P.push('<section>'+dau(7,'Sổ thu chi và bảng cân rác','Nửa trên dùng cho hội chợ tí hon, nửa dưới dùng cho kiểm toán rác của gia đình.')+
 '<label>Sổ thu chi</label>'+bang(['Ngày','Nội dung','Thu (đồng)','Chi (đồng)'],8,[14,46,20,20]).replace('class="b"','class="b thap"')+
 '<div class="ba"><div><label>Tổng thu</label>'+dong(1)+'</div><div><label>Tổng chi</label>'+dong(1)+'</div><div><label>Lãi = thu − chi</label>'+dong(1)+'</div></div>'+
 '<label>Bảng cân rác một tuần (kg)</label>'+bang(['Ngày','Rác hữu cơ','Rác tái chế','Rác còn lại','Tổng'],8,[16,21,21,21,21]).replace('class="b"','class="b thap"').replace('</tbody>','</tbody>').replace(/<tr>(<td><\/td>){5}<\/tr><\/tbody>/,'<tr class="tong"><td>Cả tuần</td><td></td><td></td><td></td><td></td></tr></tbody>')+
 '<label>Ba việc cả nhà sẽ làm để giảm rác</label>'+dong(2)+'</section>');
P.push('<section>'+dau(8,'Nhìn lại và nhận xét','Điền sau khi trưng bày sản phẩm. Dự án chưa hoàn hảo vẫn là dự án tốt nếu em học được điều mới.')+
 '<label>Em tự hào nhất về điều gì?</label>'+dong(3)+'<label>Điều gì khó nhất?</label>'+dong(3)+'<label>Nếu làm lại, em sẽ đổi điều gì?</label>'+dong(3)+
 '<label>Em tự chấm (tô số sao em thấy xứng đáng)</label><table class="b cham"><tbody><tr><td>Em làm đủ các việc trong kế hoạch</td><td>'+sao+'</td></tr><tr><td>Em làm việc tốt cùng các bạn</td><td>'+sao+'</td></tr><tr><td>Sản phẩm của em rõ ràng, cẩn thận</td><td>'+sao+'</td></tr><tr><td>Em trình bày to, rõ, tự tin</td><td>'+sao+'</td></tr></tbody></table>'+
 '<label>Bạn nhận xét: hai ngôi sao và một điều ước</label><div class="hai"><div class="nx"><b>★ Điều bạn làm tốt</b>'+dong(1)+'<b>★ Điều bạn làm tốt</b>'+dong(1)+'<b>☾ Điều mình mong bạn làm tốt hơn</b>'+dong(1)+'<small>Người nhận xét:</small></div><div class="nx"><b>★ Điều bạn làm tốt</b>'+dong(1)+'<b>★ Điều bạn làm tốt</b>'+dong(1)+'<b>☾ Điều mình mong bạn làm tốt hơn</b>'+dong(1)+'<small>Người nhận xét:</small></div></div></section>');
const GOI={7:'1, 2, 8',8:'1, 8',9:'1, 2, 4, 5',10:'1, 2, 8',11:'1, 6, 8',13:'1, 3, 4, 8',14:'1, 2, 4, 5',15:'1, 2, 8',16:'1, 2, 7, 8',17:'1, 2, 8',19:'1, 6, 8',20:'1, 4, 7, 8',21:'1, 2, 8',22:'1, 2, 4, 5, 8'};
const idOf={};cfg.cd.forEach(c=>c[3].forEach(b=>{idOf[b[1]]=b[0]}));
const the=d=>{const id=idOf[d.ten];if(!GOI[id])throw new Error('chưa có gợi ý phiếu cho bài '+id);
  return '<article class="da"><div class="dh"><span class="n">'+d.so+'</span><h2>'+esc(d.ten)+'</h2><span class="lop">'+esc(d.lop)+'</span></div><div class="dg"><div><h3>Em sẽ làm gì?</h3>'+d.the[0][1]+'<h3>Chuẩn bị</h3>'+d.the[1][1]+'</div><div><h3>Các bước</h3>'+d.the[2][1]+'</div></div><div class="dc"><div><h3>Chia sẻ và nhìn lại</h3>'+d.the[3][1]+'</div><div class="in"><b>Phiếu nên in</b><span>'+GOI[id]+'</span></div></div></article>'};
for(let i=0;i<duAn.length;i+=2)P.push('<section class="the">'+(i===0?'<header class="th"><div class="so">Thẻ dự án</div><h1>14 dự án liên môn</h1><p>Mỗi thẻ là bản tóm tắt để dán lên bàn học trong lúc làm dự án.</p></header>':'')+the(duAn[i])+(duAn[i+1]?the(duAn[i+1]):'')+'</section>');
const css=`@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0}
body{font-family:'Nunito',sans-serif;font-weight:700;font-size:11.5pt;line-height:1.4;color:#1c1917;-webkit-print-color-adjust:exact;print-color-adjust:exact}
section{width:210mm;height:297mm;padding:13mm 14mm 16mm;page-break-after:always;position:relative;overflow:hidden}
section::after{content:'Oli · Phiếu dự án liên môn';position:absolute;left:14mm;right:14mm;bottom:7mm;border-top:.3mm solid #d6d3d1;padding-top:1.4mm;font-size:8pt;color:#78716c;text-align:center}
h1,h2,h3,.so,.nhan{font-family:'Baloo 2','Nunito',sans-serif;font-weight:800;margin:0;line-height:1.15}
header{border-bottom:.8mm solid #7E22CE;padding-bottom:2.2mm;margin-bottom:3mm;position:relative;padding-left:27mm;min-height:17mm}
header .so{position:absolute;left:0;top:0;width:23mm;height:14.5mm;border-radius:3mm;background:#7E22CE;color:#fff;display:grid;place-items:center;font-size:13pt}
header h1{font-size:21pt;color:#3b0764}header p{margin:.6mm 0 0;font-size:10pt;color:#44403c}
.ten{display:flex;gap:6mm;font-size:10.5pt;margin-bottom:2.5mm}.ten span{display:flex;align-items:flex-end;gap:1.5mm;white-space:nowrap}.ten span:first-child{flex:1}.ten i{display:block;flex:1;min-width:52mm;border-bottom:.3mm dotted #57534e;height:6mm}.ten i.ngan{min-width:22mm}
label{display:block;font-family:'Baloo 2','Nunito',sans-serif;font-weight:800;font-size:11.5pt;color:#581c87;margin:3.2mm 0 .5mm}
.dong{border-bottom:.3mm dotted #57534e;height:8.6mm}
.hai{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.ba{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6mm}
table.b{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:1mm}
table.b th{background:#f3e8ff;color:#3b0764;font-family:'Baloo 2','Nunito',sans-serif;font-weight:800;font-size:10.5pt;border:.3mm solid #57534e;padding:1.2mm 1.5mm;line-height:1.15}
table.b th small{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:7.8pt;color:#57534e}
table.b td{border:.3mm solid #57534e;height:11mm;padding:1mm 1.5mm;font-size:10.5pt}
table.cao td{height:21.5mm}table.rong td{height:16mm}table.vua td{height:13.5mm}table.thap td{height:9.6mm}table.muoibon td{height:12.3mm}
table.cham td{height:11.5mm}table.cham td:last-child{width:52mm;text-align:center}.sao{display:inline-flex;gap:1.6mm;vertical-align:middle}.sao svg{width:7mm;height:7mm;fill:none;stroke:#44403c;stroke-width:1.3;stroke-linejoin:round}
tr.tong td{background:#faf5ff;font-family:'Baloo 2','Nunito',sans-serif;font-weight:800}
.o{border:.3mm solid #57534e;border-radius:2.5mm;margin-top:3.2mm;padding:1.2mm 2mm}.o span{font-family:'Baloo 2','Nunito',sans-serif;font-weight:800;font-size:10.5pt;color:#581c87}
.danh{display:flex;gap:2mm;align-items:flex-end}.danh b{font-family:'Baloo 2',sans-serif;font-size:13pt;color:#7E22CE;width:5mm}.danh>div{flex:1}.danh b{align-self:flex-start;padding-top:2.4mm}
.nx{border:.3mm solid #57534e;border-radius:2.5mm;padding:2mm 2.5mm 1.5mm;margin-top:1mm}.nx b{display:block;font-size:9.5pt;color:#44403c;margin-top:1mm}.nx .dong{height:8.6mm}.nx small{display:block;margin-top:2.2mm;font-size:8.5pt;color:#57534e}
svg.luoi{display:block;width:100%;height:auto;margin:2mm 0 0}svg.luoi line.m{stroke:#a8a29e;stroke-width:.25}svg.luoi line.d{stroke:#1c1917;stroke-width:.6}
.bia{padding-top:22mm;text-align:center}.bia img{width:46mm;height:auto}.bia .nhan{display:inline-block;margin-top:5mm;background:#f3e8ff;color:#581c87;border-radius:99mm;padding:1.2mm 5mm;font-size:11pt}
.bia h1{font-size:46pt;color:#3b0764;margin-top:5mm;line-height:1.02}.bia .phu{font-size:12.5pt;color:#44403c;margin:4mm 0 9mm}
.bia .ml,.bia .hd{text-align:left;border:.4mm solid #7E22CE;border-radius:4mm;padding:4mm 6mm;margin:0 6mm 5mm}.bia h2{font-size:14pt;color:#581c87;margin-bottom:1.5mm}
.bia ol{margin:0;padding-left:6mm;columns:2;column-gap:10mm}.bia li{margin:.5mm 0}.bia p{margin:2mm 0 0}.bia .hd{border-color:#a8a29e}
section.the{padding-top:11mm}header.th{margin-bottom:3.5mm}
.da{border:.45mm solid #581c87;border-radius:3.5mm;padding:3mm 4mm 3.2mm;margin-bottom:4.5mm;font-size:10.1pt;line-height:1.34;break-inside:avoid}
.dh{display:flex;align-items:center;gap:3mm;border-bottom:.3mm solid #d6d3d1;padding-bottom:1.8mm;margin-bottom:1.6mm}
.dh .n{width:9mm;height:9mm;border-radius:50%;background:#7E22CE;color:#fff;display:grid;place-items:center;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:12.5pt;flex:none}
.dh h2{font-size:15pt;color:#3b0764;flex:1}.dh .lop{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:9.5pt;background:#f3e8ff;color:#581c87;border-radius:99mm;padding:.6mm 3.2mm;white-space:nowrap}
.dg{display:grid;grid-template-columns:1fr 1.12fr;gap:5mm}.da h3{font-size:10.8pt;color:#7E22CE;margin:1.6mm 0 .2mm}.da p{margin:0 0 .9mm}.da b{font-weight:800;color:#1c1917}
.dc{display:grid;grid-template-columns:1fr 34mm;gap:5mm;align-items:end;border-top:.3mm dashed #a8a29e;margin-top:1.2mm;padding-top:.4mm}
.in{border:.3mm solid #57534e;border-radius:2.5mm;padding:1.2mm 2mm;text-align:center}.in b{display:block;font-size:8.2pt;color:#57534e}.in span{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:13pt;color:#3b0764}`;
const html='<!DOCTYPE html>\n<html lang="vi"><head><meta charset="utf-8"><title>Phiếu dự án liên môn – Oli</title><link rel="stylesheet" href="fonts.css"><style>'+css+'</style></head><body>\n'+P.join('\n')+'\n</body></html>\n';
fs.writeFileSync(OUT+'/phieu.html',html);
(async()=>{const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const page=await browser.newPage();
  await page.goto('file://'+OUT+'/phieu.html',{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(400);
  const tran=await page.evaluate(()=>[...document.querySelectorAll('section')].map((s,i)=>({i:i+1,tran:s.scrollHeight>s.clientHeight+1?s.scrollHeight-s.clientHeight:0})).filter(x=>x.tran));
  await page.pdf({path:PDF,format:'A4',printBackground:true,margin:{top:0,right:0,bottom:0,left:0},preferCSSPageSize:true});
  if(process.env.ANH){await page.setViewportSize({width:794,height:1123});const n=await page.evaluate(()=>document.querySelectorAll('section').length);
    for(let i=0;i<n;i++){const el=(await page.$$('section'))[i];await el.screenshot({path:'/tmp/s/phieu-'+String(i+1).padStart(2,'0')+'.jpg',type:'jpeg',quality:70})}}
  await browser.close();
  console.log('→ '+PDF+' · '+P.length+' trang · '+(fs.statSync(PDF).size/1024).toFixed(0)+' KB · '+duAn.length+' thẻ dự án'+(tran.length?' · TRÀN TRANG: '+JSON.stringify(tran):' · không trang nào tràn'))})().catch(e=>{console.error('THẤT BẠI',e);process.exit(1)});
