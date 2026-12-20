// node _nguon/tools/test-courses.cjs
// Hai sổ tay «Sẵn sàng vào lớp 1» và «Sổ tay Chính tả»: tự giải lại từng câu sinh ra, soát kho chính tả theo quy tắc, kiểm tra trang và danh mục.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const {load,read}=require('./fixture-oli.cjs');
const plain=x=>JSON.parse(JSON.stringify(x));
// Số ngẫu nhiên có hạt giống, để lượt kiểm tra nào cũng giống nhau.
const seed=(env,n)=>vm.runInContext('(()=>{let a='+n+'>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()',env);
const TONES={'\u0300':'huyền','\u0301':'sắc','\u0303':'ngã','\u0309':'hỏi','\u0323':'nặng'};
const strip=s=>String(s).normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g,'').normalize('NFC');
const tone=s=>{const m=/[\u0300\u0301\u0303\u0309\u0323]/.exec(String(s).normalize('NFD'));return m?TONES[m[0]]:'ngang'};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const distinct=a=>new Set(a).size===a.length;
const texts=svg=>[...String(svg).matchAll(/<text x="([\d.-]+)" y="([\d.-]+)" text-anchor="middle" font-size="(\d+)"([^>]*)>([^<]*)<\/text>/g)]
  .map(m=>({x:+m[1],y:+m[2],fs:+m[3],rest:m[4],t:m[5]}));
const counts={};
const seen=k=>{counts[k]=(counts[k]||0)+1};

