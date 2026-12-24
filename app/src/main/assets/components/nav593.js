/* Reuse the one existing marker. Geometry from actual visible tab positions,
   no new gesture listener, no polling or artificial route delays. */
(()=>{
 'use strict';
 const root=document.documentElement,nav=document.getElementById('nav'),marker=document.getElementById('glass-marker');
 if(!nav||!marker)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)');
 let selection=null,geometry=null,motion=null,frame=0;
 function enabled(){
  return !document.hidden&&root.dataset.fastMode!=='on'&&root.dataset.fluid402==='on'&&
   root.dataset.glassMotion!=='reduced'&&root.dataset.glassTacticalMotion!=='reduced'&&
   !reduced.matches&&Number(root.dataset.uiPressure||0)<2&&
   window.BrainstormFluid402?.enabled?.()!==false;
 }
 // Shared enabled() and root motion attribute retain exact legacy policy.
 function markerEnabled(){return enabled()&&root.dataset.visualEffects!=='fewer'&&!forced.matches&&Number(root.dataset.uiPressure||0)===0}
 function cancel(){
  const a=motion;motion=null;if(a)try{a.cancel()}catch(_){}
 }
 function off(){
  if(!selection&&!geometry&&!motion&&!nav.hasAttribute('data-nav593-active'))return;
  cancel();selection=null;geometry=null;
  nav.removeAttribute('data-nav593-active');
  for(const p of ['left','top','width','height','transform'])marker.style.removeProperty(p);
 }
 function isActive(){return nav.hasAttribute('data-nav593-active')&&markerEnabled()}
 function sync(animate=false){
  const allowed=enabled();root.toggleAttribute('data-nav593-motion',allowed);
  if(!markerEnabled()||typeof marker.animate!=='function'){off();return}
  const selected=nav.querySelector('button[data-tab600-pending]:not([hidden])')||nav.querySelector('button.on:not([hidden])'),navBox=nav.getBoundingClientRect(),b=selected?.getBoundingClientRect();
  if(!b||navBox.width<1||navBox.height<1||b.width<1||b.height<1||nav.hasAttribute('data-nav37-no-marker')){off();return}
  const g={x:b.left-navBox.left+nav.scrollLeft-nav.clientLeft+2,y:b.top-navBox.top+nav.scrollTop-nav.clientTop+2,w:Math.max(1,b.width-4),h:Math.max(1,b.height-4)};
  if(selection===selected&&geometry&&['x','y','w','h'].every(k=>Math.abs(geometry[k]-g[k])<.5))return;
  const previous=selection,old=isActive()?marker.getBoundingClientRect():null;
  cancel();selection=selected;geometry=g;
  Object.assign(marker.style,{left:g.x+'px',top:g.y+'px',width:g.w+'px',height:g.h+'px',transform:'none'});
  nav.setAttribute('data-nav593-active','');
  if(!animate||!old||previous===selected||old.width<1||old.height<1)return;
  // Start from the actual in-flight position so a rapid tap retargets smoothly.
  const target=marker.getBoundingClientRect(),dx=old.left-target.left,dy=old.top-target.top;
  if(!Number.isFinite(dx)||!Number.isFinite(dy)||target.width<1||target.height<1)return;
  try{
   const a=marker.animate([{transform:'translate3d('+dx+'px,'+dy+'px,0) scale('+old.width/target.width+','+old.height/target.height+')'},{transform:'none'}],{duration:240,easing:'cubic-bezier(.22,1,.36,1)'});
   motion=a;a.onfinish=a.oncancel=()=>{if(motion===a)motion=null};
  }catch(_){}
 }
 function schedule(){
  if(frame)return;
  frame=requestAnimationFrame(()=>{frame=0;sync(false)});
 }
 new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['data-fast-mode','data-fluid402','data-glass-motion','data-glass-tactical-motion','data-visual-effects','data-ui-pressure','data-theme','data-glass-theme']});
 new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['data-surface']});
 if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(nav);
 window.addEventListener('resize',schedule,{passive:true});
 window.addEventListener('brainstorm-animation-mode',()=>sync(false));
 for(const query of [reduced,forced]){if(typeof query.addEventListener==='function')query.addEventListener('change',()=>sync(false));else query.addListener?.(()=>sync(false));}
 document.addEventListener('visibilitychange',()=>sync(false));
 window.addEventListener('pagehide',()=>{if(frame)cancelAnimationFrame(frame);frame=0;off()},{once:true});
 window.BrainstormNav593=Object.freeze({enabled,sync,isActive});
 sync(false);
})();
