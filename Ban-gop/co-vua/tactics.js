// Mỗi biến hướng dẫn xen kẽ nước của học sinh và nước đáp minh họa.
globalThis.OliTactics = [
  {
    id: 'trung-tam', title: 'Làm chủ trung tâm',
    intro: 'Bốn ô d4, e4, d5 và e5 nằm giữa bàn cờ. Em có thể chiếm một ô bằng tốt hoặc đứng bên ngoài và tấn công ô đó.',
    tasks: [
      {
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt: 'Đi nước đầu tiên để một tốt trắng đứng trong bốn ô trung tâm.',
        hint: 'Tốt trước mặt vua hoặc hậu có thể tiến hai ô.',
        accept: ['e2e4', 'd2d4'],
        why: 'Tốt đã chiếm một ô giữa bàn và mở đường chéo cho một tượng trắng.'
      },
      {
        fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
        prompt: 'Em cầm Đen. Đặt một tốt ngay trước mặt tốt e4 để chặn đường tiến của nó.',
        hint: 'Tốt đen đi về phía hàng 1. Tìm tốt ở cột e.',
        accept: ['e7e5'],
        why: 'Hai tốt đứng đối mặt ở e4 và e5. Chúng chỉ bắt chéo nên chẳng bên nào bắt được tốt kia.'
      },
      {
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 2',
        prompt: 'Dùng tốt ở cột c để tấn công tốt d5 của Đen.',
        hint: 'Tốt trắng cần đứng thấp hơn d5 một hàng và lệch sang bên một cột.',
        accept: ['c2c4'],
        why: 'Từ c4, tốt trắng nhắm vào d5. Đứng ngoài bốn ô giữa, em vẫn gây sức ép lên trung tâm.'
      }
    ]
  },
  {
    id: 'phat-trien', title: 'Đưa quân vào trận',
    intro: 'Đưa mã và tượng ra khỏi hàng đầu của mình gọi là phát triển quân. Hãy tìm nước đi vừa đưa quân ra vừa tấn công hoặc bảo vệ một ô quan trọng.',
    tasks: [
      {
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2',
        prompt: 'Đưa một mã ra tấn công tốt e5.',
        hint: 'Mã g1 cần nhảy tới một ô cách e5 hai hàng và một cột.',
        accept: ['g1f3'],
        why: 'Mã f3 tấn công e5 và kiểm soát cả d4. Từ h3, mã không vươn tới hai ô này.'
      },
      {
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        prompt: 'Đưa tượng f1 ra nhắm vào tốt f7 bên cạnh vua đen.',
        hint: 'Tìm nơi hai đường chéo từ f1 và f7 gặp nhau trên hàng 4.',
        accept: ['f1c4'],
        why: 'Từ c4, tượng nhìn qua d5 và e6 tới f7. Lúc này chỉ có vua đen bảo vệ tốt f7.'
      },
      {
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2',
        prompt: 'Dùng mã tấn công tốt e5. Sau khi Đen đáp lại, đưa mã còn lại ra bảo vệ tốt e4.',
        hint: 'Mã bên vua nhảy ra trước. Mã bên hậu sẽ bảo vệ e4 từ c3.',
        lines: [['g1f3', 'b8c6', 'b1c3']],
        why: 'Lúc này cả hai mã trắng đều hướng về trung tâm. Mã f3 nhắm e5, còn mã c3 giữ e4.'
      }
    ]
  },
  {
    id: 'vua-an-toan', title: 'Bảo vệ vua khi khai cuộc',
    intro: 'Khi khai cuộc, hãy đưa vua đến chỗ an toàn. Sau khi nhập thành, nhớ nhìn xem vua có đường thoát và đối thủ đang nhắm vào ô nào.',
    tasks: [
      {
        fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        prompt: 'Nhập thành bên vua để đưa vua trắng vào sau hàng tốt.',
        hint: 'Chọn vua e1 rồi đưa vua hai ô về phía xe h1.',
        accept: ['e1g1'],
        why: 'Vua đứng ở g1 sau ba tốt. Xe tự về f1 và đã gần trung tâm hơn.'
      },
      {
        fen: '4r1k1/8/8/8/8/8/5PPP/6K1 w - - 0 25',
        prompt: 'Xe đen dọa chiếu hết ở e1. Tiến tốt h đúng một ô để mở lối cho vua.',
        hint: 'Khi tốt rời h2, vua có thể chạy đến ô đó nếu bị chiếu.',
        accept: ['h2h3'],
        why: 'Nếu xe đen xuống e1, vua sẽ thoát qua h2. Nhớ kiểm tra xem ô thoát có bị đối thủ khống chế không.'
      },
      {
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
        prompt: 'Em cầm Đen. Đuổi hậu h5 bằng tốt g. Khi hậu tới f3, dùng mã chặn đường hậu đến f7.',
        hint: 'Tốt g tiến một ô. Sau đó, đưa mã bên vua tới cột f để che cho tốt f7.',
        lines: [['g7g6', 'h5f3', 'g8f6']],
        why: 'Mã f6 cắt đường từ f3 tới f7. Hậu và tượng trắng không còn cùng tấn công f7 nữa.'
      }
    ]
  },
  {
    id: 'doi-quan', title: 'Tính điểm khi đổi quân',
    intro: 'Tạm tính tốt 1 điểm, mã và tượng mỗi quân 3 điểm, xe 5 điểm, hậu 9 điểm. Khi đổi quân, hãy lấy điểm em bắt được trừ đi điểm em mất.',
    tasks: [
      {
        fen: '1k6/8/2q5/5r2/3N4/8/7K/8 w - - 0 24',
        prompt: 'Mã d4 có thể bắt hai quân. Hãy bắt quân có giá trị cao hơn.',
        hint: 'So sánh hậu ở c6 với xe ở f5.',
        accept: ['d4c6'],
        why: 'Hậu đáng 9 điểm, xe đáng 5 điểm. Mã vừa bắt hậu ở c6 vừa chiếu vua b8.'
      },
      {
        fen: 'k7/2p5/3r4/8/1B6/4p3/3n4/7K w - - 0 27',
        prompt: 'Đổi tượng b4 lấy quân giúp em lãi 2 điểm nếu Đen dùng tốt bắt lại.',
        hint: 'Mất tượng là mất 3 điểm. Vậy em cần bắt được quân có giá trị 5 điểm.',
        accept: ['b4d6'],
        why: 'Bắt xe rồi mất tượng, em lãi 5 − 3 = 2 điểm. Đổi tượng lấy mã chỉ hòa điểm.'
      },
      {
        fen: '6k1/8/4p3/3b4/2P5/2N5/5P2/6K1 w - - 0 29',
        prompt: 'Dùng tốt bắt tượng d5. Sau khi Đen bắt lại, hãy dùng mã lấy tốt ở d5.',
        hint: 'Tốt c4 đi trước. Mã c3 cũng đang nhắm tới d5.',
        lines: [['c4d5', 'e6d5', 'c3d5']],
        why: 'Em lấy tượng và một tốt, mất một tốt. Tính cả ba nước, em lãi 3 + 1 − 1 = 3 điểm.'
      }
    ]
  },
  {
    id: 'quan-bo-ngo', title: 'Quân nào thiếu người bảo vệ?',
    intro: 'Trước khi bắt một quân, hãy tưởng tượng quân của em đã đứng ở ô đó. Đối thủ có quân nào có thể bắt lại ngay không?',
    tasks: [
      {
        fen: '7k/6p1/5r2/2b5/4N3/8/8/7K w - - 0 26',
        prompt: 'Mã e4 đang nhắm cả xe và tượng. Hãy bắt quân mà Đen không thể bắt lại ngay.',
        hint: 'Kiểm tra hai ô chéo phía trước tốt đen g7.',
        accept: ['e4c5'],
        why: 'Tượng c5 đứng một mình. Nếu mã bắt xe f6, tốt g7 sẽ bắt lại mã.'
      },
      {
        fen: '7k/6b1/8/8/3N4/8/8/R6K w - - 0 31',
        prompt: 'Tượng g7 đang nhắm mã d4. Đưa xe đến một ô bảo vệ mã.',
        hint: 'Xe có thể bảo vệ mã từ cùng hàng 4 hoặc cùng cột d.',
        accept: ['a1a4', 'a1d1'],
        why: 'Ở a4 hoặc d1, xe đều có thể bắt lại tượng nếu tượng ăn mã trên d4.'
      }
    ]
  },
  {
    id: 'don-doi', title: 'Đòn đôi',
    intro: 'Một quân cùng lúc tấn công hai mục tiêu tạo ra đòn đôi. Nếu một mục tiêu là vua, đối thủ phải lo thoát chiếu trước.',
    tasks: [
      {
        fen: '6k1/8/8/3r1n2/8/4P3/8/6K1 w - - 0 23',
        prompt: 'Dùng tốt tạo đòn đôi tấn công cả xe và mã.',
        hint: 'Tìm ô có hai đường bắt chéo tới d5 và f5.',
        accept: ['e3e4'],
        why: 'Từ e4, tốt tấn công xe d5 và mã f5. Một tốt nhỏ cũng có thể khiến hai quân lớn gặp khó.'
      },
      {
        fen: '2q3k1/8/8/3N4/8/8/6P1/7K w - - 0 38',
        prompt: 'Nhảy mã vừa chiếu vua vừa tấn công hậu. Khi vua tránh đi, bắt hậu.',
        hint: 'Tìm ô ở hàng 7 mà mã có thể nhảy đến cả g8 lẫn c8.',
        lines: [['d5e7', 'g8h8', 'e7c8']],
        why: 'Mã e7 khống chế cả g8 và c8. Khi vua chạy sang h8, mã có thời gian bắt hậu.'
      },
      {
        fen: '7k/r7/8/8/8/8/8/3Q2K1 w - - 0 42',
        prompt: 'Dùng hậu vừa chiếu vua h8 vừa tấn công xe a7.',
        hint: 'Tìm một ô trên đường chéo a1–h8 mà từ đó hậu cũng nhìn thấy a7.',
        accept: ['d1d4', 'd1a1'],
        why: 'Từ d4, hậu nhắm xe theo đường chéo. Từ a1, hậu nhắm xe theo cột a. Cả hai cách đều chiếu vua.'
      }
    ]
  },
  {
    id: 'ghim-vao-vua', title: 'Ghim quân vào vua',
    intro: 'Một quân bị ghim vào vua khi nó che đường chiếu của xe, tượng hoặc hậu. Quân đó không được rời đường ghim nếu làm lộ vua.',
    tasks: [
      {
        fen: '4k3/4n3/8/8/8/8/8/R5K1 w - - 0 35',
        prompt: 'Đưa xe tới ô ghim mã e7 vào vua e8.',
        hint: 'Xếp xe, mã và vua trên cùng một cột, với mã ở giữa.',
        accept: ['a1e1'],
        why: 'Xe e1 nhìn thẳng lên cột e. Mã nhảy đi đâu cũng làm lộ vua, nên mã phải đứng yên.'
      },
      {
        fen: '4k3/8/2n5/1B6/3P4/8/8/6K1 w - - 0 33',
        prompt: 'Tượng b5 đang ghim mã c6. Dùng tốt tấn công mã mà vẫn giữ đường ghim.',
        hint: 'Tốt trắng bắt chéo lên trên. Hãy đưa nó đến gần mã hơn một hàng.',
        accept: ['d4d5'],
        why: 'Tốt d5 nhắm vào c6. Mã chưa thể nhảy đi vì khi đó tượng b5 sẽ chiếu vua e8.'
      },
      {
        fen: '4k3/4p3/3n4/8/1B6/8/8/4R1K1 w - - 0 32',
        prompt: 'Tốt e7 có vẻ bảo vệ mã d6. Dùng tượng khai thác đường ghim để bắt mã.',
        hint: 'Nếu tốt e7 bắt chéo xuống d6, xe e1 sẽ nhìn thẳng tới vua đen.',
        accept: ['b4d6'],
        why: 'Tốt e7 không được rời cột e vì vua sẽ bị chiếu. Tượng lấy mã an toàn trên d6.'
      }
    ]
  },
  {
    id: 'don-xien', title: 'Đòn xiên',
    intro: 'Trong đòn xiên, quân quan trọng đứng phía trước. Hãy chiếu vua để vua tránh đi, rồi bắt quân vừa lộ ra ở phía sau.',
    tasks: [
      {
        fen: '4q3/8/8/4k3/8/8/8/R5K1 w - - 0 41',
        prompt: 'Dùng xe chiếu dọc cột có cả vua lẫn hậu. Khi vua rời cột đó, bắt hậu.',
        hint: 'Tìm cột đi qua e5 và e8. Đưa xe tới chân cột đó.',
        lines: [['a1e1', 'e5d5', 'e1e8']],
        why: 'Lúc đầu vua e5 che hậu e8. Khi vua đi ngang sang d5, đường tới hậu đã mở.'
      },
      {
        fen: '8/6rp/8/4k3/8/8/1P6/4B2K w - - 0 39',
        prompt: 'Chiếu bằng tượng để xiên qua vua e5 tới xe g7. Sau khi vua chạy, lấy xe.',
        hint: 'Kéo dài đường chéo từ g7 qua e5 đến ô mà tượng e1 có thể tới.',
        lines: [['e1c3', 'e5d5', 'c3g7']],
        why: 'Tượng c3 chiếu dọc đường chéo c3–g7. Khi vua sang d5, tượng thẳng đường bắt xe.'
      }
    ]
  },
  {
    id: 'chieu-mo', title: 'Chiếu mở và chiếu đôi',
    intro: 'Chiếu mở xảy ra khi một quân bước sang chỗ khác, mở đường cho quân phía sau chiếu vua. Nếu quân vừa đi cũng chiếu, em có đòn chiếu đôi.',
    tasks: [
      {
        fen: '4k3/8/8/2r5/8/4B3/8/4R1K1 w - - 0 29',
        prompt: 'Dùng tượng bắt xe đen và mở đường cho xe trắng chiếu vua.',
        hint: 'Tượng e3 đang chắn cột e. Tìm quân đen nằm trên đường chéo của tượng.',
        accept: ['e3c5'],
        why: 'Tượng bắt xe trên c5, còn xe e1 đứng yên vẫn chiếu được vua e8.'
      },
      {
        fen: '6k1/p7/8/3N4/8/1B6/8/6K1 w - - 0 37',
        prompt: 'Nhảy mã để cả mã và tượng cùng chiếu vua g8.',
        hint: 'Mã rời đường chéo b3–g8 và đáp xuống một ô có thể chiếu vua theo hình chữ L.',
        accept: ['d5e7', 'd5f6'],
        why: 'Mã tới e7 hoặc f6 đều chiếu đôi cùng tượng b3. Đen phải di chuyển vua để thoát cả hai đường chiếu.'
      }
    ]
  },
  {
    id: 'chieu-hang-cuoi', title: 'Chiếu hết ở hàng cuối',
    intro: 'Ba tốt trước mặt vua có thể chặn luôn đường chạy của vua. Hãy xem xe hoặc hậu của em có thể chiếm hàng cuối của đối thủ không.',
    tasks: [
      {
        fen: '6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 30',
        prompt: 'Chiếu hết vua đen trong một nước.',
        hint: 'Vua không chạy được sang hàng 7. Hãy đưa xe lên hàng 8.',
        mate: true,
        why: 'Xe trên hàng 8 khống chế cả f8 và h8. Ba tốt đen chặn hết các lối sang hàng 7.'
      },
      {
        fen: '6k1/3r4/8/8/8/8/PPP5/1K6 b - - 0 33',
        prompt: 'Em cầm Đen. Chiếu hết vua trắng trong một nước.',
        hint: 'Hàng cuối của Trắng là hàng 1. Cột d đã trống.',
        mate: true,
        why: 'Xe d1 chiếu ngang. Vua trắng không thể qua hàng 2 vì các tốt a2, b2 và c2.'
      }
    ]
  },
  {
    id: 'go-phong-thu', title: 'Gỡ quân phòng thủ',
    intro: 'Nếu mục tiêu được bảo vệ, hãy thử tìm cách bắt hoặc kéo quân phòng thủ đi trước. Tính cả nước đáp của đối thủ rồi mới ra tay.',
    tasks: [
      {
        fen: '8/6k1/5n2/3rP3/8/8/8/3R2K1 w - - 0 28',
        prompt: 'Dùng tốt bắt quân bảo vệ xe d5, đồng thời chiếu vua. Sau khi vua bắt lại, lấy xe.',
        hint: 'Mã f6 đang giữ d5. Tốt e5 có thể bắt mã và chiếu vua g7.',
        lines: [['e5f6', 'g7f6', 'd1d5']],
        why: 'Khi mã biến mất, xe d5 mất người bảo vệ. Vua đen ở f6 quá xa để bắt lại xe trắng.'
      },
      {
        fen: 'r3r1k1/5ppp/4R3/8/8/8/8/4Q1K1 w - - 0 30',
        prompt: 'Dùng xe bắt xe e8 để chiếu. Khi xe a8 bắt lại, kết thúc bằng hậu.',
        hint: 'Hai quân trắng xếp hàng trên cột e. Hậu sẽ dùng chính ô mà xe trắng vừa chiếm.',
        lines: [['e6e8', 'a8e8', 'e1e8']],
        why: 'Xe trắng kéo xe a8 đến e8. Hậu bắt chiếc xe cuối cùng và chiếu hết ở hàng 8.'
      }
    ]
  },
  {
    id: 'mau-chieu-het', title: 'Ba cách khóa đường vua',
    intro: 'Tìm các ô vua có thể chạy tới, rồi xem quân nào đang khóa những ô đó. Em sẽ thử phối hợp hậu với vua, hai xe với nhau và chiếu bằng mã.',
    tasks: [
      {
        fen: '7k/3Q4/5K2/8/8/8/8/8 w - - 0 46',
        prompt: 'Phối hợp hậu và vua trắng để chiếu hết trong một nước.',
        hint: 'Tìm ô cạnh vua đen được vua f6 bảo vệ.',
        mate: true,
        why: 'Hậu ở g7 khóa cả g8 và h7. Vua đen không thể bắt hậu vì vua trắng bảo vệ g7.'
      },
      {
        fen: '6k1/R7/8/8/8/8/8/1R4K1 w - - 0 48',
        prompt: 'Dùng hai xe tạo thế bậc thang, chiếu hết trong một nước.',
        hint: 'Giữ một xe khóa hàng 7. Dùng xe còn lại để chiếu ở hàng 8.',
        mate: true,
        why: 'Hai xe đứng trên hai hàng liền nhau. Xe b8 chiếu, còn xe a7 chặn đường vua chạy xuống.'
      },
      {
        fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 35',
        prompt: 'Vua đen bị quân mình vây kín. Tìm nước mã chiếu hết ngay.',
        hint: 'Mã có thể chiếu từ g6 hoặc f7. Hãy tránh ô mà tốt h7 bắt được.',
        mate: true,
        why: 'Mã f7 chiếu mà không quân nào bắt được nó. Vua bị kẹt ở góc. Đây là thế chiếu hết nghẹt.'
      }
    ]
  }
];
