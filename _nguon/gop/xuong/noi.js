window.OliStudio.add('noi', [
  {
    id:'tim-hop-but', title:'Chiếc hộp nào của Mít?', skill:'Chọn chi tiết giúp người nghe nhận ra đồ', base:16,
    story:'Mít để quên hộp bút màu vàng, có hình con cá. Cô đang cầm ba hộp và nhờ Mít tả lại.',
    table:[['Hộp','Màu','Hình'],['A','Vàng','Cá'],['B','Vàng','Mèo'],['C','Xanh','Cá']],
    steps:[
      {type:'choice', q:'Nếu Mít chỉ nói “Hộp của em màu vàng”, cô còn phải chọn giữa hai hộp nào?', items:['A và B','A và C','B và C'],
        hint:'Tạm che cột hình. Nhìn riêng cột màu.', why:'A và B đều màu vàng. Cô cần nghe thêm một chi tiết để chọn đúng.'},
      {type:'multi', q:'Ghép hai mẩu lời nào để tả đúng hộp của Mít?', items:['Màu vàng','Có hình cá','Màu xanh','Có hình mèo'], count:2,
        hint:'Tìm màu và hình Mít nhớ, mỗi loại một mẩu.', why:'“Hộp của em màu vàng, có hình con cá ạ.” Chỉ hộp A có cả hai dấu hiệu.'},
      {type:'choice', q:'Giờ đến lượt bạn có hộp C. Câu nào giúp cô tìm đúng hộp mà không cần đọc tên chữ cái?', items:['Hộp của em màu xanh, có hình cá ạ.','Hộp của em có hình cá ạ.','Hộp của em màu vàng, có hình mèo ạ.'],
        hint:'Thử xem câu em chọn có thể chỉ cả hộp A nữa không.', why:'A và C cùng có hình cá. Màu xanh giúp cô nhận ra C.'}
    ],
    task:'Vẽ ba chiếc mũ. Cho hai mũ cùng màu và hai mũ cùng hình trang trí. Chọn một chiếc rồi tả cho người nhà đoán.',
    check:['Em nói cả màu và hình trên mũ.','Người nghe chỉ đúng mũ sau khi nghe em tả.']
  },
  {
    id:'chuyen-dieu', title:'Cái đuôi của diều', skill:'Kể một chuyện có mở đầu, rắc rối và kết', base:14,
    story:'Sáng chủ nhật, Na vẽ diều trên giấy. Na lỡ làm rơi một giọt màu lên đuôi diều. Bạn vẽ thêm cánh quanh giọt màu, biến nó thành bông hoa.',
    steps:[
      {type:'order', q:'Xếp ba câu để kể lại chuyện của Na.', items:['Na đang vẽ diều.','Một giọt màu rơi lên đuôi diều.','Giọt màu biến thành hoa.'],
        hint:'Khi chưa có giọt màu, Na đang làm gì?', why:'Người nghe biết Na đang vẽ gì, gặp chuyện gì, rồi nghĩ ra cách nào.'},
      {type:'match', q:'Ghép câu hỏi với mẩu lời kể trả lời câu đó.', items:[['Khi nào?','Sáng chủ nhật'],['Ở chỗ nào trên tranh?','Trên đuôi diều'],['Na vẽ thêm gì?','Những cánh hoa']],
        hint:'“Khi nào” hỏi về thời gian. “Chỗ nào” hỏi về vị trí.', why:'Mỗi câu trả lời thêm một chi tiết để người nghe hình dung được bức tranh.'},
      {type:'choice', q:'Em kể đến chỗ giọt màu rơi. Câu kết nào cho biết Na đã làm gì để tận dụng giọt màu?', items:['Na vẽ cánh quanh giọt màu, thế là đuôi diều nở hoa!','Bức tranh đẹp quá!','Sáng ấy, Na lấy giấy ra vẽ diều.'],
        hint:'Người nghe đang đợi biết giọt màu rồi sẽ ra sao.', why:'Câu kết nhắc lại giọt màu và kể cách biến nó thành hoa. Người nghe hình dung được cả hành động và kết quả.'}
    ],
    task:'Vẽ ba tranh nhỏ cho chuyện của Na. Úp phần chữ, nhìn tranh và kể lại bằng ba câu của em.',
    check:['Câu đầu cho biết ai đang làm gì.','Em kể được chuyện xảy ra và cách Na xử lí.']
  },
  {
    id:'phong-van-hoa-si', title:'Phỏng vấn hoạ sĩ nhí', skill:'Hỏi mở và hỏi tiếp theo lời vừa nghe', base:8,
    story:'Hà vừa vẽ một thành phố trên mây. Bạn kể “Tớ dùng mặt sau của những tờ lịch cũ. Khó nhất là vẽ cây cầu nối hai đám mây.” Em muốn biết cách Hà vẽ cầu.',
    steps:[
      {type:'choice', q:'Câu hỏi mở nào mời Hà kể đúng về cách vẽ cầu?', items:['Cậu đã vẽ cây cầu ấy như thế nào?','Cậu vẽ cầu bằng bút chì à?','Vì sao cậu chọn lịch cũ để vẽ?'],
        hint:'Tìm câu cần một lời kể dài hơn “có” hoặc “không” và vẫn nói về cây cầu.', why:'“Như thế nào” mời Hà kể các bước. Hỏi về lịch cũ cũng là câu mở, nhưng lại hướng câu chuyện sang giấy vẽ.'},
      {type:'multi', q:'Hà đáp “Tớ thử ba kiểu cầu rồi chọn cầu cong.” Câu nào vừa hỏi mở, vừa bám vào chi tiết mới?', items:['Ba kiểu cầu ấy khác nhau ra sao?','Điều gì khiến cậu chọn cầu cong?','Cậu có thử ba kiểu cầu không?','Cậu muốn vẽ con vật gì tiếp theo?'], count:2,
        hint:'Gạch chân “ba kiểu” và “cầu cong”. Câu nào mời Hà kể thêm về một trong hai ý đó?', why:'So sánh ba kiểu và giải thích lựa chọn đều cho thông tin mới. Hỏi lại số kiểu chỉ để xác nhận điều đã biết.'},
      {type:'order', q:'Xếp đoạn kết cuộc phỏng vấn để người kể được kiểm tra lời em ghi trước khi em chào.', items:['Em hỏi “Tớ ghi cậu đã thử ba kiểu rồi chọn cầu cong, đúng không?”','Hà đáp “Đúng rồi, tớ thích nhất đường cong ấy.”','Em nói “Cảm ơn cậu đã kể. Chào cậu nhé!”'],
        hint:'Ai cần nghe câu hỏi trước khi có thể xác nhận?', why:'Tóm tắt để bạn kiểm tra, đợi bạn trả lời rồi cảm ơn. Cách này giúp em kể lại đúng ý bạn.'}
    ],
    task:'Nhờ một người đóng vai hoạ sĩ. Hỏi cách vẽ một bức tranh, rồi lấy một chi tiết trong câu trả lời để hỏi tiếp.',
    check:['Câu đầu mời người nghe kể cách làm.','Câu sau nhắc đúng một chi tiết em vừa nghe.']
  },
  {
    id:'mot-phut', title:'Một phút trên sóng', skill:'Bấm giờ, rút gọn và tập nói lại', base:23,
    story:'Em đọc bản tin mời các bạn đổi sách. Em có tối đa 60 giây. Cả ba phần đều cần giữ. Trong phần kể có một ví dụ phụ dài 12 giây, có thể bỏ.',
    table:[['Phần','Lần tập đầu'],['Chào và giới thiệu','10 giây'],['Kể cách đổi sách','42 giây'],['Hẹn giờ và nơi gặp','18 giây']],
    steps:[
      {type:'number', q:'Lần tập đầu dài quá giới hạn bao nhiêu giây?', answer:10, unit:'giây',
        hint:'Cộng thời gian ba phần rồi so với một phút.', why:'10 + 42 + 18 = 70 giây. Em cần rút bớt ít nhất 70 − 60 = 10 giây.'},
      {type:'choice', q:'Muốn giữ đủ ba phần và tốc độ nói cũ, em chọn cách nào để vừa giờ?', items:['Bỏ ví dụ phụ 12 giây.','Bỏ hẳn phần chào và giới thiệu.','Rút ngắn câu chào 5 giây.'],
        hint:'Kiểm tra cả số giây rút được và số phần còn lại.', why:'Bỏ ví dụ phụ còn 58 giây, đủ ba phần. Bỏ lời chào mất một phần, còn bớt 5 giây thì vẫn dài 65 giây.'},
      {type:'order', q:'Xếp cách thử bản đã rút gọn để biết người nghe có nhớ đúng cuộc hẹn.', items:['Nhờ một bạn nghe mà chưa xem bản tin.','Đọc bản mới thành tiếng và bấm giờ.','Mời bạn nhắc lại giờ và nơi gặp vừa nghe.','Đối chiếu lời bạn nhắc với bản tin và xem số giây đã đo.'],
        hint:'Người nghe phải có mặt trước lúc em đọc. Em chỉ đối chiếu được sau khi bạn nhắc lại.', why:'Đồng hồ cho biết bài có vừa giờ. Lời nhắc của người nghe cho biết thông tin chính có đến được với bạn.'}
    ],
    task:'Soạn lời mời đổi sách ở thư viện lớp lúc 9 giờ sáng thứ Sáu. Nhờ người nhà nghe em đọc, bấm giờ và nhắc lại cuộc hẹn.',
    check:['Em nói đủ lời chào, cách đổi và cuộc hẹn trong 60 giây.','Người nghe nhắc đúng giờ, ngày và nơi gặp.']
  },
  {
    id:'de-xuat-gio-choi', title:'Mười phút ở sân trường', skill:'Bảo vệ ý kiến bằng dữ kiện đúng phạm vi', base:27,
    story:'Lớp em cân nhắc mở một góc chơi mới trong giờ ra chơi. Có 24 bạn trả lời, mỗi bạn chọn đúng một trò. Mười bạn khác trong lớp chưa trả lời.',
    table:[['Trò','Số bạn chọn'],['Cờ vua','11'],['Xếp hình','8'],['Ô ăn quan','5']],
    steps:[
      {type:'multi', q:'Hai câu nào có thể kiểm tra là đúng ngay từ bảng?', items:['Cờ vua được chọn nhiều hơn xếp hình 3 lượt.','Cờ vua có số lượt chọn cao nhất trong 24 câu trả lời.','Hơn một nửa số bạn trả lời chọn cờ vua.','Cờ vua là trò vui nhất với cả lớp.'], count:2,
        hint:'Một nửa của 24 là 12. Nhiều nhất trong ba nhóm có nhất thiết vượt 12 không?', why:'11 − 8 = 3 và 11 lớn hơn cả 8 lẫn 5. Nhưng 11 chưa tới một nửa của 24. Bảng cũng chưa cho biết ý của 10 bạn còn lại.'},
      {type:'match', q:'Ghép từng phần với vai trò của nó trong lời đề xuất.', items:[['Nên thử góc cờ vua.','Đề xuất'],['Trò này dẫn đầu đợt hỏi.','Lí do'],['11 lượt so với 8 và 5.','Số liệu minh hoạ']],
        hint:'Tìm câu nói việc nên làm, câu giải thích vì sao và phần nêu các con số.', why:'Một đề xuất dễ theo dõi khi người nghe biết em muốn thử điều gì, vì sao và căn cứ ở đâu.'},
      {type:'choice', q:'Bạn hỏi “Nếu các bạn còn lại thích xếp hình thì sao?” Câu nào thừa nhận giới hạn và đề nghị một cách kiểm tra?', items:['Mình mới biết ý của 24 bạn. Ta hỏi thêm 10 bạn rồi đếm lại nhé.','Cờ vua đang đứng đầu nên dù 10 bạn chọn gì kết quả vẫn thế.','Cả lớp thích xếp hình hơn, mình đổi đề xuất luôn.'],
        hint:'Thử tưởng tượng cả 10 bạn đều chọn xếp hình. Em đã biết điều đó thật chưa?', why:'Nếu cả 10 bạn chọn xếp hình thì số lượt sẽ là 18, vượt 11. Hỏi nốt rồi đếm lại giúp cả nhóm có căn cứ mới để quyết định.'}
    ],
    task:'Tập nói trước lớp tưởng tượng. Dùng bảng để đề xuất một góc chơi thử rồi trả lời một câu hỏi về những bạn chưa tham gia.',
    check:['Em phân biệt đề xuất của mình với kết quả 24 phiếu.','Em dùng số liệu chính xác và nêu cách hỏi thêm.']
  },
  {
    id:'hai-ngoi-sao', title:'Hai lời khen, một lần thử', skill:'Góp ý cụ thể, sửa bài và kiểm tra lại', base:31,
    story:'Phúc mở bài bằng câu đố. Nhiều bạn giơ tay đoán. Phúc giơ bản đồ đủ cao để hàng cuối nhìn rõ. Đến phần chỉ đường, Phúc đọc liền ba bước. Hai bạn nghe thử chỉ nhớ bước đầu.',
    steps:[
      {type:'multi', q:'Chọn hai lời khen vừa nêu hành động của Phúc vừa chỉ ra tác dụng đã quan sát được.', count:2,
        items:['Câu đố của cậu khiến nhiều bạn giơ tay đoán.','Cậu giơ bản đồ cao nên hàng cuối cũng nhìn rõ.','Giọng cậu vui nên bạn nào cũng nhớ đủ đường đi.','Tớ thích bài này lắm!'],
        hint:'Tìm đủ hai vế trong từng lời khen. Bạn làm gì và người nghe phản ứng thế nào?', why:'Hai lời khen về câu đố và cách giơ bản đồ đều nêu rõ tác dụng của việc Phúc làm. Lời khen chung chưa cho Phúc biết nên giữ cách làm nào.'},
      {type:'choice', q:'Lời góp ý nào tế nhị và cho Phúc một thay đổi cụ thể để thử ở đoạn chỉ đường?', items:['Cậu thử ngắt một nhịp sau mỗi bước để tụi mình kịp nhớ nhé.','Cậu thử thay câu đố bằng câu dài hơn nhé.','Đoạn chỉ đường chưa ổn lắm, cố lên nhé.'],
        hint:'Đoạn nào người nghe bị hụt thông tin? Lời nào chỉ ra một việc làm được ngay?', why:'Ngắt nhịp là thay đổi nhỏ, có thể thử ngay ở phần đọc liền ba bước. Muốn biết có hiệu quả, nhóm cần nghe thử lại.'},
      {type:'order', q:'Xếp các bước thử hai cách nói với hai nhóm người nghe mới, đông bằng nhau.', items:['Chia người chưa nghe thành nhóm A và B.','Cho A nghe bản đọc liền, B nghe bản có ngắt nhịp, mỗi nhóm nghe riêng một lần.','Nhờ từng người kể lại ngay ba bước vừa nghe.','Đếm số người nhớ đúng cả ba bước ở mỗi nhóm rồi so sánh.'],
        hint:'Xếp nhóm trước khi phát bài. Chỉ đếm được sau khi mỗi người kể lại.', why:'Nghe riêng giúp mỗi bạn chỉ nghe một phiên bản. Dùng cùng lời chỉ đường và cùng cách đếm để so sánh rõ hơn. Kết quả chỉ mô tả hai nhóm thử này.'}
    ],
    task:'Nhờ người nhà hướng dẫn vẽ một hình bằng ba bước. Tặng hai lời khen có dẫn chứng và một đề nghị thử lại. Nghe bản mới rồi vẽ theo.',
    check:['Em kể được hai điều người nói làm tốt và tác dụng của chúng.','Em nêu một thay đổi cụ thể và thử làm theo lời hướng dẫn mới.']
  }
]);
