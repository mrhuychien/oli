/* Cấu hình kho câu hỏi Toán Vui lớp 1 – 2: chủ đề → [bộ sinh, tham số, số câu muốn có] */
module.exports={
1:{mascot:'🐰',mname:'Thỏ Trắng',key:'toan1',seed:101,defaults:{mode:0,count:10,speed:0,read:true},
  cats:[
   ['Số đến 10','🔢',[['dem',{max:5},60],['dem',{max:10,min:0},160],['dayso',{max:10},60],['dayso',{max:10,desc:1},40],['nhieuIt',{},150],['soSanh',{max:10},90],['lonNhat',{max:10},120],['xepThuTu',{max:10},100],['mayVaMay',{max:10},110]]],
   ['Cộng trừ trong 10','➕',[['tinh',{kind:'c5',pic:1},30],['tinh',{kind:'c10',pic:1},70],['tinh',{kind:'c10'},60],['tinh',{kind:'c10z'},30],['tinh',{kind:'t5',pic:1},20],['tinh',{kind:'t10',pic:1},70],['tinh',{kind:'t10'},60],['tinh',{kind:'t10z'},20],['dienSo',{kind:'c10'},90],['dienSo',{kind:'t10'},90],['tinhDay',{max:10},160],['phepTinhDung',{max:10},120]]],
   ['Hình và khối','🔺',[['hinhPhang',{},70],['demHinh',{},160],['doVatHinh',{},15],['khoi',{},40],['doVatKhoi',{},6],['viTri',{},150],['viTri2',{},110]]],
   ['Số đến 100','💯',[['chucDonVi',{},250],['docSo',{},89],['vietSo',{},89],['soSanh',{min:10,max:100},220],['lonNhat',{min:10,max:100},150],['xepThuTu',{min:10,max:100},120],['dayso',{min:10,max:100},150],['tronChuc',{},60]]],
   ['Cộng trừ trong 100','🧮',[['tinh',{kind:'tc',topic:'Cộng, trừ số tròn chục'},36],['tinh',{kind:'ttc',topic:'Cộng, trừ số tròn chục'},36],['tinh',{kind:'c21',topic:'Cộng không nhớ trong 100'},200],['tinh',{kind:'c22',topic:'Cộng không nhớ trong 100'},250],['tinh',{kind:'t21',topic:'Trừ không nhớ trong 100'},200],['tinh',{kind:'t22',topic:'Trừ không nhớ trong 100'},250]]],
   ['Đo độ dài','📏',[['daiNgan',{},160],['doCm',{},44],['tinhDonVi',{u:'cm',kind:'c21',topic:'Tính với xăng-ti-mét',lv:2},110],['tinhDonVi',{u:'cm',kind:'t22',topic:'Tính với xăng-ti-mét',lv:2},110]]],
   ['Thời gian','⏰',[['gioDung',{},12],['gioKim',{},22],['ngayTuan',{},22],['toLich',{},160]]],
   ['Toán có lời văn','📖',[['loiVan',{kind:'c10'},160],['loiVan',{kind:'t10'},160],['loiVan',{kind:'c22',lv:3},150],['loiVan',{kind:'t22',lv:3},150]]]
  ]},
2:{mascot:'🐱',mname:'Mèo Mướp',key:'toan2',seed:202,defaults:{mode:2,count:10,speed:60,read:false},
  cats:[
   ['Số đến 100','🔢',[['tiaSo',{max:100},70],['lienTruocSau',{max:99},160],['docSo',{},60],['soSanh',{min:10,max:100},120],['tenGoiCongTru',{},220],['honKem',{},110],['honKem',{max:100},130],['dayso',{step:2,max:40,align:1,desc:1},40],['dayso',{step:5,max:100,align:1,desc:1},40],['dayso',{step:10,max:100,align:1,desc:1},16]]],
   ['Cộng trừ qua 10','➕',[['tinh',{kind:'c20q',topic:'Phép cộng (qua 10) trong phạm vi 20'},36],['tinh',{kind:'t20q',topic:'Phép trừ (qua 10) trong phạm vi 20'},36],['dienSo',{kind:'c20q'},72],['dienSo',{kind:'t20q'},72],['tinhDay',{max:20},160],['phepTinhDung',{max:20},130]]],
   ['Cộng trừ có nhớ','🧮',[['tinh',{kind:'c21n',topic:'Phép cộng (có nhớ) trong phạm vi 100'},200],['tinh',{kind:'c22n',topic:'Phép cộng (có nhớ) trong phạm vi 100'},260],['tinh',{kind:'t21n',topic:'Phép trừ (có nhớ) trong phạm vi 100'},200],['tinh',{kind:'t22n',topic:'Phép trừ (có nhớ) trong phạm vi 100'},260],['tinh',{kind:'c22',topic:'Ôn cộng, trừ không nhớ'},60],['tinh',{kind:'t22',topic:'Ôn cộng, trừ không nhớ'},60]]],
   ['Nhân chia','✖️',[['yNghiaNhan',{},160],['bangNhan',{t:[2]},20],['bangNhan',{t:[5]},20],['yNghiaChia',{},130],['bangChia',{t:[2]},10],['bangChia',{t:[5]},10],['tenGoiNhanChia',{},100]]],
   ['Số đến 1000','💯',[['tramChucDonVi',{},260],['docSo',{min:100,max:999},200],['vietSo',{min:100,max:999},200],['soSanh',{min:100,max:1000},200],['lonNhat',{min:100,max:999},120],['xepThuTu',{min:100,max:999},120],['lienTruocSau',{min:100,max:999},150],['tronChuc',{},30],['tronChuc',{tram:1},30],['doiHang',{},5],['vietTong',{},200]]],
   ['Cộng trừ trong 1000','🔣',[['tinh',{kind:'tt',topic:'Cộng, trừ số tròn trăm'},28],['tinh',{kind:'ttt',topic:'Cộng, trừ số tròn trăm'},36],['tinh',{kind:'c3',topic:'Phép cộng (không nhớ) trong phạm vi 1000'},200],['tinh',{kind:'c3n',topic:'Phép cộng (có nhớ) trong phạm vi 1000'},200],['tinh',{kind:'t3',topic:'Phép trừ (không nhớ) trong phạm vi 1000'},200],['tinh',{kind:'t3n',topic:'Phép trừ (có nhớ) trong phạm vi 1000'},200]]],
   ['Đo lường','⚖️',[['kg',{},150],['lit',{},100],['tinhDonVi',{u:'kg',kind:'c22n',topic:'Ki-lô-gam'},60],['tinhDonVi',{u:'l',kind:'t22n',topic:'Lít'},60],['doiDoDai',{},40],['chonDonVi',{},9],['tinhDonVi',{u:'dm',kind:'c22',topic:'Đề-xi-mét, mét, ki-lô-mét'},50],['tinhDonVi',{u:'m',kind:'t22n',topic:'Đề-xi-mét, mét, ki-lô-mét'},50],['tinhDonVi',{u:'km',kind:'c3',topic:'Đề-xi-mét, mét, ki-lô-mét'},50],['tien',{},40],['gioPhut',{},36],['doiGio',{},13],['lichThang',{},260],['soNgayThang',{},30],['ngayTuan',{},21]]],
   ['Hình học','📐',[['duong',{},40],['thangHang',{},160],['gapKhuc',{},200],['tuGiac',{},70],['khoi',{set:['cube','box','cyl','sph']},40],['doVatKhoi',{set:['cube','box','cyl','sph']},12]]],
   ['Toán có lời văn','📖',[['loiVan',{kind:'c20q'},100],['loiVan',{kind:'t20q'},100],['loiVan',{kind:'c22n'},120],['loiVan',{kind:'t22n'},120],['nhieuHonItHon',{},260],['loiVanNhanChia',{},200],['loiVan',{kind:'c3',lv:3},80],['loiVan',{kind:'t3',lv:3},80]]],
   ['Thống kê, xác suất','📊',[['kiemDem',{},260],['bieuDoTranh',{},200],['khaNang',{},150]]]
  ]}
};
