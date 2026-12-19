window.OliStudio.add('tdt', [
  {
    id:'day-co', title:'Lá cờ bị che', skill:'Tìm nhóm lặp và vị trí còn thiếu', base:7,
    story:'Lớp treo 12 lá cờ. Cứ ba lá lại lặp đúng một nhóm màu. Sáu lá đầu từ trái sang phải là đỏ, vàng, xanh, đỏ, vàng, xanh. Rèm che mất các lá còn lại.',
    steps:[
      {type:'choice', q:'Kéo rèm sang một chút, em thấy lá thứ 7 màu gì?',
        items:['Đỏ','Vàng','Xanh'],
        hint:'Đọc ba màu thành một nhịp. Sau lá xanh cuối nhịp, em đọc lại từ đâu?',
        why:'Sáu lá vừa đủ hai nhóm. Lá thứ 7 mở đầu nhóm mới nên có màu đỏ.'},
      {type:'match', q:'Nối mỗi lá trong nhóm thứ ba với màu của nó.',
        items:[['Lá 7','Đỏ'],['Lá 8','Vàng'],['Lá 9','Xanh']],
        hint:'Đặt nhóm thứ ba ngay dưới ba lá đầu. Hai lá cùng cột có cùng màu.',
        why:'Lá 7, 8, 9 lần lượt giống lá 1, 2, 3. Mỗi lần dịch ba chỗ, màu lại như cũ.'},
      {type:'multi', q:'Chọn hai lá màu vàng để gắn ngôi sao.',
        items:['Lá 5','Lá 11','Lá 6','Lá 10','Lá 12'], count:2,
        hint:'Tìm lá giữa của từng nhóm ba lá.',
        why:'Các lá vàng nằm ở vị trí 2, 5, 8 và 11. Trong các lá được hỏi chỉ có lá 5 và lá 11 ở giữa nhóm.'}
    ],
    task:'Vẽ 9 lá cờ với nhóm màu mới gồm ba lá. Che một lá rồi nhờ bạn đoán màu.',
    check:['Em lặp cùng một nhóm ba lần.','Em chỉ được lá cùng màu cách lá bị che ba chỗ.']
  },
  {
    id:'hai-to', title:'Chia đều sao giấy', skill:'Theo dõi cả bên cho và bên nhận', base:17,
    story:'Tổ Mây có 10 ngôi sao giấy, tổ Nắng có 4. Mỗi lượt Mây đưa Nắng một ngôi sao. Hai tổ dừng ngay khi có số sao bằng nhau.',
    steps:[
      {type:'choice', q:'Sau đúng một lượt, hai tổ có bao nhiêu sao?',
        items:['Mây 9, Nắng 5','Mây 9, Nắng 4','Mây 10, Nắng 5'],
        hint:'Dùng hai tay làm hai tổ. Mỗi lần chuyển, bên nào bớt một, bên nào thêm một?',
        why:'Mây còn 10 − 1 = 9 sao. Nắng nhận thêm nên có 4 + 1 = 5 sao. Tổng vẫn là 14.'},
      {type:'order', q:'Xếp từ lúc bắt đầu đến lúc dừng. Số của Mây viết trước, số của Nắng viết sau.',
        items:['10 và 4','9 và 5','8 và 6','7 và 7'],
        hint:'Mỗi lượt, số bên trái giảm một và số bên phải tăng một.',
        why:'Chênh lệch giảm từ 6 xuống 4, rồi 2, rồi 0. Mỗi lượt hai tổ gần nhau thêm hai sao.'},
      {type:'number', q:'Lần khác, Mây có 12 sao, Nắng có 4 sao. Cần mấy lượt để chia đều?',
        answer:4, unit:'lượt',
        hint:'Vẽ hai hàng sao. Mỗi lượt gạch một sao hàng trên và thêm một sao hàng dưới.',
        why:'Hai tổ hơn kém nhau 8 sao. Sau 4 lượt, Mây còn 12 − 4 = 8 và Nắng có 4 + 4 = 8.'}
    ],
    task:'Vẽ hai nhóm có 9 và 5 chấm. Mỗi lần chuyển một chấm, ghi lại số chấm của từng nhóm đến khi bằng nhau.',
    check:['Hai nhóm luôn có tổng cộng 14 chấm.','Sau hai lượt, mỗi nhóm có 7 chấm.']
  },
  {
    id:'buoi-dien', title:'Ai cầm chiếc trống?', skill:'Dùng manh mối để loại trừ', base:34,
    story:'An, Bình và Chi mỗi bạn cầm một nhạc cụ khác nhau trong ba món trống, sáo và đàn. An không cầm sáo. Cả Bình lẫn Chi đều không cầm trống.',
    steps:[
      {type:'choice', q:'Có thể xác định ngay nhạc cụ của ai?',
        items:['An','Bình','Chi'],
        hint:'Hãy tìm nhạc cụ đã bị hai bạn gạch khỏi danh sách.',
        why:'Cả Bình và Chi đều không cầm trống nên chỉ An có thể cầm trống. Hai bạn kia vẫn có thể đổi sáo và đàn cho nhau.'},
      {type:'multi', q:'Chưa có thêm manh mối. Chọn cả hai cách chia có thể xảy ra.',
        items:['Bình cầm sáo, Chi cầm đàn','Bình cầm đàn, Chi cầm sáo','Bình cầm trống, Chi cầm đàn','Bình cầm sáo, Chi cầm sáo'], count:2,
        hint:'Gạch tên chiếc trống khỏi danh sách nhạc cụ. Hai bạn có được cầm cùng một món không?',
        why:'Sau khi giao trống cho An, sáo và đàn chưa được giao cho ai. Mỗi cách giao sáo sẽ quyết định ai cầm đàn.'},
      {type:'match', q:'Oli nhớ thêm rằng Chi không cầm đàn. Nối từng bạn với nhạc cụ của mình.',
        items:[['An','Trống'],['Bình','Đàn'],['Chi','Sáo']],
        hint:'Xét Chi trước. Hai manh mối đã loại nhạc cụ nào của Chi?',
        why:'Chi không cầm trống cũng không cầm đàn, vậy Chi cầm sáo. Bình nhận đàn vì An đã cầm trống.'}
    ],
    task:'Vẽ bảng ba bạn và ba nhạc cụ. Thử thay manh mối cuối bằng “Bình không cầm đàn” rồi điền lại bảng.',
    check:['Mỗi hàng và mỗi cột có đúng một dấu chọn.','Ở đề mới, Bình cầm sáo và Chi cầm đàn.']
  },
  {
    id:'vuon-giay', title:'Hai luống hoa giấy', skill:'Chia tổng theo số phần bằng nhau', base:27,
    story:'Nhóm thủ công có 32 bông hoa giấy. Các bạn dán hết vào hai luống trên tranh sao cho luống dài có số hoa gấp ba lần luống ngắn.',
    steps:[
      {type:'choice', q:'Nếu luống ngắn là một phần, cả bức tranh có mấy phần như thế?',
        items:['4 phần','3 phần','2 phần'],
        hint:'Vẽ một ô cho luống ngắn, rồi vẽ số ô của luống dài ngay bên dưới.',
        why:'Luống ngắn có 1 phần, luống dài có 3 phần. Cả hai có 1 + 3 = 4 phần bằng nhau.'},
      {type:'number', q:'Cần dán bao nhiêu bông vào luống dài?',
        answer:24, unit:'bông',
        hint:'Chia đều 32 bông vào tất cả các ô vừa vẽ. Đếm số ô thuộc luống dài.',
        why:'Mỗi phần có 32 : 4 = 8 bông. Luống dài có 8 × 3 = 24 bông. Kiểm tra lại, 24 + 8 = 32.'},
      {type:'multi', q:'Nhóm làm thêm đúng 8 bông. Chọn hai việc phải làm cùng nhau để dán hết số hoa mới và vẫn giữ tỉ lệ cũ.',
        items:['Thêm 2 vào luống ngắn','Thêm 6 vào luống dài','Thêm 4 vào luống ngắn','Thêm 4 vào luống dài'], count:2,
        hint:'Chia riêng 8 bông mới thành các phần như trên tranh.',
        why:'Mỗi phần nhận thêm 8 : 4 = 2 bông. Hai luống sẽ có 10 và 30 bông. Nếu thêm đều 4 bông thì 28 không gấp ba lần 12.'}
    ],
    task:'Đổi đề thành 35 bông, luống dài có số hoa gấp bốn lần luống ngắn. Vẽ sơ đồ để tìm số hoa mỗi luống.',
    check:['Em vẽ đủ năm phần bằng nhau.','Em kiểm tra 7 + 28 = 35 và 28 = 7 × 4.']
  },
  {
    id:'ban-hoi', title:'Sơ đồ hội sách', skill:'Giả sử tạm rồi bù phần chênh lệch', base:43,
    story:'Hội sách dùng 13 bàn, mỗi bàn có đúng 4 hoặc 6 ghế. Tổng cộng có 66 ghế. Sơ đồ bị nhòe mất số bàn từng loại.',
    steps:[
      {type:'number', q:'Giả sử cả 13 bàn đều có 4 ghế. Khi đó còn thiếu bao nhiêu ghế so với thực tế?',
        answer:14, unit:'ghế',
        hint:'Trước hết tính số ghế trong sơ đồ giả sử. Sau đó so với số ghế thật.',
        why:'Nếu chỉ dùng bàn 4 ghế thì có 13 × 4 = 52 ghế. Phần thiếu là 66 − 52 = 14 ghế.'},
      {type:'choice', q:'Giữ nguyên 13 bàn. Cần thay bao nhiêu bàn 4 ghế bằng bàn 6 ghế để vừa đủ?',
        items:['7 bàn','6 bàn','14 bàn'],
        hint:'Mỗi lần thay bàn, hãy trừ số ghế bỏ đi khỏi số ghế mang đến.',
        why:'Mỗi lần thay chỉ thêm 6 − 4 = 2 ghế. Cần thay 14 : 2 = 7 bàn. Kiểm tra lại, 7 × 6 + 6 × 4 = 66.'},
      {type:'multi', q:'Một sơ đồ khác vẫn có 13 bàn thuộc hai loại trên. Chọn hai tổng số ghế có thể có.',
        items:['58 ghế','74 ghế','65 ghế','80 ghế'], count:2,
        hint:'Tìm số ghế lớn nhất và xem một lần đổi bàn có thể biến tổng chẵn thành tổng lẻ không.',
        why:'Từ 52 ghế, thay 3 bàn được 58 ghế và thay 11 bàn được 74 ghế. Tổng luôn chẵn, nhiều nhất là 13 × 6 = 78 ghế.'}
    ],
    task:'Vẽ một sơ đồ khác gồm 13 bàn và 62 ghế. Ghi số ghế cạnh từng bàn rồi đổi bài cho bạn kiểm tra.',
    check:['Em có 5 bàn 6 ghế và 8 bàn 4 ghế.','Em cộng lại được 62 ghế.']
  },
  {
    id:'tui-huy-hieu', title:'Bốc thẻ không nhìn', skill:'Chứng minh số ít nhất để chắc chắn', base:51,
    story:'Túi kín có 5 thẻ đỏ, 4 thẻ xanh và 2 thẻ vàng. Mỗi lần em lấy một thẻ và giữ lại. Em muốn chắc chắn có ít nhất ba thẻ cùng màu, bất kể thứ tự bốc.',
    steps:[
      {type:'multi', q:'Chọn hai kết quả sau 6 lượt cho thấy em vẫn có thể chưa đạt mục tiêu.',
        items:['Đỏ, đỏ, xanh, xanh, vàng, vàng','Xanh, vàng, đỏ, vàng, xanh, đỏ','Đỏ, đỏ, đỏ, xanh, vàng, vàng','Xanh, đỏ, xanh, vàng, đỏ, xanh'], count:2,
        hint:'Gạch riêng từng màu. Thứ tự bốc có làm thay đổi số thẻ của mỗi màu không?',
        why:'Cả hai dãy đúng đều có 2 đỏ, 2 xanh, 2 vàng. Chỉ một dãy như vậy cũng đủ chứng minh rằng 6 lượt chưa chắc thành công.'},
      {type:'number', q:'Ít nhất phải bốc mấy thẻ để chắc chắn có ba thẻ cùng màu?',
        answer:7, unit:'thẻ',
        hint:'Nếu chưa có bộ ba, mỗi màu nhiều nhất có mấy thẻ? Bốc thêm một thẻ sau tình huống đó.',
        why:'Khi chưa có bộ ba, nhiều nhất là 2 + 2 + 2 = 6 thẻ. Lượt thứ 7 buộc phải thêm một thẻ đỏ hoặc xanh nếu trước đó mỗi màu đã có hai thẻ.'},
      {type:'choice', q:'Bỏ bớt một thẻ vàng khỏi túi ban đầu rồi chơi lại. Vì sao 6 lượt lần này là đủ?',
        items:['Chưa có bộ ba thì chỉ bốc được tối đa 2 đỏ, 2 xanh, 1 vàng.','Bốc 6 thẻ bất kì luôn có 3 thẻ đỏ.','Hễ bớt một thẻ thì túi chỉ còn hai màu.'],
        hint:'Trong túi mới, màu nào không thể có đến hai thẻ?',
        why:'Không có bộ ba thì tối đa chỉ được 2 + 2 + 1 = 5 thẻ. Lượt thứ 6 sẽ tạo bộ ba đỏ hoặc xanh, chưa biết trước là màu nào.'}
    ],
    task:'Vẽ lại túi ban đầu rồi tìm số lượt ít nhất để chắc chắn có bốn thẻ cùng màu. Vẽ một dãy thẻ ngắn hơn một lượt mà vẫn chưa có bộ bốn.',
    check:['Em vẽ được 3 đỏ, 3 xanh, 2 vàng mà chưa có bộ bốn.','Em giải thích vì sao thẻ thứ 9 tạo thành bộ bốn.']
  }
]);
