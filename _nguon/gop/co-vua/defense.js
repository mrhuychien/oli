// Chuyên đề độc lập. Mỗi bộ gồm một đòn chiếu hết, một lượt đổi vai
// và một thế biến đổi. Bộ dựng xét mọi nước hợp lệ của cả hai bên.
(() => {
  'use strict';
  const attack=(fen,prompt,hint,why)=>({fen,prompt,hint,why,mate:true});
  const defend=(fen,prompt,hint,why,coach={})=>({fen,prompt,hint,why,defend:true,...coach});
  // Trong khai cuộc có cả những nước đỡ được một lượt nhưng mất quân.
  const opening={
    d8e7:'Hậu e7 canh f7. Nếu hậu trắng bắt tốt f7 chiếu, hậu đen có thể bắt lại.',
    e8e7:'Vua đến e7 có thể chạy sang d6 nếu hậu trắng bắt f7. Em đã thoát một lượt nhưng vua không thể nhập thành nữa.',
    g8h6:'Mã h6 giữ f7. Sau khi hậu trắng bắt tốt f7 chiếu, mã có thể nhảy về bắt hậu.',
    d7d5:'Tốt d5 ngăn tượng c4 bảo vệ f7. Nếu hậu trắng bắt tốt f7 chiếu, vua đen có thể bắt lại.'
  };
  globalThis.OliDefense=[
    {id:'pt-loi-thoat',title:'Chừa một lối cho vua',
      intro:'Một ô trống chưa chắc đã là lối thoát. Xem đối thủ canh ô nào rồi mới đẩy tốt.',
      tasks:[
        attack('k3r3/8/8/8/5b2/8/5PPP/7K b - -',
          'Xe đen có thể chiếu hết ngay ở ô nào?',
          'Vua h1 bị hai tốt của mình chắn phía trước. Hãy dùng xe khóa hàng 1.',
          'Xe e1 chiếu ngang hàng 1. Vua không thể sang g1 hoặc bước lên g2, h2 vì hai ô đó đã có tốt trắng.'),
        defend('k3r3/8/8/8/5b2/8/5PPP/7K w - -',
          'Đổi vai. Em sẽ mở ô nào cho vua trắng trước khi xe đến e1?',
          'Tượng f4 canh h2 qua g3. Hãy tìm một ô khác sát vua.',
          'Đẩy tốt g2 một hoặc hai ô đều mở được g2. Nếu xe xuống e1 chiếu, vua có thể chạy tới đó.'),
        defend('7k/5ppp/6B1/8/8/8/8/K3R3 b - -',
          'Tượng trắng đã đến g6. Đen phải dùng tốt nào để thoát đòn của xe?',
          'Có hai tốt bắt được tượng. Sau khi bắt, vua h8 cần một ô trống ngay cạnh mình.',
          'Tốt h7 bắt tượng g6 và để trống h7 cho vua. Dùng tốt f7 cũng bắt được tượng nhưng ô f7 lại quá xa.')
      ]},
    {id:'pt-ma-ve',title:'Mã trở về kịp lúc',
      intro:'Tìm đường xe sắp đi. Mã có thể đứng chắn trên đường đó hoặc canh ô xe sắp tới.',
      tasks:[
        attack('k3r1r1/8/8/8/5b2/2N5/8/7K b - -',
          'Chọn đúng xe để chiếu hết trong một nước.',
          'Xe g8 cần giữ cả g1 và g2. Tượng đã trông chừng h2.',
          'Xe e8 xuống e1 chiếu hết. Xe g8 vẫn khóa cột g, còn tượng f4 chặn lối h2.'),
        defend('k3r1r1/8/8/8/5b2/2N5/8/7K w - -',
          'Đổi vai. Hãy dùng mã cứu vua trắng khỏi đòn chiếu hết ngay lượt tới.',
          'Mã c3 nhảy được tới hai ô trên cột e.',
          'Mã có thể đứng ở e2 hoặc e4. Xe e8 không thể nhảy qua mã để xuống e1. Nếu xe bắt mã, Trắng có thêm một lượt.'),
        defend('7k/pn6/8/5B2/8/8/8/K3R1R1 b - -',
          'Mã đen không tới được cột e. Em còn cách nào canh e8?',
          'Tìm ô cách e8 một bước ngang và hai bước dọc mà mã b7 có thể đến.',
          'Mã d6 canh e8. Nếu xe trắng tiến lên e8 chiếu, mã sẽ bắt xe ngay trên ô đó.')
      ]},
    {id:'pt-cap-doi',title:'Tách hậu khỏi tượng',
      intro:'Hậu áp sát vua rất nguy hiểm khi được bảo vệ. Lần theo đường chéo xem quân nào đang giúp hậu.',
      tasks:[
        attack('k7/p7/8/8/8/5b1q/5PPP/5RK1 b - -',
          'Cho hậu và tượng phối hợp chiếu hết trong một nước.',
          'Tượng f3 và hậu h3 cùng nhắm vào một tốt trước mặt vua.',
          'Hậu bắt tốt g2. Vua không thể bắt hậu vì tượng f3 đang giữ g2, còn hậu khống chế cả f1 và h1.'),
        defend('k7/p7/8/8/8/5b1q/5PPP/5RK1 w - -',
          'Đổi vai. Tốt g2 có thể phá cặp tấn công thế nào?',
          'Xem cả hai đường bắt chéo của tốt g2.',
          'Bắt hậu h3 hoặc tượng f3 đều tránh được đòn chiếu hết ngay. Lấy hậu còn giúp em lấy được quân có giá trị lớn hơn.'),
        defend('5rk1/5ppp/7Q/8/8/2B5/P7/K7 b - -',
          'Tượng đã ở xa. Đen làm thế nào để hậu trắng không thể chiếu hết ngay?',
          'Ngoài bắt hậu, em có thể cắt đường c3–d4–e5–f6–g7.',
          'Tốt g7 bắt hậu h6 là cách trực tiếp. Đẩy tốt f7 lên f6 cũng ngắt đường bảo vệ g7. Đi tới f5 thì đường chéo vẫn mở.')
      ]},
    {id:'pt-giu-canh',title:'Giữ ô sát mép bàn',
      intro:'Mã vừa bảo vệ hậu vừa chặn lối vua. So sánh hai cách đỡ bằng tốt và bằng mã.',
      tasks:[
        attack('k7/8/8/8/6nq/8/5PPP/4NRK1 b - -',
          'Hậu có thể bắt tốt nào để chiếu hết ngay?',
          'Mã g4 giữ h2, còn xe trắng đang chắn lối f1.',
          'Hậu bắt h2 và chiếu chéo. Mã g4 bảo vệ hậu. Ô f1 vẫn có xe trắng nên vua hết đường.'),
        defend('k7/8/8/8/6nq/8/5PPP/4NRK1 w - -',
          'Đổi vai. Đỡ đòn trên h2 trước khi hậu đen tới nơi.',
          'Đặt tốt chắn giữa hậu và h2 hoặc đưa mã e1 tới canh h2.',
          'Tốt h3 chắn hậu. Mã f3 vừa giữ h2 vừa tấn công hậu h4. Cả hai cách đều kịp cho lượt tới.'),
        defend('5rk1/5ppp/8/6N1/7Q/8/P7/K7 b - -',
          'Đen không có mã để đỡ. Hãy cản hậu trắng hoặc mở lối cho vua.',
          'Thử đẩy tốt h7 hoặc quan sát quân đang đứng ở f8.',
          'Đẩy tốt h7 một hay hai ô đều cản hậu. Dời xe trên hàng 8 cũng chừa f8 cho vua nếu hậu trắng tới h7 chiếu.')
      ]},
    {id:'pt-diem-f7',title:'Đọc bẫy khai cuộc',
      intro:'Đừng chỉ đuổi quân vừa xuất hiện. Hãy hỏi xem quân đó có thể kết thúc ván cờ ngay ở lượt sau không.',
      tasks:[
        attack('r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
          'Mã f6 vừa tấn công hậu trắng. Hãy tìm nước chiếu hết ngay.',
          'Hậu h5 và tượng c4 cùng nhắm f7.',
          'Hậu bắt f7. Vua e8 không thể bắt lại vì tượng c4 giữ f7. Đuổi hậu bằng mã f6 đã chậm một nhịp.'),
        defend('r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
          'Lùi một lượt. Hãy đỡ đòn ở f7 trước khi Trắng kịp chiếu hết.',
          'Tốt g7 có thể vừa chặn đường chéo h5–f7 vừa tấn công hậu.',
          'Đẩy tốt g7 lên g6 vừa chặn đường tới f7 vừa tấn công hậu trắng ở h5.',
          {prefer:'g7g6',after:{...opening,
            d8f6:'Hậu f6 bảo vệ f7. Nếu hậu trắng bắt tốt f7 chiếu, hậu đen sẽ bắt lại.',
            d8g5:'Hậu rời d8 để vua có lối thoát khi bị chiếu ở f7. Nhưng hậu trắng h5 có thể bắt hậu g5. Hãy thử lại với tốt g7.',
            d8h4:'Vua có lối thoát d8, nhưng hậu trắng h5 có thể bắt hậu h4. Thử dùng tốt g7 để vừa đỡ vừa đuổi hậu.'
          }}),
        defend('r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
          'Hậu trắng đổi sang f3. Hãy xem lại đường tấn công trước khi đỡ.',
          'Bây giờ hậu đi thẳng theo cột f. Nước mã trước đây quá chậm lại có thể chặn được hậu.',
          'Lần này mã g8 lên f6 chặn cột f và đưa thêm quân vào trận. Đẩy g6 như ở câu trước sẽ để hở đường tới f7.',
          {prefer:'g8f6',after:{...opening,
            d8f6:'Hậu f6 chắn cột f. Nếu hậu trắng bắt hậu đen ở f6, mã g8 có thể bắt lại.',
            d8g5:'Hậu rời d8 để vua có lối thoát khi bị chiếu ở f7. Em có thể thử đưa mã vào trận để chặn cột f ngay từ đầu.',
            d8h4:'Sau khi hậu rời d8, vua có thể về đó nếu bị chiếu ở f7. Thử dùng mã để giữ vua ở chỗ cũ.',
            f7f6:'Tốt ở f6 cản hậu trắng nhưng cũng chiếm ô mã g8 có thể dùng. Thử dùng mã thay tốt nhé.',
            f7f5:'Tốt ở f5 cản hậu trắng. Giờ cả hậu f3 và tốt e4 đều đang nhắm vào tốt đó. Em có thể thử đỡ bằng mã.'
          }})
      ]},
    {id:'pt-ma-nghet',title:'Thoát đòn mã chiếu ngạt',
      intro:'Mã có thể nhảy qua quân khác. Muốn đỡ đòn, hãy chuẩn bị một lối cho vua trước khi mã nhảy.',
      tasks:[
        attack('k7/8/8/8/6n1/8/5PPP/r5RK b - -',
          'Vua trắng bị vây bởi quân nhà. Hãy chiếu hết ngay bằng mã.',
          'Từ g4, mã có thể bắt tốt nào rồi chiếu tới h1?',
          'Mã bắt f2 và chiếu h1. Không thể chen quân vào đường nhảy của mã. Vua bị xe g1 cùng hai tốt g2, h2 vây kín.'),
        defend('k7/8/8/8/6n1/8/5PPP/r5RK w - -',
          'Đổi vai. Hãy thoát đòn của mã và nhớ cả xe đen ở a1.',
          'Nếu chỉ dời xe sang f1, xe đen sẽ bắt xe. Hãy thử bắt hẳn xe đen hoặc mở một lối phía trước vua.',
          'Xe g1 có thể bắt xe a1 để mở g1. Đẩy tốt g2 lên g3 hoặc đẩy tốt h2 cũng mở lối cho vua.'),
        defend('R5rk/5ppp/6B1/6N1/8/8/8/K7 b - -',
          'Tượng trắng vừa xuất hiện trên g6. Tìm cách giúp vua đen thoát đòn mã.',
          'Nếu chỉ đẩy thẳng tốt h7, tượng vẫn canh h7. Có quân nào bắt được tượng hoặc xe không?',
          'Tốt h7 bắt tượng g6 sẽ mở h7. Xe g8 bắt xe a8 cũng mở g8 và còn chiếu vua trắng.')
      ]},
    {id:'pt-hai-don',title:'Một nước đỡ hai đòn',
      intro:'Liệt kê hết các nước chiếu của đối thủ. Đỡ được một đòn mà vẫn để lọt đòn khác thì vua chưa an toàn.',
      tasks:[
        attack('k6r/8/8/8/6n1/8/5PPP/r5RK b - -',
          'Đen có hai cách chiếu hết ngay. Em tìm một cách nhé.',
          'Hãy xem mã g4 có thể tự chiếu từ đâu và có thể giúp xe h8 ở ô nào.',
          'Mã bắt f2 là đòn chiếu ngạt. Xe h8 bắt h2 cũng chiếu hết vì mã g4 bảo vệ h2.'),
        defend('k6r/8/8/8/6n1/8/5PPP/r5RK w - -',
          'Đổi vai. Đỡ cả đòn mã ở f2 và đòn xe ở h2 trong một lượt.',
          'Thử so sánh h3 và h4. Cũng có thể đưa xe đi bắt quân kèm chiếu.',
          'Đẩy h3 mở h2, còn tốt ở h3 được tốt g2 bảo vệ. Đẩy h4 thì xe đen bắt h4 chiếu hết. Xe g1 bắt a1 kèm chiếu cũng là một cách đỡ.'),
        defend('R5rk/5ppp/8/5BN1/8/8/8/K6R b - -',
          'Tượng trắng f5 đã canh h7. Đen chỉ còn một cách đỡ ngay cả hai đòn.',
          'Nhìn xa đến a8. Hãy thử vừa mở đường cho vua mình vừa buộc vua đối thủ phải thoát chiếu.',
          'Xe đen bắt xe a8 và chiếu vua a1. Nếu chỉ đẩy h6, tượng f5 giữ h7 nên mã trắng vẫn có thể bắt f7 chiếu hết.')
      ]},
    {id:'pt-phong-ma',title:'Phong quân để giành lượt',
      intro:'Khi hết cách đỡ ở gần vua, tìm một nước chiếu ở đầu kia bàn cờ. Đối thủ sẽ phải trả lời trước.',
      tasks:[
        attack('4r1r1/1P6/2k5/8/5b2/8/P7/7K b - -',
          'Trước khi tốt trắng phong cấp, hãy chiếu hết trong một nước.',
          'Giữ xe g8 để khóa cột g. Tượng f4 đã canh h2.',
          'Xe e8 xuống e1. Vua h1 hết đường và tốt b7 vẫn chưa kịp phong cấp.'),
        defend('4r1r1/1P6/2k5/8/5b2/8/P7/7K w - -',
          'Đổi vai. Em phải phong quân nào để tránh bị chiếu hết ngay lượt tới?',
          'Từ b8, quân nào có thể chiếu vua c6 theo hình chữ L?',
          'Phong mã tại b8 tạo nước chiếu. Đen phải đỡ trước khi đưa xe tới e1. Trắng mới giành được một nhịp, vẫn còn nhiều nguy hiểm.'),
        defend('7k/8/8/5B2/1PPP4/pNKNR1R1/1pPP4/8 b - -',
          'Đen cũng sắp bị chiếu hết. Hãy tìm nước phản công kết thúc ván ngay.',
          'Quan sát vua trắng c3 bị quân nhà vây kín. Tốt b2 chỉ còn một bước.',
          'Phong mã tại b1 chiếu hết vua c3. Không quân trắng nào bắt được mã, không thể chắn đường nhảy, còn tốt a3 canh lối b2.')
      ]}
  ];
})();
