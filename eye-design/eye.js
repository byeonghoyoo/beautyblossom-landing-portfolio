'use strict';
const one=(s,root=document)=>root.querySelector(s);
const all=(s,root=document)=>[...root.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const connection=navigator.connection;
const canMove=()=> !calm.matches && !connection?.saveData;
const bookHost=one('bb-brand-footer');
if(bookHost&&!bookHost.shadowRoot&&bookHost.querySelector('template')){
  bookHost.attachShadow({mode:'open'}).append(bookHost.querySelector('template').content);
}
const contact=bookHost?.shadowRoot?.querySelector('.contact')||bookHost;
if(contact){
  const book=()=>contact.scrollIntoView({block:'start',behavior:canMove()?'smooth':'instant'});
  for(const a of all('a[href="#booking"]'))a.addEventListener('click',e=>{e.preventDefault();book()});
  if(location.hash==='#booking')window.addEventListener('load',book,{once:true});
}

for(const section of all('[data-switch]')){
  const controls=all('[data-pick]',section),panes=all('[data-item]',section);
  function show(key,animate){
    section.dataset.active=key;
    for(const btn of controls)btn.setAttribute('aria-pressed',String(btn.dataset.pick===key));
    for(const pane of panes){
      pane.hidden=pane.dataset.item!==key;
      pane.classList.toggle('show',animate&&!pane.hidden);
    }
  }
  show('0',false);
  for(const button of controls)button.addEventListener('click',()=>show(button.dataset.pick,true));
}
const nav=one('.subnav');
const links=all('a',nav);
const entries=links.map(a=>a.hash==='#booking'?contact:one(a.hash));
let current=-1,queued=false;
function highlight(){
  queued=false;
  const edge=nav.offsetHeight+Math.min(142,innerHeight*.2);
  let next=0;
  entries.forEach((section,i)=>{if(section&&links[i].offsetWidth&&section.getBoundingClientRect().top<=edge) next=i});
  if(current===next)return;
  links[current]?.removeAttribute('aria-current');
  const active=links[next];
  active.setAttribute('aria-current','location');
  if(nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:active.offsetLeft-(nav.clientWidth-active.offsetWidth)/2,behavior:canMove()?'smooth':'instant'});
  current=next;
}
function requestHighlight(){if(!queued){queued=true;requestAnimationFrame(highlight)}}
highlight();
addEventListener('scroll',requestHighlight,{passive:true});
addEventListener('resize',requestHighlight);

