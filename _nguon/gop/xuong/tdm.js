// Bảng thử nghiệm và lời đáp AI là ví dụ mô phỏng cho học sinh tự kiểm tra.
window.OliStudio.add('tdm', [
  {
    id:'thu-cua-gau',
    title:'Rô-bốt đưa thư',
    skill:'Viết lệnh rõ vật, vị trí và thứ tự',
    base:4,
    story:'Có hai lá thư trên bàn, một xanh và một đỏ. Hộp thư của Gấu đang đóng. Nắp có tay cầm và tự đứng yên khi mở. Rô-bốt chỉ có một tay. Nó phải bỏ thư đỏ vào hộp rồi đóng nắp.',
    steps:[
      {type:'choice', q:'Rô-bốt phải làm gì trước để tay vẫn trống khi mở hộp?', items:['Mở nắp hộp','Cầm thư đỏ','Cầm thư xanh'],
        hint:'Nếu đang cầm thư, rô-bốt còn tay nào để nắm tay cầm không?', why:'Mở nắp khi tay trống, rồi thả tay cầm ra. Bây giờ rô-bốt mới có thể nhặt thư.'},
      {type:'order', q:'Nắp đã mở. Xếp các lệnh còn lại.', items:['Cầm thư đỏ','Thả thư vào hộp','Đóng nắp hộp'],
        hint:'Rô-bốt phải cầm thư trước khi thả. Khi nào nó lại rảnh tay?', why:'Cầm đúng thư, thả vào hộp rồi dùng bàn tay vừa rảnh để đóng nắp.'},
      {type:'choice', q:'Lần sau có hai thư đỏ, một to và một nhỏ. Lệnh nào chỉ đúng một lá thư?', items:['Cầm thư đỏ nhỏ','Cầm thư đỏ','Cầm một lá thư'],
        hint:'Cả hai lá thư cùng màu. Điều gì giúp em phân biệt chúng?', why:'Thêm kích thước giúp rô-bốt phân biệt hai lá thư cùng màu.'}
    ],
    task:'Đặt hai món đồ khác màu trước mặt. Nhờ một bạn làm rô-bốt và nói từng lệnh để bạn cất đúng một món.',
    check:['Lệnh nói rõ món đồ cần cầm.','Lệnh nói rõ chỗ đặt món đồ.']
  },
  {
    id:'nhac-truong',
    title:'Dàn nhạc tí hon',
    skill:'Tìm nhóm lệnh lặp và đếm số lần',
    base:7,
    story:'Trong một lượt, em vỗ tay, vỗ tay rồi gõ bàn. Nhạc trưởng muốn em chơi đúng 3 lượt liền nhau.',
    steps:[
      {type:'choice', q:'Thẻ nào ghi đủ một lượt nhạc theo đúng thứ tự?', items:['Vỗ · Vỗ · Gõ','Vỗ · Gõ · Vỗ','Vỗ · Gõ · Gõ'],
        hint:'Đếm xem mấy tiếng vỗ vang lên trước tiếng gõ đầu tiên.', why:'Mỗi lượt bắt đầu bằng hai tiếng vỗ liền nhau và kết thúc bằng một tiếng gõ.'},
      {type:'number', q:'Chơi đủ 3 lượt, em vỗ tay tất cả mấy lần?', answer:6, unit:'lần',
        hint:'Vẽ hai chấm cho mỗi lượt, chỉ đếm tiếng vỗ.', why:'Mỗi lượt có 2 tiếng vỗ. Ba lượt có 2 + 2 + 2 = 6 tiếng vỗ.'},
      {type:'match', q:'Sau mỗi tiếng gõ, em đã chơi xong một lượt. Ghép số tiếng gõ với số tiếng vỗ tay đã chơi.', items:[['1 tiếng gõ','2 tiếng vỗ'],['2 tiếng gõ','4 tiếng vỗ'],['4 tiếng gõ','8 tiếng vỗ']],
        hint:'Cứ một tiếng gõ lại đi cùng hai tiếng vỗ.', why:'Với 1 tiếng gõ, em có 2 tiếng vỗ. Thêm mỗi tiếng gõ, em lại tính thêm 2 tiếng vỗ.'}
    ],
    task:'Đổi đoạn nhạc thành một tiếng vỗ rồi hai tiếng gõ. Chơi hai lượt và nhờ người nghe đếm tiếng gõ.',
    check:['Em chơi đúng thứ tự cả hai lượt.','Em nghe được 4 tiếng gõ.']
  },
  {
    id:'xe-tra-sach',
    title:'Xe trả sách tự động',
    skill:'Dùng điều kiện theo thứ tự ưu tiên',
    base:13,
    story:'Xe kiểm tra từng cuốn. Nếu rách, xe đưa vào khay Sửa rồi dừng xét cuốn đó. Nếu còn nguyên và là truyện tranh, xe đưa lên kệ Tranh. Các cuốn còn lại lên kệ Chữ.',
    table:[['Cuốn','Tình trạng','Loại'],['A','Rách','Truyện tranh'],['B','Nguyên','Truyện tranh'],['C','Nguyên','Truyện chữ']],
    steps:[
      {type:'match', q:'Ghép mỗi cuốn với nơi xe cần đưa tới.', items:[['Cuốn A','Khay Sửa'],['Cuốn B','Kệ Tranh'],['Cuốn C','Kệ Chữ']],
        hint:'Kiểm tra tình trạng trước khi đọc cột loại sách.', why:'A bị rách nên dừng ở khay Sửa. B và C đều nguyên, lúc này loại sách mới quyết định kệ.'},
      {type:'choice', q:'Bạn đổi lệnh thành “Gặp truyện tranh thì đưa lên kệ Tranh ngay, sau đó mới xét các cuốn còn lại”. Cuốn nào trong bảng sẽ đi sai chỗ?', items:['Cuốn A','Cuốn B','Cuốn C'],
        hint:'Tìm cuốn vừa là truyện tranh vừa bị rách.', why:'Lệnh mới đưa A lên kệ Tranh trước khi kiểm tra vết rách. Thứ tự xét có thể làm thay đổi kết quả.'},
      {type:'multi', q:'Muốn thử xem xe có luôn ưu tiên sách rách dù là loại nào, em chọn hai cuốn thử nào?', items:['Truyện tranh bị rách','Truyện chữ bị rách','Truyện tranh còn nguyên','Truyện chữ còn nguyên'], count:2,
        hint:'Giữ nguyên tình trạng cần kiểm tra, chỉ thay đổi loại sách.', why:'Cả hai cuốn rách đều phải đến khay Sửa. Dùng hai loại khác nhau giúp phát hiện lỗi chỉ xảy ra với một loại.'}
    ],
    task:'Vẽ sơ đồ xe trả sách với hai câu hỏi “Sách rách không?” và “Đây là truyện tranh phải không?”. Thử đi theo sơ đồ với cuốn A và B.',
    check:['Nhánh sách rách đi thẳng tới khay Sửa.','Cuốn B đến đúng kệ Tranh.']
  },
  {
    id:'dem-hat',
    title:'Máy đếm quên mất gì?',
    skill:'Theo dõi hộp nhớ để tìm lệnh sai chỗ',
    base:16,
    story:'Máy cần đếm tổng số hạt đỏ trong 3 khay. Nhưng cứ bắt đầu một khay, máy lại đặt hộp nhớ về 0, sau đó cộng số hạt đỏ của khay ấy. Hết ba khay, máy hiện số trong hộp.',
    table:[['Khay theo thứ tự','Hạt đỏ'],['A','4'],['B','2'],['C','3']],
    steps:[
      {type:'number', q:'Với lệnh đang bị lỗi, màn hình cuối cùng hiện số nào?', answer:3, unit:'hạt',
        hint:'Khi vừa đến khay C, lệnh đầu tiên có giữ số đang nhớ không?', why:'Mỗi khay đều bắt đầu lại từ 0. Đến C, máy chỉ giữ 0 + 3 = 3 dù đã đếm cả A và B.'},
      {type:'order', q:'Xếp lại chương trình để máy cộng dồn đủ cả ba khay.', items:['Đặt hộp nhớ về 0 một lần','Lần lượt cộng số hạt đỏ của từng khay','Hiện kết quả cuối cùng'],
        hint:'Việc nào chỉ làm một lần trước khi bắt đầu đi qua các khay?', why:'Đặt hộp về 0 ở ngoài vòng lặp. Sau A, B, C số trong hộp lần lượt là 4, 6 và 9.'},
      {type:'choice', q:'Bộ thử nào làm máy lỗi và máy đúng hiện hai kết quả khác nhau?', items:['A có 2, B có 0, C có 0','A có 0, B có 0, C có 5','Cả ba khay đều có 0'],
        hint:'Máy lỗi chỉ giữ số cuối. Em cần một khay trước C có hạt đỏ.', why:'Với bộ 2, 0, 0 thì máy đúng hiện 2, máy lỗi hiện 0. Hai bộ kia đều cho kết quả giống nhau ở cả hai máy.'}
    ],
    task:'Dùng ba mẩu giấy làm ba khay. Chọn số hạt sao cho khay A hoặc B có ít nhất một hạt đỏ. Vẽ hai hàng ghi số sau mỗi khay của máy lỗi và máy đã đổi lệnh.',
    check:['Em ghi đủ ba số cho mỗi máy.','Em tìm được một khay mà hai hàng bắt đầu khác nhau.']
  },
  {
    id:'mau-hay-hinh',
    title:'Máy nhìn màu hay nhìn hình?',
    skill:'Dùng ví dụ đối chứng để thử cách phân loại',
    base:27,
    story:'Lớp dạy một máy mô phỏng phân biệt hình tròn và hình vuông. Lúc học, mọi hình tròn đều đỏ và mọi hình vuông đều xanh. Nhóm thử hai cách giải thích. Máy có thể gọi tên theo hình. Cũng có thể máy cứ thấy đỏ thì đoán tròn, thấy xanh thì đoán vuông.',
    table:[['Thẻ thử mới','Máy đoán'],['Tròn đỏ','Tròn'],['Vuông xanh','Vuông'],['Tròn xanh','Vuông'],['Vuông đỏ','Tròn']],
    steps:[
      {type:'multi', q:'Hai thẻ nào cho kết quả khác nhau khi đoán theo hình và khi đoán theo màu?', items:['Tròn xanh','Vuông đỏ','Tròn đỏ','Vuông xanh'], count:2,
        hint:'Che cột kết quả. Thử đoán một lần theo màu và một lần theo hình cho mỗi thẻ.', why:'Với tròn xanh, nhìn hình cho đáp án tròn, nhìn màu cho đáp án vuông. Với vuông đỏ thì ngược lại. Hai thẻ quen không phân biệt được hai giả thuyết.'},
      {type:'choice', q:'Kết luận nào vừa đủ với bằng chứng ở cả bốn dòng?', items:['Cách đoán theo màu khớp cả bốn kết quả.','Máy đã phân biệt đúng hình trong cả bốn lần.','Máy sẽ đoán mọi hình màu vàng là tròn.'],
        hint:'Kiểm tra từng kết quả bằng quy tắc đỏ và xanh. Bảng có thẻ vàng không?', why:'Cả hai thẻ đỏ được gọi là tròn, cả hai thẻ xanh được gọi là vuông. Kết quả ủng hộ giả thuyết theo màu trong lần thử này. Chưa có dữ liệu về màu vàng.'},
      {type:'match', q:'Ghép mỗi việc tiếp theo với mục đích phù hợp nhất.', items:[['Thêm hình tròn xanh vào bài dạy','Bổ sung mẫu còn thiếu'],['Giữ riêng một bộ thẻ mới','Thử sau khi dạy lại'],['So tên máy đoán với hình thật','Đếm kết quả đúng']],
        hint:'Tách việc chuẩn bị ví dụ, chuẩn bị bài kiểm tra và chấm bài.', why:'Cần nhiều màu cho từng hình khi dạy. Sau đó dùng thẻ khác để thử và so kết quả với tên hình thật, kể cả những trường hợp từng bị nhầm.'}
    ],
    task:'Vẽ bộ thẻ dạy gồm hai hình và hai màu, mỗi hình có đủ hai màu. Vẽ riêng một bộ thử với các hình to nhỏ khác nhau.',
    check:['Bộ dạy có đủ bốn cặp hình và màu.','Em giữ riêng thẻ thử và ghi tên hình đúng ở mặt sau.']
  },
  {
    id:'kiem-ban-tom-tat',
    title:'Bản tóm tắt bị lẫn cột',
    skill:'Kiểm từng ý trong lời đáp bằng dữ liệu gốc',
    base:34,
    story:'Đây là lời đáp AI giả lập về hội đổi sách. “Ba lớp mang đến 36 quyển, đã đổi 32 quyển. Lớp 4B đổi được nhiều nhất vì có quầy đẹp nhất.” Bảng dưới là sổ ghi của ban tổ chức. Mỗi quyển chỉ được tính một lần.',
    table:[['Lớp','Mang đến','Đã đổi'],['4A','12','10'],['4B','15','9'],['4C','9','8']],
    steps:[
      {type:'number', q:'Theo sổ gốc, ba lớp đã đổi tổng cộng bao nhiêu quyển?', answer:27, unit:'quyển',
        hint:'Đọc tiêu đề cột trước khi cộng. Bỏ qua các quyển chỉ mới được mang đến.', why:'Cột “Đã đổi” có 10 + 9 + 8 = 27. Tổng 36 là của cột “Mang đến”.'},
      {type:'match', q:'Ghép mỗi ý với nhận xét khi đối chiếu sổ gốc.', items:[['Mang đến 36 quyển','Đúng theo tổng cột'],['4B đổi nhiều nhất','Trái với số đã đổi'],['Quầy 4B đẹp nhất','Sổ không đánh giá']],
        hint:'Một ý cộng được, một ý so sánh được và một ý cần bằng chứng ngoài bảng.', why:'12 + 15 + 9 = 36. Lớp 4A đổi 10 quyển, nhiều hơn 4B với 9 quyển. Sổ chỉ có số sách, không chấm vẻ đẹp của quầy.'},
      {type:'multi', q:'Chọn hai câu có thể đưa vào bản tin mới chỉ dựa trên sổ gốc.', items:['Lớp 4B mang đến nhiều sách nhất.','Cả ba lớp còn 9 quyển chưa đổi.','Lớp 4A đổi nhiều sách nhất vì quầy ở gần cửa.','Lớp 4C còn 8 quyển chưa đổi.'], count:2,
        hint:'Tìm số lớn nhất trong cột đầu về sách. Lấy tổng mang đến trừ tổng đã đổi để tìm số còn lại.', why:'4B mang đến 15 quyển, cao nhất. Có 36 − 27 = 9 quyển chưa đổi. Riêng 4C còn 9 − 8 = 1. Sổ không nêu vị trí quầy hay nguyên nhân.'}
    ],
    task:'Viết lại bản tin hội sách trong hai câu. Dùng bút chì nối mỗi con số em viết với ô trong bảng hoặc phép tính kiểm tra.',
    check:['Em phân biệt số mang đến và số đã đổi.','Mỗi ý đều có căn cứ trong sổ hoặc phép tính.']
  }
]);
