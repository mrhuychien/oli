window.OliStudio.add('tien', [
  {
    id:'quay-but', title:'Quầy bút tí hon', skill:'Đếm và kiểm tra tiền trả lại', base:4,
    story:'Ở quầy hàng đóng vai, Na mua một chiếc bút giá 7 nghìn đồng. Na đưa tờ tiền giấy tự vẽ ghi 10 nghìn đồng. Các bạn dùng đơn vị nghìn đồng trong trò chơi.',
    steps:[
      {type:'number', q:'Bạn bán hàng cần trả lại Na bao nhiêu nghìn đồng?',
        answer:3, unit:'nghìn đồng',
        hint:'Đếm thêm từ 7 để đến 10. Em đếm thêm mấy bước?',
        why:'10 − 7 = 3. Cộng lại để kiểm tra, 7 nghìn tiền bút và 3 nghìn trả lại vừa đủ 10 nghìn.'},
      {type:'multi', q:'Chọn hai cách trả lại đúng cho Na. Các số dưới đây đều tính bằng nghìn đồng.',
        items:['2 + 1','1 + 1 + 1','2 + 2','5 + 1'], count:2,
        hint:'Cộng giá trị ghi trên các tờ trong từng cách. Số tờ ít hay nhiều có quyết định tổng tiền không?',
        why:'Một tờ 2 nghìn và một tờ 1 nghìn có cùng giá trị với ba tờ 1 nghìn. Cả hai cách đều được 3 nghìn.'},
      {type:'choice', q:'Bạn bán hàng lỡ đưa hai tờ 2 nghìn. Na nên nói thế nào?',
        items:['“Bạn trả dư 1 nghìn, mình cùng đếm lại nhé!”','“Bạn còn thiếu mình 1 nghìn.”','“Mình nhận đủ 3 nghìn rồi.”'],
        hint:'Hai tờ 2 nghìn gộp lại được mấy nghìn? So với số tiền cần trả lại.',
        why:'Na nhận 4 nghìn, nhiều hơn 3 nghìn đúng 1 nghìn. Hai bạn có thể đổi một tờ 2 nghìn lấy một tờ 1 nghìn.'}
    ],
    task:'Vẽ món hàng giá 6 nghìn và tờ tiền chơi 10 nghìn. Đổi vai mua và bán, thử hai cách trả lại bằng các tờ 1 nghìn và 2 nghìn.',
    check:['Mỗi cách trả lại được 4 nghìn.','Em cộng giá hàng với tiền trả lại được 10 nghìn.']
  },
  {
    id:'lam-thiep', title:'Thiệp tặng bạn', skill:'Ưu tiên món cần mua khi tiền có hạn', base:7,
    story:'An có 10 nghìn đồng tiền chơi để làm thiệp. Em cần một tờ bìa và một cây bút. Hình dán chỉ để trang trí thêm. Cửa hàng bán lẻ từng món.',
    table:[['Món','Giá (nghìn đồng)'],['Bìa','4'],['Bút','5'],['Hình dán','3']],
    steps:[
      {type:'multi', q:'An chưa có đồ dùng nào. Chọn đủ hai món bắt buộc để làm thiệp.',
        items:['Một tờ bìa','Một cây bút','Một hình dán','Hai hình dán'], count:2,
        hint:'An sẽ viết lời chúc bằng gì và viết lên đâu?',
        why:'Bìa làm tấm thiệp, bút dùng để viết. An có thể dùng bút vẽ thêm hoa nếu chưa mua hình dán.'},
      {type:'number', q:'Sau khi mua đủ hai món bắt buộc, An còn bao nhiêu nghìn đồng?',
        answer:1, unit:'nghìn đồng',
        hint:'Cộng giá hai món trước. So tổng đó với số tiền An có.',
        why:'Bìa và bút hết 4 + 5 = 9 nghìn. An còn 10 − 9 = 1 nghìn, chưa đủ mua hình dán.'},
      {type:'choice', q:'Trước khi mua, An tìm thấy một cây bút còn dùng được trong cặp. Muốn có thêm hình dán, An chọn giỏ nào vừa đủ làm thiệp và vẫn còn tiền?',
        items:['Bìa và hình dán','Bút và hình dán','Bìa, bút và hình dán'],
        hint:'Gạch món đã có ra khỏi danh sách cần mua. Món nào để viết lời chúc lên?',
        why:'Dùng bút sẵn có, An chỉ mua bìa và hình dán hết 4 + 3 = 7 nghìn, còn 3 nghìn. Giỏ đủ cả ba món sẽ tốn 12 nghìn.'}
    ],
    task:'Vẽ hai giỏ hàng cho cùng tấm thiệp. Một giỏ dành cho bạn chưa có gì, giỏ kia dành cho bạn đã có bút và muốn thêm hình dán.',
    check:['Cả hai bạn đều có bìa và bút để dùng.','Em tính đúng số tiền còn lại của từng bạn.']
  },
  {
    id:'con-heo', title:'Heo đất và bộ xếp hình', skill:'Lập kế hoạch và điều chỉnh khi bị lỡ', base:16,
    story:'Trong trò chơi tiết kiệm, bộ xếp hình giá 45 nghìn đồng. Heo đất đã có 12 nghìn. Cuối mỗi tuần, Bình bỏ thêm đúng 8 nghìn và không lấy ra trước khi mua.',
    steps:[
      {type:'number', q:'Lúc bắt đầu, Bình còn thiếu bao nhiêu nghìn đồng để mua bộ xếp hình?',
        answer:33, unit:'nghìn đồng',
        hint:'Trừ số đã có trong heo khỏi giá của bộ xếp hình.',
        why:'Mục tiêu là 45 nghìn. Heo đã có 12 nghìn nên phần còn thiếu là 45 − 12 = 33 nghìn.'},
      {type:'match', q:'Nếu làm đúng kế hoạch, cuối mỗi mốc dưới đây heo có tất cả bao nhiêu tiền?',
        items:[['Tuần 1','20 nghìn'],['Tuần 3','36 nghìn'],['Tuần 4','44 nghìn'],['Tuần 5','52 nghìn']],
        hint:'Bắt đầu từ 12 nghìn. Mỗi tuần đi thêm một bước 8 nghìn, kể cả tuần 2.',
        why:'Các mốc liên tiếp là 20, 28, 36, 44 và 52 nghìn. Cuối tuần 4 vẫn còn thiếu 1 nghìn, nên phải đợi đến tuần 5.'},
      {type:'choice', q:'Nếu riêng tuần 2 Bình không bỏ thêm tiền, các tuần khác giữ nguyên, sớm nhất khi nào Bình đủ mua?',
        items:['Cuối tuần 6','Cuối tuần 4','Cuối tuần 5'],
        hint:'Đếm số lần thực sự bỏ tiền. Tuần 2 trôi qua nhưng tiền trong heo vẫn như tuần 1.',
        why:'Hết tuần 5 mới có bốn lần bỏ thêm tiền nên heo có 44 nghìn. Lần thứ năm rơi vào cuối tuần 6, khi đó heo có 52 nghìn.'}
    ],
    task:'Vẽ sáu ô tuần cho kế hoạch bỏ lỡ tuần 2. Ghi số tiền trong heo ở cuối từng tuần và khoanh tuần đầu tiên đủ mua.',
    check:['Tuần 1 và tuần 2 đều ghi 20 nghìn.','Em khoanh tuần 6 và tính được sau khi mua còn 7 nghìn.']
  },
  {
    id:'hoa-don', title:'Hóa đơn có gì lạ?', skill:'Đối chiếu số lượng, đơn giá và tổng tiền', base:22,
    story:'Ở cửa hàng giả định, Mai lấy 2 quyển vở, 1 thước và 1 tẩy. Máy in hóa đơn như bảng dưới. Đơn giá từng món đều đúng, nhưng máy báo tổng 31 nghìn đồng.',
    table:[['Món','Số lượng in','Giá mỗi món (nghìn đồng)'],['Vở','3','7'],['Thước','1','6'],['Tẩy','1','4']],
    steps:[
      {type:'choice', q:'Đối chiếu với đồ Mai thực sự lấy, dòng nào cần xem lại?',
        items:['Vở','Thước','Tẩy'],
        hint:'Đọc số lượng từng món trong giỏ rồi so với cột giữa của hóa đơn.',
        why:'Mai lấy 2 quyển vở nhưng máy in 3. Dù tổng 31 nghìn khớp với các dòng đã in, hóa đơn vẫn tính dư một quyển.'},
      {type:'number', q:'Sửa đúng số lượng thì tổng tiền Mai phải trả là bao nhiêu nghìn đồng?',
        answer:24, unit:'nghìn đồng',
        hint:'Tính tiền hai quyển vở rồi cộng tiền một thước và một tẩy.',
        why:'Hai quyển vở hết 2 × 7 = 14 nghìn. Tổng là 14 + 6 + 4 = 24 nghìn. Cũng có thể bớt 7 nghìn khỏi 31 nghìn.'},
      {type:'order', q:'Mai phát hiện lỗi trước lúc trả tiền. Xếp các việc theo trình tự để kiểm tra cả hóa đơn mới và tiền thừa.',
        items:['Chỉ dòng sai và nhờ sửa','Kiểm tra hóa đơn vừa sửa','Đưa 30 nghìn để trả','Đếm tiền nhận lại'],
        hint:'Cần có hóa đơn đã sửa mới kiểm tra được nó. Tiền thừa đến sau khi thanh toán.',
        why:'Báo chỗ sai, kiểm tra tổng mới rồi mới trả tiền. Nếu đưa 30 nghìn, Mai cần nhận lại 30 − 24 = 6 nghìn.'}
    ],
    task:'Viết lại hóa đơn đúng, thêm một cột thành tiền cho từng dòng. Mai đưa 30 nghìn. Tính cả tiền thừa. Đọc một câu lịch sự để nhờ người bán kiểm tra.',
    check:['Ba dòng lần lượt là 14, 6 và 4 nghìn.','Em ghi tổng 24 nghìn và tiền thừa 6 nghìn.']
  },
  {
    id:'goi-nhan', title:'Gói nào hợp với lớp?', skill:'So giá từng chiếc và tổng tiền phải trả', base:20,
    story:'Nhóm cần ít nhất 10 nhãn vở giống nhau. Cửa hàng chỉ bán nguyên gói, có thể mua nhiều gói và trộn hai loại. Nhóm muốn trả ít tiền nhất, nhãn dư chưa có việc dùng.',
    table:[['Gói','Số nhãn','Giá (nghìn đồng)'],['Nhỏ','4','12'],['Lớn','8','20']],
    steps:[
      {type:'number', q:'Tính bằng đồng, một nhãn trong gói lớn có giá bao nhiêu?',
        answer:2500, unit:'đồng',
        hint:'Đổi 20 nghìn thành 20 000 đồng rồi chia cho số nhãn trong gói lớn.',
        why:'20 000 : 8 = 2 500 đồng mỗi nhãn. Gói nhỏ có giá 12 000 : 4 = 3 000 đồng mỗi nhãn.'},
      {type:'match', q:'Nối mỗi cách mua đủ nhãn với tổng số tiền cần trả.',
        items:[['3 gói nhỏ','36 nghìn'],['1 nhỏ và 1 lớn','32 nghìn'],['2 gói lớn','40 nghìn']],
        hint:'Cửa hàng tính tiền theo gói. Cộng giá nguyên gói, kể cả khi còn nhãn thừa.',
        why:'Ba gói nhỏ giá 36 nghìn, mua mỗi loại một gói giá 32 nghìn, hai gói lớn giá 40 nghìn. Cả ba cách đều đủ 10 nhãn.'},
      {type:'choice', q:'Vì sao mua một gói nhỏ và một gói lớn là cách ít tốn tiền nhất cho nhóm?',
        items:['Đủ 12 nhãn với 32 nghìn, còn mua ít gói hơn thì thiếu nhãn.','Mua riêng một gói lớn đã đủ 10 nhãn.','Gói nhỏ có giá mỗi nhãn thấp nhất.'],
        hint:'So cả số nhãn lẫn số tiền. Hai gói nhỏ có đủ cho nhóm không?',
        why:'Một gói lớn hoặc hai gói nhỏ đều chỉ có 8 nhãn. Ghép một nhỏ với một lớn được 12 nhãn, rẻ hơn hai gói lớn và cả ba gói nhỏ. Thêm gói chỉ làm tăng chi phí.'}
    ],
    task:'Nếu cần 15 nhãn, hãy so các cách mua đủ bằng hai gói lớn, một lớn và hai nhỏ, hoặc bốn gói nhỏ. Khoanh cách rẻ nhất.',
    check:['Cả ba cách đều có 16 nhãn.','Em so được 40, 44 và 48 nghìn, rồi chọn hai gói lớn.']
  },
  {
    id:'gian-hang', title:'Gian hàng đánh dấu sách', skill:'Tính điểm hòa vốn và lãi của một phiên', base:12,
    story:'Trong hội chợ mô phỏng, lớp đã chi hết 60 nghìn đồng làm 15 thẻ đánh dấu sách. Mỗi thẻ bán 6 nghìn đồng, không có chi phí khác. Thẻ còn lại sau hội chợ được tặng hết.',
    steps:[
      {type:'number', q:'Cần bán ít nhất bao nhiêu thẻ để thu về vừa đủ số tiền lớp đã chi?',
        answer:10, unit:'thẻ',
        hint:'Mỗi lần bán một thẻ, lớp thu thêm 6 nghìn. Bao nhiêu lần như thế thì được 60 nghìn?',
        why:'60 : 6 = 10 thẻ. Khi thu vừa đủ bù chi phí, lớp hòa vốn. Chín thẻ chỉ thu được 54 nghìn.'},
      {type:'match', q:'Nối số thẻ bán được với kết quả cuối phiên. Tính cả 60 nghìn đã chi.',
        items:[['8 thẻ','Lỗ 12 nghìn'],['10 thẻ','Hòa vốn'],['12 thẻ','Lãi 12 nghìn'],['15 thẻ','Lãi 30 nghìn']],
        hint:'Nhân số thẻ bán được với 6 nghìn. So số tiền thu với khoản chi ban đầu.',
        why:'Bán 8, 10, 12 và 15 thẻ thì lần lượt thu 48, 60, 72 và 90 nghìn. Thu dưới 60 nghìn thì lỗ, còn phần vượt 60 nghìn là lãi.'},
      {type:'multi', q:'Lớp đã bán 8 thẻ giá cũ rồi giảm giá các thẻ còn lại xuống 4 nghìn một thẻ. Chọn hai nhận xét đúng.',
        items:['Bán thêm 3 thẻ thì hòa vốn.','Bán thêm hết 7 thẻ thì lãi 16 nghìn.','Bán thêm 2 thẻ là đủ bù chi phí.','Nếu bán hết cả 15 thẻ, lớp vẫn lãi 30 nghìn.'], count:2,
        hint:'Tách tiền của 8 thẻ đầu khỏi tiền bán sau khi giảm giá. Còn thiếu bao nhiêu để đủ 60 nghìn?',
        why:'Tám thẻ đầu thu 48 nghìn. Cần thêm 12 nghìn, tức 3 thẻ giá mới. Bán hết 7 thẻ còn lại thì thu tổng cộng 48 + 28 = 76 nghìn, lãi 16 nghìn.'}
    ],
    task:'Lập hai bảng cho trường hợp bán được tổng cộng 12 thẻ. Một bảng giữ nguyên giá, bảng kia giảm còn 4 nghìn từ thẻ thứ 9. So số tiền còn lại sau khi trừ chi phí.',
    check:['Giữ giá thì thu 72 nghìn và lãi 12 nghìn.','Giảm giá thì thu 64 nghìn và lãi 4 nghìn.']
  }
]);
