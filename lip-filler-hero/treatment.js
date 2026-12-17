(() => {
  'use strict';
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const motion=()=>!calm.matches&&!navigator.connection?.saveData;
  const footer=document.querySelector('bb-brand-footer')?.shadowRoot;
  const cards=[];
  for (const figure of document.querySelectorAll('.duo figure')) {
    const img=figure.querySelector('img'), box=document.createElement('div');
    box.className='pack';
    img.replaceWith(box);box.append(img);
    let raf=0;
    const reset=()=>{
      cancelAnimationFrame(raf);
      box.classList.remove('active');
      box.style.cssText='';
    };
    cards.push(reset);
    figure.addEventListener('pointermove',e=>{
      if(!fine.matches||!motion()||e.pointerType==='touch')return;
      cancelAnimationFrame(raf);
      raf=requestAnimationFrame(()=>{
        const r=figure.getBoundingClientRect();
        const x=Math.min(1,Math.max(-1,(e.clientX-r.x)*2/r.width-1));
        const y=Math.min(1,Math.max(-1,(e.clientY-r.y)*2/r.height-1));
        const m=10/Math.max(1,Math.hypot(x,y));
        box.style.setProperty('--rx',-y*m+'deg');box.style.setProperty('--ry',x*m+'deg');
        box.style.setProperty('--x',50+x*50+'%');box.style.setProperty('--y',50+y*50+'%');
        box.classList.add('active');
      });
    },{passive:true});
    for(const ev of ['pointerleave','pointercancel'])figure.addEventListener(ev,reset);
  }
  const reset=()=>cards.forEach(fn=>fn());
  for(const ev of ['scroll','resize','blur'])window.addEventListener(ev,reset,{passive:true});
  if(!('IntersectionObserver' in window))return;
  const shots=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(!entry.isIntersecting)continue;
      const element=entry.target;
      shots.unobserve(element);
      if(!motion()||!element.animate)continue;
      if(element.matches('h2,.display')){
        const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
        const texts=[];
        while(walker.nextNode())texts.push(walker.currentNode);
        let i=0;
        for (const node of texts){
          const pieces=node.data.split(/(\s+)/).map(str=>{
            if(!str.trim())return str;
            const span=document.createElement('span');
            span.textContent=str;span.style.display='inline-block';
            span.animate([{opacity:0,transform:'translateY(.52em)'},{opacity:1,transform:'translateY(0)'}],
              {duration:540,delay:i++*120,easing:'cubic-bezier(.2,.68,.23,1)',fill:'backwards'});
            return span;
          });
          node.replaceWith(...pieces);
        }
      } else {
        element.animate([{transform:'scale(1)'},{transform:'scale(1.022)',offset:.4},{transform:'scale(1)'}],
          {duration:450,easing:'ease-out'});
      }
    }
  },{threshold:.12});
  document.querySelectorAll('section .display,section h2,.feature img,.photo,.duo figure').forEach(e=>shots.observe(e));
  if(!footer)return;
  const section=footer.querySelector('.events'), books=[...footer.querySelectorAll('.eb-book')];
  const items=books.map(book=>{
    const a=book.querySelector('a'), img=book.querySelector('img');
    return {url:a.href,title:a.getAttribute('aria-label'),image:img.getAttribute('src'),alt:img.alt};
  });
  const preloads=[];
  let showing=false,inside=false,clock=0,index=0;
  const setItem=(book,id,both=true)=>{
    const item=items[id],a=book.querySelector('a');
    a.href=item.url;a.setAttribute('aria-label',item.title);book.dataset.itemIndex=String(id);
    book.querySelectorAll(both?'img':'.eb-page img').forEach(img=>{
      if(img.getAttribute('src')!==item.image)img.src=item.image;
      img.alt=item.alt;
    });
  };
  const cancel=()=>{
    clearTimeout(clock);
    books.forEach(book=>{
      book.classList.remove('is-open');
      setItem(book,Number(book.dataset.itemIndex));
    });
  };
  const tick=()=>{
    if(!motion()||!showing||document.hidden||inside||section.contains(footer.activeElement))return;
    const visible=books.filter(b=>b.offsetWidth);
    if(!visible.length)return;
    const book=visible[index++%visible.length];
    const next=(Number(book.dataset.itemIndex)+1)%items.length;
    const loaded=preloads[next]?.naturalWidth>0;
    if(visible.length===1&&loaded)setItem(book,next,false);
    book.classList.add('is-open');
    clock=setTimeout(()=>{
      setItem(book,Number(book.dataset.itemIndex));
      book.classList.remove('is-open');
      clock=setTimeout(tick,3500);
    },1500);
  };
  const sync=()=>{
    cancel();
    if(motion()&&showing&&!document.hidden&&!inside)clock=setTimeout(tick,1500);
  };
  const resize=()=>{
    books.forEach((book,k)=>setItem(book,k));
    sync();
  };
  section.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){inside=true;sync()}});
  section.addEventListener('pointerleave',()=>{inside=false;sync()});
  section.addEventListener('focusin',cancel);section.addEventListener('focusout',sync);
  document.addEventListener('visibilitychange',sync);
  calm.addEventListener('change',()=>{reset();sync()});
  if('ResizeObserver' in window){
    const size=new ResizeObserver(resize);
    size.observe(section.querySelector('.eb-shelf'));
  }else addEventListener('resize',resize);
  new IntersectionObserver(([entry])=>{
    showing=entry.isIntersecting;
    if(showing&&!preloads.length)items.forEach(item=>{const img=new Image();img.src=item.image;preloads.push(img)});
    sync();
  }).observe(section);
})();
