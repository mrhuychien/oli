window.OliStudio.add('duan', [
  {
    id:'tiec-sao', title:'Tiệc sao của Gấu', skill:'Viết thiệp mời và chia đều phần quà', base:8,
    story:'Gấu mời Thỏ, Sóc và Mèo đến góc đồ chơi lúc 3 giờ chiều thứ Bảy. Gấu có 6 ngôi sao giấy để tặng đều cho ba bạn khách.',
    steps:[
      {type:'choice', q:'Thiệp nào cho Thỏ biết đủ ngày, giờ và nơi đến như Gấu đã hẹn?', items:['Mời Thỏ tới góc đồ chơi lúc 3 giờ chiều thứ Bảy.','Mời Thỏ tới góc đồ chơi chiều thứ Bảy.','Mời Thỏ tới bàn học lúc 3 giờ chiều thứ Bảy.'],
        hint:'Dùng ba ngón tay để đếm xem thiệp ghi đúng ngày nào, mấy giờ và ở đâu chưa.', why:'Thỏ cần biết đi đâu và đến lúc nào. Chỉ ghi “chiều thứ Bảy” thì Thỏ chưa biết mấy giờ.'},
      {type:'number', q:'Mỗi bạn khách được mấy ngôi sao nếu Gấu chia đều hết 6 ngôi sao?', answer:2, unit:'ngôi sao',
        hint:'Vẽ ba cái đĩa. Mỗi lượt, đặt một sao vào mỗi đĩa cho đến khi hết.', why:'Sau hai lượt, mỗi bạn có 2 ngôi sao. Cả ba bạn có 2 + 2 + 2 = 6 ngôi sao.'},
      {type:'match', q:'Ghép từng việc với thời điểm Gấu làm.', items:[['Gửi thiệp mời','Trước bữa tiệc'],['Chào khách tới','Lúc đón bạn'],['Vẫy tay tạm biệt','Khi khách ra về']],
        hint:'Bạn cần nhận thiệp lúc nào để biết đường tới tiệc?', why:'Thiệp giúp khách đến đúng chỗ. Lời chào đón và cái vẫy tay tạm biệt giúp bữa tiệc có mở đầu và kết thúc.'}
    ],
    task:'Vẽ một tấm thiệp mời Sóc đến tiệc. Ở mặt sau, vẽ ba đĩa sao dành cho ba bạn.',
    check:['Thiệp ghi đúng ngày, giờ và góc đồ chơi.','Mỗi đĩa có 2 sao và cả ba đĩa có 6 sao.']
  },
  {
    id:'tau-vo-hop', title:'Tàu đến ga Cầu Vồng', skill:'Vẽ bản mẫu và kiểm tra theo yêu cầu', base:11,
    story:'Em thiết kế tàu đồ chơi trên giấy. Một hộp dài làm đầu tàu. Hai hộp vuông làm hai toa. Mỗi toa cần hai cửa sổ. Đầu tàu chỉ vẽ ngôi sao.',
    steps:[
      {type:'match', q:'Ghép từng chi tiết với đúng chỗ trên bản vẽ.', items:[['Hộp dài','Đầu tàu'],['Hai hộp vuông','Hai toa sau'],['Ngôi sao','Dấu trang trí']],
        hint:'Tìm bộ phận nào được vẽ hai lần rồi nhìn lại hình dáng của nó.', why:'Vẽ hộp dài ở đầu, theo sau là hai hộp vuông. Gắn dấu sao vào đầu tàu giúp người xem nhận ra chiều tàu chạy.'},
      {type:'number', q:'Em cần vẽ tất cả bao nhiêu cửa sổ?', answer:4, unit:'cửa sổ',
        hint:'Đếm riêng cửa sổ trên hai toa sau. Đầu tàu đã có dấu sao.', why:'Hai toa, mỗi toa 2 cửa sổ. Tất cả là 2 + 2 = 4 cửa sổ.'},
      {type:'choice', q:'Bạn vẽ toa thứ nhất 3 cửa, toa thứ hai 1 cửa. Sửa cách nào để đúng mẫu?', items:['Chuyển 1 cửa từ toa thứ nhất sang toa thứ hai.','Giữ nguyên vì đã đủ 4 cửa.','Vẽ thêm 1 cửa vào cả hai toa.'],
        hint:'Che từng toa một và xem toa còn lại đã có đúng hai cửa chưa.', why:'3 − 1 = 2 và 1 + 1 = 2. Đủ tổng số cửa vẫn cần xem từng toa đã đúng mẫu chưa.'}
    ],
    task:'Vẽ đoàn tàu bằng ba hình hộp. Nhờ người khác tìm đầu tàu và kiểm tra số cửa trên từng toa.',
    check:['Đầu tàu dài, có sao và không có cửa sổ.','Cả hai toa vuông đều có đúng 2 cửa sổ.']
  },
  {
    id:'phieu-that-lac', title:'Lá phiếu bị sót', skill:'Kiểm tra dữ liệu trước khi vẽ biểu đồ', base:13,
    story:'Có 20 bạn chọn truyện cho góc đọc, mỗi bạn một phiếu. Nhóm ghi đúng các phiếu, chỉ sót một phiếu chọn truyện khoa học.',
    table:[['Thể loại','Phiếu đã nhập'],['Cổ tích','8'],['Khoa học','7'],['Hài','4']],
    steps:[
      {type:'number', q:'Trước khi thêm phiếu bị sót, bảng đã ghi nhận bao nhiêu phiếu?', answer:19, unit:'phiếu',
        hint:'Cộng ba dòng trong bảng. Đừng thêm phiếu tìm thấy lúc này.', why:'8 + 7 + 4 = 19. Đối chiếu với 20 người tham gia, nhóm phát hiện bảng còn thiếu một phiếu.'},
      {type:'choice', q:'Mỗi ô trên biểu đồ ứng với một phiếu. Sau khi sửa, ba cột Cổ tích, Khoa học, Hài cao lần lượt bao nhiêu ô?', items:['8, 8, 4','9, 7, 4','8, 7, 5'],
        hint:'Phiếu bị sót thuộc thể loại nào? Chỉ cột đó cần cao thêm một ô.', why:'Cột Khoa học tăng từ 7 lên 8. Hai cột khác giữ nguyên. Ba cột cộng lại đủ 20 ô.'},
      {type:'multi', q:'Chọn hai dòng chú thích chính xác cho biểu đồ đã sửa.', count:2, items:['Cổ tích và Khoa học cùng dẫn đầu.','Số phiếu Hài bằng một nửa số phiếu Cổ tích.','Khoa học kém Cổ tích một phiếu.','Hơn nửa lớp chọn Cổ tích.'],
        hint:'So hai cột cao nhất với nhau rồi so cột thấp nhất với một trong hai cột đó.', why:'Cổ tích và Khoa học đều có 8 phiếu. Hài có 4, bằng một nửa của 8. Một nửa lớp là 10 bạn.'}
    ],
    task:'Kẻ biểu đồ cột trên giấy ô vuông. Ghi tên biểu đồ, tên thể loại, số phiếu và một câu nhận xét dưới hình.',
    check:['Ba cột bắt đầu cùng một hàng, cao 8, 8 và 4 ô.','Em ghi rõ mỗi ô là một phiếu và có câu nhận xét đúng.']
  },
  {
    id:'bao-tuong', title:'Trang báo vừa khít', skill:'Dàn trang theo diện tích và ý kiến bạn đọc', base:15,
    story:'Tờ báo là hình chữ nhật rộng 6 ô, cao 5 ô. Phần tên báo dùng trọn hàng đầu. Tranh chiếm một hình vuông 3 ô × 3 ô ở góc dưới bên trái. Các ô còn lại để viết tin.',
    steps:[
      {type:'number', q:'Sau khi dành chỗ cho tên báo và tranh, em còn bao nhiêu ô viết tin?', answer:15, unit:'ô',
        hint:'Tính số ô của cả trang rồi trừ số ô của hàng đầu và của hình vuông.', why:'Cả trang có 6 × 5 = 30 ô. Tên báo chiếm 6 ô, tranh chiếm 9 ô. Còn 30 − 6 − 9 = 15 ô.'},
      {type:'multi', q:'Mỗi dòng tin phải nằm trên một hàng và các ô của dòng phải liền nhau. Dòng nào đặt vừa?', count:2, items:['Dòng 6 ô ở hàng thứ hai từ trên xuống.','Dòng 3 ô bên phải tranh ở hàng cuối.','Dòng 4 ô bên phải tranh ở hàng cuối.','Dòng 5 ô ở hàng đầu tiên.'],
        hint:'Đánh số hàng từ 1 đến 5. Tranh nằm ở ba hàng cuối. Em thử đếm các ô trống trên từng hàng.', why:'Hàng thứ hai còn trọn 6 ô. Ba hàng dưới mỗi hàng còn 3 ô sát nhau bên phải. Hàng đầu đã dành cho tên báo.'},
      {type:'order', q:'Nhóm muốn sửa trang theo lời bạn đọc trước khi chép bản đẹp. Xếp các việc theo thứ tự.', items:['Vẽ bản nháp có tên báo, tranh và tin.','Mời bạn đọc bản nháp và chỉ chỗ chữ khó nhìn.','Sửa chỗ bạn vừa chỉ trên bản nháp.','Chép bản đẹp theo bản vừa sửa.'],
        hint:'Để sửa theo lời bạn, em phải có bản nào cho bạn xem trước?', why:'Thử bố cục trên bản nháp giúp nhóm biết chỗ nào cần đổi trước khi dành công chép bản đẹp.'}
    ],
    task:'Kẻ trang báo 6 × 5 ô. Vẽ tên báo, một bức tranh và viết một mẩu tin. Mời bạn chỉ chỗ khó đọc rồi chỉnh lại.',
    check:['Tranh và tên báo nằm đúng vị trí, phần tin có 15 ô.','Em chỉ được một chi tiết đã chỉnh sau khi nghe góp ý.']
  },
  {
    id:'cau-giay', title:'Kỉ lục hay ổn định?', skill:'Đổi tiêu chí, so sánh lại kết quả thử', base:19,
    story:'Hai cầu dùng cùng khổ và loại giấy, hai trụ cách nhau như nhau. Bảng ghi số khối giống nhau mỗi cầu đỡ được trước khi sập. Giải đầu trao cho cầu có số khối trung bình cao nhất.',
    table:[['Lần thử','Cầu A','Cầu B'],['1','6','9'],['2','12','9'],['3','12','9']],
    steps:[
      {type:'number', q:'Trung bình mỗi lần thử, cầu A đỡ được bao nhiêu khối?', answer:10, unit:'khối',
        hint:'Cộng cả ba kết quả, kể cả lần thấp nhất, rồi chia cho số lần thử.', why:'(6 + 12 + 12) chia 3 được 10. Cầu B trung bình được 9, nên cầu A dẫn đầu theo cách chấm ban đầu.'},
      {type:'choice', q:'Nếu giải mới yêu cầu lần nào cũng đỡ được ít nhất 8 khối, cầu nào đạt theo bảng?', items:['Chỉ cầu B.','Chỉ cầu A.','Cả hai cầu.'],
        hint:'Lần nào cũng đạt nghĩa là em cần nhìn cả kết quả thấp nhất của mỗi cầu.', why:'Cầu A có một lần chỉ đỡ 6 khối. Cầu B cả ba lần đều đỡ 9 khối. Điểm trung bình cao chưa cho biết từng lần có đạt mốc hay không.'},
      {type:'multi', q:'Nhóm muốn kiểm tra riêng tác dụng của kiểu gấp mới. Hai việc nào giúp so sánh công bằng với kiểu cũ?', count:2,
        items:['Dùng giấy cùng loại, cùng khổ và giữ nguyên khoảng cách hai trụ.','Thử mỗi kiểu ba lần, đặt từng khối giống nhau ở cùng vị trí.','Chỉ kê hai trụ của cầu mới gần nhau hơn.','Ghi ba lần của cầu cũ nhưng chỉ lấy lần tốt nhất của cầu mới.'],
        hint:'Ngoài kiểu gấp, điều gì còn có thể thay đổi sức đỡ hoặc cách tính kết quả?', why:'Giữ các điều kiện khác như nhau và ghi kết quả theo cùng một cách giúp nhóm tập trung vào điểm khác biệt là kiểu gấp.'}
    ],
    task:'Làm tấm thẻ báo cáo hai mặt. Một mặt trao giải trung bình cao nhất, mặt kia trao giải đạt mốc trong mọi lần thử. Dẫn số liệu cho từng mặt.',
    check:['Mặt đầu so sánh trung bình 10 và 9 khối.','Mặt sau nêu mốc 8 khối và lần cầu A chỉ đỡ 6 khối.']
  },
  {
    id:'dao-mau', title:'Nửa ngày ở đảo Màu', skill:'Thiết kế lịch trình và thử khi có thay đổi', base:21,
    story:'Trên đảo Màu tưởng tượng, đoàn đi từ 8 giờ và về bến chậm nhất 10 giờ. Ngoài ba chặng đi trong bảng, đoàn ở xưởng gốm 35 phút và vườn chim 30 phút, không phải chờ.',
    table:[['Chặng','Thời gian đi'],['Bến → Xưởng','15 phút'],['Xưởng → Vườn','10 phút'],['Vườn → Bến','20 phút']],
    steps:[
      {type:'number', q:'Khi về bến theo lịch ban đầu, đoàn còn dư bao nhiêu phút trước 10 giờ?', answer:10, unit:'phút',
        hint:'Hai giờ có 120 phút. Tính riêng thời gian đi đường và thời gian tham quan rồi cộng lại.', why:'Đi đường hết 15 + 10 + 20 = 45 phút. Tham quan hết 35 + 30 = 65 phút. Tổng là 110 phút, dư 10 phút.'},
      {type:'match', q:'Đối chiếu các mốc của tờ gấp với đồng hồ theo lịch ban đầu.', items:[['Đến xưởng','8 giờ 15'],['Rời xưởng','8 giờ 50'],['Đến vườn','9 giờ'],['Về bến','9 giờ 50']],
        hint:'Bắt đầu lúc 8 giờ. Cộng lần lượt thời gian đi, thời gian ở mỗi nơi, rồi thời gian đi tiếp.', why:'Đoàn đến vườn lúc 9 giờ, ở lại 30 phút rồi đi 20 phút. Vậy đoàn về bến lúc 9 giờ 50.'},
      {type:'choice', q:'Đoàn đi muộn 20 phút. Chỉ được đổi thời gian ở vườn. Phương án nào giúp đoàn về đúng 10 giờ?', items:['Ở vườn 20 phút.','Ở vườn 10 phút.','Vẫn ở vườn 30 phút.'],
        hint:'Giờ xuất phát muộn 20 phút, nhưng lịch cũ vẫn còn một phần thời gian dư. Tính xem cần rút bao nhiêu phút nữa.', why:'Xuất phát lúc 8 giờ 20, đoàn còn 100 phút. Trừ 45 phút đi đường và 35 phút ở xưởng, vườn chim còn 20 phút. Đoàn về vừa đúng 10 giờ.'}
    ],
    task:'Làm tờ gấp hai mặt cho đảo Màu. Mặt trước vẽ tuyến có mũi tên. Mặt sau ghi lịch ban đầu và lịch khi khởi hành muộn 20 phút.',
    check:['Ba mũi tên nối đủ các điểm và quay về bến.','Hai lịch ghi đúng giờ về bến là 9 giờ 50 và 10 giờ.']
  }
]);
