// One painting and one coordinate system for the cover, the map and the trail.
const meadow = `
<svg class="living" viewBox="0 0 960 640" aria-hidden="true">
  <g class="ripples" fill="none" stroke="#fffbef" stroke-width="2.7" stroke-linecap="round">
    <path d="M110 316h21m29 -18h14m142 -6h33"/><path d="M248 330h11m38 -12h22m114 -36h16"/>
    <path d="M362 310h19m46 -14h15M134 346h29"/>
  </g>
  <g class="petals" fill="#dc827e">
    <ellipse cx="838" cy="250" rx="6" ry="3.2"/><ellipse cx="903" cy="271" rx="5" ry="2.8"/>
    <ellipse cx="864" cy="237" rx="4" ry="2.5"/><ellipse cx="941" cy="266" rx="5.2" ry="2.5"/>
  </g>
  <g class="moon-specks" fill="#fff8db">
    <circle cx="205" cy="79" r="2.6"/><circle cx="455" cy="94" r="2.3"/>
    <circle cx="251" cy="51" r="2.2"/><circle cx="386" cy="74" r="2.6"/>
  </g>
  <g transform="translate(70 124)">
  <g class="butterfly">
    <g stroke="#743016" stroke-width="1.3" fill="#ed701e">
      <path d="M0 0C-23 -27 -20 3 -11 1C-14 11 -4 10 0 0Z"/>
      <path d="M0 0C16 -32 21 -3 12 -2C16 8 5 10 0 0Z"/>
      <path d="M1 4L-1 -5L-4 -9M-1 -5L1 -10" fill="none"/>
    </g>
  </g>
  </g>
  <g class="walker">
    <ellipse cx="0" cy="0" rx="49" ry="6" fill="#80674a" opacity=".19"/>
    <g class="facing">
      <g class="painted-pet">
        <image class="resting" x="-77" y="-149" width="154" height="154" href="/portfolio/assets/panchita.webp"/>
        <svg class="stride" x="-144" y="-140" width="288" height="144" viewBox="0 0 288 144" overflow="hidden">
          <image href="/portfolio/assets/gallop.webp" width="576" height="288"/>
        </svg>
      </g>
    </g>
  </g>
</svg>`;
function createScene(container){
  container.insertAdjacentHTML('beforeend',meadow);
  return container.querySelector('.living');
}

