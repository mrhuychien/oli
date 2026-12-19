window.OliStudio.add('kns', [
  {
    id:'chiec-cap-nhe', title:'Chiếc cặp của Sóc', skill:'Soạn cặp theo lịch học', base:5,
    story:'Mai Sóc học Toán và Mĩ thuật. Cô dặn mang đủ ba món ở bảng. Trong cặp đã có thước và một quyển truyện.',
    table:[['Môn','Đồ cần mang'],['Toán','Thước'],['Mĩ thuật','Giấy vẽ'],['Mĩ thuật','Bút màu']],
    steps:[
      {type:'multi', q:'Sóc còn thiếu những món nào?', items:['Giấy vẽ','Bút màu','Thước','Truyện'], count:2,
        hint:'Em dùng ngón tay che món đã có trong bảng nhé.', why:'Thước đã ở trong cặp. Sóc cần thêm giấy vẽ và bút màu cho giờ Mĩ thuật.'},
      {type:'choice', q:'Sóc cất đủ đồ rồi. Có thể để món nào ở nhà mà vẫn đủ ba món cô dặn?', items:['Quyển truyện','Hộp bút màu','Chiếc thước'],
        hint:'So tên từng món trong cặp với bảng của cô.', why:'Trong bảng không có truyện. Bỏ truyện ra, Sóc vẫn có thước, giấy vẽ và bút màu.'},
      {type:'choice', q:'Cô vừa nhắn thêm “Lớp đã có giấy vẽ cho từng bạn”. Giờ Sóc chỉ cần mang gì?', items:['Thước và bút màu','Giấy vẽ và bút màu','Thước và truyện'],
        hint:'Gạch món cô đã chuẩn bị. Đọc lại hai dòng còn lại.', why:'Giấy đã có ở lớp. Sóc vẫn cần thước cho giờ Toán và màu để vẽ.'}
    ],
    task:'Vẽ ba món đồ cho buổi học ngày mai. Soạn cặp rồi đánh dấu từng món khi đã cất vào.',
    check:['Em chọn đồ theo lịch ngày mai.','Em mở cặp và kiểm lại từng món.']
  },
  {
    id:'vai-chu-tho', title:'Thỏ sắp lên sân khấu', skill:'Gọi tên cảm xúc và nói điều mình cần', base:34,
    story:'Thỏ bảo “Tớ vui vì được diễn. Tớ cũng lo quên lời. Tớ muốn có bạn tập cùng.”',
    steps:[
      {type:'multi', q:'Thỏ nói mình đang có hai cảm xúc nào?', items:['Vui','Lo','Giận','Buồn'], count:2,
        hint:'Nghe lại hai câu đầu của Thỏ.', why:'Thỏ thích được diễn và vẫn lo quên lời. Hai cảm xúc có thể đến cùng lúc.'},
      {type:'match', q:'Ghép từng lời của Thỏ với điều bạn muốn nói.', items:[['Tớ lo.','Cảm xúc'],['Vì tớ sợ quên lời.','Lí do lo'],['Tập cùng tớ nhé!','Lời nhờ']],
        hint:'Tìm câu mời một người cùng làm gì đó trước.', why:'Nói mình thấy thế nào, vì sao và cần gì giúp bạn nghe hiểu cách hỗ trợ.'},
      {type:'choice', q:'Em rảnh và muốn giúp đúng điều Thỏ vừa nhờ. Em nói gì?', items:['Tớ tập cùng cậu nhé. Tớ đọc vai Cáo.','Tớ lên diễn thay cậu nhé!','Tớ sẽ ngồi hàng đầu vỗ tay.'],
        hint:'Thỏ cần bạn giúp trước hay trong buổi diễn?', why:'Thỏ muốn tự diễn. Có bạn đọc vai Cáo, Thỏ tập được lời đáp của mình.'}
    ],
    task:'Dùng hai đồ chơi đóng vai. Một bạn nói mình lo điều gì và nhờ giúp. Bạn kia đáp lại.',
    check:['Bạn thứ nhất nói được điều mình cần.','Bạn thứ hai giúp đúng việc vừa nghe.']
  },
  {
    id:'goc-ve', title:'Một chỗ ở góc vẽ', skill:'Hỏi lại trước khi giúp bạn', base:36,
    story:'Vy nói “Tớ muốn vẽ cùng nhóm. Các bạn đã chia hết bút màu. Tớ chưa biết hỏi mượn ai.” Trên bàn còn giấy trắng.',
    steps:[
      {type:'multi', q:'Điều nào chính Vy đã nói?', items:['Vy muốn vẽ cùng nhóm.','Vy chưa biết hỏi ai để mượn bút.','Các bạn cố tình bỏ Vy ra ngoài.','Vy muốn được tặng một hộp màu.'], count:2,
        hint:'Điều gì em có thể chỉ ra trong lời của Vy? Điều gì em chỉ đang đoán?', why:'Vy kể việc thiếu bút để vẽ. Em chưa biết các bạn nghĩ gì và Vy cũng chưa xin ai tặng bút.'},
      {type:'choice', q:'Câu nào nhắc lại đúng ý và cho Vy cơ hội sửa nếu em hiểu nhầm?', items:['Cậu muốn vẽ cùng và đang tìm người cho mượn màu, đúng không?','Cậu giận vì các bạn giấu bút của cậu à?','Cậu hết giấy để vẽ rồi phải không?'],
        hint:'Tìm câu giữ cả mong muốn lẫn khó khăn của Vy.', why:'Câu hỏi nhắc lại hai ý chính, rồi để Vy tự xác nhận. Những câu kia thêm chuyện Vy chưa kể.'},
      {type:'order', q:'Vy muốn tự hỏi mượn bút. Xếp cuộc trò chuyện từ lúc em hỏi ý Vy đến khi em trả lời bạn.', items:['Em hỏi “Cậu muốn tớ giúp gì?”','Vy đáp “Chỉ giúp tớ ai đang cầm màu xanh nhé.”','Em chỉ sang bàn Hà và nói “Hà đang cầm màu xanh đấy.”'],
        hint:'Em chỉ biết Vy cần màu gì sau khi nghe bạn trả lời.', why:'Hỏi ý, nghe trọn câu, rồi đáp đúng việc. Vy vẫn tự chọn cách hỏi mượn bút.'}
    ],
    task:'Đổi vai với người nhà. Một người kể rắc rối nhỏ, người kia nói lại ý, hỏi xem đã hiểu đúng chưa rồi mới đề nghị giúp.',
    check:['Em dùng lời của mình và giữ đúng ý người kể.','Em đợi người kể xác nhận trước khi giúp.']
  },
  {
    id:'nua-gio', title:'Nửa giờ trước buổi tập', skill:'Xếp việc có giờ hẹn và thời gian dự phòng', base:29,
    story:'Minh có 30 phút trước buổi tập tại nhà. Minh làm từng việc một, phải cất bút sau khi viết thiệp và muốn để trống 5 phút cuối.',
    table:[['Việc','Số phút'],['Viết thiệp','12'],['Cất bút','3'],['Xếp hình','10']],
    steps:[
      {type:'number', q:'Trừ 5 phút để trống, Minh có bao nhiêu phút cho cả ba việc?', answer:25, unit:'phút',
        hint:'Vẽ một đoạn 30 phút rồi gạch đi phần cuối cần giữ lại.', why:'30 − 5 = 25 phút. Vừa khéo, 12 + 3 + 10 cũng bằng 25 phút.'},
      {type:'choice', q:'Minh muốn xếp hình sau khi cất bút. Lịch nào đúng thứ tự và vẫn để trống 5 phút cuối?', items:['Viết thiệp 12 phút, cất bút 3 phút, xếp hình 10 phút.','Viết thiệp 12 phút, xếp hình 10 phút, cất bút 3 phút.','Viết thiệp 12 phút, cất bút 3 phút, xếp hình 15 phút.'],
        hint:'Kiểm tra hai điều riêng. Cất bút lúc nào? Tổng số phút có vượt giờ làm việc không?', why:'Cất bút xong là đã dùng 15 phút. Xếp hình thêm 10 phút thì còn đúng 5 phút trước buổi tập.'},
      {type:'number', q:'Viết thiệp lâu thêm 4 phút. Vẫn cất bút 3 phút và giữ 5 phút cuối, Minh còn tối đa mấy phút xếp hình?', answer:6, unit:'phút',
        hint:'Nếu vẫn giữ nguyên giờ hẹn và phần dự phòng, em lấy thêm 4 phút ở đâu?', why:'Viết hết 16 phút, cất bút hết 3 phút. Trong 25 phút làm việc, Minh còn 25 − 16 − 3 = 6 phút.'}
    ],
    task:'Vẽ một dải 30 ô, mỗi ô là một phút. Tô màu ba việc của Minh khi viết thiệp lâu hơn dự kiến. Để trắng phần dự phòng.',
    check:['Ba màu lần lượt chiếm 16, 3 và 6 ô.','Năm ô trắng nằm ở cuối dải.']
  },
  {
    id:'mot-chiec-trong', title:'Chiếc trống biết chia lượt', skill:'Thương lượng khi hai bạn cùng cần một món', base:38,
    story:'An và Bảo có một chiếc trống và 12 phút tập riêng, mỗi lượt chỉ một bạn gõ. An phải rời phòng sau phút thứ 7. Bảo cần ít nhất 5 phút liền để tập đoạn kết. Cả hai muốn dùng hết giờ và chia đều.',
    steps:[
      {type:'choice', q:'An muốn nêu nhu cầu mà vẫn mời Bảo góp ý. Câu nào làm được cả hai việc?', items:['Tớ phải về sau 7 phút. Mình chia lượt thế nào để cả hai đều kịp tập?','Tớ phải về sớm nên tớ quyết định ai gõ trước nhé.','Cậu lại định giữ trống mãi à?'],
        hint:'Tìm lời nói cho bạn biết vì sao mình cần sắp giờ và có chỗ cho bạn trả lời.', why:'An nêu giờ phải về rồi hỏi ý Bảo. Hai bạn có thể cùng kiểm tra lịch thay vì tranh nhau chiếc trống.'},
      {type:'number', q:'Dùng hết 12 phút và chia đều, mỗi bạn có tổng cộng mấy phút gõ?', answer:6, unit:'phút',
        hint:'Chia 12 ô trên giấy thành hai nhóm bằng nhau.', why:'12 chia 2 được 6. Chia đều thời gian vẫn cần tính xem ai phải về trước và ai cần tập liền mạch.'},
      {type:'multi', q:'Lịch nào đáp ứng đủ các điều hai bạn đã thống nhất? Các lượt nối tiếp nhau, số ghi sau tên là số phút.', count:2,
        items:['An 6 → Bảo 6','Bảo 1 → An 6 → Bảo 5','Bảo 3 → An 6 → Bảo 3','An 7 → Bảo 5','Bảo 6 → An 6'],
        hint:'Gạch lịch mà An còn phải gõ sau phút thứ 7. Sau đó cộng thời gian mỗi bạn và tìm lượt dài của Bảo.', why:'An có thể gõ từ đầu hoặc chờ Bảo khởi động 1 phút. Cả hai lịch đều cho An đủ 6 phút trước khi về và cho Bảo ít nhất 5 phút liền.'}
    ],
    task:'Vẽ hai lịch đúng trên hai dải 12 ô. Đóng vai An mời Bảo chọn lịch, sau đó đổi vai để giải thích lựa chọn.',
    check:['Mỗi lịch có hai màu, mỗi màu 6 ô.','Em nói được vì sao lịch đã chọn hợp với cả hai bạn.']
  },
  {
    id:'mot-ban-vang', title:'Nhóm báo tường đổi vai', skill:'Điều chỉnh phân công khi kế hoạch đổi', base:37,
    story:'Ba bạn có 15 phút làm báo. Mỗi bạn chọn một việc mình làm được theo bảng. Vẽ mất 8 phút, viết mất 10 phút. Chỉ soát bài khi cả tranh lẫn lời đã xong.',
    table:[['Bạn','Có thể nhận'],['Mai','Vẽ hoặc viết'],['Tú','Viết'],['Lâm','Vẽ hoặc soát bài']],
    steps:[
      {type:'match', q:'Ghép mỗi bạn với một việc sao cho báo có đủ tranh, lời và người soát.', items:[['Mai','Vẽ'],['Tú','Viết'],['Lâm','Soát bài']],
        hint:'Ai chỉ nhận được một việc? Việc nào chỉ một bạn nhận được?', why:'Tú chỉ viết được. Chỉ Lâm có thể soát bài. Vậy Mai nhận phần vẽ.'},
      {type:'number', q:'Mai và Tú bắt đầu cùng lúc. Lâm còn tối đa mấy phút để soát báo trước hạn?', answer:5, unit:'phút',
        hint:'Hai bạn làm cùng lúc. Lâm chờ người xong sau, rồi mới soát.', why:'Tranh xong ở phút thứ 8, lời xong ở phút thứ 10. Lâm còn 15 − 10 = 5 phút.'},
      {type:'choice', q:'Nếu Tú vắng, Mai và Lâm có thể kiêm việc theo bảng. Soát bài mất 4 phút. Cách nào kịp 15 phút?', items:['Mai viết cùng lúc Lâm vẽ. Khi cả hai xong, Lâm soát.','Mai vẽ xong mới viết. Lâm đợi đủ hai phần rồi soát.','Lâm viết cùng lúc Mai vẽ. Sau đó Mai soát.'],
        hint:'Ai có thể viết thay Tú? Để kịp giờ, lúc bạn ấy viết thì người còn lại cần làm gì?', why:'Mai viết trong 10 phút, Lâm vẽ trong 8 phút rồi chờ đủ hai phần. Lâm soát từ phút thứ 10 đến phút thứ 14, còn dư 1 phút.'}
    ],
    task:'Lập hai sơ đồ phân công cho lúc đủ người và lúc thiếu Tú. Vẽ các việc làm cùng lúc trên hai dòng và đánh dấu lúc bàn giao.',
    check:['Mỗi việc đều có người nhận phù hợp.','Sơ đồ chỉ rõ khi nào bắt đầu soát và khi nào xong.']
  }
]);
