window.OliStudio.add('khoa', [
  {
    id:'bo-suu-tap', title:'Những chiếc lá giấy', skill:'Phân nhóm theo một đặc điểm', base:3,
    story:'Hà làm bốn chiếc lá giấy để chơi trò tìm điểm giống nhau. Bạn ghi lại màu và dáng của từng lá.',
    table:[['Lá','Màu','Dáng'],['A','Xanh','Dài'],['B','Vàng','Tròn'],['C','Vàng','Dài'],['D','Xanh','Tròn']],
    steps:[
      {type:'multi', q:'Chọn hai lá để cho vào hộp có nhãn “lá dài”.',
        items:['Lá A','Lá C','Lá B','Lá D'], count:2,
        hint:'Che cột màu lại. Em chỉ cần đọc cột dáng lá.',
        why:'A và C đều dài. Tuy khác màu, cả hai vẫn vào cùng hộp vì nhãn hộp chỉ nói về dáng.'},
      {type:'choice', q:'Bây giờ Hà xếp theo màu. Lá nào sẽ ở cùng nhóm với lá C?',
        items:['Lá B','Lá A','Lá D'],
        hint:'Tìm màu của lá C và dò cột màu từ trên xuống.',
        why:'C và B cùng màu vàng. Khi đổi cách phân nhóm, bạn cùng nhóm của C cũng đổi.'},
      {type:'match', q:'So từng lá với lá A. Nối với điểm giống nhau về màu và dáng.',
        items:[['Lá B','Khác cả hai'],['Lá C','Chỉ cùng dáng'],['Lá D','Chỉ cùng màu']],
        hint:'Lá A xanh và dài. Với mỗi lá còn lại, hỏi lần lượt “Có xanh không?” và “Có dài không?”.',
        why:'B vàng và tròn nên khác A cả hai điểm. C dài như A nhưng màu vàng. D xanh như A nhưng tròn.'}
    ],
    task:'Vẽ bốn hình gồm hai hình tròn và hai hình vuông. Với mỗi dạng hình, tô một hình đỏ và một hình vàng. Dùng ngón tay khoanh từng nhóm.',
    check:['Em chỉ được hai nhóm theo màu.','Em đổi sang hai nhóm theo hình dạng.']
  },
  {
    id:'thuoc-mo', title:'Thước bị mờ vạch 0', skill:'Đo độ dài từ một vạch bất kì', base:7,
    story:'Thước dài 20 cm bị mờ vạch 0. Mai đặt thước thẳng dọc theo một dải giấy. Hai đầu giấy nằm đúng ở vạch 3 cm và vạch 9 cm.',
    steps:[
      {type:'choice', q:'Em sẽ đếm gì để tìm chiều dài dải giấy?',
        items:['Các khoảng 1 cm từ vạch 3 tới vạch 9','Tất cả các vạch từ 3 đến 9, kể cả hai đầu','Các số từ 1 đến 9'],
        hint:'Đặt một ngón tay ở vạch 3. Đến vạch 4 em đã đi được mấy khoảng?',
        why:'Từ 3 tới 4 là một khoảng dài 1 cm dù có hai vạch ở hai đầu. Đo độ dài là đếm các khoảng như vậy.'},
      {type:'number', q:'Dải giấy dài bao nhiêu xăng-ti-mét?',
        answer:6, unit:'cm',
        hint:'Bắt đầu từ 3, đếm số bước để tới 9. Mỗi bước dài 1 cm.',
        why:'Có 6 khoảng từ 3 đến 9. Em cũng có thể lấy vạch cuối trừ vạch đầu, được 9 − 3 = 6 cm.'},
      {type:'multi', q:'Mai dịch dải giấy dọc theo thước. Chọn hai cặp vạch có thể là hai đầu của chính dải giấy ấy.',
        items:['2 cm và 8 cm','5 cm và 11 cm','4 cm và 9 cm','3 cm và 10 cm'], count:2,
        hint:'Dịch đi thì cả hai đầu cùng dịch. Độ dài có đổi không?',
        why:'Cả 8 − 2 và 11 − 5 đều bằng 6. Hai cặp kia cách nhau 5 cm và 7 cm nên không vừa dải giấy.'}
    ],
    task:'Đo cạnh ngắn của một cục tẩy hai lần. Lần đầu đặt một đầu ở vạch 0, lần sau ở vạch 2 cm. Ghi cả hai số đo.',
    check:['Thước sát cạnh tẩy và mắt nhìn thẳng xuống.','Em trừ vạch đầu rồi so hai kết quả.']
  },
  {
    id:'duong-dua', title:'Đường đua xe đồ chơi', skill:'Thiết kế phép thử chỉ đổi một yếu tố', base:14,
    story:'Oli muốn biết khi đổi mặt đường thì quãng đường xe đồ chơi lăn sau khi rời dốc thay đổi ra sao. Lần đầu, xe đỏ xuống dốc cao rồi lăn trên vải. Xe xanh xuống dốc thấp rồi lăn trên bìa.',
    steps:[
      {type:'multi', q:'Ngoài mặt đường, câu chuyện còn nói rõ hai yếu tố nào thay đổi giữa hai lần thử?',
        items:['Chiếc xe được dùng','Độ cao của dốc','Đơn vị đo quãng đường','Số bánh của mỗi xe'], count:2,
        hint:'So hai câu kể chuyến đi của xe đỏ và xe xanh. Chỉ chọn điều được kể rõ.',
        why:'Nhóm đổi cả xe và độ cao của dốc. Vì vậy, nếu xe lăn xa hơn, nhóm khó biết riêng mặt đường góp phần thế nào.'},
      {type:'match', q:'Thiết kế lại phép thử. Nối từng yếu tố với việc nhóm cần làm.',
        items:[['Vải hoặc bìa','Thay đổi'],['Quãng đường xe lăn','Đo kết quả'],['Xe và độ cao dốc','Giữ nguyên']],
        hint:'Câu hỏi đang so sánh hai bề mặt. Kết quả nào có thể ghi bằng xăng-ti-mét?',
        why:'Chỉ thay mặt đường. Dùng cùng xe và cùng dốc, đo từ chân dốc tới nơi xe dừng bằng cùng một cách.'},
      {type:'choice', q:'Mỗi lượt đều dùng cùng xe và cùng dốc. Thả xe thế nào để so sánh công bằng?',
        items:['Thả từ cùng vạch, không đẩy xe.','Đẩy thêm một chút ở lượt chạy trên vải.','Đổi vạch xuất phát sau mỗi lượt.'],
        hint:'Tìm cách để xe khởi hành giống nhau ở mọi lượt.',
        why:'Cùng vạch thả và cùng cách buông tay giúp nhóm so sánh hai mặt đường. Đẩy thêm hoặc đổi vạch đưa một khác biệt mới vào phép thử.'}
    ],
    task:'Vẽ hai đường đua trên giấy. Đánh dấu nơi thả xe, chân dốc và đoạn đường cần đo trên mỗi hình.',
    check:['Em chỉ đổi vật liệu mặt đường sau dốc.','Hai hình có cùng mốc bắt đầu đo.']
  },
  {
    id:'hai-cay', title:'Cây cao nhất có lớn nhanh nhất?', skill:'Đọc bảng và so sánh mức tăng', base:20,
    story:'Trong trò chơi mô phỏng vườn cây, mỗi sáng nhóm ghi chiều cao hai cây tính từ gốc đến ngọn.',
    table:[['Ngày','Cây A (cm)','Cây B (cm)'],['Thứ Hai','8','4'],['Thứ Ba','9','7'],['Thứ Tư','10','9']],
    steps:[
      {type:'choice', q:'Sáng thứ Tư, cây nào cao hơn và hơn bao nhiêu?',
        items:['A cao hơn 1 cm','B cao hơn 1 cm','A cao hơn 4 cm'],
        hint:'Chỉ đọc hàng cuối. So hai số trong cùng hàng.',
        why:'Sáng thứ Tư, A cao 10 cm và B cao 9 cm. Chiều cao của hai cây chênh nhau 10 − 9 = 1 cm.'},
      {type:'number', q:'Từ sáng thứ Hai đến sáng thứ Tư, cây B cao thêm bao nhiêu?',
        answer:5, unit:'cm',
        hint:'Dò xuống cột B. Bớt đi chiều cao mà B đã có từ đầu.',
        why:'B tăng 9 − 4 = 5 cm. Có thể kiểm tra từng ngày, B tăng 3 cm rồi thêm 2 cm.'},
      {type:'multi', q:'Chọn hai câu có đủ bằng chứng trong bảng.',
        items:['A tăng tổng cộng 2 cm.','B tăng nhiều hơn A trong hai ngày.','B cao hơn A vào thứ Tư.','Sáng thứ Năm B sẽ cao hơn A.'], count:2,
        hint:'Tách riêng chiều cao cuối cùng và phần cao thêm. Bảng có số liệu của thứ Năm chưa?',
        why:'A tăng 10 − 8 = 2 cm, ít hơn mức tăng 5 cm của B. A vẫn cao hơn vào thứ Tư. Muốn biết thứ Năm, nhóm cần quan sát thêm.'}
    ],
    task:'Vẽ hai cột biểu diễn chiều cao sáng thứ Tư trên giấy ô vuông. Tô phần chiều cao đã có từ thứ Hai bằng màu khác với phần tăng thêm.',
    check:['Em dùng một ô cho mỗi xăng-ti-mét ở cả hai cột.','Cột A cao hơn nhưng phần tăng thêm của B dài hơn.']
  },
  {
    id:'may-bay', title:'Kỉ lục hay trung bình?', skill:'So sánh nhiều lượt thay vì chọn kỉ lục', base:17,
    story:'Trong một trò chơi mô phỏng, hai mẫu máy bay giấy được phóng từ cùng vạch, bằng cùng cách. Đội chọn mẫu nào có quãng bay trung bình xa hơn sau ba lượt.',
    table:[['Lượt','Mẫu A (m)','Mẫu B (m)'],['1','9','6'],['2','3','7'],['3','3','5']],
    steps:[
      {type:'choice', q:'Bạn Tí chỉ nhìn lượt đầu và chọn A. Điều gì còn thiếu để áp dụng đúng luật?',
        items:['Kết quả của hai lượt sau cho cả hai mẫu','Màu giấy của mẫu bay xa nhất','Chỉ kết quả lượt bay tốt nhất của B'],
        hint:'Đọc lại tiêu chí chọn mẫu. Một kỉ lục kể được bao nhiêu lượt bay?',
        why:'Luật tính trung bình cả ba lượt. Dù A bay tới 9 m ở lượt đầu, hai lượt còn lại vẫn góp phần vào kết quả.'},
      {type:'number', q:'Trung bình mỗi lượt, mẫu B bay xa bao nhiêu mét?',
        answer:6, unit:'m',
        hint:'Cộng cả ba quãng bay của B rồi chia đều cho số lượt.',
        why:'B bay tổng cộng 6 + 7 + 5 = 18 m. Quãng bay trung bình là 18 : 3 = 6 m.'},
      {type:'multi', q:'Chọn hai nhận xét đúng về lần thi này.',
        items:['B thắng theo luật, hơn trung bình 1 m mỗi lượt.','A có lượt bay xa nhất trong cả sáu lần.','Mẫu A thắng vì bay được 9 m.','Mọi lượt của B đều xa hơn mọi lượt của A.'], count:2,
        hint:'Tính trung bình của A rồi tìm riêng số lớn nhất trong bảng.',
        why:'A bay trung bình (9 + 3 + 3) : 3 = 5 m. B đạt 6 m nên thắng. Kỉ lục một lượt 9 m vẫn thuộc A.'}
    ],
    task:'Viết một tiêu đề nếu giải dành cho lượt bay xa nhất và một tiêu đề nếu giải dành cho trung bình cao nhất. Kèm số liệu cho từng tiêu đề.',
    check:['Tiêu đề kỉ lục ghi mẫu A và 9 m.','Tiêu đề trung bình ghi mẫu B và 6 m.']
  },
  {
    id:'cau-giay', title:'Bí mật của cầu giấy', skill:'Tìm yếu tố gây nhiễu và giới hạn kết luận', base:22,
    story:'Trong mô hình cầu giấy, hai bờ cách nhau như nhau. Các miếng ghép có cùng khối lượng và được đặt ở giữa cầu. Bảng ghi số miếng tối đa cầu đỡ được trước khi võng tới vạch đỏ.',
    table:[['Mẫu','Mặt cầu','Số miếng'],['A','1 tờ phẳng','4'],['B','2 tờ gấp nếp','12'],['C','1 tờ gấp nếp','9']],
    steps:[
      {type:'choice', q:'Giấy lấy từ cùng một tập. Vì sao chỉ so A với B chưa cho biết riêng tác dụng của nếp gấp?',
        items:['Cách gấp và số tờ đều thay đổi.','Các miếng ghép có cùng khối lượng.','Hai bờ cách nhau như nhau.'],
        hint:'Đọc cột mặt cầu. Ngoài hình dạng, hai mẫu còn khác nhau về điều gì?',
        why:'B vừa có nếp gấp vừa có thêm một tờ. Nếu chỉ nhìn A và B, ta chưa tách được hai thay đổi này.'},
      {type:'match', q:'Nối từng cặp với điều khác nhau về cách làm cầu.',
        items:[['A và C','Chỉ cách gấp'],['B và C','Chỉ số tờ'],['A và B','Cả hai yếu tố']],
        hint:'So số tờ trước, rồi so xem tờ giấy để phẳng hay gấp nếp.',
        why:'A và C đều dùng một tờ nên có thể so cách gấp. B và C cùng gấp nếp nên có thể so số tờ nếu gấp giống nhau.'},
      {type:'multi', q:'Chọn hai kết luận bám sát số đo, không nói quá bằng chứng.',
        items:['Trong lần thử này, C đỡ được nhiều hơn A 5 miếng.','Trong lần thử này, B đỡ được nhiều hơn C 3 miếng.','Gấp nếp luôn làm mọi cây cầu chịu được gấp ba.','Dùng gấp đôi số tờ thì số miếng tối đa cũng gấp đôi.'], count:2,
        hint:'So hiệu giữa các cặp. Một lần thử có cho phép dùng từ “luôn” không?',
        why:'C hơn A đúng 9 − 4 = 5 miếng. B hơn C đúng 12 − 9 = 3 miếng. Cần thử lại nhiều lần trước khi mở rộng kết luận.'}
    ],
    task:'Lập bảng trống để kiểm tra riêng tác dụng của nếp gấp qua ba lượt thử với mỗi mẫu. Viết điều em sẽ giữ giống nhau bên dưới bảng.',
    check:['Em chọn A và C, mỗi mẫu có ba ô ghi số miếng.','Em giữ cùng loại giấy, khoảng cách hai bờ và cách đặt miếng.']
  }
]);