const heroArt=createScene(document.querySelector('.scene'));
const trailArt=createScene(document.querySelector('.map'));
// The trail and village guide are clones of this same walker. Fetch the
// village's drawing only for visitors who earned and are wearing the crown.
(() => {
  function wearingCrown(){
    try {
      const stamps=JSON.parse(localStorage.getItem('pacaverse.stamps.v1'));
      return Array.isArray(stamps) && stamps.includes('picnic:flowers') &&
        localStorage.getItem('pv-wear-crown')!=='false';
    } catch { return false; }
  }
  async function syncCrown(){
    if(!wearingCrown()){
      document.querySelectorAll('.walker .flower-crown').forEach(crown=>crown.remove());
      return;
    }
    const art=await import('/pacaverse/crown.js').catch(()=>null);
    if(!art || !wearingCrown())return;
    document.querySelectorAll('.walker .painted-pet').forEach(pet=>{
      if(pet.querySelector('.flower-crown'))return;
      pet.insertAdjacentHTML('beforeend',art.crown);
      // The nested SVG needs its own viewport, in the walker’s coordinates.
      const flowers=pet.querySelector('.flower-crown');
      flowers.setAttribute('x','-17');
      flowers.setAttribute('y','-140');
      flowers.setAttribute('width','68');
      flowers.setAttribute('height','31');
    });
  }
  window.addEventListener('pageshow',syncCrown);
  window.addEventListener('storage',event=>{
    if(!event.key || event.key==='pacaverse.stamps.v1' || event.key==='pv-wear-crown')syncCrown();
  });
  syncCrown();
})();
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const pauseButton=document.querySelector('#pause');
let paused=motionPreference.matches;
const trail=document.querySelector('#trail');
// Each stop sits along the meadow or the winding path below its landmark.
const coords=[[549,424,.63],[413,440,.65],[246,472,.81],[739,423,.7],[579,475,.82],[345,536,1.14]];
const homeIndex=coords.length-1;
const home=coords[homeIndex];
const routes=[
  'M345 536 Q528 531 581 471 Q597 440 549 424',
  'M549 424 Q487 444 413 440',
  'M413 440 Q313 416 246 472',
  'M246 472 Q398 434 579 475 Q615 427 739 423',
  'M739 423 Q612 429 579 475',
  'M579 475 Q472 517 345 536'
];
function position(svg,[x,y,scale],dir=1){
  const walker=svg.querySelector('.walker');
  walker.setAttribute('transform','translate('+x+' '+y+') scale('+scale+')');
  walker.querySelector('.facing').setAttribute('transform','scale('+dir+' 1)');
}
// Keep a single floating heart beside Panchita, even on fast scrolls.
function showHeart(art){
  if(paused)return;
  const facing=art.querySelector('.facing');
  facing.querySelector('.heart')?.remove();
  facing.insertAdjacentHTML('beforeend',`
    <g class="heart" aria-hidden="true" transform="translate(67 -112)">
      <path d="M0 16C-33-3-12-23 0-10C12-23 33-3 0 16Z"
            fill="#cf5250" stroke="#fff6ea" stroke-width="3"/>
    </g>`);
  const heart=facing.lastElementChild;
  heart.addEventListener('animationend',()=>heart.remove(),{once:true});
}
let frame, lastStop=homeIndex, here=home;
function travelTo(index, immediate=false){
  cancelAnimationFrame(frame);
  trailArt.querySelector('.heart')?.remove();
  const end=coords[index],start=here;
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  const reverse=(index+1)%coords.length===lastStop;
  let route;
  if(start===coords[lastStop] && index===(lastStop+1)%coords.length)route=routes[index];
  else if(start===coords[lastStop] && reverse)route=routes[lastStop];
  else route='M'+start[0]+' '+start[1]+' Q'+(start[0]+end[0])/2+' '+(Math.min(start[1],end[1])-28)+' '+end[0]+' '+end[1];
  const backwards=reverse && start===coords[lastStop];
  path.setAttribute('d',route);
  const length=path.getTotalLength();
  lastStop=index;
  const finish=()=>{
    here=end;
    position(trailArt,here,index===3?-1:1);
    trailArt.classList.remove('walking');
    if(trail.open && !immediate)showHeart(trailArt);
  };
  if(paused||immediate||start===end||!trail.open)return finish();
  const duration=Math.min(2350,650+length*3.7);
  const begun=performance.now();
  trailArt.classList.add('walking');
  function tick(now){
    const progress=Math.min(1,Math.max(0,(now-begun)/duration));
    if(progress===1||!trail.open||paused)return finish();
    const t=progress*progress*(3-2*progress);
    const distance=(backwards?1-t:t)*length;
    const point=path.getPointAtLength(distance);
    const ahead=path.getPointAtLength(distance+(backwards?-4:4));
    here=[point.x,point.y,start[2]+(end[2]-start[2])*t];
    position(trailArt,here,ahead.x<point.x?-1:1);
    frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}
position(heroArt,home);
function syncMotion(){
  document.body.classList.toggle('still',paused);
  pauseButton.setAttribute('aria-label',paused?'Play landscape animation':'Pause landscape animation');
  pauseButton.title=pauseButton.getAttribute('aria-label');
  if(paused){
    document.querySelectorAll('.walker .heart').forEach(heart=>heart.remove());
    travelTo(lastStop,true);
  }
  document.dispatchEvent(new Event("motionchange"));
}
motionPreference.addEventListener('change',()=>{paused=motionPreference.matches;syncMotion()});
pauseButton.onclick=()=>{paused=!paused;syncMotion()};
syncMotion();
