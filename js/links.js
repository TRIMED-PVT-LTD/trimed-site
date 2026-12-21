/* Shared link helpers: new-tab fallback, email fallback, touch feedback */
(()=>{
const toast=msg=>{let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
 t.innerHTML=msg;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),5000)};
window.trimedToast=toast;
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const href=a.getAttribute('href');
 if(href.startsWith('mailto:')){
  const addr=decodeURIComponent(href.slice(7).split('?')[0]);let left=false;const off=()=>{left=true};
  addEventListener('blur',off,{once:true});document.addEventListener('visibilitychange',off,{once:true});
  setTimeout(()=>{removeEventListener('blur',off);if(!left){try{navigator.clipboard.writeText(addr)}catch(_){}toast(`If your email app did not open, write to <b>${addr}</b>. We copied the address for you.`)}},1100);
  return}
 if(a.target==='_blank'){e.preventDefault();const w=window.open(a.href,'_blank');if(w){try{w.opener=null}catch(_){}}else location.href=a.href}
});
})();
