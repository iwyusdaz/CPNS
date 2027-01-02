(function(){
  /* Online features are off until a backend exists.
     Donation goes straight to Saweria; everything that needed the old backend stays hidden. */
  var SAWERIA='https://saweria.co/iwyusd';
  try{localStorage.removeItem('kopi-off')}catch(e){}

  var SEL='.kp-offer,.kopi-offer,#skdSyncNowBtn,.skd-sync-btn,.kp-help,#liveCard,.live-card,.live-end,'+
          '.kp-ov,.ab-saran,[data-saran],.sr-ov,a[href^="#TODO"],.bk-line,.ab-promo';

  function hide(){
    document.querySelectorAll(SEL).forEach(function(e){
      if(e.style.getPropertyValue('display')!=='none')e.style.setProperty('display','none','important');
    });
  }

  function donate(){
    if(!document.body||document.getElementById('sawFab'))return;
    var a=document.createElement('a');
    a.id='sawFab'; a.href=SAWERIA; a.target='_blank'; a.rel='noopener noreferrer';
    a.setAttribute('aria-label','Traktir kopi lewat Saweria');
    a.title='Traktir kopi lewat Saweria';
    a.style.cssText='position:fixed;z-index:9000;right:14px;bottom:86px;width:46px;height:46px;'+
      'border-radius:50%;display:flex;align-items:center;justify-content:center;background:#102C52;'+
      'color:#FFD84A;box-shadow:0 4px 14px rgba(0,0,0,.28);text-decoration:none';
    a.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" '+
      'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
      '<path d="M17 8h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/>'+
      '<path d="M6 2v2M10 2v2M14 2v2"/></svg>';
    document.body.appendChild(a);
  }

  var OV='.ob-ov,#skdOnbOv,.kp-ov.is-open,.lf-ov.is-open,.sg-ov.is-open,.sr-ov,.pd-ov:not([hidden]),[role="dialog"][aria-modal="true"]';
  function syncFab(){
    var a=document.getElementById('sawFab'); if(!a)return;
    var busy=false;
    document.querySelectorAll(OV).forEach(function(e){
      if(e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&e.offsetParent!==null)busy=true;
      else if(e.getClientRects().length&&getComputedStyle(e).position==='fixed')busy=true;
    });
    a.style.display=busy?'none':'flex';
  }
  function boot(){ try{hide()}catch(e){} try{donate()}catch(e){} try{syncFab()}catch(e){} }

  /* a click on the app's own donation entry opens Saweria instead of the old payment modal */
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest&&e.target.closest('[data-kopi],#kopiHome,a[href="#traktir"]');
    if(!t)return;
    e.preventDefault(); e.stopImmediatePropagation();
    if(e.isTrusted)window.open(SAWERIA,'_blank','noopener');
  },true);

  if(location.hash==='#traktir')history.replaceState(null,'',location.pathname+location.search);

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();
  addEventListener('load',function(){boot();setTimeout(boot,1500);setTimeout(boot,5000)});
  try{new MutationObserver(boot).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
})();
