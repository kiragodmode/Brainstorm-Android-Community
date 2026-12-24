/* Notes motion follows the real scroller. It never consumes gestures or changes scroll position. */
(()=>{
 'use strict';
 const list=document.getElementById('glass-main'),body=document.body,root=document.documentElement;
 if(!list||!matchMedia)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)');
 let appReduced=window.BrainstormMorphology?.get?.()?.reduced===true;
 let layer=null,up=null,down=null,frame=0,settle=0,armedUntil=0,lastY=0,lastAt=0,anchored=false;
 const allowed=()=>body.dataset.surface==='notes'&&!document.hidden&&!list.hasAttribute('data-covered')&&
  !body.hasAttribute('data-wipe-active')&&!reduced.matches&&!forced.matches&&
  root.dataset.glassMotion!=='reduced'&&root.dataset.glassTacticalMotion!=='reduced'&&
  !appReduced&&(root.dataset.amPreset==='classic'||root.dataset.amMotion!=='off')&&
  Number(root.dataset.uiPressure||0)===0&&!(root.dataset.glassTheme==='eldritch'&&['zero','lite'].includes(root.dataset.eaPreset));
 const show=(el,alpha)=>{el.style.opacity=String(alpha)};
 function idle(){if(layer){show(up,0);show(down,0);layer.removeAttribute('data-flow-direction')}}
 function reset(){
  clearTimeout(settle);settle=0;
  if(frame)cancelAnimationFrame(frame);
  frame=0;armedUntil=0;anchored=false;lastY=list.scrollTop;idle();
  if(layer)layer.hidden=true;
 }
 function arm(){
  if(!allowed())return;
  const now=performance.now();
  if(now>armedUntil)lastAt=now;
  armedUntil=now+850;
  // A compositor wheel scroll can already have advanced before the passive event arrives.
  if(!frame&&list.scrollTop!==lastY)frame=requestAnimationFrame(paint);
 }
 function anchor(){
  const r=list.getBoundingClientRect();
  if(r.width<1||r.height<64)return false;
  if(!layer){
   layer=document.createElement('div');layer.id='notes-flow299';layer.setAttribute('aria-hidden','true');
   up=document.createElement('span');down=document.createElement('span');
   layer.append(up,down);list.after(layer);
  }
  layer.style.left=r.left+'px';layer.style.top=r.top+'px';
  layer.style.width=r.width+'px';layer.style.height=r.height+'px';
  layer.hidden=false;anchored=true;
  return true;
 }
 function paint(now){
  frame=0;
  if(!allowed()){reset();return}
  if(now>armedUntil)return;
  const y=list.scrollTop,dy=y-lastY;
  if(Math.abs(dy)<1)return;
  const speed=Math.min(1,Math.abs(dy)/Math.max(12,now-lastAt)/1.8);
  lastAt=now;lastY=y;armedUntil=now+260;
  if(!anchored&&!anchor())return;
  const target=dy>0?down:up,side=dy>0?'down':'up';
  if(layer.dataset.flowDirection!==side)layer.dataset.flowDirection=side;
  // Less than 20% opacity even at maximum speed. A fixed band leaves the text itself steady.
  show(target,Math.round((.085+speed*.105)*100)/100);
  show(dy>0?up:down,0);
  clearTimeout(settle);settle=setTimeout(()=>{idle();anchored=false;},135);
 }
 list.addEventListener('pointerdown',e=>{if(e.isTrusted&&(e.pointerType==='touch'||e.pointerType==='pen'))arm()},{passive:true});
 list.addEventListener('wheel',e=>{if(e.isTrusted&&!e.ctrlKey)arm()},{passive:true});
 list.addEventListener('scroll',()=>{
  if(performance.now()>armedUntil||!allowed()){lastY=list.scrollTop;return;}
  if(!frame)frame=requestAnimationFrame(paint);
 },{passive:true});
 function watch(signal){if(signal.addEventListener)signal.addEventListener('change',reset);else signal.addListener?.(reset)}
 watch(reduced);watch(forced);
 document.addEventListener('visibilitychange',reset);
 window.addEventListener('resize',reset,{passive:true});
 window.addEventListener('brainstorm-morphology',e=>{appReduced=e.detail?.reduced===true;if(!allowed())reset()});
 new MutationObserver(reset).observe(body,{attributes:true,attributeFilter:['data-surface','data-wipe-active']});
 new MutationObserver(()=>{if(!allowed())reset()}).observe(root,{attributes:true,
  attributeFilter:['data-am-motion','data-ui-pressure','data-glass-motion','data-glass-tactical-motion','data-glass-theme','data-ea-preset']});
})();
