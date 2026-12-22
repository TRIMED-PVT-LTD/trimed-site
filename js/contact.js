/* Contact page form: writes the message and hands it to the visitor's own email account (js/mailer.js). */
(()=>{
const f=document.getElementById('cf');if(!f)return;
const err=document.getElementById('cfe'),ok=document.getElementById('cfo');
const v=(k,m=160)=>String(f.elements[k].value||'').trim().slice(0,m),one=s=>s.replace(/\s+/g,' ');
const topics={price:'Price request',oem:'OEM manufacturing',distributor:'Becoming a distributor',samples:'Samples',quality:'Quality and certificates',visit:'Plant visit'};
const t0=topics[new URLSearchParams(location.search).get('topic')];if(t0)f.elements.topic.value=t0;
f.addEventListener('submit',e=>{e.preventDefault();err.hidden=true;
 const bad=(m,k)=>{err.textContent=m;err.hidden=false;f.elements[k].focus()};
 const miss=['name','company','country','msg'].find(k=>!v(k));if(miss)return bad(miss==='msg'?'Please write a short message.':'Please fill in your name, company and country.',miss);
 const text=`${v('msg',3000)}\n\nName: ${one(v('name'))}\nCompany: ${one(v('company'))}\nCountry: ${one(v('country'))}${v('phone')?'\nPhone: '+one(v('phone')):''}`;
 tmMail(ok,`${v('topic')} from ${one(v('company'))} (${one(v('country'))})`,text)});
})();
