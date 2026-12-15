// Kiểm tra Sổ tay Phonics: dữ liệu, phát âm (đối chiếu từ điển CMU đã xuất ra work/ph-pron.json) và từng loại đề được sinh ra.
// Chạy: python3 tools/ph-pron.py && node tools/test-ph.js   (N=số vòng mỗi bài, mặc định 300)
const fs=require('fs'),vm=require('vm'),R='/home/claude/bk',N=+process.env.N||300;
const PRON=JSON.parse(fs.readFileSync(R+'/work/ph-pron.json','utf8'));
let tts=true;const sb={console};sb.window=sb;sb.BKTTS={has:()=>tts};vm.createContext(sb);
vm.runInContext(fs.readFileSync(R+'/work/shared/sotay-ph.js','utf8'),sb);vm.runInContext(fs.readFileSync(R+'/work/data/phon.js','utf8'),sb);
const S=sb.SOTAY;let loi=0;const DA={};const E=m=>{loi++;if(!DA[m]){DA[m]=1;if(Object.keys(DA).length<=60)console.log('  LỖI '+m)}};
const DAU={b:'B',p:'P',d:'D',t:'T',m:'M',n:'N',f:'F',v:'V',s:'S',z:'Z',c:'K',k:'K',g:'G',h:'HH',j:'JH',w:'W',y:'Y',l:'L',r:'R'};
const DOI={sh:[['SH']],ch:[['CH']],th:[['TH'],['DH']],ng:[['NG']],ck:[['K']],wh:[['W']],ph:[['F']]};
const BAI={10:[['AE']],11:[['EH']],12:[['IH']],13:[['AA'],['AO']],14:[['AH']],22:[['EY']],23:[['AY']],24:[['OW']],25:[['UW']],27:[['EY']],28:[['IY']],29:[['OW']],30:[['AY']],
  32:[['UW']],33:[['UH']],34:[['AA','R']],35:[['AO','R']],36:[['ER']],37:[['AW']],38:[['OY']]};
const VOW=new Set('AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW'.split(' '));
const pr=w=>PRON[w.toLowerCase()]||[];
const inSeq=(p,s)=>{for(let i=0;i+s.length<=p.length;i++){let ok=true;for(let j=0;j<s.length;j++)if(p[i+j]!==s[j]){ok=false;break}if(ok)return true}return false};
const has=(w,seqs)=>pr(w).some(p=>seqs.some(s=>inSeq(p,s))),lacks=(w,seqs)=>pr(w).length>0&&!has(w,seqs);
const starts=(w,ph)=>pr(w).some(p=>p[0]===ph),notStarts=(w,ph)=>pr(w).length>0&&pr(w).every(p=>p[0]!==ph);
const tail=p=>{const i=p.findIndex(x=>VOW.has(x));return p.slice(i).join(' ')};
const rhyme=(a,b)=>pr(a).some(p=>pr(b).some(q=>tail(p)===tail(q)));
// ---------- A. dữ liệu ----------
const W={},units=S._all,byId={};units.forEach(u=>byId[u.id]=u);
const OK12=new Set([0x1FA70,0x1FA71,0x1FA72,0x1FA73,0x1FA78,0x1FA79,0x1FA7A,0x1FA80,0x1FA81,0x1FA82,0x1FA90,0x1FA91,0x1FA92,0x1FA93,0x1FA94,0x1FA95]);
const MOI=new Set([0x1F90C,0x1F972,0x1F977,0x1F978,0x1F9A3,0x1F9A4,0x1F9AB,0x1F9AC,0x1F9AD,0x1F9CB,0x1F6D6,0x1F6D7,0x1F6FB,0x1F6FC,0x1F6DD,0x1F6DE,0x1F6DF,0x1F7F0,0x1F979,0x1F9CC]);
const src=fs.readFileSync(R+'/work/data/phon.js','utf8');
for(const ch of src){const c=ch.codePointAt(0);if(c===0x200D)E('có ký tự nối ZWJ');if((c>=0x1FA74&&c<=0x1FAFF&&!OK12.has(c))||MOI.has(c))E('emoji quá mới: '+ch+' U+'+c.toString(16))}
let prev=0,nTu=0,nCau=0;
units.forEach(u=>{if(u.id<=prev)E('số bài không tăng: '+u.id);prev=u.id;
  if(u.on){const rs=typeof u.on[0]==='number'?[u.on]:u.on;rs.forEach(r=>{for(let i=r[0];i<=r[1];i++)if(!byId[i])E('bài ôn '+u.id+' trỏ tới bài không có: '+i)});return}
  if(u.tu.length<6)E('bài '+u.id+' có ít hơn 6 từ');if(!u.mota)E('bài '+u.id+' thiếu mô tả');
  const mo=u.mau.filter(m=>{const k=m[0].split(/\s+/).length;return k>=3&&k<=8});if(mo.length<2)E('bài '+u.id+' cần ít nhất 2 câu dài 3–8 từ');
  u.mau.forEach(m=>{nCau++;if(!/[.!?]$/.test(m[0])||!m[1])E('câu thiếu dấu kết hoặc nghĩa: '+m[0])});
  const vs=new Set(),es=new Set();
  u.tu.forEach(w=>{nTu++;const k=w.w.toLowerCase();if(W[k])E('từ lặp: '+w.w+' (bài '+W[k].u.id+' và '+u.id+')');W[k]=w;
    if(!pr(w.w).length)E('không có phát âm: '+w.w);if(!w.v)E('thiếu nghĩa: '+w.w);if(/, /.test(w.v))E('nghĩa có dấu phẩy: '+w.w);
    if(vs.has(w.v))E('trùng nghĩa trong bài '+u.id+': '+w.v);vs.add(w.v);if(w.e){if(es.has(w.e))E('trùng hình trong bài '+u.id+': '+w.e);es.add(w.e)}
    if(u.nhom!=='tu'){if(!w.g||w.i<0)E('thiếu [âm]: '+w.w);if(u.nhom==='e'&&!/e$/.test(w.w))E('từ chữ e kì diệu không kết thúc bằng e: '+w.w)}})});
