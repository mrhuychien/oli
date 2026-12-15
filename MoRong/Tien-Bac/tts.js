/* Đọc to bằng giọng có sẵn trên máy: tiếng Việt (mặc định) và tiếng Anh. Không có giọng phù hợp thì im lặng, không đọc sai. */
window.BKTTS=(function(){
  var V={vi:null,en:null},ok=('speechSynthesis' in window)&&typeof SpeechSynthesisUtterance!=='undefined',subs=[];
  function first(vs,re){for(var i=0;i<vs.length;i++)if(re.test(vs[i].lang||''))return vs[i];return null}
  function pick(){if(!ok)return;var vs=[];try{vs=speechSynthesis.getVoices()||[]}catch(e){}
    var a=!!V.vi,b=!!V.en;V.vi=first(vs,/^vi([-_]|$)/i);V.en=first(vs,/^en[-_]GB/i)||first(vs,/^en[-_]US/i)||first(vs,/^en([-_]|$)/i);
    if(!!V.vi!==a||!!V.en!==b)subs.forEach(function(f){try{f()}catch(e){}})}
  if(ok){pick();try{speechSynthesis.addEventListener('voiceschanged',pick)}catch(e){try{speechSynthesis.onvoiceschanged=pick}catch(e2){}}setTimeout(pick,600);setTimeout(pick,2500)}
  function norm(t){return String(t).replace(/<[^>]+>/g,' ').replace(/ = \?/g,' bằng mấy').replace(/\?\s+(?=\S)/g,' mấy ').replace(/…/g,' chấm chấm ')
    .replace(/ \+ /g,' cộng ').replace(/ − /g,' trừ ').replace(/ × /g,' nhân ').replace(/(\d) : (\d)/g,'$1 chia $2').replace(/ = /g,' bằng ').replace(/ < /g,' bé hơn ').replace(/ > /g,' lớn hơn ')
    .replace(/(\d) cm(?![a-zà-ỹ])/gi,'$1 xăng-ti-mét').replace(/(\d) dm(?![a-zà-ỹ])/gi,'$1 đề-xi-mét').replace(/(\d) km(?![a-zà-ỹ])/gi,'$1 ki-lô-mét').replace(/(\d) kg(?![a-zà-ỹ])/gi,'$1 ki-lô-gam')
    .replace(/(\d) l(?![a-zà-ỹ])/g,'$1 lít').replace(/(\d) m(?![a-zà-ỹ])/g,'$1 mét').replace(/[“”"]/g,'')}
  function speak(text,opt){opt=opt||{};var lang=opt.lang==='en'?'en':'vi',v=V[lang];if(!ok||!v)return false;
    try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance((opt.raw||lang==='en')?String(text):norm(text));u.lang=lang==='en'?(v.lang||'en-GB'):'vi-VN';u.voice=v;u.rate=opt.rate||(lang==='en'?0.82:0.88);u.pitch=opt.pitch||1.05;speechSynthesis.speak(u);return true}catch(e){return false}}
  return {speak:speak,stop:function(){try{speechSynthesis.cancel()}catch(e){}},has:function(l){return !!V[l==='en'?'en':'vi']},hasVi:function(){return !!V.vi},hasEn:function(){return !!V.en},onChange:function(f){subs.push(f)},norm:norm};
})();
