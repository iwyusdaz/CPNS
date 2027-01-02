(function(){
  var SEL='#skdSyncNowBtn,.skd-sync-btn,.kp-help,#liveCard,.live-card,.live-end,#kopiHome,#kopiThanks,.kopi,.kopi-thanks,.ab-kopi,[data-kopi],.kopi-btn,.kp-ov,.ab-saran,[data-saran],.sr-ov,a[href^="#TODO"],.bk-line,.ab-promo';
  try{localStorage.setItem('kopi-off','1')}catch(e){}
  function hide(){document.querySelectorAll(SEL).forEach(function(e){if(e.style.getPropertyValue('display')!=='none')e.style.setProperty('display','none','important')})}
  document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('[data-kopi],a[href="#traktir"],[data-saran],a[href^="#TODO"]');if(t){e.preventDefault();e.stopImmediatePropagation()}},true);
  if(location.hash==='#traktir')history.replaceState(null,'',location.pathname+location.search);
  hide();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hide);
  addEventListener('load',function(){hide();setTimeout(hide,1500);setTimeout(hide,5000)});
  try{new MutationObserver(function(){hide()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
})();
