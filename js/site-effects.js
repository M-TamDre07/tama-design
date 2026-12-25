'use strict';
(() => {
 const root=document.documentElement;
 const started=performance.now();
 root.classList.add('site-loading');
 let finished=false;
 const finish=()=>{
  if(finished)return;
  const remaining=Math.max(0,260-(performance.now()-started));
  if(remaining){window.setTimeout(finish,remaining);return;}
  finished=true;
  root.classList.remove('site-loading');
 };
 window.addEventListener('load',finish,{once:true});
 window.setTimeout(finish,5200);

 const reveal=()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  // The personal-tech home already owns its motion controller; do not double-animate it.
  if(document.querySelector('.site-shell#top'))return;
  const selectors=[
   '.service-grid > *','.process-grid > *','.work-grid > *','.portfolio-grid > *',
   '.project-grid > *','.news-grid > *','.achievement-grid > *','.feature-grid > *',
   '.division-grid > *','.service-card','.process-card','.work-card','.project-card',
   '.news-card','.achievement-card','.feature-card','.content-card','.portfolio-card',
   '.card-grid > *','.feature-list > *'
  ];
  const nodes=[...new Set(document.querySelectorAll(selectors.join(',')))].filter(node=>!node.classList.contains('site-sweep-reveal'));
  if(!nodes.length)return;
  root.classList.add('site-effects-ready');
  if(!('IntersectionObserver' in window)){nodes.forEach(n=>n.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
   });
  },{threshold:.12,rootMargin:'0px 0px -5% 0px'});
  nodes.forEach((node,index)=>{
   node.classList.add('site-sweep-reveal');
   node.style.setProperty('--studio-sweep-delay',String((index%4)*65)+'ms');
   observer.observe(node);
  });
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',reveal,{once:true});
 else reveal();
})();
