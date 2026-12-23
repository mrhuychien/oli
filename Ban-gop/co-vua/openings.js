// Các biến mẫu biên soạn cho bài học. Cùng một thế xuất phát có thể có nhiều
// kế hoạch tốt. Mỗi câu nêu đích cụ thể của biến mà học sinh đang tập.
(() => {
  'use strict';
  const R=OliRules;
  function turn(before,solution,prompt,hint,why,traps) {
    const history=before.split(' ');
    const pos=history.reduce((p,m)=>R.move(p,m),R.read());
    return {fen:R.fen(pos),history,from:pos.fullmove,opening:true,
      lines:[solution.split(' ')],prompt,hint,why,traps};
  }
  const lesson=(id,title,intro,...tasks)=>({id:'kc-'+id,title,intro,tasks,event:'Khai cuộc mẫu'});

  // 1.e4 e5 2.Mf3. Các đường đi tách nhánh từ những vị trí chung.
  const open='e2e4 e7e5 g1f3';
  const pair=open+' b8c6';
  const italian=pair+' f1c4';
  const spanish=pair+' f1b5';
  const scotch=pair+' d2d4';
  const four=pair+' b1c3 g8f6';
  const russian=open+' g8f6 f3e5';
  const gambit='d2d4 d7d5 c2c4';
  const london='d2d4 g8f6';
  const french='e2e4 e7e6 d2d4';
  const caro='e2e4 c7c6 d2d4';
  const sicilian='e2e4 c7c5 g1f3 d7d6 d2d4';
  const nordic='e2e4 d7d5 e4d5';
  const pin=open+' d7d6 f1c4';

  globalThis.OliOpenings=[
    lesson('y','Ván Ý · Tượng nhìn xa',
      'Tượng trắng đang nhắm f7. Em thử đổi màu quân rồi tìm ô yếu tương tự bên Trắng.',
      turn(italian,'f8c5',
        'Đưa tượng đen ra nhắm tốt ngay trước ô xuất phát của tượng trắng bên vua.',
        'Tốt f2 chỉ có vua giữ. Từ f8, tìm ô trên hàng 5 nhìn thẳng tới f2 theo đường chéo.',
        'Tượng c5 nhìn qua d4 và e3 tới f2. Hai tượng ở c4 và c5 cùng nhắm vào điểm yếu gần vua đối phương.'),
      turn(italian+' f8c5 c2c3 g8f6','d2d4',
        'Đẩy một tốt trắng để cùng lúc tấn công tượng và tốt đen ở giữa bàn.',
        'Tốt trắng bắt chéo về phía trước. Hai đích c5 và e5 nằm hai bên ô nào ở hàng 4?',
        'Tốt d4 dọa bắt cả c5 lẫn e5. Nếu tốt e5 bắt nó, tốt c3 sẵn sàng bắt lại.'),
      turn(italian+' f8c5 c2c3 g8f6 d2d4 e5d4','c3d4 c5b4 c1d2',
        'Bắt lại bằng tốt, rồi dùng tượng chắn nước chiếu và tấn công lại tượng đang chiếu.',
        'Tốt c3 có thể tới d4. Khi tượng đen chiếu từ b4, nhìn đường b4–c3–d2–e1.',
        'Tốt trở lại d4 và đuổi tượng đen. Khi tượng đen chiếu, tượng trắng ra d2 chặn đường và cũng nhắm lại b4.',
        {f3d4:'Mã cũng bắt được tốt. Hãy dùng tốt để hai tốt trắng đứng cạnh nhau ở giữa bàn.'})
    ),

    lesson('tay-ban-nha','Tây Ban Nha · Đuổi và giữ tượng',
      'Tượng trắng ở b5 đang nhắm mã giữ tốt e5. Đen có thể hỏi xem tượng định lùi hay đổi lấy mã.',
      turn(spanish,'a7a6',
        'Dùng tốt ở mép bàn đuổi tượng trắng trên b5.',
        'Tốt đen đi về phía hàng 1. Tốt ở cột a phải đứng trên hàng nào để bắt được b5?',
        'Tốt a6 nhắm b5. Tượng trắng có thể lùi hoặc đổi lấy mã c6.',
        {a7a5:'Tốt a5 chỉ bắt được b4. Tượng vẫn ở b5.'}),
      turn(spanish+' a7a6','b5a4 g8f6 e1g1',
        'Lùi tượng về mép bàn, vẫn nhắm mã c6. Sau khi mã đen ra, nhập thành gần.',
        'Đường chéo qua b5 và c6 kéo dài tới cột a. Kế tiếp, đưa vua về phía xe h1.',
        'Tượng a4 vẫn nhìn tới c6. Nhập thành đưa vua đến g1 và xe tới f1. Lúc này em cần để ý tốt e4.'),
      turn(spanish+' a7a6 b5a4 g8f6 e1g1 f8e7','f1e1 b7b5 a4b3',
        'Dùng xe giữ tốt e4. Khi Đen đuổi tượng, lùi tượng để nhắm f7.',
        'Cột e đã trống giữa hàng 1 và tốt e4. Từ a4, ô lùi nào cùng đường chéo với f7?',
        'Xe e1 giữ tốt trắng. Tượng b3 đổi mục tiêu, nhìn qua c4, d5 và e6 tới f7.')
    ),

    lesson('scotland','Scotland · Mở giữa bàn',
      'Khi hai tốt chạm nhau ở giữa bàn, hãy nhìn xa thêm một lượt. Nếu em bắt, quân nào sẽ bắt lại?',
      turn(scotch,'e5d4',
        'Đổi tốt giữa bàn bằng cách dùng tốt đen bắt tốt vừa tiến hai ô.',
        'Tốt e5 có thể bắt chéo sang cột d.',
        'Sau khi tốt e5 bắt d4, Trắng có thể dùng mã lấy lại tốt. Hai bên sẽ cùng tranh ô d4.'),
      turn(scotch+' e5d4','f3d4',
        'Lấy lại tốt bằng mã, giữ hậu ở nhà.',
        'Mã f3 có thể nhảy hai cột sang trái và một hàng lên trên.',
        'Mã d4 nhắm c6 và e6. Nếu hậu trắng bắt ở d4, mã c6 có thể bắt hậu ngay.',
        {d1d4:'Hậu sẽ đứng đúng ô mà mã c6 đang canh. Hãy tìm quân nhẹ hơn để bắt.'}),
      turn(scotch+' e5d4 f3d4 c6d4','d1d4 d7d6 b1c3',
        'Đen vừa đổi mã. Bắt lại bằng hậu, rồi đưa mã còn lại ra giữ tốt e4.',
        'Mã từng canh d4 nay đã đứng ngay trên d4. Sau khi bắt nó, tìm ô cho mã b1.',
        'Lần này hậu lấy được mã vì mã đen ở c6 đã rời chỗ. Mã c3 giữ e4. Cùng một ô, hãy đếm lại quân canh sau mỗi lần đổi.')
    ),

    lesson('bon-ma','Bốn mã · Nhìn cả hai bên',
      'Thử đếm các mã đã ra trận. Chúng có thể vừa giữ tốt nhà vừa nhắm vào giữa bàn.',
      turn(pair+' b1c3','g8f6',
        'Đưa mã cuối cùng ra tấn công tốt e4.',
        'So sánh hai ô f6 và h6. Từ ô nào mã nhảy được tới e4?',
        'Mã f6 tấn công e4, còn mã c3 của Trắng bảo vệ e4. Trên cột c và f giờ có cả bốn mã.'),
      turn(four,'f1b5',
        'Dùng tượng tấn công mã đang bảo vệ tốt e5.',
        'Tìm mã đen trên cột c. Tượng trắng ở f1 đi đến ô nào thì nhìn thẳng vào mã ấy?',
        'Tượng b5 nhắm mã c6. Mã này đang giữ e5. Nếu đổi quân, Đen có thể dùng tốt b7 hoặc d7 bắt lại.'),
      turn(four+' f1b5 f8b4 e1g1 e8g8','d2d3 d7d6 c1g5',
        'Dùng tốt giữ e4, rồi đưa tượng còn ở nhà ra ghim mã vào hậu đen.',
        'Tốt ở cột d tiến một ô sẽ mở đường cho tượng c1. Nhìn đường chéo nối mã f6 và hậu d8.',
        'Tốt d3 giữ e4. Tượng g5 nhìn tới hậu d8 qua mã f6 và ô e7. Mã vẫn có thể đi, nhưng khi ấy hậu sẽ bị nhắm tới.')
    ),

    lesson('nga','Phòng thủ Nga · Đừng vội bắt chước',
      'Khi đối thủ bắt một tốt, hãy kiểm tra đường tới vua trước khi bắt lại ở bên kia.',
      turn(open,'g8f6',
        'Mã trắng nhắm e5. Đưa mã bên vua đen ra tấn công lại tốt trắng ở giữa.',
        'Từ g8, tìm ô mã có thể nhảy tiếp tới e4.',
        'Mã f6 tấn công e4. Hai mã cùng nhắm tốt giữa bàn, nhưng hai bên đi trước sau khác nhau.'),
      turn(russian,'d7d6 e5f3 f6e4',
        'Đuổi mã trắng bằng tốt cột d. Khi mã lùi, dùng mã đen lấy lại một tốt ở giữa.',
        'Tiến tốt một ô để nó bắt được e5. Đợi mã trắng lùi rồi nhìn tới e4.',
        'Tốt d6 đuổi mã e5 trước. Khi mã trắng đã lùi về f3, nó không còn ở giữa cột e để nhảy đi mở đường chiếu.',
        {f6e4:'Hãy nhìn cột e. Nếu hai mã đều đứng trước hai vua, hậu trắng có thể xuất hiện ở e2. Đuổi mã trắng trước nhé.'}),
      turn(russian+' f6e4','d1e2 e4f6 e5c6',
        'Đen bắt quá sớm. Đưa hậu lên một ô để nhắm mã đen, rồi nhảy mã mở đường chiếu và dọa hậu.',
        'Đặt hậu cùng cột với vua đen. Khi mã đen lùi, mã e5 có thể nhảy tới c6.',
        'Mã trắng ra c6 nhắm hậu d8. Cột e trống nên hậu trắng chiếu vua. Đen phải đỡ chiếu, chưa thể chỉ lo cứu hậu.')
    ),

    lesson('gambit-hau','Gambit Hậu · Món quà cột c',
      'Trắng mời Đen lấy tốt c4. Em thử cả hai cách, giữ chắc giữa bàn hoặc nhận tốt rồi tìm đường đưa quân ra.',
      turn(gambit,'e7e6',
        'Giữ tốt d5 bằng tốt trước vua, mở đường cho tượng f8.',
        'Tốt đen ở e7 cần tiến vừa đủ để bắt chéo về d5.',
        'Tốt e6 bảo vệ d5 và nhường ô e7 cho tượng. Tượng c8 lúc này lại bị tốt e6 chặn đường về phía f5.'),
      turn(gambit+' d5c4','e2e3 g8f6 f1c4',
        'Đẩy tốt trước vua một ô. Sau khi mã đen ra, dùng tượng lấy lại tốt.',
        'Tượng f1 cần đi qua e2 và d3 để đến c4.',
        'Tốt e3 giữ d4 và mở đường cho tượng. Tượng ra c4 vừa bắt tốt vừa nhắm vào f7.'),
      turn(gambit+' d5c4 e2e3 b7b5','a2a4 c7c6 a4b5 c6b5 d1f3',
        'Dùng tốt biên đánh tốt b5. Đổi tốt ở b5, rồi đưa hậu ra hàng 3 nhắm xe ở góc.',
        'Tốt a cần tiến hai ô. Sau hai lần bắt ở b5, nhìn đường chéo từ xe a8 đến f3.',
        'Tốt b7 và c6 đều rời đường chéo. Hậu f3 nhìn thẳng tới xe a8. Giữ một tốt bằng quá nhiều nước tốt có thể làm lộ xe.')
    ),

    lesson('london','London · Tam giác tốt',
      'Đưa tượng ra ngoài trước khi các tốt đứng thành tam giác. Như thế em giữ được giữa bàn mà tượng vẫn có đường đi.',
      turn(london,'c1f4',
        'Đưa tượng c1 ra hàng 4 để canh ô e5.',
        'Lần theo đường chéo c1–d2–e3 rồi tiến thêm một ô.',
        'Tượng f4 nhìn vào e5. Bây giờ em có thể đẩy tốt e3 mà không nhốt tượng ở c1.'),
      turn(london+' c1f4 d7d5','e2e3 c7c5 c2c3',
        'Dùng tốt trước vua giữ d4. Khi Đen tấn công, thêm một tốt bên kia để tạo tam giác.',
        'Đỉnh là d4. Hai chân tam giác cùng ở hàng 3 và đều có thể bắt chéo về d4.',
        'Tốt c3 và e3 cùng bảo vệ d4. Nếu Đen đổi tốt ở d4, em có hai tốt có thể bắt lại.'),
      turn(london+' c1f4 d7d5 e2e3 c7c5 c2c3 b8c6','b1d2 c8f5 g1f3',
        'Đưa mã b1 ra canh e4, rồi đưa mã g1 ra bảo vệ đỉnh tam giác.',
        'Tốt c3 chiếm một ô quen thuộc của mã b1. Tìm ô còn trống ngay trước hậu trắng.',
        'Mã d2 canh e4. Mã f3 giữ d4. Hai mã vẫn hướng vào giữa dù tốt c3 đã chiếm chỗ của một mã.')
    ),

    lesson('phap','Phòng thủ Pháp · Đánh chân chuỗi tốt',
      'Hai tốt đứng chéo nhau có thể giúp nhau. Để làm yếu tốt đi trước, thử tấn công tốt đang bảo vệ nó.',
      turn(french,'d7d5',
        'Đưa tốt trước hậu ra giữa để tấn công e4 và được tốt e6 giữ.',
        'Tốt đen ở d7 có thể bước hai ô trong lượt đầu của nó.',
        'Tốt d5 tấn công e4. Nếu Trắng dùng tốt e4 bắt d5, tốt e6 có thể bắt lại.'),
      turn(french+' d7d5','e4e5',
        'Đưa tốt bị tấn công tiến lên, để tốt d4 giữ nó từ phía sau.',
        'Tốt ở d4 có thể bảo vệ hai ô ở hàng 5. Hãy đi thẳng bằng tốt e.',
        'Tốt e5 được tốt d4 giữ. Nó khống chế f6, một ô mã đen thường muốn đến.'),
      turn(french+' d7d5 e4e5','c7c5 c2c3 b8c6 g1f3 d8b6',
        'Dùng tốt c rồi mã b8 cùng đánh d4. Cuối cùng đưa hậu ra cột b nhắm tốt b2.',
        'Tiến tốt c hai ô, đưa mã ra sau tốt ấy. Tìm ô cho hậu vừa giữ c5 vừa nhìn xuống b2.',
        'Tốt c5 và mã c6 cùng nhắm d4. Hậu b6 bảo vệ c5 và nhắm thêm b2. Trắng phải nhìn cả hai phía.')
    ),

    lesson('caro-kann','Caro-Kann · Mở lối cho tượng',
      'Lần này Đen dùng tốt c6 giúp tốt d5. Hãy xem tượng c8 có thể đi đâu khi tốt e7 chưa tiến.',
      turn(caro,'d7d5',
        'Chiếm một ô giữa bằng tốt để nó được tốt c6 giữ và có thể bắt e4.',
        'Nhìn hai ô mà tốt c6 bảo vệ. Ô nào nằm trên cột d?',
        'Tốt d5 được tốt c6 giữ. Tượng c8 vẫn có đường chéo dài qua d7 và e6.'),
      turn(caro+' d7d5 e4e5','c8f5',
        'Tượng bên hậu của Đen cần ra hàng 5 để kiểm soát e4. Em đưa tượng tới đâu?',
        'Từ c8, đi qua d7 và e6. Dừng trước khi tượng tới hàng 4.',
        'Tượng f5 canh e4. Nếu tốt e7 tiến một ô sau đó, tượng đã ở ngoài hàng rào tốt.'),
      turn(caro+' d7d5 b1c3','d5e4 c3e4 c8f5',
        'Đổi tốt ở e4, rồi dùng tượng vừa ra trận đuổi mã trắng trên ô đó.',
        'Dùng tốt d5 bắt trước. Sau khi mã bắt lại, nhớ ô mà tượng c8 có thể dùng để canh e4.',
        'Cũng là ô f5, nhưng giờ tượng tấn công một mã thật. Nếu mã chạy, Đen có thời gian đưa thêm quân vào trận.')
    ),

    lesson('sicilia','Sicilia · Đổi tốt ở giữa',
      'Một tốt ở cột c có thể đổi lấy tốt giữa bàn. Hãy tính xem sau lần đổi, mã nào sẽ nhảy ra.',
      turn(sicilian,'c5d4',
        'Dùng tốt ngoài trung tâm để lấy tốt vừa tới d4.',
        'Tốt c5 đi chéo khi bắt quân. Nhìn sang cột d ở hàng 4.',
        'Tốt đen c5 đổi lấy tốt d4. Đen còn hai tốt ở cột d và e, còn Trắng có thể đưa mã vào giữa.'),
      turn(sicilian+' c5d4','f3d4 g8f6 b1c3',
        'Lấy lại tốt bằng mã. Khi mã đen nhắm e4, đưa mã còn lại ra hàng 3 để giữ e4.',
        'Mã f3 có thể bắt d4. Trong các ô hàng 3 mà mã b1 nhảy tới, ô nào canh e4?',
        'Hai mã d4 và c3 cùng hoạt động ở trung tâm. Mã c3 bảo vệ tốt e4 khi mã đen đang nhắm tới.'),
      turn(sicilian+' c5d4 f3d4 g8f6 b1c3','a7a6 c1e3 e7e5',
        'Dùng tốt biên ngăn mã trắng đến b5. Khi Trắng đưa tượng ra, dùng tốt trước vua đuổi mã d4.',
        'Tốt a cần đứng ở hàng 6 để canh b5. Tốt e cần tiến hai ô để tấn công d4.',
        'Tốt a6 canh b5, ô mà cả hai mã trắng đều có thể nhảy tới. Tốt e5 đuổi mã d4 nhưng cũng khiến ô d5 khó được tốt đen bảo vệ.')
    ),

    lesson('bac-au','Scandinavia · Ra quân có đích',
      'Khi hậu đối thủ ra sớm, tìm cách đưa quân mới ra mà vẫn đuổi được hậu. Đối thủ sẽ phải dành lượt để giữ hậu.',
      turn(nordic,'d8d5',
        'Đen vừa mất tốt trước hậu. Lấy lại ngay bằng quân đi dọc cột d.',
        'Cột d đã trống từ d8 đến sát tốt trắng. Hãy xem quân đứng ở d8.',
        'Hậu d5 lấy lại tốt. Nhưng hậu đứng giữa bàn, Trắng có thể vừa ra mã vừa tấn công hậu.'),
      turn(nordic+' d8d5','b1c3',
        'Đưa mã ra để đuổi hậu đen và giữ ô e4.',
        'Nhìn mã bên hậu. Mã có thể nhảy đến một ô ở cột c rồi từ đó nhắm d5.',
        'Mã c3 tấn công d5 và canh e4. Trắng chỉ đi một lượt mà làm được hai việc.'),
      turn(nordic+' d8d5 b1c3 d5a5','d2d4 g8f6 g1f3',
        'Đưa tốt trước hậu chiếm giữa bàn, rồi dùng mã còn ở nhà bảo vệ tốt ấy.',
        'Tốt d2 đi hai ô. Khi mã đen ra, em tìm ô cho mã g1 vừa dọn đường nhập thành vừa giữ d4.',
        'Mã f3 bảo vệ d4. Hãy nhìn lại đường a5–b4–c3–d2–e1. Khi tốt d2 rời chỗ, mã c3 bị ghim vào vua.')
    ),

    lesson('bay-legal','Bẫy Légal · Nếu đối thủ tham hậu',
      'Mã có thể che cho hậu. Nếu mã nhảy đi, em phải tính cả lúc đối phương lấy mã và lúc họ lấy hậu.',
      turn(pin,'c8g4',
        'Đưa tượng đen ra ghim mã trắng vào hậu.',
        'Nhìn đường chéo từ d1 qua e2 và mã f3. Tượng c8 có thể tới ô ngay sau mã.',
        'Tượng g4 nhắm mã f3 và hậu d1 phía sau. Mã vẫn đi được vì phía sau là hậu, không phải vua.'),
      turn(pin+' c8g4 b1c3 g7g6','f3e5 d6e5 d1g4',
        'Dùng mã đang bị ghim bắt tốt giữa bàn. Nếu tốt đen bắt mã, dùng hậu lấy tượng.',
        'Mã f3 bắt e5. Khi tốt d6 lấy lại, đường từ hậu trắng tới g4 đã mở.',
        'Hậu lấy được tượng g4. Trắng đổi một mã lấy một tượng và một tốt. Nhớ tính nước bắt lại trước khi rời chỗ.'),
      {...turn(pin+' c8g4 b1c3 g7g6 f3e5 g4d1','c4f7 e8e7 c3d5',
        'Đen lại chọn bắt hậu. Chiếu bằng tượng, rồi chiếu hết bằng mã chưa vào giữa.',
        'Tượng c4 có thể bắt f7 vì đã được mã e5 che chở. Vua chạy lên e7, mã c3 cần nhảy tới đâu?',
        'Tượng f7 và mã e5 khóa các ô chạy. Mã c3 nhảy đến d5 chiếu hết. Hãy xem lại cả hai cách Đen đáp trước khi thử bẫy này.'),goal:'mate',forced:true}
    )
  ];
})();
