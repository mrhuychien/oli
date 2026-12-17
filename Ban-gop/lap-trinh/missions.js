// Sáu hòn đảo. Mỗi đường thử ghi ô xuất phát (cột, hàng tính từ 0),
// các bước, vị trí sao theo số bước và các ô đất hoặc cổng bổ sung.
((root)=>{
  const units=[
    ['Khởi động','Ghép từng lệnh để rô-bốt đi đúng thứ tự.','mint'],
    ['Thám tử tìm lỗi','Chạy thử chương trình có sẵn, tìm và sửa chỗ sai.','rose'],
    ['Vòng lặp','Nhận ra một nhóm hành động lặp lại nhiều lần.','grape'],
    ['Nếu… thì…','Một chương trình xử lý được nhiều bản đồ.','blue'],
    ['Hàm của em','Đặt tên A cho một nhóm lệnh và gọi lại khi cần.','sun'],
    ['Bộ đếm bí mật','Dùng biến để mở cổng, kết hợp hàm, lặp và điều kiện.','teal']
  ];
  function map(path){
    const [start,route,stars='',extras='']=path.split(' ');
    const cell=s=>Number(s[0])+6*Number(s[1]);
    const blocks=Array(36).fill('#');
    let i=cell(start);
    blocks[i]='S';
    for(const [j,d] of Array.from(route).entries()){
      if(d==='L'&&i%6===0||d==='R'&&i%6===5)throw Error(path);
      i+=({R:1,L:-1,U:-6,D:6})[d];
      if(i<0||i>=36||blocks[i]==='S')throw Error(path);
      blocks[i]=stars.split(',').includes(String(j+1))?'*':'.';
    }
    blocks[i]='F';
    if(extras)for(const s of extras.split(',')){
      if(!['.','#'].includes(blocks[cell(s)]))throw Error(path+' · '+s);
      blocks[cell(s)]=s[2]||'.';
    }
    return blocks.join('');
  }
  const lessons=[];
  function add(title,path,solution,intro,hint,why,starter='',limit=0){
    const i=lessons.length,u=Math.floor(i/6),idx=i%6;
    const [main,fn='']=solution.split('|');
    const [m,a='']=starter.split('|');
    const need=['','','loop','?','A',idx===2?'-':idx===5?['+','?','A','loop']:'+'][u];
    lessons.push({id:'dao-'+(u+1)+'-'+(idx+1),u,idx,title,maps:path.split(';').map(map),
      demo:[main,fn],start:[m,a],limit:limit||main.length,need,intro,hint,why});
  }
  add('Bước đầu tiên','12 RR 1','RR',
    'Mỗi mũi tên đi một ô. Chạm hai lần vào mũi tên phải, rồi bấm Chạy.','Đếm cả ô có sao lẫn ô có cờ.','Hai lệnh giống nhau đưa Mầm đi hai ô. Sao được nhặt ngay khi Mầm bước qua.');
  add('Đổi hướng','24 UR 1 34','UR',
    'Nhặt sao rồi dừng ở cờ. Mũi tên luôn chỉ theo màn hình.','Hãy đi lên trước, rồi mới sang phải.','Đổi thứ tự hai lệnh vẫn có thể tới cờ nhưng sẽ bỏ sót sao.');
  add('Qua khe nước','41 DLL 1,2 31','DLL',
    'Nước xanh chặn đường. Ghép ba mũi tên để nhặt đủ hai sao.','Bắt đầu bằng một bước xuống.','Ba lệnh được thực hiện lần lượt từ trái sang phải.');
  add('Góc vườn','14 RRUU 1,3 13,23','RRUU',
    'Hãy dùng Từng bước để xem Mầm đang ở đâu sau mỗi lệnh.','Đi sang phải đến hết lối ngang rồi đi lên.','Chạy từng bước giúp em so sánh vị trí thật với vị trí mình dự đoán.');
  add('Vòng qua hồ','31 LDDDR 1,4 32','LDDDR',
    'Đường thẳng tới cờ bị ngắt. Tìm đường vòng qua cả hai ngôi sao.','Rẽ trái, xuống ba lần rồi rẽ phải.','Chia đường đi thành ba đoạn giúp em lập kế hoạch trước khi ghép lệnh.');
  add('Chuyến giao sao','04 URRURUR 2,4,6 14,32,42','URRURUR',
    'Dự đoán ba điểm Mầm sẽ ghé qua trước khi chạm cờ.','Đi lên, sang phải hai ô, sau đó xen kẽ lên và phải.','Một chương trình là danh sách lệnh theo thứ tự để thực hiện mục tiêu.');
  add('Thừa một bước','12 RRR 2','RRR',
    'Chạy thử đoạn lệnh có sẵn. Chạm vào một khối để gỡ nó.','Mầm đã tới cờ sau ba bước.','Lệnh cuối khiến Mầm đi quá đích. Đôi khi chỉ cần bớt đi một lệnh.','RRRR');
  add('Mảnh ghép bị thiếu','14 UURR 1,3','UURR',
    'Tìm chỗ thiếu lệnh. Chạm vào dấu cộng giữa hai khối để chèn.','Chèn một bước lên trước bước sang phải đầu tiên.','Lệnh đúng nhưng đặt sai chỗ vẫn có thể đưa Mầm xuống nước.','URR');
  add('Trái hay phải?','42 LLU 1,2 52','LLU',
    'Hãy tìm mũi tên quay ngược. Gỡ nó rồi chèn lệnh đúng vào chỗ trống.','Mũi tên thứ hai phải giống mũi tên đầu.','Lỗi nằm ở hướng của bước thứ hai. Thay một khối có thể đổi cả hành trình.','LRU');
  add('Đến nơi mà thiếu sao','11 RDDR 1,3 12,13','RDDR',
    'Chương trình tới cờ nhưng bỏ quên sao. Thử sửa thứ tự.','Đi phải ngay từ đầu, đi xuống hai lần rồi sang phải.','Đến cờ là một yêu cầu. Nhặt hết sao là yêu cầu thứ hai. Phải kiểm tra cả hai.','DDRR');
  add('Sai từ đâu?','04 RURRUU 1,3,5 24','RURRUU',
    'Dùng Từng bước để tìm vị trí đầu tiên Mầm đi lệch đường.','Đặt hai lệnh phải liền nhau sau lần đi lên đầu tiên.','Hãy sửa từ bước sai đầu tiên rồi thử lại cả chương trình.','RURURU');
  add('Kiểm thử lần cuối','51 LLDLDDLL 1,3,6 42,33,14','LLDLDDLL',
    'Có nhiều lỗi trong chương trình này. Sửa từng lỗi rồi chạy lại.','Chia đường đi thành trái hai, xuống, trái, xuống hai và trái hai.','Kiểm thử lại giúp em phát hiện lỗi phía sau mà lần chạy trước chưa tới.','LLULDL');
  add('Một lệnh, bốn bước','03 RRRR 2','4(R)',
    'Chọn Lặp 4 lần, rồi đặt một bước phải bên trong. Chỉ dùng hai khối.','Số 4 là số lần chạy, trong khối chỉ có một mũi tên.','Bốn lần đi phải được viết gọn thành một khối lặp và một lệnh đi.','',2);
  add('Ra khỏi vòng lặp','15 UUUUR 1,4','4(U)R',
    'Khi đã ghép xong nhóm, chạm Xong nhóm để đặt lệnh bên ngoài.','Lặp đi lên bốn lần. Để bước phải ở ngoài.','Lệnh ngoài vòng lặp chỉ chạy sau khi nhóm đã chạy đủ số lần.','',3);
  add('Cầu bậc thang','14 RURURU 1,3,5','3(RU)',
    'Hai bước nào tạo thành một bậc thang?','Lặp ba lần nhóm phải rồi lên.','Một vòng có hai lệnh. Ba vòng tạo ra sáu bước.','',3);
  add('Đường chữ L','51 LLLLDDD 2,5','4(L)3(D)',
    'Hai đoạn dài có hướng khác nhau. Dùng hai khối lặp riêng.','Đoạn ngang dài bốn ô, đoạn dọc dài ba ô.','Hai vòng lặp nối tiếp có thể có số lần và nội dung khác nhau.','',4);
  add('Sửa vòng lặp','10 DRDRDRDR 2,4,6','4(DR)',
    'Chương trình đang thiếu một bậc. Chạm vào số lần lặp để đổi số.','Giữ nguyên hai bước trong nhóm. Cần bốn lần chạy.','Khi muốn đổi độ dài bậc thang, chỉ cần sửa số lần lặp.','3(DR)',3);
  add('Dãy nhà ven hồ','05 UURRUURR 1,4,7','2(UURR)',
    'Tìm một nhóm bốn bước xuất hiện hai lần.','Hai bước lên rồi hai bước phải là một nhóm.','Thay vì nhớ tám mũi tên, em chỉ cần nhớ một mẫu và số lần lặp.','',5);
  add('Đường thay đổi','23 RR 1;23 UR 1','?R(R:U)R',
    'Cùng một chương trình phải chạy được trên cả hai đảo. Nếu bên phải đi được thì đi phải, nếu không thì đi lên. Sau đó đi phải.','Chọn Nếu với hướng phải. Đặt một lệnh ở mỗi nhánh rồi ra ngoài nhóm.','Mầm kiểm tra ô bên phải ngay lúc chạy và chỉ chọn một trong hai nhánh.','',4);
  add('Nhìn lên trước','14 UU 1;14 RU 1','?U(U:R)U',
    'Đổi hướng cần kiểm tra. Tìm cách đi qua sao trên cả hai bản đồ.','Kiểm tra phía trên. Nếu bị chặn, bước sang phải.','Câu hỏi trong khối Nếu không làm Mầm di chuyển. Em vẫn cần thêm mũi tên.','',4);
  add('Hai lối qua cầu','02 RDRR 1,3;02 RURR 1,3','R?D(D:U)RR',
    'Chạy bước chung trước khi hỏi đường. Chỉ rẽ ở ô có sao đầu tiên.','Đi phải, kiểm tra phía dưới rồi rẽ xuống hoặc lên. Ra ngoài nhóm để đi phải hai lần.','Đặt điều kiện đúng thời điểm rất quan trọng. Cảnh vật thay đổi sau mỗi bước.','',6);
  add('Hỏi lại mỗi bước','14 RRU 2;14 URR 2;14 RUR 2','3(?R(R:U))',
    'Đặt khối Nếu trong vòng lặp để hỏi lại ở mỗi ô.','Lặp ba lần. Còn đường bên phải thì đi phải, hết đường thì lên.','Cùng một điều kiện có thể cho kết quả khác nhau qua từng lần lặp.','',4);
  add('Ưu tiên đi xuống','11 DDRR 2;11 RDRD 2;11 RRDD 2','4(?D(D:R))',
    'Tìm quy tắc dẫn Mầm qua ba đảo chỉ với bốn khối.','Lặp bốn lần. Kiểm tra phía dưới trước khi đi phải.','Không cần biết trước hình dạng toàn bộ đường đi nếu có quy tắc chọn hướng phù hợp.','',4);
  add('Hoa tiêu tự động','00 RDRDRD 2,5;00 DDRRDR 2,5;00 RRRRDD 2,5','6(?R(R:D))',
    'Viết một chương trình cho ba đường dài sáu bước.','Lặp sáu lần, nếu phía phải đi được thì đi phải, nếu không thì xuống.','Một thuật toán có thể giải được cả một nhóm bài toán.','',4);
  add('Đặt tên cho nhóm lệnh','04 RRURRU 2,4','AA|RRU',
    'Mở Hàm A, ghép phải, phải, lên. Quay về Chính và chọn Gọi A hai lần.','Hàm A là công thức một đoạn đường. Mỗi lần gọi, Mầm làm lại đoạn đó.','Hàm chỉ chạy khi được gọi. Hai lần gọi cùng chia sẻ một công thức.','',5);
  add('Nối hai cây cầu','04 URURRURUR 2,5,8','ARA|URUR',
    'Hai cây cầu giống hệt nhau, giữa chúng có một bước phải.','Trong A, ghép lên, phải, lên, phải. Ở Chính, gọi A, đi phải, gọi A.','Đặt phần giống nhau vào hàm. Các lệnh khác vẫn nằm ở chương trình chính.','',7);
  add('Chỉnh một nơi','01 RDRDRD 1,3,5','AAA|RD',
    'Cả ba đoạn đều sai hướng. Sửa ở một nơi duy nhất.','Mở Hàm A. Đổi bước lên thành bước xuống.','Sửa định nghĩa hàm là sửa tất cả các lần gọi hàm đó.','AAA|RU',5);
  add('Gọi hàm trong vòng lặp','05 RURURURU 3,6','4(A)|RU',
    'Dùng khối lặp để gọi hàm bốn lần, mỗi lần leo một bậc thang.','Tạo A gồm phải, lên. Ở Chính, đặt Gọi A trong Lặp 4.','Vòng lặp quyết định số lần. Hàm quyết định mỗi lần làm gì.','',4);
  add('Hàm biết hỏi','31 LDLD 1,3;31 DLLD 1,3;31 DDLL 1,3','4(A)|?L(L:D)',
    'Viết hàm chọn đường. Chương trình chính chỉ cần lặp lại lời gọi.','Trong A kiểm tra bên trái, nếu đi được thì đi trái, nếu không thì xuống.','Hàm vẫn đọc vị trí hiện tại nên có thể chọn hướng khác nhau ở mỗi lần gọi.','',5);
  add('Đường vòng qua núi','50 DDLLDDLL 2,4,6','2(A)|DDLL',
    'Tạo hàm làm một đoạn đường bốn bước rồi gọi lại. Có nhiều cách viết.','Hàm A đi xuống hai ô, sang trái hai ô. Gọi hàm hai lần.','Để kiểm tra một hàm, hãy quan sát nó hoàn thành đoạn đầu tiên trước.','',6);
  add('Chiếc khóa số','12 RRR 1 322','++RRR',
    'Biến là một ô nhớ. Bộ đếm bắt đầu từ 0. Tăng lên 2 bằng hai khối +1 trước khi qua cổng số 2.','Ô có số chỉ mở khi bộ đếm bằng đúng số đó.','Bộ đếm giữ giá trị qua từng bước. Nhặt sao không làm đổi bộ đếm.','',5);
  add('Mỗi bước thêm một','04 RRRRR 2 141,343,444','4(+R)R',
    'Dùng lặp để tăng bộ đếm trước mỗi bước. Đi qua các cổng 1, 3 và 4.','Lặp bốn lần nhóm +1, phải. Thêm phải ở ngoài.','Mỗi vòng đọc giá trị cũ và tăng thêm một. Sau bốn vòng biến có giá trị 4.','',4);
  add('Đếm ngược','52 LLLL 1 322,221','++LL-LL',
    'Cổng sau có số nhỏ hơn cổng trước. Khi nào cần giảm bộ đếm?','Tăng hai lần, đi trái hai bước rồi giảm một trước khi đi tiếp.','Giảm một biến nghĩa là lấy giá trị hiện tại trừ một.','',7);
  add('Thợ khóa tí hon','05 RURURU 2,4 151,242,333','3(A)|+RU',
    'Mỗi bậc thang có một cổng lớn hơn trước một đơn vị. Hãy thử dùng hàm A.','Tạo hàm tăng một, phải, lên. Lặp ba lần lời gọi hàm.','Cùng một hàm mở được nhiều cổng vì bộ đếm vẫn giữ giá trị giữa hai lần gọi.','',5);
  add('Rẽ khi cổng đóng','13 RRU 2 231;13 URR 2 232','+?R(RRU:URR)',
    'Tăng bộ đếm lên 1. Phía phải mở thì đi qua cổng, nếu không hãy đi vòng lên trên.','Nếu kiểm tra trước khi tăng, cả hai cổng đều đóng.','Điều kiện đi được phụ thuộc vào cả đường đi và giá trị biến.','',8);
  add('Ngày hội rô-bốt','05 RURURURU 2,6 151,242,333,424;05 URURURUR 2,6 041,132,223,314','4(A)|+?R(RU:UR)',
    'Tạo hàm tăng biến rồi chọn lối qua cổng. Gọi hàm bốn lần để vượt cả hai đảo.','Trong A, tăng một rồi hỏi phía phải. Đi phải, lên nếu mở. Nếu không, đi lên, phải.','Em vừa kết hợp thứ tự, vòng lặp, lựa chọn, hàm và biến để giải hai bản đồ bằng một chương trình.','',8);
  root.OliCoding={units,lessons};
})(globalThis);
