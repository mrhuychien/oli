// Lịch cho từng thế cờ, tách khỏi sao của bài, ván Elo và các thẻ trắc nghiệm.
(() => {
  'use strict';
  const key='chessmemo', gaps=[1,3,7,14,30];
  const today=()=>OLI_LOI.dIdx(Date.now());
  const codes=new Set();
  OliChessBook.b.forEach(([id],i)=>{
    for(let j=0;j<OliChessBook.counts?.[i];j++) codes.add(id+'~'+j);
  });
  const num=(n,max)=>Number.isSafeInteger(n) && n>=0 && n<=max?n:0;
  const empty=()=>({v:1,cards:{},days:{}});
  function clean(raw){
    const d=today(), s=empty();
    if(raw?.v!==1)return s;
    for(const [id,r] of Object.entries(raw.cards||{})){
      if(!codes.has(id) || !r)continue;
      const last=num(r.last,d), pin=r.pin===true, step=num(r.step,gaps.length-1);
      if(!last && !pin)continue;
      s.cards[id]={last,step,pin,hard:!!last && r.hard===true};
    }
    for(let i=d-6;i<=d;i++){
      const row=raw.days?.[i];
      if(row){
        const due=num(row.due,codes.size);
        s.days[i]={due,correct:num(row.correct,due)};
      }
    }
    return s;
  }
  HS.locThem(key,clean);
  const temp=new Map();
  function read(owner){
    return temp.get(owner) || clean(HS.doc(owner,key,null));
  }
  function save(owner,s){
    if(HS.dang().id!==owner)return false;
    if(HS.ok)try{
      localStorage.setItem(key,JSON.stringify(s));
      temp.delete(owner);
      return true;
    }catch{}
    temp.set(owner,s);
    return false;
  }
  const date=r=>r?.last?r.last+gaps[r.step]:0;
  function summary(owner){
    const s=read(owner), rows=Object.values(s.cards), d=today();
    return {due:rows.filter(r=>date(r) && date(r)<=d).length,
      hard:rows.filter(r=>r.hard).length,pins:rows.filter(r=>r.pin).length,
      later:rows.filter(r=>date(r)>d).map(date).sort((a,b)=>a-b)[0],
      attempts:Object.values(s.days).reduce((a,r)=>a+r.due,0),
      correct:Object.values(s.days).reduce((a,r)=>a+r.correct,0)};
  }
  function toggle(owner,id){
    if(!codes.has(id))return false;
    const s=read(owner), r=s.cards[id] ||= {last:0,step:0,hard:false};
    r.pin=!r.pin;
    if(!r.last && !r.pin)delete s.cards[id];
    return save(owner,s);
  }
  // Dùng gợi ý/đi sai được ghi ngay cả khi thoát giữa chừng. Xem mẫu chủ động
  // chỉ dời lịch nếu đã đến hẹn, không cộng vào số thế tự giải cách ngày.
  function update(s,id,kind,d=today()){
    if(!codes.has(id))return;
    const r=s.cards[id] ||= {last:0,step:0,hard:false,pin:false};
    const due=r.last && date(r)<=d;
    if(due && kind!=='show'){
      const row=s.days[d] ||= {due:0,correct:0};
      row.due++;
      if(kind==='solve')row.correct++;
    }
    if(kind==='miss'){
      r.hard=true;
      r.step=0;
      r.last=d;
    }else if(!r.last || due){
      if(due && kind==='solve'){
        r.step=Math.min(r.step+1,gaps.length-1);
        r.hard=false;
      }else r.step=0;
      r.last=d;
    }
  }
  function record(owner,id,kind){
    if(!codes.has(id) || HS.dang().id!==owner)return false;
    const s=read(owner);
    update(s,id,kind);
    return save(owner,s);
  }
  function shuffled(items){
    const a=items.slice();
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  // Chỉ dùng mã của danh mục. Không lấy đề, FEN hoặc HTML từ tệp sao lưu.
  function all(){
    const C=OliCourse;
    return C.lessons.flatMap(origin=>origin.tasks.map((_,index)=>({id:origin.id+'~'+index,origin,index})));
  }
  function picks(mode,count,level=-1){
    const C=OliCourse,d=today(),s=read(C.owner);
    const rows=all().filter(x=>level===-1 || x.origin.level===level);
    const known=x=>s.cards[x.id];
    const due=x=>date(known(x)) && date(known(x))<=d;
    const played=x=>known(x)?.last || C.score(x.origin);
    const match=x=>mode==='hard'?known(x)?.hard:mode==='pins'?known(x)?.pin:
      mode==='due'?due(x):mode==='show'?C.task({l:x.origin},x.index).total>1:true;
    const selected=rows.filter(match);
    const pool=mode==='mix' && selected.some(played)?selected.filter(played):selected;
    const rank=x=>due(x)?(known(x).hard?0:1):known(x)?.hard?2:known(x)?.pin?3:
      !known(x) && C.score(x.origin) && C.score(x.origin)<3?4:
      !known(x) && played(x)?5:known(x)?.last===d?8:played(x)?6:7;
    const sorted=shuffled(pool).sort((a,b)=>rank(a)-rank(b) ||
      (date(known(a))-date(known(b))) || (!played(a) && !played(b)?a.origin.level-b.origin.level:0));
    const chosen=[], used=new Set();
    // Trong cùng mức ưu tiên, tránh hỏi liên tiếp nhiều thế của cùng một bài.
    while(chosen.length<count && sorted.length){
      let n=sorted.findIndex(x=>rank(x)===rank(sorted[0]) && !used.has(x.origin.id));
      if(n<0){used.clear();n=0}
      const [item]=sorted.splice(n,1);
      chosen.push(item);
      used.add(item.origin.id);
    }
    return chosen;
  }
  globalThis.OliRecall={key,today,clean,read,save,summary,toggle,record,update,date,all,picks,shuffled};
})();
