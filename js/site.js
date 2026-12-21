/* Trimed website scripts */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arR='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11l8-8M4 3h7v7" fill="none" stroke="#fff" stroke-width="1.8"/></svg>';
const arD='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1v10M3 7l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const cats=[['General Surgery','General','29.6',856,'general'],['Orthopaedic','Orthopaedic','24.0',164,'orthopaedic'],['ENT','ENT','12.9',152,'ent'],['Ophthalmology','Ophthalmology','13.7',144,'ophthalmology'],['Plastic Surgery','Plastic-Surgery','9.9',72,'plastic'],['Titanium','Titanium','12.2',80,'titanium'],['VATS','VATS','2.1',40,'vats'],['Veterinary','Veterinary','2.7',45,'veterinary'],['Dental','Dental','27.3',304,'dental'],['Post Mortem','Post-Mortem','0.7',17,'post-mortem'],['Sterilization Baskets','Sterilization-Baskets','1.7',2,'sterilization-baskets']];
const nn=i=>String(i+1).padStart(2,'0');
if(!$('pg').dataset.pre)$('pg').innerHTML=cats.map((c,i)=>`<a class="pc rv${i?'':' ft'}" data-cur="View" style="transition-delay:${(i%5)*.06}s" href="products.html#${c[4]}"><div class="im">${i?'':'<div class="ftx"><small>Our main catalogue</small><b>General Surgery</b><p>Scissors, forceps, needle holders, retractors and instruments for every surgical discipline.</p><div class="ch"><span>Scissors</span><span>Forceps</span><span>Needle holders</span><span>Retractors</span><span>Cardiovascular</span><span>Neurosurgery</span></div></div>'}<span class="no">${nn(i)}</span><span class="ar">${arR}</span><picture class="pi"><source type="image/avif" srcset="img/products/${c[4]}.avif 800w, img/products/${c[4]}-md.avif 1200w, img/products/${c[4]}-hd.avif 1600w" sizes="(max-width:600px) 90vw, (max-width:1100px) 50vw, 40vw"><img loading="lazy" decoding="async" src="img/products/${c[4]}.webp" srcset="img/products/${c[4]}.webp 800w, img/products/${c[4]}-md.webp 1200w, img/products/${c[4]}-hd.webp 1600w" sizes="(max-width:600px) 90vw, (max-width:1100px) 50vw, 40vw" alt="${esc(c[0])} instruments catalogue, Trimed"></picture></div><h3>${esc(c[0])}</h3><span class="m">${c[3]} pages, free preview</span></a>`).join('');
if(!$('pg').dataset.pre)$('pg').insertAdjacentHTML('beforeend',`<a class="pc pco rv" href="#oem"><div class="im"><span class="rg" aria-hidden="true"></span><span class="pl2" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span><b>Need something else?</b><span class="ds">To your drawing or sample.</span><i>Discuss OEM <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></i></div><h3>Custom and OEM</h3><span class="m">Made to your specification</span></a>`);


const mqx=['General surgery','Cardiovascular and thoracic','Neurosurgery','Orthopaedic','ENT','Ophthalmology','Plastic surgery','Gynaecology','Urology','Dental','Veterinary','VATS','Titanium','Sterilization baskets'];
if(!$('mq').dataset.pre)$('mq').innerHTML=(mqx.map(d=>`<span>${esc(d)}</span>`).join('')).repeat(2);

