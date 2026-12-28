// Chuỗi đòn phối hợp. Các biến mẫu dùng nước đáp cụ thể.
// Bài chiếu hết bắt buộc được giải bằng bộ dựng trước khi phát hành.
globalThis.OliCombinations = [
  {
    id:'ph-tot-doi', title:'Một tốt, hai đích',
    intro:'Tốt bắt chéo. Nhìn hai ô phía trước nó. Nếu một ô có vua, đối thủ phải lo đỡ chiếu trước.',
    tasks:[
      {
        fen:'8/8/3k1r2/8/3PP3/8/8/7K w - -',
        prompt:'Đẩy một tốt để vừa chiếu vừa dọa xe. Vua chạy rồi, hãy ăn xe.',
        hint:'Ô cần tới nằm giữa hai cột d và f. Tốt bên cạnh sẽ bảo vệ em.',
        lines:[['e4e5','d6c7','e5f6']],
        why:'Tốt e5 đánh sang d6 và f6. Tốt d4 canh e5 nên vua không bắt được tốt vừa tiến.'
      },
      {
        fen:'k7/8/8/2pp4/8/1K1R4/8/8 b - -',
        prompt:'Cầm Đen, dùng một tốt chiếu vua rồi lấy xe bằng chính tốt đó.',
        hint:'Tốt đen đi về hàng 1. Hãy tìm ô mà từ đó tốt bắt được cả b3 và d3.',
        lines:[['c5c4','b3a3','c4d3']],
        why:'Từ c4, tốt đen đánh sang hai bên. Tốt d5 giữ c4, nên khi vua né sang a3, em lấy được xe d3.'
      },
      {
        fen:'8/8/8/k1q4R/8/P7/1P4K1/8 w - -',
        prompt:'Dùng tốt còn ở hàng xuất phát để chiếu. Khi vua tránh, hãy dùng tốt ấy bắt hậu.',
        hint:'Tốt có thể đi hai ô. Tốt a3 giữ ô đến. Còn xe h5 nhìn ngang hàng 5.',
        lines:[['b2b4','a5a6','b4c5']],
        why:'Tốt b4 chiếu vua a5. Hậu c5 không thể bắt nó vì rời hàng 5 sẽ để xe h5 chiếu vua.'
      }
    ]
  },
  {
    id:'ph-ma-giang-bay', title:'Mã đến đúng lúc',
    intro:'Trước khi cho mã nhảy, em thử nhìn từ ô sắp đến. Mã sẽ chạm được quân nào? Quân nào có thể bắt lại mã?',
    tasks:[
      {
        fen:'3k4/6q1/4p3/8/5N2/8/7K/8 w - -',
        prompt:'Cho mã ăn tốt kèm chiếu. Dùng lượt sau để bắt hậu.',
        hint:'Tìm một ô cách cả vua d8 và hậu g7 đúng một bước nhảy của mã.',
        lines:[['f4e6','d8d7','e6g7']],
        why:'Mã e6 vừa chiếu vua d8 vừa nhắm hậu g7. Khi vua chạy, mã có thời gian ăn hậu.'
      },
      {
        fen:'1k2r3/8/8/2n5/8/8/4PQ2/4K3 b - -',
        prompt:'Dùng mã đen chiếu và dọa hậu. Nếu vua chạy, hãy bắt hậu.',
        hint:'Ô d3 trông như có tốt e2 bảo vệ. Em xem xe đen đang chĩa vào đâu.',
        lines:[['c5d3','e1f1','d3f2']],
        why:'Tốt e2 bị ghim vào vua e1, nên lúc bị chiếu nó không thể bắt mã d3. Đổi mã lấy hậu ở f2 vẫn có lợi.'
      },
      {
        fen:'3q1r1k/5p2/8/6N1/2B5/8/8/1K6 w - -',
        prompt:'Tượng hãy bắt tốt. Nếu xe bắt lại, dùng mã chiếu rồi bắt hậu.',
        hint:'Tượng và mã cùng nhắm f7. Khi xe vào ô ấy, mã có thể lấy xe kèm chiếu.',
        lines:[['c4f7','f8f7','g5f7','h8g8','f7d8']],
        why:'Tượng lôi xe đến f7. Mã lấy xe, đồng thời nhắm vua h8 và hậu d8. Khi vua chạy, hậu ở lại.'
      }
    ]
  },
  {
    id:'ph-tiep-suc', title:'Quân sau tiếp sức',
    intro:'Hãy tưởng tượng quân đi đầu biến mất. Phía sau nó có bạn nào nhìn thẳng tới ô vừa bỏ trống?',
    tasks:[
      {
        fen:'1k1q4/4r3/8/8/4R3/8/1K6/4R3 w - -',
        prompt:'Dùng xe đổi lấy xe. Nếu hậu bắt lại, em hãy lấy luôn hậu.',
        hint:'Hai xe trắng đứng cùng cột. Xe phía trước đi trước.',
        lines:[['e4e7','d8e7','e1e7']],
        why:'Khi xe e4 rời chỗ, đường từ e1 đến e7 mở ra. Hậu bắt xe đầu thì xe sau bắt hậu.'
      },
      {
        fen:'k7/1q6/2b5/8/4R3/8/5N2/7K b - -',
        prompt:'Cho tượng đen ăn xe kèm chiếu. Nếu mã bắt lại, bắt mã và chiếu tiếp.',
        hint:'Tượng và hậu ở cùng đường chéo. Nhìn từ b7 qua c6 tới vua trắng.',
        lines:[['c6e4','f2e4','b7e4']],
        why:'Tượng bắt xe e4 rồi bị mã bắt. Hậu b7 đi theo đúng con đường của tượng để lấy mã và chiếu.'
      },
      {
        fen:'8/4r3/8/R3q2k/8/8/8/4R2K w - -',
        prompt:'Dùng xe ở cột e bắt hậu. Khi xe đen bắt lại, tiếp tục chiếu bằng cách ăn xe.',
        hint:'Có hai xe trắng cùng nhắm e5, một xe đi dọc và một xe đi ngang.',
        lines:[['e1e5','e7e5','a5e5']],
        why:'Xe e1 lấy hậu, xe đen từ e7 xuống bắt lại. Xe a5 tiếp sức theo hàng ngang, bắt xe và chiếu vua.'
      }
    ]
  },
  {
    id:'ph-cung-chieu', title:'Mở đường, chiếu đôi',
    intro:'Quân đứng trước có thể vừa tránh đường cho bạn vừa tự chiếu. Khi hai quân cùng chiếu, vua phải tự di chuyển.',
    tasks:[
      {
        fen:'8/8/3q3k/8/8/8/3R4/2B4K w - -',
        prompt:'Lấy hậu bằng xe và mở đường để tượng chiếu vua.',
        hint:'Lần theo đường từ tượng c1 đến vua h6. Quân nào đứng chắn?',
        accept:['d2d6'],
        why:'Xe d2 đi lấy hậu d6. Ngay lúc ấy, tượng c1 nhìn thẳng tới h6.'
      },
      {
        fen:'1k2r3/8/8/4n3/7Q/8/8/4K3 b - -',
        prompt:'Mã đen và xe đen hãy cùng chiếu. Chọn ô để mã còn bắt được hậu ở lượt sau.',
        hint:'Mã e5 có hai cách nhảy để chiếu vua e1. Cách nào đưa mã tới gần h4?',
        lines:[['e5f3','e1d1','f3h4']],
        why:'Mã f3 và xe e8 cùng chiếu. Sau khi vua đi, mã nhảy thêm một lần để lấy hậu h4.'
      },
      {
        fen:'8/7k/8/8/4R3/2K5/8/1B5q w - -',
        prompt:'Cho xe và tượng cùng chiếu. Chọn đường để xe bắt được hậu ngay sau đó.',
        hint:'Xe đang cản tượng b1. Hãy đưa xe đến cột có cả vua và hậu đen.',
        lines:[['e4h4','h7g8','h4h1']],
        why:'Xe h4 chiếu dọc cột h, tượng b1 chiếu chéo tới h7. Vua tránh sang g8, xe quay xuống lấy hậu h1.'
      }
    ]
  },
  {
    id:'ph-xen-chieu', title:'Khoan bắt quân gần nhất',
    intro:'Thấy quân có thể ăn ngay, em hãy dừng một chút. Nếu chèn một nước chiếu vào trước, em có lấy thêm được gì không?',
    tasks:[
      {
        fen:'4b1k1/5pp1/8/8/3n4/2P5/8/K3R3 w - -',
        prompt:'Tốt đã nhắm mã. Hãy dùng xe bắt tượng kèm chiếu trước, rồi mới lấy mã.',
        hint:'Đếm các ô vua đen có thể chạy khi xe lên hàng 8.',
        lines:[['e1e8','g8h7','c3d4']],
        why:'Xe lấy tượng e8. Hai tốt f7, g7 chắn vua nên vua chỉ còn h7. Bây giờ tốt c3 vẫn bắt được mã d4.'
      },
      {
        fen:'7k/8/2p5/2bR4/8/N7/8/2K5 b - -',
        prompt:'Tốt đen đang nhắm xe. Trước khi lấy xe, hãy ăn mã bằng một nước chiếu.',
        hint:'Tượng c5 có thể đến ô nào rồi nhìn thẳng tới vua c1?',
        lines:[['c5a3','c1c2','c6d5']],
        why:'Tượng bắt mã a3 và chiếu qua b2. Sau khi vua chạy, tốt c6 mới lấy xe d5.'
      },
      {
        fen:'7k/3n1r2/6P1/6N1/8/8/8/K2R4 w - -',
        prompt:'Xe đen đang giữ mã. Bắt xe kèm chiếu, sau đó dùng xe trắng lấy mã.',
        hint:'Từ g5, mã trắng có thể lấy quân nào để vua h8 phải chạy?',
        lines:[['g5f7','h8g8','d1d7']],
        why:'Mã trắng lấy xe f7 và chiếu. Khi vua tránh đi, mã đen d7 đã mất bạn bảo vệ.'
      }
    ]
  },
  {
    id:'ph-xe-ban-ron', title:'Xe bận hai việc',
    intro:'Xe có thể vừa giữ quân vừa canh hàng cuối. Trước khi bắt lại, hãy nhìn xem nếu xe rời chỗ thì ai sẽ bảo vệ vua.',
    tasks:[
      {
        fen:'1r4k1/5ppp/8/8/1q6/2B5/K7/2R5 w - -',
        prompt:'Cho tượng bắt hậu. Nếu xe đen bắt lại, chiếu hết bằng xe trắng.',
        hint:'Tượng đang chắn xe c1. Khi tượng rời đi, nhìn lên hàng 8.',
        lines:[['c3b4','b8b4','c1c8']], goal:'mate',
        why:'Xe b8 mải bắt tượng ở b4. Xe trắng lên c8 chiếu, ba tốt nhà chặn đường vua. Quay lại b8 cũng không chắn được đường từ c8 tới g8.'
      },
      {
        fen:'2k1r3/8/8/5n2/3Q4/8/5PPP/3R2K1 b - -',
        prompt:'Mã đen hãy ăn hậu. Nếu xe trắng rời hàng 1 để bắt mã, kết thúc bằng một nước chiếu.',
        hint:'Xe d1 đang vừa giữ hậu d4 vừa canh ô e1.',
        lines:[['f5d4','d1d4','e8e1']], goal:'mate',
        why:'Mã lấy hậu d4. Khi xe trắng lên d4, xe đen xuống e1 chiếu hết. Từ d4 xe trắng không thể chen vào giữa e1 và g1.'
      },
      {
        fen:'r5k1/5ppp/8/8/4R3/8/8/4R2K w - -',
        prompt:'Chiếu hết trong hai nước bằng hai xe cùng cột.',
        hint:'Xe đầu lên hàng 8 để gọi xe a8 tới. Em còn xe nào đi theo được?',
        mateIn:2,
        why:'Xe đen buộc phải bắt xe đầu ở e8. Xe sau lấy lại đúng ở e8, còn vua g8 bị ba tốt chắn lối.'
      }
    ]
  },
  {
    id:'ph-cat-lien-lac', title:'Chen vào đường bảo vệ',
    intro:'Một quân đứng giữa hai quân địch có thể cắt đường bảo vệ của chúng. Hãy tìm nước vừa chen vào vừa chiếu.',
    tasks:[
      {
        fen:'6kr/8/8/R6q/6N1/8/K7/8 w - -',
        prompt:'Dùng mã chiếu và cắt đường của xe đen. Nếu vua né sang f8, hãy lấy hậu bằng xe trắng.',
        hint:'Xe h8 bảo vệ hậu h5 dọc cột h. Mã cần chen vào giữa hai quân ấy.',
        lines:[['g4h6','g8f8','a5h5']],
        why:'Mã đến h6, chiếu vua g8 và cắt đường từ h8 đến h5. Ở đây vua chạy, xe a5 lấy hậu. Đen cũng có thể dùng hậu bắt mã ở h6 để thoát chiếu.'
      },
      {
        fen:'7k/3b4/Q6r/8/8/RK6/8/8 b - -',
        prompt:'Cho tượng đen vừa chiếu vừa chắn đường xe trắng. Nếu vua né sang c3, hãy dùng xe lấy hậu.',
        hint:'Xe a3 đang bảo vệ hậu a6. Tượng có thể đến ô nào nằm giữa hai quân đó?',
        lines:[['d7a4','b3c3','h6a6']],
        why:'Tượng đến a4 chiếu vua b3. Sau khi vua sang c3, xe h6 bắt hậu a6, còn xe a3 bị tượng chắn. Nếu Trắng bắt tượng ngay bằng hậu, xe hoặc vua, kế hoạch này sẽ thay đổi.'
      },
      {
        fen:'2r4k/6pp/5Q2/8/7N/8/KB6/6r1 w - -',
        prompt:'Dùng mã chiếu. Nếu tốt đen bắt mã, hãy để hậu bắt tốt còn lại và chiếu hết.',
        hint:'Hãy kéo tốt h7 sang cột g để nó tự chặn xe g1.',
        lines:[['h4g6','h7g6','f6g7']], goal:'mate',
        why:'Mã g6 chiếu. Tốt h7 bắt mã và đứng chắn xe g1. Hậu lấy tốt g7, có tượng b2 ở phía sau bảo vệ.'
      }
    ]
  },
  {
    id:'ph-xe-ma-goc', title:'Xe và mã khóa góc',
    intro:'Vua ở góc bàn chỉ có ba ô lân cận. Đếm những ô mã đã giữ, rồi tìm chỗ để xe vừa chiếu vừa được bảo vệ.',
    tasks:[
      {
        fen:'7k/R7/5N2/8/8/8/8/K7 w - -',
        prompt:'Chiếu hết trong một nước. Đưa xe đến sát vua đen.',
        hint:'Mã f6 giữ g8 và h7. Ô nào trong hai ô đó nằm trên đường xe đi?',
        mate:true,
        why:'Xe h7 được mã bảo vệ. Mã giữ g8, còn xe chặn g7. Vua h8 hết đường.'
      },
      {
        fen:'1r5k/8/8/8/8/2n5/8/K7 b - -',
        prompt:'Cầm Đen, chiếu hết trong một nước bằng xe và mã.',
        hint:'Mã c3 đã giữ a2 và b1. Hãy tìm chỗ để xe chiếu ngang hàng 1.',
        mate:true,
        why:'Xe b1 chiếu và chặn b2. Mã bảo vệ xe, đồng thời khóa a2.'
      },
      {
        fen:'6k1/R7/8/3N4/1B6/8/8/K7 w - -',
        prompt:'Chiếu hết trong hai nước. Hãy đẩy vua vào góc trước.',
        hint:'Tượng b4 canh f8, xe a7 giữ hàng 7. Cho mã chiếu từ ô sẽ bảo vệ xe khi xe đến h7.',
        mateIn:2,
        why:'Mã f6 chiếu, vua chỉ còn h8. Xe tới h7 được mã giữ, nên vua không thể bắt xe.'
      }
    ]
  },
  {
    id:'ph-khoa-hai-ben', title:'Mã giữ hai lối',
    intro:'Khi vua sát mép bàn, em hãy nhìn hai ô chéo phía trong. Một mã đặt đúng chỗ giữ được cả hai ô ấy.',
    tasks:[
      {
        fen:'8/4N1pk/8/8/8/R7/8/K7 w - -',
        prompt:'Chiếu hết trong một nước. Khóa mép bàn có vua đen.',
        hint:'Mã e7 giữ g6 và g8. Tốt đen chiếm g7. Vua còn chạy được trên cột nào?',
        mate:true,
        why:'Xe h3 chiếu dọc cột h. Vua h7 không sang được g6 hay g8, lại vướng tốt ở g7.'
      },
      {
        fen:'7k/8/8/7r/8/8/KP1n4/8 b - -',
        prompt:'Cầm Đen, tìm nước chiếu hết ngay khi vua trắng đứng ở cột a.',
        hint:'Mã d2 đã chặn b1 và b3. Tốt trắng ở b2 cũng chặn vua.',
        mate:true,
        why:'Xe a5 khóa cột a. Vua a2 không có ô trống an toàn trên cột b.'
      },
      {
        fen:'7k/p2pN1pp/8/8/8/R2Q4/8/K7 w - -',
        prompt:'Chiếu liên tiếp để chiếu hết sau hai nước. Em dám cho vua bắt hậu không?',
        hint:'Hậu có thể lấy tốt sát vua. Xe sẽ đi ngang hàng 3 sau khi hậu rời đi.',
        mateIn:2, checksOnly:true,
        why:'Hậu lấy h7 buộc vua bắt lại. Xe đến h3 chiếu, mã e7 giữ g6 và g8, còn tốt g7 chặn vua.'
      }
    ]
  },
  {
    id:'ph-hai-duong-cheo', title:'Hai tượng đan chéo',
    intro:'Một tượng khóa đường chạy, tượng kia chiếu từ phía đối diện. Em hãy lần theo cả hai đường chéo trước khi đi.',
    tasks:[
      {
        fen:'2kr4/3p4/8/8/2B2B2/8/8/7K w - -',
        prompt:'Chiếu hết trong một nước bằng tượng trắng.',
        hint:'Tượng f4 đã giữ c7 và b8. Đưa tượng kia đến đường chéo a6–c8.',
        mate:true,
        why:'Tượng a6 chiếu vua c8 qua b7. Tượng f4 khóa c7 và b8. Xe d8 và tốt d7 của Đen chắn hai ô còn lại.'
      },
      {
        fen:'k7/8/8/2b5/6b1/8/4P3/4RK2 b - -',
        prompt:'Đổi màu quân. Tìm nước chiếu hết ngay bằng tượng đen.',
        hint:'Tượng c5 đã canh f2 và g1. Hãy nhìn từ vua f1 qua g2.',
        mate:true,
        why:'Tượng h3 chiếu qua g2. Xe và tốt trắng chắn e1, e2, còn tượng c5 giữ hai ô thoát phía bên kia.'
      },
      {
        fen:'2kr4/1p1n4/2n1Q3/8/2B2B2/8/8/7K w - -',
        prompt:'Chiếu hết trong hai nước. Mở đường chéo cho tượng bằng một nước hậu chiếu.',
        hint:'Nếu hậu bắt mã c6, tốt nào phải rời chỗ? Khi ấy, tượng c4 đi đường nào?',
        mateIn:2,
        why:'Hậu lấy mã c6 buộc tốt b7 bắt lại. Ô b7 trống, tượng a6 chiếu tới c8. Tượng f4 giữ c7 và b8.'
      }
    ]
  },
  {
    id:'ph-coi-xay', title:'Cối xay trên bàn cờ',
    intro:'Hãy để xe rời chỗ cho tượng chiếu. Khi vua chạy, xe có thể quay về chiếu tiếp. Cứ thế em có thêm lượt lấy quân.',
    tasks:[
      {
        fen:'7k/3n2R1/5B2/8/8/8/8/3K4 w - -',
        prompt:'Cho xe lấy mã và mở đường để tượng chiếu.',
        hint:'Tượng f6, xe g7 và vua h8 cùng ở một đường chéo. Xe có thể rời đi ngang.',
        accept:['g7d7'],
        why:'Xe đến d7 lấy mã. Tượng f6 lập tức chiếu qua ô g7 mà xe vừa bỏ trống.'
      },
      {
        fen:'7k/8/8/8/8/2b5/1r3Q2/K1N5 b - -',
        prompt:'Xe đen lấy hậu để tượng chiếu. Khi vua chạy, đưa xe về chỗ cũ để chiếu tiếp.',
        hint:'Tượng c3 nhìn tới a1. Hãy nhớ ô xe đang đứng trước khi đi bắt hậu.',
        lines:[['b2f2','a1b1','f2b2']],
        why:'Xe lấy hậu f2, tượng chiếu buộc vua tới b1. Xe quay lại b2 chiếu và được tượng c3 bảo vệ.'
      },
      {
        fen:'5n1k/1n1q2R1/5B2/8/8/8/8/2K5 w - -',
        prompt:'Trong ba nước đều chiếu, hãy dùng xe lấy hậu rồi lấy mã trên cùng hàng với hậu.',
        hint:'Xe đi lấy hậu, quay về g7 để đẩy vua vào góc rồi lại đi ngang.',
        lines:[['g7d7','h8g8','d7g7','g8h8','g7b7']],
        why:'Xe lấy hậu d7 rồi quay lại g7. Vua trở về h8. Xe đi tiếp tới b7 lấy mã, để tượng f6 chiếu thêm lần nữa.'
      }
    ]
  },
  {
    id:'ph-ghep-ba-don', title:'Thử thách ba bước',
    intro:'Trước khi chạm quân, hãy nói ba điều. Em sẽ đi đâu? Đối thủ có thể đáp thế nào? Em sẽ làm gì tiếp?',
    tasks:[
      {
        fen:'r3k3/1q6/8/3N4/8/8/7K/R7 w - -',
        prompt:'Dùng xe lấy xe kèm chiếu. Nếu hậu bắt lại, dùng mã chiếu rồi lấy hậu.',
        hint:'Sau khi đổi xe, nhìn ô mã có thể nhảy đến để đánh cả a8 và e8.',
        lines:[['a1a8','b7a8','d5c7','e8d8','c7a8']],
        why:'Xe trắng lôi hậu tới a8. Mã nhảy tới c7 chiếu vua e8 và tấn công hậu a8. Vua chạy, mã lấy hậu.'
      },
      {
        fen:'1k2r3/8/8/4r3/8/8/5PPP/R3Q1K1 b - -',
        prompt:'Đến lượt Đen. Tìm đường chiếu hết trong hai nước.',
        hint:'Hai xe đen cùng nhìn xuống cột e. Nếu xe đầu lấy hậu, xe nào sẽ bắt lại?',
        mateIn:2,
        why:'Xe e5 lấy hậu e1. Xe a1 buộc phải bắt lại. Xe e8 xuống e1 lấy xe và chiếu hết.'
      },
      {
        fen:'7k/8/7r/3q4/4n3/8/PPP5/1KR5 b - -',
        prompt:'Chiếu hết trong ba nước. Lần lượt nhảy mã, thí hậu rồi đưa xe tới mép bàn.',
        hint:'Mã cần chiếu và canh cả b1, b3. Sau đó hãy lôi vua ra khỏi góc bằng hậu.',
        mateIn:3,
        why:'Mã d2 đẩy vua đến a1. Hậu lấy tốt a2 buộc vua bắt lại. Xe a6 khóa cột a, mã canh b1 và b3, còn tốt b2 tự chặn vua.'
      }
    ]
  },
  // Bổ sung chủ đề từ đề cương Lichess Practice và Puzzle Themes; các thế và lời giảng do Oli tự tạo.
  {
    "id": "ph-ghim-hau",
    "title": "Ghim vào hậu: nhìn quân phía sau",
    "intro": "Khác ghim vào vua, quân bị ghim vào hậu vẫn được phép đi. Nhưng phải tính xem hậu có bị mất nếu quân ấy rời đường không.",
    "tasks": [
      {
        "fen": "4q2k/3n4/B7/8/8/8/8/6K1 w - - 0 1",
        "prompt": "Đưa tượng lên đường chéo b5–e8 để ghim mã d7 vào hậu e8.",
        "hint": "Từ a6, tượng có thể đến b5.",
        "why": "Tượng b5 đánh mã d7; nếu mã rời đường chéo, hậu e8 có thể bị bắt. Mã vẫn được phép đi vì hậu không phải vua.",
        "accept": [
          "a6b5"
        ]
      },
      {
        "fen": "1k4q1/5n2/8/8/4B3/8/8/7K w - - 0 1",
        "prompt": "Đưa tượng đến d5 để ghim mã f7 vào hậu g8.",
        "hint": "Nhìn đường d5–e6–f7–g8.",
        "why": "Nếu mã f7 rời đường mà không tạo mối đe dọa mạnh hơn, hậu g8 có thể bị bắt.",
        "accept": [
          "e4d5"
        ]
      },
      {
        "fen": "6K1/3Q4/4N3/8/8/7b/8/k7 b - - 0 1",
        "prompt": "Cầm Đen, đưa tượng tới g4 để ghim mã e6 vào hậu d7.",
        "hint": "Đường chéo g4–f5–e6–d7.",
        "why": "Mã trắng có quyền đi nhưng phải cân nhắc hậu d7 ở phía sau.",
        "accept": [
          "h3g4"
        ]
      }
    ]
  },
  {
    "id": "ph-xuyen-tuyen",
    "title": "Nhìn xuyên qua quân cản",
    "intro": "Đừng chỉ đếm quân đứng ngay cạnh ô đổi quân. Quân ở xa có thể tiếp sức ngay khi đường đi mở ra.",
    "tasks": [
      {
        "fen": "k3q3/8/8/4r3/8/8/1B6/4R2K w - - 0 1",
        "prompt": "Dùng xe bắt xe e5. Nếu hậu đen bắt lại, hãy lấy hậu bằng tượng.",
        "hint": "Tượng b2 nhìn qua c3 và d4 tới e5.",
        "why": "Xe đổi trước trên e5; khi hậu đen vào e5, tượng bắt lại. Đây là biến mẫu, không phải lời khẳng định Đen buộc phải bắt bằng hậu. Xe tấn công quân đứng trước; quân giá trị hơn nằm ngay phía sau cùng đường (sức ép xuyên tuyến).",
        "lines": [
          [
            "e1e5",
            "e8e5",
            "b2e5"
          ]
        ]
      },
      {
        "fen": "4r2k/1b6/8/8/4R3/8/8/K3Q3 b - - 0 1",
        "prompt": "Dùng xe bắt xe e4. Nếu hậu trắng bắt lại, hãy lấy hậu bằng tượng.",
        "hint": "Tượng b7 nhìn qua c6 và d5 tới e4.",
        "why": "Xe đổi trước trên e4; khi hậu trắng vào e4, tượng bắt lại. Đây là biến mẫu, không phải lời khẳng định Trắng buộc phải bắt bằng hậu. Xe tấn công quân đứng trước; quân giá trị hơn nằm ngay phía sau cùng đường (sức ép xuyên tuyến).",
        "lines": [
          [
            "e8e4",
            "e1e4",
            "b7e4"
          ]
        ]
      },
      {
        "fen": "7k/8/8/8/R4r1q/8/8/K1B5 w - - 0 1",
        "prompt": "Bắt xe f4 bằng xe. Nếu hậu bắt lại ở f4, hãy bắt hậu bằng tượng.",
        "hint": "Đường chéo c1–d2–e3–f4.",
        "why": "Tượng ở xa vẫn bảo vệ điểm đổi quân f4 theo đường chéo. Đối thủ có thể chọn cách đáp khác; bài đang diễn tập một biến. Xe tấn công quân đứng trước; quân giá trị hơn nằm ngay phía sau cùng đường (sức ép xuyên tuyến).",
        "lines": [
          [
            "a4f4",
            "h4f4",
            "c1f4"
          ]
        ]
      }
    ]
  },
  {
    "id": "ph-arabian",
    "title": "Chiếu hết kiểu Arabian",
    "intro": "Xe và mã phối hợp rất mạnh khi vua đối thủ ở góc: một quân chiếu, quân kia khóa lối thoát và bảo vệ điểm chiếu.",
    "tasks": [
      {
        "fen": "7k/8/5N2/8/8/8/8/K5R1 w - - 0 1",
        "prompt": "Chiếu hết bằng xe và mã trong một nước.",
        "hint": "Mã f6 giữ g8 và h7; đưa xe tới hàng cuối.",
        "why": "Mã f6 khóa h7 và g8, xe khóa các lối còn lại. Đây là mẫu xe–mã góc (Arabian mate).",
        "mate": true
      },
      {
        "fen": "k5r1/8/8/8/8/5n2/8/7K b - - 0 1",
        "prompt": "Chiếu hết bằng xe và mã trong một nước.",
        "hint": "Mã f3 giữ g1 và h2; đưa xe tới hàng cuối.",
        "why": "Mã f3 khóa h2 và g1, xe khóa các lối còn lại. Đây là mẫu xe–mã góc (Arabian mate).",
        "mate": true
      },
      {
        "fen": "7k/1R6/5N2/8/8/8/8/K7 w - - 0 1",
        "prompt": "Đưa xe tới h7 để chiếu hết, nhờ mã bảo vệ.",
        "hint": "Mã f6 bảo vệ h7.",
        "why": "Xe h7 chiếu sát vua; mã bảo vệ xe và giữ g8, còn xe kiểm soát g7.",
        "mate": true
      }
    ]
  },
  {
    "id": "ph-anastasia",
    "title": "Chiếu hết kiểu Anastasia",
    "intro": "Mã khóa đường từ vua ra giữa bàn; xe chiếu theo cột mép. Quân của đối thủ đôi khi vô tình đóng cửa thoát.",
    "tasks": [
      {
        "fen": "7k/4N1p1/8/8/8/8/K7/R7 w - - 0 1",
        "prompt": "Tìm chiếu hết trong một nước dọc cột h.",
        "hint": "Mã e7 canh g8; tốt đen tự chặn g7.",
        "why": "Xe đặt trên cột h, vua không thể chạy xuống cột ấy. Mã chặn g8, còn tốt của Đen chắn g7. Mẫu Anastasia.",
        "mate": true
      },
      {
        "fen": "r7/k7/8/8/8/8/4n1P1/7K b - - 0 1",
        "prompt": "Tìm chiếu hết trong một nước dọc cột h.",
        "hint": "Mã e2 canh g1; tốt trắng tự chặn g2.",
        "why": "Xe đặt trên cột h, vua không thể chạy xuống cột ấy. Mã chặn g1, còn tốt của Trắng chắn g2. Mẫu Anastasia.",
        "mate": true
      },
      {
        "fen": "7k/4N1p1/8/8/8/1R6/K7/8 w - - 0 1",
        "prompt": "Chiếu hết vua ở góc bằng xe.",
        "hint": "Đưa xe lên cột h; mã giữ g8.",
        "why": "Xe chiếu trên cột h và mã giữ cửa ngang g8; tốt đen che mất g7.",
        "mate": true
      }
    ]
  },
  {
    "id": "ph-boden",
    "title": "Chiếu hết kiểu Boden",
    "intro": "Hai tượng trên hai màu ô có thể cùng dựng một chiếc lưới. Hãy nhìn cả các ô đang bị quân của đối thủ chặn.",
    "tasks": [
      {
        "fen": "2kr4/3p4/8/8/5B2/8/4B3/7K w - - 0 1",
        "prompt": "Chiếu hết bằng cặp tượng trong một nước.",
        "hint": "Tượng f4 giữ c7 và b8. Tượng còn lại phải nhìn chéo b7–c8.",
        "why": "Tượng a6 chiếu qua b7; tượng f4 khóa c7 và b8. Xe d8 và tốt d7 chắn lối của vua đen. Mẫu Boden.",
        "mate": true
      },
      {
        "fen": "7k/4b3/8/5b2/8/8/3P4/2KR4 b - - 0 1",
        "prompt": "Chiếu hết bằng cặp tượng trong một nước.",
        "hint": "Tượng f5 giữ c2 và b1. Tượng còn lại phải nhìn chéo b2–c1.",
        "why": "Tượng a3 chiếu qua b2; tượng f5 khóa c2 và b1. Xe d1 và tốt d2 chắn lối của vua trắng. Mẫu Boden.",
        "mate": true
      },
      {
        "fen": "2kr4/3p4/8/8/5B2/3B4/8/7K w - - 0 1",
        "prompt": "Dùng tượng chưa khóa b8 để chiếu hết.",
        "hint": "Tượng d3 có đường chéo tới a6.",
        "why": "Hai đường chéo đan nhau; một tượng chiếu, tượng kia khóa lối, quân đen tự cản đường.",
        "mate": true
      }
    ]
  },
  {
    "id": "ph-duoi-en",
    "title": "Chiếu hết kiểu đuôi én",
    "intro": "Hậu đứng sát vua đối phương, quân mình bảo vệ hậu; những ô chéo phía sau vua bị quân của đối thủ làm tắc.",
    "tasks": [
      {
        "fen": "8/8/2p1p3/3k4/Q7/4K3/8/8 w - - 0 1",
        "prompt": "Tìm chiếu hết trong một nước bằng hậu được vua bảo vệ.",
        "hint": "Đưa hậu đến gần vua đen, nơi vua trắng bảo vệ hậu.",
        "why": "Hậu d4 chiếu và khóa các ô kề. Hai tốt đen chiếm c6 và e6; vua trắng bảo vệ hậu. Mẫu đuôi én (Dovetail).",
        "mate": true
      },
      {
        "fen": "8/8/4k3/q7/3K4/2P1P3/8/8 b - - 0 1",
        "prompt": "Tìm chiếu hết trong một nước bằng hậu được vua bảo vệ.",
        "hint": "Đưa hậu đến gần vua trắng, nơi vua đen bảo vệ hậu.",
        "why": "Hậu d5 chiếu và khóa các ô kề. Hai tốt trắng chiếm c3 và e3; vua đen bảo vệ hậu. Mẫu đuôi én (Dovetail).",
        "mate": true
      },
      {
        "fen": "8/8/2p1p3/3k4/8/4K3/1Q6/8 w - - 0 1",
        "prompt": "Chiếu hết trong một nước bằng hậu tiến chéo tới sát vua đen.",
        "hint": "Hậu có đường chéo b2–c3–d4.",
        "why": "Hậu d4 được vua e3 bảo vệ, các ô chạy xa phía sau bị hai tốt đen chiếm.",
        "mate": true
      }
    ]
  },
  {
    "id": "ph-chieu-tra",
    "title": "Đỡ chiếu bằng chiếu trả",
    "intro": "Khi bị chiếu, trước hết phải bảo vệ vua. Nếu nước hợp lệ ấy còn chiếu vua đối thủ, đối thủ phải dành lượt tiếp theo để xử lý.",
    "tasks": [
      {
        "fen": "8/8/8/8/8/8/R3r2k/4K3 w - - 0 1",
        "prompt": "Vua trắng đang bị chiếu. Hãy bắt xe đen bằng xe trắng và đồng thời chiếu lại vua đen.",
        "hint": "Xe trắng đi ngang từ a2 tới e2.",
        "why": "Xe a2 bắt xe đang chiếu ở e2. Từ e2, xe trắng chiếu ngang tới h2: vừa đỡ chiếu vừa phản công.",
        "accept": [
          "a2e2"
        ]
      },
      {
        "fen": "4k3/r3R2K/8/8/8/8/8/8 b - - 0 1",
        "prompt": "Vua đen đang bị chiếu. Hãy bắt xe trắng bằng xe đen và đồng thời chiếu lại vua trắng.",
        "hint": "Xe đen đi ngang từ a7 tới e7.",
        "why": "Xe a7 bắt xe đang chiếu ở e7. Từ e7, xe đen chiếu ngang tới h7: vừa đỡ chiếu vừa phản công.",
        "accept": [
          "a7e7"
        ]
      },
      {
        "fen": "8/p7/7k/8/8/2B5/3b4/4K3 w - - 0 1",
        "prompt": "Thoát chiếu bằng tượng bắt quân đang chiếu, đồng thời chiếu trả.",
        "hint": "Tượng c3 đi sang d2; nhìn d2–e3–f4–g5–h6.",
        "why": "Tượng trắng bắt tượng đen d2 đang chiếu vua e1. Từ d2 tượng chiếu vua h6 theo đường chéo.",
        "accept": [
          "c3d2"
        ]
      }
    ]
  },
  {
    "id": "ph-nuoc-yen",
    "title": "Nước yên lặng trước chiếu hết",
    "intro": "Không phải đòn nào cũng bắt đầu bằng chiếu. Đôi khi nước không chiếu mới khóa lối thoát để có chiếu hết ở lượt sau.",
    "tasks": [
      {
        "fen": "8/8/3K4/k2B4/8/8/8/3R4 w - - 0 1",
        "prompt": "Tìm chiếu hết trong đúng hai nước Trắng, bắt đầu bằng nước không chiếu.",
        "hint": "Thử đưa vua đến c5 để chuẩn bị lưới chiếu.",
        "why": "Nước Kc5 chưa chiếu nhưng khóa thêm lối thoát. Các nhánh chiếu hết: a5→a6, rồi d1→a1; a5→a4, rồi d1→a1.",
        "mateIn": 2
      },
      {
        "fen": "5B2/2K5/8/k7/8/6R1/8/8 w - - 0 1",
        "prompt": "Tìm chiếu hết trong đúng hai nước Trắng, bắt đầu bằng nước không chiếu.",
        "hint": "Thử đưa vua đến c6 để chuẩn bị lưới chiếu.",
        "why": "Nước Kc6 chưa chiếu nhưng khóa thêm lối thoát. Các nhánh chiếu hết: a5→a6, rồi g3→a3; a5→a4, rồi g3→a3.",
        "mateIn": 2
      },
      {
        "fen": "8/7R/8/5B2/1K6/8/k7/8 w - - 0 1",
        "prompt": "Tìm chiếu hết trong đúng hai nước Trắng, bắt đầu bằng nước không chiếu.",
        "hint": "Thử đưa vua đến c3 để chuẩn bị lưới chiếu.",
        "why": "Nước Kc3 chưa chiếu nhưng khóa thêm lối thoát. Các nhánh chiếu hết: a2→a3, rồi h7→a7; a2→a1, rồi h7→a7.",
        "mateIn": 2
      }
    ]
  }
];
