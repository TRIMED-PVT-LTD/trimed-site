/* Runs first on every page: marks that JavaScript works, and stops other websites from showing
   our pages inside a frame (a trick used for phishing and clickjacking). */
(function(){
 var d=document.documentElement;d.classList.add('js');
 if(window.self===window.top)return;
 /* Allowed to frame us: our own sites and the Claude preview used for reviews */
 var ok=/^https:\/\/([a-z0-9-]+\.)*(trimed-ltd\.com|trimed-pvt-ltd\.github\.io|claude\.ai|claude\.com|claudeusercontent\.com|anthropic\.com)$/;
 var a=location.ancestorOrigins,top=a&&a.length?a[a.length-1]:'';
 if(!top){try{top=document.referrer?new URL(document.referrer).origin:''}catch(e){top=''}}
 if(!top||ok.test(top))return;
 d.style.display='none';
 try{window.top.location=window.self.location.href}catch(e){}
})();
