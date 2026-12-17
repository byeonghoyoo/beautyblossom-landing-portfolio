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
  const letters=Array.from(words.ko.title+'.');
  const typing=!buttons.length&&document.body.classList.contains('treatment');
  const spans=typing?letters.map((letter,i)=>{
    const part=document.createElement(i===letters.length-1?'i':'span');
    part.textContent=letter;
    return part;
  }):[];

  let lastCount=-1;
  function updateLetters(s){
    if(!typing)return;
    const n=small.matches||calm.matches?letters.length:Math.max(1,Math.min(letters.length,1+Math.floor(s*2)));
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
  applyLang(buttons.length?target:'ko');chooseSource();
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
  const steps = [...document.querySelectorAll('#consult .steps details')];
  let current = 0, visible = false, manual = false, timer, request = 0;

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
    current = index;
  }
  function schedule() {
    clearTimeout(timer);
    if (!visible || manual || document.hidden || calm.matches || navigator.connection?.saveData) return;
    timer = setTimeout(() => {
      const next = photos.map((_,k) => (current+k+1)%photos.length)
        .find(i => photos[i].complete && photos[i].naturalWidth);
      if (next !== undefined) showPhoto(next);
      schedule();
    }, 5000);
  }
  steps.forEach((step, index) => {
    step.querySelector('summary').addEventListener('click', () => {
      manual = !step.open;
      showPhoto(index);
      schedule();
    });
    step.addEventListener('toggle', () => {
      if (step.open) steps.forEach(other => { if (other !== step) other.open = false; });
    });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .15;
      if (!visible && !manual) ++request;
      schedule();
    }, {threshold:[0,.15]}).observe(gallery);
  }
  document.addEventListener('visibilitychange',schedule);
  calm.addEventListener('change',schedule);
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
