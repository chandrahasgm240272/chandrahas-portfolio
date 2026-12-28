(() => {
  const control = document.getElementById('play-motion');
  if(!control) return;
  const visual = document.getElementById('motion-visual');
  const title = document.getElementById('motion-title');
  const sub = document.getElementById('motion-subtitle');
  const progress = document.getElementById('motion-progress');
  const time = document.getElementById('motion-time');
  const scenes = [
    ['Make data','make sense.','Connect insights. Find clarity.'],
    ['See the','bigger picture.','Turn information into understanding.'],
    ['From insight','to action.','Focus on what matters.']
  ];
  let timer=null, elapsed=0, stamp=0, phase=-1;
  const duration=9000;
  const show=(ms)=>{
    const n=Math.min(Math.floor(ms/3000),2);
    if(n!==phase){
      phase=n;
      title.replaceChildren(document.createTextNode(scenes[n][0]),document.createElement('br'),document.createTextNode(scenes[n][1]));
      sub.textContent=scenes[n][2];
      visual.classList.remove('phase-0','phase-1','phase-2');
      visual.classList.add('phase-'+n);
    }
    progress.style.width=Math.min(ms/duration*100,100)+'%';
    time.textContent='0:'+String(Math.floor(ms/1000)).padStart(2,'0')+' / 0:09';
  };
  function update(ts){
    if(!timer)return;
    elapsed=Math.min(duration,elapsed+(stamp?ts-stamp:0));stamp=ts;show(elapsed);
    if(elapsed>=duration){timer=null;stamp=0;control.textContent='Replay';control.setAttribute('aria-label','Replay the illustrative motion demo');return}
    timer=requestAnimationFrame(update);
  }
  control.addEventListener('click',()=>{
    if(timer){cancelAnimationFrame(timer);timer=null;stamp=0;control.textContent='Resume';control.setAttribute('aria-label','Resume the illustrative motion demo');return}
    if(elapsed>=duration){elapsed=0;phase=-1;show(0)}
    control.textContent='Pause';control.setAttribute('aria-label','Pause the illustrative motion demo');stamp=0;timer=requestAnimationFrame(update);
  });
  show(0);
})();
