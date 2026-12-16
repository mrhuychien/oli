// Chặng 4. Các biến hướng dẫn có đích cụ thể. Với mateIn, công cụ dựng tự tìm lời giải.
globalThis.OliElite = [
  {
    id:'dot-pha-tot', title:'Đột phá bằng ba tốt',
    intro:'Ba tốt đối đầu ba tốt. Hãy tính ngược từ ô phong cấp. Em muốn kéo cả hai tốt đang cản đường ra khỏi cột của tốt sẽ về đích.',
    tasks:[
      {
        fen:'7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',
        prompt:'Tạo tốt thông ở cột a trong ba nước. Oli sẽ dùng tốt a7 bắt quân đầu tiên em thí.',
        hint:'Đẩy tốt giữa. Khi tốt a7 rời cột, hãy kéo tốt b7 về phía cột c.',
        lines:[['b5b6','a7b6','c5c6','b7c6','a5a6']],
        why:'Cả hai tốt đen vừa bắt quân đều đã ngang hàng với a6. Tốt a6 còn hai bước đến a8 và vua h8 ở quá xa.'
      },
      {
        fen:'7k/pp6/1p6/P1P5/8/8/8/7K w - - 0 2',
        prompt:'Lần này Đen vừa dùng tốt c7 bắt ở b6. Thí thêm một tốt để đưa tốt c lên hàng 7.',
        hint:'Mồi tốt b7 sang a6. Tốt b6 đi về hàng 5 nên không thể bắt tốt sẽ lên c6.',
        lines:[['a5a6','b7a6','c5c6','h8g7','c6c7']],
        why:'Đen đổi bên bắt, em đổi bên đột phá. Vua g7 không kịp đến c8 để cản phong cấp.'
      }
    ]
  },
  {
    id:'hai-muc-tieu', title:'Cuộc đua của Réti',
    intro:'Vua đi chéo có thể vừa đuổi tốt đối phương vừa đến gần tốt nhà. Hãy giữ cả hai kế hoạch cho tới khi thấy đối thủ chọn hướng nào.',
    tasks:[
      {
        fen:'7K/8/k1P5/7p/8/8/8/8 w - - 0 1',
        prompt:'Đen đẩy tốt h trước. Đi chéo về trung tâm rồi đến bảo vệ tốt c6 để hai bên cùng phong hậu.',
        hint:'Đi qua g7, f6 và e5. Sau khi tốt đen tới h3, đến d6 để giữ ô c7.',
        lines:[['h8g7','h5h4','g7f6','a6b6','f6e5','h4h3','e5d6','h3h2','c6c7','h2h1q','c7c8q']],
        why:'Vua d6 bảo vệ c7 nên Đen không bắt được tốt. Trắng tuy phong sau một lượt vẫn kịp có hậu.'
      },
      {
        fen:'8/6K1/1kP5/7p/8/8/8/8 w - - 1 2',
        prompt:'Đen chọn đến b6 trước. Hãy tiếp tục đi chéo rồi đổi hướng khi vua đen bắt tốt c6. Cứu hòa bằng cách bắt tốt h.',
        hint:'Đi f6. Khi vua đen mất một lượt bắt tốt, quay sang g5 để đón tốt h.',
        lines:[['g7f6','b6c6','f6g5','h5h4','g5h4']], goal:'bare',
        why:'Vua đen mất một lượt ở c6. Nhờ đứng sẵn tại f6, vua trắng vừa kịp trở về. Bàn chỉ còn hai vua.'
      }
    ]
  },
  {
    id:'bay-hoa-bi', title:'Thí quân để cứu hòa',
    intro:'Nếu vua mình không bị chiếu nhưng không còn ô đi, hãy kiểm tra xem em có thể buộc đối thủ bắt quân cuối cùng của mình hay không.',
    tasks:[
      {
        fen:'8/8/Q7/8/8/6q1/5k2/7K w - - 0 1',
        prompt:'Vua trắng bị nhốt ở h1. Thí hậu bằng một nước chiếu buộc vua đen bắt và làm Trắng hết nước đi.',
        hint:'Chiếu ở một ô cạnh vua f2. Hậu trắng phải khống chế cả e1 và e3 trước khi bị bắt.',
        lines:[['a6e2','f2e2']], goal:'stalemate',forced:true,
        why:'Vua e2 không còn giữ g1, nhưng hậu g3 đã kiểm soát g1, g2 và h2. Vua h1 an toàn mà không thể đi.'
      },
      {
        fen:'2Q5/8/8/8/3r4/8/2K5/k7 b - - 0 1',
        prompt:'Đối thủ vừa phong hậu. Cầm Đen, chiếu bằng xe để dụ hậu bắt xe trên cột c. Tìm thế hòa bí sau khi Oli bắt.',
        hint:'Chiếu dọc cột c mà vẫn đứng trên đường của hậu c8. Khi hậu bắt xe, nó phải kiểm soát a2.',
        lines:[['d4c4','c8c4']], goal:'stalemate',
        why:'Hậu c4 khóa a2, vua c2 giữ b1 và b2. Đen hết nước nhưng không bị chiếu. Đây là cái bẫy trong thế Saavedra.'
      }
    ]
  },
  {
    id:'saavedra', title:'Cạm bẫy Saavedra',
    intro:'Cầm Trắng để phá bẫy vừa gặp. Trước khi phong cấp, hãy nhìn xem hậu có vô tình lấy mất ô chạy cuối cùng của vua địch hay không.',
    tasks:[
      {
        fen:'8/8/1KP5/3r4/8/8/8/k7 w - - 0 1',
        prompt:'Đưa tốt lên c7. Tránh ba lần chiếu dọc cột b rồi tới c2 để khống chế ô d3.',
        hint:'Sau khi đẩy tốt, đi vua xuống b5, b4, b3. Khi xe đến d3, rẽ sang c2.',
        lines:[['c6c7','d5d6','b6b5','d6d5','b5b4','d5d4','b4b3','d4d3','b3c2']],
        why:'Vua c2 tấn công xe d3 và giữ ô d2. Nếu xe lại chiếu ở d2 thì vua có thể bắt ngay.'
      },
      {
        fen:'8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1',
        prompt:'Xe vừa lùi về d4. Phong cấp để dọa chiếu hết ở c1, rồi dùng vua vừa đánh xe vừa giữ mối đe dọa ấy.',
        hint:'Cần một quân đi dọc cột c mà sau khi bắt ở c4 vẫn chừa ô a2. Khi xe đen tới a4, vua hãy đi b3.',
        traps:{c7c8q:'Nếu phong hậu, Đen có thể chiếu bằng xe ở c4. Hậu bắt xe thì hòa bí. Quân nào không kiểm soát đường chéo c4–a2?'},
        lines:[['c7c8r','d4a4','c2b3']],
        why:'Xe trắng ở c8 chỉ đi thẳng. Vua b3 vừa đánh xe a4 vừa giữ a2 và b2. Đen phải giải quyết cả nguy cơ mất xe và bị chiếu hết ở c1.'
      }
    ]
  },
  {
    id:'chieu-lien-tuc', title:'Buộc lặp thế cờ',
    intro:'Em có thể yêu cầu hòa khi cùng một thế cờ xuất hiện lần thứ ba, cùng bên đi và cùng những quyền đi quân. Thử ép đối thủ quay về đúng vị trí bằng các nước chiếu.',
    tasks:[
      {
        fen:'r4r1k/5p1p/8/6Q1/8/8/8/7K w - - 0 1',
        prompt:'Dùng hậu luân phiên chiếu chéo rồi chiếu dọc. Lặp lại thế sau lần chiếu đầu tiên đủ ba lần.',
        hint:'Bắt đầu từ f6. Khi vua chạy về g8, quay lại g5. Lặp đường đi này tới khi em chiếu ở f6 lần thứ ba.',
        lines:[['g5f6','h8g8','f6g5','g8h8','g5f6','h8g8','f6g5','g8h8','g5f6']], goal:'repeat',forced:true,
        why:'Xe f8 và các tốt đen tự cản vua. Sau ba lần hậu đến f6 với Đen đến lượt, bên đi có quyền yêu cầu hòa.'
      },
      {
        fen:'4r3/8/8/8/8/2k3n1/2P2P2/2RK1R2 b - - 0 1',
        prompt:'Đen đang kém quân. Chỉ di chuyển xe trên hàng 8 để buộc Trắng lặp lại thế bị chiếu ba lần trên cột d.',
        hint:'Vua c3 giữ d2, mã g3 giữ e2 và tốt trắng chặn f2. Đưa xe tới d8 rồi e8, tiếp tục theo vua trắng.',
        lines:[['e8d8','d1e1','d8e8','e1d1','e8d8','d1e1','d8e8','e1d1','e8d8']], goal:'repeat',forced:true,
        why:'Hai xe trắng chiếm c1 và f1. Vua trắng chỉ đi qua lại giữa d1 và e1. Em có thể yêu cầu hòa ngay khi chuẩn bị lặp thế lần thứ ba.'
      }
    ]
  },
  {
    id:'cau-xe', title:'Dựng cầu và phá cầu',
    intro:'Khi tốt chỉ còn một bước, xe đối thủ thường chiếu từ xa. Nếu cầm bên mạnh, em đưa xe lên hàng 4 để che vua. Khi phòng thủ, em cần chọn đúng lúc chuyển xe ra sau.',
    tasks:[
      {
        fen:'3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1',
        prompt:'Dựng cầu Lucena. Đưa xe lên hàng 4, rời ô phong cấp qua e7 rồi đi vua qua d6, e6 và d5. Chặn lần chiếu cuối bằng xe.',
        hint:'Giữ xe trên cột f lúc đầu. Ở d5 vua sẽ bảo vệ chiếc xe khi nó sang d4.',
        lines:[['f1f4','g7g6','d8e7','c2e2','e7d6','e2d2','d6e6','d2e2','e6d5','e2d2','f4d4']],
        why:'Xe d4 đứng giữa vua d5 và xe đen d2. Nếu Đen đổi xe, vua trắng lấy lại ở d4 và tốt d7 sẵn sàng phong cấp.'
      },
      {
        fen:'8/4k3/8/3K4/4P3/8/8/R6r b - - 0 1',
        prompt:'Cầm Đen. Chặn hàng 6 bằng xe, tránh chiếu ở e8. Khi tốt tiến lên e5, lùi xe về h1 rồi chiếu vua trắng từ phía sau.',
        hint:'Đi h6, chờ tốt rời hàng 4 rồi về h1. Khi vua lên d6, chuyển xe tới d1.',
        lines:[['h1h6','a1a7','e7e8','e4e5','h6h1','d5d6','h1d1']],
        why:'Xe ban đầu ngăn vua trắng lên hàng 6. Khi tốt đã ở e5, xe đen đổi sang chiếu từ sau. Đây là ý tưởng phòng thủ Philidor.'
      }
    ]
  },
  {
    id:'bay-khai-cuoc', title:'Cái giá của quân tham',
    intro:'Một quân có vẻ được cho không có thể là mồi nhử. Hãy thử hai biến khai cuộc khi đối thủ chọn bắt quân và để vua ở giữa bàn.',
    tasks:[
      {
        fen:'rn1qkbnr/ppp2pp1/3p3p/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
        prompt:'Dùng mã f3 ăn tốt ở trung tâm và mở đường cho tượng đen bắt hậu. Khi Đen nhận mồi, thí tượng ở f7 rồi chiếu hết bằng mã còn lại.',
        hint:'Mã e5 kiểm soát f7. Sau khi vua phải đến e7, hãy đưa mã c3 vào d5.',
        lines:[['f3e5','g4d1','c4f7','e8e7','c3d5']],goal:'mate',
        why:'Trong biến Légal này, mã d5 chiếu, mã e5 giữ d7 và f7, tượng f7 khóa e8 và e6. Kế hoạch dựa vào việc Đen chọn bắt hậu.'
      },
      {
        fen:'r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4',
        prompt:'Cầm Đen. Dùng hậu đánh đôi mã e5 và tốt g2. Khi mã lấy f7, bắt tốt g2, chiếu bằng hậu ở e4 rồi dùng mã kết thúc.',
        hint:'Chuyển hậu d8 tới g5. Khi tượng trắng chắn ở e2, tìm ô chiếu gần vua trên cột f.',
        lines:[['d8g5','e5f7','g5g2','h1f1','g2e4','c4e2','d4f3']],goal:'mate',
        why:'Mã f3 chiếu. Tượng e2 không thể bắt mã vì sẽ mở đường cho hậu e4 chiếu vua. Các quân trắng tự khóa ô chạy.'
      }
    ]
  },
  {
    id:'nuoc-dac-biet', title:'Chiếu hết bằng luật đặc biệt',
    intro:'Có những nước làm thay đổi cùng lúc ba hoặc bốn ô. Trước khi đi, hãy hình dung những quân nào rời chỗ và đường tấn công nào sẽ mở ra.',
    tasks:[
      {
        fen:'8/8/7p/R3Pp1k/4BK1p/8/8/8 w - f6 0 32',
        prompt:'Đen vừa đẩy tốt từ f7 đến f5. Tìm nước chiếu hết ngay nhờ mở cùng lúc đường xe và đường tượng.',
        hint:'Nếu e5 và f5 cùng trống, xe a5 sẽ chiếu và tượng e4 sẽ giữ g6.',
        mate:true,why:'Bắt qua đường đưa tốt lên f6 và lấy đi tốt f5. Vua trắng giữ g4, tượng giữ g6 và hai tốt đen chặn h4, h6.'
      },
      {
        fen:'5k2/p3p1p1/3N4/8/2r5/8/8/4KB1R w K - 0 1',
        prompt:'Vua e1 và xe h1 chưa đi. Dùng tượng bắt xe ở c4 rồi chiếu hết bằng nước di chuyển đồng thời hai quân.',
        hint:'Tượng c4 giữ g8, mã d6 giữ e8. Khi đến lượt, hãy đưa vua sang g1.',
        traps:{h1f1:'Xe f1 cũng có thể chiếu hết. Câu này yêu cầu di chuyển cả vua và xe trong một nước. Hãy thử nhập thành.'},
        lines:[['f1c4','a7a6','e1g1']],goal:'mate',
        why:'Nhập thành gần đưa xe tới f1 chiếu dọc. Vua đen không thể sang e8 hoặc g8. Hai tốt e7 và g7 cản luôn hai ô còn lại.'
      }
    ]
  },
  {
    id:'chieu-het-bon', title:'Bốn nước khóa biên',
    intro:'Hãy đếm số ô vua địch còn có thể dùng. Đưa vua mình đến gần trước khi chiếu. Nếu thấy hai đường thắng, em có thể chọn một trong hai.',
    tasks:[
      {
        fen:'7k/R7/8/3K4/8/8/8/8 w - - 0 1',mateIn:4,
        prompt:'Giữ vua đen trên hàng cuối và buộc chiếu hết trong bốn nước.',
        hint:'Xe đã giữ hàng 7. Đi vua sang cột e, rồi đến f6. Chỉ chiếu khi vua trắng đã giữ đủ các ô thoát.',
        why:'Vua trắng tới g6 đúng lúc vua đen phải quay về g8. Xe lên hàng 8 chiếu khi mọi ô xuống hàng 7 đều bị khóa.'
      },
      {
        fen:'k7/8/8/8/4K3/8/7Q/8 w - - 0 1',mateIn:4,
        prompt:'Dùng vua và hậu chiếu hết trong bốn nước. Đừng để vua đen bị hòa bí trong góc.',
        hint:'Thử đặt hậu ở h7 hoặc b2 để ép vua đi dọc một cạnh bàn. Sau đó rút ngắn khoảng cách bằng vua.',
        why:'Hậu tạo một hàng rào chỉ cách mép một ô. Khi vua trắng tới đủ gần, hậu có thể áp sát để chiếu hết mà vẫn được bảo vệ.'
      }
    ]
  },
  {
    id:'luoi-quan-nhe', title:'Lưới chiếu của quân nhẹ',
    intro:'Một tượng chỉ giữ được các ô cùng màu. Hãy giao những ô còn lại cho vua, mã hoặc tượng thứ hai. Đôi khi cần một nước chờ để vua đối thủ tự bước vào lưới.',
    tasks:[
      {
        fen:'7k/8/8/5K2/8/8/3B4/5B2 w - - 0 1',mateIn:4,
        prompt:'Phối hợp hai tượng để chiếu hết trong bốn nước. Tìm cách buộc vua đen trở lại g8.',
        hint:'Đưa vua tới g6. Tượng d2 đi đường vòng qua h6 rồi g7. Tượng f1 sẽ hoàn tất công việc.',
        why:'Tượng g7 chặn f8 và h8. Vua g6 giữ hàng 7. Tượng c4 chiếu theo đường chéo tới g8.'
      },
      {
        fen:'7k/8/5K2/8/4N3/8/8/2B5 w - - 0 1',mateIn:4,
        prompt:'Lần này chỉ còn một tượng và một mã. Ép chiếu hết trong bốn nước.',
        hint:'Vua tới g6. Tượng c1 cần hai lượt để tới g7 qua h6. Từ đâu mã có thể chiếu vua g8?',
        why:'Tượng phụ trách hai ô f8 và h8. Mã f6 chiếu g8 bằng một nước nhảy nên Đen không thể chắn.'
      }
    ]
  },
  {
    id:'chieu-het-nam', title:'Năm nước giành chiến thắng',
    intro:'Tính ngược từ thế chiếu hết và đếm xem em còn bao nhiêu lượt cho từng quân. Oli chọn một cách đỡ kéo dài ván cờ.',
    tasks:[
      {
        fen:'7k/8/5K2/4P3/8/8/8/8 w - - 0 1',mateIn:5,
        prompt:'Trắng đi trước. Phong tốt và chiếu hết trong tổng cộng năm nước của Trắng.',
        hint:'Tiến tốt ngay. Nếu phong cấp sau ba nước, em còn hai lượt để chặn đường chạy và chiếu hết.',
        why:'Vua trắng khống chế các ô gần góc. Tốt lên hàng cuối đúng lúc để quân mới có đủ hai lượt hoàn thành lưới chiếu.'
      },
      {
        fen:'r7/8/8/5k2/8/8/8/7K b - - 0 1',mateIn:5,
        prompt:'Đen đi trước. Dùng vua và xe ép vua trắng vào thế chiếu hết trong năm nước.',
        hint:'Tiến vua tới g4. Sau khi vua trắng thoát góc, chuyển xe sang cột f để chặn đường chạy sang trái trên bàn nhìn từ phía Trắng.',
        why:'Xe cắt cột f, vua đen áp sát từ phía trong. Khi vua trắng bị khóa trên cột h, xe trở lại cột h để kết thúc.'
      }
    ]
  },
  {
    id:'dinh-cao', title:'Tốt nghiệp cùng tượng và mã',
    intro:'Vua, tượng và mã phải phối hợp chính xác. Hãy tìm góc có màu trùng với ô của tượng, dùng vua giữ một phía và tính đường mã tới ô khóa cuối cùng.',
    tasks:[
      {
        fen:'7k/8/4K3/8/4N3/8/8/2B5 w - - 0 1',mateIn:5,
        prompt:'Ép vua đen về h8 và chiếu hết trong năm nước. Mã cần thực hiện một hành trình nhiều bước.',
        hint:'Vua đến f7 để chặn g8 và g7. Mã cần tới f8 để giữ h7. Tìm đường qua c5 và e6.',
        why:'Vua f7 khóa cột g ở sát góc. Mã f8 giữ h7. Tượng có thể chiếu dọc đường chéo b2–h8.'
      },
      {
        fen:'7k/8/5K2/8/8/2N5/8/2B5 w - - 0 1',mateIn:5,
        prompt:'Thử thách cuối. Cùng một góc nhưng mã ở xa hơn. Hãy chiếu hết trong năm nước.',
        hint:'Đưa vua lên g6. Tính cách cho tượng tới h6 và mã tới f6 qua e4. Chú ý thứ tự để tránh hòa bí.',
        why:'Vua g6 chặn đường xuống hàng 7. Tượng và mã phối hợp để vua đối phương hết cả hai lối thoát dọc hàng 8.'
      }
    ]
  }
];
