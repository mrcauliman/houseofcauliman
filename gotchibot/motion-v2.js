'use strict';
(() => {
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 const base = '/gotchibot/assets/motion-v1/';
 for (const panel of document.querySelectorAll('[data-gb-motion]')) {
  const v = panel.querySelector('video');
  const page = panel.dataset.gbMotion === 'page';
  const button = page ? panel.parentNode.querySelector('.gb-motion-replay') : null;
  if (!v) continue;
  let useVideo = !!v.canPlayType('video/webm; codecs="vp9"');
  const still = new Image();
  still.className = 'gb-motion-alt';
  still.alt = '';
  still.setAttribute('aria-hidden','true');
  panel.append(still);
  const durations={pulse:1917,wakeup:5917,walk:3917};
  v.muted = true;
  let run, manual = false;
  const reset = () => {
   run?.abort();
   run = null;
   v.pause();
   panel.classList.remove('gb-playing','gb-walking','gb-alt-playing');
   if (button) button.textContent = 'Play robot preview';
  };
  const event = (done, signal, delay) => new Promise((resolve,reject) => {
   const finish = (ok) => {
    clearTimeout(timer);
    v.removeEventListener(done,yes);v.removeEventListener('error',no);
    signal.removeEventListener('abort',no);
    ok?resolve():reject();
   };
   const yes=()=>finish(true),no=()=>finish(false);
   const timer=setTimeout(no,delay);
   if(signal.aborted){no();return;}
   v.addEventListener(done,yes,{once:true});v.addEventListener('error',no,{once:true});
   signal.addEventListener('abort',no,{once:true});
  });
  const videoClip = async (name, signal) => {
   panel.classList.remove('gb-playing','gb-walking','gb-alt-playing');
   const loaded=event('loadeddata',signal,5500);
   v.src=base+name+'.webm';
   v.load();
   await loaded;
   if (signal.aborted || !Number.isFinite(v.duration)) return;
   const probe = document.createElement('canvas');
   probe.width=20;probe.height=30;
   const ctx=probe.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(v,0,0,20,30);
   // Some decoders may play VP9 but drop its alpha plane. Keep the original static art in that case.
   if (ctx.getImageData(0,0,1,1).data[3]>15) throw Error('No alpha');
   await v.play();
   if(signal.aborted){v.pause();return;}
   if(name==='walk'&&!motion.matches){
    panel.style.setProperty('--gb-walk-time',v.duration+'s');panel.classList.add('gb-walking');
   }
   panel.classList.add('gb-playing');
   await event('ended',signal,(v.duration+3)*1000);
  };
  const sleep = (signal,delay) => new Promise(resolve=>{
   const done=()=>{clearTimeout(id);signal.removeEventListener('abort',done);resolve();};
   const id=setTimeout(done,delay);
   if(signal.aborted)done();else signal.addEventListener('abort',done,{once:true});
  });
  const clip = async(name,signal)=>{
   if(useVideo){
    try{await videoClip(name,signal);return;}catch{if(signal.aborted)return;useVideo=false;v.pause();}
   }
   panel.classList.remove('gb-playing','gb-walking','gb-alt-playing');
   still.src=base+name+'.webp';
   await Promise.race([still.decode(),sleep(signal,5500)]);
   if(signal.aborted||!still.complete||!still.naturalWidth)return;
   if(name==='walk'&&!motion.matches){
    panel.style.setProperty('--gb-walk-time',durations[name]+'ms');
    panel.classList.add('gb-walking');
   }
   panel.classList.add('gb-playing','gb-alt-playing');
   await sleep(signal,durations[name]);
  };
  const start = async (byChoice=false) => {
   if (run || document.hidden || (!byChoice&&motion.matches)) return;
   manual=byChoice;
   const active=new AbortController();run=active;
   if(button)button.textContent='Stop robot preview';
   try {
    await clip(page?'wakeup':'pulse',active.signal);
    if(page&&!active.signal.aborted) {
     await new Promise(resolve=>setTimeout(resolve,900));
     if(!active.signal.aborted) await clip('walk',active.signal);
    }
   } catch { /* Static artwork is the fallback. */ }
   finally { if(run===active)reset(); }
  };
  if(button){
   button.hidden=false;
   button.addEventListener('click',()=>run ? reset() : start(true));
  }
  motion.addEventListener?.('change',()=>{if(motion.matches&&!manual)reset();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&run)reset();});
  if('IntersectionObserver' in window&&!motion.matches){
   const observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();start();}
   },{threshold:.35});
   observer.observe(panel);
  }
 }
})();
