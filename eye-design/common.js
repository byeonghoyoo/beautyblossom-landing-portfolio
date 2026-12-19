(() => {
  'use strict';
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const motion=()=>!calm.matches&&!navigator.connection?.saveData;
  const footer=document.querySelector('bb-brand-footer')?.shadowRoot;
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
