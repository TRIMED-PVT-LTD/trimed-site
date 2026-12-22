/* Trimed products page */
(()=>{
const $=id=>document.getElementById(id);
const top=$('top'),bur=$('burger'),prog=$('prog');
/* header: solid on scroll, hide on scroll down, progress */
let ly=0,tk=false;
const onS=()=>{tk=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 if(prog)prog.style.transform=`scaleX(${h>0?y/h:0})`;
 if((y>20)!==onS.s){onS.s=y>20;top.classList.toggle('solid',onS.s)}
 {const d=y-ly;ly=y;const hd=v=>{if(v!==onS.h){onS.h=v;top.classList.toggle('hide',v);document.body.classList.toggle('hh',v)}};if(top.classList.contains('open')||y<300){onS.a=0;hd(false)}else{onS.a=(Math.sign(d)===Math.sign(onS.a||0)?onS.a:0)+d;if(onS.a>60)hd(true);else if(onS.a<-24)hd(false)}}
 const f=$('fcta');if(f)f.classList.toggle('on',y>innerHeight*.6&&!fh.size&&!top.classList.contains('open'));
 spy()};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});
/* mobile menu */
const setMenu=o=>{top.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';bur.setAttribute('aria-expanded',o);$('bl').textContent=o?'Close':'Menu';document.querySelectorAll('.mob a.m').forEach((a,i)=>a.style.transitionDelay=o?(.15+i*.04)+'s':'0s')};
bur.addEventListener('click',()=>setMenu(!top.classList.contains('open')));
document.querySelectorAll('.mob a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
/* desktop menu indicator */
const mn=$('menu'),ind=$('ind');
if(mn&&ind){const mv=a=>{if(!a){ind.classList.remove('on');return}ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`;ind.classList.add('on')};
 mn.addEventListener('mouseover',e=>{const a=e.target.closest('a');if(a)mv(a)});mn.addEventListener('mouseleave',()=>mv(mn.querySelector('a.act')));
 addEventListener('load',()=>mv(mn.querySelector('a.act')));}
/* reveal */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));
let ckT=0;addEventListener('scroll',()=>{clearTimeout(ckT);ckT=setTimeout(()=>document.querySelectorAll('.rv:not(.in)').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')}),200)},{passive:true});
setTimeout(()=>document.querySelectorAll('.rv').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')}),1200);
/* quote bar hides over the quote section and footer */
const fh=new Set();const fio=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?fh.add(e.target):fh.delete(e.target));onS()});
['quote'].forEach(id=>$(id)&&fio.observe($(id)));fio.observe(document.querySelector('footer'));
/* show all sections */
document.querySelectorAll('.p-more').forEach(b=>b.addEventListener('click',()=>{const u=b.previousElementSibling;const o=u.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Show fewer':`Show all ${u.children.length} sections`}));
/* category nav: active section */
const cats=[...document.querySelectorAll('.p-cat')],links=[...document.querySelectorAll('.p-nav a')],cn=document.querySelector('.p-nav .p-navin');
let cur='';
function spy(){let c='';for(const el of cats){if(el.hidden)continue;if(el.getBoundingClientRect().top<innerHeight*.35)c=el.id}
 if(c!==cur){cur=c;links.forEach(a=>{const on=a.getAttribute('href')==='#'+c;a.classList.toggle('on',on);if(on){const l=a.offsetLeft-cn.clientWidth/2+a.offsetWidth/2;cn.scrollTo({left:l,behavior:'smooth'})}})}}
/* search: catalogue sections + instrument index */
const q=$('pq'),rc=$('prc'),nores=$('nores'),res=$('pres'),tip=$('ptip');
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const stem=w=>w.length>4?w.replace(/(ies)$/,'y').replace(/(es|s)$/,''):w;
const escH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let DB=null,loading=null,shown=40,last=[];
const loadDB=()=>loading||(loading=fetch('data/instruments.json').then(r=>r.json()).then(d=>{d.rows.forEach(r=>{r.h=norm(r[3]+' '+r[4]+' '+d.cats[r[0]][0]);r.nm=norm(r[3]);r.ks=r[6]?r[6].split(' ').map(k=>k.replace(/-/g,'')):[]});DB=d;return d}).catch(()=>null));
q.addEventListener('focus',loadDB,{once:true});
const findInstr=(words,nums)=>{if(!DB)return[];const out=[];
 for(const r of DB.rows){let s=0;
  if(nums.length){const inR=n=>r.ks.length===2&&n.length>=7&&r.ks[0].slice(0,5)===n.slice(0,5)&&r.ks[1].slice(0,5)===n.slice(0,5)&&n>=r.ks[0]&&n<=r.ks[1];if(!nums.every(n=>r.ks.some(k=>k.startsWith(n))||inR(n)))continue;s+=10;if(nums.some(n=>r.ks.includes(n)))s+=5;if(r[3]&&nums.some(inR))s+=6}
  if(words.length){if(!words.every(w=>r.h.includes(w)))continue;if(words.every(w=>r.nm.includes(w)))s+=4;if(r.nm.startsWith(words[0]))s+=2}
  if(r[7])s+=1;if(r[6])s+=1;out.push([s,r])}
 out.sort((a,b)=>b[0]-a[0]||a[1][0]-b[1][0]||a[1][1]-b[1][1]);
 const seen=new Map(),res=[];
 for(const [,r] of out){const key=r[0]+'|'+r[1]+'|'+(r.nm||norm(r[4])).split(' ')[0];const prev=seen.get(key);
  if(prev){if(!prev[6]&&r[6]){prev[6]=r[6];prev[5]=prev[5]||r[5];prev[4]=prev[4]||r[4]}else if(r[3].length>prev[3].length&&r[7]&&!prev[7])prev[3]=r[3];continue}
  const c=r.slice(0,8);seen.set(key,c);res.push(c)}
 return res};
const renderRes=()=>{if(!last.length){res.innerHTML='';return}
 const list=last.slice(0,shown);const groups=new Map();list.forEach(r=>{if(!groups.has(r[0]))groups.set(r[0],[]);groups.get(r[0]).push(r)});
 let h='';groups.forEach((rows,ci)=>{const c=DB.cats[ci];const total=last.filter(r=>r[0]===ci).length;
  h+=`<div class="p-rg"><div class="p-rgh"><b>${escH(c[0])}</b><span>${total} ${total===1?'match':'matches'}</span><a href="#request" data-req="${c[2]}" class="p-rgl">Request this catalogue</a></div><ul>`;
  rows.forEach(r=>{const title=r[3]||r[4]||'Instrument';const sub=[r[3]&&r[4]?r[4]:'',r[5]].filter(Boolean).join(', ');
   const ks=r[6]?r[6].split(' '):[];const kt=ks.length?`<span class="p-rk">Cat. no. ${ks.slice(0,3).join(', ')}${ks.length>3?` and ${ks.length-3} more`:''}</span>`:'';
   h+=`<li><div class="p-ri"><b>${escH(title)}</b>${sub?`<span>${escH(sub)}</span>`:''}${kt}</div><span class="p-rpg">Page ${escH(r[2]||r[1])}</span><button type="button" class="q-add" data-q="${escH(JSON.stringify({n:title,s:sub,k:r[6],c:c[0],p:r[2]||r[1]}))}">Add</button></li>`});
  h+='</ul></div>'});
 if(last.length>shown)h+=`<button type="button" class="p-rmore" id="prmore">Show more results (${last.length-shown} left)</button>`;
 h+=`<p class="p-rnote">Press Add to build a quote list and send it in one go. Page numbers refer to the full catalogue, which we send on request. Veterinary, Post Mortem and Sterilization Baskets are image catalogues: see their previews or request them.</p>`;
 res.innerHTML=h;if(window.tmQuote)tmQuote.refresh(res);const m=$('prmore');if(m)m.addEventListener('click',()=>{shown+=40;renderRes()})};
let tmr=0;
const runSearch=()=>{const raw=q.value.trim();const t=norm(raw).split(' ').filter(Boolean);
 const nums=[],words=[];t.forEach(w=>{/^\d[\d ]*$/.test(w)?nums.push(w):words.push(stem(w))});
 const digits=raw.replace(/[^0-9]/g,'');if(nums.length&&/^\d{2}[- ]?\d/.test(raw)){nums.length=0;nums.push(digits)}
 last=t.length?findInstr(words,nums):[];shown=40;
 const hitCats=new Set(last.map(r=>DB.cats[r[0]][2]));let n=0;
 cats.forEach(c=>{const hay=norm(c.dataset.q);const ok=!t.length||(words.length&&!nums.length&&words.every(w=>hay.includes(w)))||hitCats.has(c.id);c.hidden=!ok;if(ok)n++;
  c.querySelectorAll('.p-secs li').forEach(li=>li.classList.toggle('p-hit',!!(words.length&&words.every(w=>norm(li.textContent).includes(w)))))});
 links.forEach(a=>{const el=document.getElementById(a.getAttribute('href').slice(1));a.classList.toggle('p-dim',!!el.hidden)});
 rc.textContent=t.length?(last.length?`${last.length} instrument${last.length===1?'':'s'}, ${n} catalogue${n===1?'':'s'}`:`${n} catalogue${n===1?'':'s'}`):'';
 res.hidden=!last.length;tip.hidden=!!t.length;nores.hidden=!t.length||n>0||last.length>0;renderRes();
 cats.forEach(c=>{if(!c.hidden)c.classList.add('in')});onS()};
q.addEventListener('input',()=>{clearTimeout(tmr);tmr=setTimeout(()=>{if(DB||!q.value.trim())runSearch();else loadDB().then(runSearch)},120)});
q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();q.blur();loadDB().then(()=>{runSearch();res.scrollIntoView({behavior:'smooth',block:'start'})})}});
tip.addEventListener('click',e=>{const b=e.target.closest('button[data-q]');if(!b)return;q.value=b.dataset.q;loadDB().then(runSearch)});
{const pq=new URLSearchParams(location.search).get('q');if(pq){q.value=pq;loadDB().then(()=>{runSearch();setTimeout(()=>q.closest('.p-search').scrollIntoView({behavior:'smooth',block:'start'}),150)})}}
onS();
/* custom cursor off on this page */
const cu=$('cur');if(cu)cu.remove();
})();