// Câu soạn sẵn: đối chiếu với danh sách của bài, kể cả khi đã qua bước trộn và sắp lại lựa chọn.
function written(D,lesson,q){
  const list=plain(D._hoi(lesson));
  if(q.q.startsWith('Đúng hay sai? ')){
    const it=list.find(x=>(x[0]==='+'||x[0]==='-')&&x[1]===q.q.slice(14));
    if(!it)return false;
    assert.deepEqual(plain(q.opts),['Đúng','Sai'],q.q);
    assert.equal(q.keep,true,q.q);
    assert.equal(q.ans,it[0]==='+'?0:1,q.q);
    if(it[0]==='-')assert(it[2]&&q.ex===it[2],'Câu sai cần lời giải thích: '+q.q);
    seen('soạn sẵn: đúng – sai');
    return true;
  }
  const it=list.find(x=>x[0]===q.q);
  if(!it)return false;
  const opts=it.slice(1).filter(x=>String(x).charAt(0)!=='=');
  assert.equal(q.opts[q.ans??0],opts[0],q.q);
  assert.deepEqual(plain(q.opts).sort(),opts.slice().sort(),q.q);
  seen('soạn sẵn: chọn đáp án');
  return true;
}
function basics(q,where){
  assert(q.q&&typeof q.q==='string',where);
  for(const k of ['q','say','ex','vis','tag'])assert.doesNotMatch(String(q[k]??''),/undefined|NaN|\[object/,where+' '+k);
  if(q.type==='trace')return;
  assert(Array.isArray(plain(q.opts))&&q.opts.length>=2&&q.opts.length<=4,where);
  assert(distinct(plain(q.opts)),where+' lựa chọn trùng nhau: '+q.opts);
  for(const o of q.opts)assert(typeof o==='string'&&o.trim()&&!/undefined|NaN/.test(o),where);
  assert(q.opts[q.ans??0]!=null,where);
}

/* ---------- Sẵn sàng vào lớp 1 ---------- */
function preschool(){
  const page=load('st/vl1.html'),{env}=page,D=env.SOTAY,V=plain(env.MRGen.VL1);
  const lessons=[...D.cd].flatMap(c=>[...c.bai]);
  assert.equal(D.key,'sotay-vl1');
  assert.equal(D.read,true);
  assert.equal(D.cd.length,7);
  assert.deepEqual(lessons.map(b=>b.id),Array.from({length:40},(_,i)=>i+1));

  // 29 chữ cái, mỗi chữ học đúng một lần
  const ABC=[...'aăâbcdđeêghiklmnoôơpqrstuưvxy'];
  assert.equal(ABC.length,29);
  assert.deepEqual(Object.keys(V.DOC).sort(),ABC.slice().sort());
  const taught=lessons.filter(b=>!b.on).flatMap(b=>plain(b.g).filter(g=>g[0]==='v_chu').slice(0,1).flatMap(g=>g[1].bo));
  assert.deepEqual(taught.slice().sort(),ABC.slice().sort());
  const VOWELS=[['a','ă','â'],['e','ê'],['o','ô','ơ'],['u','ư'],['i','y']];
  const ALIKE=[['c','k','q'],['s','x'],['d','r'],['i','y']];
  const family=(groups,c)=>groups.find(g=>g.includes(c))||[c];
  const isVowel=c=>VOWELS.some(g=>g.includes(c));
  const DIGRAPH=['ch','gh','gi','kh','ng','nh','ph','th','tr'];
  for(const [c,words] of Object.entries(V.TU)){
    assert(ABC.includes(c)&&words.length,c);
    for(const w of words){
      const t=strip(w);
      assert(V.HINHTU[w],'Thiếu hình cho tiếng «'+w+'»');
      if(isVowel(c)){
        // Tiếng mẫu của một nguyên âm chỉ chứa đúng nguyên âm ấy trong họ của nó.
        assert(t.includes(c),w+' không có âm '+c);
        for(const other of family(VOWELS,c))if(other!==c)assert(!t.includes(other),w+' có cả '+c+' và '+other);
      }else{
        assert.equal(t.charAt(0),c,w);
        assert(!DIGRAPH.includes(t.slice(0,2)),'«'+w+'» mở đầu bằng chữ ghép, không dùng làm mẫu cho chữ '+c);
      }
    }
  }
  assert(distinct(Object.values(V.HINHTU)),'Hai tiếng dùng chung một hình');
  for(const [c,list] of Object.entries(V.GIONG)){
    assert(ABC.includes(c)&&list.length>=2&&!list.includes(c),c);
    for(const x of list)assert(ABC.includes(x),c+' → '+x);
  }
  assert.deepEqual(Object.keys(V.GIONG).sort(),ABC.slice().sort());
  const allWords=Object.keys(V.HINHTU);
  for(const c of ABC)assert(allWords.filter(w=>env.MRGen.VL1.nhieuDuoc(w,c)).length>=6,'Quá ít tiếng gây nhiễu cho chữ '+c);

  // Bảng hình: mỗi hình chỉ thuộc một nhóm
  const itemOf=name=>V.VAT.find(v=>v[1]===name);
  assert(distinct(V.VAT.map(v=>v[0]))&&distinct(V.VAT.map(v=>v[1]))&&distinct(V.VAT.map(v=>v[2])));
  assert(distinct(V.LOAI.flatMap(g=>g[1].map(x=>x[0]))));
  assert(distinct(V.VATHINH.flatMap(g=>g[1].map(x=>x[0]))));
  assert(distinct(Object.values(V.VATMAU).flatMap(g=>g.map(x=>x[0]))));
  assert(distinct(V.MAU.map(m=>m[0]))&&distinct(V.MAU.map(m=>m[1])));
  const groupOf=emoji=>V.LOAI.find(g=>g[1].some(x=>x[0]===emoji))[0];
  const shapes=svg=>[...svg.matchAll(/<(circle|rect|path)([^>]*) stroke="#1f2937" stroke-width="2" stroke-linejoin="round"\/>/g)].map(m=>{
    if(m[1]==='circle')return 'hình tròn';
    if(m[1]==='path')return 'hình tam giác';
    return /width="(\d+)"/.exec(m[2])[1]===/height="(\d+)"/.exec(m[2])[1]?'hình vuông':'hình chữ nhật';
  });
  const pictures=(svg,sizes)=>texts(svg).filter(t=>sizes.includes(t.fs)&&!t.rest.includes('fill="#fff"')&&t.t!=='?'&&t.t!=='+');
  const WEEK=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
  const pos=(right,n)=>{assert(/^[1-4]$/.test(right)&&+right<=n,right);return +right-1};

  // Tự giải lại một câu do bộ sinh tạo ra. Trả về tên loại câu, hoặc báo lỗi nếu đáp án không khớp.
  function solve(q){
    const right=q.opts[q.ans??0],others=plain(q.opts).filter(o=>o!==right),vis=String(q.vis||'');
    let m;
    if(q.q==='Các hình xếp theo quy luật. Hình tiếp theo là hình nào?')return 'quy luật hình (bộ sinh dùng chung)';
    if((m=/^Có mấy (hình tròn|hình vuông|hình tam giác|hình chữ nhật)\?$/.exec(q.q))){
      const all=shapes(vis);
      assert.equal(all.filter(s=>s===m[1]).length,+right,q.q);
      assert(all.length>+right,'Phải có cả hình khác để bé lựa');
      return 'đếm hình';
    }
    if((m=/^Có (\d+) (.+), thêm (\d+) (.+) nữa\. Có tất cả mấy (.+)\?$/.exec(q.q))){
      const item=itemOf(m[2]);
      assert(item&&m[4]===m[2]&&m[5]===m[2],q.q);
      assert.equal(+m[1]+ +m[3],+right,q.q);
      assert.equal(pictures(vis,[30]).filter(t=>t.t===item[0]).length,+right,q.q);
      return 'thêm vào';
    }
    if((m=/^Có (\d+) (.+), bớt đi (\d+)\. Còn lại mấy (.+)\?$/.exec(q.q))){
      const item=itemOf(m[2]),all=pictures(vis,[34]);
      assert(item&&m[4]===m[2],q.q);
      assert.equal(+m[1]-+m[3],+right,q.q);
      assert(+right>=1,'Bớt hết thì bé chưa học số 0');
      assert.equal(all.length,+m[1],q.q);
      assert.equal(all.filter(t=>t.rest.includes('opacity')).length,+m[3],q.q);
      assert.equal((vis.match(/stroke="#dc2626"/g)||[]).length,+m[3],q.q);
      return 'bớt đi';
    }
    if((m=/^Có mấy (.+)\?$/.exec(q.q))){
      const item=itemOf(m[1]),all=pictures(vis,[34]);
      assert(item,q.q);
      assert.equal(all.filter(t=>t.t===item[0]).length,+right,q.q);
      assert(all.length<=10,'Không đếm quá 10');
      return all.length===+right?'đếm':'đếm một loại';
    }
    if((m=/^Nhóm nào có (\d+) (.+)\?$/.exec(q.q))){
      const item=itemOf(m[2]),n=o=>o.split(item[0]).length-1;
      assert.equal(right,item[0].repeat(+m[1]),q.q);
      for(const o of others)assert(o===item[0].repeat(n(o))&&n(o)>=1&&n(o)!==+m[1],q.q);
      return 'chọn nhóm';
    }
    if((m=/^Số nào đứng ngay sau số (\d+)\?$/.exec(q.q))){
      assert.equal(+m[1]+1,+right,q.q);
      assert(+right<=10);
      return 'số đứng sau';
    }
    if(q.q==='Số nào còn thiếu?'){
      const cells=texts(vis).map(t=>t.t),at=cells.indexOf('?'),full=cells.map((c,i)=>i===at?right:c).map(Number);
      assert(at>0&&cells.filter(c=>c==='?').length===1,q.q);
      for(let i=1;i<full.length;i++)assert.equal(full[i],full[i-1]+1,q.q+' '+cells);
      assert(full.at(-1)<=10&&full[0]>=1);
      return 'số còn thiếu';
    }
    if((m=/^Bên nào (nhiều|ít) hơn\?$/.exec(q.q))){
      const names=/^Hàng trên là (.+), hàng dưới là (.+)\. Bên nào/.exec(q.say),rows=texts(vis),top=Math.min(...rows.map(t=>t.y));
      const a=rows.filter(t=>t.y===top).length,b=rows.length-a;
      assert(names&&a>=1&&b>=1,q.q);
      const A=cap(names[1]),B=cap(names[2]);
      const expected=a===b?'Bằng nhau':(a>b)===(m[1]==='nhiều')?A:B;
      assert.equal(right,expected,q.say+' '+a+'/'+b);
      assert.deepEqual(plain(q.opts).sort(),[A,B,'Bằng nhau'].sort(),q.q);
      return 'nhiều hơn, ít hơn';
    }
    if((m=/^Chấm tròn nào màu (.+)\?$/.exec(q.q))){
      const colour=V.MAU.find(x=>x[0]===m[1]);
      assert.equal(right,colour[1],q.q);
      for(const o of others)assert(V.MAU.some(x=>x[1]===o));
      return 'màu của chấm tròn';
    }
    if((m=/^Hình nào có màu (.+)\?$/.exec(q.q))){
      const has=o=>V.VATMAU[m[1]].some(x=>x[0]+' '+x[1]===o);
      assert(has(right)&&!others.some(has),q.q);
      return 'màu của đồ vật';
    }
    if((m=/^Hình nào là (hình .+)\?$/.exec(q.q))){
      const all=shapes(vis),k=pos(right,3);
      assert.equal(all.length,3,q.q);
      assert.equal(all[k],m[1],q.q);
      assert.equal(all.filter(s=>s===m[1]).length,1,q.q);
      return 'nhận ra hình';
    }
    if((m=/^Vật nào có dạng (.+)\?$/.exec(q.q))){
      const group=V.VATHINH.find(g=>g[0]===m[1])[1],all=pictures(vis,[44]),k=pos(right,3);
      assert.equal(all.length,3,q.q);
      assert.deepEqual(all.map(t=>group.some(x=>x[0]===t.t)),[0,1,2].map(i=>i===k),q.q);
      return 'dạng của đồ vật';
    }
    if((m=/^(.+) nào (to|nhỏ) nhất\?$/.exec(q.q))){
      const all=pictures(vis,[22,36,54]),sizes=all.map(t=>t.fs),k=pos(right,3);
      assert(itemOf(m[1].charAt(0).toLowerCase()+m[1].slice(1))&&all.length===3&&distinct(sizes),q.q);
      assert.equal(sizes[k],m[2]==='to'?Math.max(...sizes):Math.min(...sizes),q.q);
      return 'to – nhỏ';
    }
    if((m=/^Băng giấy nào (dài|ngắn) nhất\?$/.exec(q.q))){
      const w=[...vis.matchAll(/<rect x="42" y="[\d.]+" width="(\d+)" height="28"/g)].map(x=>+x[1]),k=pos(right,3);
      assert(w.length===3&&distinct(w),q.q);
      assert.equal(w[k],m[1]==='dài'?Math.max(...w):Math.min(...w),q.q);
      return 'dài – ngắn';
    }
    if((m=/^Tháp nào (cao|thấp) nhất\?$/.exec(q.q))){
      const h=[...vis.matchAll(/width="34" height="(\d+)" rx="4"/g)].map(x=>+x[1]),k=pos(right,3);
      assert(h.length===3&&distinct(h),q.q);
      assert.equal(h[k],m[1]==='cao'?Math.max(...h):Math.min(...h),q.q);
      return 'cao – thấp';
    }
    if(q.q==='Hình nào khác loại?'){
      const groups=pictures(vis,[44]).map(t=>groupOf(t.t)),k=pos(right,4);
      assert.equal(groups.length,4,q.q);
      assert.equal(groups.filter(g=>g===groups[k]).length,1,q.q+' '+groups);
      assert.equal(new Set(groups).size,2,q.q+' '+groups);
      return 'khác loại';
    }
    if(q.q==='Hình nào đứng tiếp theo?'){
      const row=pictures(vis,[30]).map(t=>t.t),choices=pictures(vis,[42]).map(t=>t.t),k=pos(right,3);
      // Chu kì ngắn nhất khớp với cả dãy; dãy phải dài hơn hai chu kì thì bé mới thấy được quy luật.
      const L=[2,3].find(n=>row.every((x,i)=>i<n||x===row[i-n]));
      assert(L&&row.length>2*L&&new Set(row).size>1,q.q+' '+row);
      assert(choices.length===3&&distinct(choices),q.q);
      assert.equal(choices[k],row[row.length-L],q.q+' '+row);
      return 'quy luật';
    }
    if((m=/^Tranh nào có (.+) ở (trên|dưới) bàn\?$/.exec(q.q))){
      const tables=[...vis.matchAll(/<rect x="[\d.-]+" y="([\d.-]+)" width="84" height="10" rx="3" fill="#b45309"\/>/g)].map(x=>+x[1]),things=pictures(vis,[32]),k=pos(right,2);
      assert(tables.length===2&&things.length===2,q.q);
      const above=things.map((t,i)=>t.y<tables[i]);
      assert.deepEqual(above,[k===0,k===1].map(x=>m[2]==='trên'?x:!x),q.q);
      return 'trên – dưới';
    }
    if((m=/^Tranh nào có (.+) ở (trong|ngoài) hộp\?$/.exec(q.q))){
      const boxes=[...vis.matchAll(/<path d="M([\d.-]+) [\d.-]+V[\d.-]+H([\d.-]+)V/g)].map(x=>[+x[1],+x[2]]),things=pictures(vis,[30,34]),k=pos(right,2);
      assert(boxes.length===2&&things.length===2,q.q);
      const inside=things.map((t,i)=>t.x>boxes[i][0]&&t.x<boxes[i][1]);
      assert.deepEqual(inside,[k===0,k===1].map(x=>m[2]==='trong'?x:!x),q.q);
      return 'trong – ngoài';
    }
    if((m=/^Con vật nào ở (bên trái|giữa|bên phải)\?$/.exec(q.q))){
      const all=pictures(vis,[44]).map(t=>t.t),k=pos(right,3);
      assert.equal(k,['bên trái','giữa','bên phải'].indexOf(m[1]),q.q);
      const animal=V.LOAI[1][1].find(x=>x[0]===all[k]);
      assert(all.length===3&&distinct(all)&&q.ex.startsWith(cap(animal[1])+' đứng '),q.q+' '+q.ex);
      return 'trái – phải';
    }
    if((m=/^(Sau|Trước) (.+) là thứ mấy\?$/.exec(q.q))){
      const at=WEEK.findIndex(d=>d.toLowerCase()===m[2].toLowerCase()),expected=at+(m[1]==='Sau'?1:-1);
      assert(at>=0&&expected>=0&&expected<7,q.q);
      assert.equal(right,WEEK[expected],q.q);
      for(const o of others)assert(WEEK.includes(o));
      assert(!q.say,'Câu này để sổ tay đọc cả ba lựa chọn');
      return 'thứ trong tuần';
    }
    if((m=/^Đâu là chữ «(.)»\?$/.exec(q.q))){
      assert.equal(right,m[1]);
      assert(q.opts.length===3&&q.opts.every(o=>ABC.includes(o)),q.q);
      assert.equal(q.say,'Đâu là chữ '+V.DOC[m[1]]+'?');
      return 'nhận mặt chữ';
    }
    if((m=/^Chữ thường của chữ «(.)» là chữ nào\?$/.exec(q.q))){
      assert.equal(right,m[1].toLowerCase());
      assert(m[1]!==m[1].toLowerCase()&&q.opts.every(o=>ABC.includes(o)),q.q);
      return 'chữ in hoa';
    }
    if((m=/^Chữ in hoa của chữ «(.)» là chữ nào\?$/.exec(q.q))){
      assert.equal(right,m[1].toUpperCase());
      assert(ABC.includes(m[1])&&q.opts.every(o=>o!==o.toLowerCase()&&ABC.includes(o.toLowerCase())),q.q);
      return 'chữ in hoa';
    }
    if((m=/^Tiếng «(.+)» bắt đầu bằng chữ nào\?$/.exec(q.q))){
      const first=strip(m[1]).charAt(0);
      assert.equal(right,first,q.q);
      assert(vis.includes(V.HINHTU[m[1]]),q.q);
      for(const o of others)assert(!isVowel(o)&&!family(ALIKE,first).includes(o),q.q+' → '+o);
      return 'âm đầu';
    }
    if((m=/^Tiếng nào (có âm|bắt đầu bằng chữ) «(.)»\?$/.exec(q.q))){
      const c=m[2],word=o=>{const w=allWords.find(x=>V.HINHTU[x]+' '+x===o);assert(w,o);return strip(w)};
      assert.equal(m[1]==='có âm',isVowel(c),q.q);
      const has=w=>isVowel(c)?w.includes(c):w.charAt(0)===c;
      const confusing=w=>isVowel(c)?family(VOWELS,c).some(x=>w.includes(x)):family(ALIKE,c).includes(w.charAt(0));
      assert(has(word(right)),q.q+' → '+right);
      for(const o of others)assert(!confusing(word(o)),q.q+' → '+o);
      assert(distinct(plain(q.opts).map(o=>o.split(' ')[0])),q.q);
      for(const o of q.opts)assert(q.say.includes(o.split(' ').slice(1).join(' ')),'Lời đọc phải nêu cả ba tiếng: '+q.say);
      return 'tìm tiếng';
    }
    assert.fail('Câu chưa có cách tự giải: '+q.q);
  }

  const TRACE={1:1,2:1,19:1,20:1,21:1,22:1,23:1,24:1,26:1,27:1,28:1,29:1,30:1,31:1,34:2,35:2};
  let total=0;
  for(const b of lessons)for(let s=1;s<=60;s++){
    seed(env,b.id*1000+s);
    const round=[...D.luyen(b,D.nq)],where='vl1 bài '+b.id+' hạt '+s;
    const first=round.findIndex(q=>q.type!=='trace'),traces=round.filter(q=>q.type==='trace');
    assert.equal(traces.length,TRACE[b.id]||0,where);
    assert.equal(first,traces.length,where+': phần tập tô đứng đầu');
    assert(round.length-traces.length>=4&&round.length<=D.nq,where+' có '+round.length+' câu');
    assert(distinct(traces.map(q=>q.glyph)),where);
    for(const q of round){
      basics(q,where);total++;
      if(q.type==='trace'){assert(q.glyph&&q.say.startsWith('Con hãy tô theo '),where);seen('tập tô');continue}
      assert.equal(q.type,'mc',where);
      if(written(D,b,q)){assert(!q.quiet,where);continue}
      const kind=solve(q);seen(kind);
      // Bé chưa biết đọc: câu sinh ra phải có lời đọc riêng, trừ câu để sổ tay đọc luôn các lựa chọn.
      if(q.say)assert.equal(q.quiet,true,where);
      else assert(['thứ trong tuần','quy luật hình (bộ sinh dùng chung)'].includes(kind),where+': thiếu lời đọc cho «'+q.q+'»');
      // Lựa chọn toàn số thì xếp từ bé đến lớn và giữ nguyên thứ tự.
      if(q.opts.every(o=>/^\d+$/.test(o))){
        assert.deepEqual(plain(q.opts),plain(q.opts).sort((x,y)=>x-y),where);
        assert(q.keep===true&&Number.isInteger(q.ans),where);
      }
    }
  }
  for(const kind of ['tập tô','soạn sẵn: đúng – sai','soạn sẵn: chọn đáp án','đếm','đếm một loại','chọn nhóm','số đứng sau','số còn thiếu','nhiều hơn, ít hơn','thêm vào','bớt đi',
    'màu của chấm tròn','màu của đồ vật','nhận ra hình','đếm hình','dạng của đồ vật','to – nhỏ','dài – ngắn','cao – thấp','khác loại','quy luật','trên – dưới','trong – ngoài','trái – phải',
    'thứ trong tuần','nhận mặt chữ','chữ in hoa','âm đầu','tìm tiếng'])assert(counts[kind]>=40,'Quá ít câu loại «'+kind+'»: '+(counts[kind]||0));
  // Thẻ học: thẻ nào cũng dựng được, nút bấm để nghe có lời đọc
  let cards=0;
  for(const b of lessons){
    seed(env,b.id);
    for(const c of D.cards(b)){
      cards++;
      assert(c.t&&c.d&&!/undefined|NaN/.test(c.t+c.d+(c.vis||'')),'vl1 thẻ bài '+b.id);
      for(const m of c.d.matchAll(/data-say="([^"]*)"/g))assert(m[1].trim(),'vl1 thẻ bài '+b.id);
    }
  }
  console.log('Sẵn sàng vào lớp 1 · 40 bài × 60 lượt · '+total+' câu tự giải lại · '+cards+' thẻ · 29 chữ cái');
}

/* ---------- Sổ tay Chính tả ---------- */
function spelling(){
  const page=load('st/ct.html'),{env}=page,D=env.SOTAY,CT=env.MRGen.CT,KHO=plain(CT.KHO),TEN=plain(CT.TEN);
  const lessons=[...D.cd].flatMap(c=>[...c.bai]);
  assert.equal(D.key,'sotay-ct');
  assert.equal(D.cd.length,6);
  assert.deepEqual(lessons.map(b=>b.id),Array.from({length:27},(_,i)=>i+1));
  // Tách mục theo cách riêng của bài kiểm tra, rồi so với hàm tách của bộ sinh.
  const parse=s=>{
    const m=/^([^{}]*)\{([^{}|]+(?:\|[^{}|]+)+)\}([^{}]*)$/.exec(s);
    assert(m,'Mục sai khuôn: '+s);
    const join=x=>m[1]+(x==='gi'&&/^i/.test(strip(m[3]))?'g':x)+m[3];
    const ds=m[2].split('|');
    return {head:m[1],ds,tail:m[3],right:join(ds[0]),wrong:ds.slice(1).map(join),sentence:/[.!?]$/.test(m[3])};
  };
  const RIGHT=new Set(),WRONG=new Set(),bank={};
  let entries=0;
  for(const [k,list] of Object.entries(KHO)){
    assert(list.length>=19,'Kho «'+k+'» quá ít mục');
    assert(distinct(list),'Kho «'+k+'» có mục lặp');
    bank[k]=list.map(s=>{
      const x=parse(s),y=plain(CT.tach(s));
      assert.equal(y.dung,x.right,s);
      assert.deepEqual(y.sai,x.wrong,s);
      assert(distinct(x.ds)&&x.ds.length<=3,s);
      assert.equal(s,s.normalize('NFC'),s);
      assert.doesNotMatch(s,/\s{2}|^\s|\s$/,s);
      RIGHT.add(x.right);x.wrong.forEach(w=>WRONG.add(w));entries++;
      return x;
    });
  }
  assert.equal(Object.keys(KHO).length,19);
  assert(entries>=550,'Kho còn '+entries+' mục');
  // Không cách viết nào vừa được coi là đúng ở mục này vừa bị coi là sai ở mục khác.
  for(const w of WRONG)assert(!RIGHT.has(w),'Mâu thuẫn trong kho: «'+w+'»');
  assert.equal(plain(CT.tach('{r|d|gi}ì rào')).sai[1],'gì rào');

  // Quy tắc e, ê, i: k, gh, ngh chỉ đứng trước ba chữ ấy.
  for(const [k,front,back] of [['ck','k','c'],['ggh','gh','g'],['ngngh','ngh','ng']])for(const x of bank[k]){
    const next=strip(x.tail).charAt(0);
    assert('aăâeêioôơuưy'.includes(next),x.right);
    assert.deepEqual(x.ds,'eêi'.includes(next)?[front,back]:[back,front],x.right);
  }
  // Mẹo vần có âm đệm
  const glide=(k,vowels,expected,except=[])=>{
    let n=0;
    for(const x of bank[k])if(x.ds[0].length<=2&&new RegExp('^('+vowels+')').test(strip(x.tail))){
      if(except.includes(x.right)){assert.notEqual(x.ds[0],expected,x.right);continue}
      assert.equal(x.ds[0],expected,'Trái mẹo: '+x.right);n++;
    }
    assert(n>=4,'Kho «'+k+'» cần ít nhất 4 từ minh hoạ mẹo, mới có '+n);
  };
  glide('ln2','oa|oă|oe|uâ|uy','l');
  glide('chtr2','oa|oă|oe|uê','ch');
  glide('sx2','oa|oă|oe|uê','x',['soạn bài','kiểm soát']);
  glide('rdgi2','oa|oe|uê|uy','d');
  // Láy âm đầu: hai tiếng viết cùng một chữ
  const START=/^(ngh|ng|nh|gh|gi|kh|ph|th|tr|ch|qu|[bcdđghklmnpqrstvx])/;
  const onset=w=>(START.exec(strip(w).toLowerCase())||[''])[0];
  for(const [k,letters] of [['ln2',['l','n']],['rdgi2',['r','d','gi']]])for(const x of bank[k]){
    const syl=x.right.split(' ');
    if(syl.length!==2||x.sentence||!letters.includes(onset(syl[0]))||!letters.includes(onset(syl[1])))continue;
    assert.equal(onset(syl[0]),onset(syl[1]),'Từ láy khác âm đầu: '+x.right);
  }
  // Dấu hỏi – dấu ngã: cách viết sai chỉ khác đúng một dấu ấy
  const swap=s=>s.normalize('NFD').replace(/[\u0303\u0309]/g,c=>c==='\u0303'?'\u0309':'\u0303').normalize('NFC');
  for(const k of ['hoinga','hoinga2'])for(const x of bank[k]){
    assert.equal(x.wrong.length,1,x.right);
    assert.equal(x.wrong[0],x.head+swap(x.ds[0])+x.tail,x.right);
    assert(['hỏi','ngã'].includes(tone(x.ds[0])),x.right);
  }
  // Mẹo từ láy: ngang, sắc đi với hỏi; huyền, nặng đi với ngã. Những từ trái mẹo phải đúng là các từ đã ghi trong thẻ học.
  const odd=[];
  for(const x of bank.hoinga2){
    const other=tone((x.head+x.tail).trim()),mine=tone(x.ds[0]);
    assert(['ngang','sắc','huyền','nặng','hỏi','ngã'].includes(other),x.right);
    const expected=['ngang','sắc','hỏi'].includes(other)?'hỏi':'ngã';
    if(mine!==expected)odd.push(x.right);
  }
  assert.deepEqual(odd.sort(),['bền bỉ','khe khẽ','ngoan ngoãn','niềm nở']);
  const tip=lessons.find(b=>b.id===19).the.map(c=>c[1]).join(' ');
  for(const w of odd)assert(tip.includes(w),'Thẻ bài 19 cần nhắc từ trái mẹo «'+w+'»');
  // iu – iêu, ưu – ươu
  for(const x of bank.iuuu){
    const a=strip(x.ds[0]),b=strip(x.wrong[0].slice(x.head.length,x.wrong[0].length-x.tail.length));
    const rhyme=s=>(/(iêu|yêu|ươu|iu|ưu)$/.exec(s)||[])[1];
    assert(rhyme(a)&&rhyme(b)&&rhyme(a)!==rhyme(b),x.right);
    assert.equal(['iêu','yêu','iu'].includes(rhyme(a)),['iêu','yêu','iu'].includes(rhyme(b)),x.right);
  }
  // Vị trí dấu thanh: iê, yê, uô, ươ có âm cuối thì dấu ở chữ thứ hai; ia, ua, ưa thì dấu ở chữ thứ nhất.
  const marked=s=>{const chars=[...s.normalize('NFC')];const i=chars.findIndex(c=>tone(c)!=='ngang');return i<0?null:strip(chars[i])};
  for(const x of bank.dau){
    const base=strip(x.ds[0]);
    assert.equal(x.wrong.length,1,x.right);
    const bad=x.wrong[0].slice(x.head.length,x.wrong[0].length-x.tail.length);
    assert.equal(strip(bad),base,x.right);
    assert.equal(tone(bad),tone(x.ds[0]),x.right);
    assert.notEqual(marked(bad),marked(x.ds[0]),x.right);
    const closed=/(iê|yê|uô|ươ)(.)/.exec(base),open=/(ia|ua|ưa)$/.exec(base);
    assert(closed||open,x.right);
    assert.equal(marked(x.ds[0]),closed?closed[1].charAt(1):open[1].charAt(0),x.right);
    assert(!/^(qu|gi)a$/.test(base),x.right);
  }
  // Cặp chuyện – truyện: «truyện» chỉ khi nói về sách để đọc
  for(const x of bank.cap.filter(x=>x.ds.includes('truyện')))
    assert.equal(x.ds[0]==='truyện',/đọc|quyển|mượn/.test(x.head),x.right);

  // Viết hoa
  const title=w=>w.charAt(0)===w.charAt(0).toUpperCase()&&w.charAt(0)!==w.charAt(0).toLowerCase()&&w.slice(1)===w.slice(1).toLowerCase();
  const NAMES=new Map();
  const flat=s=>s.toLowerCase().replace(/-/g,' ');
  for(const k of ['nguoi','dia','hanviet'])for(const name of TEN[k]){
    assert(name.split(' ').every(title),name);
    const wrong=plain(CT.saiTen(name));
    assert(wrong.length>=2&&distinct(wrong)&&!wrong.includes(name)&&wrong.every(w=>flat(w)===flat(name)),name);
    NAMES.set(name,k);
  }
  for(const [kind,name] of TEN.loai){
    assert(kind===kind.toLowerCase()&&name.split(' ').every(title),kind+' '+name);
    NAMES.set(kind+' '+name,'loai');
  }
  for(const row of TEN.ngoai){
    assert(row.length===4&&distinct(row)&&row.every(w=>flat(w)===flat(row[0])),row[0]);
    // Mỗi bộ phận viết hoa chữ đầu, các tiếng sau trong bộ phận viết thường (riêng «đa» trong tên họa sĩ viết thường).
    for(const part of row[0].split(' ').filter(p=>p!=='đa'))assert(part.split('-').every((s,i)=>i?s===s.toLowerCase():title(s)),row[0]);
    NAMES.set(row[0],'ngoai');
  }
  for(const row of TEN.coquan){
    assert(row.length===3&&distinct(row)&&row.every(w=>flat(w)===flat(row[0])),row[0]);
    NAMES.set(row[0],'coquan');
  }

  // Luyện tập: mọi câu sinh ra đều đối chiếu lại với kho
  let total=0;
  const fill=(q,right,others)=>{
    // Chỗ trống dính liền phần còn lại của tiếng bằng kí tự nối U+2060 để không bị ngắt dòng ở giữa.
    const shown=/: «(.+)»$/.exec(q.q)[1],frame=shown.replace(/\u2060/g,'');
    assert.doesNotMatch(shown,/[^\s\u2060]…|…[^\s\u2060]/,q.q);
    assert.equal(frame.split('…').length,2,q.q);
    const put=o=>{const [a,b]=frame.split('…');return a+(o==='gi'&&/^i/.test(strip(b))?'g':o)+b};
    const x=Object.values(bank).flat().find(e=>e.right===put(right)&&e.head+'…'+e.tail===frame);
    assert(x,'Không thấy trong kho: '+put(right));
    assert.deepEqual(others.map(put).sort(),x.wrong.slice().sort(),q.q);
    assert(q.ex.includes('«'+x.right+'»'),q.q+' → '+q.ex);
    assert.doesNotMatch(q.ex,/\.»\./,q.ex);
    return x;
  };
  for(const b of lessons)for(let s=1;s<=60;s++){
    seed(env,b.id*1000+s);
    const round=[...D.luyen(b,D.nq)],where='ct bài '+b.id+' hạt '+s;
    assert.equal(round.length,D.nq,where);
    for(const q of round){
      basics(q,where);total++;
      assert.equal(q.type,'mc',where);
      if(written(D,b,q))continue;
      const right=q.opts[q.ans??0],others=plain(q.opts).filter(o=>o!==right);
      if(/^Điền chữ vào chỗ trống: /.test(q.q)){const x=fill(q,right,others);assert(x.ds[0].length<=3,q.q);seen('điền chữ')}
      else if(/^Chọn tiếng đúng để điền vào chỗ trống: /.test(q.q)){fill(q,right,others);seen('điền tiếng')}
      else if(q.q==='Cách viết nào đúng chính tả?'){
        const x=bank.sai.find(e=>e.right===right);
        assert(x&&!x.head&&!x.tail,q.q+' '+right);
        assert.deepEqual(others.slice().sort(),x.wrong.slice().sort(),right);
        seen('cách viết đúng');
      }else if(q.q==='Từ nào viết đúng chính tả?'){
        assert(RIGHT.has(right)&&q.opts.length===3,where+' '+right);
        for(const o of others)assert(WRONG.has(o)&&!RIGHT.has(o),where+' '+o);
        seen('từ viết đúng');
      }else if(q.q==='Từ nào viết sai chính tả?'){
        assert(WRONG.has(right)&&!RIGHT.has(right)&&q.opts.length===3,where+' '+right);
        for(const o of others)assert(RIGHT.has(o),where+' '+o);
        assert(q.ex.startsWith('«'+right+'» viết sai. Viết đúng là «'),q.ex);
        seen('từ viết sai');
      }else if(/viết (hoa )?đúng\?$/.test(q.q)||q.q==='Cách viết nào đúng?'){
        assert(NAMES.has(right),where+' '+right);
        assert.equal(q.opts.length,3,where);
        for(const o of others)assert(!NAMES.has(o)&&flat(o)===flat(right),where+' '+o);
        assert(q.ex.includes(right.split(' ').at(-1)),q.ex);
        seen('viết hoa: '+NAMES.get(right));
      }else assert.fail('Câu chưa có cách đối chiếu: '+q.q);
    }
  }
  for(const kind of ['điền chữ','điền tiếng','cách viết đúng','từ viết đúng','từ viết sai','viết hoa: nguoi','viết hoa: dia','viết hoa: loai','viết hoa: ngoai','viết hoa: hanviet','viết hoa: coquan'])
    assert(counts[kind]>=40,'Quá ít câu loại «'+kind+'»: '+(counts[kind]||0));
  // Mỗi kho đều được ít nhất một bài dùng tới
  const used=new Set(lessons.flatMap(b=>plain(b.g)).map(g=>g[1].k).filter(Boolean));
  assert.deepEqual([...used].sort(),Object.keys(KHO).sort());
  console.log('Sổ tay Chính tả · 27 bài × 60 lượt · '+total+' câu đối chiếu lại với kho '+entries+' mục · 19 nhóm lỗi');
}

/* ---------- Câu soạn sẵn: không để lộ đáp án qua độ dài ---------- */
function fairness(){
  for(const [file,name] of [['st/vl1.html','Sẵn sàng vào lớp 1'],['st/ct.html','Sổ tay Chính tả']]){
    const D=load(file).env.SOTAY,items=[...D.cd].flatMap(c=>[...c.bai]).flatMap(b=>plain(b.hoi));
    const tf=items.filter(x=>x[0]==='+'||x[0]==='-'),mc=items.filter(x=>!['+','-','>'].includes(x[0]));
    const plus=tf.filter(x=>x[0]==='+').length;
    assert(Math.abs(2*plus-tf.length)<=tf.length*.25,name+': đúng '+plus+' / sai '+(tf.length-plus));
    // Bỏ hình đứng đầu lựa chọn rồi mới đo độ dài.
    const len=o=>String(o).replace(/^[^\p{L}\p{N}]+/u,'').length;
    const longest=mc.filter(x=>{const o=x.slice(1).filter(v=>String(v).charAt(0)!=='=');return o.slice(1).every(v=>len(v)<len(o[0]))}).length;
    assert(longest<=mc.length*.4,name+': '+longest+'/'+mc.length+' câu có đáp án đúng dài nhất');
    for(const x of mc){const o=x.slice(1).filter(v=>String(v).charAt(0)!=='=');assert(o.length===3&&distinct(o),name+': '+x[0])}
    // Mỗi câu hỏi, mỗi phát biểu chỉ xuất hiện một lần trong cả sổ.
    assert(distinct(mc.map(x=>x[0])),name+': có câu hỏi trùng lời');
    assert(distinct(tf.map(x=>x[1])),name+': có phát biểu trùng lời');
    console.log(name+' · '+mc.length+' câu chọn đáp án ('+longest+' câu đáp án đúng dài nhất) · '+plus+' phát biểu đúng, '+(tf.length-plus)+' phát biểu sai');
  }
}

/* ---------- Trang, danh mục, Vườn trí nhớ ---------- */
function wiring(){
  const garden=read('vuon/questions.js'),data=plain(vm.runInNewContext(read('hs-data.js')+';({HS_SACH:window.HS_SACH})',{window:{}}).HS_SACH);
  const catalog=plain(vm.runInNewContext(read('catalog.js')+';({DAO,KHOA})'));
  for(const [id,key,count,group] of [['vl1','sotay-vl1',40,'lop-1'],['ct','sotay-ct',27,'mo-rong']]){
    const html=read('st/'+id+'.html'),scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
    const chain=['gen-mr.js','gen-mr-'+id+'.js','sotay-mr.js','d-'+id+'.js'];
    assert.deepEqual(scripts.slice(scripts.indexOf('tts.js')+1,scripts.indexOf('sotay.js')),chain,id);
    assert.deepEqual(scripts.slice(0,3),['../hs.js','../oli.js','../oli-ui.js'],id);
    assert(garden.includes("group('"+id+"', 'gen-mr', 'gen-mr-"+id+"', 'sotay-mr');"),id);
    for(const [built,source] of [['st/d-'+id+'.js','data/'+id+'.js'],['st/gen-mr-'+id+'.js','shared/gen-mr-'+id+'.js']]){
      assert.equal(read(built),read('../_nguon/'+source),built);
      assert.doesNotMatch(read(built),/https?:\/\//,built);
    }
    assert.doesNotMatch(html,/https?:\/\//,id);
    const book=data.find(b=>b.k===key),D=load('st/'+id+'.html').env.SOTAY;
    assert(book&&book.u==='st/'+id+'.html'&&book.n===group,key);
    assert.deepEqual(book.b.map(b=>[b[0],b[1]]),[...D.cd].flatMap(c=>[...c.bai]).map(b=>[b.id,b.ten]),key);
    assert.deepEqual(book.b.map(b=>b[2]),[...D.cd].flatMap(c=>[...c.bai]).map(b=>b.on?1:0),key);
    assert.equal(book.b.length,count);
    assert.equal(data.filter(b=>b.k===key).length,1,key);
    for(const c of D.cd)assert.doesNotThrow(()=>read('st/img/isl/'+c.isl+'.webp'),key+' '+c.isl);
  }
  assert.equal(read('st/sotay.js'),read('../_nguon/shared/sotay.js'));
  const extra=catalog.DAO['mo-rong'].so.find(s=>s.id==='chinh-ta');
  assert(extra&&extra.u==='st/ct.html'&&extra.s.includes('27 bài'));
  assert.equal(catalog.DAO['mo-rong'].so.length,10);
  assert.deepEqual(catalog.KHOA.map(k=>[k.id,k.u,k.lop.join()]),[['vao-lop-1','st/vl1.html','1'],['cuu-chuong','cuu-chuong/index.html','2,3,4']]);
  for(const k of catalog.KHOA)assert.doesNotThrow(()=>read(k.u),k.u);
  assert(catalog.KHOA[0].s.includes('40 bài')&&catalog.KHOA[1].s.includes('30 bài'));
  console.log('Trang và danh mục · 2 sổ tay mới khớp nguồn, khớp hồ sơ và Vườn trí nhớ · không gọi máy chủ ngoài');
}
preschool();
spelling();
fairness();
wiring();
