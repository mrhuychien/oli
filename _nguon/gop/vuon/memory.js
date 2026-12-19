/* Lịch ôn cá nhân. Mọi ngày là ngày lịch theo giờ máy như trong oli.js.
   Hồ sơ chỉ lưu mã bài, số và cờ. Đề, đường dẫn và hình lấy từ các sổ cục bộ. */
(() => {
  'use strict';
  const {dIdx} = OLI_LOI, today = () => dIdx(Date.now());
  const intervals = [1, 3, 7, 14, 30], maxDrops = 5;
  const prizes = [1, 3, 8, 15, 25, 40], seasons = [0, 5, 15, 30];
  const books = new Map(), skills = new Map();
  for (const b of [...HS_SACH, OliChessBook, OliCodeBook, OliStudioBook, ...OliLegacy]) {
    const book = {...b, t:b.t.replace(/^Sổ tay /,''), items:[]};
    books.set(b.k,book);
    const pairs = b.b || b.lessons.map(l => [l.id,l.title]);
    pairs.forEach(([key,title],index) => {
      const id = b.k+'~'+key;
      const item = {id,key:String(key),index,title,book,url:b.u+(b.b?'#bai-'+encodeURIComponent(key):'')};
      skills.set(id,item);
      book.items.push(item);
    });
  }

  const clamp = (x, max, min=0) => Number.isSafeInteger(x) ? Math.max(min,Math.min(x,max)) : min;
  const counts = (a={}) => {
    const tried = clamp(a.tried,skills.size), delayed = clamp(a.delayed,tried);
    return {tried, delayed, remembered:clamp(a.remembered, delayed), fixed:clamp(a.fixed,tried), drops:clamp(a.drops,maxDrops)};
  };
  function clean(raw) {
    const d=today(), s={v:1, skills:{}, days:{}, cursor:0, drops:0, season:0, friend:0};
    if (!raw || raw.v!==1) return s;
    s.cursor=clamp(raw.cursor, Date.now());
    s.drops=clamp(raw.drops,1000000);
    s.season=clamp(raw.season,seasons.filter(n=>n<=s.drops).length-1);
    s.friend=clamp(raw.friend,Math.max(0,prizes.filter(n=>n<=s.drops).length-1));
    for (const [id,p] of Object.entries(raw.skills || {})) {
      if (!skills.has(id) || !p || !Number.isInteger(p.last) || p.last<1 || p.last>d) continue;
      const stage=clamp(p.stage,5,1);
      s.skills[id]={last:p.last, due:clamp(p.due,p.last+30,p.last), stage, step:clamp(p.step,stage,1),
        weak:p.weak===true, tried:clamp(p.tried,p.last), paid:clamp(p.paid,p.last),
        seed:clamp(p.seed,4294967295), pos:clamp(p.pos,1000)};
    }
    for (let i=d-29;i<=d;i++) if (raw.days?.[i]) s.days[i]=counts(raw.days[i]);
    return s;
  }
  HS.locThem('vuon',clean);

  function start(d) {
    return {last:d,due:d+1,stage:1,step:1,weak:false,tried:0,paid:0,seed:0,pos:0};
  }
  // Làm xong bài gốc giúp đặt lịch, chưa được tính là tự nhớ đúng sau một ngày.
  function ingest(s, log, now) {
    if (!Array.isArray(log)) return;
    const since=s.cursor;
    for (const r of log.slice(-600)) {
      if (!Array.isArray(r)) continue;
      const [time,k,b,right,n]=r, id=k+'~'+b;
      if (!Number.isSafeInteger(time) || time<=since || time>now || !skills.has(id) ||
          !(Number.isFinite(n) && n>0 && Number.isFinite(right) && right>=0 && right<=n)) continue;
      s.cursor=Math.max(time,s.cursor);
      const d=dIdx(time), p=s.skills[id] ||= start(d);
      if (d<p.last) continue;
      if (right<n) {
        if (!p.weak) {p.seed=0; p.pos=0}
        p.weak=true;
        p.step=1;
        p.due=p.tried===d ? d+1 : d;
      } else if (p.due<=d && !p.weak) p.due=d+1;
      p.last=d;
    }
  }
  function read(owner) {
    const s=clean(HS.doc(owner,'vuon',null));
    ingest(s,HS.doc(owner,'nk',[]),Date.now());
    return s;
  }
  function save(owner,s) {
    if (!HS.ok || HS.dang().id!==owner) return false;
    try {
      localStorage.setItem('vuon', JSON.stringify(s));
      return true;
    } catch { return false }
  }
  function list(s,d=today()) {
    return Object.entries(s.skills).map(([id,p])=>({...skills.get(id),p}))
      .sort((a,b)=>(b.p.due<=d)-(a.p.due<=d) || b.p.weak-a.p.weak ||
        a.p.due-b.p.due || a.p.stage-b.p.stage);
  }
  const inGrade = (b,grade) => !b.n.startsWith('lop-') || b.n==='lop-'+grade;
  // Ưu tiên bài đến hẹn, xen kẽ các môn, không ép học bài mới cho đủ số câu.
  function plan(s,grade,filter='',size=3,d=today()) {
    const single=skills.get(filter);
    if (single) return [single];
    const book=books.get(filter);
    const match=b=>book ? b===book : inGrade(b,grade);
    const seen=list(s,d).filter(i=>match(i.book));
    const due=seen.filter(i=>i.p.due<=d);
    const pool=due.length ? due : seen.filter(i=>i.p.tried!==d);
    if (!pool.length && seen.length) pool.push(...seen);
    if (!pool.length) {
      if (book) pool.push(...book.items);
      else {
        const prefix=grade<=2?'sotay-':'gd-';
        const keys=[prefix+'toan'+grade,prefix+'tv'+grade,'sotay-ta'+grade];
        const local=[...books.values()].filter(b=>b.n==='lop-'+grade || b.n==='chung');
        const ordered=new Set([...keys.map(k=>books.get(k)),...local]);
        for (const b of ordered) if (b) pool.push(b.items[0]);
      }
    }
    const out=[], used=new Set();
    while (out.length<size && pool.length) {
      if (!pool.some(i=>!used.has(i.book.k))) used.clear();
      const at=pool.findIndex(i=>!used.has(i.book.k));
      const [item]=pool.splice(at,1);
      used.add(item.book.k);
      out.push(skills.get(item.id));
    }
    return out;
  }
  // Chỉ lần đầu tiên của bài trong ngày mới được xét tăng bậc.
  // Sửa đúng ở cuối lượt vẫn được thưởng, nhưng không biến thành lần nhớ đúng.
  function record(s,id,ok,seed,pos,retry=false,d=today()) {
    if (!skills.has(id)) throw new Error('Mã bài không hợp lệ');
    const p=s.skills[id] ||= start(d), c=s.days[d] ||= counts();
    const fresh=p.tried!==d && !retry, delayed=fresh && p.last<d && p.due<=d;
    const grew=delayed && ok && p.stage<5;
    if (fresh) {
      c.tried++;
      if (delayed) {
        c.delayed++;
        if (ok) c.remembered++;
      }
      p.tried=d;
    }
    if (!ok) {
      p.step=1;
      p.weak=true;
      p.due=d+1;
      p.seed=seed;
      p.pos=pos;
    } else if (fresh) {
      if (delayed) {
        if (grew) p.stage++;
        p.step=Math.min(5,p.step+1);
      }
      if (p.due<=d) p.due=d+intervals[p.step-1];
      p.weak=false;
      p.seed=seed;
      p.pos=pos;
    }
    p.last=d;
    const fixed=!fresh && ok && p.paid!==d && p.tried===d;
    const reward=ok && (fresh || fixed) && p.paid!==d && c.drops<maxDrops;
    if (fixed) c.fixed++;
    if (ok && (fresh || fixed)) p.paid=d;
    if (reward) {
      c.drops++;
      s.drops++;
      if (prizes.includes(s.drops)) s.friend=prizes.indexOf(s.drops);
    }
    return {fresh,delayed,grew,reward,fixed,due:p.due,stage:p.stage};
  }
  window.OliGarden={today,clean,ingest,read,save,list,plan,record,skills,books,inGrade,intervals,maxDrops,prizes,seasons};
})();
