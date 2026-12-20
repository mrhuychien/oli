// Lõi Bảng cửu chương: danh sách bài, bộ sinh đề có hạt giống và mức thuộc của từng phép nhân.
// Không đụng tới trang nên chạy được trong Node (xem tools/test-times.cjs).
((root)=>{
  'use strict';
  const TABLES=[2,5,3,4,6,7,8,9];
  const tones={2:'mint',5:'sun',3:'blue',4:'rose',6:'grape',7:'teal',8:'coral',9:'indigo'};
  const lessons=[],units=[];
  function add(unit,id,title,kind,tables,intro){
    const l={id,title,kind,tables,intro,u:units.indexOf(unit),idx:lessons.length};
    lessons.push(l);unit.rows.push(l);
  }
  function unit(name,info,tone,table){const u={name,info,tone,table,rows:[]};units.push(u);return u}
  const mixes={5:[2,5],4:[3,4],7:[6,7],9:[8,9]};
  for(const n of TABLES){
    const u=unit('Bảng '+n,n===2?'Đếm thêm 2: bảng nhân đầu tiên.':n===5?'Các tích tận cùng là 0 hoặc 5.':n===9?'Bảng cuối cùng: chục tăng 1, đơn vị giảm 1.':'Đếm thêm '+n+' rồi học thuộc.',tones[n],n);
    add(u,n+'-hoc','Bảng nhân '+n,'hoc',[n],'Đọc bảng nhân '+n+' rồi trả lời lần lượt từ '+n+' × 1 đến '+n+' × 10.');
    add(u,n+'-thuoc','Thuộc bảng nhân '+n,'thuoc',[n],'Các phép nhân của bảng '+n+' được xáo trộn và đổi chỗ hai thừa số.');
    add(u,n+'-chia','Bảng chia '+n,'chia',[n],'Phép chia là phép nhân đi ngược lại: '+(n*3)+' : '+n+' = 3 vì '+n+' × 3 = '+(n*3)+'.');
    const m=mixes[n];
    if(m)add(u,'tron-'+m.join(''),'Trộn bảng '+m[0]+' và '+m[1],'tron',m,'Hai bảng vừa học xen kẽ nhau, có cả phép chia.');
  }
  const last=unit('Về đích','Trộn tất cả các bảng từ 2 đến 9.','gold',0);
  add(last,'tong-nhan','Tổng hợp phép nhân','tong',[2,3,4,5,6,7,8,9],'Mười phép nhân bất kì trong các bảng từ 2 đến 9.');
  add(last,'tong-chia','Tổng hợp phép chia','tongchia',[2,3,4,5,6,7,8,9],'Mười phép chia bất kì trong các bảng từ 2 đến 9.');

  // Mulberry32: cùng hạt giống thì ra cùng một đề.
  function rng(seed){
    let a=seed>>>0;
    return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  }
  const shuffle=(list,rand)=>{
    const a=list.slice();
    for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    return a;
  };
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  // Một câu luôn gắn với một ô (bảng t, lần k) của bảng theo dõi.
  const times=(t,k,flip)=>flip?{a:k,b:t,op:'x',ans:t*k,t,k}:{a:t,b:k,op:'x',ans:t*k,t,k};
  const divide=(t,k)=>({a:t*k,b:t,op:':',ans:k,t,k});
  const text=q=>q.a+(q.op==='x'?' × ':' : ')+q.b;
  const key=(t,k)=>t+'x'+k;
  function make(lesson,rand=Math.random){
    const [t,t2]=lesson.tables;
    switch(lesson.kind){
      case 'hoc':return range(1,10).map(k=>times(t,k));
      case 'thuoc':return shuffle(range(1,10),rand).map(k=>times(t,k,rand()<.4));
      case 'chia':return shuffle(range(1,10),rand).map(k=>divide(t,k));
      case 'tron':{
        const pick=n=>shuffle(range(2,10),rand).slice(0,5).map(k=>[n,k]);
        return shuffle([...pick(t),...pick(t2)],rand).map(([n,k],i)=>i<3?divide(n,k):times(n,k,rand()<.5));
      }
      default:{
        // Nửa đề lấy từ nhóm khó (hai thừa số đều từ 6 trở lên), nửa còn lại từ các phép khác.
        const all=[];
        for(const n of lesson.tables)for(const k of range(2,9))all.push([n,k]);
        // 6 × 8 và 8 × 6 là cùng một cặp số, chỉ lấy một lần trong mỗi đề.
        const seen=new Set();
        const take=list=>shuffle(list,rand).filter(([n,k])=>{
          const pair=Math.min(n,k)+'·'+Math.max(n,k);
          return !seen.has(pair)&&seen.add(pair);
        }).slice(0,5);
        const hard=take(all.filter(([n,k])=>n>=6&&k>=6));
        const rest=take(all.filter(([n,k])=>n<6||k<6));
        return shuffle([...hard,...rest],rand).map(([n,k])=>lesson.kind==='tongchia'?divide(n,k):times(n,k,rand()<.5));
      }
    }
  }
  // Mức thuộc: 0 chưa luyện, 1 đang học, 2 gần thuộc, 3 đã thuộc.
  const level=(f,t,k)=>f[key(t,k)]||0;
  function mark(f,q,ok){
    const id=key(q.t,q.k);
    f[id]=ok?Math.min(3,(f[id]||0)+1):1;
    return f[id];
  }
  const cells=()=>TABLES.slice().sort((a,b)=>a-b).flatMap(t=>range(1,10).map(k=>[t,k]));
  const known=f=>cells().filter(([t,k])=>level(f,t,k)===3).length;
  // Bảng đã mở: bảng có bài học đầu tiên đã xong. Chưa học bảng nào thì bắt đầu từ bảng 2.
  const opened=stars=>{
    const list=TABLES.filter(t=>stars[t+'-hoc']);
    return list.length?list:[2];
  };
  // Luyện phép yếu: phép đang học trước, rồi phép chưa luyện, cuối cùng mới tới phép gần thuộc.
  function weak(f,stars,rand=Math.random,size=10){
    const pool=opened(stars).flatMap(t=>range(1,10).map(k=>[t,k]));
    const rank=([t,k])=>({1:0,0:1,2:2,3:3})[level(f,t,k)];
    const sorted=shuffle(pool,rand).sort((x,y)=>rank(x)-rank(y)).slice(0,size);
    return shuffle(sorted,rand).map(([t,k])=>times(t,k,k>1&&k<10&&rand()<.5));
  }
  // Thử thách 60 giây: phép nhân bất kì trong các bảng đã mở, không lặp lại câu vừa hỏi.
  function sprint(stars,rand=Math.random,prev){
    const tables=opened(stars);
    for(let i=0;i<20;i++){
      const q=times(tables[Math.floor(rand()*tables.length)],2+Math.floor(rand()*8),rand()<.5);
      if(!prev||text(q)!==text(prev))return q;
    }
    return times(tables[0],2);
  }
  const line=q=>range(1,q.k).map(i=>q.t*i);
  function explain(q){
    const steps=line(q).join(', ');
    if(q.op===':')return q.a+' : '+q.b+' = '+q.ans+' vì '+q.b+' × '+q.ans+' = '+q.a+'.';
    const flipped=q.a!==q.t;
    return text(q)+' = '+q.ans+'. '+(flipped?'Đổi chỗ hai thừa số: '+q.t+' × '+q.k+' cũng bằng '+q.ans+'. ':'')+
      (q.k>1?'Đếm thêm '+q.t+': '+steps+'.':'Số nào nhân với 1 cũng bằng chính số đó.');
  }
  const stars=(right,total)=>right/total>=.9?3:right/total>=.6?2:1;
  // Dữ liệu đọc từ bộ nhớ hay tệp sao lưu được ép về đúng khuôn.
  function clean(raw){
    const out={f:{},best:0};
    if(!raw||typeof raw!=='object')return out;
    for(const [t,k] of cells()){
      const v=raw.f&&raw.f[key(t,k)];
      if(v===1||v===2||v===3)out.f[key(t,k)]=v;
    }
    if(Number.isInteger(raw.best)&&raw.best>0&&raw.best<=200)out.best=raw.best;
    return out;
  }
  const api={TABLES,units,lessons,rng,shuffle,make,text,key,level,mark,cells,known,opened,weak,sprint,line,explain,stars,clean};
  root.OliTimes=api;
  if(typeof module!=='undefined')module.exports=api;
})(globalThis);
