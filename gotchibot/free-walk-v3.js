'use strict';
(() => {
 const layer=document.querySelector('.gb-space');
 const actor=layer?.querySelector('.gb-free-walker');
 const button=document.querySelector('.gb-pause');
 if(!layer||!actor||!button||!window.matchMedia||!window.URL?.createObjectURL)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=false,timer=0,asset,loading,src,ticket=0;
 const blocked=()=>paused||reduced.matches||document.hidden;
 function stop(){
  ticket++;clearTimeout(timer);layer.classList.remove('gb-crossing');actor.removeAttribute('src');
  if(src){URL.revokeObjectURL(src);src=null}
 }
 function next(delay){clearTimeout(timer);if(!blocked())timer=setTimeout(run,delay)}
 async function run(){
  if(blocked())return;
  const pass=++ticket;
  try{
   if(!asset){
    loading??=fetch('/gotchibot/assets/motion-v1/walk.webp').then(r=>{if(!r.ok)throw Error();return r.blob()});
    asset=await loading;
   }
   if(blocked()||pass!==ticket)return;
   src=URL.createObjectURL(asset);
   actor.src=src;
   await actor.decode();
   if(blocked()||pass!==ticket)return;
   layer.classList.add('gb-crossing');
   timer=setTimeout(()=>{stop();next(5200)},4000);
  }catch{if(pass===ticket)stop()}
 }
 button.hidden=reduced.matches;
 button.addEventListener('click',()=>{
  paused=!paused;button.textContent=paused?'Resume motion':'Pause motion';
  if(paused)stop();else next(0);
 });
 reduced.addEventListener?.('change',()=>{
  button.hidden=reduced.matches;
  if(reduced.matches)stop();else next(0);
 });
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)stop();else next(700);
 });
 next(125);
})();
