/* Every form on the site ends here. Nothing is sent by the website: the visitor's own email account sends the message,
   so it arrives from their real address. tmMail(box, subject, text, note) opens their email app and shows, inside "box",
   buttons for Gmail, Outlook on the web and copying the text, for people whose browser has no email app set up. */
window.tmMail=(()=>{
const TO='info@trimed-ltd.com',q=encodeURIComponent;
const el=(t,p,...k)=>{const n=Object.assign(document.createElement(t),p);n.append(...k);return n};
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(_){return false}};
return async(box,subject,text,note)=>{
 const long=q(text).length>1700;               /* some email apps cut off longer links */
 const copied=long?await copy(text):false;
 const body=long?(copied?'Please paste your request here: it has been copied for you.\n\n':'')+(copied?'':text.slice(0,900)):text;
 const web=(base,s)=>el('a',{className:'tm-w',href:base+s,target:'_blank',rel:'noopener'});
 const wb=q(text).length<6000?q(text):q(body);
 const g=web('https://mail.google.com/mail/?view=cm&fs=1&to=',`${q(TO)}&su=${q(subject)}&body=${wb}`);g.textContent='Open in Gmail';
 const o=web('https://outlook.live.com/mail/0/deeplink/compose?to=',`${q(TO)}&subject=${q(subject)}&body=${wb}`);o.textContent='Open in Outlook.com';
 const c=el('button',{type:'button',className:'tm-w',textContent:'Copy message'});
 c.addEventListener('click',async()=>{c.textContent=await copy(`To: ${TO}\nSubject: ${subject}\n\n${text}`)?'Copied':'Copy failed';setTimeout(()=>c.textContent='Copy message',2000)});
 box.replaceChildren(el('b',{textContent:'Now press Send in your email app.'}),
  el('p',{textContent:(copied?'Your list is long, so we copied it: paste it into the email. ':'Your message to '+TO+' is filled in and ready. ')+(note||'')}),
  el('p',{textContent:'No email app opened? Use one of these:'}),el('div',{className:'tm-ws'},g,o,c));
 box.hidden=false;if(box.tabIndex<0)box.tabIndex=-1;box.focus({preventScroll:true});box.scrollIntoView({block:'center'});
 let ok='';try{ok=localStorage.getItem('tm-consent')}catch(_){}
 if(ok==='granted'&&window.dataLayer)dataLayer.push({event:'enquiry_email',page_path:location.pathname});
 location.href=`mailto:${TO}?subject=${q(subject)}&body=${q(body)}`;
}})();
