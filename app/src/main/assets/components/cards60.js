/* Short, surface-local visual effects. No interval, frame loop or mutation of app state. */
(() => {
 'use strict';
 const root=document.documentElement,body=document.body;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const active=new Map(),ease='cubic-bezier(.18,.72,.25,1)';
 const surface=()=>body.dataset.surface;
 const can=(node,section)=>surface()===section&&!document.hidden&&!reduced.matches&&
   !(section==='home17-section'&&root.dataset.amMotion==='off')&&
   root.dataset.glassTacticalMotion!=='reduced'&&Number(root.dataset.uiPressure||0)===0&&
   !body.hasAttribute('data-ui-scroll51')&&document.getElementById('splash')?.style.display==='none'&&
   !!node?.isConnected&&typeof node.animate==='function';
 function clear(id){
  const a=active.get(id);if(!a)return;
  active.delete(id);a.anim.cancel();a.cleanup?.();
 }
 function stop(){for(const id of active.keys())clear(id)}
 function animate(id,node,frames,duration,section,cleanup){
  clear(id);
  if(!can(node,section)){cleanup?.();return;}
  const anim=node.animate(frames,{duration,easing:ease});
  active.set(id,{anim,cleanup});
  anim.onfinish=()=>{if(active.get(id)?.anim===anim)clear(id)};
 }
 function select(grid,from,to){
  clear('selection');
  if(!from||!to||!can(grid,'cal'))return;
  const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),p=grid.getBoundingClientRect();
  if(!a.width||!b.width||!b.height)return;
  // Keep the semantic selected button and its pressed state immediate. Only the accent ring travels.
  const marker=document.createElement('span');
  marker.className='c60-day-glide';marker.setAttribute('aria-hidden','true');
  Object.assign(marker.style,{left:b.left-p.left+'px',top:b.top-p.top+'px',width:b.width+'px',height:b.height+'px'});
  grid.append(marker);
  animate('selection',marker,[
   {transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+a.width/b.width+','+a.height/b.height+')',opacity:.58},
   {transform:'translate(0,0)',opacity:1,offset:.76},{transform:'translate(0,0)',opacity:0}
  ],215,'cal',()=>marker.remove());
 }
 function month(grid,dir){
  clear('selection');
  const edge=dir>0?'inset(0 0 0 18%)':'inset(0 18% 0 0)';
  animate('month',grid,[{clipPath:edge,opacity:.58},{clipPath:'inset(0 0 0 0)',opacity:1}],170,'cal');
 }
 function reveal(id,node,scope){
  animate(id,node,[{opacity:.66,transform:'translateY(3px)'},{opacity:1,transform:'none'}],160,scope);
 }
 function progress(node,before,after){
  if(before==null||Math.abs(before-after)<.0001)return;
  animate('progress',node,[{inlineSize:(before*100)+'%'},{inlineSize:(after*100)+'%'}],225,'home17-section');
 }
 function confirm(node){
  const icon=node?.querySelector?.('svg')||node;
  if(!icon)return;
  animate('confirm',icon,[{scale:'.87'},{scale:'1.12',offset:.58},{scale:'1'}],160,surface());
 }
 let last=surface();
 new MutationObserver(()=>{const next=surface();if(next!==last){last=next;stop()}}).observe(body,{attributes:true,attributeFilter:['data-surface']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.addEventListener('glass-budget51',e=>{if(e.detail)stop()});
 window.addEventListener('brainstorm-morphology',()=>{if(surface()==='home17-section'&&root.dataset.amMotion==='off')stop()});
 reduced.addEventListener?.('change',()=>{if(reduced.matches)stop()});
 new MutationObserver(()=>{if(root.dataset.glassTacticalMotion==='reduced')stop()}).observe(root,{attributes:true,attributeFilter:['data-glass-tactical-motion']});
 window.addEventListener('pagehide',stop,{once:true});
 window.BrainstormCards60=Object.freeze({select,month,reveal,progress,confirm});
})();
