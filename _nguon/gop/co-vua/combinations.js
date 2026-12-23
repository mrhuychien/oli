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
  }
];
