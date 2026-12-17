// Vỡ lòng. Hai bài đầu chỉ cần chạm ô. Từ bài Xe, học sinh tự đi quân.
globalThis.OliBasics = [
  {
    id:'ban-co', title:'Đọc tên ô cờ',
    intro:'Bàn cờ có 8 cột và 8 hàng, tất cả là 64 ô. Đọc chữ chỉ cột trước, số chỉ hàng sau. Mỗi bên đặt bàn sao cho ô góc bên phải của mình là ô sáng.',
    tasks:[
      {
        fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt:'Chạm vào ô góc dưới bên phải của Trắng, nơi có một quân xe.',
        hint:'Tìm cột h và hàng 1. Hai đường này gặp nhau ở một ô sáng.',
        squares:['h1'], why:'Ô h1 là ô sáng. Góc còn lại của Trắng là ô tối a1.'
      },
      {
        fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt:'Tìm ô e4 ở gần giữa bàn cờ.',
        hint:'Lần theo cột e từ phía Trắng và dừng ở hàng 4.',
        squares:['e4'], why:'Cột e gặp hàng 4 tại e4. Ba ô trung tâm còn lại là d4, d5 và e5.'
      },
      {
        fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt:'Tìm ô c6 trên nửa bàn cờ của Đen.',
        hint:'Từ cột a đếm sang cột thứ ba. Từ hàng 8 đếm xuống hai hàng.',
        squares:['c6'], why:'Ô c6 nằm ngay trước tốt đen ở c7. Mỗi ô luôn giữ nguyên tên dù đến lượt bên nào.'
      }
    ]
  },
  {
    id:'xep-quan', title:'Xếp quân đầu ván',
    intro:'Mỗi bên có 16 quân. Từ mỗi góc vào giữa là xe, mã, tượng. Hậu đứng trên ô cùng màu với mình, vua đứng cạnh hậu. Tám tốt xếp thành hàng phía trước. Trắng đi trước, sau đó hai bên lần lượt đi quân.',
    tasks:[
      {
        fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt:'Chạm vào ô xuất phát của hậu trắng.',
        hint:'Tìm ô sáng trong hai ô giữa hàng 1.',
        squares:['d1'], why:'Hậu trắng đứng ở ô sáng d1. Vua trắng ở ngay bên cạnh, trên ô e1.'
      },
      {
        fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt:'Bây giờ em tìm vua đen nhé.',
        hint:'Hậu đen đứng ở d8. Vua đen cùng cột với vua trắng.',
        squares:['e8'], why:'Hai vua đối diện nhau trên cột e. Hai hậu đối diện nhau trên cột d.'
      },
      {
        fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt:'Tìm một trong hai quân mã trắng.',
        hint:'Mã có hình đầu ngựa và đứng giữa xe với tượng.',
        squares:['b1','g1'], why:'Hai mã trắng ở b1 và g1. Cạnh chúng, hai tượng trắng ở c1 và f1.'
      }
    ]
  },
  {
    id:'quan-xe', title:'Xe đi ngang, đi dọc',
    intro:'Xe đi thẳng theo hàng hoặc cột, bao nhiêu ô cũng được nếu đường trống. Muốn bắt quân đối phương, xe đi đến đúng ô của quân ấy và thế chỗ nó.',
    tasks:[
      {
        fen:'7k/8/8/8/3R4/8/8/K7 w - - 0 1',
        prompt:'Chọn xe d4, rồi đưa xe tiến ba ô đến d7.',
        hint:'Giữ nguyên cột d. Đếm d5, d6, d7.',
        accept:['d4d7'], why:'Xe đi dọc cột d và có thể dừng ở bất kỳ ô trống nào trên đường.'
      },
      {
        fen:'7k/8/8/2n3R1/8/8/1K6/8 w - - 0 1',
        prompt:'Dùng xe bắt mã đen trên cùng hàng.',
        hint:'Nhìn từ g5 sang trái đến ô c5.',
        accept:['g5c5'], why:'Xe đi ngang qua f5, e5, d5 rồi chiếm ô c5. Mã đen rời bàn cờ.'
      },
      {
        fen:'6k1/8/3P4/8/8/3R4/8/K7 w - - 0 1',
        prompt:'Đưa xe d3 tiến xa nhất có thể trên cột d về phía hàng 8.',
        hint:'Tốt trắng ở d6 chắn đường xe. Hãy dừng ngay trước tốt.',
        accept:['d3d5'], why:'Xe dừng ở d5 vì không thể nhảy qua hoặc bắt quân cùng bên.'
      }
    ]
  },
  {
    id:'quan-tuong', title:'Tượng theo đường chéo',
    intro:'Tượng đi chéo bao nhiêu ô cũng được nếu đường trống. Tượng xuất phát trên ô sáng sẽ luôn ở ô sáng. Tượng trên ô tối cũng vậy.',
    tasks:[
      {
        fen:'7k/p7/8/8/8/8/8/2B1K3 w - - 0 1',
        prompt:'Đưa tượng c1 đến g5.',
        hint:'Đi theo đường chéo qua d2, e3 và f4.',
        accept:['c1g5'], why:'Từ c1 tới g5, tượng đi chéo bốn ô. Cả năm ô trên đường này đều là ô tối.'
      },
      {
        fen:'6k1/8/pn6/8/8/8/5B2/4K3 w - - 0 1',
        prompt:'Tượng f2 có thể bắt quân đen nào? Hãy bắt quân ấy.',
        hint:'Lần theo đường chéo f2, e3, d4, c5, b6.',
        accept:['f2b6'], why:'Tượng đi chéo tới b6 để bắt mã. Tốt đen a6 chỉ bắt chéo về b5 nên không thể bắt lại tượng.'
      },
      {
        fen:'7k/8/5P2/8/8/8/1B6/K7 w - - 0 1',
        prompt:'Đưa tượng b2 đến gần tốt trắng f6 nhất có thể trong một nước.',
        hint:'Tìm ô cuối cùng còn trống trên đường chéo từ b2 đến f6.',
        accept:['b2e5'], why:'Tượng dừng ở e5. Tốt trắng f6 chắn đường chéo đi tiếp đến g7 và h8.'
      }
    ]
  },
  {
    id:'quan-hau', title:'Hậu đi được tám hướng',
    intro:'Hậu đi ngang, dọc như xe và đi chéo như tượng. Mỗi nước chỉ theo một hướng, không rẽ giữa đường hay nhảy qua quân khác.',
    tasks:[
      {
        fen:'k7/8/8/8/3Q4/8/8/7K w - - 0 1',
        prompt:'Đưa hậu d4 tới g7 bằng một nước chéo.',
        hint:'Đi qua e5, f6 rồi đến g7.',
        accept:['d4g7'], why:'Hậu vừa đi như tượng. Cả d4 và g7 đều nằm trên đường chéo a1–h8.'
      },
      {
        fen:'7k/8/8/8/8/1r3Q2/8/4K3 w - - 0 1',
        prompt:'Tìm đường để hậu bắt xe đen ngay trong một nước.',
        hint:'Xe và hậu cùng ở hàng 3. Em hãy đi ngang.',
        accept:['f3b3'], why:'Hậu đi như xe từ f3 sang b3 để bắt xe đen.'
      }
    ]
  },
  {
    id:'quan-ma', title:'Mã nhảy hình chữ L',
    intro:'Mã nhảy hai ô theo hàng hoặc cột rồi một ô vuông góc, tạo thành chữ L. Mã nhảy qua được quân khác và chỉ bắt quân đối phương ở ô đáp.',
    tasks:[
      {
        fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt:'Hàng tốt vẫn còn nguyên. Hãy đưa mã b1 tới c3.',
        hint:'Từ b1 đếm lên hai hàng, rồi sang phải một cột.',
        accept:['b1c3'], why:'Mã vượt hàng tốt để đến c3. Vì thế em có thể đi mã ngay nước đầu tiên.'
      },
      {
        fen:'k7/p7/8/7r/5N2/8/8/2K5 w - - 0 1',
        prompt:'Mã f4 có thể bắt xe đen trong một lần nhảy. Em thử nhé!',
        hint:'Đếm sang phải hai cột, rồi lên một hàng.',
        accept:['f4h5'], why:'Mã đáp xuống h5 và bắt xe. Chữ L có thể nằm ngang hoặc dựng đứng.'
      },
      {
        fen:'7k/p7/8/8/8/8/8/N3K3 w - - 0 1',
        prompt:'Mã a1 ở góc bàn cờ. Hãy nhảy tới một trong hai ô mã có thể đến.',
        hint:'Một hướng đi lên hai hàng, hướng kia đi sang phải hai cột.',
        accept:['a1b3','a1c2'], why:'Mã ở a1 chỉ tới được b3 hoặc c2. Ở giữa bàn trống, mã có thể tới tám ô.'
      }
    ]
  },
  {
    id:'quan-vua', title:'Giữ vua an toàn',
    intro:'Để thắng, em hãy chiếu hết vua đối thủ và giữ an toàn cho vua mình. Vua thường đi một ô theo bất kỳ hướng nào đến nơi an toàn. Hai vua không được đứng sát nhau.',
    tasks:[
      {
        fen:'7k/p7/8/8/8/8/8/4K3 w - - 0 1',
        prompt:'Đưa vua e1 đi chéo một ô đến f2.',
        hint:'Ô f2 nằm sát e1 và không bị quân đen nào tấn công.',
        accept:['e1f2'], why:'Vua đã đi một bước chéo. Vua cũng có thể đi ngang và dọc một ô.'
      },
      {
        fen:'8/8/4k3/4p3/4K3/4p3/8/8 w - - 0 1',
        prompt:'Vua e4 đứng giữa hai tốt đen. Hãy bắt tốt mà vua đen không bảo vệ.',
        hint:'Vua đen e6 giữ ô e5. Tìm tốt ở phía bên kia của vua trắng.',
        accept:['e4e3'], why:'Vua bắt tốt e3 an toàn. Nếu đến e5, hai vua sẽ đứng sát nhau, điều này trái luật.'
      }
    ]
  },
  {
    id:'quan-tot', title:'Tốt đi thẳng, bắt chéo',
    intro:'Tốt tiến thẳng một ô trống. Từ ô xuất phát, tốt có thể đi hai ô nếu cả hai đều trống. Tốt bắt quân chéo về trước một ô và không đi lùi.',
    tasks:[
      {
        fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        prompt:'Hãy đưa tốt trắng e2 tiến hai ô trong nước đầu.',
        hint:'Trắng tiến về hàng 8. Kiểm tra xem e3 và e4 có trống không.',
        accept:['e2e4'], why:'Tốt đi từ e2 lên e4. Từ đây, mỗi lần đi thẳng tốt này chỉ tiến một ô.'
      },
      {
        fen:'7k/8/8/3nb3/3P4/8/8/K7 w - - 0 1',
        prompt:'Mã đen chắn trước tốt d4. Dùng tốt bắt quân đen mà nó có thể bắt.',
        hint:'Nhìn hai ô chéo phía trước là c5 và e5. Ô nào có quân đen?',
        accept:['d4e5'], why:'Tốt đi chéo đến e5 để bắt tượng. Nó không thể bắt mã ngay trước mặt ở d5.'
      },
      {
        fen:'7k/2p5/8/8/8/8/8/K7 b - - 0 1',
        prompt:'Đến lượt Đen. Hãy đưa tốt c7 tiến đúng một ô.',
        hint:'Tốt đen đi về phía hàng 1, nên số hàng giảm đi một.',
        accept:['c7c6'], why:'Tốt đen đi từ c7 đến c6. Tốt hai bên tiến theo hai hướng ngược nhau.'
      }
    ]
  },
  {
    id:'bao-ve', title:'Bắt quân và bảo vệ',
    intro:'Trước khi bắt quân, em hãy hỏi “Đối thủ có thể bắt lại bằng quân nào?” Một quân được bảo vệ khi có đồng đội có thể bắt lại trên ô đó.',
    tasks:[
      {
        fen:'8/2k5/3p4/8/1p1R4/8/8/7K w - - 0 1',
        prompt:'Xe d4 có thể bắt một trong hai tốt. Hãy bắt tốt không được bảo vệ.',
        hint:'Vua đen c7 ở sát tốt d6. Nếu xe bắt tốt đó, vua đen có thể bắt lại xe.',
        accept:['d4b4'], why:'Xe lấy tốt b4 an toàn. Vua đen quá xa để bắt lại và tốt d6 cũng không tấn công b4.'
      },
      {
        fen:'4r1k1/8/8/8/4P3/8/R7/6K1 w - - 0 1',
        prompt:'Xe đen nhắm vào tốt e4. Đưa xe a2 lên cùng hàng với tốt để bảo vệ nó.',
        hint:'Từ a2 đi dọc cột a tới hàng 4.',
        accept:['a2a4'], why:'Từ a4, xe trắng bảo vệ tốt theo hàng ngang. Nếu xe đen bắt tốt e4, xe trắng có thể bắt lại.'
      }
    ]
  },
  {
    id:'thoat-chieu', title:'Ba cách thoát chiếu',
    intro:'Khi vua bị tấn công, bên đó đang bị chiếu và phải xử lý ngay. Em có thể chạy vua, bắt quân đang chiếu hoặc dùng quân khác chắn đường chiếu nếu có thể.',
    tasks:[
      {
        fen:'6rk/8/8/8/8/8/8/6K1 w - - 0 1',
        prompt:'Xe g8 đang chiếu. Hãy đưa vua g1 sang một ô an toàn trên hàng 1.',
        hint:'Rời cột g bằng một bước ngang sang trái hoặc sang phải.',
        accept:['g1f1','g1h1'], why:'Cả f1 và h1 đều an toàn. Xe đen vẫn khống chế cột g nên vua không thể đi lên g2.'
      },
      {
        fen:'7k/p7/2B5/8/8/5n2/8/4K3 w - - 0 1',
        prompt:'Mã đen đang chiếu vua e1. Hãy dùng tượng bắt mã.',
        hint:'Mã nhảy qua quân khác nên không thể chắn đường. Tìm đường chéo từ c6 đến f3.',
        accept:['c6f3'], why:'Tượng bắt mã ở f3. Vua e1 được an toàn ngay trên ô cũ.'
      },
      {
        fen:'4r2k/8/8/8/8/8/1R6/4K3 w - - 0 1',
        prompt:'Dùng xe b2 chắn đường chiếu của xe đen e8.',
        hint:'Tìm giao điểm của hàng 2 và cột e.',
        accept:['b2e2'], why:'Xe trắng đứng ở e2, ngay giữa xe đen và vua trắng. Vua đã hết bị chiếu.'
      }
    ]
  },
  {
    id:'chieu-het', title:'Chiếu hết hay hòa?',
    intro:'Khi bên đến lượt không còn nước đi hợp lệ, hãy nhìn vua của họ. Nếu vua đang bị chiếu thì họ thua vì bị chiếu hết. Nếu vua an toàn thì ván cờ hòa do hết nước đi.',
    tasks:[
      {
        fen:'k7/8/2K5/1Q6/8/8/8/8 w - - 0 1',
        prompt:'Vua đen bị dồn vào góc a8. Hãy chiếu hết trong một nước.',
        hint:'Đặt hậu lên ô được vua c6 bảo vệ và nằm chéo sát vua đen.',
        mate:true, why:'Hậu b7 chiếu vua a8 và chặn a7, b8. Vua trắng c6 bảo vệ hậu nên vua đen không thể bắt hậu.'
      },
      {
        fen:'k7/8/2K5/1Q6/8/8/8/8 w - - 0 1',
        prompt:'Cũng thế cờ đó, thử đưa hậu b5 lên một ô đến b6 để thấy vì sao ván cờ hòa.',
        hint:'Đặt hậu ở b6, cách ô chiếu hết vừa rồi một hàng.',
        accept:['b5b6'], why:'Hậu b6 khóa cả a7, b7, b8 nhưng không chiếu a8. Đen hết nước đi và ván cờ hòa.'
      },
      {
        fen:'k7/2K5/8/8/8/8/8/1R6 w - - 0 1',
        prompt:'Lần này chỉ có vua và xe. Em hãy chiếu hết trong một nước.',
        hint:'Vua c7 đã chặn b7 và b8. Dùng xe chiếu dọc cột a.',
        mate:true, why:'Xe a1 chiếu dọc cột và chặn a7. Vua trắng giữ hai ô thoát còn lại là b7 và b8.'
      }
    ]
  },
  {
    id:'nhap-thanh', title:'Nhập thành cùng xe',
    intro:'Vua và xe chưa từng đi, giữa chúng không có quân nào. Vua phải an toàn ở ô đầu, ô đi qua và ô đến. Để nhập thành, em đưa vua hai ô về phía xe.',
    tasks:[
      {
        fen:'6k1/8/8/8/8/8/8/4K2R w K - 0 1',
        prompt:'Vua và xe còn nguyên quyền nhập thành. Hãy nhập thành gần với xe h1.',
        hint:'Chọn vua e1 rồi chọn ô g1. Xe sẽ tự di chuyển.',
        accept:['e1g1'], why:'Vua đến g1, xe h1 chuyển sang f1. Cả hai quân di chuyển trong cùng một nước.'
      },
      {
        fen:'6k1/8/8/8/8/8/8/R3K3 w Q - 0 1',
        prompt:'Vua và xe chưa từng đi. Hãy nhập thành xa với xe a1.',
        hint:'Từ e1, đưa vua hai ô về phía xe a1.',
        accept:['e1c1'], why:'Vua đến c1 và xe đến d1. Dù xe ở xa hơn, vua vẫn chỉ đi hai ô.'
      },
      {
        fen:'3r2k1/8/8/8/8/8/8/R3K2R w KQ - 0 1',
        prompt:'Vua và hai xe trắng chưa từng đi. Chọn phía duy nhất có thể nhập thành.',
        hint:'Xe đen d8 tấn công ô d1. Vua không thể băng qua ô này.',
        accept:['e1g1'], why:'Đường e1, f1, g1 an toàn nên Trắng nhập thành gần. Nhập thành xa sẽ đưa vua đi qua d1.'
      }
    ]
  },
  {
    id:'phong-cap', title:'Phong cấp cho tốt',
    intro:'Tốt trắng đến hàng 8 hoặc tốt đen đến hàng 1 phải đổi ngay thành hậu, xe, tượng hoặc mã cùng màu. Em được chọn kể cả khi vẫn còn quân đó trên bàn.',
    tasks:[
      {
        fen:'6k1/2P5/8/8/8/8/8/7K w - - 0 1',
        prompt:'Đưa tốt c7 tới cuối bàn và phong thành hậu.',
        hint:'Đi c7 đến c8, sau đó chọn hậu.',
        accept:['c7c8q'], why:'Hậu mới ở c8 lập tức chiếu vua g8 theo hàng ngang.'
      },
      {
        fen:'1r5k/2P5/8/8/8/8/8/7K w - - 0 1',
        prompt:'Trong một nước, hãy bắt xe đen và phong tốt thành hậu.',
        hint:'Tốt có thể đến hàng 8 bằng một nước bắt chéo. Nhìn ô b8.',
        accept:['c7b8q'], why:'Tốt bắt xe trên b8 rồi biến thành hậu ngay tại đó. Trắng vừa lấy được xe vừa chiếu vua.'
      },
      {
        fen:'8/p3k1P1/8/8/8/8/8/7K w - - 0 1',
        prompt:'Tốt g7 sắp phong cấp. Chọn quân có thể chiếu ngay vua e7.',
        hint:'Từ g8 tới e7 là hai cột và một hàng. Quân nào nhảy theo hình chữ L?',
        accept:['g7g8n'], why:'Mã g8 chiếu vua e7. Hậu, xe và tượng ở g8 đều không tấn công được e7.'
      }
    ]
  },
  {
    id:'qua-duong', title:'Bắt tốt qua đường',
    intro:'Nếu tốt đối thủ vừa tiến hai ô và dừng cạnh tốt của em trên cùng hàng, em có thể bắt nó như thể nó chỉ đi một ô. Cơ hội này chỉ có ngay ở lượt kế tiếp.',
    tasks:[
      {
        fen:'7k/8/8/3pP3/8/8/8/7K w - d6 0 20',
        prompt:'Đen vừa đi từ d7 tới d5. Dùng tốt e5 bắt tốt đen qua đường.',
        hint:'Ô d6 là nơi tốt đen vừa đi qua. Đưa tốt trắng đến đó dù ô đang trống.',
        accept:['e5d6'], why:'Tốt trắng đến d6 và tốt đen ở d5 rời bàn. Đây là nước bắt đặc biệt của tốt.'
      },
      {
        fen:'7k/8/8/2pPp3/8/8/8/K7 w - c6 0 21',
        prompt:'Tốt đen e5 đã ở đó từ trước. Đen vừa đi c7 đến c5. Hãy bắt qua đường.',
        hint:'Chỉ tốt vừa đi hai ô mới có thể bị bắt qua đường. Nó đã đi qua ô nào?',
        accept:['d5c6'], why:'Tốt d5 đến c6 bắt tốt c5. Đã quá muộn để bắt tốt e5 qua đường.'
      },
      {
        fen:'k7/8/8/8/4Pp2/8/8/7K b - e3 0 22',
        prompt:'Trắng vừa đi e2 đến e4. Em cầm Đen, hãy bắt tốt trắng qua đường.',
        hint:'Tốt đen tiến về hàng 1. Từ f4, hãy đi chéo tới ô mà tốt trắng vừa đi qua.',
        accept:['f4e3'], why:'Tốt đen tới e3 và tốt trắng e4 rời bàn. Cả hai bên đều có quyền bắt qua đường.'
      }
    ]
  }
];
