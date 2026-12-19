// Dùng các từ và mẫu âm của sổ tay. Các nút nghe hỗ trợ đọc, không bắt buộc để làm bài.
window.OliStudio.add('phon', [
  {
    id:'gau-va-le',
    title:'Gấu hay quả lê?',
    skill:'Đổi âm đầu b và p, giữ nguyên phần vần',
    base:1,
    story:'Oli vẽ một con gấu (bear) và một quả lê (pear). Hai từ có phần vần giống nhau. Em mím môi rồi đọc thử. Âm p đầu từ pear bật hơi mạnh hơn âm b đầu từ bear.',
    audio:['bear','pear','big','pig','bin','pin'],
    steps:[
      {type:'choice', q:'Chọn thẻ có âm đầu giống bear.', items:['big','pig','pin'],
        hint:'Nhìn chữ cái đầu tiên rồi đọc âm của nó.', why:'Bear và big cùng bắt đầu bằng âm b. Pig và pin bắt đầu bằng âm p.'},
      {type:'multi', q:'Chọn hai từ có âm đầu giống pear.', items:['pig','pin','big','bin'], count:2,
        hint:'Đặt tay trước miệng. Thử bật hơi ra khi đọc âm đầu của pear.', why:'Pig và pin cùng bắt đầu bằng p. Đổi âm đầu thành b, em được big và bin.'},
      {type:'match', q:'Ghép mỗi từ bắt đầu bằng b với từ chỉ đổi âm đầu thành p.', items:[['bear','pear'],['big','pig'],['bin','pin']],
        hint:'Che chữ đầu. So sánh phần còn lại của từng cặp.', why:'Mỗi cặp giữ nguyên vần. Đọc lần lượt bear và pear, big và pig, bin và pin để nghe sự thay đổi ở đầu từ.'}
    ],
    task:'Vẽ gấu và quả lê, ghi từ dưới mỗi hình. Đọc một từ rồi nhờ bạn chỉ đúng hình.',
    check:['Em viết bear dưới hình gấu và pear dưới hình quả lê.','Em đọc hai từ và giữ phần vần giống nhau.']
  },
  {
    id:'tho-cua-meo',
    title:'Câu thơ của mèo',
    skill:'Ghép âm a ngắn và tìm từ cùng vần',
    base:10,
    story:'Mèo cat cần tìm từ gieo vần. Đọc liền ba âm trong c – a – t. Khi tìm bạn cùng vần, em giữ cả âm a ngắn lẫn âm cuối của cat.',
    audio:['cat','hat','bat','cap','map','can'],
    steps:[
      {type:'choice', q:'Giữ c và a của cat, thay t bằng p. Em đọc được từ nào?', items:['cap','cat','map'],
        hint:'Hai chữ đầu vẫn là c và a. Chỉ thay chữ cuối bằng p.', why:'C – a – p ghép thành cap, nghĩa là mũ lưỡi trai. Cap và cat cùng có a ngắn nhưng âm cuối khác nhau.'},
      {type:'multi', q:'Hai từ nào gieo vần với cat?', items:['hat','bat','cap','can'], count:2,
        hint:'Đọc chậm từ âm a đến hết. Tìm các từ kết thúc bằng âm t.', why:'Hat, bat và cat đều có vần at. Cap kết thúc bằng p, còn can kết thúc bằng n.'},
      {type:'order', q:'Xếp ba thẻ chữ để tạo từ chỉ con dơi. Từ này bắt đầu bằng âm b và vần với cat.', items:['b','a','t'],
        hint:'Ghép b với phần còn lại khi che c trong cat.', why:'B – a – t ghép thành bat, con dơi. Em đã thay âm đầu mà vẫn giữ nguyên vần.'}
    ],
    task:'Viết cat, hat, bat và cap thành một hàng. Đọc to rồi gạch chân phần vần giống nhau trong ba từ có cùng vần.',
    check:['Em gạch chân at trong ba từ.','Em đọc rõ âm p cuối từ cap.']
  },
  {
    id:'tau-ba-am',
    title:'Con tàu có mấy âm?',
    skill:'Tách sh, ch và th thành từng đơn vị âm',
    base:16,
    story:'Bến cảng có tàu ship, cửa hàng shop và vỏ sò shell. Ở đầu mỗi từ này, hai chữ sh tạo một âm như tiếng “suỵt”. Trong các thẻ khác, ch như trong chin và th như trong thin cũng là hai chữ ghi một âm.',
    audio:['ship','shop','shell','chin','thin','brush'],
    steps:[
      {type:'order', q:'Ghép thẻ để viết ship. Mỗi thẻ ứng với một âm, đọc liền từ trái sang phải.', items:['sh','i','p'],
        hint:'Giữ sh trên cùng một thẻ. Tiếp đến là âm i ngắn rồi âm cuối.', why:'Ship có bốn chữ cái nhưng chỉ có ba âm. Cụm sh đứng đầu, tiếp theo là i rồi p.'},
      {type:'match', q:'Ghép mỗi từ với cụm chữ ghi âm đầu của nó.', items:[['shell','sh'],['chin','ch'],['thin','th']],
        hint:'Đọc hai chữ đầu như một khối. Chú ý chin và thin có cùng vần in.', why:'Shell mở đầu bằng sh. Chin bắt đầu bằng ch, còn thin bắt đầu bằng th. Hai từ sau khác nhau ngay ở âm đầu.'},
      {type:'choice', q:'Từ nào kết thúc bằng âm giống âm đầu của ship?', items:['brush','chin','shop'],
        hint:'Xem hai chữ cuối của từng từ. Từ nào kết thúc bằng tiếng “suỵt”?', why:'Brush kết thúc bằng sh. Trong shop, sh vẫn đứng đầu. Chin dùng ch nên âm đầu cũng khác.'}
    ],
    task:'Viết ship và brush lên giấy. Khoanh cụm chữ ghi âm “suỵt” ở từng từ, rồi đọc từ đầu đến cuối.',
    check:['Em khoanh cả hai chữ sh cùng lúc.','Em chỉ được sh ở đầu ship và cuối brush.']
  },
  {
    id:'dieu-giay',
    title:'Chiếc diều và chữ e câm',
    skill:'So sánh nguyên âm ngắn với mẫu i_e',
    base:23,
    story:'Oli có bộ đồ nghề kit và chiếc diều kite. Trong kit, i đọc ngắn như trong pig. Trong kite, i đọc như tên chữ I, còn e ở cuối không tạo thêm tiếng. Đọc liền hai từ và nghe âm giữa thay đổi.',
    audio:['kit','kite','pig','bike','nine','pin'],
    steps:[
      {type:'choice', q:'Khi đổi kit thành kite, phần nào thay đổi trong cách đọc?', items:['Nguyên âm ở giữa','Âm k ở đầu','Âm t ở cuối chuyển thành âm e'],
        hint:'Đọc chậm cả hai từ. Chúng đều bắt đầu bằng k và kết thúc bằng âm t.', why:'Kit có âm i ngắn, còn kite có âm /aɪ/. Chữ e cuối kite không tạo thành một âm riêng.'},
      {type:'multi', q:'Chọn hai từ có chữ i đọc như trong kite.', items:['bike','nine','pig','pin'], count:2,
        hint:'Tìm mẫu i, một phụ âm, rồi đến e câm ở cuối.', why:'Bike và nine có mẫu i_e, cùng âm /aɪ/ với kite. Pig và pin có i ngắn như kit.'},
      {type:'match', q:'Ghép mỗi câu với từ còn thiếu theo nghĩa tiếng Việt.', items:[['Xe đạp · I ride my …','bike'],['Diều · I fly my …','kite'],['Số chín · I count to …','nine']],
        hint:'So sánh cả âm đầu và âm cuối của ba từ có chung âm giữa. Trong tiếng Anh, từ chỉ xe đạp bắt đầu bằng b, từ chỉ số chín bắt đầu bằng n.', why:'I ride my bike. I fly my kite. I count to nine. Cả ba từ có cùng nguyên âm, nhưng các phụ âm giúp em nhận ra từng từ.'}
    ],
    task:'Viết kit trên giấy và đặt một thẻ e rời ở cuối. Đọc với thẻ e rồi nhấc thẻ ra và đọc lại.',
    check:['Em đọc kit với i ngắn và kite với âm /aɪ/.','Em giữ âm t ở cuối cả hai từ.']
  },
  {
    id:'hai-kieu-oo',
    title:'Hai giọng của oo',
    skill:'So sánh âm oo trong moon và book',
    base:33,
    story:'Hai nhóm cùng có chữ oo. Ở nhóm moon, môi tròn hơn với âm /uː/. Ở nhóm book, môi thả lỏng hơn với âm /ʊ/. Dùng các cặp mẫu dưới đây khi đọc lời nhắn của Oli.',
    table:[['Từ mẫu','Từ cùng nguyên âm'],['moon','spoon, food, boot'],['book','look, wood, foot']],
    audio:['moon','book','food','wood','boot','foot','spoon','look'],
    steps:[
      {type:'choice', q:'Cặp nào có ba chữ cuối giống hệt nhau nhưng nguyên âm đọc khác nhau?', items:['food và wood','book và look','moon và spoon'],
        hint:'Đọc từng cặp rồi tìm hai từ nằm ở hai hàng khác nhau.', why:'Food có âm /uː/ như moon, còn wood có âm /ʊ/ như book. Cùng viết ood nhưng phần vần đọc khác nhau.'},
      {type:'multi', q:'Oli viết “Look! A book, a boot and a spoon.” Chọn hai từ có âm oo như moon.', items:['boot','spoon','look','book'], count:2,
        hint:'Đọc lần lượt bốn từ có oo, thử ghép mỗi từ vào một hàng trong bảng.', why:'Boot và spoon cùng nhóm moon. Look và book có âm /ʊ/. So sánh cả âm nghe được và khẩu hình thay vì chỉ nhìn độ dài của từ.'},
      {type:'order', q:'Xếp 3 từ theo mẫu âm của book → moon → book. Từ cuối phải vần với look.', items:['foot','food','book'],
        hint:'Giữ từ có vần ook cho vị trí cuối. Từ nào cùng hàng với moon?', why:'Foot có âm /ʊ/, food có âm /uː/, book trở lại âm /ʊ/ và vần với look. Cả ba đều viết oo.'}
    ],
    task:'Lập hai cột moon và book trên giấy. Xếp food, wood, boot, foot vào hai cột rồi đọc từng cặp khác âm.',
    check:['Food và boot cùng cột với moon.','Wood và foot cùng cột với book.']
  },
  {
    id:'tuyet-va-bo',
    title:'Chú bò trong tuyết',
    skill:'Tìm vần theo âm khi cách viết thay đổi',
    base:37,
    story:'Đọc cụm từ “a brown cow in the snow” (một chú bò nâu trong tuyết). Em sẽ gặp hai cách đọc ow. Dùng bảng mẫu để tìm những từ có cùng nguyên âm, sau đó kiểm tra thêm âm cuối khi gieo vần.',
    table:[['Âm mẫu','Từ cùng nguyên âm'],['cow','brown, house, mouse'],['snow','boat, coat, low']],
    audio:['brown','cow','snow','house','mouse','boat','coat','low'],
    steps:[
      {type:'choice', q:'Trong cụm từ của Oli, từ nào có ow đọc khác hai từ còn lại cũng chứa ow?', items:['snow','brown','cow'],
        hint:'Tìm hai từ cùng nằm ở hàng cow trong bảng.', why:'Brown và cow cùng có âm /aʊ/. Trong snow, ow đọc như nguyên âm của boat dù cách viết khác nhau.'},
      {type:'match', q:'Ghép các từ cùng vần. Nhớ xét cả âm phía sau nguyên âm.', items:[['house','mouse'],['boat','coat'],['snow','low']],
        hint:'Ở đây house là ngôi nhà. Tìm cặp kết thúc bằng âm s, cặp kết thúc bằng âm t và cặp kết thúc ngay sau nguyên âm.', why:'House và mouse có cùng phần vần khi house mang nghĩa ngôi nhà. Boat và coat cùng kết thúc bằng t. Snow và low kết thúc ngay sau nguyên âm.'},
      {type:'multi', q:'Chọn hai cặp có cùng nguyên âm nhưng không gieo vần trọn vẹn vì khác âm cuối.', items:['cow và brown','snow và boat','house và mouse','cow và snow'], count:2,
        hint:'Lọc các cặp cùng hàng trước, rồi kiểm tra xem một từ có thêm âm n hoặc t ở cuối không.', why:'Brown có thêm âm n so với phần vần của cow, còn boat có thêm âm t so với snow. House và mouse đã cùng vần. Cow và snow khác nguyên âm.'}
    ],
    task:'Viết hai dòng tiếng Anh thật ngắn, một dòng kết thúc bằng snow và một dòng kết thúc bằng low. Đọc lại, rồi thay low bằng cow để nghe vần đổi.',
    check:['Em đọc snow và low cùng vần.','Em giải thích được vì sao cow viết ow nhưng không vần với snow.']
  }
]);
