// Đồ dùng học tập chỉ để thử trên màn hình, không chấm điểm hay ghi dữ liệu.
(()=>{
  const series=(n,render)=>Array.from({length:n},(_,i)=>render(i)).join('');
  const button=(action,label,disabled=false)=>`<button data-tool="${action}" ${disabled?'disabled':''}>${label}</button>`;
  const status=text=>`<p role="status">${text}</p>`;
  const group=(name,html)=>`<details class="tool"><summary>${name}</summary><div id="material">${html}</div></details>`;
  const practice={
    'tdt-day-co':()=>`<div class="pennants" aria-label="Sáu lá cờ đầu và sáu lá đang bị che">${series(12,i=>
      `<span><i class="flag${i<6?i%3:3}">${i<6?['Đ','V','X'][i%3]:'?'}</i>${i+1}</span>`)}</div>`,
    'tdt-hai-to':(v,step)=>{
      const start=step===2?12:10, a=start-v, b=4+v;
      return status(`Mây · ${a} sao`)+'<div class="starsheet">'+oliIcon('star').repeat(a)+'</div>'+
        status(`Nắng · ${b} sao`)+'<div class="starsheet">'+oliIcon('star').repeat(b)+'</div>'+
        button('plus','Chuyển 1 sao',a===b)+button('reset','Đặt lại')+status(`Đã chuyển ${v} lượt`);
    },
    'tdt-ban-hoi':v=>status(`${13-v} bàn 4 ghế và ${v} bàn 6 ghế`) +
      `<div class="seats">${series(13,i=>`<b class="${i<v?'six':''}">${i<v?6:4}</b>`)}</div>`+
      button('minus','Bớt 1 bàn lớn',!v)+button('plus','Thêm 1 bàn lớn',v===13)+status(`Tổng cộng ${52+v*2} ghế`),
    'khoa-thuoc-mo':v=>`<div class="ruler" aria-hidden="true"><b style="left:${v*5}%"></b>${series(21,i=>`<i style="left:${i*5}%">${i%2===0||i===v||i===v+6?i:''}</i>`)}</div>`+
      status(`Hai đầu ở vạch ${v} cm và ${v+6} cm`)+button('minus','← Lùi 1 cm',!v)+button('plus','Tiến 1 cm →',v===14),
    'tien-quay-but':v=>`<div class="coins">${series(10,i=>`<i class="${i<v?'paid':''}">1</i>`)}</div>`+
      status(`Giá bút 7 nghìn · Đã trả lại ${v} nghìn`)+button('plus','+ 1 nghìn',v===10)+button('two','+ 2 nghìn',v>8)+button('reset','Đặt lại')+
      status(`Bạn bán hàng còn giữ ${10-v} nghìn.`),
    'tien-con-heo':(v,step)=>{
      const skip=step===2;
      return status(`Bắt đầu với 12 nghìn${skip?', bỏ lỡ tuần 2':''}.`)+
        `<div class="savings">${series(v+1,i=>`<span>Tuần ${i}<b>${12+8*(i-Number(skip&&i>=2))}</b></span>`)}</div>`+
        button('plus','Thêm 1 tuần',v===6)+button('reset','Đặt lại')+status('Đơn vị là nghìn đồng.');
    },
    'duan-bao-tuong':()=>`<div class="news" role="img" aria-label="Sơ đồ tờ báo. Hàng đầu là tên, hình vuông phía dưới bên trái là tranh.">${series(30,i=>`<i class="${i<6?'head':i>=12&&i%6<3?'pic':''}"></i>`)}</div><small>Xanh là tên báo, vàng là tranh. Phần trắng để viết tin.</small>`,
    'tdm-nhac-truong':v=>`<div class="beats">${series(9,i=>`<i class="${v>i?'beat':''}">${i%3===2?'Gõ':'Vỗ'}</i>`)}</div>`+
      button('plus','Thêm 1 nhịp',v===9)+button('reset','Đặt lại')+status(`Đã chơi ${Math.floor(v/3)} lượt trọn vẹn.`)
  };
  let value=0,index=0,draw;
  window.studyTool=(id,i)=>{
    draw=practice[id];
    if(!draw)return '';
    index=i;
    value=id==='khoa-thuoc-mo'?3:0;
    const html=draw(value,index);
    return html.includes('data-tool')?group('Thử trên mô hình',html):html;
  };
  window.studyTool.tap=btn=>{
    if(!btn||btn.disabled||!draw)return;
    const op=btn.dataset.tool;
    if(!op)return;
    value=op==='reset'?0:value+(op==='plus'?1:op==='two'?2:-1);
    const holder=document.querySelector('#material');
    holder.innerHTML=draw(value,index);
    const active=holder.querySelector(`[data-tool="${op}"]:enabled`)||holder.querySelector('button:enabled');
    active?.focus({preventScroll:true});
  };
})();
