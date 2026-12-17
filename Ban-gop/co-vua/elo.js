// Điểm luyện tập cục bộ của từng hồ sơ. Các mốc của máy là tham số của Oli.
(() => {
  'use strict';
  const key='chesselo', bots=[700,1000,1300], start=1000, placement=5;
  const uint=(n,max=1e7)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  const levelOK=n=>[1,2,3].includes(n);
  function empty(){return {rating:start,peak:start,w:0,d:0,l:0,log:[],active:null}}
  const total=p=>p.w+p.d+p.l;
  const recommended=p=>p.rating<850?1:p.rating>1150?3:2;
  function change(p,level,result){
    const k=total(p)<placement?40:24;
    const expected=1/(1+10**((bots[level-1]-p.rating)/400));
    return Math.max(100,Math.round(p.rating+k*(result-expected)))-p.rating;
  }
  function clean(raw){
    if(!raw || !uint(raw.rating,4000)||raw.rating<100||!uint(raw.peak,4000)||raw.peak<raw.rating||
       !uint(raw.w)||!uint(raw.l)||!uint(raw.d)||!Array.isArray(raw.log))return null;
    const {rating,peak,w,d,l}=raw;
    const log=[];
    for(const row of raw.log.slice(-30)){
      if(!row||!uint(row.at,8640000000000000)||!levelOK(row.level)||!['w','b'].includes(row.side)||
         ![0,.5,1].includes(row.result)||!uint(row.after,4000)||!Number.isInteger(row.delta)||Math.abs(row.delta)>40)continue;
      const {at,level,side,result,after,delta}=row;
      log.push({at,level,side,result,after,delta});
    }
    return {rating,peak,w,d,l,log,active:null};
  }
  // Chỉ sao lưu kết quả đã chốt. Ván dở ở trên thiết bị đang chơi.
  HS.locThem(key,clean);
  function read(owner){
    const raw=HS.doc(owner,key,null);
    const p=clean(raw)||empty(), a=raw?.active;
    if(a&&levelOK(a.level)&&['w','b'].includes(a.side)&&typeof a.id==='string'&&
      Array.isArray(a.moves)&&a.moves.length<20000&&a.moves.every(m=>typeof m==='string'&&/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m))){
      p.active={id:a.id,level:a.level,side:a.side,moves:a.moves};
    }
    return p;
  }
  function save(owner,p){
    if(!HS.ok||HS.dang().id!==owner)return false;
    try{
      const value=JSON.stringify(p);
      localStorage.setItem(key,value);
      return localStorage.getItem(key)===value;
    }catch{return false}
  }
  function open(owner,level,side){
    const p=read(owner);
    if(p.active)return p.active;
    if(!levelOK(level)||!['w','b'].includes(side))return null;
    p.active={id:Date.now()+'-'+Math.random().toString(36).slice(2),level,side,moves:[]};
    return save(owner,p)?p.active:null;
  }
  // Từ chối trang cũ nếu một thẻ khác đã đi tiếp hoặc đã chốt điểm.
  function commit(owner,active,move,result){
    const p=read(owner),a=p.active;
    if(!a||a.id!==active.id||a.moves.join(' ')!==active.moves.join(' '))return null;
    if(move)a.moves.push(move);
    if(result===undefined)return save(owner,p)?a:null;
    if(![0,.5,1].includes(result))return null;
    const delta=change(p,a.level,result);
    p.rating+=delta;
    p.peak=Math.max(p.peak,p.rating);
    p[result===1?'w':result===0?'l':'d']++;
    const row={at:Date.now(),level:a.level,side:a.side,result,after:p.rating,delta};
    p.log=[...p.log.slice(-29),row];
    p.active=null;
    return save(owner,p)?row:null;
  }
  globalThis.OliElo={read,open,commit,change,bots,placement,total,recommended,key};
})();