// ---------- B. phát âm ----------
const tg=w=>w.u.nhom==='dau'?null:(w.u.nhom==='doi'?DOI[w.g.toLowerCase()]:BAI[w.u.id]);
Object.keys(S._nhom).forEach(nh=>{if(nh==='tu')return;const ws=S._nhom[nh];
  ws.forEach(w=>{
    if(nh==='dau'){const ph=DAU[w.g.toLowerCase()];if(!ph)E('chữ đầu lạ: '+w.w);else{if(w.i!==0)E('âm đầu không ở đầu từ: '+w.w);if(!starts(w.w,ph))E('«'+w.w+'» không bắt đầu bằng âm '+ph+': '+JSON.stringify(pr(w.w)))}
      ws.forEach(x=>{if(x.k!==w.k&&!notStarts(x.w,ph))E('«'+x.w+'» (khác nhóm chữ) lại bắt đầu bằng âm '+ph+' của «'+w.w+'»')});return}
    const t=tg(w);if(!t){E('chưa khai báo âm đích cho «'+w.w+'» (bài '+w.u.id+')');return}
    if(!has(w.w,t))E('«'+w.w+'» không chứa âm đích '+JSON.stringify(t)+': '+JSON.stringify(pr(w.w)));
    ws.forEach(x=>{if(x.k!==w.k&&!lacks(x.w,t))E('«'+x.w+'» (bài '+x.u.id+') chứa âm đích của «'+w.w+'» (bài '+w.u.id+'): '+JSON.stringify(pr(x.w)))})});
  if(nh==='ngan')ws.forEach(w=>ws.forEach(x=>{if(w===x)return;const a=w.w.slice(w.i)===x.w.slice(x.i),b=rhyme(w.w,x.w);if(a!==b)E('vần theo chữ và theo âm lệch nhau: '+w.w+' / '+x.w)}))});