const reels=[['CNC machining','Swiss-type lathes and VMC centres turning and milling parts.',2],['Milling and drilling','VMC milling and drilling, then ratchets and joints fitted by hand.',8],['Hand setting and filing','Craftsmen hammer, set and file every instrument by hand.',6],['Laser welding and inspection','Retractors welded and checked under the microscope.',1],['Filing and marking','Jaws and serrations filed by hand, then marked with the Trimed name.',7],['Skilled craftsmen','CNC programming and hand work at every station.',4],['Polishing and final checks','Polishing and inspection before dispatch.',5],['Drilling, finishing and packing','From the drill press to the sealed pouch.',3]];
if(!$('fl5').dataset.pre)$('fl5').innerHTML=reels.map((r,i)=>`<button type="button" data-i="${i}" class="${i===0?'on':''}"><small>${nn(i)}</small><img class="th" src="video/thumb-${r[2]}.webp" alt="" width="56" height="56" loading="lazy" decoding="async"><span><b>${esc(r[0])}</b><span class="d">${esc(r[1])}</span></span><i><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z"/></svg></i></button>`).join('');
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,wideQ=matchMedia('(min-width:981px)');
const vio=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;if(en.isIntersecting){if(!v.src&&v.dataset.src)v.src=v.dataset.src;if(!(fine&&v.closest('.reel')))v.play().catch(()=>{})}else v.pause()}),{threshold:.3});
document.querySelectorAll('.hvv').forEach(v=>{if(!v.closest('#hf'))vio.observe(v)});
const fv=$('mv');let mvi=0;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){fv.src=fv.dataset.src;vio.observe(fv);o.disconnect()}},{rootMargin:'400px'}).observe(fv);
const pick=i=>{mvi=i;fv.src=`video/preview/plant-${reels[i][2]}.mp4`;fv.poster=`video/plant-${reels[i][2]}.webp`;fv.play().catch(()=>{});$('mvt').textContent=reels[i][0];document.querySelectorAll('#fl5 button').forEach((b,k)=>b.classList.toggle('on',k===i))};
$('fl5').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pick(+b.dataset.i);if(matchMedia('(max-width:900px)').matches){const r=$('pv2').getBoundingClientRect();scrollTo({top:scrollY+r.top-80,behavior:'smooth'})}});
const lb=$('lb'),lbV=$('lbV');let lbi=0;
const openLb=i=>{lbi=(i+reels.length)%reels.length;lbV.src=`video/plant-${reels[lbi][2]}.mp4`;lbV.poster=`video/plant-${reels[lbi][2]}.webp`;$('lbT').textContent=reels[lbi][0];$('lbD').textContent=reels[lbi][1];lb.classList.add('on');document.body.style.overflow='hidden';lbV.muted=false;lbV.play().catch(()=>{lbV.muted=true;lbV.play().catch(()=>{})})};
const closeLb=()=>{lb.classList.remove('on');lbV.pause();document.body.style.overflow=''};
$('pv2').addEventListener('click',()=>openLb(mvi));
$('lbX').addEventListener('click',closeLb);$('lbN').addEventListener('click',()=>openLb(lbi+1));$('lbP').addEventListener('click',()=>openLb(lbi-1));
lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});

const sys=[['systems/cervical-retractor','Retractor systems','Our cervical retractor system is CNC machined and laser welded where appropriate, with blades also offered in radiolucent material.',['Cervical','CCR','Leyla','Rochard','Universal','Fiberoptic']],['systems/chest-spreader','Chest spreaders','Finochietto-type rack and pinion rib spreaders for controlled opening in thoracic and cardiovascular surgery.',['Rib spreaders','Sternum retractors','Cardiovascular']],['products/vats','VATS instruments','Long, slender instruments for video-assisted thoracoscopic surgery: forceps, needle holders, scissors and suction tubes.',['DeBakey forceps','Lymph node forceps','Needle holders']],['systems/implant-instruments','Instruments for implants','Screwdrivers, sleeves, taps, countersinks, guides, bending irons and presses for implant systems, made to drawings.',['Screwdrivers and taps','Guides and sleeves','Bending irons']]];
if(!$('sy').dataset.pre)$('sy').innerHTML=sys.map((s,i)=>`<article class="syr"><div class="fig cl"><picture class="pi"><source type="image/avif" srcset="img/${s[0]}.avif 800w, img/${s[0]}-md.avif 1200w, img/${s[0]}-hd.avif 1600w" sizes="(max-width:600px) 90vw, (max-width:1100px) 50vw, 40vw"><img loading="lazy" decoding="async" src="img/${s[0]}.webp" srcset="img/${s[0]}.webp 800w, img/${s[0]}-md.webp 1200w, img/${s[0]}-hd.webp 1600w" sizes="(max-width:600px) 90vw, (max-width:1100px) 50vw, 40vw" alt="${esc(s[1])} by Trimed"></picture></div><div class="rv"><small>${nn(i)}</small><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p><div class="tags">${s[3].map(c=>`<span>${c}</span>`).join('')}</div></div></article>`).join('');

