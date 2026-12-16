// Tàn cuộc và phối hợp. Các bài mateIn được giải trước khi đóng gói.
globalThis.OliMaster = [
  {
    id:'hinh-vuong', title:'Đuổi kịp tốt thông',
    intro:'Tốt thông không còn tốt địch phía trước trên cột mình và hai cột bên cạnh. Nếu tốt còn đi hai ô được, tính từ sau bước đầu. Lấy đường tới ô phong cấp làm cạnh hình vuông. Khi đường trống, vua vào kịp hình vuông sẽ đuổi kịp tốt.',
    tasks:[
      {
        fen:'7k/8/8/4K3/p7/8/8/8 w - - 0 1',
        prompt:'Tốt đen sắp chạy về a1. Đưa vua vào hình vuông rồi đuổi bắt quân vừa phong cấp để hòa.',
        hint:'Bốn góc là a4, a1, d1 và d4. Từ d4, em đi chéo từng bước về a1.',
        lines:[['e5d4','a4a3','d4c3','a3a2','c3b2','a2a1q','b2a1']],
        why:'Mỗi bước chéo vừa rút ngắn khoảng cách theo cột vừa tiến về hàng 1. Hai vua còn lại nên ván cờ hòa.'
      },
      {
        fen:'8/8/8/8/8/8/P4k2/1K6 w - - 0 1',
        prompt:'Đến lượt tốt trắng chạy đua. Hãy đẩy tốt để vua đen không thể vào hình vuông ở lượt tới.',
        hint:'Tốt ở hàng xuất phát còn được đi hai ô. Sau nước ấy, góc hình vuông gần vua đen nhất là e4.',
        accept:['a2a4'],
        why:'Từ f2, vua đen chỉ kịp tới e3. Tốt trắng đã ở a4 và có thể chạy thẳng lên a8.'
      }
    ]
  },
  {
    id:'doi-vua', title:'Giành thế đối vua',
    intro:'Khi hai vua đứng cùng cột và chỉ cách nhau một ô trống, cả hai đều bị cấm vào ô giữa. Nếu bên đến lượt chỉ có thể đi vua, họ phải nhường đường hoặc lùi lại.',
    tasks:[
      {
        fen:'8/8/4k3/8/3K4/4P3/8/8 w - - 0 1',
        prompt:'Đặt vua đối diện vua đen trên cùng cột. Khi Đen né sang cột d, hãy tiến lên hàng 5 ở cột f.',
        hint:'Ô e5 phải nằm chính giữa hai vua. Sau đó em có thể đi chéo lên bên kia.',
        lines:[['d4e4','e6d6','e4f5']],
        why:'Vua đen rời e6 nên mất quyền kiểm soát f5. Vua trắng lấn lên trước để dọn đường cho tốt.'
      },
      {
        fen:'8/8/5k2/8/4K3/4P3/8/8 b - - 0 1',
        prompt:'Cầm Đen phòng thủ. Hai lượt liên tiếp, hãy giữ vua mình cùng cột và cách vua trắng một ô trống.',
        hint:'Đứng trước vua trắng ở cột e. Nếu vua trắng chuyển sang cột d, hãy đi theo.',
        lines:[['f6e6','e4d4','e6d6']],
        why:'Vua đen giữ được hàng 6. Vua trắng chưa thể bước vào ba ô c5, d5 và e5.'
      }
    ]
  },
  {
    id:'o-then-chot', title:'Mở đường cho tốt',
    intro:'Trong tàn cuộc hai vua và một tốt trắng ở d4, ba ô then chốt là c6, d6 và e6. Nếu vua trắng chiếm được một ô ấy khi tốt còn ở d4, Trắng có thể thắng với cách đi chính xác.',
    tasks:[
      {
        fen:'8/2k5/8/4K3/3P4/8/8/8 w - - 0 1',
        prompt:'Vua đen đang canh hai ô then chốt. Đưa vua trắng vào ô còn lại ngay trong lượt này.',
        hint:'Vua c7 kiểm soát cả c6 và d6. Hãy tìm ô ở phía bên kia cột d.',
        accept:['e5e6'],
        why:'Từ e6, vua trắng bảo vệ d5, d6 và d7. Tốt có thể tiến nhiều bước dưới sự che chở của vua.'
      },
      {
        fen:'8/4k3/8/2K5/3P4/8/8/8 w - - 0 1',
        prompt:'Chiếm ô then chốt phía cột c, sau đó đẩy tốt tới hàng 6 trong hai lượt tiếp theo.',
        hint:'Đưa vua lên c6 trước. Khi vua đen tới e6, tốt tiến một ô sẽ chiếu vua.',
        lines:[['c5c6','e7e6','d4d5','e6e5','d5d6']],
        why:'Nước d5 chiếu vua khiến Đen phải tránh. Tốt tiến lên d6 vẫn được vua c6 bảo vệ.'
      }
    ]
  },
  {
    id:'xe-sau-tot', title:'Xe ở sau tốt thông',
    intro:'Một vị trí hữu ích cho xe là phía sau tốt thông, cùng cột với tốt. Xe có thể bảo vệ tốt nhà khi tốt tiến lên, hoặc đuổi theo tốt đối thủ từ phía sau.',
    tasks:[
      {
        fen:'7r/7k/8/P7/8/8/5K2/1R6 w - - 0 1',
        prompt:'Đưa xe ra sau tốt a5 để bảo vệ tốt suốt đường tiến về a8.',
        hint:'Cho xe đi ngang trên hàng 1 đến đúng cột của tốt.',
        accept:['b1a1'],
        why:'Ở a1, xe giữ được tốt a5. Khi tốt tiến tới a6 hay a7, xe vẫn bảo vệ tốt từ xa.'
      },
      {
        fen:'8/1k6/8/7P/8/8/r7/1K6 b - - 0 1',
        prompt:'Cầm Đen. Chuyển xe ra sau tốt trắng. Khi tốt tiến thêm một bước, hãy bắt tốt ngay.',
        hint:'Tốt trắng chạy về h8. Đưa xe từ a2 sang h2 để đuổi theo.',
        lines:[['a2h2','h5h6','h2h6']],
        why:'Tốt càng tiến, đường đi của xe càng dài. Xe bắt được tốt ở h6 và Đen còn vua cùng xe để chiếu hết.'
      }
    ]
  },
  {
    id:'vua-ho-tro', title:'Vua hỗ trợ chiếu hết',
    intro:'Khi vua đối phương đã ở mép bàn, hãy đếm các ô chạy. Vua mình có thể canh cả ba ô ngay trước mặt vua địch, hoặc đứng gần để bảo vệ hậu khi hậu áp sát.',
    tasks:[
      {
        fen:'6k1/1R6/6K1/8/8/8/8/8 w - - 0 1',
        prompt:'Chiếu hết bằng xe trong một nước.',
        hint:'Vua g6 đã giữ f7, g7 và h7. Xe chỉ cần chiếu dọc theo hàng cuối.',
        mate:true,
        why:'Xe ở b8 khống chế hàng 8. Vua đen không còn ô nào để đi xuống hàng 7.'
      },
      {
        fen:'7k/2Q5/5K2/8/8/8/8/8 w - - 0 1',
        prompt:'Chiếu hết bằng hậu trong một nước. Cẩn thận, đưa hậu tới f7 sẽ hòa bí.',
        hint:'Tìm ô mà hậu vừa đứng sát vua đen, vừa được vua trắng bảo vệ.',
        mate:true,
        why:'Hậu g7 chiếu vua và canh cả g8 lẫn h7. Vua trắng ở f6 bảo vệ hậu nên vua đen không thể bắt hậu.'
      }
    ]
  },
  {
    id:'hai-xe', title:'Hai xe leo thang',
    intro:'Một xe chặn đường lùi, xe kia vượt lên chiếu. Đổi vai sau mỗi lượt để ép vua ra mép bàn. Nếu vua tới gần, hãy chuyển xe sắp chiếu sang đầu xa của hàng.',
    tasks:[
      {
        fen:'8/8/6k1/R7/1R6/8/2K5/8 w - - 0 1',
        prompt:'Giữ hai xe trên cột a và b. Thay phiên chiếu ở hàng 6, 7 rồi 8 để kết thúc ván cờ.',
        hint:'Xe a5 đang canh hàng 5. Hãy cho xe b4 vượt lên trước.',
        lines:[['b4b6','g6f7','a5a7','f7e8','b6b8']],
        why:'Sau mỗi lần chiếu, xe còn lại chặn một hàng. Khi xe lên hàng 8, vua đen đã hết đường lùi.'
      },
      {
        fen:'2k5/R7/KR6/8/8/8/8/8 w - - 0 1',
        prompt:'Vua đen đang canh b8. Chuyển xe b6 đến tận mép bên kia của hàng 6, rồi chiếu hết.',
        hint:'Xe a7 đã khóa hàng 7. Hãy chọn cột h cho xe còn lại.',
        lines:[['b6h6','c8d8','h6h8']],
        why:'Ở h8 xe chiếu từ xa, vua đen không thể bắt. Xe a7 vẫn được vua a6 bảo vệ.'
      }
    ]
  },
  {
    id:'keo-lech', title:'Kéo lệch quân phòng thủ',
    intro:'Tìm quân đang bảo vệ mục tiêu của em. Đôi khi chỉ một nước chiếu đã buộc nó phải rời vị trí. Trước khi thí quân, hãy tính xem mình có thể lấy lại quân gì.',
    tasks:[
      {
        fen:'3r2k1/6pp/8/3q4/8/B3N3/8/K4R2 w - - 0 1',
        prompt:'Hậu d5 đang được xe d8 bảo vệ. Thí xe trắng bằng một nước chiếu rồi dùng mã bắt hậu.',
        hint:'Tượng a3 canh f8 nên vua đen không thể bắt xe ở đó. Quân nào bắt buộc phải làm thay?',
        lines:[['f1f8','d8f8','e3d5']],
        why:'Xe đen bị kéo từ d8 sang f8. Mã bắt được hậu trên d5 mà không còn bị xe bắt lại.'
      },
      {
        fen:'3q1r1k/7p/8/4N3/8/8/8/1K1Q2R1 w - - 0 1',
        prompt:'Thí mã để kéo xe f8 khỏi hàng cuối, rồi dùng hậu trắng bắt hậu đen.',
        hint:'Xe trắng giữ cột g. Tìm ô trên cột f mà mã có thể tới để chiếu vua h8.',
        lines:[['e5f7','f8f7','d1d8']],
        why:'Vua đen không thể chạy qua cột g nên xe phải bắt mã. Hậu trắng lấy hậu d8 còn kèm theo một nước chiếu.'
      }
    ]
  },
  {
    id:'nhu-quan', title:'Nhử quân vào bẫy',
    intro:'Đòn thu hút ép một quân địch tới đúng ô em cần. Hãy hình dung đòn kết thúc trước rồi tìm nước chiếu khiến đối thủ phải tự bước vào bẫy.',
    tasks:[
      {
        fen:'3q2k1/6p1/6B1/4N3/8/8/8/1K5R w - - 0 1',
        prompt:'Thí xe để nhử vua đen vào góc, rồi dùng mã tấn công cả vua và hậu để lấy hậu.',
        hint:'Nếu vua ở h8, mã trên f7 sẽ tấn công cả h8 lẫn d8. Tượng g6 bảo vệ f7.',
        lines:[['h1h8','g8h8','e5f7','h8g8','f7d8']],
        why:'Sau khi bắt xe, vua vào đúng tầm của mã. Đen phải thoát chiếu và để mất hậu.'
      },
      {
        fen:'6k1/8/8/5q2/8/n7/PP6/K1R5 b - - 0 1',
        prompt:'Cầm Đen. Thí hậu để nhử xe trắng tới sát vua mình, rồi dùng mã chiếu hết.',
        hint:'Mã a3 canh b1. Nếu hậu tới b1 chiếu, chỉ xe trắng mới bắt được hậu.',
        lines:[['f5b1','c1b1','a3c2']],
        why:'Xe b1 và hai tốt trắng vây kín vua a1. Mã đen tới c2 chiếu hết. Đây là thế chiếu hết ngạt.'
      }
    ]
  },
  {
    id:'don-duong', title:'Dọn đường bằng nước chiếu',
    intro:'Đôi khi quân nhà đứng ngay trên đường đi của một quân khác. Hãy thử dời nó đi kèm một nước chiếu để đối thủ phải đối phó ngay, cho em thời gian làm tiếp kế hoạch.',
    tasks:[
      {
        fen:'7k/6pp/6B1/4N3/8/8/8/K3R3 w - - 0 1',
        prompt:'Dùng mã chiếu để mở cột cho xe, sau đó cho xe chiếu hết.',
        hint:'Mã cần rời e5 và chiếu vua h8. Tượng g6 sẽ bảo vệ mã trên ô mới.',
        lines:[['e5f7','h8g8','e1e8']],
        why:'Mã rời e5 nên xe đi thẳng tới e8. Vua đen không thể bắt mã ở f7 để thoát thân vì tượng đang canh ô ấy.'
      },
      {
        fen:'3R4/k2P4/2K5/8/7r/8/8/8 w - - 0 1',
        prompt:'Thí xe bằng một nước chiếu để dọn ô phong cấp. Phong hậu kèm chiếu, rồi bắt xe đen.',
        hint:'Đưa xe đến góc a8. Sau khi tốt phong hậu, hãy nhìn dọc đường chéo từ d8 đến h4.',
        lines:[['d8a8','a7a8','d7d8q','a8a7','d8h4']],
        why:'Vua bị kéo về a8 đúng lúc d8 trống. Hậu mới vừa chiếu vừa đánh xe h4, giúp Trắng còn hậu đấu với vua trơ.'
      }
    ]
  },
  {
    id:'chon-phong-cap', title:'Chọn quân khi phong cấp',
    intro:'Trước khi chọn hậu, hãy xem một quân khác có thể chiếu theo cách đặc biệt hoặc để lại đúng một ô chạy cho vua địch hay không. Thử tính cả lượt đáp của đối thủ.',
    tasks:[
      {
        fen:'8/2P1k3/1q6/8/8/8/8/7K w - - 0 1',
        prompt:'Phong cấp để tấn công đồng thời vua và hậu đen. Sau đó bắt hậu để đưa ván cờ về hòa.',
        hint:'Từ c8, quân nào có thể cùng lúc đánh vào e7 và b6?',
        lines:[['c7c8n','e7d7','c8b6']],
        why:'Mã mới chiếu vua e7 và nhắm hậu b6. Khi hậu bị bắt, một vua và một mã không thể chiếu hết vua trơ.'
      },
      {
        fen:'8/k1P5/2K5/8/8/8/8/8 w - - 0 1',
        prompt:'Chọn quân phong cấp để tránh hòa bí, rồi chiếu hết ngay ở lượt tiếp theo.',
        hint:'Hậu c8 sẽ khóa cả a6. Chọn quân giữ hàng 8 mà vẫn cho vua đen chạy xuống a6.',
        lines:[['c7c8r','a7a6','c8a8']],
        why:'Xe c8 chừa đúng ô a6. Khi vua đen tới đó, vua c6 giữ b5, b6 và b7 để xe chiếu hết từ a8.'
      }
    ]
  },
  {
    id:'chieu-het-hai', title:'Chiếu hết trong hai nước',
    intro:'Hãy tính hai lượt của em và một lượt đáp ở giữa. Nước đầu có thể rất nhẹ nhàng. Thử tìm cách chỉ chừa cho đối thủ một ô chạy duy nhất rồi chuẩn bị chiếu vào ô ấy.',
    tasks:[
      {
        fen:'7k/R7/5K2/8/8/8/8/8 w - - 0 1',
        prompt:'Trắng đi trước. Chiếu hết trong hai nước.',
        hint:'Xe a7 đã làm tốt việc của mình. Hãy dùng vua tiến gần hơn để chuẩn bị canh ba ô trên hàng 7.',
        mateIn:2,
        why:'Vua g6 đợi vua đen bước tới g8. Lúc này hai vua đối diện nhau, xe chỉ cần lên a8 chiếu hết.'
      },
      {
        fen:'4r3/8/8/8/8/k7/8/1K6 b - - 0 1',
        prompt:'Đen đi trước. Tìm cách ép vua trắng vào góc rồi chiếu hết trong hai nước.',
        hint:'Vua a3 giữ a2 và b2. Chuyển xe sang cột có thể khóa cả c1 và c2.',
        mateIn:2,
        why:'Xe đen sang c8 khóa c1 và c2. Vua trắng chỉ còn a1, rồi xe tới c1 chiếu hết.'
      }
    ]
  },
  {
    id:'chieu-het-ba', title:'Chiếu hết trong ba nước',
    intro:'Bây giờ em cần nhìn trước năm lượt đi của hai bên. Hãy hình dung thế chiếu hết, tính ngược xem còn thiếu điều gì, rồi kiểm tra từng cách đối thủ có thể thoát.',
    tasks:[
      {
        fen:'6k1/8/8/7K/8/8/8/1R6 w - - 0 1',
        prompt:'Trắng đi trước. Phối hợp vua và xe để buộc Đen bị chiếu hết trong ba nước.',
        hint:'Đưa vua lên g6, rồi dùng xe dựng một bức tường dọc để vua đen phải quay lại.',
        mateIn:3,
        why:'Vua trắng chiếm g6. Khi vua đen đến f8, xe chặn cột e buộc vua quay lại g8, vừa đúng lúc để xe chiếu hết.'
      },
      {
        fen:'5rk1/5Npp/8/8/2Q5/8/8/1K6 w - - 0 1',
        prompt:'Thử thách cuối. Phối hợp hậu và mã để chiếu hết trong ba nước.',
        hint:'Tìm một nước mã chiếu đôi cùng hậu c4. Sau đó nhớ lại cách nhử xe đối thủ vào ô cạnh vua.',
        mateIn:3,
        why:'Mã tới h6 chiếu đôi cùng hậu. Hậu thí ở g8 kéo xe đen về sát vua h8. Mã quay lại f7 để chiếu hết ngạt.'
      }
    ]
  }
];