const ks=Object.keys(W);for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){if(pr(ks[i]).some(p=>pr(ks[j]).some(q=>p.join(' ')===q.join(' '))))E('hai từ đồng âm: '+ks[i]+' / '+ks[j])}
// ---------- C. đề sinh ra ----------
const strip=h=>String(h||'').replace(/<[^>]+>/g,''),low=s=>String(s).toLowerCase(),dem={},CAU=new Set();units.forEach(u=>u.mau.forEach(m=>CAU.add(m[0]+'|'+m[1])));
function check(q,u){dem[q.tag]=(dem[q.tag]||0)+1;const at='bài '+u.id+' ['+q.tag+'] '+q.q+' → ';
  if(q.type==='order'){const m=/^Xếp thành câu: «(.+)»$/.exec(q.q);if(!m||!CAU.has(q.words.join(' ')+(q.end||'')+'|'+m[1]))E(at+'câu xếp không khớp dữ liệu');if(q.words.length<3||q.words.length>8)E(at+'số từ');return}
  const o=q.opts;if(!Array.isArray(o)||o.some(x=>!String(x).length))return E(at+'đáp án rỗng');
  if(new Set(o.map(low)).size!==o.length)return E(at+'đáp án trùng: '+o.join(' | '));if(!q.ex&&q.tag!=='Đúng hay sai'&&q.tag!=='Chọn đáp án đúng')E(at+'thiếu giải thích');
  if(q.tag==='Đúng hay sai'){if(o.length!==2||!(q.ans===0||q.ans===1))E(at+'đúng/sai hỏng');return}
  if(o.length<3||o.length>4)E(at+'cần 3–4 đáp án: '+o.join(' | '));
  const c=o[0],ds=o.slice(1);
  if(q.tag==='Chọn đáp án đúng')return;
  if(q.tag==='Điền chữ'){const m=/^Chọn chữ điền vào chỗ trống để được từ «(.+)»: (.+)$/.exec(q.q);if(!m)return E(at+'đề lạ');const w=W[low(m[2].replace('___',c))];
    if(!w||w.v!==m[1]||w.g!==c)return E(at+'điền «'+c+'» không ra đúng từ');if(low(q.en)!==low(w.w))E(at+'tiếng đọc lệch');
    ds.forEach(d=>{const x=W[low(m[2].replace('___',d))];if(x&&(x===w||x.v===w.v))E(at+'chữ gây nhiễu «'+d+'» cũng ra từ đúng')});return}
  if(q.tag==='Cùng âm'){const m=W[low(strip(q.vis))];if(!m)return E(at+'không tìm thấy từ mẫu');if(low(q.en)!==low(m.w)||!q.auto)E(at+'tiếng đọc lệch');
    if(m.u.nhom==='dau'){const ph=DAU[low(m.g)];if(!starts(c,ph))E(at+'«'+c+'» không cùng âm đầu');ds.forEach(d=>{if(!notStarts(d,ph))E(at+'«'+d+'» cũng cùng âm đầu')})}
    else{const t=tg(m);if(!has(c,t))E(at+'«'+c+'» không có âm đích');ds.forEach(d=>{if(!lacks(d,t))E(at+'«'+d+'» cũng có âm đích')})}return}
  if(q.tag==='Âm khác'){let m=/^Từ nào KHÔNG bắt đầu bằng âm «(.+)»\?$/.exec(q.q);
    if(m){const ph=DAU[low(m[1])];if(!notStarts(c,ph))E(at+'«'+c+'» vẫn bắt đầu bằng âm đó');ds.forEach(d=>{if(!starts(d,ph)||low(d[0])!==low(m[1]))E(at+'«'+d+'» không bắt đầu bằng âm đó')});return}
    m=/^Từ nào KHÔNG có âm «(.+)» như trong «(.+)»\?$/.exec(q.q);if(!m||!W[low(m[2])])return E(at+'đề lạ');const mw=W[low(m[2])],t=tg(mw);if(mw.g!==m[1])E(at+'nhãn âm lệch');
    if(!lacks(c,t))E(at+'«'+c+'» vẫn có âm đó');ds.forEach(d=>{if(!has(d,t))E(at+'«'+d+'» không có âm đó')});return}
  if(q.tag==='Vần'){const m=/^Từ nào vần với «(.+)»\?$/.exec(q.q);if(!m)return E(at+'đề lạ');if(low(c)===low(m[1])||!rhyme(c,m[1]))E(at+'«'+c+'» không vần');ds.forEach(d=>{if(rhyme(d,m[1]))E(at+'«'+d+'» cũng vần')});return}
  if(q.tag==='Ghép âm'){const m=/^Ghép các âm «(.+)» ta được từ nào\?$/.exec(q.q);if(!m||m[1].split(' · ').join('')!==c||!W[low(c)])E(at+'ghép âm không ra đáp án');return}
  if(q.tag==='Nghe'){if(q.en!==c||!q.auto)E(at+'tiếng đọc lệch');o.forEach(x=>{if(!W[low(x)])E(at+'đáp án không phải từ trong sổ: '+x)});return}
  if(q.tag==='Nhìn hình, chọn từ'){const e=strip(q.vis),w=W[low(c)];if(!w||w.e!==e)return E(at+'hình không khớp từ');ds.forEach(d=>{const x=W[low(d)];if(!x||x.e===e||x.v===w.v)E(at+'từ gây nhiễu «'+d+'» trùng hình hoặc nghĩa')});return}
  if(q.tag==='Từ vựng'){const m=/^Từ «(.+)» nghĩa là gì\?$/.exec(q.q),w=m&&W[low(m[1])];if(!w||w.v!==c)E(at+'nghĩa không khớp');return}
  E(at+'loại đề chưa có phép kiểm')}
let tong=0;
units.forEach(u=>{const tags=new Set();
  for(const on of [true,false]){tts=on;for(let i=0;i<N;i++){const qs=S.luyen(u,S.nq);if(qs.length!==S.nq){E('bài '+u.id+' ('+(on?'có':'không')+' tiếng): chỉ ra được '+qs.length+'/'+S.nq+' câu');break}
    const keys=new Set(qs.map(q=>q.q+'|'+(q.vis||'')+'|'+(q.opts?q.opts[0]:q.words.join(' '))));if(keys.size!==qs.length)E('bài '+u.id+': trùng câu trong một lượt');
    qs.forEach(q=>{tong++;tags.add(q.tag);check(q,u)})}}
  if(!u.on&&u.nhom!=='tu'&&tags.size<5)E('bài '+u.id+' ít loại đề: '+[...tags].join(', '));
  const cs=S.cards(u);if(cs.length<2)E('bài '+u.id+' ít thẻ học');cs.forEach(c=>{if(!c.t||!(c.d||c.more))E('bài '+u.id+': thẻ rỗng')})});
console.log('phon: '+S.cd.length+' đảo, '+units.length+' bài ('+units.filter(u=>u.on).length+' bài ôn), '+nTu+' từ, '+nCau+' câu; đã thử '+tong+' đề');
console.log('  theo loại: '+Object.keys(dem).sort().map(k=>k+' '+dem[k]).join(' · '));
console.log('  lỗi: '+loi);process.exit(loi?1:0);
