/* Back to top: the footer button and a floating button with scroll progress (desktop) */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const toTop=()=>{
 const behavior=reduce.matches?'auto':'smooth';
 try{window.scrollTo({top:0,left:0,behavior})}catch(_){window.scrollTo(0,0)}
 /* fallback for browsers or frames that ignore smooth scrolling */
 const start=scrollY;setTimeout(()=>{if(scrollY>2&&scrollY>=start-2){const se=document.scrollingElement||document.documentElement;se.scrollTop=0}},700);
 const logo=document.querySelector('.top .logo');if(logo)setTimeout(()=>logo.focus({preventScroll:true}),reduce.matches?0:600);
};
document.addEventListener('click',e=>{const b=e.target.closest('.tt,.btt');if(!b)return;e.preventDefault();e.stopPropagation();toTop()},true);
/* floating button */
const b=document.createElement('button');b.type='button';b.className='btt';b.setAttribute('aria-label','Back to top');
b.innerHTML='<svg class="rg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><circle class="pg" cx="24" cy="24" r="22"/></svg><svg class="ar" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 12V2M3 6l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
document.body.appendChild(b);
const pg=b.querySelector('.pg');const L=2*Math.PI*22;pg.style.strokeDasharray=L;
let footIn=false;const ft=document.querySelector('footer');
if(ft)new IntersectionObserver(es=>{footIn=es[0].isIntersecting;upd()}).observe(ft);
let tk=false;
function upd(){tk=false;const h=document.documentElement.scrollHeight-innerHeight;const p=h>0?Math.min(1,scrollY/h):0;
 pg.style.strokeDashoffset=L*(1-p);b.classList.toggle('on',scrollY>innerHeight*1.2&&!footIn)}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
})();

/* pause looping animations while they are off screen */
(()=>{if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));document.querySelectorAll('.mq,.g-logos,.spin,.hs,.hf,.g-vis').forEach(el=>io.observe(el))})();
/* start loading images well before they scroll into view, so they are ready when seen */
(()=>{if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.loading='eager';io.unobserve(e.target)}}),{rootMargin:'1600px 0px'});document.querySelectorAll('img[loading="lazy"]').forEach(i=>io.observe(i))})();