const hero=one('.hero');
const lift=document.body.classList.contains('lift');
const sequence=[];
const duration=17400;
let onScreen=true;
const ease='cubic-bezier(.22,.68,.22,1)';
function track(selector,frames){
  for(const el of all(selector,hero)){
    const keys=frames.map(([offset,opacity,transform,easing])=>({offset,opacity,...(transform?{transform}:{}),easing:easing||'ease-in-out'}));
    const fx=el.animate(keys,{duration,iterations:Infinity,fill:'both'});
    fx.pause();fx.currentTime=0;
    sequence.push(fx);
  }
}
function startFilm(){
  if(sequence.length||!canMove()||!hero.animate)return;
  track('.veil',[[0,1,'scale(1.035)'],[.52,1,lift?'translateY(-3%) scale(1.16)':'translateX(-3%) scale(1.14)'],[1,1,'scale(1.035)']]);
  const near=lift?'translateY(3%) scale(1.08)':'translateX(-1%) scale(1.08)';
  track('.first',[[0,1,'scale(1)'],[.26,1,near],[.355,0,'scale(1.13)'],[.855,0,'scale(1.045)'],[.965,1,'scale(1.005)'],[1,1,'scale(1)']]);
  track('.second',[[0,0],[.53,0,lift?'translateY(6%) scale(1.08)':'scale(1.12) translateX(1%)'],[.64,1,'scale(1.05)'],[.85,1,'scale(1.01)'],[.965,0,'scale(1)'],[1,0]]);
  track('.macro',[[0,0],[.255,0],[.343,1],[.54,1],[.635,0],[1,0]]);
  track('.macro>div',[[0,1,'translateX(-50%) scale(1.04)'],[.255,1,lift?'translate(-50%,3%) scale(1.09)':'translate(-48%,0) scale(1.07)'],[.64,1,lift?'translate(-50%,-1.4%) scale(1.04)':'translate(-51%,0) scale(1.035)'],[1,1,'translateX(-50%) scale(1.04)']]);
  track('.ray',[[0,0],[.22,0,lift?'translateY(57%)':'translateX(-70%)'],[.302,.88],[.38,0,lift?'translateY(-64%)':'translateX(76%)'],[.5,0,lift?'translateY(65%)':'translateX(-67%)'],[.581,.78],[.671,0,lift?'translateY(-65%)':'translateX(72%)'],[1,0]]);
  for(const [idx,word] of all('.lettering>*',hero).entries()){
    const shift=idx*.014;
    const start=lift?'translateY(78%)':'translateX(-.45em)';
    const anim=word.animate([{offset:0,opacity:0,transform:start},{offset:.028+shift,opacity:0,transform:start,easing:ease},{offset:.112+shift,opacity:1,transform:'none'},{offset:.267,opacity:1,transform:'none'},{offset:.319,opacity:0,transform:'translateY(-.22em)'},{offset:.607+shift,opacity:0,transform:start,easing:ease},{offset:.68+shift,opacity:1,transform:'none'},{offset:.877,opacity:1,transform:'none'},{offset:.95,opacity:0,transform:'translateY(-.22em)'},{offset:1,opacity:0,transform:start}],{duration,iterations:Infinity});
    anim.pause();anim.currentTime=0;sequence.push(anim);
  }
  for(const [i,sel] of ['.pill','.reel:first-child span','.reel:last-child span','.lead','.actions'].entries()){
    one(sel,hero)?.animate([{opacity:0,transform:sel.includes('reel')?'translateY(105%)':'translateY(17px)'},{opacity:1,transform:'none'}],{duration:800,delay:i*110,easing:ease,fill:'backwards'});
  }
}
function syncFilm(){
  if(!canMove()){
    sequence.splice(0).forEach(fx=>fx.cancel());
    hero.getAnimations({subtree:true}).forEach(fx=>fx.cancel());
    return;
  }
  if(onScreen&&!document.hidden){
    startFilm();
    for(const fx of sequence) if(fx.playState!=='running')fx.play();
  }else sequence.forEach(fx=>fx.pause());
}
function holdIfMissing(){
  const photos=all('.cast img,.macro img',hero);
  if(!photos.some(i=>i.complete&&!i.naturalWidth))return;
  sequence.splice(0).forEach(fx=>fx.cancel());
  one('.first',hero).style.opacity=photos[0].naturalWidth?'1':'0';
  one('.second',hero).style.opacity=photos[0].naturalWidth?'0':'1';
  hero.dataset.still='true';
}
const motion=()=>{if(!hero.dataset.still)syncFilm()};
all('img',hero).forEach(i=>i.addEventListener('error',holdIfMissing));
holdIfMissing();
calm.addEventListener('change',motion);
connection?.addEventListener?.('change',motion);
document.addEventListener('visibilitychange',motion);
motion();
if('IntersectionObserver' in window){
  new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;motion()}).observe(hero);
  const reveal=new IntersectionObserver(es=>{
    for(const e of es){
      if(!e.isIntersecting)continue;
      const el=e.target;reveal.unobserve(el);
      if(!canMove()||!el.animate)continue;
      if(el.matches('.card')){
        el.animate([{transform:'scale(1)'},{transform:'scale(1.02)',offset:.42},{transform:'scale(1)'}],{duration:450,easing:'ease-out'});
      }else{
        const group=el.parentElement;
        el.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:830,delay:el.matches('h2')&&one('.display',group)?90:0,easing:ease,fill:'backwards'});
      }
    }
  },{threshold:.1});
  all('main .display,main h2,main .card').forEach(el=>reveal.observe(el));
}
const fine=matchMedia('(hover:hover) and (pointer:fine)');
for(const el of all('.pack')){
  let id=0;
  function reset(){cancelAnimationFrame(id);el.classList.remove('active');el.style.cssText=''}
  el.parentElement.addEventListener('pointermove',e=>{
    if(!fine.matches||!canMove()||e.pointerType==='touch')return;
    cancelAnimationFrame(id);
    id=requestAnimationFrame(()=>{
      const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)*2/r.width-1,y=(e.clientY-r.top)*2/r.height-1;
      const m=6/Math.max(1,Math.hypot(x,y));
      for(const [k,v] of Object.entries({rx:-y*m+'deg',ry:x*m+'deg',x:50+x*50+'%',y:50+y*50+'%'}))el.style.setProperty('--'+k,v);
      el.classList.add('active');
    });
  },{passive:true});
  for(const ev of ['pointerleave','pointercancel','blur'])el.parentElement.addEventListener(ev,reset);
  calm.addEventListener('change',reset);
}

