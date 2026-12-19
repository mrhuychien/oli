// Dữ liệu đăng ký dùng chung cho Khám phá và Hồ sơ.
(() => {
  const chapters=[
    ['Bước đầu tiên','Đổi hướng','Qua khe nước','Góc vườn','Vòng qua hồ','Chuyến giao sao'],
    ['Thừa một bước','Mảnh ghép bị thiếu','Trái hay phải?','Đến nơi mà thiếu sao','Sai từ đâu?','Kiểm thử lần cuối'],
    ['Một lệnh, bốn bước','Ra khỏi vòng lặp','Cầu bậc thang','Đường chữ L','Sửa vòng lặp','Dãy nhà ven hồ'],
    ['Đường thay đổi','Nhìn lên trước','Hai lối qua cầu','Hỏi lại mỗi bước','Ưu tiên đi xuống','Hoa tiêu tự động'],
    ['Đặt tên cho nhóm lệnh','Nối hai cây cầu','Chỉnh một nơi','Gọi hàm trong vòng lặp','Hàm biết hỏi','Đường vòng qua núi'],
    ['Chiếc khóa số','Mỗi bước thêm một','Đếm ngược','Thợ khóa tí hon','Rẽ khi cổng đóng','Ngày hội rô-bốt'],
    ['Một đường chưa đủ','Bẫy đường tắt','Hỏi quá sớm','Sửa một hàm, qua ba cầu','Đổi số đúng lúc','Trả chìa khóa'],
    ['Ba độ dài','Đủ một bậc','Thoát vòng lặp đứng yên','Chìa khóa theo hàng','Hàm qua ngã rẽ','Hành trình xuyên đảo']
  ];
  const b=chapters.flatMap((titles,i)=>titles.map((t,j)=>['dao-'+(i+1)+'-'+(j+1),t,0]));
  globalThis.OliCodeBook={k:'lap-trinh',t:'Tư duy lập trình',n:'mo-rong',u:'lap-trinh/index.html',m:'#3779df',b};
  HS.locThem('codework',raw=>{
    const result={};
    for(const id of ['xuong',...b.map(row=>row[0])]){
      const v=raw?.[id];
      if(!v||![v.m,v.a].every(t=>typeof t==='string'&&t.length<=240&&/^[UDLR2-6AT+?:()\-]*$/.test(t)))continue;
      result[id]={m:v.m,a:v.a,help:[1,2].includes(v.help)?v.help:0};
      if(id==='xuong'&&typeof v.map==='string'&&/^[SF.*#1-5]{36}$/.test(v.map))result[id].map=v.map;
    }
    return result;
  });
})();