const pts=[['Tungsten carbide jaws','Tungsten carbide inserts hold the needle securely and resist wear much better than plain stainless steel jaws.'],['Box joint','The joint where the two halves cross, fitted by hand for a smooth, even action.'],['Ratchet lock','Locks the jaws on the needle and releases with a gentle squeeze.'],['Gold handles','Gold-coloured rings are the usual sign of an instrument with tungsten carbide inserts.']];
if(!$('pts').dataset.pre)$('pts').innerHTML=pts.map((p,i)=>`<button class="pt" data-i="${i}"><i>${nn(i)}</i><span style="display:block"><b>${p[0]}</b><span><span>${p[1]}</span></span></span></button>`).join('');
const stg=$('stg2'),zm=$('zm'),hsP=[...document.querySelectorAll('.hs')].map(b=>[parseFloat(b.style.left),parseFloat(b.style.top)]);
const narrow=matchMedia('(max-width:860px)');let anI=-1,anT=0,anUser=false;
const setPt=(i,zoom=true)=>{anI=i;document.querySelectorAll('.pt').forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.remove('run')});document.querySelectorAll('.hs').forEach((x,k)=>x.classList.toggle('on',k===i));
 if(zoom&&i>=0){const [x,y]=hsP[i];zm.style.transform=`scale(1.7) translate(${(50-x)*.9}%,${(50-y)*.6}%)`;stg.classList.add('zoomed');$('anNow').innerHTML=`<i>${nn(i)}</i><b>${esc(pts[i][0])}</b>`}else{zm.style.transform='';stg.classList.remove('zoomed')}};
const anAuto=()=>{clearTimeout(anT);if(anUser)return;const p=document.querySelectorAll('.pt')[anI];if(p){void p.offsetWidth;p.classList.add('run')}anT=setTimeout(()=>{setPt((anI+1)%pts.length);anAuto()},5000)};
const anGo=(i,scroll)=>{anUser=true;clearTimeout(anT);setPt(i);if(scroll&&narrow.matches){const r=stg.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight)scrollTo({top:scrollY+r.top-80,behavior:'smooth'})}};
setPt(0,false);document.querySelector('.pt').classList.add('on');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!anUser){setPt(0);anAuto()}},900)}},{threshold:.5}).observe(stg);
document.addEventListener('click',e=>{const b=e.target.closest('.pt,.hs');if(b)anGo(+b.dataset.i,b.classList.contains('pt'))});
$('anN').addEventListener('click',()=>anGo((anI+1)%pts.length));$('anP').addEventListener('click',()=>anGo((anI+pts.length-1)%pts.length));$('anOv').addEventListener('click',()=>{anUser=true;clearTimeout(anT);setPt(-1,false)});

const lz=$('lz'),lens=$('lens'),li=$('lzImg'),Z=2.4;
lens.style.backgroundImage=`url(${li.getAttribute('src')})`;
const mv=(cx,cy)=>{const r=li.getBoundingClientRect(),lr=lz.getBoundingClientRect(),x=cx-r.left,y=cy-r.top;if(x<0||x>r.width||y<-20||y>r.height+20){lz.classList.remove('on');return}lz.classList.add('on');const L=lens.offsetWidth/2;lens.style.left=(cx-lr.left)+'px';lens.style.top=(cy-lr.top)+'px';lens.style.backgroundSize=`${r.width*Z}px ${r.height*Z}px`;lens.style.backgroundPosition=`${-(x*Z-L)}px ${-(y*Z-L)}px`};
lz.addEventListener('pointermove',e=>mv(e.clientX,e.clientY));lz.addEventListener('pointerdown',e=>mv(e.clientX,e.clientY));
lz.addEventListener('pointerleave',()=>lz.classList.remove('on'));lz.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')lz.classList.remove('on')});

