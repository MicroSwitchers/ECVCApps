(() => {
  const doc = document, root=doc.documentElement, main=doc.querySelector('main');
  const size=doc.getElementById('workshop-size'), contrast=doc.getElementById('workshop-contrast');
  const read=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};
  const write=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
  function setSize(value){if(!['normal','large','larger'].includes(value))value='normal';root.dataset.workshopSize=value;size.value=value;write('workshop-text-size',value);}
  function setContrast(high){root.dataset.workshopContrast=high?'high':'standard';contrast.setAttribute('aria-pressed',String(high));write('workshop-contrast',high?'high':'standard');}
  setSize(read('workshop-text-size','normal')); setContrast(read('workshop-contrast','standard')==='high');
  size.addEventListener('change',()=>setSize(size.value));
  contrast.addEventListener('click',()=>setContrast(contrast.getAttribute('aria-pressed')!=='true'));
  doc.getElementById('workshop-reset').addEventListener('click',()=>{setSize('normal');setContrast(false);});
  // Ensure visual and assistive-technology state stay synchronized.
  const menu=doc.querySelector('.display-menu'), summary=menu.querySelector('summary');
  menu.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.open){event.preventDefault();event.stopPropagation();menu.open=false;summary.focus();}});
  doc.addEventListener('click',event=>{if(menu.open&&!menu.contains(event.target))menu.open=false;});
  doc.addEventListener('focusin',event=>{if(menu.open&&!menu.contains(event.target))menu.open=false;});
  for(const btn of doc.querySelectorAll('.read-more-btn')){
    const drawer=doc.getElementById(btn.getAttribute('aria-controls'));if(!drawer)continue;
    const sync=()=>btn.setAttribute('aria-expanded',String(drawer.classList.contains('max-h-screen')));
    new MutationObserver(sync).observe(drawer,{attributes:true,attributeFilter:['class']});sync();
  }
  // Replace mouse-only image zoom with a keyboard-operable modal.
  const modal=doc.getElementById('image-modal'), photo=doc.getElementById('modal-image'), close=doc.getElementById('close-modal');
  if(modal&&photo&&close){
    let prior=null; const siblings=[...doc.body.children].filter(el=>el!==modal&&!['SCRIPT','STYLE'].includes(el.tagName));
    function open(img){prior=img;photo.src=img.currentSrc||img.src;photo.alt=img.alt;modal.hidden=false;modal.style.display='flex';siblings.forEach(el=>el.inert=true);close.focus();}
    function hide(){if(modal.hidden)return;modal.hidden=true;modal.style.display='none';siblings.forEach(el=>el.inert=false);if(prior)prior.focus();}
    for(const img of doc.querySelectorAll('.clickable-img')){
      if(img.closest('a,button'))continue;
      img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge image: '+(img.alt||'project screenshot'));
      img.addEventListener('click',e=>{e.stopImmediatePropagation();open(img)},true);
      img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(img)}});
    }
    close.addEventListener('click',e=>{e.stopImmediatePropagation();hide()},true);
    modal.addEventListener('click',e=>{if(e.target===modal)hide()});
    modal.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();e.preventDefault();hide()}else if(e.key==='Tab'){e.preventDefault();close.focus()}});
  }
  for(const link of doc.querySelectorAll('a[target="_blank"]')){if(link.rel.indexOf('noopener')===-1)link.rel+=' noopener';}
  const top=doc.getElementById('back-to-top');if(top)top.addEventListener('click',()=>main.focus({preventScroll:true}));
})();