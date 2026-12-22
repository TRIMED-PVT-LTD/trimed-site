/* Quote list: visitors collect instruments on any page and send one enquiry.
   The list lives only in this browser (localStorage "tm-quote") until it is sent.
   Sending: FormSubmit to info@trimed-ltd.com, with the visitor's own email app as fallback.
   Any element with class "q-add" and a data-q='{"n","s","k","c","p"}' attribute adds an instrument:
   n name, s size, k catalogue numbers (space separated), c catalogue, p printed page. */
(()=>{
const TO='info@trimed-ltd.com',ENDPOINT='https://formsubmit.co/ajax/'+TO,KEY='tm-quote',MAX=100;
const el=(t,a,...kids)=>{const n=document.createElement(t);for(const k in a||{}){if(k==='text')n.textContent=a[k];else if(k in n&&k!=='list')n[k]=a[k];else n.setAttribute(k,a[k])}kids.forEach(k=>k&&n.append(k));return n};
const str=(v,m)=>String(v==null?'':v).replace(/\s+/g,' ').trim().slice(0,m);
const tidy=x=>({n:str(x.n,140),s:str(x.s,140),k:str(x.k,400),c:str(x.c,60),p:str(x.p,20),q:Math.min(99999,Math.max(1,parseInt(x.q,10)||1)),o:str(x.o,160)});
const id=x=>[x.c,x.p,x.n,x.k].join('|');
let items=[];
const read=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');items=Array.isArray(a)?a.slice(0,MAX).map(tidy).filter(x=>x.n||x.k):[]}catch(e){items=[]}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}paint()};
const nums=x=>{const a=x.k?x.k.split(' '):[];return a.length===2||a.length>3?`${a[0]} to ${a[a.length-1]}`:a.join(', ')};
const many=x=>x.k.split(' ').length>1;

/* floating button */
const count=el('b',{text:'0'}),pill=el('button',{type:'button',className:'q-pill',hidden:true},el('span',{text:'Quote list'}),count);
const live=el('span',{className:'q-sr'});live.setAttribute('aria-live','polite');

/* panel */
const list=el('ul',{className:'q-list'}),empty=el('p',{className:'q-empty',text:'Your list is empty. Search our instruments and press Add, or type a catalogue number below.'});
const manual=el('input',{type:'text',id:'q-man',placeholder:'For example 11-552-18',autocomplete:'off',maxLength:80});
const manF=el('form',{className:'q-man'},el('label',{htmlFor:'q-man',text:'Add a catalogue number or instrument'}),el('div',{},manual,el('button',{type:'submit',className:'q-b2',text:'Add'})));
const fld=(label,name,o)=>el('label',{text:label},el(o&&o.area?'textarea':'input',Object.assign({name,maxLength:o&&o.area?1500:160},o&&o.p)));
const hp=fld('Leave empty','website',{p:{tabIndex:-1,autocomplete:'off'}});hp.className='q-hp';hp.setAttribute('aria-hidden','true');
const err=el('p',{className:'q-err',hidden:true});err.setAttribute('role','alert');
const send=el('button',{type:'submit',className:'btn o q-send',text:'Send quote request'});
const pp=el('p',{className:'q-note',text:'Goes to our sales team at '+TO+'. '},el('a',{href:'privacy.html',text:'Privacy policy'}));
const form=el('form',{className:'q-form',noValidate:true},
 el('h3',{text:'Your details'}),
 el('div',{className:'q-2'},fld('Your name','name',{p:{autocomplete:'name'}}),fld('Company','company',{p:{autocomplete:'organization'}})),
 el('div',{className:'q-2'},fld('Work email','email',{p:{type:'email',autocomplete:'email'}}),fld('Country','country',{p:{autocomplete:'country-name'}})),
 fld('Message (optional)','msg',{area:true,p:{rows:2}}),hp,err,send,pp);
const done=el('div',{className:'q-done',hidden:true,tabIndex:-1});done.setAttribute('role','status');
const copy=el('button',{type:'button',className:'q-link',text:'Copy list'}),clear=el('button',{type:'button',className:'q-link',text:'Clear list'});
const tools=el('div',{className:'q-tools'},copy,clear);
const close=el('button',{type:'button',className:'q-x',text:'\u00d7'});close.setAttribute('aria-label','Close quote list');
const title=el('h2',{id:'q-h',text:'Quote list'});
const dlg=el('dialog',{className:'q-dlg'},el('div',{className:'q-in'},el('header',{},title,close),done,empty,list,tools,manF,form));
dlg.setAttribute('aria-labelledby','q-h');

const btnState=b=>{let x;try{x=tidy(JSON.parse(b.dataset.q))}catch(e){return}
 const on=items.some(i=>id(i)===id(x));b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'Added':'Add';b.setAttribute('aria-label',(on?'Remove from quote list: ':'Add to quote list: ')+(x.n||x.k))};
const buttons=root=>(root||document).querySelectorAll('.q-add').forEach(btnState);
function row(x){
 const qty=el('input',{type:'number',min:1,max:99999,value:x.q,inputMode:'numeric'});qty.setAttribute('aria-label','Quantity: '+(x.n||x.k));
 qty.addEventListener('change',()=>{x.q=tidy({q:qty.value}).q;qty.value=x.q;save()});
 const rm=el('button',{type:'button',className:'q-rm',text:'\u00d7'});rm.setAttribute('aria-label','Remove '+(x.n||x.k));
 rm.addEventListener('click',()=>{items=items.filter(i=>i!==x);save();draw();(list.querySelector('.q-rm')||manual).focus()});
 const info=el('div',{className:'q-i'},el('b',{text:x.n||x.k}));
 if(x.n&&x.k)info.append(el('span',{text:'Cat. no. '+nums(x)}));
 const sub=[x.s,x.c&&(x.c+(x.p?', page '+x.p:''))].filter(Boolean).join(' \u00b7 ');if(sub)info.append(el('span',{text:sub}));
 const li=el('li',{},info,el('label',{className:'q-q',text:'Qty'},qty),rm);
 if(many(x)){const o=el('input',{type:'text',value:x.o,maxLength:160,placeholder:'Which size or number?'});o.setAttribute('aria-label','Size or exact number for '+x.n);
  o.addEventListener('change',()=>{x.o=str(o.value,160);save()});li.append(el('div',{className:'q-o'},o))}
 return li}
function draw(){list.replaceChildren(...items.map(row));empty.hidden=items.length>0||!done.hidden;tools.hidden=!items.length;form.hidden=!items.length}
function paint(){count.textContent=items.length;pill.hidden=!items.length;document.body.classList.toggle('q-has',items.length>0);pill.setAttribute('aria-label',`Open quote list, ${items.length} item${items.length===1?'':'s'}`);buttons()}
const open=()=>{done.hidden=true;err.hidden=true;draw();dlg.showModal();document.documentElement.classList.add('q-lock')};
dlg.addEventListener('close',()=>document.documentElement.classList.remove('q-lock'));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
close.addEventListener('click',()=>dlg.close());pill.addEventListener('click',open);
document.addEventListener('click',e=>{const o=e.target.closest('[data-quote-open]');if(o){e.preventDefault();open();return}
 const b=e.target.closest('.q-add');if(!b)return;e.preventDefault();
 let x;try{x=tidy(JSON.parse(b.dataset.q))}catch(_){return}
 const had=items.some(i=>id(i)===id(x));
 if(had)items=items.filter(i=>id(i)!==id(x));else if(items.length>=MAX){live.textContent=`The list is full (${MAX} items). Please send it first.`;return}else items.push(x);
 save();live.textContent=(x.n||x.k)+(had?' removed from':' added to')+` your quote list. ${items.length} in the list.`});
manF.addEventListener('submit',e=>{e.preventDefault();const v=str(manual.value,80);if(!v||items.length>=MAX)return;
 const isNo=/^\d{2}-\d/.test(v),x=tidy(isNo?{k:v.replace(/\s*,\s*/g,' ')}:{n:v});
 if(!items.some(i=>id(i)===id(x)))items.push(x);manual.value='';done.hidden=true;save();draw();manual.focus()});
clear.addEventListener('click',()=>{items=[];save();draw();manual.focus()});
const lines=()=>items.map((x,i)=>`${i+1}. ${x.n||'Cat. no. '+nums(x)}${x.n&&x.k?', cat. no. '+nums(x):''}${x.s?', '+x.s:''}${x.o?', wanted: '+x.o:many(x)?', size to be confirmed':''}, qty ${x.q}${x.c?` (${x.c}${x.p?', page '+x.p:''})`:''}`).join('\n');
const toClip=async()=>{try{await navigator.clipboard.writeText(lines());return true}catch(e){return false}};
copy.addEventListener('click',async()=>{const y=await toClip();copy.textContent=y?'Copied':'Copy failed';setTimeout(()=>copy.textContent='Copy list',1800)});
const say=(h,t)=>{done.replaceChildren(el('b',{text:h}),el('p',{text:t}));done.hidden=false;done.focus();dlg.querySelector('.q-in').scrollTop=0};
let busy=false;
form.addEventListener('submit',async e=>{e.preventDefault();if(busy||!items.length)return;err.hidden=true;
 const v=k=>str(form.elements[k].value,k==='email'?160:200),bad=(m,k)=>{err.textContent=m;err.hidden=false;form.elements[k].focus()};
 if(v('website')){say('Thank you.','Your request has been received.');return}
 const miss=['name','company','email','country'].find(k=>!v(k));if(miss)return bad('Please fill in your name, company, work email and country.',miss);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')))return bad('Please check your email address.','email');
 const n=items.length,msg=String(form.elements.msg.value||'').slice(0,1500);
 const data={_subject:`Quote request: ${n} instrument${n===1?'':'s'} (${v('company')})`,_template:'box',_captcha:'false',_replyto:v('email'),Name:v('name'),Company:v('company'),Email:v('email'),Country:v('country'),Instruments:lines(),Message:msg||'(none)'};
 busy=true;send.disabled=true;send.textContent='Sending';let sent=false;
 try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),15000);
  const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data),signal:ctl.signal});clearTimeout(t);
  const j=await r.json().catch(()=>({}));sent=r.ok&&String(j.success)==='true'}catch(_){}
 busy=false;send.disabled=false;send.textContent='Send quote request';
 if(sent){let ok='';try{ok=localStorage.getItem('tm-consent')}catch(_){}if(ok==='granted'&&window.dataLayer)dataLayer.push({event:'quote_sent',quote_items:n});items=[];form.reset();save();
  say('Thank you, your quote request has been sent.','Our sales team will reply by email. If you do not hear from us, write to '+TO+'.');draw();return}
 /* fallback: keep the list, copy it, and open the visitor's email app */
 const copied=await toClip();let body=`Name: ${data.Name}\nCompany: ${data.Company}\nCountry: ${data.Country}\n\n${data.Instruments}\n\n${msg}`;
 if(body.length>1500)body=copied?`Name: ${data.Name}\nCompany: ${data.Company}\nCountry: ${data.Country}\n\nPlease paste your copied instrument list here.\n\n${msg}`:body;
 const a=el('a',{href:`mailto:${TO}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(body)}`});document.body.append(a);a.click();a.remove();
 say('Almost done.',`We could not send the form directly, so your email app should open with the request. ${copied?'Your list is also copied, ready to paste. ':''}If nothing opens, email the list to ${TO}. It stays saved here.`)});

read();document.body.append(pill,live,dlg);paint();
addEventListener('storage',e=>{if(e.key===KEY){read();paint();if(dlg.open)draw()}});
window.tmQuote={refresh:buttons,open};
})();
