// Các thế nghiên cứu dùng biến mẫu. Các bài "chiếu liên tiếp" do bộ dựng giải.
(() => {
  const R=OliRules;
  function study(id,title,author,intro,fen,tasks,source='https://www.arves.org/arves/index.php/en/endgamestudies/instructive-studies'){
    const exercises=tasks.map(([prefix,line,prompt,hint,why])=>{
      const initial=R.read((prefix.startsWith('/')?prefix.slice(1):fen)+' w - - 0 1');
      let p=initial;
      if(prefix&&!prefix.startsWith('/'))for(const m of prefix.split(' ')){
        if(!R.legal(p).includes(m))throw Error(id+' · '+m);
        p=R.move(p,m);
      }
      return {fen:R.fen(p),lines:[line.split(' ')],prompt,hint,why};
    });
    return {id,title,author,intro,source,tasks:exercises};
  }
  const lasker='d8h8 e4f5 h8h4 f5g4 f2g2 f4g5 g2g3 g4f5 h4h8 f5g6 h8f8 g6e4 f8e8';
  const mitro='b5b6 a7a8 g6g7 h2h1q g7g8q d6b8 a6a7 e5c6 d5c6';
  const twin='c7c8q g2g1q c8e6 e4f4 e6f6 f4g4 g6g7 g4h5';
  globalThis.OliGrand = [
    study('gm-rinck','Giam hậu bằng mã và xe','Henri Rinck · 1903',
      'Đừng so giá quân ngay. Tìm ô hậu có thể chạy tới rồi kiểm tra xem mã có đòn đôi ở đó không.',
      '4k3/2R5/6p1/1pK1p1q1/8/2N3P1/3P4/8',[
        ['','c3e4 g5h6 c7h7 h6h7 e4f6','Ép hậu về h6 rồi mời hậu lấy xe để tạo đòn đôi.','Mã e4 tấn công hậu và chờ nhảy tới f6.','Mã f6 vừa chiếu vua e8 vừa đánh hậu h7. Nếu hậu từ g5 chọn g4, chính ô f6 cũng tạo đòn đôi.'],
        ['','c3e4 g5h6 c7h7 h6f8 e4d6 e8d8 h7h8 f8h8 d6f7 d8e7 f7h8','Lần này hậu chạy về f8 kèm chiếu. Chắn bằng mã rồi tiếp tục săn hậu.','Chặn đường f8–c5 ở d6 bằng một nước chiếu ngược. Sau đó dụ hậu sang h8.','Mã d6 chặn đường chéo và chiếu vua e8. Xe h8 kéo hậu tới ô mà mã f7 có thể bắt sau một nhịp chiếu.']
      ]),
    study('gm-dvizov','Khi phong hậu lại hòa','Evgeny Dvizov',
      'Hậu và xe đều kiểm soát cột. Khi cần chừa cho vua đối phương một lối đi, hãy so sánh các đường chéo.',
      '5rkB/5p1R/5pP1/5K2/8/8/8/8',[
        ['','h7g7 g8h8 g7h7 h8g8 g6g7 g8h7 g7f8r','Dụ vua lấy tượng rồi lấy xe. Bắt xe đen và phong quân sao cho Đen còn nước đi.','Di chuyển xe hai lần bằng nước chiếu. Quân mới cần để ngỏ h6.','Xe f8 cho phép vua tới h6. Hậu f8 khống chế cả h6, làm Đen hòa bí vì cả hai tốt đều bị chặn.'],
        ['h7g7 g8h8 g7h7 h8g8','g6g7 f8a8 h7h8 g8g7 h8a8','Nếu xe đen chạy sang a8, làm sao chiếm nó với nhịp chiếu?','Đẩy tốt trước. Hãy dùng xe của mình chiếu ngang qua vua.','Xe h8 được tốt g7 bảo vệ. Vua rời g8 để bắt tốt và để lộ xe a8 ở phía sau.']
      ]),
    study('gm-pogo','Tránh chiếu liên tục','Ernst Pogosyants',
      'Tốt b7 chỉ còn một bước nhưng nếu phong ngay, xe có thể chiếu ngang rồi chiếu dọc. Dùng tượng mua thời gian cho vua.',
      '8/1P6/8/2p5/K7/5B1k/8/6r1',[
        ['','f3e4 g1g8 e4f5 h3h4 f5c8 g8g1 c8e6','Dùng tượng che ô b1, sau đó chiếu và chắn đường xe đến b8. Kết thúc trên e6.','Qua e4 rồi f5, nhìn tiếp đường chéo dẫn tới c8.','Tượng e4 canh b1. Tượng c8 chặn xe g8. Khi xe quay về g1, tượng e6 đã sẵn sàng chắn ở a2.'],
        ['f3e4 g1g8 e4f5 h3h4 f5c8 g8g1 c8e6 g1a1','e6a2 a1a2 a4b3 a2a1 b3c2 a1a2 c2c3 a2a3 c3c4 a3a4 c4c5','Chắn chiếu bằng tượng, buộc xe tránh vua rồi đưa vua tới bắt tốt c5.','Đi qua b3, c2 và tiến dọc cột c.','Vua tránh cột b để xe không thể vừa chiếu vừa ghim quân sắp phong. Sau khi dọn tốt c5, vua có thể quay lại b2.']
      ]),
    study('gm-lasker','Thắng bằng một nhịp chờ','Emanuel Lasker · 1925',
      'Để thắng tàn cuộc tốt, Trắng muốn đổi cả xe lấy tượng và tốt d5. Nếu đổi sớm một nhịp, vua đen có thể kịp quay lại.',
      '3R4/8/8/3p4/3Pbk2/8/5K2/8',[
        ['',lasker,'Dùng xe ghim tượng để đưa vua lên g3, sau đó đuổi tượng trở lại e4 và đặt xe lên e8.','Từ h8 xuống h4, đưa vua qua g2. Khi vua tới g3, xe vòng qua h8 và f8.','Xe e8 tấn công tượng e4. Khi vua đen rời g5 để bảo vệ trung tâm, vua trắng có thể tiến vào f4.'],
        [lasker+' g5f6 g3f4 e4g2 e8a8 f6f7 f4e5 g2e4 a8a7 f7e8 e5e6 e8d8 e6d6 d8c8 a7a8 c8b7','a8g8 e4f3 g8g3 f3e4 g3c3 e4g2 c3c5 g2f3 c5d5 f3d5 d6d5','Xe trắng cần vòng qua cột g rồi cột c. Chọn lúc lấy tốt d5 để thắng tàn cuộc tốt.','Đi g8, g3, c3 rồi c5. Hãy nhìn ô của tượng khi xe lấy d5.','Tượng phải bắt xe từ f3. Vua trắng bắt lại ở d5 và vua đen còn ở b7. Nếu xe đi a5 ngay, vua đen có thời gian về c8.']
      ]),
    study('gm-song-sinh','Hai thế cờ song sinh','Rainer Staudte và Michael Schlosser · 2024',
      'Chỉ một quân tốt đen đổi cột. Tính xem hậu mới của Đen có thể chiếu từ đâu trước khi quyết định phong quân thứ hai.',
      '8/2P5/6P1/8/1K2k3/8/6p1/8',[
        ['',twin+' f6f7 h5h6 g7g8n h6g5 f7g7','Hai bên cùng phong hậu. Đưa vua đen sang h6, phong quân kèm chiếu rồi chiếu tiếp trên g7.','Hậu trắng đi qua e6 và f6. Đẩy tốt g7 rồi chiếu ở f7. Quân gì từ g8 chiếu được h6?','Mã g8 chiếu vua h6. Nhịp chiếu này giữ quyền đi trước khi hậu đen kịp phản công.'],
        ['/8/2P5/6P1/8/1K2k3/8/3p4/8',twin.replace('g2g1q','d2d1q')+' f6e5 h5h6 g7g8r','Tốt đen ở d2. Lặp lại kế hoạch nhưng đổi ô chiếu thứ ba và phong một quân đi thẳng để tránh bẫy hòa.','Lần này chiếu ở e5. Đừng dùng quân mới khống chế đường chéo g8–h7.','Xe g8 chừa ô h7. Nếu chọn hậu, Đen có thể chiếu ở a4 để tìm cơ hội chiếu liên tục hoặc hòa bí.']
      ],'https://www.arves.org/arves/index.php/en/awards/awards-replayable/1719-chess-artistry-adventure-2024'),
    study('gm-mitro','Thí hậu để sống sót','Leopold Mitrofanov · 1967, biến hiệu chỉnh',
      'Trắng có ba tốt gần đích. Mục tiêu là phá chuỗi chiếu của hậu đen để một trong ba tốt kịp phong cấp.',
      '8/k7/P2b2P1/KP1Pn2P/8/8/7p/4n3',[
        ['',mitro,'Chiếu đẩy vua vào góc, phong hậu rồi lấy mã vừa chiếu trên c6.','Đẩy b6 trước, chạy tốt g và ép tượng về b8. Bây giờ tốt a có thể tiến.','Tốt d5 bắt mã trên c6. Ba tốt a7, b6, c6 đều ở gần đích nhưng hậu đen sắp chiếu dọc hàng năm.'],
        [mitro+' h1h5','g8g5 h5g5 a5a6 g5a5 a6a5 b8a7 c6c7 a8b7 b6a7','Chắn chiếu bằng hậu. Vượt qua hai nước chiếu kế rồi tạo cặp tốt cách đích một ô.','Chặn ở g5, thoát qua a6 rồi quay lại a5. Trước khi bắt tượng, hãy đẩy tốt c.','Sau khi hậu rời h5 tới g5, vua có đường chạy lên a6. Đến cuối biến, nếu vua đen bắt tốt a7 thì tốt c7 phong hậu.']
      ],'https://john1hsu.github.io/chess-graph/articles/deflection.html'),

    {id:'gm-tuong',title:'Tượng đổi đường chéo',
      intro:'Mỗi nước đều phải chiếu. Khi hậu giữ hai ô cạnh vua, tượng có thể lùi rồi quay lại trên đường chéo khác.',
      tasks:[
        {fen:'2n3k1/8/8/2K2Q2/8/8/2Bp4/8 w - - 0 1',checksOnly:true,mateIn:5,
          prompt:'Chiếu hết trong 5 nước. Mọi nước của em đều phải chiếu.',
          hint:'Thử đưa tượng từ c2 sang b3 để ép vua xuống g7.',
          why:'Tượng quay về c2 để đuổi vua lên h8. Hậu khóa g7, tượng trở lại b3 và kết thúc trên đường chéo b3–g8.'},
        {fen:'7k/p6n/1Q6/5K2/8/8/4B3/8 w - - 0 1',checksOnly:true,mateIn:5,
          prompt:'Chiếu hết trong 5 nước. Mọi nước của em đều phải chiếu.',
          hint:'Chiếu trên đường chéo a1–h8. Tìm cách đưa tượng tới c4.',
          why:'Tượng c4 giữ đường chéo tới g8. Khi hậu tiến sát vua ở biên, vua trắng giữ g6 để hậu kết thúc an toàn.'},
      ]},
    {id:'gm-ma',title:'Đổi vai giữa hậu và mã',
      intro:'Đừng chặn các ô nhảy của mã bằng chính hậu của mình. Hãy tìm ô vua không thể bắt hậu vì mã đang bảo vệ.',
      tasks:[
        {fen:'5r2/p3Q3/6k1/8/p7/7K/6N1/8 w - - 0 1',checksOnly:true,mateIn:5,
          prompt:'Chiếu hết trong 5 nước. Mọi nước của em đều phải chiếu.',
          hint:'Bắt đầu bằng mã h4. Đừng bỏ qua xe ở f8.',
          why:'Mã đẩy vua đi rồi tham gia lần nữa từ g6. Hậu f7 bảo vệ g6 và giữ cả g7 lẫn g8.'},
        {fen:'8/4q3/3P4/8/3N4/8/8/3nk2K b - - 0 1',checksOnly:true,mateIn:5,
          prompt:'Chiếu hết trong 5 nước. Mọi nước của em đều phải chiếu.',
          hint:'Đưa mã đen từ d1 tới f2 để chiếu. Hậu đen cần vào qua g5.',
          why:'Mã f2 khống chế h1 và h3. Hậu có thể vòng qua cột h trong khi vua trắng bị hạn chế.'},
      ]},
    {id:'gm-xe',title:'Đổi vai giữa các hàng',
      intro:'Hãy hình dung ranh giới của vua sau mỗi lần chiếu. Nếu vua bước qua hàng vừa bị khóa, quân còn lại cần đến đâu?',
      tasks:[
        {fen:'5K2/7k/8/n5Rp/8/8/4R3/8 w - - 0 1',checksOnly:true,mateIn:6,
          prompt:'Chiếu hết trong 6 nước. Mọi nước của em đều phải chiếu.',
          hint:'Xe g5 cần đi trước. Dùng cả vua f8 để giữ xe ở cột g.',
          why:'Vua f8 bảo vệ g7 và g8. Một xe dựng vách, xe còn lại chiếu từ bên cạnh. Tốt h5 của Đen hạn chế chính vua đen.'},
        {fen:'8/1N6/rq6/1k4P1/8/8/4K3/8 b - - 0 1',checksOnly:true,mateIn:6,
          prompt:'Chiếu hết trong 6 nước. Mọi nước của em đều phải chiếu.',
          hint:'Chiếu với hậu đen ở e6, sau đó đưa xe a6 tới hàng hai.',
          why:'Hậu và xe liên tiếp đổi vai. Hậu c2 giữ f2 và h2, xe a1 khóa hàng cuối.'},
      ]},
    {id:'gm-chan',title:'Phá quân chắn giữa đường',
      intro:'Khi đối thủ chắn chiếu, cân nhắc bắt quân chắn bằng nước chiếu mới. Đừng để một tốt chen vào làm đứt chuỗi.',
      tasks:[
        {fen:'6R1/3pKQ2/1kN5/8/5r2/4p3/8/8 w - - 0 1',checksOnly:true,mateIn:6,
          prompt:'Chiếu hết trong 6 nước. Mọi nước của em đều phải chiếu.',
          hint:'Mở màn bằng đường chéo f7–b3. Xe cần sang g5 để đón quân chắn.',
          why:'Xe f5 rồi tốt d5 lần lượt chắn chiếu. Sau khi bắt cả hai, xe tới c5 được hậu b5 bảo vệ.'},
        {fen:'8/k7/8/q7/8/4Nr2/4P2K/8 b - - 0 1',checksOnly:true,mateIn:6,
          prompt:'Chiếu hết trong 6 nước. Mọi nước của em đều phải chiếu.',
          hint:'Đưa hậu đen từ a5 đến e5. Khi vua lùi, dùng xe ở cột f tiếp sức.',
          why:'Mã trắng trên e3 cản các đường ngang. Khi hậu và xe chiếm hai hàng liền nhau, hãy xem quân nào đang giữ đường chạy của vua.'},
      ]},
    {id:'gm-toc-do',title:'Đánh nhanh hơn tốt thông',
      intro:'Đối thủ chỉ cần một lượt để phong hậu. Trước khi bắt tốt, hãy tính xem có thể khép lưới ngay bên kia bàn cờ không.',
      tasks:[
        {fen:'7Q/3k4/8/4p3/6R1/1p2K3/p6N/8 w - - 0 1',checksOnly:true,mateIn:6,
          prompt:'Chiếu hết trong 6 nước. Mọi nước của em đều phải chiếu.',
          hint:'Tốt a2 sắp phong. Hãy đưa hậu tới h7 để chiếu rồi kéo xe lên g6.',
          why:'Mỗi nước chiếu đều lấy mất lượt đẩy tốt. Ở biên trái hãy dùng hậu giữ đường lui phía sau xe.'},
        {fen:'1k6/2NP4/8/8/8/8/7K/2rq4 b - - 0 1',checksOnly:true,mateIn:6,
          prompt:'Chiếu hết trong 6 nước. Mọi nước của em đều phải chiếu.',
          hint:'Tốt trắng d7 đã ở sát đích. Có thể đưa xe lên c2 để chiếu ngang.',
          why:'Hậu và xe đổi cột ở cánh vua. Chỉ một nước ngừng chiếu cũng có thể cho tốt trắng đủ thời gian phong cấp.'},
      ]},
    {id:'gm-chung-ket',title:'Chung kết bảy nước',
      intro:'Tính trước cả nước chặn bằng mã lẫn đường chạy về trung tâm. Mỗi đề yêu cầu bảy lượt chiếu, kể cả đòn kết thúc.',
      tasks:[
        {fen:'7Q/1k6/4K1Rn/8/1p6/8/8/8 w - - 0 1',checksOnly:true,mateIn:7,
          prompt:'Chiếu hết trong 7 nước. Mọi nước của em đều phải chiếu.',
          hint:'Đưa xe lên g7 rồi bắt mã chắn. Từ h8, hậu có thể sang đầu kia bàn cờ.',
          why:'Hậu chiếu từ a8, b7 và d5. Xe b7 khóa hàng bảy, cho phép hậu b5 chiếu hết dưới sự bảo vệ của xe.'},
        {fen:'8/8/4P3/7r/k3P2R/8/5K2/7q b - - 0 1',checksOnly:true,mateIn:7,
          prompt:'Chiếu hết trong 7 nước. Mọi nước của em đều phải chiếu.',
          hint:'Dùng hậu đen bắt xe h4 để dọn đường. Đẩy vua trắng dần về giữa bàn.',
          why:'Vua bị chiếu hết ở d5 ngay giữa bàn. Xe d3 khống chế cột d. Hậu c3 giữ cột c và e5, còn hai tốt trắng tự chắn e4 và e6.'},
      ]},
  ];
})();