// Both eye details use the film's clock in the hero and a fresh sweep on tab selection.
(() => {
  const macro = one('.macro',hero), area = one('#focus');
  const eye = one('.eye',area);
  const clip = n => Math.max(0, Math.min(1, n));
  const smooth = n => (n = clip(n), n*n*(3-2*n));
  let kinetic = false;

  function makeSketch(svg){
    const glint = one('.glint',svg);
    const lines = all('.stroke',svg).map(group => {
      const path = one('.silk',group);
      return {group,path,len:path.getTotalLength(),spark:one('.spark',group)};
    });
    let previous = -1;
    return progress => {
      progress = clip(progress);
      if(previous === progress)return;
      previous = progress;
      glint.setAttribute('opacity',0);
      lines.forEach(({group,path,len,spark},side)=>{
        // Pause briefly between the two sweeps.
        const t = progress===1 ? 1 : clip((progress - side * .535)/.465);
        const pos = .32*t + .68*smooth(t);
        group.setAttribute('stroke-dashoffset',100*(1-pos));
        group.setAttribute('opacity',t ? 1 : 0);
        const glow = smooth(t/.14)*smooth((1-t)/.19);
        spark.setAttribute('opacity',glow);
        spark.setAttribute('stroke-dashoffset',13-100*pos);
        if(!glow)return;
        const point = path.getPointAtLength(len*pos);
        glint.setAttribute('opacity',glow);
        glint.setAttribute('transform',`translate(${point.x} ${point.y})`);
      });
    };
  }
  const film = makeSketch(one('.sketch',macro));
  const tabs = all('.sketch',eye).map(makeSketch);
  let focusSeen = false, inHero = false, inFocus = false;
  let start = null, inkFrame = 0, driver = null;
  function draw(now){
    inkFrame = 0;
    if(!kinetic || document.hidden)return;
    let active = false;
    if(inHero){
      if(!driver || driver.playState==='idle')driver = macro.getAnimations?.()[0];
      if(driver){
        const ms = driver.currentTime % driver.effect.getTiming().duration;
        if(ms > 4350 && ms < 11100)film((ms-5360)/3820);
        active = true;
      }
    }
    if(inFocus && start !== null){
      const p = clip((now-start)/3100);
      tabs[Number(area.dataset.active)](p);
      if(p<1)active = true;
      else start = null;
    }
    if(active)requestInk();
  }
  function requestInk(){
    if(!inkFrame && kinetic && !document.hidden)inkFrame=requestAnimationFrame(draw);
  }
  function trace(){
    if(!inFocus || !kinetic)return;
    tabs[Number(area.dataset.active)](0);
    focusSeen = true;
    start = performance.now();
    requestInk();
  }
  new MutationObserver(trace).observe(area,{attributes:true,attributeFilter:['data-active']});
  if('IntersectionObserver' in window){
    const observer = new IntersectionObserver(entries=>{
      for(const e of entries){
        if(e.target===hero)inHero=e.isIntersecting;
        else {
          // Start once the lower lid itself is on screen. Rearm only after a full exit.
          const ready = e.intersectionRect.height >= Math.min(.77*e.boundingClientRect.height, .58*innerHeight);
          inFocus = e.isIntersecting && (inFocus || ready);
          if(inFocus && !focusSeen)trace();
          if(!e.isIntersecting){
            focusSeen=false;
            tabs.forEach(paint=>paint(kinetic ? 0 : 1));
            start=null;
          }
        }
      }
      requestInk();
    },{threshold:[0,.3,.5,.78,1]});
    observer.observe(eye);
    observer.observe(hero);
  }

  function syncGlow(){
    kinetic = canMove() && 'IntersectionObserver' in window;
    if(!kinetic){
      driver=null;
      start=null;
      tabs.forEach(paint=>paint(1));
      film(1);
      return;
    }
    if(!inFocus)tabs.forEach(paint=>paint(0));
    else if(!focusSeen)trace();
    requestInk();
  }
  addEventListener('pageshow',syncGlow);
  document.addEventListener('visibilitychange',syncGlow);
  calm.addEventListener('change',syncGlow);
  connection?.addEventListener?.('change',syncGlow);
  syncGlow();
})();
