/* Trang học dùng lại danh mục, hồ sơ và cách tính thưởng của Oli. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const art = window.oliIcon, O = window.OLI_LOI;
  const esc = value => String(value).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const books = new Map(HS_SACH.map(s => [s.u, s]));
  const chess = {m:'chess',id:'co-vua',t:OliChessBook.t,u:OliChessBook.u};
  books.set(chess.u,OliChessBook);
  const code = {m:'code',id:'lap-trinh',t:OliCodeBook.t,u:OliCodeBook.u};
  books.set(code.u,OliCodeBook);
  const workshop={m:'chest',id:'xuong',t:OliStudioBook.t,u:OliStudioBook.u};
  books.set(workshop.u,OliStudioBook);
  // Khóa học hiện theo lớp. Bảng cửu chương còn có mặt ở Khám phá.
  const times=KHOA.find(k=>k.id==='cuu-chuong');
  books.set(times.u,OliTimesBook);
  const order = ['toan','tv','ta','tnxh','kh','lsdl','dd','th','cn'];
  const accent = {
    chest:'#ffa72b',code:'#3779df',chess:'#14b8a0',cc:'#f76707',vl1:'#12b886',ct:'#e64980',tv:'#ff7162',ta:'#9666f5',dd:'#ff6090',tnxh:'#6ec337',kh:'#0fb998',
    cn:'#5f87ea',th:'#5b84ec',lsdl:'#05af9c',an:'#a36dee',mt:'#ff9c30',
    tc:'#4286e9',tn:'#11b59d',game:'#9262ef',thi:'#ffab1d',kns:'#ff657c',tdm:'#38b3ff',
    tien:'#ffae00',noi:'#9964f8',phon:'#7768fc',duan:'#ff9b25',khoa:'#18b99f',tin:'#15afa7'
  };
  const menu = [
    ['book','Học tập','learn'],['compass','Khám phá','mo-rong'],['game','Phòng chơi','phong-choi'],
    ['chess','Cờ vua','co-vua/index.html'],['map','Bản đồ','ban-do.html'],['target','Nhiệm vụ','nay'],['trophy','Xếp hạng','xh'],
    ['medal','Huy hiệu','hh'],['shop','Cửa hàng','ch'],['more','Thêm','more']
  ];
  const sheet = $('#sheet');
  let grade, page, compact = false;
  function gradeOf(h) { return h.lop >= 1 && h.lop <= 5 ? h.lop : 1 }
  function navItem([icon, label, key]) {
    const href = key === 'learn' ? '#lop-'+grade : DAO[key] ? '#'+key : key.endsWith('.html') ? key : '';
    const tag = href ? 'a' : 'button';
    const action = href ? 'href="'+href+'"' : key === 'more' ? 'data-panel="more"' : 'data-oli="mo" data-t="'+key+'"';
    return '<'+tag+' class="nav-item item-'+key.split(/[./]/)[0]+'" '+action+(page===key?' aria-current="page"':'')+'>'+art(icon)+'<span>'+label+'</span></'+tag+'>';
  }
  function avatar(h) {
    const frame = OLI.khung(h.id);
    return '<span class="avatar'+(frame?' oli-k-'+frame:'')+'" style="--user:'+h.mau+'" aria-hidden="true">'+
      (h.hinh==='🐻'?art('bear'):esc(h.hinh))+'</span>';
  }
  const num = n => n.toLocaleString('vi-VN');
  function toolbar(h,s) {
    $('#grade-label').textContent = 'Lớp '+grade;
    $('#grade').setAttribute('aria-label','Chọn lớp, đang xem lớp '+grade);
    $('#navigation').innerHTML = menu.map(navItem).join('');
    $('#account').innerHTML = avatar(h)+'<b>'+esc(HS.goi(h))+'</b>'+art('down');
    $('#wallet').innerHTML = [
      ['flame',s.st.n,'ngày liên tiếp','nay'], ['gem',s.gem,'ngọc','ch'], ['xp',s.xp,'XP','nay']
    ].map(([icon,n,unit,tab]) => '<button data-oli="mo" data-t="'+tab+'" class="currency '+icon+'" aria-label="'+num(n)+' '+unit+'">'+art(icon)+
      (n>=10000?Math.floor(n/1000)+'k':num(n))+(unit==='XP'?'<span>XP</span>':'')+'</button>').join('');
  }
  function progress(a,b) {
    return '<span class="track"><i style="width:'+Math.min(100,100*a/Math.max(1,b))+'%"></i></span>';
  }
  function week(s) {
    const now = O.dIdx(Date.now()), start = now - (O.thu(now)+6)%7;
    return ['T2','T3','T4','T5','T6','T7','CN'].map((label,i) => {
      const day = start+i, learned = s.st.ng.includes(day), kept = s.st.bg.includes(day);
      return '<span class="day '+(day===now?'today ':'')+(learned?'checked':kept?'kept':'')+'" title="'+O.dStr(day)+'">'+label+
        '<i>'+(learned?art('check'):kept?'◆':day===now?'•':'')+'</i></span>';
    }).join('');
  }
  function sidebar(s) {
    const d = s.day, icons = {xp:'xp',bai:'book',dich:'target',sao:'star',mon:'compass',lien:'flame',mr:'map',on:'book',len:'medal'};
    const missions = d.q.map(q => {
      const task = O.NV[q.id], got = q.done ? q.need : Math.min(q.need,task.v(d));
      return '<li class="'+(q.done?'done':'')+'">'+art(icons[q.id])+'<div><b>'+esc(task.t(q.need))+'</b>'+
        '<div class="meter">'+progress(got,q.need)+'<small>'+got+'/'+q.need+'</small></div></div></li>';
    }).join('');
    $('#progress').innerHTML =
      '<section class="box goal"><div class="heading"><h2>Mục tiêu hôm nay</h2><button class="text-link" data-oli="mo" data-t="nay" data-goal>Đổi</button></div>'+
        '<div class="goal-detail">'+art('xp')+'<div><strong>'+num(d.xp)+' <span>/ '+s.goal+' XP</span></strong>'+progress(d.xp,s.goal)+'</div></div></section>'+
      '<section class="box tasks"><div class="heading"><h2>Nhiệm vụ</h2><button class="text-link" data-oli="mo" data-t="nay">Xem tất cả</button></div>'+
        '<ul>'+missions+'</ul><div class="reward">'+art('chest')+'<span>'+(d.chest?'Em đã mở rương hôm nay!':'Hoàn thành cả 3 để mở rương!')+'</span></div></section>'+
      '<section class="box streak"><div class="heading"><h2>Chuỗi ngày học</h2><button data-oli="mo" data-t="nay" class="flame currency" aria-label="Chuỗi '+s.st.n+' ngày">'+art('flame')+s.st.n+'</button></div>'+
        '<div class="week">'+week(s)+'</div></section>';
  }
  function saved(h,s) {
    const data = HS.doc(h.id,'bk.'+s.k,null);
    return data?.s || {};
  }
  // Đề xuất bài trong lớp đang xem và các môn chung. Các ứng dụng độc lập tự mở màn chọn bài.
  function next(h, items) {
    const log = HS.doc(h.id,'nk',[]);
    const last = Array.isArray(log) && log.slice().reverse().find(r => Array.isArray(r) && items.some(b=>books.get(b.u)?.k===r[1]));
    const work = items.includes(workshop) && HS.doc(h.id,'bk.xuong',null);
    const pending = work?.last && HS.doc(h.id,'xuongwork',null)?.[work.last];
    const recent = pending && pending.done<3 ? workshop : last && items.find(b=>books.get(b.u)?.k===last[1]);
    if(recent===workshop && pending?.done<3){
      const x = OliStudioBook.b.find(x=>x[0]===work.last);
      if(x)return {url:workshop.u+'#bai-'+x[0],label:workshop.t+' · '+x[1],resume:true};
    }
    for (const b of recent ? [recent,...items.filter(x=>x!==recent)] : items) {
      const s = books.get(b.u);
      if (!s) {
        if (recent) continue;
        return {url:b.u, label:b.t.replace(/^Sổ tay /,''), resume:false};
      }
      const stars = saved(h,s);
      const courseLast = ['co-vua','lap-trinh','xuong','cuu-chuong'].includes(s.k) && HS.doc(h.id,'bk.'+s.k,null)?.last;
      const from = courseLast ? Math.max(0,s.b.findIndex(x=>x[0]===courseLast)) :
        b===recent ? s.b.findIndex(x=>String(x[0])===String(last[2]))+1 : 0;
      const lesson = s.b.slice(from).concat(s.b.slice(0,from)).find(x=>!(stars[x[0]]>=1));
      if (lesson) return {url:b.u+'#bai-'+encodeURIComponent(lesson[0]),label:b.t.replace(/^Sổ tay /,'')+' · '+lesson[1],resume:!!recent};
    }
    return {url:items[0].u,label:'Ôn lại các bài đã học',resume:true};
  }
  function banner(h,items,s) {
    if (s.day.xp >= Math.max(150,3*s.goal)) {
      return '<section class="hero"><div><h1>Giỏi lắm!</h1><p>Hôm nay em đã học rất nhiều. Cùng Oli nghỉ mắt và vận động một chút nhé!</p></div><img class="sprout" src="oli-sprout.svg" alt=""></section>';
    }
    const explore = page==='mo-rong';
    const n = next(h,items);
    const title = explore?'Khám phá':h.ten?'Chào '+h.ten+'!':'Chào bạn nhỏ!';
    const first = explore && !n.resume;
    const subtitle = first?OliStudioBook.b.length+' tình huống thực hành từ 9 sổ tay':n.label;
    const link = first?workshop.u:n.url;
    const button = first?'Vào xưởng':n.resume?'Học tiếp':'Bắt đầu học';
    return '<section class="hero"><div><h1>'+esc(title)+'</h1><p>'+esc(subtitle)+'</p>'+
      '<a href="'+esc(link)+'" class="primary">'+button+art('next')+'</a></div><img class="sprout" src="oli-sprout.svg" alt=""></section>';
  }
  function card(h,b) {
    const game = !!b.p, m = game ? b.m==='thi'?'thi':'game' : b.m;
    const title = b.t.replace(/^Sổ tay /,'').replace('Tự nhiên · Xã hội','Tự nhiên và Xã hội').replace('Lịch sử · Địa lí','Lịch sử và Địa lí');
    const book = books.get(b.u);
    const stars = book && saved(h,book);
    const completed = book && book.b.filter(x=>stars[x[0]]>=1).length;
    const desc = book ? completed+' / '+book.b.length+' bài' : game ? b.id==='phong-thi'?'Lớp 3, 4, 5':'Chơi ngay' : (b.s.split(' · ')[1]||'Mở sổ tay');
    return '<a class="subject" href="'+esc(b.u)+'" data-id="'+b.id+'" data-mon="'+m+'" data-kind="'+(game?'game':'book')+'" style="--accent:'+(accent[m]||'#239fff')+'">'+
      '<span class="drawing">'+(m==='code'?'<img class="art" src="lap-trinh/bot.svg" alt="">':art(m))+'</span><span class="topic"><b>'+esc(title)+'</b><small>'+esc(desc)+(book?'':art('right'))+'</small>'+
      (book?progress(completed,book.b.length):'')+'</span></a>';
  }
  // Môn và bài được giữ khi chuyển qua lại giữa các mục của cùng một hồ sơ.
  let room = {};
  function gameShelf(h) {
    const list=HS_SACH.filter(s=>s.n==='lop-'+grade||s.n==='chung'||s.n==='mo-rong');
    const key=h.id+'-'+grade;
    if(room.key!==key)room={key,book:list.find(s=>s.u==='st/ta'+grade+'.html')?.k};
    const book=list.find(s=>s.k===room.book)||list[0];
    const progress=saved(h,book);
    const lesson=book.b.find(b=>String(b[0])===room.lesson)||book.b.find(b=>!progress[b[0]])||book.b[0];
    const option=(id,title,on)=>'<option value="'+esc(id)+'"'+(on?' selected':'')+'>'+esc(title)+'</option>';
    const pairs=/^st\/(ta[1-5]|phon)\.html$/.test(book.u);
    return '<h2>Chơi theo bài học</h2><div class="mg-filters"><label>Môn học<select id="mg-book">'+
      list.map(s=>option(s.k,s.t.replace(/^Sổ tay /,''),s===book)).join('')+
      '</select></label><label>Bài học<select id="mg-lesson">'+book.b.map((b,i)=>option(b[0],(i+1)+'. '+b[1],b===lesson)).join('')+
      '</select></label></div>'+OliMini.catalogue(pairs,book.u+'#choi-'+lesson[0])+
      (pairs?'':'<p class="mg-tip">Chọn Tiếng Anh hoặc Phonics để chơi Lật thẻ song ngữ.</p>');
  }
  document.addEventListener('change',e=>{
    if(page!=='phong-choi'||!['mg-book','mg-lesson'].includes(e.target.id))return;
    if(e.target.id==='mg-book'){room.book=e.target.value;room.lesson=null}
    else room.lesson=e.target.value;
    $('#mg-launch').innerHTML=gameShelf(HS.dang());
    $('#'+e.target.id).focus({preventScroll:true});
  });
  function garden(h) {
    if (!window.OliGarden || !window.GardenArt) return '';
    const G=OliGarden, state=G.read(h.id), day=G.today();
    const within=G.list(state).filter(x=>G.inGrade(x.book,grade));
    const due=within.filter(x=>x.p.due<=day).length;
    const tried=state.days[day]?.tried || 0;
    const note=due ? due+' bài đến lượt ôn' : tried ? 'Hôm nay em đã ôn '+tried+' bài' :
      within.length ? 'Xem cây và lịch ôn của em' : 'Ôn 3 câu để gieo mầm đầu tiên';
    return '<a class="garden-link" href="st/vuon.html?lop='+grade+'">'+GardenArt.plant(within[0]?.p.stage||1,2)+
      '<span>Vườn trí nhớ<small>'+note+'</small></span>'+art('next')+'</a>';
  }
  function render() {
    const h = HS.dang(), s = OLI.trangThai();
    const hash = location.hash==='#subjects' ? (page && page!=='learn' ? page : 'lop-'+(grade || gradeOf(h))) : location.hash.slice(1);
    const key = ({g3:'lop-3',g4:'lop-4',g5:'lop-5',gg:'phong-choi'})[hash] || hash;
    grade = /^lop-[1-5]$/.test(key) ? Number(key.slice(-1)) : (key && grade) || gradeOf(h);
    page = ['mo-rong','phong-choi'].includes(key)?key:'learn';
    toolbar(h,s);
    const learn = page==='learn', play = page==='phong-choi';
    const items = learn ? DAO['lop-'+grade].so.slice().sort((a,b)=>order.indexOf(a.m)-order.indexOf(b.m)) :
      play ? Object.values(GAMES) : DAO['mo-rong'].so;
    const courses = learn ? KHOA.filter(k=>k.lop.includes(grade)) : [];
    const subjects = learn ? [...courses.filter(k=>k.dau),...items,...courses.filter(k=>!k.dau),GAMES['tv'+grade],chess] :
      play ? [chess,...items] : [workshop,code,times,chess,...items];
    const label = learn?'Môn học của em':play?'Cờ vua, Toán Vui và phòng thi':'Các môn mở rộng';
    const group = list => '<div class="subjects">'+list.map(b=>card(h,b)).join('')+'</div>';
    document.title = (learn?'Lớp '+grade:play?'Phòng chơi':'Khám phá')+' · Oli';
    $('#main').classList.toggle('compact',compact);
    $('#main').innerHTML = (play?'<section id="mg-launch" class="mg-launch">'+gameShelf(h)+'</section>':banner(h, learn ? items.concat(CHUNG,chess,courses) : [workshop,code,...items,times,chess], s))+
      garden(h)+'<div id="subjects" class="heading" tabindex="-1"><h2>'+label+'</h2><button class="view-mode" type="button" data-mode></button></div>'+
      group(subjects)+(learn?'<h2 class="extra">Năng khiếu và trải nghiệm</h2>'+group(CHUNG):'');
    updateMode();
    sidebar(s);
    let fx = true;
    try { fx = localStorage.getItem('tuSach.fx') !== '0' } catch {}
    document.body.classList.toggle('still',!fx);
  }
  function updateMode() {
    const btn = $('[data-mode]');
    btn.setAttribute('aria-label', compact?'Hiện dạng lưới':'Hiện dạng danh sách');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">'+
      (compact?'<path d="M2 2H10V10H2ZM14 2H22V10H14ZM2 14H10V22H2ZM14 14H22V22H14Z"/>':
      '<path d="M2 3H6V7H2ZM2 10H6V14H2ZM2 17H6V21H2ZM9 3H22V7H9ZM9 10H22V14H9ZM9 17H22V21H9Z"/>')+'</svg>'+(compact?'Dạng lưới':'Danh sách');
  }
  function panel(key) {
    const h=HS.dang();
    const active = on => on ? art('check') : '';
    const settings = '<button class="nav-item" data-panel="settings">'+art('settings')+'Cài đặt</button>';
    const pages = {
      grades: ['Chọn lớp',[1,2,3,4,5].map(i=>'<a class="row" href="#lop-'+i+'" '+(i===grade?'aria-current="true"':'')+'>'+art('bag')+'Lớp '+i+active(i===grade)+'</a>').join('')],
      accounts: ['Hồ sơ học tập',HS.ds().map(x=>'<button class="row" data-profile="'+x.id+'">'+avatar(x)+esc(HS.goi(x))+active(x.id===h.id)+'</button>').join('')+
        '<a class="text-link" href="ho-so.html">Xem tiến độ và quản lý hồ sơ '+art('right')+'</a>'],
      more: ['Tiện ích',menu.filter(m=>['co-vua/index.html','ban-do.html','xh','hh','ch'].includes(m[2])).map(navItem).join('')+settings],
      settings: ['Cài đặt','<form id="preferences"><label>Tên hiển thị<input name="name" maxlength="24" value="'+esc(h.ten)+'" placeholder="'+esc(HS.goi(h))+'"></label>'+
        '<label class="switch">Chuyển động minh họa<input name="motion" type="checkbox" '+(document.body.classList.contains('still')?'':'checked')+'></label>'+
        '<a href="ho-so.html#phu-huynh">Dành cho phụ huynh</a><a href="quyen-rieng-tu.html">Quyền riêng tư</a>'+
        '<button class="primary" type="submit">Lưu cài đặt</button></form>']
    };
    const [title,content]=pages[key];
    sheet.innerHTML='<div class="heading"><h2 id="sheet-title">'+title+'</h2><button data-close aria-label="Đóng">'+art('close')+'</button></div>'+content;
    if (!sheet.open) sheet.showModal();
  }
  sheet.addEventListener('submit',e=>{
    e.preventDefault();
    const data = new FormData(e.target);
    HS.sua(HS.dang().id,{ten:data.get('name').trim()});
    try {localStorage.setItem('tuSach.fx',data.has('motion')?'1':'0')} catch {}
    sheet.close();
    render();
  });
  document.addEventListener('click',e=>{
    const el = e.target.closest('button,a');
    if (!el) {
      if(e.target===sheet && !sheet.querySelector(':hover')) sheet.close();
      return;
    }
    const d = el.dataset;
    if (sheet.open && !d.panel && !el.closest('form')) sheet.close();
    if (d.panel) panel(d.panel);
    if (d.oli==='mo') {
      if(d.goal!==undefined) $('.oli-muc')?.scrollIntoView({block:'center'});
      return;
    }
    if (d.mode!==undefined) {
      compact = !compact;
      $('#main').classList.toggle('compact',compact);
      updateMode();
    }
    if (d.profile && HS.chon(d.profile)) {
      grade = gradeOf(HS.dang());
      history.replaceState(null,'',location.pathname+location.search);
      render();
      scrollTo(0,0);
    }
  });
  document.addEventListener('close',e=>{
    if(e.target.id==='oli-dlg') {
      const s = OLI.trangThai();
      sidebar(s);
      toolbar(HS.dang(),s);
    }
  },true);
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#subjects') return;
    render();
    scrollTo(0,0);
  });
  window.addEventListener('pageshow',e=>{ if (e.persisted) render() });
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden) render() });
  document.querySelectorAll('[data-art]').forEach(x=>x.outerHTML=art(x.dataset.art));
  render();
})();
