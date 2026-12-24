/* Short, cancelable UI motion. No work is delayed to wait for animation. */
(()=>{
 'use strict';
 const root=document.documentElement, reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const animations=new Map(), scrolls=new Map();
 const EASE='cubic-bezier(.22,.61,.36,1)';
 const fast544=()=>root.dataset.fastMode==='on';
 function enabled(){
  return root.dataset.fluid402==='on'&&!reduce.matches&&!document.hidden&&Number(root.dataset.uiPressure||0)<2
    &&!window.TacticalTheme48?.reducedMotion?.()&&window.EldritchAbyss?.transition?.()!=='instant';
 }
 const duration=(value,fallback,cap)=>Math.max(0,Math.min(cap,Number.isFinite(value)?value:fallback));
 function cancel(el){const a=animations.get(el);if(!a)return;animations.delete(el);try{a.cancel()}catch(_){}}
 function animate(el,frames,time,options={}){
  cancel(el);
  if(!el?.isConnected||!enabled()||typeof el.animate!=='function')return null;
  try{
   const a=el.animate(frames,{duration:fast544()?Math.min(time,145):time,easing:EASE,...options});
   animations.set(el,a);
   const clear=()=>{if(animations.get(el)===a)animations.delete(el)};
   a.onfinish=clear;a.oncancel=clear;
   return a;
  }catch(_){return null}
 }
 function reveal(el,ms,kind='content'){
  const time=kind==='menu'?duration(ms,200,200):kind==='popup'?duration(ms,180,180):duration(ms,280,350)-(ms===240&&(kind==='selection-bar'||kind==='selection-return')?30:0);
  const frames=kind==='section-tab'?[{opacity:.98},{opacity:1}]:kind==='popup'?[{opacity:.96,transform:'translateY(4px) scale(.985)'},{opacity:1,transform:'none'}]:
   kind==='menu'?[{opacity:.96,transform:'translateY(7px) scale(.988)'},{opacity:1,transform:'none'}]:
   kind==='folder-in'?[{opacity:.93,transform:'translateX(5px)'},{opacity:1,transform:'none'}]:
   kind==='folder-out'?[{opacity:.93,transform:'translateX(-5px)'},{opacity:1,transform:'none'}]:
   kind==='selection-bar'?[{opacity:.9,transform:'translateY(4px)'},{opacity:1,transform:'none'}]:
   kind==='selection-return'?[{opacity:.93,transform:'translateY(-3px)'},{opacity:1,transform:'none'}]:
   kind==='selection'?[{opacity:.86},{opacity:1}]:kind==='still'?[{opacity:.9},{opacity:1}]:[{opacity:.88,transform:'translateY(2px)'},{opacity:1,transform:'none'}];
  return animate(el,frames,time);
 }
 function reposition(el,dx,dy){
  if(!Number.isFinite(dx)||!Number.isFinite(dy)||Math.hypot(dx,dy)<1)return null;
  const scale=Math.min(1,14/Math.hypot(dx,dy)),x=dx*scale,y=dy*scale;
  return animate(el,[{transform:`translate(${x}px,${y}px)`},{transform:'none'}],210);
 }
 function dismiss(el,display='block'){
  cancel(el);
  // Modern WebViews can paint the exit while inline display, focus and routing
  // change immediately. On older WebViews skip the exit instead of delaying it.
  if(!window.CSS?.supports?.('transition-behavior','allow-discrete'))return null;
  return animate(el,[{display,opacity:1,pointerEvents:'none'},{display:'none',opacity:0,pointerEvents:'none'}],175);
 }
 function stopScroll(el){
  const job=scrolls.get(el);if(!job)return;
  cancelAnimationFrame(job.frame);scrolls.delete(el);
 }
 function scroll(el,top,ms){
  if(!el||!Number.isFinite(top))return;
  stopScroll(el);
  const destination=Math.max(0,Math.min(top,Math.max(0,el.scrollHeight-el.clientHeight)));
  const origin=el.scrollTop, time=duration(ms,580,fast544()?210:650);
  if(!enabled()||!time||Math.abs(destination-origin)<2){el.scrollTop=destination;return}
  const started=performance.now(), job={frame:0};
  const tick=now=>{
   if(scrolls.get(el)!==job)return;
   if(!el.isConnected||!enabled()){stopScroll(el);return}
   const progress=Math.min(1,(now-started)/time);
   el.scrollTop=origin+(destination-origin)*(1-Math.pow(1-progress,3.25));
   if(progress<1)job.frame=requestAnimationFrame(tick);else scrolls.delete(el);
  };
  scrolls.set(el,job);job.frame=requestAnimationFrame(tick);
 }
 function stopAll(){
  for(const el of animations.keys())cancel(el);
  for(const el of scrolls.keys())stopScroll(el);
 }
 function stopOnPointer(e){for(const el of scrolls.keys())if(el.contains(e.target))stopScroll(el)}
 for(const event of ['pointerdown','touchstart','wheel'])document.addEventListener(event,stopOnPointer,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll()});
 let lastFast544=fast544();
 window.addEventListener('brainstorm-animation-mode',()=>{
  const next=fast544();if(!enabled()||next!==lastFast544)stopAll();lastFast544=next;
 });
 reduce.addEventListener?.('change',()=>{if(reduce.matches)stopAll()});
 function paint(){root.toggleAttribute('data-fluid-active',enabled())}
 const flags=new MutationObserver(()=>{paint();if(!enabled())stopAll()});
 flags.observe(root,{attributes:true,attributeFilter:['data-fluid402','data-ui-pressure','data-theme','data-glass-motion']});
 window.addEventListener('brainstorm-animation-mode',paint);
 document.addEventListener('visibilitychange',paint);reduce.addEventListener?.('change',paint);paint();
 window.BrainstormFluid402=Object.freeze({enabled,reveal,reposition,dismiss,scroll,cancel});
})();
