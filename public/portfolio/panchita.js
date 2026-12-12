// Move the original painted poses along the open stretch of grass.
(() => {
  const hero=$('.hero');
  const guide=$('.guide');
  const dusk=$('#dusk');
  const art=$('.evening');
  let timer,runFrame;

  // Decode before crossfading so the paper never flashes on a slow connection.
  dusk.addEventListener('click',async()=>{
    if(dusk.getAttribute('aria-busy')==='true')return;
    dusk.setAttribute('aria-busy','true');
    try {
      await art.decode();
      const night=hero.classList.toggle('night');
      trail.classList.toggle('night',night);
      dusk.setAttribute('aria-label',night?'See the landscape by day':'See the landscape at night');
      dusk.querySelector('span').textContent=night?'Daybreak':'Nightfall';
      showHeart(heroArt);
    }catch{
      dusk.querySelector('span').textContent='Try again';
    }finally{
      dusk.removeAttribute('aria-busy');
    }
  });

  function placeHero(t,dir){
    const size=home[2]-.19*t;
    const x=home[0]+284*t;
    const y=home[1]-32*t+6*Math.sin(Math.PI*t);
    position(heroArt,[x,y,size],dir);
    guide.style.setProperty('--pet-x',x/960*100+'%');
    guide.style.setProperty('--pet-y',y/640*100+'%');
    guide.style.setProperty('--pet-width',size*144/960*100+'%');
  }

  function run(out){
    const start=performance.now();
    heroArt.classList.add('walking');
    heroArt.parentElement.classList.add('on-the-move');
    function step(now){
      if(paused)return;
      const t=Math.min(1,Math.max(0,(now-start)/1800));
      const distance=(1-Math.cos(t*Math.PI))/2;
      placeHero(out?distance:1-distance,out?1:-1);
      if(t<1){runFrame=requestAnimationFrame(step);return}
      heroArt.classList.remove('walking');
      if(out){
        showHeart(heroArt);
        timer=setTimeout(()=>run(false),1450);
      }else resetHero();
    }
    runFrame=requestAnimationFrame(step);
  }

  function resetHero(delay=5600){
    clearTimeout(timer);
    cancelAnimationFrame(runFrame);
    heroArt.classList.remove('walking');
    placeHero(0,1);
    heroArt.parentElement.classList.remove('on-the-move');
    if(!paused)timer=setTimeout(()=>{
      if(heroArt.getBoundingClientRect().bottom>0 && !document.hidden && !trail.open)run(true);
      else resetHero();
    },delay);
  }

  $('.scene').classList.add('painted');
  resetHero(2400);
  document.addEventListener('motionchange',()=>resetHero());
})();
