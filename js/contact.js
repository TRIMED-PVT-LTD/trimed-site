/* Contact page form: sends to info@trimed-ltd.com through FormSubmit; if that fails, opens the visitor's email app. */
(()=>{
const f=document.getElementById('cf');if(!f)return;
const TO='info@trimed-ltd.com',err=document.getElementById('cfe'),ok=document.getElementById('cfo'),btn=f.querySelector('button');
const v=(k,m=160)=>String(f.elements[k].value||'').trim().slice(0,m),one=s=>s.replace(/\s+/g,' ');
const say=(h,t)=>{const b=document.createElement('b'),p=document.createElement('p');b.textContent=h;p.textContent=t;ok.replaceChildren(b,p);ok.hidden=false;ok.focus()};
const topics={price:'Price request',oem:'OEM manufacturing',distributor:'Becoming a distributor',samples:'Samples',quality:'Quality and certificates',visit:'Plant visit'};
const t0=topics[new URLSearchParams(location.search).get('topic')];if(t0)f.elements.topic.value=t0;
let busy=false,last=0;
f.addEventListener('submit',async e=>{e.preventDefault();if(busy||Date.now()-last<15000)return;err.hidden=true;ok.hidden=true;
 const bad=(m,k)=>{err.textContent=m;err.hidden=false;f.elements[k].focus()};
 if(v('website')){say('Thank you.','Your message has been received.');return}
 const miss=['name','company','email','country','msg'].find(k=>!v(k));if(miss)return bad(miss==='msg'?'Please write a short message.':'Please fill in your name, company, work email and country.',miss);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')))return bad('Please check your email address.','email');
 const d={_subject:`${v('topic')} from ${one(v('company'))} (${one(v('country'))})`,_template:'table',_captcha:'false',_replyto:v('email'),Topic:v('topic'),Name:one(v('name')),Company:one(v('company')),Email:v('email'),Country:one(v('country')),Phone:one(v('phone'))||'(not given)',Message:v('msg',3000)};
 busy=true;btn.disabled=true;btn.textContent='Sending';let sent=false;
 try{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  const r=await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d),signal:c.signal});clearTimeout(t);
  const j=await r.json().catch(()=>({}));sent=r.ok&&String(j.success)==='true'}catch(_){}
 busy=false;btn.disabled=false;btn.textContent='Send message';
 if(sent){last=Date.now();f.reset();say('Thank you, your message has been sent.','Our sales team will reply by email. If you do not hear from us, write to '+TO+'.');return}
 const body=Object.entries(d).filter(([k])=>k[0]!=='_').map(([k,x])=>k+': '+x).join('\n').slice(0,1700);
 const a=document.createElement('a');a.href=`mailto:${TO}?subject=${encodeURIComponent(d._subject)}&body=${encodeURIComponent(body)}`;document.body.append(a);a.click();a.remove();
 say('Almost done.','We could not send the form directly, so your email app should open with your message. Press send there, or write to '+TO+'.')});
})();
