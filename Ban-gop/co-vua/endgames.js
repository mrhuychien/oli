// Vị trí tự soạn. Các chuỗi là biến minh họa, chỉ gắn forced khi bên đáp có đúng một nước.
globalThis.OliEndgames = [
  {
    id:'tc-cap-tot', title:'Hai tốt đi cùng nhau',
    intro:'Hai tốt đứng cạnh nhau trên cùng hàng. Khi một bạn tiến lên một ô, bạn kia đứng lại để bảo vệ theo đường chéo.',
    tasks:[
      {
        fen:'8/8/4k3/8/2PP4/8/1K6/8 w - -',
        prompt:'Đẩy một tốt lên chiếu. Tốt còn lại phải bảo vệ bạn.',
        hint:'Tốt trắng muốn chiếu vua e6 phải đứng ở d5 hoặc f5.',
        accept:['d4d5'],
        why:'Tốt d5 chiếu vua e6. Vua đen không thể bắt vì tốt c4 đang giữ d5.'
      },
      {
        fen:'8/7k/8/2pp4/8/1K6/8/8 b - -',
        prompt:'Dùng tốt chiếu. Khi vua trắng lùi, đưa hai tốt về cùng hàng.',
        hint:'Tốt đen tiến về hàng 1. Bạn bên cột c đi trước.',
        lines:[['c5c4','b3c2','d5d4']],
        why:'Tốt d5 che cho bạn ở c4. Khi vua trắng đi xa, tốt d mới tiến ngang hàng với bạn.'
      },
      {
        fen:'1r6/7k/2PP4/8/8/8/K7/8 w - -',
        prompt:'Đẩy tốt c lên trước. Khi xe chặn nó, dùng tốt kia đuổi xe.',
        hint:'Nhìn chéo từ d7 lên c8.',
        lines:[['c6c7','b8c8','d6d7']],
        why:'Xe chặn được một tốt thì tốt kia tiến tới tấn công xe. Nếu xe bắt tốt c7, tốt d7 có thể phong cấp.'
      }
    ]
  },
  {
    id:'tc-de-danh', title:'Để dành một nước tốt',
    intro:'Hai vua đối mặt, cách nhau một ô trống. Thử đi một tốt ở xa để vua mình được đứng yên chờ đối thủ nhường đường.',
    tasks:[
      {
        fen:'8/2k5/8/2K5/2P4P/8/8/8 w - -',
        prompt:'Giữ vua đứng yên một lượt. Khi vua đen sang cột d, lách lên hàng 6 ở cột b.',
        hint:'Tốt c4 đang bị vua nhà chắn. Em còn tốt nào khác?',
        lines:[['h4h5','c7d7','c5b6']],
        why:'Vua đen vừa rời c7 nên b6 đã an toàn. Vua trắng có thể đi trước mở đường cho tốt c4.'
      },
      {
        fen:'8/8/p7/4p3/4k3/8/4K3/8 b - -',
        prompt:'Đến lượt Đen. Chờ bằng một nước tốt rồi đưa vua lên hàng 3 ở cột f.',
        hint:'Cho tốt ở mép bàn bước một ô. Khi vua trắng sang cột d, nhìn sang cột f.',
        lines:[['a6a5','e2d2','e4f3']],
        why:'Vua trắng rời e2 nên hết canh f3. Vua đen qua được hàng 3 mà vẫn đứng trước tốt e5.'
      },
      {
        fen:'8/5k2/p7/5K2/P3P3/8/7P/8 w - -',
        prompt:'Đưa tốt h tới hàng 4 trong hai lượt để chờ. Sau đó đưa vua sang cột g trên hàng 6.',
        hint:'Nếu đi một lần hai ô thì tới h4 quá sớm. Hãy chia thành hai bước ngắn.',
        lines:[['h2h3','a6a5','h3h4','f7e7','f5g6']],
        why:'Khi tốt a5 bị chặn, Đen chỉ còn nước đi vua. Trong biến này vua đen sang e7, nhường ô g6.'
      }
    ]
  },
  {
    id:'tc-goc', title:'Ai tới góc trước?',
    intro:'Tốt ở cột a hoặc h chỉ có thể bắt về một phía. Hãy tìm ô phong cấp, rồi xem vua đỡ tốt có thể đứng ngay ở đó không.',
    tasks:[
      {
        fen:'2k5/8/PK6/8/8/8/8/8 b - -',
        prompt:'Đi dọc hàng 8 để đưa vua đen đến góc chặn tốt trắng.',
        hint:'Ghép hai bước ngang. Vua trắng ở b6 giữ ô a7 nên đừng tìm cách bắt tốt.',
        lines:[['c8b8','a6a7','b8a8']],
        why:'Vua đen chiếm a8. Tốt a7 hết đường tiến và không thể bắt thẳng về phía trước.'
      },
      {
        fen:'8/8/3b4/8/6k1/7p/8/6K1 w - -',
        prompt:'Đặt vua trắng ngay trên ô mà tốt đen muốn phong cấp.',
        hint:'Tốt h3 đi về hàng 1. Tượng d6 chạy trên những ô khác màu với góc em cần.',
        accept:['g1h1'],
        why:'Vua trắng chặn đường ở h1. Tượng đen không thể chiếu vua khi vua đứng ở góc khác màu với tượng.'
      },
      {
        fen:'1k6/8/PK6/3B4/8/8/8/8 w - -',
        prompt:'Lần này tượng giữ được góc. Dùng tốt chiếu rồi phong hậu.',
        hint:'Ô a8 nằm trên đường chéo từ d5 qua c6 và b7.',
        lines:[['a6a7','b8c8','a7a8q']],
        why:'Vua b6 giữ a7, tượng d5 giữ a8. Sau khi tốt chiếu, vua đen phải chạy sang c8. Hậu mới lại chiếu ngang hàng 8.'
      }
    ]
  },
  {
    id:'tc-keo-vua', title:'Kéo vua đi xa',
    intro:'Nếu vua đối thủ phải đuổi theo một tốt ở mép bàn, em có thời gian sang phía bên kia. Hãy nhìn cả hai cánh.',
    tasks:[
      {
        fen:'8/8/3k1p2/P7/4K3/8/8/8 w - -',
        prompt:'Đẩy tốt ở biên để dụ vua đen đi xa. Sau đó đưa vua mình tới cột f và bắt tốt đen.',
        hint:'Vua trắng đi chéo đến f5 trước khi bắt tốt.',
        lines:[['a5a6','d6c6','e4f5','c6b6','f5f6']],
        why:'Vua đen đuổi tốt a nên vua trắng có thể bắt tốt f6. Nếu Đen bắt nốt tốt a6, chỉ còn hai vua và ván cờ hòa.'
      },
      {
        fen:'8/8/8/2p1k3/7p/3P1K2/8/8 b - -',
        prompt:'Cho tốt h chạy. Khi vua trắng đuổi theo, đưa vua đen tới cột d và bắt tốt.',
        hint:'Từ d4, vua đen có thể lấy tốt d3 khi vua trắng sang h3.',
        lines:[['h4h3','f3g3','e5d4','g3h3','d4d3']],
        why:'Đen mất tốt h nhưng bắt được tốt d3. Vua đen còn một tốt c5 để đưa về hàng 1.'
      },
      {
        fen:'2k5/4K3/1P1P4/8/8/8/8/8 w - -',
        prompt:'Dùng tốt cột b chiếu để kéo vua đi. Sau đó đưa tốt kia lên phong hậu.',
        hint:'Khi vua đen bắt tốt b7, cột d đã mở. Vua e7 giữ ô phong cấp.',
        lines:[['b6b7','c8b7','d6d7','b7c7','d7d8q']],
        why:'Tốt b7 kéo vua đen lệch khỏi cột c. Khi vua đen quay về c7, hậu mới ở d8 chiếu chéo và được vua e7 bảo vệ.'
      }
    ]
  },
  {
    id:'tc-doi-xe', title:'Đổi xe để dọn đường',
    intro:'Trước khi đổi xe, đếm xem tốt cần mấy bước để phong cấp. Nếu hai xe cùng rời bàn, vua đối thủ có tới kịp không?',
    tasks:[
      {
        fen:'5rk1/8/2PK4/8/8/8/8/5R2 w - -',
        prompt:'Bắt xe kèm chiếu. Sau khi hai xe rời bàn, đưa tốt lên phong hậu.',
        hint:'Xe trắng đi thẳng trên cột f. Tốt còn cách đích hai bước.',
        lines:[['f1f8','g8f8','c6c7','f8e8','c7c8q']],
        why:'Vua đen phải đi một quãng xa từ f8. Khi vua tới e8, tốt đã kịp phong hậu và chiếu.'
      },
      {
        fen:'8/8/r7/8/1pk5/6R1/7K/8 b - -',
        prompt:'Đặt xe đen vào chỗ được tốt bảo vệ trên hàng 3. Nếu Trắng đổi xe, hãy bắt lại.',
        hint:'Tốt b4 giữ a3 và c3. Xe a6 tới được ô nào?',
        lines:[['a6a3','g3a3','b4a3']],
        why:'Sau khi bắt xe, tốt chuyển từ cột b sang cột a. Đường tới a1 đã trống và vua trắng còn ở tận h2.'
      },
      {
        fen:'2r3k1/1RP5/3K4/8/8/8/8/8 w - -',
        prompt:'Xe đen chắn trước tốt. Dùng xe dụ nó qua cột b rồi vừa bắt xe vừa phong hậu.',
        hint:'Đưa xe trắng lên hàng 8 để mời xe c8 bắt.',
        lines:[['b7b8','c8b8','c7b8q']],
        why:'Tốt không thể bắt thẳng xe ở c8. Khi xe đen tới b8, tốt bắt chéo, phong hậu và chiếu vua g8.'
      }
    ]
  },
  {
    id:'tc-cat-vua', title:'Xe cắt đường vua',
    intro:'Xe có thể canh cả một cột trống. Vua đối thủ phải tìm cách vượt qua đường canh ấy mới đến gần được tốt.',
    tasks:[
      {
        fen:'8/8/4k3/8/PK6/7R/8/8 w - -',
        prompt:'Dựng một đường canh dọc giữa hai vua, sát cột của vua trắng.',
        hint:'Xe đi ngang hàng 3. Cột cần canh nằm giữa cột b và cột d.',
        accept:['h3c3'],
        why:'Xe c3 canh dọc cột c. Nếu đường xe vẫn trống, vua đen không thể bước từ cột d sang cột c.'
      },
      {
        fen:'8/8/r7/7k/7p/3K4/8/8 b - -',
        prompt:'Chặn đường vua trắng bằng cách đặt xe trên cột cách tốt h hai cột. Sau đó đẩy tốt.',
        hint:'Xe đứng ở hàng 6. Khi vua trắng đến e3, hãy xem xe đang giữ ô nào ở hàng 3.',
        lines:[['a6f6','d3e3','h4h3']],
        why:'Từ f6, xe đen canh f3 và các ô lân cận trên cột f. Vua trắng ở e3 vẫn còn xa tốt h3.'
      },
      {
        fen:'8/4k3/8/1PK5/8/8/8/6R1 w - -',
        prompt:'Chiếu dọc từ hàng 1. Khi vua đen né sang cột f, giữ nguyên xe và đưa tốt lên một ô.',
        hint:'Đặt xe cùng cột với vua đen. Sau nước chiếu, cột đó sẽ chia hai vua.',
        lines:[['g1e1','e7f6','b5b6']],
        why:'Xe e1 vừa chiếu vừa chuẩn bị cắt đường quay lại. Tốt b6 vẫn nằm trong tầm bảo vệ của vua c5.'
      }
    ]
  },
  {
    id:'tc-chieu-xien', title:'Chiếu ngang để bắt quân',
    intro:'Nhìn xa hơn vua đang bị chiếu. Nếu vua né sang bên, quân nào phía sau sẽ lộ ra trước xe?',
    tasks:[
      {
        fen:'8/8/r2k4/8/8/7R/1K6/8 w - -',
        prompt:'Chiếu ngang để vua đen rời hàng có xe. Sau đó lấy xe đối thủ.',
        hint:'Trên hàng 6, vua đen đang đứng giữa cột h và xe a6.',
        lines:[['h3h6','d6d7','h6a6']],
        why:'Xe h6 chiếu từ xa. Khi vua đen né lên hàng 7, xe trắng nhìn thẳng tới a6.'
      },
      {
        fen:'8/7k/8/r7/8/3K2R1/8/8 b - -',
        prompt:'Đổi vai. Dùng xe đen chiếu ngang từ cột a rồi bắt xe trắng.',
        hint:'Có thể xếp cả hai xe và vua trắng lên cùng hàng 3.',
        lines:[['a5a3','d3e4','a3g3']],
        why:'Vua trắng rời d3 để thoát chiếu. Xe g3 ở xa vua nên không được bảo vệ.'
      },
      {
        fen:'8/8/8/3k4/K7/8/1p6/7R w - -',
        prompt:'Chiếu ngang trước. Sau đó đưa xe ra sau tốt đen để bắt quân vừa phong cấp.',
        hint:'Lên hàng 5 để chiếu. Khi vua né, nhìn dọc cột b.',
        lines:[['h1h5','d5d4','h5b5','b2b1q','b5b1']],
        why:'Nhờ nước chiếu, xe có thời gian chuyển sang b5. Sau khi tốt thành hậu, cột b đã trống để xe lao xuống bắt hậu.'
      }
    ]
  },
  {
    id:'tc-tuong', title:'Tượng đón đầu tốt',
    intro:'Tìm ô mà tốt sắp đi tới. Nếu ô ấy cùng màu với đường đi của tượng, em có thể đón tốt từ xa.',
    tasks:[
      {
        fen:'4k3/8/8/8/8/6p1/2B5/K7 w - -',
        prompt:'Cho tượng tiến hai hàng để canh ô mà tốt đen sắp đặt chân tới.',
        hint:'Tốt g3 muốn tới g2. Từ c2, hãy nhìn lên hàng 4 ở phía cột e.',
        accept:['c2e4'],
        why:'Tượng e4 canh g2 qua f3. Nếu tốt tiến, tượng có thể bắt luôn và hai bên hòa vì thiếu quân chiếu hết.'
      },
      {
        fen:'8/k3P3/8/8/2b4P/8/8/2K5 b - -',
        prompt:'Đưa tượng lên hàng 7 để canh cả hai đích e8 và h5. Đón bắt hậu mới, rồi lấy tốt kia.',
        hint:'Nhìn đường chéo nối e8 với h5. Tượng có thể đến đó từ c4 qua d5 và e6.',
        lines:[['c4f7','e7e8q','f7e8','h4h5','e8h5']],
        why:'Ba ô e8, f7, h5 nằm cùng đường chéo. Dù đã lên e8 bắt hậu, tượng vẫn kịp quay về h5 bắt tốt. Chỉ một tượng và vua thì hòa.'
      },
      {
        fen:'8/7k/8/8/2B5/8/K3p3/8 w - -',
        prompt:'Đặt tượng sao cho vừa chiếu vua vừa tấn công tốt. Sau đó chặn tốt bằng cách bắt luôn.',
        hint:'Từ c4, tìm ô sát tốt e2 trên đường chéo dẫn tới h7.',
        lines:[['c4d3','h7h6','d3e2']],
        why:'Nước tượng d3 chiếu khiến Đen phải đi vua. Tượng kịp bắt tốt trước khi nó phong cấp. Ván cờ hòa.'
      }
    ]
  },
  {
    id:'tc-ma', title:'Mã nhảy bắt tốt',
    intro:'Mã không đi thẳng theo tốt. Hãy tưởng tượng chữ L ngược từ ô em muốn canh để tìm chỗ đặt mã.',
    tasks:[
      {
        fen:'7k/8/8/8/8/1K2pN2/8/8 w - -',
        prompt:'Đưa mã lên hàng 4 để đón tốt đen khi nó tiến đến hàng 2.',
        hint:'Từ e2, lần ngược một bước ngang và hai bước dọc. Mã ở f3 tới được ô nào?',
        accept:['f3d4'],
        why:'Mã d4 giữ e2. Nếu tốt bước xuống e2, mã bắt được ngay.'
      },
      {
        fen:'8/k3P3/1n6/8/5K2/8/8/8 b - -',
        prompt:'Dùng mã đen vừa chiếu vua vừa nhắm tốt sắp phong cấp. Bắt tốt khi vua né.',
        hint:'Tìm ô trên hàng 5 cách vua f4 hai cột.',
        lines:[['b6d5','f4g4','d5e7']],
        why:'Mã d5 đe dọa cả f4 và e7. Trắng phải thoát chiếu, rồi mất tốt. Chỉ còn mã và vua đấu với vua nên hòa.'
      },
      {
        fen:'8/8/8/8/2kN4/8/1p5K/8 w - -',
        prompt:'Rút mã về hàng 3, tránh xa vua đen. Khi tốt phong hậu, dùng mã vừa chiếu vừa đánh hậu rồi bắt hậu.',
        hint:'Từ f3, mã có thể tới d2 để đánh vào cả c4 và b1.',
        lines:[['d4f3','b2b1q','f3d2','c4d5','d2b1']],
        why:'Mã f3 đợi hậu xuất hiện rồi tới d2 chiếu vua và đánh hậu. Khi hậu bị bắt, ván cờ hòa.'
      }
    ]
  },
  {
    id:'tc-dua', title:'Hai bên cùng sắp phong cấp',
    intro:'Mỗi tốt chỉ còn một bước. Hãy nhìn đường đi của hậu mới. Hậu có thể chiếu ngay hoặc canh ô phong cấp của bên kia.',
    tasks:[
      {
        fen:'8/2P1P3/8/8/6k1/8/7p/1K6 w - -',
        prompt:'Đen sắp có hậu. Chọn tốt trắng phong hậu kèm chiếu để Đen chưa kịp đẩy tốt.',
        hint:'Nhìn từ g4 chéo lên hàng 8 qua f5, e6 và d7.',
        accept:['c7c8q'],
        why:'Hậu c8 chiếu chéo tới g4. Tốt h2 không chặn được đường chiếu nên vua đen phải chạy.'
      },
      {
        fen:'8/k5P1/8/5K2/8/8/1p6/8 b - -',
        prompt:'Phong hậu có chiếu. Sau đó chiếu ngang từ cột g rồi bắt tốt trắng.',
        hint:'Khi vua trắng rời f5, hậu mới đi chéo tới g6 được. Từ đó nhìn lên g7.',
        lines:[['b2b1q','f5e6','b1g6','e6d5','g6g7']],
        why:'Hậu b1 chiếu dọc đường chéo, hậu g6 chiếu ngang. Trắng bận đi vua cả hai lượt nên tốt g7 chưa thể phong cấp.'
      },
      {
        fen:'8/P7/5k2/8/2K5/8/7p/8 w - -',
        prompt:'Lần này không có nước chiếu khi phong hậu. Hãy phong hậu rồi bắt hậu mới của Đen.',
        hint:'Nối hai góc a8 và h1. Đường chéo dài có quân nào cản không?',
        lines:[['a7a8q','h2h1q','a8h1']],
        why:'Hậu trắng ở a8 canh tới tận h1. Đen cũng phong hậu nhưng Trắng đến lượt đi trước và bắt được hậu đen.'
      }
    ]
  },
  {
    id:'tc-ne-hoa', title:'Chừa đúng một lối',
    intro:'Nếu vua đối thủ hết nước hợp lệ mà không bị chiếu, ván cờ hòa bí. Trước khi siết vòng vây, em thử chỉ ra một ô vua còn đi được.',
    tasks:[
      {
        fen:'k7/8/2K5/4Q3/8/8/8/8 w - -',
        prompt:'Trượt hậu trên hàng 5 để vua đen chỉ còn đường xuống a7. Rồi chiếu hết bằng hậu được vua bảo vệ.',
        hint:'Hậu c7 sẽ gây hòa bí. Hãy dùng hậu giữ cột b trước, rồi tới ô sát vua đen.',
        lines:[['e5b5','a8a7','b5b7']], goal:'mate', forced:true,
        why:'Hậu b5 chặn b8 và để trống a7. Sau khi vua đen bước xuống, hậu b7 chiếu hết nhờ vua c6 bảo vệ.'
      },
      {
        fen:'8/8/8/5q2/8/2k5/8/K7 b - -',
        prompt:'Đưa hậu dọc cột f để vua trắng chỉ còn b1. Sau đó đưa hậu sát vua trắng để chiếu hết.',
        hint:'Đặt hậu ở hàng 2 để khóa a2. Đến lượt sau, tìm ô được vua c3 giữ trên hàng ấy.',
        lines:[['f5f2','a1b1','f2b2']], goal:'mate', forced:true,
        why:'Hậu f2 chừa b1. Nếu đặt hậu ở c2 ngay từ đầu, Trắng sẽ hòa bí. Đợi vua trắng đến b1 rồi mới đưa hậu tới b2.'
      },
      {
        fen:'k7/2K5/4Q3/8/8/8/8/8 w - -',
        prompt:'Hậu đi ngang hàng 6. Tìm nước chiếu hết ngay và tránh bẫy hòa bí.',
        hint:'Vua c7 đã giữ ba ô trên cột b. Hậu chỉ cần chiếu dọc theo cột a.',
        accept:['e6a6'], goal:'mate',
        why:'Hậu b6 sẽ khóa a7 mà không chiếu vua. Đi thêm một ô tới a6 là chiếu hết vì cả hai đường thoát qua cột b đã bị chặn.'
      }
    ]
  },
  {
    id:'tc-tot-mat', title:'Tốt bé chiếu hết',
    intro:'Một tốt cũng có thể kết thúc ván cờ. Trước hết tìm ô tốt cần tới để chiếu, rồi đếm xem ai sẽ giữ từng lối thoát.',
    tasks:[
      {
        fen:'k7/2K5/1P6/2B5/8/8/8/8 w - -',
        prompt:'Tìm nước tốt chiếu hết. Khi tốt đi, quân nào sẽ nhìn được tới a7?',
        hint:'Tốt che đường chéo của tượng c5. Tiến lên để vừa chiếu vừa mở đường.',
        accept:['b6b7'], goal:'mate',
        why:'Tốt b7 chiếu vua a8, tượng c5 canh a7 và vua c7 giữ cả b7 lẫn b8.'
      },
      {
        fen:'8/8/8/8/8/5np1/5k2/7K b - -',
        prompt:'Đổi vai. Hãy khép lưới quanh vua ở h1 bằng một nước tốt chiếu hết.',
        hint:'Mã f3 giữ h2. Vua đen đã giữ g1 và g2. Tốt đen đi về phía hàng 1.',
        accept:['g3g2'], goal:'mate',
        why:'Tốt g2 chiếu chéo tới h1. Vua trắng không bắt được tốt vì vua đen bảo vệ. Mã đen đã khóa h2.'
      },
      {
        fen:'3k4/2R5/1PKB4/Q7/8/8/8/8 w - -',
        prompt:'Thí xe bằng một nước chiếu để kéo vua đen tới cột c. Sau đó dùng tốt chiếu hết.',
        hint:'Nâng xe lên hàng 8. Khi tốt lên hàng 7, đường chéo từ hậu a5 tới d8 sẽ mở ra.',
        lines:[['c7c8','d8c8','b6b7']], goal:'mate', forced:true,
        why:'Vua đen chỉ có thể bắt xe ở c8. Tốt b7 chiếu, hậu khóa d8 và tượng khóa b8. Vua c6 chặn cả ba lối ở hàng 7.'
      }
    ]
  },
  // Bổ sung chủ đề từ đề cương Lichess Practice và Puzzle Themes; các thế và lời giảng do Oli tự tạo.
  {
    "id": "tc-tuong-sai-mau",
    "title": "Tượng sai màu và tốt biên",
    "intro": "Tàn cuộc tượng cộng tốt cột a hoặc h có thể hòa dù hơn quân nếu tượng không khống chế ô phong cấp và vua phòng thủ vào được góc.",
    "tasks": [
      {
        "fen": "1k6/8/P7/2K5/8/8/8/2B5 b - - 0 1",
        "prompt": "Đen đi: đưa vua về ô phong cấp của tốt biên.",
        "hint": "Vua đen có thể đi tới a8. Tượng trắng ở c1 không kiểm soát ô a8.",
        "why": "Vua đen vào a8. Tượng trắng không khống chế ô a8; khi phòng thủ đúng, bên có tượng sai màu và tốt cột a không thể ép vua ra khỏi góc.",
        "accept": [
          "b8a8"
        ]
      },
      {
        "fen": "2b5/8/8/8/2k5/p7/8/1K6 w - - 0 1",
        "prompt": "Trắng đi: đưa vua về ô phong cấp của tốt biên.",
        "hint": "Vua trắng có thể đi tới a1. Tượng đen ở c8 không kiểm soát ô a1.",
        "why": "Vua trắng vào a1. Tượng đen không khống chế ô a1; khi phòng thủ đúng, bên có tượng sai màu và tốt cột a không thể ép vua ra khỏi góc.",
        "accept": [
          "b1a1"
        ]
      },
      {
        "fen": "6k1/8/7P/5K2/8/8/8/5B2 b - - 0 1",
        "prompt": "Đen đi: đưa vua về góc phong cấp của tốt h.",
        "hint": "Ô h8 không cùng màu với tượng f1.",
        "why": "Vua chiếm h8; tượng trắng sai màu không trục xuất được vua nếu Đen giữ đúng cách phòng thủ.",
        "accept": [
          "g8h8"
        ]
      }
    ]
  },
  {
    "id": "tc-hau-chan-tot",
    "title": "Hậu gặp tốt áp chót",
    "intro": "Hậu rất mạnh nhưng phải chú ý lượt đi, vua hộ tống và ô phong cấp. Kiểm tra nước bắt ngay trước khi tìm chuỗi chiếu; tốt biên hoặc tốt cột tượng có trường hợp cứu hòa.",
    "tasks": [
      {
        "fen": "5k2/8/8/8/Q7/8/2p5/7K w - - 0 1",
        "prompt": "Trắng đi: bắt ngay tốt c2 đang cách phong cấp một ô.",
        "hint": "Đường chéo a4–b3–c2.",
        "why": "Tốt c2 chưa được vua đen bảo vệ. Bắt tốt trước khi nó tiến; không phải mọi thế hậu chống tốt áp chót đều thắng.",
        "accept": [
          "a4c2"
        ]
      },
      {
        "fen": "7k/2P5/8/q7/8/8/8/5K2 b - - 0 1",
        "prompt": "Đen đi: bắt ngay tốt c7 đang cách phong cấp một ô.",
        "hint": "Đường chéo a5–b6–c7.",
        "why": "Tốt c7 chưa được vua trắng bảo vệ. Bắt tốt trước khi nó tiến; không phải mọi thế hậu chống tốt áp chót đều thắng.",
        "accept": [
          "a5c7"
        ]
      },
      {
        "fen": "6k1/8/8/8/3Q4/8/1p6/7K w - - 0 1",
        "prompt": "Tốt b2 đang dọa phong cấp. Bắt nó bằng hậu theo đường chéo.",
        "hint": "d4–c3–b2.",
        "why": "Tốt b2 không được vua đen bảo vệ. Hậu bắt được tốt, còn hai vua và hậu; tàn cuộc vẫn phải chiếu hết đúng cách.",
        "accept": [
          "d4b2"
        ]
      }
    ]
  },
  {
    "id": "tc-hau-ky-thuat",
    "title": "Hậu trước tốt được vua hộ tống",
    "intro": "Khi vua đối thủ bảo vệ tốt chỉ còn một bước phong cấp, không thể bắt vội. Dùng các nước chiếu để tách vua khỏi tốt; cũng phải nhận ra bẫy hòa bí của tốt cột tượng.",
    "tasks": [
      {
        "fen": "8/8/3Q4/8/8/8/4pk2/K7 w - - 0 1",
        "prompt": "Thực hành biến mẫu: chiếu từ f4, nếu vua đi g1 hãy chiếu từ e3; khi vua đi h2 hãy bắt tốt.",
        "hint": "Từ f4 hậu chiếu dọc. Từ e3 hậu chiếu chéo và nhắm tốt e2.",
        "lines": [
          [
            "d6f4",
            "f2g1",
            "f4e3",
            "g1h2",
            "e3e2"
          ]
        ],
        "why": "Hậu tách vua khỏi tốt e2 bằng hai lần chiếu rồi bắt tốt. Bảng tàn cuộc Lichess xác nhận các nước trong biến đều giữ kết quả thắng cho Trắng; đối thủ còn các cách đỡ khác."
      },
      {
        "fen": "k7/4PK2/8/8/8/3q4/8/8 b - - 0 1",
        "prompt": "Đổi màu: chiếu từ f5, nếu vua đi g8 hãy chiếu từ e6; khi vua đến h7 hãy bắt tốt.",
        "hint": "Từ e6 hậu nhắm tốt e7 và chiếu chéo vua g8.",
        "lines": [
          [
            "d3f5",
            "f7g8",
            "f5e6",
            "g8h7",
            "e6e7"
          ]
        ],
        "why": "Cùng một ý tưởng ở phía đối diện: đưa hậu vào vị trí vừa kiểm soát tốt vừa chiếu vua. Chỉ là biến mẫu, không kết luận vua bắt buộc đáp đúng biến."
      },
      {
        "fen": "8/8/8/8/2Q5/8/2p5/k6K w - - 0 1",
        "prompt": "Bài nhận diện bẫy (không phải tìm nước thắng): hãy thực hiện nước bắt tốt c2 làm ván cờ hòa bí ngay.",
        "hint": "Sau khi hậu bắt tốt, vua a1 có còn ô hợp lệ không? Vua có bị chiếu không?",
        "accept": [
          "c4c2"
        ],
        "why": "Qxc2 làm vua a1 không bị chiếu nhưng hết mọi nước hợp lệ. Hòa bí ngay! Tránh suy luận hơn hậu chắc chắn thắng hoặc cứ bắt tốt là tốt nhất."
      }
    ]
  }
];
