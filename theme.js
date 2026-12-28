(function(){
var d=document.documentElement,K='theme',mq=window.matchMedia&&matchMedia('(prefers-color-scheme:dark)');
function sys(){return mq&&mq.matches?'dark':'light'}
function stored(){try{var v=localStorage.getItem(K);return v==='dark'||v==='light'?v:null}catch(e){return null}}
function apply(t){d.setAttribute('data-mode',t);var b=document.getElementById('theme-toggle');if(b){b.setAttribute('aria-pressed',t==='dark');b.firstChild.textContent=t==='dark'?'\u2600':'\u263E'}}
apply(stored()||sys());
if(mq&&mq.addEventListener)mq.addEventListener('change',function(){if(!stored())apply(sys())});
document.addEventListener('DOMContentLoaded',function(){
  var b=document.createElement('button');b.id='theme-toggle';b.type='button';
  var uk=(d.lang==='uk'||d.getAttribute('data-lang')==='uk');
  b.setAttribute('aria-label','Light / dark theme \u00b7 \u0421\u0432\u0456\u0442\u043b\u0430 / \u0442\u0435\u043c\u043d\u0430 \u0442\u0435\u043c\u0430');
  b.title=b.getAttribute('aria-label');
  b.innerHTML='<span aria-hidden="true"></span>';
  b.onclick=function(){var t=d.getAttribute('data-mode')==='dark'?'light':'dark';try{localStorage.setItem(K,t)}catch(e){}apply(t)};
  var host=document.querySelector('.navr')||document.querySelector('nav .in')||document.querySelector('nav');
  if(host){var l=host.querySelector('.lang');if(l)host.insertBefore(b,l);else host.appendChild(b)}
  else{b.className='floating';document.body.appendChild(b)}
  apply(d.getAttribute('data-mode'));
  if(!document.querySelector('.totop')){
    var t=document.createElement('button');t.type='button';t.className='totop sx';t.textContent='\u2191';
    t.setAttribute('aria-label','Back to top / \u041d\u0430\u0433\u043e\u0440\u0443');t.title=t.getAttribute('aria-label');
    t.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(t);
    var f=function(){t.classList.toggle('on',(window.pageYOffset||d.scrollTop)>700)};window.addEventListener('scroll',f,{passive:true});f();
  }
});
})();
