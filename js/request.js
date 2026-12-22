/* Catalogue request form (products page). Writes the request and hands it to the visitor's own email account (js/mailer.js). */
(()=>{
const f=document.getElementById('rqf');if(!f)return;
const err=document.getElementById('rqe'),ok=document.getElementById('rqok');
const sec=document.getElementById('request');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* "Request full catalogue" buttons and search results tick the right catalogue */
document.addEventListener('click',e=>{const b=e.target.closest('[data-req]');if(!b)return;e.preventDefault();
 const cb=f.querySelector(`input[data-id="${b.dataset.req}"]`);if(cb)cb.checked=true;
 sec.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
 setTimeout(()=>{const n=f.elements.name;if(!n.value)n.focus({preventScroll:true})},650)});
/* the catalogue tab bar hides while the form or the OEM block is on screen */
const vis=new Set();
const io={observe(){}};
[sec,document.getElementById('quote')].forEach(el=>el&&io.observe(el));
const navChk=()=>document.body.classList.toggle('p-nonav',sec.getBoundingClientRect().top<innerHeight*.55);let nt=0;addEventListener('scroll',()=>{if(!nt)nt=requestAnimationFrame(()=>{nt=0;navChk()})},{passive:true});navChk();
const show=m=>{err.textContent=m;err.hidden=!m};
f.addEventListener('submit',e=>{e.preventDefault();show('');
 const v=k=>(f.elements[k].value||'').trim(),one=s=>s.replace(/\s+/g,' ').slice(0,200);
 const miss=['name','company','country'].find(k=>!v(k));
 if(miss){show('Please fill in your name, company and country.');f.elements[miss].focus();return}
 const list=[...f.querySelectorAll('input[name="cat"]:checked')].map(c=>c.value);
 if(!list.length){show('Please tick at least one catalogue.');return}
 const text=`Please send us these catalogues:\n${list.map(x=>'- '+x).join('\n')}\n\n${v('msg')?v('msg').slice(0,2000)+'\n\n':''}Name: ${one(v('name'))}\nCompany: ${one(v('company'))}\nCountry: ${one(v('country'))}\nWe are a: ${v('role')}`;
 tmMail(ok,`Catalogue request: ${list.join(', ')} (${one(v('company'))})`,text)});
})();
