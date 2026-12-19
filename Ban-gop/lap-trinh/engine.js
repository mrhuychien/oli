// Bộ chạy khối lệnh thuần dữ liệu. Không thực thi mã do người chơi nhập.
((root)=>{
  'use strict';
  const dirs={R:1,L:-1,U:-6,D:6};
  const names={R:'phải',L:'trái',U:'lên',D:'xuống'};
  const grid=s=>typeof s==='string'&&/^[.SF#*1-5]{36}$/.test(s)&&s.split('S').length===2&&s.split('F').length===2;
  const block=op=>op.startsWith('?')?{op,y:[],n:[]}:op.length===1&&'23456T'.includes(op)?{op,y:[]}:{op};
  // Dạng ngắn dùng cho bài mẫu, tiền tố ? chỉ hướng kiểm tra.
  function parse(text=''){
    let i=0;
    function list(){
      const seq=[];
      while(i<text.length&&!':)'.includes(text[i])){
        const op=text[i]==='?'?text.slice(i,i+2):text[i];
        i+=op.length;
        const node=block(op);
        if(node.y){
          if(text[i++]!=='(')throw Error('Thiếu dấu mở nhóm');
          node.y=list();
          if(node.n){
            if(text[i++]!==':')throw Error('Thiếu nhánh còn lại');
            node.n=list();
          }
          if(text[i++]!==')')throw Error('Thiếu dấu đóng nhóm');
        }
        seq.push(node);
      }
      return seq;
    }
    const result=list();
    if(i!==text.length)throw Error('Thừa dấu đóng nhóm');
    return result;
  }
  function encode(seq){
    return seq.map(b=>b.op+(b.y?'('+encode(b.y)+(b.n?':'+encode(b.n):'')+')':'')).join('');
  }
  function flatten(seq){return seq.flatMap(b=>[b,...flatten(b.y||[]),...flatten(b.n||[])])}
  const count=p=>flatten(p.m).length+flatten(p.a).length;
  function check(program){
    let length=0;
    function verify(seq,depth,func){
      return Array.isArray(seq)&&depth<=4&&seq.every(b=>{
        if(++length>48||!b||typeof b.op!=='string'||!/^(?:[RLUD2-6AT+-]|\?[LRUD])$/.test(b.op))return false;
        if(func && b.op==='A')return false;
        const obj=block(b.op);
        return ['y','n'].every(k=>obj[k]?verify(b[k],depth+1,func):b[k]===undefined);
      });
    }
    return !!program&&verify(program.m,0,false)&&verify(program.a,0,true);
  }
  function target(pos,dir){
    if(dir==='L'&&pos%6===0||dir==='R'&&pos%6===5)return -1;
    return pos+dirs[dir];
  }
  function run(map,program){
    const frames=[];
    if(!grid(map)||!check(program))return {frames,error:'Kiểm tra lại bản đồ và các khối lệnh.'};
    let pos=map.indexOf('S'),value=0,error='';
    const got=new Set(),used=new Set();
    const open=to=>to>=0&&to<36&&map[to]!=='#'&&(!Number(map[to])||value===Number(map[to]));
    const snapshot=(block,message)=>frames.push({pos,value,got:[...got],block,message});
    snapshot(null,'Sẵn sàng');
    function visit(seq){
      for(const b of seq){
        if(error)return;
        if(frames.length>=241){error='Quá 240 bước. Thử giảm số lần lặp nhé.';return}
        const op=b.op;
        used.add(op);
        if(op in dirs){
          const to=target(pos,op);
          if(!open(to)){
            error=to<0||to>=36?'Đã ra ngoài đảo. Đổi hướng ở bước này nhé.':
              map[to]==='#'?'Ô này là nước. Hãy tìm đường qua các ô đất.':
              'Cổng cần số '+map[to]+', nhưng bộ đếm đang là '+value+'.';
          }else{
            pos=to;
            if(map[to]==='*')got.add(to);
          }
          snapshot(b,error||'Đi '+names[op]+' một ô.');
        }else if(op==='+'||op==='-'){
          value+=op==='+'?1:-1;
          snapshot(b,'Bộ đếm '+(op==='+'?'tăng':'giảm')+' thành '+value+'.');
        }else if(op==='A'){
          if(!program.a.length)error='Hàm A còn trống. Mở thẻ Hàm A để ghép lệnh.';
          snapshot(b,error||'Chạy nhóm lệnh trong hàm A.');
          visit(program.a);
        }else if(b.n){
          const yes=open(target(pos,op[1]));
          snapshot(b,'Đi '+names[op[1]]+' được không? '+(yes?'Có, chạy nhánh Thì.':'Không, chạy nhánh Nếu không.'));
          visit(yes?b.y:b.n);
        }else if(op==='T'){
          // Chỉ kiểm tra cờ ở đầu lượt. Mỗi lượt đều tạo một khung,
          // kể cả khi nhánh được chọn trống, để giữ giới hạn 240 bước.
          while(!error){
            if(frames.length>=241){error='Quá 240 bước. Kiểm tra xem Mầm có đi vòng mãi không nhé.';break}
            const here=map[pos]==='F';
            if(!here&&!b.y.length)error='Khối Đến cờ còn trống. Hãy đặt lệnh vào nhóm.';
            snapshot(b,error||(here?'Đã ở cờ. Ra khỏi vòng lặp.':'Chưa ở cờ. Chạy một lượt trong nhóm.'));
            if(error||here)break;
            const oldPos=pos,oldValue=value;
            visit(b.y);
            if(!error&&oldPos===pos&&oldValue===value){
              error='Sau một lượt, Mầm ở nguyên ô cũ với cùng số đếm. Hãy sửa nhóm Đến cờ để Mầm đi tiếp.';
            }
          }
        }else{
          if(!b.y.length)error='Khối lặp đang trống. Hãy đặt lệnh vào trong nhóm.';
          snapshot(b,error||'Lặp nhóm lệnh '+op+' lần.');
          for(let i=0;i<+op&&!error;i++)visit(b.y);
        }
      }
    }
    if(!program.m.length)error='Hãy thêm một lệnh vào chương trình chính.';
    visit(program.m);
    if(!error&&pos!==map.indexOf('F'))error='Đã chạy hết lệnh. Rô-bốt cần dừng ở lá cờ.';
    if(!error&&got.size!==map.split('*').length-1)error='Đã tới cờ nhưng còn sao trên đảo. Thử ghé qua sao trước nhé.';
    return {frames,error,used};
  }
  function grade(lesson,p){
    const trials=lesson.maps.map(m=>run(m,p));
    if(trials.some(t=>t.error))return {trials,ok:false};
    let error='';
    const n=count(p);
    if(n>lesson.limit)error='Đúng đường rồi! Rút gọn còn '+lesson.limit+' khối để hoàn thành bài.';
    const required=Array.isArray(lesson.need)?lesson.need:[lesson.need];
    const labels={T:'khối Đến cờ','?':'khối Nếu',A:'lệnh Gọi A','+':'khối tăng biến','-':'khối giảm biến',loop:'khối lặp'};
    for(const need of required){
      if(need&&!trials.some(t=>[...t.used].some(op=>need==='loop'?/^[2-6]$/.test(op):op.startsWith(need)))){
        error='Hãy dùng '+labels[need]+' trong chương trình.';
        break;
      }
    }
    return {trials,error,ok:!error};
  }
  const api={parse,encode,flatten,grid,block,check,count,run,grade,names};
  root.CodeBot=api;
  if(typeof module!=='undefined')module.exports=api;
})(globalThis);
