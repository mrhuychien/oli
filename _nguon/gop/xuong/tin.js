// Các mẩu tin, nhân vật và số liệu dưới đây đều là tình huống giả định.
window.OliStudio.add('tin', [
  {
    id:'goc-tranh',
    title:'Bức tranh nào đẹp nhất?',
    skill:'Tách điều đếm được khỏi lời nhận xét',
    base:2,
    story:'Trên tường lớp có 3 tranh mèo và 2 tranh cá. Na reo lên “Tranh mèo đẹp nhất!” Em giúp Na viết tin cho báo lớp nhé.',
    steps:[
      {type:'choice', q:'Na đang nói điều gì về tranh mèo?', items:['Điều Na thích','Số tranh đã treo','Điều cả lớp đã chọn'],
        hint:'Na khen tranh hay đếm tranh?', why:'“Đẹp nhất” là lời khen của Na. Bạn khác có thể thích tranh cá hơn.'},
      {type:'multi', q:'Chỉ cần nhìn và đếm, em kiểm tra được hai câu nào?', items:['Có 3 tranh mèo.','Có 5 bức tranh.','Tranh cá vui nhất.','Tranh mèo đáng yêu hơn.'], count:2,
        hint:'Thử chỉ tay vào từng tranh. Khi đếm xong, em biết những gì?', why:'Em đếm được 3 tranh mèo và 2 tranh cá, tất cả là 5 tranh. Đếm tranh không cho biết tranh nào vui hơn.'},
      {type:'choice', q:'Câu nào vừa đúng số tranh cá vừa cho biết ai khen tranh mèo?', items:['Có 2 tranh cá. Na khen tranh mèo đẹp nhất.','Có 2 tranh cá. Cả lớp khen tranh mèo đẹp nhất.','Có 3 tranh cá. Na khen tranh mèo đẹp nhất.'],
        hint:'Kiểm tra hai chỗ trong mỗi câu. Mấy tranh cá? Ai lên tiếng?', why:'Có 2 tranh cá và ta chỉ nghe Na khen. Ghi tên Na giúp bạn đọc biết đó là ý kiến của ai.'}
    ],
    task:'Chọn vài đồ vật trên bàn. Nói một câu đếm đồ vật rồi nói em thích món nào.',
    check:['Em đếm lại được số đồ vật.','Em dùng “mình thích” khi nêu ý kiến.']
  },
  {
    id:'ba-manh-giay',
    title:'Ba mảnh giấy ở hội sách',
    skill:'Nhận ra lời mời mua hàng',
    base:4,
    story:'Oli nhặt được ba mảnh giấy ở hội sách. Một mảnh báo giờ mở cửa, một mảnh rủ mua đồ, một mảnh kể chuyện.',
    table:[['Mảnh','Lời trên giấy'],['A','Hội sách mở cửa lúc 8 giờ.'],['B','Mua 2 bút, tặng 1 nhãn vở!'],['C','Bút chì cưỡi mây đi học.']],
    steps:[
      {type:'match', q:'Ghép mỗi mảnh với điều người viết muốn làm.', items:[['Mảnh A','Báo giờ'],['Mảnh B','Mời mua'],['Mảnh C','Kể chuyện']],
        hint:'Tìm giờ giấc, món quà và việc chỉ có trong tưởng tượng.', why:'A ghi giờ mở cửa. B đưa ra quà tặng để mời mua bút. C kể chuyện chiếc bút biết cưỡi mây.'},
      {type:'choice', q:'Theo mảnh B, muốn nhận nhãn vở, em cần làm gì?', items:['Mua 2 bút','Mua 1 bút','Đến lúc 8 giờ'],
        hint:'Đọc phần đứng trước chữ “tặng”.', why:'Mảnh B đặt điều kiện mua 2 bút. Mốc 8 giờ ở mảnh A chỉ nói về giờ mở cửa.'},
      {type:'multi', q:'Hai mảnh mới nào cũng mời em mua hàng?', items:['Mua vở hôm nay, tặng bút!','Hãy mua ngay bộ màu này!','Giờ kể chuyện bắt đầu lúc 9 giờ.','Quyển vở mọc cánh bay lên.'], count:2,
        hint:'Lời mời mua có thể có quà hoặc chỉ giục em chọn món đồ.', why:'Người viết hai lời mời đều muốn em mua đồ. Quà tặng chỉ là một cách làm cho lời mời hấp dẫn hơn.'}
    ],
    task:'Vẽ hai tấm biển cho một quầy sách tưởng tượng. Một biển báo giờ và một biển mời mua.',
    check:['Biển báo giờ có giờ cụ thể.','Biển mời mua nói rõ món hàng.']
  },
  {
    id:'lich-doi-san',
    title:'Sân cũ hay sân mới?',
    skill:'Đối chiếu ngày đăng và lịch được thay',
    base:6,
    story:'Đội bóng lớp 3A có một buổi tập ngày 12/4. Thầy phụ trách gửi hai phiếu. Một bạn chuyển lại ảnh phiếu cũ trong nhóm lớp. Em cần báo đúng giờ và sân tập.',
    table:[['Ngày gửi','Người gửi','Nội dung'],['8/4','Thầy','15 giờ, sân A'],['10/4','Thầy','Đổi sang 16 giờ, sân B'],['11/4','Bạn','Ảnh phiếu ngày 8/4']],
    steps:[
      {type:'choice', q:'Ảnh gửi ngày 11/4 chứa thông tin gốc từ ngày nào?', items:['8/4','10/4','11/4','12/4'],
        hint:'Tách ngày bạn bấm gửi khỏi ngày ghi trên phiếu.', why:'Bạn gửi ảnh vào ngày 11/4, còn thầy viết phiếu trong ảnh ngày 8/4. Việc gửi lại không làm nội dung mới hơn.'},
      {type:'multi', q:'Chọn hai chi tiết thầy đã thay đổi trong phiếu ngày 10/4.', items:['Giờ tập từ 15 giờ sang 16 giờ','Địa điểm từ sân A sang sân B','Ngày tập từ 8/4 sang 10/4','Lớp tập từ 3A sang 3B'], count:2,
        hint:'Đặt hai dòng của thầy cạnh nhau. Ngày gửi phiếu có phải ngày tập không?', why:'Phiếu điều chỉnh thay cả giờ và sân. Hai phiếu cùng nói đến một buổi tập của lớp 3A ngày 12/4.'},
      {type:'choice', q:'Tin nhắn nào ghi đúng lịch mới nhất, đủ ngày tập, giờ, sân và nguồn để bạn kiểm tra?', items:['Ngày 12/4, tập lúc 16 giờ ở sân B theo phiếu thầy gửi ngày 10/4.','Ngày 12/4, tập lúc 15 giờ ở sân A theo ảnh gửi ngày 11/4.','Theo phiếu ngày 10/4, chúng mình tập lúc 16 giờ ở sân B.'],
        hint:'Tin đúng còn cần ghi ngày diễn ra buổi tập để bạn không phải đoán.', why:'Ghi cả ngày tập lẫn ngày thầy điều chỉnh giúp bạn phân biệt sự kiện với thời điểm nhận tin.'}
    ],
    task:'Viết hai phiếu hẹn đọc sách có cùng ngày hẹn. Trên phiếu thứ hai, đổi một chi tiết rồi nhờ bạn đọc lịch mới.',
    check:['Mỗi phiếu có ngày viết và ngày hẹn.','Phiếu mới chỉ rõ chi tiết thay đổi.']
  },
  {
    id:'dau-vet-loi-ke',
    title:'Bốn lời kể, mấy nguồn?',
    skill:'Lần về nguồn gốc của thông tin',
    base:7,
    story:'Báo lớp cần kiểm tra tin “Hôm nay lớp nhận 12 quyển truyện”. Mỗi bạn ghi rõ mình biết con số này từ đâu.',
    table:[['Bạn','Cách biết'],['An','Tự đếm được 12 quyển'],['Bình','Nghe An kể'],['Chi','Chép tin của Bình'],['Duy','Tự đếm riêng được 12 quyển']],
    steps:[
      {type:'order', q:'Xếp đường đi của tin từ người đếm đầu tiên trong nhóm ba bạn đến người chép lại.', items:['An đếm sách','Bình nghe kể','Chi chép tin'],
        hint:'Bắt đầu từ người mà Bình đã nghe kể.', why:'Chi chép từ Bình, còn Bình nghe từ An. Cả ba lời kể cùng bắt nguồn từ lần đếm của An.'},
      {type:'number', q:'Trong cả bảng có bao nhiêu lần đếm độc lập được ghi lại?', answer:2, unit:'lần',
        hint:'Chỉ tính những bạn tự đếm sách, kể cả bạn ngoài chuỗi vừa xếp.', why:'An và Duy mỗi bạn tự đếm một lần. Bình và Chi truyền lại kết quả của An.'},
      {type:'choice', q:'Nếu Duy đếm được 11 thay vì 12, ban biên tập nên làm gì trước khi đăng số sách?', items:['Đếm lại cùng nhau, kiểm tra từng quyển rồi mới đăng.','Chọn 12 vì ba bạn nhắc đến số này.','Chọn 11 vì Duy có một nguồn riêng.'],
        hint:'Hai lần đếm khác nhau. Có cách nào kiểm tra trực tiếp những quyển sách không?', why:'Đếm lại giúp tìm quyển bị sót hoặc bị đếm hai lần. Ba lời kể từ cùng một nguồn chưa đủ để bác kết quả khác.'}
    ],
    task:'Vẽ đường truyền của bốn lời kể bằng mũi tên. Khoanh hai bạn đã tự kiểm tra sách.',
    check:['Có mũi tên từ An đến Bình và từ Bình đến Chi.','Em khoanh An và Duy.']
  },
  {
    id:'khung-anh',
    title:'Ngoài khung ảnh có gì?',
    skill:'Kiểm tra phần ảnh bị cắt và chú thích',
    base:9,
    story:'Một mẩu tin đăng ảnh chỉ chụp phần bên trái của hội trường kèm dòng “Buổi diễn chỉ có 3 khán giả!” Em tìm được ảnh toàn cảnh đúng khoảnh khắc ấy. Mọi khán giả đều ngồi, mỗi người một ghế.',
    table:[['Vùng trong ảnh gốc','Ghế có người','Ghế trống'],['Trái','3','5'],['Giữa','4','1'],['Phải','3','1']],
    steps:[
      {type:'number', q:'Tổng cộng bao nhiêu ghế nằm ngoài khung ảnh đã đăng, kể cả ghế trống?', answer:9, unit:'ghế',
        hint:'Phần giữa và phần bên phải đều bị cắt. Mỗi phần có hai loại ghế.', why:'Phần giữa có 4 + 1 = 5 ghế, bên phải có 3 + 1 = 4 ghế. Khung ảnh hẹp bỏ mất 9 ghế.'},
      {type:'multi', q:'Ảnh gốc và bảng đếm cùng ủng hộ hai nhận định nào?', items:['Có 10 khán giả tại thời điểm chụp.','Có 7 khán giả nằm ngoài ảnh đã đăng.','Có 9 khán giả nằm ngoài ảnh đã đăng.','Buổi diễn chỉ bán được 10 vé.'], count:2,
        hint:'Đếm người bằng cột “Ghế có người”. Ảnh có ghi số vé bán ra không?', why:'Ba vùng có 3 + 4 + 3 = 10 người, trong đó 4 + 3 = 7 người bị cắt khỏi ảnh. Ảnh không cho biết số vé đã bán.'},
      {type:'choice', q:'Nếu giữ nguyên ảnh hẹp, chú thích nào mô tả đúng phạm vi ảnh và nêu được bằng chứng bổ sung?', items:['Ảnh góc trái có 3 người. Cùng lúc, ảnh toàn cảnh cho thấy 10 khán giả.','Lúc đầu có 3 người, sau đó 7 người nữa mới vào.','Buổi diễn có đúng 10 khán giả từ đầu đến cuối.'],
        hint:'Hai bức hình cho em biết bao nhiêu thời điểm khác nhau?', why:'Hai khung hình cùng một thời điểm. Ta biết khác biệt do phần ảnh được chọn, chưa biết khán giả đến hay về lúc nào.'}
    ],
    task:'Vẽ một đám đông nhỏ trên giấy. Lấy tờ khác che một phần tranh rồi viết chú thích cho khung hẹp và toàn cảnh.',
    check:['Mỗi chú thích nêu rõ phần tranh được đếm.','Tổng số người bằng số nhìn thấy cộng số bị che.']
  },
  {
    id:'tham-do',
    title:'Cả trường mê cờ vua?',
    skill:'Nhận ra kết luận vượt quá mẫu khảo sát',
    base:8,
    story:'Báo trường đặt tiêu đề “Cứ 10 bạn thì 9 bạn thích cờ vua nhất!” Phóng viên chỉ hỏi 10 bạn tại bàn cờ. Sau đó, nhóm hỏi riêng 10 bạn khác tại bàn vẽ. Mỗi bạn chỉ chọn một hoạt động yêu thích nhất.',
    table:[['Nơi hỏi','Chọn cờ vua','Chọn hoạt động khác'],['Bàn cờ','9','1'],['Bàn vẽ','3','7']],
    steps:[
      {type:'choice', q:'Vì sao nhóm đầu chưa đủ để kết luận cho toàn trường?', items:['Các bạn được hỏi đều ở bàn cờ nên có thể đặc biệt thích chơi cờ.','Tỉ lệ 9 trên 10 không thể xảy ra trong nhóm nhỏ.','Chỉ cần bỏ chữ “nhất” thì kết quả đại diện cho cả trường.'],
        hint:'Hãy hình dung một bạn đang chơi ở khu khác. Bạn ấy có cơ hội được hỏi trong lượt đầu không?', why:'Chọn người ở một bàn có thể bỏ sót nhiều sở thích khác. Kết quả đầu mô tả đúng mười bạn được hỏi ở bàn cờ.'},
      {type:'number', q:'Gộp hai nhóm lại, có bao nhiêu bạn chọn cờ vua là hoạt động thích nhất?', answer:12, unit:'bạn',
        hint:'Hai nhóm không trùng người. Cộng hai số ở cùng cột chọn cờ vua.', why:'Có 9 + 3 = 12 bạn chọn cờ vua trong 20 bạn đã hỏi. Đó là kết quả của hai nhóm này.'},
      {type:'multi', q:'Chọn hai việc giúp bản tin chính xác hơn khi đăng kết quả và chuẩn bị lần khảo sát sau.', items:['Ghi “12 trong 20 bạn được hỏi ở bàn cờ và bàn vẽ chọn cờ vua”.','Lần sau bốc thăm từ danh sách học sinh toàn trường để mời trả lời.','Ghi “Cứ 20 bạn toàn trường thì 12 bạn mê cờ vua nhất”.','Chỉ hỏi thêm các thành viên câu lạc bộ cờ để số phiếu nhiều hơn.'], count:2,
        hint:'Một việc cần nêu rõ nhóm đã trả lời. Việc còn lại cần cho học sinh ở các khu khác cơ hội được chọn.', why:'Tiêu đề rõ phạm vi giúp người đọc hiểu con số. Bốc thăm toàn trường mở cơ hội được hỏi cho cả những bạn không tới hai bàn.'}
    ],
    task:'Soạn một câu hỏi về sở thích đọc sách và một tiêu đề có chỗ trống cho kết quả khảo sát. Nói cách chọn người để hỏi.',
    check:['Tiêu đề có số người chọn và tổng số người trả lời.','Cách chọn có thể mời cả bạn ít đến thư viện.']
  }
]);
