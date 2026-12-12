// The trail map uses the small original painting. The cover has two different
// compositions, so place its animated details in each painting's own coordinates.
(() => {
  const hero=$('.hero');
  const scene=$('.scene');
  const guide=$('.guide');
  const dusk=$('#dusk');
  const portrait=matchMedia('(max-width:740px)');
  const art=$('.evening img');
  const walker=heroArt.querySelector('.walker');
  const shadow=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
  shadow.setAttribute('fill','#523117');
  shadow.setAttribute('opacity','.25');
  heroArt.replaceChildren(shadow,walker);
  let timer,runFrame,width,height;
  const effects=heroArt.cloneNode(false);
  effects.setAttribute('class','weather');
  effects.setAttribute('preserveAspectRatio','none');
  heroArt.before(effects);

  // Wait for the alternate painting so the words never turn white on a pale sky.
  dusk.addEventListener('click',async()=>{
    if(dusk.getAttribute('aria-busy')==='true')return;
    dusk.setAttribute('aria-busy','true');
    try {
      await art.decode();
      const night=hero.classList.toggle('night');
      dusk.setAttribute('aria-label',night?'See the landscape by day':'See the landscape at night');
      dusk.querySelector('span').textContent=night?'Daybreak':'Nightfall';
      showHeart(heroArt);
    }catch{
      dusk.querySelector('span').textContent='Try again';
    }finally{
      dusk.removeAttribute('aria-busy');
    }
  });

  function paintDetails(){
    const small=portrait.matches;
    const [streamX,streamY]=small?[282,928]:[1163,106];
    const [seaX,seaY]=small?[180,1260]:[1002,470];
    const [treeX,treeY]=small?[870,887]:[1870,59];
    const [skyX,skyY]=small?[376,880]:[785,185];
    const sparks=small?[[224,350],[772,67],[666,775],[431,89],[495,902],[648,515]]:
      [[721,25],[914,108],[660,167],[177,67],[1506,51],[1458,155]];
    const [lawnX,lawnY]=small?[155,1487]:[886,681];
    effects.setAttribute('viewBox',small?'0 0 941 1672':'0 0 1962 801');
    effects.innerHTML=`
      <g transform="translate(${streamX} ${streamY})">
        <path class="fall" d="M-5 2 q6 46 2 82M0 4q7 28 0 111M7 1q5 16 2 52"
          stroke="#fffde6" stroke-width="2.7" fill="none" stroke-linecap="round" />
      </g>
      <g transform="translate(${seaX} ${seaY})">
        <g class="ripples" fill="none" stroke="#fff9db" stroke-width="2" stroke-linecap="round">
          <path d="M-28 4h16m25 -16h14m54 8h6"/><path d="M4 11h9m23 -16h10m31 -18h15"/>
          <path d="M77 -2h11m14 -26h15M0 20h19"/>
        </g>
      </g>
      <g transform="translate(${skyX} ${skyY})">
        <g class="gulls" fill="none" stroke="#754835" stroke-width="2.6" stroke-linecap="round">
          <path d="M0 0q11 -2 16 6q3 -10 15 -12"/><path d="M43 -11q8 0 11 5q2 -7 9 -9"/>
          <path d="M61 15q7 -1 10 4q2 -7 10 -7"/>
        </g>
      </g>
      <g transform="translate(${treeX} ${treeY})">
        ${Array.from({length:9},(_,i)=>`<g transform="translate(${(i*71)%250-148} ${(i*31)%135})">
          <path class="blossom" style="animation-delay:-${i*1.73}s" d="M-7 1Q-3-7 7-2Q3 8-7 1" fill="${i%2?'#ffccd0':'#ffa5b2'}"/>
        </g>`).join('')}
      </g>
      <g class="starlight">
        ${sparks.map(([x,y],i)=>`<g transform="translate(${x} ${y})">
          <path class="twinkle" style="animation-delay:-${i*.72}s" fill="#fff1c2" d="M0-10Q0 0 9 0Q0 0 0 11Q0 0-9 0Q0 0 0-10Z"/>
        </g>`).join('')}
      </g>
      <g transform="translate(${lawnX} ${lawnY})">
        ${Array.from({length:14},(_,i)=>`<circle class="firefly" style="animation-delay:-${i*.73}s" cx="${(i*227)%580}" cy="${(i*67)%111-85}" r="${i%3+1.65}" fill="#fffaca"/>`).join('')}
      </g>`;
  }

  function placeHero(t,dir){
    const small=portrait.matches;
    // Move into the distance as the path bends back towards the bakery.
    const scale=small?Math.min(width*.225,height*.129)/144:Math.min(width*.104,height*.243)/144;
    const size=scale*(1-.18*t);
    const x=width*(small ? .363+.32*t : .557+.21*t);
    const y=height*((small ? .899-.034*t : .854-.079*t)+.013*Math.sin(Math.PI*t));
    position(heroArt,[x,y,size],dir);
    for(const [k,v] of Object.entries({cx:x,cy:y,rx:size*53,ry:size*7}))shadow.setAttribute(k,v);
    guide.style.transform='translate3d('+(x-size*72)+'px,'+(y-size*144)+'px,0) scale('+size+')';
  }

  function run(out){
    const start=performance.now();
    heroArt.classList.add('walking');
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
    if(!paused)timer=setTimeout(()=>{
      if(heroArt.getBoundingClientRect().bottom>0 && !document.hidden && !trail.open)run(true);
      else resetHero();
    },delay);
  }

  function fitHero(){
    width=scene.clientWidth;
    height=scene.clientHeight;
    heroArt.setAttribute('viewBox','0 0 '+width+' '+height);
    resetHero(2200);
  }
  paintDetails();
  fitHero();
  scene.classList.add('painted');
  portrait.addEventListener('change',paintDetails);
  new ResizeObserver(fitHero).observe(scene);
  document.addEventListener('motionchange',()=>resetHero());
})();