const certs=[['mdr','EU MDR','Regulation (EU) 2017/745, Class Ir reusable devices','SGS Belgium NV, NB 1639','PK25/00000098','3 Jun 2030'],['iso13485','ISO 13485:2016','Medical devices quality management','SGS United Kingdom','PK25/00000064','14 Mar 2028'],['iso9001','ISO 9001:2015','Quality management systems','Intertek, UKAS','0206225','27 Feb 2028'],['ecrep','EU Authorised Rep.','EC REP agreement, registered with AEMPS (Spain)','CMC Medical Devices, Spain','ECREP20260415.6','4 Apr 2027'],['','US FDA','Registered establishment, Class I instruments','U.S. FDA','3008864554','Registered']];
if(!$('cg').dataset.pre)$('cg').innerHTML=certs.map((c,i)=>`<div class="cc rv" style="transition-delay:${i*.08}s">${c[0]?`<button class="ci" data-cur="View" data-src="img/certificates/${c[0]}.webp" data-t="${c[1]}" aria-label="View ${c[1]} certificate"><img loading="lazy" decoding="async" src="img/certificates/thumbs/${c[0]}.webp" alt="${c[1]} certificate, Trimed (Pvt) Ltd"></button>`:`<div class="ci nf"><b>FDA</b><span>Registered establishment. Registration no. 3008864554</span></div>`}<h3>${c[1]}</h3><p>${c[2]}</p><dl><div><dt>Issued by</dt><dd>${c[3]}</dd></div><div><dt>Number</dt><dd>${c[4]}</dd></div>${c[0]?'':`<div><dt>Status</dt><dd>${c[5]}</dd></div>`}</dl></div>`).join('');
if(!$('grpT').dataset.pre)$('grpT').innerHTML=['Scissors','Forceps','Needle holders','Curettes','Retractors','Scalpel handles','Scalpel knives','Probes and dilators'].map(g=>`<span>${g}</span>`).join('');
const ilb=$('ilb');$('cg').addEventListener('click',e=>{const b=e.target.closest('button.ci');if(!b)return;$('ilbImg').src=b.dataset.src;$('ilbImg').alt=b.dataset.t+' certificate';ilb.classList.add('on');document.body.style.overflow='hidden'});
const closeI=()=>{ilb.classList.remove('on');document.body.style.overflow=''};
$('ilbX').addEventListener('click',closeI);
['mdrV','mdrC'].forEach(id=>$(id).addEventListener('click',()=>{$('ilbImg').src='img/certificates/mdr.webp';$('ilbImg').alt='EU MDR certificate';ilb.classList.add('on');document.body.style.overflow='hidden'}));ilb.addEventListener('click',e=>{if(e.target===ilb)closeI()});

const team=[['muhammad-iqbal','Muhammad Iqbal','Chief Executive',''],['kashaf-iqbal','Kashaf Iqbal','Director Production','B.Sc. Industrial Engineering (USA), MBA (UK)','kashaf@trimed-ltd.com'],['gohar-iqbal','Dr. Gohar Iqbal','Director International Sales','MBBS','gohar@trimed-ltd.com','drgohariqbal'],['shahzada-hassan','Shahzada Hassan','Director Quality Assurance','B.C.S.','hassan@trimed-ltd.com']];
if(!$('tm').dataset.pre)$('tm').innerHTML=team.map((t,i)=>`<figure class="rv" style="transition-delay:${i*.08}s"><div class="ph"><img loading="lazy" decoding="async" src="img/team/${t[0]}.webp" alt="${t[1]}, ${t[2]} at Trimed"></div><figcaption><b>${t[1]}</b><span class="r">${t[2]}</span>${t[3]?`<small>${t[3]}</small>`:''}${t[4]?`<a class="g-mail" href="mailto:${t[4]}">${t[4].replace('@','<wbr>@')}</a>`:''}${t[5]?`<span class="g-im" title="WeChat, KakaoTalk and LINE ID"><i>WeChat</i><i>Kakao</i><i>LINE</i>${t[5]}</span>`:''}</figcaption></figure>`).join('');

