/* Catalogue request form (products page).
   Sends the request straight to info@trimed-ltd.com through FormSubmit (formsubmit.co), a form-to-email
   service. If that service cannot be reached, it falls back to opening the visitor's email app. */
(()=>{
const f=document.getElementById('rqf');if(!f)return;
const TO='info@trimed-ltd.com',ENDPOINT='https://formsubmit.co/ajax/'+TO;
const err=document.getElementById('rqe'),ok=document.getElementById('rqok'),btn=f.querySelector('button[type=submit]');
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
const label=btn.innerHTML;
const busy=b=>{btn.disabled=b;btn.innerHTML=b?'<span class="p-spin" aria-hidden="true"></span>Sending your request':label};
let sending=false,lastSend=0;
f.addEventListener('submit',async e=>{e.preventDefault();show('');
 const v=k=>(f.elements[k].value||'').trim();
 if(v('website')){ok.hidden=false;f.reset();return} /* bots fill the hidden field: ignore */
 const miss=['name','company','email','country'].filter(k=>!v(k));
 if(miss.length){show('Please fill in your name, company, work email and country.');f.elements[miss[0]].focus();return}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))){show('Please check your email address.');f.elements.email.focus();return}
 const list=[...f.querySelectorAll('input[name="cat"]:checked')].map(c=>c.value);
 if(!list.length){show('Please tick at least one catalogue.');return}
 if(sending||Date.now()-lastSend<15000)return;
 const clean=s=>s.replace(/[\r\n]+/g,' ').slice(0,300);
 const data={_subject:`Catalogue request: ${list.join(', ')} (${clean(v('company'))})`,_template:'table',_captcha:'false',_replyto:v('email'),
  Name:clean(v('name')),Company:clean(v('company')),Email:clean(v('email')),Country:clean(v('country')),Type:v('role'),Catalogues:list.join(', '),Message:v('msg').slice(0,2000)||'(none)'};
 sending=true;busy(true);
 let sent=false;
 try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),15000);
  const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data),signal:ctl.signal});
  clearTimeout(t);const j=await r.json().catch(()=>({}));sent=r.ok&&String(j.success)==='true';
 }catch(_){sent=false}
 sending=false;busy(false);
 if(sent){lastSend=Date.now();f.reset();ok.innerHTML='<div><b>Thank you, your request has been sent.</b> Our international sales team will email the catalogues to you. If you do not hear from us, write to <a href="mailto:'+TO+'">'+TO+'</a>.</div>';ok.hidden=false;ok.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});return}
 /* fallback: open the visitor's email app with the request filled in */
 const body=Object.entries(data).filter(([k])=>!k.startsWith('_')).map(([k,x])=>`${k}: ${x}`).join('\n')+'\n\nSent from the catalogue request form on trimed-ltd.com';
 const a=document.createElement('a');a.href=`mailto:${TO}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(body)}`;document.body.appendChild(a);a.click();a.remove();
 ok.innerHTML='<div><b>Almost done.</b> We could not send the form directly, so your email app has opened with the request filled in. Press send there, or email us at <a href="mailto:'+TO+'">'+TO+'</a>.</div>';ok.hidden=false;
});
})();
