'use strict';
const $=id=>document.getElementById(id);
const cal=window.BrainstormCalendar, dateKey=cal.dateKey;
const today=()=>dateKey(new Date());
const key='brainstorm.community.v1';
const sample=()=>({notes:[{id:'n1',title:'Project review',body:'Synthetic note. Nothing here comes from your private Brainstorm workspace.'},{id:'n2',title:'Release checklist',body:'Verify tests, inspect layout, review documentation.'}],tasks:[{id:'t1',text:'Review release notes',date:today(),repeat:'daily',done:{}},{id:'t2',text:'Test a mobile layout',date:today(),repeat:'daily',done:{}}],alarms:[{id:'a1',text:'Morning plan',time:'07:00',on:true},{id:'a2',text:'Evening review',time:'20:00',on:false}]});
function load(){try{const s=JSON.parse(localStorage.getItem(key)||'null');if(s&&['notes','tasks','alarms'].every(k=>Array.isArray(s[k])))return s}catch(_){}return sample()}
let state=load(),selected=today(),month=new Date(),editing=null;
const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch(_){$('status').textContent='Storage unavailable; changes last until this preview closes.'}}
function message(text){$('status').textContent=text}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function button(text,action,label){const e=el('button','',text);e.type='button';if(label)e.setAttribute('aria-label',label);e.addEventListener('click',action);return e}
function route(name){const btn=[...$('nav').querySelectorAll('button')].find(x=>x.dataset.route===name);if(!btn)return;
 for(const b of $('nav').querySelectorAll('button')){b.classList.toggle('on',b===btn);if(b===btn)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');$(b.dataset.route).hidden=b!==btn}
 document.body.dataset.surface=name;render();window.scrollTo(0,0);
 window.BrainstormNav593?.sync(true);window.BrainstormFluid402?.reveal($(name),200,'section-tab');
}
for(const b of $('nav').querySelectorAll('button'))b.addEventListener('click',()=>route(b.dataset.route));
$('show-calendar').addEventListener('click',()=>route('cal'));
for(const [label,routeName] of [['N','glass-main'],['C','cal'],['A','alarm'],['H','home17-section'],['N','glass-main'],['C','cal'],['A','alarm'],['H','home17-section'],['N','glass-main']]){
 const b=button(label,()=>route(routeName),{N:'Notes',C:'Calendar',A:'Alarm',H:'Home'}[label]+' shortcut');b.className='haw291-card';$('rail').append(b)
}
function taskRows(date,destination){
 const tasks=state.tasks.filter(t=>cal.isDue(t,new Date(date+'T12:00:00')));destination.replaceChildren();
 if(!tasks.length){destination.append(el('p','empty','No tasks for this date'));return}
 for(const t of tasks){const on=!!t.done?.[date],row=el('article','cal23-task'),label=el('span','task-text'+(on?' done':''),t.text);
 const toggle=button(on?'✓':'○',()=>{t.done={...t.done,[date]:!on};save();render();message(on?'Task marked open':'Task completed')},(on?'Mark open: ':'Complete: ')+t.text);
 toggle.setAttribute('aria-pressed',String(on));row.append(label,toggle);destination.append(row)}
}
function renderHome(){const d=new Date();$('clock').textContent=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});$('date').textContent=d.toLocaleDateString([], {weekday:'long',month:'short',day:'numeric'});
 const ts=state.tasks.filter(t=>cal.isDue(t,new Date(today()+'T12:00:00')));$('completion').textContent=ts.filter(t=>t.done?.[today()]).length+'/'+ts.length;taskRows(today(),$('home-tasks'))}
