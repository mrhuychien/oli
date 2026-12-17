// Chặng 5. Biên bản UCI từ thế xuất phát đến hết đoạn học.
// Mốc đầu và cuối tính theo số nước đầy đủ trong ván. Mỗi bài giữ một màu quân.
(() => {
  const R = OliRules;
  function game(id,title,event,source,intro,score,black,exercises) {
    const moves=score.split(' ');
    const tasks=exercises.map(([from,to,prompt,hint,why])=>{
      const start=2*(from-1)+Number(black);
      const history=moves.slice(0,start);
      const fen=R.fen(history.reduce((p,m)=>R.move(p,m),R.read()));
      const line=moves.slice(start,start+2*(to-from)+1);
      return {fen,history,from,prompt,hint,why,lines:[line],
        goal:(id==='morphy'||id==='anderssen') && to===(id==='morphy'?17:24) ? 'mate' : undefined};
    });
    return {id,title,event,source,intro,tasks};
  }
  globalThis.OliLegends = [
    game("morphy","Mở cột cho xe","Morphy – Công tước Brunswick và Bá tước Isouard · 1858",
      "https://chesstrapguide.com/learn/opera-game-morphy-1858/",
      "Khi vua địch còn ở giữa bàn, hãy đếm số quân có thể vào trận ngay. Quân nào của em đang đứng im?",
      "e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8",false,[
        [10, 12, "Phá cánh hậu bằng mã, chiếu bằng tượng rồi đưa xe vào cột d.", "Mã c3 có thể dụ tốt c6 rời đường chéo. Vua và xe có thể đi cùng một lượt.", "Tượng b5 ghim mã d7 vào vua. Nhập thành dài đưa xe đến đúng cột đang gây sức ép mà vẫn giấu được vua."],
        [15, 17, "Dùng ba nước chiếu liên tiếp để kết thúc ván như Morphy.", "Đổi tượng lấy mã d7 rồi kéo mã còn lại khỏi cột d bằng một món quà trên b8.", "Mã bị nhử lên b8, xe xuống d8 được tượng g5 bảo vệ. Hãy lùi tới trước lúc thí hậu và chỉ ra quân đang giữ d8."]
      ]),
    game("reti-f","Đổi quân để mở đường","Réti – Bogoljubow · 1924",
      "https://chessmotion.com/explore/famous-chess-games/reti-bogoljubow-1924",
      "Trước khi đổi quân, hình dung bàn cờ sau lần bắt cuối. Ai sẽ giữ cột mở và quân nào còn đứng trên đó?",
      "g1f3 d7d5 c2c4 e7e6 g2g3 g8f6 f1g2 f8d6 e1g1 e8g8 b2b3 f8e8 c1b2 b8d7 d2d4 c7c6 b1d2 f6e4 d2e4 d5e4 f3e5 f7f5 f2f3 e4f3 g2f3 d8c7 e5d7 c8d7 e2e4 e6e5 c4c5 d6f8 d1c2 e5d4 e4f5 a8d8 f3h5 e8e5 b2d4 e5f5 f1f5 d7f5 c2f5 d8d4 a1f1 d4d8 h5f7 g8h8 f7e8",false,[
        [20, 22, "Bắt tốt d4 bằng tượng và đổi xe để hậu chiếm cột f.", "Tượng b2 nhìn tới d4. Sau khi xe đen lấy tốt f5, dùng xe gần nhất bắt lại.", "Hậu f5 nhắm vào h7. Xe a1 còn nguyên, sẵn sàng thay xe vừa đổi trên cột f."],
        [23, 25, "Đưa xe cuối vào trận, chiếu bằng tượng rồi cắt liên lạc giữa xe và tượng đen.", "Từ f7, tượng có thể chen giữa xe d8 và tượng f8. Hãy nhìn kỹ quân trên f8.", "Tượng e8 cản xe d8 bảo vệ tượng f8. Nếu xe bắt tượng trên e8, hậu có thể lấy tượng f8 với nước chiếu được xe f1 hỗ trợ."]
      ]),
    game("karpov","Khóa cột mở","Karpov – Unzicker · 1974",
      "https://chessmotion.com/explore/famous-chess-games/karpov-unzicker-1974",
      "Đứng trên cột mở chưa đủ. Hãy tìm cách giữ cột ấy mà không cho đối phương đổi xe giải vây.",
      "e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3 c6a5 b3c2 c7c5 d2d4 d8c7 b1d2 a5c6 d4d5 c6d8 a2a4 a8b8 a4b5 a6b5 b2b4 d8b7 d2f1 c8d7 c1e3 b8a8 d1d2 f8c8 c2d3 g7g6 f1g3 e7f8 a1a2 c5c4 d3b1 c7d8 e3a7 f6e8 b1c2 e8c7 e1a1 d8e7 c2b1 d7e8 g3e2 b7d8 f3h2 f8g7 f2f4 f7f6 f4f5 g6g5",false,[
        [24, 26, "Dùng tượng chặn xe đen ở cột a, rút tượng còn lại rồi chồng xe.", "Từ e3 nhìn về a7. Tượng b1 phải nhường đường cho xe e1.", "Tượng a7 như cửa chặn giữa hai xe. Xe trắng có thời gian chiếm a1 và a2, còn xe a8 bị giới hạn."],
        [29, 31, "Chuyển hướng sang cánh vua. Dọn đường cho tốt f rồi giành thêm không gian.", "Mã f3 đang chắn tốt. Hãy tìm ô ở biên để mã vẫn có thể quay lại g4.", "Sau khi tốt tới f5, Đen phải tính cả sức ép ở hai cánh. Nước mã ra biên có lý do cụ thể là mở đường cho tốt."]
      ]),
    game("short","Vua dẫn quân tấn công","Short – Timman · 1991",
      "https://eloleague.in/games/short-vs-timman-1991",
      "Vua chỉ nên tiến khi đã kiểm tra các nước chiếu của đối phương. Nhìn xem hậu f6 và xe d7 hạn chế vua đen ra sao.",
      "e2e4 g8f6 e4e5 f6d5 d2d4 d7d6 g1f3 g7g6 f1c4 d5b6 c4b3 f8g7 d1e2 b8c6 e1g1 e8g8 h2h3 a7a5 a2a4 d6e5 d4e5 c6d4 f3d4 d8d4 f1e1 e7e6 b1d2 b6d5 d2f3 d4c5 e2e4 c5b4 b3c4 d5b6 b2b3 b6c4 b3c4 f8e8 e1d1 b4c5 e4h4 b7b6 c1e3 c5c6 e3h6 g7h8 d1d8 c8b7 a1d1 h8g7 d8d7 e8f8 h6g7 g8g7 d1d4 a8e8 h4f6 g7g8 h3h4 h7h5 g1h2 e8c8 h2g3 c8e8 g3f4 b7c8 f4g5",false,[
        [30, 32, "Đẩy tốt biên lấy chỗ rồi đưa vua qua h2 đến hàng ba.", "Tốt h3 cần tiến lên giữ g5, còn vua đi theo đường chéo từ g1.", "Tốt h4 bảo vệ g5. Vua ở g3 chỉ còn cách ô ấy hai bước. Trước khi đi tiếp, hãy nhìn đường chéo của hậu đen."],
        [33, 34, "Hoàn thành chuyến đi của vua để đe dọa chiếu hết trên g7.", "Từ g3 đi chéo lên f4 rồi tiến về phía tốt h5.", "Vua g5 giữ h6. Nếu Đen để yên, Trắng có thể đưa vua lên h6 để bảo vệ hậu khi hậu chiếu ở g7. Ván gốc dừng ở Kg5."]
      ]),
    game("capablanca","Xe hoạt động, vua tiến","Capablanca – Tartakower · 1924",
      "https://historicchessgames.com/games/new-york-1924-capablanca-tartakower-89/",
      "Ở tàn cuộc xe, một tốt bị mất có thể đổi lấy nhiều nhịp cho vua. So sánh khoảng cách của hai vua đến tốt thông.",
      "d2d4 e7e6 g1f3 f7f5 c2c4 g8f6 c1g5 f8e7 b1c3 e8g8 e2e3 b7b6 f1d3 c8b7 e1g1 d8e8 d1e2 f6e4 g5e7 e4c3 b2c3 e8e7 a2a4 b7f3 e2f3 b8c6 f1b1 a8e8 f3h3 f8f6 f2f4 c6a5 h3f3 d7d6 b1e1 e7d7 e3e4 f5e4 f3e4 g7g6 g2g3 g8f8 g1g2 f6f7 h2h4 d6d5 c4d5 e6d5 e4e8 d7e8 e1e8 f8e8 h4h5 f7f6 h5g6 h7g6 a1h1 e8f8 h1h7 f6c6 g3g4 a5c4 g4g5 c4e3 g2f3 e3f5 d3f5 g6f5 f3g3 c6c3 g3h4 c3f3 g5g6 f3f4 h4g5 f4e4 g5f6 f8g8 h7g7 g8h8 g7c7",false,[
        [35, 37, "Bỏ tốt c3, đưa vua tới h4 rồi tạo tốt thông cách ô phong cấp hai bước.", "Đi vua qua g3. Sau khi xe đen sang f3, hãy đẩy tốt g.", "Xe h7 cắt đường vua đen xuống hàng bảy. Vua trắng sắp tiến đến g5 trong lúc xe đen bận ăn tốt."],
        [38, 41, "Thoát chiếu về phía trước, đưa vua lên hàng sáu, chiếu bằng xe rồi thu tốt ở cánh kia.", "Đi qua g5 tới f6. Sau khi vua đen tới g8, đẩy nó vào góc trước khi ăn tốt.", "Xe g7 chiếu có vua f6 bảo vệ. Khi xe sang c7, vua trắng vẫn giữ g6. Đó là lý do xe có thể rời cánh vua."]
      ]),
    game("carlsen","Đua phong cấp và đỡ chiếu","Anand – Carlsen · 2013, ván 9",
      "https://chessmotion.com/explore/famous-chess-games/anand-carlsen-2013-game-9",
      "Khi hai bên cùng tấn công, hãy đếm từng nhịp. Một nước phong cấp kèm chiếu có thể đổi bên được quyền tấn công.",
      "d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 f2f3 d7d5 a2a3 b4c3 b2c3 c7c5 c4d5 e6d5 e2e3 c5c4 g1e2 b8c6 g2g4 e8g8 f1g2 c6a5 e1g1 a5b3 a1a2 b7b5 e2g3 a7a5 g4g5 f6e8 e3e4 b3c1 d1c1 a8a6 e4e5 e8c7 f3f4 b5b4 a3b4 a5b4 a2a6 c7a6 f4f5 b4b3 c1f4 a6c7 f5f6 g7g6 f4h4 c7e8 h4h6 b3b2 f1f4 b2b1q g3f1 b1e1",true,[
        [24, 26, "Cầm Đen, chặn tốt f6, điều mã về bảo vệ g7 rồi đưa tốt thông tới hàng hai.", "Đẩy tốt g7 một ô. Tìm ô mã từ c7 có thể giữ g7.", "Mã e8 bảo vệ g7 trong khi tốt b2 sắp phong cấp. Nếu chỉ nhìn vào cánh vua, em sẽ bỏ qua nguồn phản công này."],
        [27, 28, "Phong hậu kèm chiếu. Sau khi mã trắng về f1, đưa hậu mới sang ô có thể bảo vệ h4.", "Từ b1 tìm ô trên hàng một cùng đường chéo với h4.", "Hậu e1 nhìn qua f2 và g3 đến h4. Nếu xe trắng sang h4, hậu có thể bắt xe. Nước chặn chiếu bằng mã vừa vô tình mở đường chéo này."]
      ]),
    game("lasker","Hai tượng phá thành","Lasker – Bauer · 1889",
      "https://getchess.com/games/lasker-bauer-1889/",
      "Trước khi bỏ hai tượng, tìm quân sẽ thay chúng tấn công. Xe có đường lên hàng ba không?",
      "f2f4 d7d5 e2e3 g8f6 b2b3 e7e6 c1b2 f8e7 f1d3 b7b6 b1c3 c8b7 g1f3 b8d7 e1g1 e8g8 c3e2 c7c5 e2g3 d8c7 f3e5 d7e5 b2e5 c7c6 d1e2 a7a6 g3h5 f6h5 d3h7 g8h7 e2h5 h7g8 e5g7 g8g7 h5g4 g7h7 f1f3 e6e5 f3h3 c6h6 h3h6 h7h6 g4d7",false,[
        [15, 17, "Mở vỏ tốt quanh vua bằng hai tượng, xen giữa là một nước hậu chiếu.", "Lấy tốt h7. Khi vua bắt tượng, hậu lấy mã h5. Tượng còn lại nhìn tới g7.", "Hai tốt g7 và h7 biến mất. Hậu có đường chiếu trên cột g, còn xe f1 có thể chuyển sang h3."],
        [18, 22, "Chiếu đẩy vua sang h7, chuyển xe qua hàng ba, đổi xe lấy hậu rồi dùng hậu đánh đôi.", "Sau nước hậu g4, đưa xe từ f1 qua f3 sang h3. Cuối cùng tìm ô cùng hàng với cả hai tượng đen.", "Hậu d7 nhắm b7 và e7. Chính đòn đôi cuối chuỗi giúp Trắng thu thêm quân sau cuộc tấn công."]
      ]),
    game("rubinstein","Lôi hậu khỏi hàng thủ","Rotlewi – Rubinstein · 1907",
      "https://eloleague.in/games/rotlewi-vs-rubinstein-1907",
      "Khi hậu bị tấn công, đừng vội rút. Hãy kiểm tra xem đối thủ có thời gian bắt nó không.",
      "d2d4 d7d5 g1f3 e7e6 e2e3 c7c5 c2c4 b8c6 b1c3 g8f6 d4c5 f8c5 a2a3 a7a6 b2b4 c5d6 c1b2 e8g8 d1d2 d8e7 f1d3 d5c4 d3c4 b7b5 c4d3 f8d8 d2e2 c8b7 e1g1 c6e5 f3e5 d6e5 f2f4 e5c7 e3e4 a8c8 e4e5 c7b6 g1h1 f6g4 d3e4 e7h4 g2g3 c8c3 g3h4 d8d2 e2d2 b7e4 d2g2 c3h3",true,[
        [22, 23, "Cầm Đen. Dùng lần lượt hai xe để phá mã c3 rồi kéo hậu trắng khỏi e2.", "Xe c8 đi trước. Sau khi tốt trắng lấy hậu, xe còn lại xâm nhập hàng hai.", "Xe d2 tấn công hậu e2. Nếu hậu bắt xe, tượng b7 có thể bắt tượng e4 kèm chiếu và mở đường tới h1."],
        [24, 25, "Chiếu bằng tượng rồi chuyển xe ngang để siết vua trắng.", "Sau khi hậu trắng về g2, đưa xe c3 tới cùng cột với vua.", "Xe h3 đe dọa bắt h2. Hậu g2 bị ghim trên đường chéo e4–h1, nên không thể tùy ý rời vị trí."]
      ]),
    game("anderssen","Mở hai đường chiếu","Anderssen – Dufresne · 1852",
      "https://chessflow.art/games/anderssen-vs-dufresne-the-evergreen-game-1852",
      "Tìm hai đường đi qua cùng một ô. Một quân rời ô ấy có thể vừa chiếu vừa mở đường cho xe.",
      "e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 b2b4 c5b4 c2c3 b4a5 d2d4 e5d4 e1g1 d4d3 d1b3 d8f6 e4e5 f6g6 f1e1 g8e7 c1a3 b7b5 b3b5 a8b8 b5a4 a5b6 b1d2 c8b7 d2e4 g6f5 c4d3 f5h5 e4f6 g7f6 e5f6 h8g8 a1d1 h5f3 e1e7 c6e7 a4d7 e8d7 d3f5 d7e8 f5d7 e8f8 a3e7",false,[
        [17, 19, "Thí mã kèm chiếu, bắt lại bằng tốt rồi đưa xe ở cánh hậu vào cột d.", "Mã e4 nhảy tới f6. Đưa xe a1 tới sau tượng d3.", "Xe d1 bị tượng d3 che. Khi vua đen tới d7, tượng có thể rời đi với nhịp chiếu, mở luôn đường cho xe."],
        [20, 24, "Thí xe rồi thí hậu để kéo vua đến d7. Kết thúc bằng hai tượng.", "Xe e1 lấy mã e7. Sau nước hậu bắt tốt d7, dùng tượng d3 chiếu đôi ở f5.", "Tượng đi f5 mở đường cho xe d1 cùng chiếu. Tượng ấy lại tới d7 và tượng a3 kết thúc ở e7. Thử xem lại khoảnh khắc cả hai đường cùng mở."]
      ]),
    game("fischer","Đổi hậu lấy thế chủ động","D. Byrne – Fischer · 1956",
      "https://getchess.com/games/byrne-fischer-1956/",
      "Tính tới khi hết nước chiếu rồi mới đếm quân. Nếu đối thủ bắt hậu, em còn những nước nào buộc họ phải đáp?",
      "g1f3 g8f6 c2c4 g7g6 b1c3 f8g7 d2d4 e8g8 c1f4 d7d5 d1b3 d5c4 b3c4 c7c6 e2e4 b8d7 a1d1 d7b6 c4c5 c8g4 f4g5 b6a4 c5a3 a4c3 b2c3 f6e4 g5e7 d8b6 f1c4 e4c3 e7c5 f8e8 e1f1 g4e6 c5b6 e6c4 f1g1 c3e2 g1f1 e2d4 f1g1 d4e2 g1f1 e2c3 f1g1 a7b6 a3b4 a8a4 b4b6 c3d1",true,[
        [17, 20, "Tạm bỏ hậu, dùng tượng chiếu rồi cho mã nhảy hai lần để lấy tốt d4.", "Tượng g4 về e6, sẵn sàng bắt c4. Mã c3 đi qua e2 rồi quay về trung tâm.", "Mã vừa rời e2, tượng c4 mở đường chiếu tới f1. Đó là lý do mã có thể lấy tốt dù không trực tiếp chiếu vua."],
        [21, 23, "Dùng lại nhịp chiếu của mã, mở đường tượng rồi lấy lại tượng đã bắt hậu.", "Mã trở về e2 rồi c3. Khi vua về g1, tìm tốt đen có thể bắt trên b6.", "Tốt a7 lấy tượng b6. Mã c3 còn tấn công xe d1, nên dừng tính ngay lúc mất hậu sẽ đánh giá thiếu cả chuỗi."]
      ]),
    game("botvinnik","Đánh lạc hướng hậu","Botvinnik – Capablanca · 1938",
      "https://historicchessgames.com/games/avro-1938-botvinnik-capablanca-1/",
      "Một tốt ở hàng sáu có thể đáng giá hơn cả quân nhẹ nếu em đẩy được nó thêm một bước. Xác định ai đang chặn đường.",
      "d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 e2e3 d7d5 a2a3 b4c3 b2c3 c7c5 c4d5 e6d5 f1d3 e8g8 g1e2 b7b6 e1g1 c8a6 d3a6 b8a6 c1b2 d8d7 a3a4 f8e8 d1d3 c5c4 d3c2 a6b8 a1e1 b8c6 e2g3 c6a5 f2f3 a5b3 e3e4 d7a4 e4e5 f6d7 c2f2 g7g6 f3f4 f7f5 e5f6 d7f6 f4f5 e8e1 f1e1 a8e8 e1e6 e8e6 f5e6 g8g7 f2f4 a4e8 f4e5 e8e7 b2a3 e7a3 g3h5 g6h5 e5g5 g7f8 g5f6 f8g8 e6e7",false,[
        [30, 31, "Nhử hậu khỏi e7 rồi chiếu bằng mã để kéo tốt g6 khỏi cột g.", "Tượng b2 đi tới a3 trên đường chéo đến e7. Mã có ô chiếu ở h5.", "Hậu đã xa tốt e6. Nếu tốt g6 bắt mã, hậu trắng có thể chiếu trên cột g trước khi lấy mã f6."],
        [32, 34, "Dùng hai nước hậu chiếu rồi đưa tốt thông tới sát đích.", "Bắt đầu từ g5, nhắm vào mã f6. Đừng quên mục tiêu ở cột e.", "Tốt e7 còn một bước tới e8. Ván chưa kết thúc, Đen vẫn có thể chiếu từ c1. Hãy tính nơi trú cho vua trước khi phong cấp."]
      ]),
    game("kasparov","Săn vua qua hai cánh","Kasparov – Topalov · 1999",
      "https://chessyo.com/news/kasparov-topalov-1999-kasparovs-immortal",
      "Bài cuối. Trước khi chạm quân, hãy tính cả đường chạy của vua đen nếu nó dám bắt mã a5. Quân nào sẽ tiếp sức cho hậu?",
      "e2e4 d7d6 d2d4 g8f6 b1c3 g7g6 c1e3 f8g7 d1d2 c7c6 f2f3 b7b5 g1e2 b8d7 e3h6 g7h6 d2h6 c8b7 a2a3 e7e5 e1c1 d8e7 c1b1 a7a6 e2c1 e8c8 c1b3 e5d4 d1d4 c6c5 d4d1 d7b6 g2g3 c8b8 b3a5 b7a8 f1h3 d6d5 h6f4 b8a7 h1e1 d5d4 c3d5 b6d5 e4d5 e7d6 d1d4 c5d4 e1e7 a7b6 f4d4 b6a5 b2b4 a5a4 d4c3",false,[
        [22, 25, "Dùng mã phá trung tâm, tái chiếm bằng tốt rồi lần lượt huy động hai xe.", "Mã c3 tới d5. Sau khi tốt e4 bắt lại và hậu đen tới d6, mở cột d bằng một lần thí xe.", "Xe e7 chiếu ngang. Tốt c5 đã bị kéo sang d4 nên không còn chặn đường chéo d4–b6 của hậu."],
        [26, 28, "Đưa hậu vào bằng nước chiếu. Khi vua lấy mã a5, chiếu bằng tốt rồi tìm nước hậu yên lặng đe dọa chiếu hết.", "Sau khi hậu lấy d4, đẩy tốt b hai ô. Tìm ô vừa giữ b4 vừa nhìn đường chéo tới h8.", "Hậu c3 giữ b4 và nhắm h8. Nếu Đen bỏ lượt phòng thủ, hậu có thể chiếu hết ở b3. Ván gốc còn tiếp, đây là điểm dừng để em tự tính."]
      ]),
  ];
})();
