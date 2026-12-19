(()=>{
  'use strict';
  const lessons=new Map();
  const groups={};
  const B=window.OliStudioBook;
  function add(key,list){
    groups[key]=list.map((data,i)=>{
      const ref=B.books[key].lessons[i];
      const lesson={...data,...ref,key,level:Math.floor(i/2),index:i};
      lessons.set(ref.id,lesson);
      return lesson;
    });
  }
  function shuffle(n){
    const a=Array.from({length:n},(_,i)=>i);
    for(let i=n-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function layout(step){
    const n=step.items?.length||0;
    const left=shuffle(n),right=shuffle(n);
    if(step.type==='match'&&left.every((v,i)=>v===right[i]))right.push(right.shift());
    if(step.type==='order'&&left.every((v,i)=>v===i))left.push(left.shift());
    return {left,right};
  }
  function ready(step,picks){
    if(step.type==='number')return /^\d{1,12}$/.test(picks);
    if(step.type==='multi')return picks.length===step.count;
    if(step.type==='choice')return picks.length===1;
    return picks.length===step.items.length;
  }
  // Mỗi cặp ghi chỉ số thẻ bên trái và bên phải.
  function correct(step,picks){
    if(!ready(step,picks))return false;
    switch(step.type){
      case 'choice':return picks[0]===0;
      case 'multi':return new Set(picks).size===step.count&&picks.every(v=>Number.isInteger(v)&&v>=0&&v<step.count);
      case 'order':return picks.every((v,i)=>v===i);
      case 'match':return new Set(picks.map(p=>p[0])).size===picks.length&&picks.every(([a,b])=>a===b&&a>=0&&a<step.items.length);
      case 'number':return Number(picks)===step.answer;
    }
    return false;
  }
  const empty=()=>({done:0,help:0,check:0});
  const independent=work=>[1,2,4].filter(bit=>!(work.help&bit)).length;
  const grade=work=>work.done===3?Math.max(1,independent(work)):0;
  window.OliStudio={add,groups,lessons,layout,ready,correct,empty,grade,independent};
})();
