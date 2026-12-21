/* Trimed inner pages: header, menu, reveal, films, image viewer, filters */
(()=>{
const $=id=>document.getElementById(id);
const top=$('top'),bur=$('burger'),prog=$('prog'),fc=$('fcta');
const fh=new Set();
let ly=0,tk=false;
const setHide=v=>{if(v===setHide.v)return;setHide.v=v;top.classList.toggle('hide',v);document.body.classList.toggle('hh',v)};
const onS=()=>{tk=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 if(prog)prog.style.transform=`scaleX(${h>0?y/h:0})`;
 if((y>20)!==onS.s){onS.s=y>20;top.classList.toggle('solid',onS.s)}
 {const d=y-ly;ly=y;if(top.classList.contains('open')||y<300)onS.a=0,setHide(false);else{onS.a=(Math.sign(d)===Math.sign(onS.a||0)?onS.a:0)+d;if(onS.a>60)setHide(true);else if(onS.a<-24)setHide(false)}}
 if(fc)fc.classList.toggle('on',y>innerHeight*.6&&!fh.size&&!top.classList.contains('open'));
 spy()};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});
/* mobile menu */
const setMenu=o=>{top.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';bur.setAttribute('aria-expanded',o);$('bl').textContent=o?'Close':'Menu';document.querySelectorAll('.mob a.m').forEach((a,i)=>a.style.transitionDelay=o?(.15+i*.04)+'s':'0s')};
bur.addEventListener('click',()=>setMenu(!top.classList.contains('open')));
document.querySelectorAll('.mob a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
/* desktop menu indicator */
const mn=$('menu'),ind=$('ind');
if(mn&&ind){const mv=a=>{if(!a){ind.classList.remove('on');return}ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`;ind.classList.add('on')};
 mn.addEventListener('mouseover',e=>{const a=e.target.closest('a');if(a)mv(a)});mn.addEventListener('mouseleave',()=>mv(mn.querySelector('a.act')));
 addEventListener('load',()=>mv(mn.querySelector('a.act')));}
/* reveal */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));
const chk=()=>document.querySelectorAll('.rv:not(.in)').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')});
let ckT=0;addEventListener('scroll',()=>{clearTimeout(ckT);ckT=setTimeout(chk,200)},{passive:true});setTimeout(chk,1200);
/* quote bar hides over the closing band and footer */
const fio=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?fh.add(e.target):fh.delete(e.target));onS()});
document.querySelectorAll('footer,.g-band.end').forEach(el=>fio.observe(el));
/* muted preview videos play only while visible */
const vio=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;if(en.isIntersecting){if(!v.src&&v.dataset.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}),{threshold:.25});
document.querySelectorAll('video.g-pv').forEach(v=>vio.observe(v));
/* film viewer with sound */
const lb=$('lb'),lbV=$('lbV');const films=[...document.querySelectorAll('.g-film')];let lbi=0;
const openLb=i=>{if(!lb)return;lbi=(i+films.length)%films.length;const f=films[lbi];lbV.src=f.dataset.full;lbV.poster=f.dataset.poster;$('lbT').textContent=f.dataset.t;$('lbD').textContent=f.dataset.d;lb.classList.add('on');document.body.style.overflow='hidden';lbV.muted=false;lbV.play().catch(()=>{lbV.muted=true;lbV.play().catch(()=>{})})};
const closeLb=()=>{if(!lb||!lb.classList.contains('on'))return;lb.classList.remove('on');lbV.pause();lbV.removeAttribute('src');lbV.load();document.body.style.overflow=''};
films.forEach((f,i)=>f.addEventListener('click',()=>openLb(i)));
if(lb){$('lbX').addEventListener('click',closeLb);$('lbN').addEventListener('click',()=>openLb(lbi+1));$('lbP').addEventListener('click',()=>openLb(lbi-1));lb.addEventListener('click',e=>{if(e.target===lb)closeLb()})}
/* films: first row only until "Show all" */
const gfl=$('gfl'),gflb=$('gflb');
if(gfl&&gflb)gflb.addEventListener('click',()=>{const o=gfl.classList.toggle('fcol');gflb.setAttribute('aria-expanded',!o);gflb.firstChild.textContent=o?'Show all 8 films':'Show fewer films';gflb.classList.toggle('up',!o);
 if(!o)gfl.querySelectorAll('.g-film').forEach((f,i)=>{if(i>3){f.classList.add('in');const v=f.querySelector('video');if(v)vio.observe(v)}});else gfl.scrollIntoView({block:'nearest'})});
/* image viewer: elements with data-img, grouped by data-g */
const iv=$('giv');let set=[],si=0;
const showI=()=>{const b=set[si];const im=$('givImg');im.src=b.dataset.img;im.alt=b.dataset.cap||'';$('givCap').textContent=b.dataset.cap||'';iv.classList.toggle('one',set.length<2)};
const openI=b=>{const g=b.dataset.g;set=g?[...document.querySelectorAll(`[data-img][data-g="${g}"]`)]:[b];si=Math.max(0,set.indexOf(b));showI();iv.classList.add('on');document.body.style.overflow='hidden';$('givX').focus()};
const closeI=()=>{if(!iv||!iv.classList.contains('on'))return;iv.classList.remove('on');document.body.style.overflow=''};
if(iv){document.addEventListener('click',e=>{const b=e.target.closest('[data-img]');if(b){e.preventDefault();openI(b)}});
 $('givX').addEventListener('click',closeI);$('givP').addEventListener('click',()=>{si=(si-1+set.length)%set.length;showI()});$('givN').addEventListener('click',()=>{si=(si+1)%set.length;showI()});
 iv.addEventListener('click',e=>{if(e.target===iv)closeI()})}
addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);closeLb();closeI()}
 if(lb&&lb.classList.contains('on')){if(e.key==='ArrowRight')openLb(lbi+1);if(e.key==='ArrowLeft')openLb(lbi-1)}
 if(iv&&iv.classList.contains('on')&&set.length>1){if(e.key==='ArrowRight')$('givN').click();if(e.key==='ArrowLeft')$('givP').click()}});
/* exhibition filters */
const fl=$('gfilt');
if(fl)fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.f;
 fl.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
 document.querySelectorAll('.g-show').forEach(c=>c.hidden=!(k==='all'||c.dataset.r===k));
 const n=document.querySelectorAll('.g-show:not([hidden])').length;const o=$('gcount');if(o)o.textContent=`${n} ${n===1?'show':'shows'}`});
/* legal table of contents: highlight the section in view */
const toc=[...document.querySelectorAll('.g-toc a')];const secs=toc.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
let cur='';function spy(){if(!secs.length)return;let c=secs[0].id;for(const s of secs){if(s.getBoundingClientRect().top<innerHeight*.3)c=s.id}
 if(c!==cur){cur=c;toc.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+c))}}
spy();
})();
