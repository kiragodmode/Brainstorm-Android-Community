'use strict';
const {chromium}=require('playwright'),a=require('node:assert/strict'),{pathToFileURL}=require('node:url'),{resolve}=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE});try{
 for(const [width,height,reducedMotion] of [[320,568,'no-preference'],[390,844,'no-preference'],[640,360,'reduce'],[1024,768,'no-preference']]){
 const ctx=await browser.newContext({viewport:{width,height},reducedMotion});
 let blocked=0;const errors=[];await ctx.route('**/*',r=>/^(file:|data:)/.test(r.request().url())?r.continue():(blocked++,r.abort()));
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
 await p.goto(pathToFileURL(resolve(__dirname,'../app/src/main/assets/index.html')).href);
 const nav=p.getByRole('navigation',{name:'Workspace sections'});
 const route=async(name,section)=>{await nav.getByRole('button',{name,exact:true}).click();a(await p.locator(section).isVisible());a.equal(await nav.locator('[aria-current="page"]').count(),1);a(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 const painted=await p.locator('#nav').evaluate(e=>getComputedStyle(e).backgroundImage);a.match(painted,/38, 55, 79|38 55 79/);a(!painted.includes('244, 248, 255'))};
 a(await p.locator('#home17-section').isVisible());
 a.equal(await p.locator('#rail').evaluate(e=>getComputedStyle(e).flexWrap),'nowrap');
 await route('Notes','#glass-main');await p.getByRole('button',{name:'+ New',exact:true}).click();await p.locator('#item-name').fill('Synthetic regression note');await p.locator('#item-body').fill('Only test data');await p.getByRole('button',{name:'Save',exact:true}).click();
 await p.locator('#note-search').fill('Synthetic regression');a.equal(await p.locator('.notes51-card').count(),1);a.match(await p.locator('.notes51-card').textContent(),/Only test data/);
 await p.getByRole('button',{name:'Edit Synthetic regression note'}).click();await p.locator('#item-name').fill('Renamed regression note');await p.getByRole('button',{name:'Save',exact:true}).click();await p.locator('#note-search').fill('Renamed regression');a.equal(await p.locator('.notes51-card').count(),1);
 await route('Calendar','#cal');a.equal(await p.locator('#days button[aria-pressed=true]').count(),1);
 await p.getByRole('button',{name:'+ Task'}).click();await p.locator('#item-name').fill('Synthetic sample task');await p.getByRole('button',{name:'Save',exact:true}).click();
 const t=p.getByRole('button',{name:'Complete: Synthetic sample task'});await t.click();a.equal(await p.getByRole('button',{name:'Mark open: Synthetic sample task'}).getAttribute('aria-pressed'),'true');
 const heading=await p.locator('#month').textContent();await p.getByRole('button',{name:'Next month'}).click();a.notEqual(await p.locator('#month').textContent(),heading);await p.getByRole('button',{name:'Previous month'}).click();a.equal(await p.locator('#month').textContent(),heading);
 await route('Alarm','#alarm');await p.getByRole('button',{name:'+ Add',exact:true}).click();await p.locator('#item-name').fill('Synthetic preview alarm');await p.locator('#item-time').fill('13:00');await p.getByRole('button',{name:'Save',exact:true}).click();const alarm=p.getByRole('button',{name:'Toggle Synthetic preview alarm'});a.equal(await alarm.getAttribute('aria-pressed'),'true');await alarm.click();a.equal(await alarm.getAttribute('aria-pressed'),'false');
 await route('Home','#home17-section');await p.reload();await route('Notes','#glass-main');await p.locator('#note-search').fill('Renamed regression');a.equal(await p.locator('.notes51-card').count(),1);
 await p.getByRole('button',{name:'Delete Renamed regression note'}).click();a.equal(await p.locator('.notes51-card').count(),0);
 if(reducedMotion==='reduce'){a.equal(await p.evaluate(()=>BrainstormFluid402.enabled()),false);a.equal(await p.evaluate(()=>BrainstormNav593.isActive()),false)}
 a.deepEqual(errors,[]);a.equal(blocked,0);
 console.log('PASS',width+'x'+height,reducedMotion,'notes create/edit/delete/reload, calendar task/selection, alarm preview toggle, navigation, offline');
 await ctx.close();
 }
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
