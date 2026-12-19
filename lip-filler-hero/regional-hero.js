window.BB_LIP_I18N = {
 "ko": {
  "lang": "ko",
  "name": "한국어",
  "title": "입술필러",
  "desc": [
   "가만히 있을 때부터 웃는 순간까지,",
   "내 표정에 어울리는 입술선을 찾아요."
  ],
  "cta": "입술필러 알아보기",
  "tools": [
   "재생",
   "일시정지",
   "소리 켜기",
   "소리 끄기",
   "처음부터"
  ],
  "titleFont": "Noto Sans KR"
 },
 "en": {
  "lang": "en",
  "name": "English",
  "title": "Lip Filler",
  "desc": [
   "At rest or in a smile,",
   "find a lip shape that feels like you."
  ],
  "cta": "Explore lip filler",
  "tools": [
   "Play",
   "Pause",
   "Unmute",
   "Mute",
   "Replay"
  ],
  "titleFont": "Montserrat"
 },
 "jp": {
  "lang": "ja",
  "name": "日本語",
  "title": "唇のヒアルロン酸注入",
  "desc": [
   "ふとした表情にも、笑顔にも。",
   "あなたらしい唇のラインを一緒に見つけましょう。"
  ],
  "cta": "施術について詳しく見る",
  "tools": [
   "再生",
   "一時停止",
   "音声オン",
   "消音",
   "最初から再生"
  ],
  "titleFont": "Noto Sans JP"
 },
 "cn": {
  "lang": "zh-CN",
  "name": "简体中文",
  "title": "玻尿酸丰唇",
  "desc": [
   "从双唇自然闭合到微笑，",
   "一起找到适合你表情的唇形。"
  ],
  "cta": "了解玻尿酸丰唇",
  "tools": [
   "播放",
   "暂停",
   "打开声音",
   "静音",
   "重播"
  ],
  "titleFont": "Noto Sans SC"
 },
 "tw": {
  "lang": "zh-TW",
  "name": "繁體中文・台灣",
  "title": "玻尿酸豐唇",
  "desc": [
   "從雙唇輕閉到展露笑容，",
   "一起找出適合你表情的唇形。"
  ],
  "cta": "了解玻尿酸豐唇",
  "tools": [
   "播放",
   "暫停",
   "開啟音效",
   "靜音",
   "重新播放"
  ],
  "titleFont": "Noto Sans TC"
 },
 "th": {
  "lang": "th",
  "name": "ไทย",
  "title": "ฟิลเลอร์ปาก",
  "desc": [
   "ทั้งตอนที่ผ่อนคลายและตอนยิ้ม",
   "มาหาทรงปากที่เข้ากับคุณกันค่ะ"
  ],
  "cta": "รู้จักการฉีดฟิลเลอร์ปาก",
  "tools": [
   "เล่น",
   "หยุดชั่วคราว",
   "เปิดเสียง",
   "ปิดเสียง",
   "เล่นใหม่"
  ],
  "titleFont": "Noto Sans Thai"
 },
 "hk": {
  "lang": "zh-HK",
  "name": "繁體中文・香港",
  "title": "透明質酸豐唇",
  "desc": [
   "由雙唇輕合到展露笑容，",
   "一起找出適合你的唇形。"
  ],
  "cta": "了解透明質酸豐唇",
  "tools": [
   "播放",
   "暫停",
   "開啟聲音",
   "靜音",
   "重播"
  ],
  "titleFont": "Noto Sans HK"
 },
 "vn": {
  "lang": "vi",
  "name": "Tiếng Việt",
  "title": "Tiêm filler môi",
  "desc": [
   "Dù thả lỏng hay mỉm cười,",
   "hãy chọn dáng môi hài hòa với nét mặt bạn."
  ],
  "cta": "Tìm hiểu về tiêm filler môi",
  "tools": [
   "Phát",
   "Tạm dừng",
   "Bật âm thanh",
   "Tắt âm thanh",
   "Phát lại"
  ],
  "titleFont": "Montserrat"
 }
};
(() => {
  'use strict';
  const film=document.querySelector('.film');
  const v=film.querySelector('video');
  const words=window.BB_LIP_I18N;
  const aliases={'kr':'ko','ja':'jp','zh':'cn','zh-cn':'cn','zh-sg':'cn','zh-hans':'cn','zh-tw':'tw','zh-hant':'tw','zh-hk':'hk','zh-hant-hk':'hk','zh-mo':'hk','vi':'vn','vi-vn':'vn'};
  const small=matchMedia('(max-width:720px)'), calm=matchMedia('(prefers-reduced-motion: reduce)');
  const $=s=>film.querySelector(s);
  const play=$('.play'), audio=$('.sound'), restart=$('.replay'), time=$('.time'), bar=$('.line div');
  const buttons=[...document.querySelectorAll('button[data-locale]')];
  const target=(new URLSearchParams(location.search).get('lang')||film.dataset.lang||document.documentElement.lang||'ko').toLowerCase().replaceAll('_','-');
  function keyOf(k) {
    const base=k.split('-')[0];
    const normalized=Object.hasOwn(aliases,k)?aliases[k]:Object.hasOwn(aliases,base)?aliases[base]:base;
    return Object.hasOwn(words,normalized)?normalized:'ko';
  }
  let lang, text, live=true, wants=!calm.matches, pending=0, frame=0, nativeFrame=typeof v.requestVideoFrameCallback==='function';
  const clamp=x=>Math.max(0,Math.min(x,1));
  const write=(sel,s)=>$(sel).textContent=s;
  const label=(el,s)=>{el.setAttribute('aria-label',s);el.title=s};
  function controls(){
    film.classList.toggle('needs-start',v.paused&&v.currentTime<.05);
    label(play,text.tools[v.paused?0:1]);label(audio,text.tools[v.muted?2:3]);label(restart,text.tools[4]);
    play.querySelector('path').setAttribute('d',v.paused?'M6 3v18l15-9z':'M6 4h4v16H6zm8 0h4v16h-4z');
    audio.classList.toggle('is-muted',v.muted);
    audio.setAttribute('aria-pressed',String(!v.muted));
  }
  function applyLang(key){
    lang=keyOf(key);text=words[lang];film.lang=text.lang;film.dataset.locale=lang;
    const bold=text.titleFont.toLowerCase().replaceAll(' ','');
    film.style.setProperty('--bold','lip-'+bold+',Blossom,sans-serif');
    $('.copy h1').replaceChildren(document.createTextNode(text.title),Object.assign(document.createElement('i'),{textContent:'.'}));
    if(typing)title.replaceChildren(...spans);
    $('.copy p').replaceChildren(text.desc[0],document.createElement('br'),text.desc[1]);
    const repeat=$('.repeat');
    (repeat||$('.copy a')).firstChild.nodeValue=(repeat?text.tools[4]:text.cta)+' ';
    v.setAttribute('aria-label',text.title);
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(lang===b.dataset.locale)));
    controls();fit();draw(v.currentTime);
    document.fonts.load('32px lip-'+bold).then(fit).catch(fit);
  }
  function fit(){
    const w=film.clientWidth, mobile=small.matches;
    if(!mobile){
      const title=$('h1');
      title.style.fontSize='60px';title.style.width='max-content';
      const unit=title.scrollWidth/60;
      if(unit)title.style.fontSize=Math.min(w*.071,w*.305/unit,144)+'px';
    }else{$('h1').style.removeProperty('font-size');$('h1').style.removeProperty('width')}
  }
  const title=$('.copy h1');
  const pageKey=keyOf(document.documentElement.lang.toLowerCase());
  const heading=words[pageKey].title+'.';
  const letters=typeof Intl.Segmenter==='function'
    ? Array.from(new Intl.Segmenter(words[pageKey].lang,{granularity:'grapheme'}).segment(heading),g=>g.segment)
    : Array.from(heading);
  const typing=!buttons.length&&document.body.classList.contains('treatment');
  const spans=typing?letters.map((letter,i)=>{
    const part=document.createElement(i===letters.length-1?'i':'span');
    part.textContent=letter===' '?String.fromCharCode(160):letter;
    return part;
  }):[];

  let lastCount=-1;
  function updateLetters(s){
    if(!typing)return;
    const n=small.matches||calm.matches?letters.length:Math.max(1,Math.min(letters.length,1+Math.floor(s*(letters.length-1)/2)));
    if(n===lastCount)return;
    lastCount=n;
    spans.forEach((span,i)=>{
      span.style.visibility=i<n?'':'hidden';
      span.classList.toggle('caret',i===n-1&&n===letters.length);
    });
  }
  function draw(t){
    const duration=Number.isFinite(v.duration)&&v.duration>0?v.duration:20;
    updateLetters(v.paused&&t<.05 ? 2 : t);
    time.textContent=String(Math.floor(t)).padStart(2,'0');
    bar.style.transform='scaleX('+clamp(t/duration)+')';
  }
  function tick(_now,md){
    frame=0;draw(md?.mediaTime??v.currentTime);
    if(!v.paused&&live&&!document.hidden)frame=nativeFrame?v.requestVideoFrameCallback(tick):requestAnimationFrame(tick);
  }
  function sync(){
    controls();draw(v.currentTime);
    if(!v.paused&&!frame)tick();
  }
  function playback(){
    if(wants&&live&&!document.hidden){
      v.play().then(sync).catch(()=>{if(wants&&live&&!document.hidden&&!v.muted){v.muted=true;v.play().then(sync).catch(sync)}else sync()});
    }else v.pause();
    sync();
  }
  function chooseSource(){
    const mode=small.matches?'mobile':'desktop';
    v.poster='assets/cover-'+mode+'.webp?v=lip20a';
    if(v.dataset.mode&&v.dataset.mode!==mode){
      const t=v.currentTime,id=++pending;
      v.addEventListener('loadedmetadata',()=>{if(id===pending){v.currentTime=t;playback()}},{once:true});
      v.load();
    }
    v.dataset.mode=mode;
    fit();draw(v.currentTime);
  }
  const replay=()=>{v.currentTime=0;wants=true;v.autoplay=true;playback()};
  v.muted=true;v.defaultMuted=true;v.playsInline=true;v.autoplay=wants;
  applyLang(buttons.length?target:pageKey);chooseSource();
  v.addEventListener('loadedmetadata',()=>{write('.length',String(Math.floor(v.duration)));sync()});
  for(const ev of ['play','playing','pause','seeked','volumechange','loadeddata'])v.addEventListener(ev,sync);
  v.addEventListener('timeupdate',()=>{if(!frame||v.paused)draw(v.currentTime)});
  play.addEventListener('click',()=>{wants=v.paused;v.autoplay=wants;playback()});
  $('.repeat')?.addEventListener('click',replay);
  restart.addEventListener('click',replay);
  audio.addEventListener('click',()=>{v.muted=!v.muted;if(!v.muted){wants=true;playback()}controls()});
  calm.addEventListener('change',()=>{wants=!calm.matches;v.autoplay=wants;playback()});
  small.addEventListener('change',chooseSource);
  document.addEventListener('visibilitychange',playback);
  window.addEventListener('resize',()=>{fit();draw(v.currentTime)});
  buttons.forEach(b=>b.addEventListener('click',()=>{
    applyLang(b.dataset.locale);
    const u=new URL(location.href);u.searchParams.set('lang',lang);
    try{history.replaceState(null,'',u)}catch{}
    replay();
  }));
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{live=entry.isIntersecting;playback()}).observe(v);
  playback();
  const gallery = document.querySelector('#consult .photo');
  if (!gallery) return;
  const photos = [...gallery.querySelectorAll('img')];
  const steps = [...document.querySelectorAll('#consult .steps button')];
  let current = 0, visible = false, timer, request = 0;

  // Keep the outgoing photo opaque until the new one covers it.
  async function showPhoto(index) {
    const id = ++request;
    if (index === current) return;
    const next = photos[index];
    if (next.decode) {
      try { await next.decode(); } catch { return; }
    }
    if (id !== request || !next.naturalWidth) return;
    for (const photo of photos) {
      photo.classList.toggle('previous', photo === photos[current]);
      photo.classList.toggle('current', photo === next);
      photo.setAttribute('aria-hidden', String(photo !== next));
    }
    steps.forEach((step,i) => step.setAttribute('aria-pressed', String(i === index)));
    current = index;
  }
  function schedule(delay = 5000) {
    clearTimeout(timer);
    if (!visible || document.hidden || calm.matches || navigator.connection?.saveData) return;
    timer = setTimeout(() => {
      const next = photos.map((_,k) => (current+k+1)%photos.length)
        .find(i => photos[i].complete && photos[i].naturalWidth);
      if (next !== undefined) showPhoto(next);
      schedule();
    }, delay);
  }
  steps.forEach((step,index) => step.addEventListener('click', () => {
    showPhoto(index);
    schedule(8000);
  }));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .15;
      if (!visible) ++request;
      schedule();
    }, {threshold:[0,.15]}).observe(gallery);
  }
  document.addEventListener('visibilitychange',()=>schedule());
  calm.addEventListener('change',()=>schedule());
  const host=document.querySelector('bb-brand-footer');
  if(host&&!host.shadowRoot&&host.querySelector('template')) {
    host.attachShadow({mode:'open'}).append(host.querySelector('template').content);
  }
  const contact=host?.shadowRoot?.querySelector('.contact');
  const links = [...document.querySelectorAll('nav a')];
  const sections = links.map(link => link.hash==='#booking'&&contact ? contact : document.querySelector(link.hash));
  if(contact){
    const go=()=>contact.scrollIntoView({block:'start'});
    links.at(-1).addEventListener('click',e=>{e.preventDefault();go()});
    if(location.hash==='#booking')window.addEventListener('load',go,{once:true});
  }
  function updateSection() {
    const i = sections.reduce((idx,section,k) => section.getBoundingClientRect().top <= innerHeight*.32 ? k : idx,-1);
    links.forEach((link,k) => {
      link.classList.toggle('active',i===k);
      if (i===k) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll',updateSection,{passive:true});
  addEventListener('resize',updateSection);
  updateSection();
})();
