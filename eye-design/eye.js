'use strict';
for(const section of document.querySelectorAll('[data-switch]')){
  const controls=section.querySelectorAll('[data-pick]');
  const panes=section.querySelectorAll('[data-item]');
  function show(key, animate){
    for(const button of controls) button.setAttribute('aria-pressed',String(button.dataset.pick===key));
    for(const pane of panes){
      pane.hidden=pane.dataset.item!==key;
      pane.classList.toggle('show',animate&&!pane.hidden);
    }
  }
  show('0',false);
  for(const button of controls) button.addEventListener('click',()=>show(button.dataset.pick,true));
}

const nav=document.querySelector('.subnav');
const links=[...nav.querySelectorAll('a')];
const entries=links.map(a=>document.getElementById(a.hash.slice(1)));
let current=-1, queued=false;
function highlight(){
  queued=false;
  const edge=nav.offsetHeight+Math.min(135,innerHeight*.2);
  let next=0;
  entries.forEach((section,i)=>{ if(section.getBoundingClientRect().top<=edge) next=i; });
  if(current===next)return;
  links[current]?.removeAttribute('aria-current');
  links[next].setAttribute('aria-current','location');
  current=next;
}
function requestHighlight(){
  if(!queued){queued=true;requestAnimationFrame(highlight);}
}
highlight();
addEventListener('scroll',requestHighlight,{passive:true});
addEventListener('resize',requestHighlight);

const hero=document.querySelector('.hero');
const control=document.querySelector('.motion');
const images=[...hero.querySelectorAll('.portrait img')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let playing=!reduce.matches;
let onScreen=true;
let timer;
function updateMotion(){
  clearInterval(timer);
  const ready=images.every(img=>img.complete&&img.naturalWidth>0);
  control.hidden=!ready;
  if(!ready) hero.classList.toggle('alternate',!images[0].naturalWidth&&!!images[1].naturalWidth);
  control.classList.toggle('stopped',!playing);
  control.setAttribute('aria-label',playing?'사진 전환 멈추기':'사진 자동 전환 시작');
  if(ready&&playing&&onScreen&&!document.hidden){
    timer=setInterval(()=>hero.classList.toggle('alternate'),6200);
  }
}
control.addEventListener('click',()=>{playing=!playing;updateMotion()});
reduce.addEventListener('change',()=>{playing=!reduce.matches;updateMotion()});
document.addEventListener('visibilitychange',updateMotion);
for(const img of images){
  img.addEventListener('load',updateMotion);
  img.addEventListener('error',updateMotion);
}
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;updateMotion()}).observe(hero);
}
updateMotion();
