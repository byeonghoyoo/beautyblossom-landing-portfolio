(() => {
  'use strict';
  const query = (s, root=document) => root.querySelector(s);
  const list = (s, root=document) => Array.from(root.querySelectorAll(s));
  const clip = n => Math.max(0, Math.min(1, n));
  const smooth = n => (n = clip(n), n*n*(3-2*n));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const network = navigator.connection;
  const hero = query('.hero');
  let kinetic = false;

  // Preserve real words, spaces, break points and the title's accessible name.
  const headings = list('main .display').map(el=>{
    const letters=[];
    for(const node of Array.from(el.childNodes)){
      if(node.nodeType!==Node.TEXT_NODE)continue;
      const fragment=document.createDocumentFragment();
      for(const token of node.data.split(/(\s+)/)){
        if(!token.trim()){fragment.append(token);continue}
        const span = document.createElement('span');
        span.className='ribbon-word';
        for(const char of token){
          const letter=document.createElement('span');
          letter.className='ribbon-letter';
          letter.textContent=char;
          letters.push(letter);
          span.append(letter);
        }
        fragment.append(span);
      }
      node.replaceWith(fragment);
    }
    return {el,letters};
  });
  const portrait=query('.front');
  portrait.insertAdjacentHTML('afterbegin',`<svg class="orbit" viewBox="0 0 640 660" aria-hidden="true">
    <path class="halo" pathLength="100" d="M36 518 C-50 396 401 56 556 106 C745 166 231 593 61 540 Q45 535 36 518"/>
    <path class="flare" d="M0 -17 Q1 -1 14 0 Q1 1 0 17 Q-1 1 -14 0 Q-1 -1 0 -17"/>
  </svg>`);
  const arc = query('.halo',portrait), flare = query('.flare',portrait);
  const pathLength = arc.getTotalLength();
  const rules = list('main .section-title h2,main .focus-copy h2');
  const cards = list('.card').filter(c=>query('.pack',c));
  const set = (el,name,value)=>el.style.setProperty('--'+name,value);
  let scrollFrame = 0;
  function update(){
    scrollFrame = 0;
    if(!kinetic)return;
    const h = innerHeight;
    // Measure stable containers before changing any styles.
    const rects = new Map([hero,portrait,...headings.map(a=>a.el.parentElement),...rules,...cards]
      .map(node=>[node,node.getBoundingClientRect()]));
    const entry = node=>(h-rects.get(node).top)/h;
    const leaving = clip(-rects.get(hero).top/rects.get(hero).height);
    set(hero,'depth',leaving*8+'%');
    set(hero,'pull',1+leaving*.045);
    set(hero,'copy-depth',leaving*-4+'%');
    for(const item of headings){
      const {el,letters}=item;
      const step=clip((entry(el.parentElement)+.025)/.30);
      if(step===item.last)continue;
      item.last=step;
      letters.forEach((letter,i)=>{
        const p=clip(step*1.82-.82*i/Math.max(1,letters.length-1));
        set(letter,'rise',1-(1-p)**3);
        set(letter,'fade',smooth(p*2.2));
      });
    }
    for(const node of rules)set(node,'rule',smooth((entry(node)-.025)/.31));
    const intro=smooth(entry(portrait)/.85);
    set(portrait,'shift',7*(1-intro)+'%');
    set(portrait,'close',1.055-.055*intro);
    const sweep = smooth((entry(portrait)-.02)/1.12);
    arc.setAttribute('stroke-dashoffset',100*(1-sweep));
    const pt=arc.getPointAtLength(sweep*pathLength);
    flare.setAttribute('transform',`translate(${pt.x} ${pt.y}) scale(${Math.sin(Math.PI*sweep)})`);
    let prevTop=-Infinity, column=0;
    for(const card of cards){
      const top=rects.get(card).top;
      column=Math.abs(top-prevTop)<2?column+1:0;
      prevTop=top;
      const lift=smooth((entry(card)-column*.038)/.31);
      set(card,'shift',11*(1-lift)+'%');
      set(card,'close',.95+.05*lift);
      set(card,'fade',.45+.55*lift);
    }
  }
  function requestScroll(){
    if(!scrollFrame && kinetic && !document.hidden)scrollFrame=requestAnimationFrame(update);
  }
  function sync(){
    kinetic=!reduce.matches && !network?.saveData && 'IntersectionObserver' in window;
    document.body.classList.toggle('kinetic',kinetic);
    if(!kinetic){
      arc.setAttribute('stroke-dashoffset',0);
      flare.setAttribute('transform','scale(0)');
    }else{
      requestScroll();
    }
  }
  addEventListener('scroll',requestScroll,{passive:true});
  addEventListener('resize',requestScroll);
  addEventListener('load',requestScroll);
  addEventListener('pageshow',sync);
  document.fonts?.ready.then(requestScroll);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('toggle',requestScroll,true);
  reduce.addEventListener('change',sync);
  network?.addEventListener?.('change',sync);
  sync();
})();
