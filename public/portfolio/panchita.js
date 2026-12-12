// A short gallop along the foreground path. Keep the map target with her.
(() => {
  const guide=$('.guide');
  let timer,runFrame;
  function placeHero(t,dir){
    const x=home[0]+137*t,y=home[1]-28*t+5*Math.sin(Math.PI*t);
    position(heroArt,[x,y,1-.1*t],dir);
    guide.style.setProperty('--pet-x',x/960*100+'%');
    guide.style.setProperty('--pet-y',y/450*100+'%');
  }
  function run(out){
    const start=performance.now();
    heroArt.classList.add('walking');
    function step(now){
      if(paused)return;
      const t=Math.min(1,Math.max(0,(now-start)/1320));
      const distance=(1-Math.cos(t*Math.PI))/2;
      placeHero(out?distance:1-distance,out?1:-1);
      if(t<1){runFrame=requestAnimationFrame(step);return}
      heroArt.classList.remove('walking');
      if(out){
        showHeart(heroArt);
        timer=setTimeout(()=>run(false),1250);
      }else resetHero();
    }
    runFrame=requestAnimationFrame(step);
  }
  function resetHero(){
    clearTimeout(timer);
    cancelAnimationFrame(runFrame);
    heroArt.classList.remove('walking');
    placeHero(0,1);
    if(!paused)timer=setTimeout(()=>{
      if(heroArt.getBoundingClientRect().bottom>0 && !document.hidden && !trail.open)run(true);
      else resetHero();
    },4800);
  }
  document.addEventListener('motionchange',resetHero);
  resetHero();
})();
