(() => {
  'use strict';
  const popup=document.getElementById('aiWelcome'),launch=document.getElementById('showAI');
  if(!popup || !launch || typeof popup.showModal!=='function') return;
  const screen=document.getElementById('aiScreen'), dismiss=document.getElementById('aiDismiss'),
        skip=document.getElementById('aiSkip'), sound=document.getElementById('aiVolume'),
        page=document.getElementById('aiPage'), key='integrys.intro.v2';
  let frame=null, lang='en', ready=false;
  const text=(ar,en)=>lang==='ar'?ar:en;
  const state=()=>frame?.contentWindow?.integrysPresentation;
  function labels(){
    popup.dir=lang==='ar'?'rtl':'ltr';popup.lang=lang;
    dismiss.setAttribute('aria-label',text('إغلاق الإعلان','Close ad'));
    skip.textContent=text('تخطّي','Skip ad');
    page.textContent=text('صفحة العرض ↗','Full page ↗');
    page.href='/ai/?lang='+lang;
    const enabled=state()?.audible()||false;
    sound.disabled=!ready;
    const title=enabled?text('كتم الصوت','Mute'):text('شغّل الصوت','Sound on');
    sound.setAttribute('aria-label',title);
    sound.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 4 5 9H2v6h3l6 5z'+(enabled?'M15 8q4 4 0 8m3-11q7 7 0 14':'M16 9l6 6m0-6-6 6')+'"/></svg>'+title;
  }
  function open(manual){
    if(popup.open)return;
    lang=document.documentElement.lang==='ar'||(!manual && /^ar/i.test(navigator.language))?'ar':'en';
    frame=document.createElement('iframe');
    frame.title=text('فيلم إنتيجريس التفاعلي','Integrys interactive film');
    frame.allow='autoplay; fullscreen';
    frame.src='/ai/?popup=1&lang='+lang;
    ready=false;labels();popup.showModal();screen.replaceChildren(frame);
    try{sessionStorage.setItem(key,'1')}catch{}
  }
  function close(){
    if(!popup.open)return;
    state()?.stop();screen.replaceChildren();frame=null;ready=false;popup.close();
    launch.focus({preventScroll:true})
  }
  window.addEventListener('message',e=>{
    if(!frame||e.source!==frame.contentWindow||e.origin!==location.origin)return;
    if(e.data==='integrys-close')close();
    if(e.data==='integrys-contact'){close();location.hash='contact'}
    if(e.data==='integrys-update'&&state()){lang=state().language();ready=true;labels()}
  });
  dismiss.onclick=skip.onclick=close;
  popup.oncancel=e=>{e.preventDefault();close()};
  popup.onclick=e=>{if(e.target===popup)close()};
  sound.onclick=()=>state()?.toggleSound();
  page.onclick=e=>{
    if(!state()||e.ctrlKey||e.shiftKey||e.metaKey)return;
    e.preventDefault();
    const snapshot=state().snapshot();
    try{sessionStorage.setItem('integrys.playhead',JSON.stringify(snapshot))}catch{}
    const href=page.href+'&continue=1';
    close();location.assign(href);
  };
  launch.addEventListener('click',e=>{
    if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();open(true)}
  });
  window.addEventListener('pagehide',close);
  window.addEventListener('hashchange',()=>{if(location.hash)close()});
  let seen=false;try{seen=sessionStorage.getItem(key)==='1'}catch{}
  if(!seen&&(!location.hash||location.hash==='#home'))open(false);
})();
