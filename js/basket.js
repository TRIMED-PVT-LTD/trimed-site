/* Quote list: visitors collect instruments on any page and send one enquiry.
   The list lives only in this browser (localStorage "tm-quote") until it is sent.
   Sending: js/mailer.js opens the visitor's own email account with the list filled in.
   Any element with class "q-add" and a data-q='{"n","s","k","c","p"}' attribute adds an instrument:
   n name, s size, k catalogue numbers (space separated), c catalogue, p printed page. */
(()=>{
const TO='info@trimed-ltd.com',KEY='tm-quote',MAX=100;
const el=(t,a,...kids)=>{const n=document.createElement(t);for(const k in a||{}){if(k==='text')n.textContent=a[k];else if(k in n&&k!=='list')n[k]=a[k];else n.setAttribute(k,a[k])}kids.forEach(k=>k&&n.append(k));return n};
const str=(v,m)=>String(v==null?'':v).replace(/\s+/g,' ').trim().slice(0,m);
const tidy=x=>({n:str(x.n,140),s:str(x.s,140),k:str(x.k,1200),c:str(x.c,60),p:str(x.p,20),r:/^\d{2}-\d{3}-\d{2,3}$/.test(x.r||'')?x.r:'',q:Math.min(99999,Math.max(1,parseInt(x.q,10)||1)),o:str(x.o,160)});
const id=x=>[x.c,x.p,x.n,x.k].join('|');
let items=[];
const read=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');items=Array.isArray(a)?a.slice(0,MAX).map(tidy).filter(x=>x.n||x.k):[]}catch(e){items=[]}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}paint()};
const nums=x=>{if(x.r)return x.r;const a=x.k?x.k.split(' '):[];return a.length>3?`${a[0]} to ${a[a.length-1]}`:a.join(', ')};
const many=x=>x.k.split(' ').length>1;

/* floating button */
const count=el('b',{text:'0'}),pill=el('button',{type:'button',className:'q-pill',hidden:true},el('span',{text:'Quote list'}),count);
const live=el('span',{className:'q-sr'});live.setAttribute('aria-live','polite');

/* panel */
const list=el('ul',{className:'q-list'}),empty=el('p',{className:'q-empty',text:'Your list is empty. Search our instruments and press Add, or type a catalogue number below.'});
const manual=el('input',{type:'text',id:'q-man',placeholder:'For example 11-552-18',autocomplete:'off',maxLength:80});
const manF=el('form',{className:'q-man'},el('label',{htmlFor:'q-man',text:'Add a catalogue number or instrument'}),el('div',{},manual,el('button',{type:'submit',className:'q-b2',text:'Add'})));
const fld=(label,name,o)=>el('label',{text:label},el(o&&o.area?'textarea':'input',Object.assign({name,maxLength:o&&o.area?1500:160},o&&o.p)));
const err=el('p',{className:'q-err',hidden:true});err.setAttribute('role','alert');
const send=el('button',{type:'submit',className:'btn o q-send',text:'Continue to email'});
const pp=el('p',{className:'q-note',text:'Opens an email to '+TO+' with your list filled in. You send it from your own address. '},el('a',{href:'privacy.html',text:'Privacy policy'}));
const form=el('form',{className:'q-form',noValidate:true},
 el('h3',{text:'Your details'}),
 el('div',{className:'q-2'},fld('Your name','name',{p:{autocomplete:'name'}}),fld('Company','company',{p:{autocomplete:'organization'}})),
 el('div',{className:'q-2'},fld('Country','country',{p:{autocomplete:'country-name'}}),fld('Phone (optional)','phone',{p:{type:'tel',autocomplete:'tel'}})),
 fld('Message (optional)','msg',{area:true,p:{rows:2}}),err,send,pp);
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
 if(x.n)info.append(el('span',{className:'q-no',text:x.k?'Cat. no. '+nums(x):'Cat. no. not listed'}));
 const sub=[x.s,x.c].filter(Boolean).join(' \u00b7 ');if(sub)info.append(el('span',{text:sub}));
 const li=el('li',{},info,el('label',{className:'q-q',text:'Qty'},qty),rm);
 if(many(x)){ /* let the buyer pick the exact catalogue number, and add more sizes of the same instrument */
  const s=el('select',{},el('option',{value:'',text:'Choose the exact catalogue number'}),...x.k.split(' ').map(k=>el('option',{value:k,text:k,selected:k===x.r})));s.setAttribute('aria-label','Catalogue number for '+x.n);
  s.addEventListener('change',()=>{x.r=s.value;const at=items.indexOf(x);save();draw();const n=list.children[at];if(n)n.querySelector('select').focus()});
  const more=el('button',{type:'button',className:'q-link',text:'Add another size'});
  more.addEventListener('click',()=>{if(items.length>=MAX)return;const at=items.indexOf(x)+1;items.splice(at,0,tidy({...x,r:'',o:'',q:1}));save();draw();list.children[at].querySelector('select').focus()});
  li.append(el('div',{className:'q-o'},s,more))}
 else if(!x.k&&x.c){const o=el('input',{type:'text',value:x.o,maxLength:160,placeholder:'Catalogue number or size, if you know it'});o.setAttribute('aria-label','Catalogue number or size for '+x.n);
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
const lines=()=>items.map((x,i)=>{const no=x.k?'Cat. no. '+nums(x)+(many(x)&&!x.r?' (please advise on size)':''):'';
 return `${i+1}. ${[no,x.n].filter(Boolean).join(', ')}${x.n&&!x.k&&x.c?` (${x.c}${x.o?', '+x.o:', catalogue number to be confirmed'})`:''}, qty ${x.q}`}).join('\n');
const toClip=async()=>{try{await navigator.clipboard.writeText(lines());return true}catch(e){return false}};
copy.addEventListener('click',async()=>{const y=await toClip();copy.textContent=y?'Copied':'Copy failed';setTimeout(()=>copy.textContent='Copy list',1800)});
form.addEventListener('submit',e=>{e.preventDefault();if(!items.length)return;err.hidden=true;
 const v=k=>str(form.elements[k].value,200),miss=['name','company','country'].find(k=>!v(k));
 if(miss){err.textContent='Please fill in your name, company and country.';err.hidden=false;form.elements[miss].focus();return}
 const n=items.length,msg=String(form.elements.msg.value||'').trim().slice(0,1500);
 const text=`Please send us a quotation for:\n\n${lines()}\n\n${msg?msg+'\n\n':''}Name: ${v('name')}\nCompany: ${v('company')}\nCountry: ${v('country')}${v('phone')?'\nPhone: '+v('phone'):''}`;
 dlg.querySelector('.q-in').scrollTop=0;tmMail(done,`Quote request: ${n} instrument${n===1?'':'s'} (${v('company')})`,text,'Your list stays saved here until you clear it.')});

read();document.body.append(pill,live,dlg);paint();
addEventListener('storage',e=>{if(e.key===KEY){read();paint();if(dlg.open)draw()}});
window.tmQuote={refresh:buttons,open};
})();