function renderNotes(){const q=$('note-search').value.toLocaleLowerCase().trim(),list=$('list');list.replaceChildren();
 for(const n of state.notes.filter(n=>(n.title+' '+n.body).toLocaleLowerCase().includes(q))){
 const a=el('article','notes51-card'),buttons=el('div','note-actions');a.append(el('h2','',n.title),el('p','',n.body));
 buttons.append(button('Edit',()=>openEditor('notes',n),'Edit '+n.title),button('Delete',()=>{if(confirm('Delete this preview note?')){state.notes=state.notes.filter(x=>x.id!==n.id);save();render();message('Note deleted')}},'Delete '+n.title));a.append(buttons);list.append(a)}
 if(!list.children.length)list.append(el('p','empty','No matching notes'))
}
function renderCalendar(){const y=month.getFullYear(),m=month.getMonth();$('month').textContent=month.toLocaleDateString([], {month:'long',year:'numeric'});const grid=$('days');grid.replaceChildren();
 for(let i=0;i<new Date(y,m,1).getDay();i++)grid.append(el('span','',''));
 for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const date=dateKey(new Date(y,m,d,12));const b=button(String(d),()=>{selected=date;renderCalendar()},date);if(date===selected)b.className='sel';b.setAttribute('aria-pressed',String(date===selected));grid.append(b)}
 $('selected-date').textContent=new Date(selected+'T12:00:00').toLocaleDateString([], {weekday:'long',month:'short',day:'numeric',year:'numeric'});taskRows(selected,$('todos'))}
function renderAlarms(){const list=$('alist');list.replaceChildren();$('enabled-count').textContent=String(state.alarms.filter(x=>x.on).length);
 for(const a of state.alarms.slice().sort((a,b)=>a.time.localeCompare(b.time))){const row=el('article','ca51-alarm '+(a.on?'ca51-on':'ca51-off')),info=el('div','task-text');info.append(el('strong','',a.time),el('span','',a.text));const b=button(a.on?'On':'Off',()=>{a.on=!a.on;save();renderAlarms();message('Preview alarm updated')},'Toggle '+a.text);b.setAttribute('aria-pressed',String(a.on));row.append(info,b);list.append(row)}
}
function render(){renderHome();renderNotes();renderCalendar();renderAlarms()}
function openEditor(type,entry=null){editing={type,entry};$('editor-title').textContent=(entry?'Edit ':'Add ')+{notes:'note',tasks:'task',alarms:'preview alarm'}[type];$('item-name').value=entry?.title||entry?.text||'';$('item-body').value=entry?.body||'';$('body-label').hidden=type!=='notes';$('time-label').hidden=type!=='alarms';$('item-time').required=type==='alarms';$('item-time').value=entry?.time||'08:00';$('editor').showModal();window.BrainstormFluid402?.reveal($('editor'),180,'popup');$('item-name').focus()}
$('editor-form').addEventListener('submit',e=>{e.preventDefault();if(!editing)return;const {type,entry}=editing,name=$('item-name').value.trim();if(!name)return;let row;if(type==='notes')row={id:entry?.id||id(),title:name,body:$('item-body').value};else if(type==='tasks')row={id:id(),text:name,date:selected,repeat:'none',done:{}};else row={id:id(),text:name,time:$('item-time').value,on:true};if(entry)state[type]=state[type].map(x=>x.id===entry.id?row:x);else state[type].push(row);save();$('editor').close();editing=null;render();message('Saved locally')});
$('cancel-editor').addEventListener('click',()=>$('editor').close());$('editor').addEventListener('close',()=>editing=null);
$('add-note').addEventListener('click',()=>openEditor('notes'));$('add-task').addEventListener('click',()=>openEditor('tasks'));$('add-alarm').addEventListener('click',()=>openEditor('alarms'));$('note-search').addEventListener('input',renderNotes);
$('prev-month').addEventListener('click',()=>{month=new Date(month.getFullYear(),month.getMonth()-1,1);renderCalendar()});$('next-month').addEventListener('click',()=>{month=new Date(month.getFullYear(),month.getMonth()+1,1);renderCalendar()});
$('reset').addEventListener('click',()=>{if(confirm('Reset all preview-only local data?')){state=sample();save();render();message('Preview reset')}});
render();window.BrainstormNav593?.sync(false);