const shows=[['WHX Dubai','Dubai, UAE','AE','Feb','9 to 12','whx'],['CMEF','Shanghai, China','CN','Apr','9 to 12','cmef-sh'],['Hospitalar','São Paulo, Brazil','BR','May','19 to 22','hosp'],['FIME','Miami, USA','US','Jun','17 to 19','fime'],['Medical Japan','Tokyo, Japan','JP','Oct','7 to 9','japan'],['CMEF','Beijing, China','CN','Oct','21 to 24','cmef-bj'],['MEDICA','Dusseldorf, Germany','DE','Nov','16 to 19','medica']];
if(!$('ex').dataset.pre)$('ex').innerHTML=shows.map(s=>`<li class="${s[5]?'ph':''}" data-show="${s[5]}"><span class="dt"><b>${s[3]} 2026</b><small>${s[4]}</small></span><span class="nm"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></span><span class="rt">${s[5]?`<button type="button" class="pc2" aria-label="See photos from ${esc(s[0])}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>Photos</span></button>`:''}<span class="cco">${s[2]}</span></span></li>`).join('');
/* exhibition slideshow */
{const box=$('exs'),fs=[...box.querySelectorAll('figure')],bs=[...box.querySelectorAll('.br i')],D=5000;let k=0,t=0,vis=false,hov=false;
 const show=n=>{k=(n+fs.length)%fs.length;fs.forEach((f,i)=>f.classList.toggle('on',i===k));const nx=fs[(k+1)%fs.length].querySelector('img');if(nx.loading==='lazy')nx.loading='eager';
  bs.forEach((b,i)=>{b.classList.remove('run');b.classList.toggle('done',i<k)});const sk=fs[k].dataset.show;document.querySelectorAll('#ex li').forEach(l=>l.classList.toggle('shw',!!sk&&l.dataset.show===sk));$('exc').textContent=String(k+1).padStart(2,'0')+' / '+String(fs.length).padStart(2,'0');tick()};
 const tick=()=>{clearTimeout(t);const b=bs[k];b.classList.remove('run');if(vis&&!hov){void b.offsetWidth;b.style.setProperty('--dur',D+'ms');b.classList.add('run');t=setTimeout(()=>show(k+1),D)}};
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;tick()},{threshold:.35}).observe(box);
 if(fine){box.addEventListener('mouseenter',()=>{hov=true;tick()});box.addEventListener('mouseleave',()=>{hov=false;tick()})}
 $('exN').addEventListener('click',e=>{e.stopPropagation();show(k+1)});$('exP').addEventListener('click',e=>{e.stopPropagation();show(k-1)});box.addEventListener('click',()=>show(k+1));
 let x0=null;box.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});box.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){e.preventDefault();show(k+(dx<0?1:-1))}});
 $('ex').addEventListener('click',e=>{const l=e.target.closest('li.ph');if(!l)return;const n=fs.findIndex(f=>f.dataset.show===l.dataset.show);if(n<0)return;show(n);if(matchMedia('(max-width:960px)').matches){const r=box.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight)scrollTo({top:scrollY+r.top-80,behavior:'smooth'})}});
 show(0)}

