// Dữ liệu đăng ký dùng chung cho trang học, Khám phá và Hồ sơ.
(() => {
  const b=OliTimes.lessons.map(l=>[l.id,l.title,0]);
  globalThis.OliTimesBook={k:'cuu-chuong',t:'Bảng cửu chương',n:'mo-rong',u:'cuu-chuong/index.html',m:'#e8590c',b};
  HS.locThem('ccwork',OliTimes.clean);
})();
