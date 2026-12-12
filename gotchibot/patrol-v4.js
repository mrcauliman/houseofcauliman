'use strict';
(() => {
 const layer=document.querySelector('.gb-space'),actor=layer?.querySelector('.gb-actor');
 const frame=actor?.querySelector('.gb-motion'),button=document.querySelector('.gb-pause');
 if(!actor||!frame||!button||!actor.animate||!window.matchMedia||!URL.createObjectURL)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const base='/gotchibot/assets/motion-v1/';
 const cache=new Map();
 let live,animation,url,paused=false,ratio=0,timer=0;
 const blocked=()=>paused||reduce.matches||document.hidden;
 const range=()=>Math.max(0,layer.clientWidth-actor.offsetWidth-18);
 const pixel=r=>9+range()*r;
 const transform=x=>'translateX('+x+'px)';
 const hold=()=>{
  actor.dataset.phase='hold';
  frame.removeAttribute('src');
  if(url){URL.revokeObjectURL(url);url=null;}
 };
 const stop=()=>{
  if(animation){
   const left=actor.getBoundingClientRect().left;
   ratio=range()?Math.max(0,Math.min(1,(left-9)/range())):0;
   animation.cancel();animation=null;
  }
  actor.style.transform=transform(pixel(ratio));
  live?.abort();live=null;clearTimeout(timer);hold();
 };
 const wait=(ms,signal)=>new Promise(resolve=>{
  const done=()=>{clearTimeout(id);signal.removeEventListener('abort',done);resolve(!signal.aborted)};
  const id=setTimeout(done,ms);
  if(signal.aborted)done();else signal.addEventListener('abort',done,{once:true});
 });
 const blob=(key)=>{
  if(!cache.has(key)){
   cache.set(key,fetch(base+key+'.webp').then(r=>{
    if(!r.ok)throw Error('Animation unavailable');return r.blob();
   }).catch(e=>{cache.delete(key);throw e;}));
  }
  return cache.get(key);
 };
 async function select(key,signal){
  const data=await blob(key);
  if(signal.aborted)return false;
  hold();url=URL.createObjectURL(data);frame.src=url;
  await frame.decode();
  if(signal.aborted)return false;
  actor.dataset.phase=key;return true;
 }
 async function walk(to,signal){
  const dir=to>=ratio?'right':'left';
  if(!await select('walk',signal))return false;
  actor.dataset.direction=dir;
  const move=actor.animate([{transform:transform(pixel(ratio))},{transform:transform(pixel(to))}],{duration:3900,easing:'linear',fill:'forwards'});
  animation=move;
  try{await move.finished;}catch{return false}
  if(signal.aborted)return false;
  ratio=to;actor.style.transform=transform(pixel(to));
  move.cancel();animation=null;hold();return true;
 }
 async function patrol(){
  if(blocked()||live)return;
  const controller=new AbortController();live=controller;
  const signal=controller.signal;
  let right=ratio<.5;
  try{
   // Both local animations are ready before the first pass; the standing art stays visible during loading.
   await Promise.all([blob('walk'),blob('pulse')]);
   while(!signal.aborted&&!blocked()){
    if(!await walk(.5,signal)||!await wait(330,signal))break;
    if(!await select('pulse',signal))break;
    actor.dataset.phase='flash';
    if(!await wait(1900,signal))break;
    hold();
    if(!await walk(right?1:0,signal)||!await wait(750,signal))break;
    right=!right;
   }
  }catch{ /* Fall back to the standing art. */ }
  finally{if(live===controller)stop();}
 }
 function next(ms){clearTimeout(timer);if(!blocked())timer=setTimeout(patrol,ms);}
 button.hidden=reduce.matches;
 button.addEventListener('click',()=>{
  paused=!paused;button.textContent=paused?'Resume motion':'Pause motion';
  if(paused)stop();else next(0);
 });
 reduce.addEventListener?.('change',()=>{button.hidden=reduce.matches;if(reduce.matches)stop();else next(0)});
 window.addEventListener('resize',()=>{stop();next(250)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else next(250)});
 next(120);
})();