/* header */
const top=$('top'),bur=$('burger'),mn=$('menu'),ind=$('ind');
const mvInd=a=>{if(!a){ind.classList.remove('on');return}ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`;ind.classList.add('on')};
mn.addEventListener('mouseover',e=>{const a=e.target.closest('a');if(a)mvInd(a)});mn.addEventListener('mouseleave',()=>mvInd(mn.querySelector('a.act')));
const setMenu=o=>{top.classList.toggle('open',o);top.classList.remove('hide');bur.setAttribute('aria-expanded',o);$('bl').textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':'';document.querySelectorAll('.mob a.m').forEach((a,i)=>a.style.transitionDelay=o?(.15+i*.04)+'s':'0s')};
bur.addEventListener('click',()=>setMenu(!top.classList.contains('open')));
$('mob').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);closeLb();closeI()}if(lb.classList.contains('on')){if(e.key==='ArrowRight')openLb(lbi+1);if(e.key==='ArrowLeft')openLb(lbi-1)}});

/* split headings into words */
document.querySelectorAll('.sp').forEach(h=>{let k=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=t;s.style.transitionDelay=(k++*.05)+'s';w.appendChild(s);f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(h)});
/* statement words */
const stm=$('stm');if(!stm.querySelector('.x'))stm.innerHTML=stm.textContent.split(' ').map(w=>`<span class="x">${w}</span>`).join(' ');
const xs=[...stm.querySelectorAll('.x')];

/* reveal */
const swipeRow=el=>{for(let p=el.parentElement,k=0;p&&k<3;p=p.parentElement,k++){if(p.scrollWidth>p.clientWidth+2&&getComputedStyle(p).overflowX!=='visible')return p}return null};
const ro=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');ro.unobserve(en.target);if(en.target.dataset.n!==undefined)count(en.target);const sr=swipeRow(en.target);if(sr)sr.querySelectorAll('.rv,.cl').forEach(x=>{x.classList.add('in');ro.unobserve(x)})}}),{rootMargin:'0px 0px -10% 0px',threshold:.01});
const revs=[...document.querySelectorAll('.rv,.sp,.cl,.steps,[data-n]')];revs.forEach(el=>ro.observe(el));
const chk=()=>{const H=innerHeight;revs.forEach(el=>{if(!el.classList.contains('in')){const r=el.getBoundingClientRect();if(r.top<H*.95&&r.bottom>0){el.classList.add('in');if(el.dataset.n!==undefined)count(el)}}})};
let ckT=0;addEventListener('scroll',()=>{clearTimeout(ckT);ckT=setTimeout(chk,250)},{passive:true});addEventListener('load',chk);setTimeout(chk,2600);
setTimeout(()=>{revs.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*1.2)el.classList.add('in')})},3500);
function count(el){const t=+el.dataset.n,s=el.dataset.s||'',yr=t>1800&&t<2100,st=performance.now(),d=1600;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const f=n=>{const p=Math.min(1,(n-st)/d),e=1-Math.pow(1-p,4),v=Math.round((yr?1800:0)+(t-(yr?1800:0))*e);el.textContent=(yr?v:v.toLocaleString('en-US'))+(p===1?s:'');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}


/* hero film window: plays the process steps one after another */
{const hf=$('hf');if(hf){const vs=[...hf.querySelectorAll('video')],bs=[...hf.querySelectorAll('.hfb b')],cs=[...hf.querySelectorAll('.hc')],ch=[...document.querySelectorAll('.hch button')],CL=6500,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let cur=0,tm=0,vis=true;
 const load=v=>{if(v&&v.dataset.src&&!v.getAttribute('src')){v.src=v.dataset.src;v.preload='auto'}};
 const run=()=>{clearTimeout(tm);const b=bs[cur];b.style.transition='none';b.style.transform='scaleX(0)';void b.offsetWidth;if(rm||!vis)return;b.style.transition=`transform ${CL}ms linear`;b.style.transform='scaleX(1)';tm=setTimeout(()=>show(cur+1),CL)};
 const show=i=>{cur=(i+vs.length)%vs.length;vs.forEach((v,n)=>{const on=n===cur;v.classList.toggle('on',on);if(on){load(v);try{v.currentTime=0}catch(e){}if(vis){const p=v.play();if(p)p.catch(()=>{})}}else setTimeout(()=>{if(!v.classList.contains('on'))v.pause()},1000)});
  cs.forEach((c,n)=>c.classList.toggle('on',n===cur));ch.forEach((b,n)=>{b.classList.toggle('on',n===cur);b.setAttribute('aria-pressed',n===cur)});bs.forEach((b,n)=>{if(n!==cur){b.style.transition='none';b.style.transform=n<cur?'scaleX(1)':'scaleX(0)'}});run();const nx=cur;setTimeout(()=>{if(nx===cur&&vis)load(vs[(cur+1)%vs.length])},3000)};
 ch.forEach((b,n)=>b.addEventListener('click',()=>show(n)));
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;const v=vs[cur];if(vis){const p=v.play();if(p)p.catch(()=>{});run()}else{v.pause();clearTimeout(tm)}},{threshold:.15}).observe(hf);
 show(0);
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){const hr=document.querySelector('.hero');let pf=0;hr.addEventListener('pointermove',e=>{if(pf||innerWidth<981)return;pf=requestAnimationFrame(()=>{pf=0;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;hf.style.transform=`translate(${-x*14}px,${-y*14}px)`})});hr.addEventListener('pointerleave',()=>hf.style.transform='')}}}
/* scroll-linked */
const prog=$('prog'),hv=[...document.querySelectorAll('.vt')],wide=matchMedia('(min-width:861px)');let tk=false,ly=0;const links=[...document.querySelectorAll('.menu a')],secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const fctaHide=new Set();new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?fctaHide.add(e.target):fctaHide.delete(e.target));onS()},{rootMargin:'0px 0px -30% 0px'}).observe($('contact'));new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?fctaHide.add(e.target):fctaHide.delete(e.target));onS()}).observe(document.querySelector('footer'));
let L={};const meas=()=>{const sy=scrollY;L={h:document.documentElement.scrollHeight-innerHeight,ct:$('contact').getBoundingClientRect().top+sy,ft:document.querySelector('footer').getBoundingClientRect().top+sy,sc:secs.map(s=>[s.id,s.getBoundingClientRect().top+sy]),st:stm.getBoundingClientRect().top+sy,sh:stm.offsetHeight}};
new ResizeObserver(()=>{meas();onS()}).observe(document.body);
const onS=()=>{tk=false;if(!L.sc)meas();const y=scrollY,h=L.h;prog.style.transform=`scaleX(${h>0?y/h:0})`;
 if(y<innerHeight*1.5&&wide.matches)hv.forEach(t=>{t.querySelector('video').style.translate=`0 ${y*+t.dataset.k}px`});if((y>20)!==onS.s){onS.s=y>20;top.classList.toggle('solid',onS.s)}
 $('fcta').classList.toggle('on',y>innerHeight*.9&&!fctaHide.size&&!top.classList.contains('open'));
 {const d=y-ly;ly=y;const hd=v=>{if(v!==onS.h){onS.h=v;top.classList.toggle('hide',v)}};if(top.classList.contains('open')||y<400){onS.a=0;hd(false)}else{onS.a=(Math.sign(d)===Math.sign(onS.a||0)?onS.a:0)+d;if(onS.a>60)hd(true);else if(onS.a<-24)hd(false)}}
 let cur='';L.sc.forEach(([id,t])=>{if(t-y<innerHeight*.4)cur=id});if(cur!==onS.c){onS.c=cur;links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+cur));document.querySelectorAll('.mob a.m').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+cur));if(!mn.matches(':hover'))mvInd(mn.querySelector('a.act'))}
 const p=Math.min(1,Math.max(0,(innerHeight*.85-(L.st-y))/(L.sh+innerHeight*.35)));const n=Math.round(p*xs.length);if(n!==onS.n){onS.n=n;xs.forEach((x,i)=>x.classList.toggle('on',i<n))}};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});addEventListener('resize',onS);onS();

/* form */
const v=id=>$(id).value.trim();
$('qf').addEventListener('submit',e=>{e.preventDefault();const out=$('out');
 if(!v('qName')||!v('qMail')){out.className='out on';out.textContent='Please add your name and email.';return}
 const body=`Request for quotation\n\nName: ${v('qName')}\nCompany: ${v('qCo')}\nEmail: ${v('qMail')}\nCountry: ${v('qCountry')}\nNeed: ${v('qInt')}\n\nItems:\n${v('qItems')||'(none listed)'}\n\nMessage:\n${v('qMsg')}`;
 const mail='mailto:info@trimed-ltd.com?subject='+encodeURIComponent('Quote request from '+(v('qCo')||v('qName')))+'&body='+encodeURIComponent(body);
 location.href=mail;
 out.className='out on';out.innerHTML='<b>Your email app should now open with your request ready to send.</b> If it did not, write to <a href="mailto:info@trimed-ltd.com">info@trimed-ltd.com</a>.';
});

$('pills').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('pills').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('qInt').value=b.dataset.v});
/* preloader cleanup */
setTimeout(()=>{const pl=$('pl');if(pl)pl.classList.add('gone')},1800);

if(fine){
 /* cursor */
 const cu=$('cur'),ct=$('curT');let cx=innerWidth/2,cy=innerHeight/2,tx=cx,ty=cy;
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;cu.classList.add('on')},{passive:true});
 document.addEventListener('pointerleave',()=>cu.classList.remove('on'));
 let lr=0;const loop=()=>{cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cu.style.transform=`translate(${cx}px,${cy}px)`;lr=(Math.abs(tx-cx)+Math.abs(ty-cy)>.3)?requestAnimationFrame(loop):0};addEventListener('mousemove',()=>{if(!lr)lr=requestAnimationFrame(loop)},{passive:true});
 document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-cur]');if(t){ct.textContent=t.dataset.cur;cu.classList.add('big')}else cu.classList.remove('big');cu.style.opacity=e.target.closest('#lz,input,textarea,select')?'0':''});
 /* hero cards parallax */
 {const st=$('stg'),cs=[...st.querySelectorAll('.vt')];document.querySelector('.hero').addEventListener('pointermove',e=>{if(innerWidth<981)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;cs.forEach(c=>{const d=+c.dataset.d;c.style.transform=`translate(${-x*d}px,${-y*d}px)`})});document.querySelector('.hero').addEventListener('pointerleave',()=>cs.forEach(c=>c.style.transform=''))}
 /* magnetic buttons */
 document.querySelectorAll('.mg').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`});b.addEventListener('pointerleave',()=>b.style.translate='')});
 /* catalogue tile tilt */
 document.querySelectorAll('.pc .im').forEach(t=>{t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`});t.addEventListener('pointerleave',()=>t.style.transform='')});
}
}

/* pause looping animations in sections that are off screen */
{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{rootMargin:'100px'});document.querySelectorAll('section,footer,.mq').forEach(s=>io.observe(s))}
