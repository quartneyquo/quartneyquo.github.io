// The map uses the same 960 × 450 coordinate system as the painted landscape.
const meadow = `
<svg class="living" viewBox="0 0 960 450" aria-hidden="true">
  <g class="ripples" fill="none" stroke="#fff9db" stroke-width="1.7" stroke-linecap="round">
    <path d="M634 166h12m18 -16h8m30 -16h6"/><path d="M654 172h9m19 -7h9m17 -15h12"/><path d="M730 137h8m14 11h14m-69 10h6"/>
  </g>
  <g transform="translate(-300 8)"><g class="gulls" fill="none" stroke="#604132" stroke-width="1.7" stroke-linecap="round">
    <path d="M450 26q6 -2 10 4q1 -6 9 -8"/><path d="M479 19q4 -1 7 3q1 -4 6 -5"/><path d="M487 36q5 -2 9 2q1 -5 7 -6"/>
  </g>
  </g><g class="petals" fill="#f89291">
    <ellipse cx="883" cy="227" rx="4" ry="2"/><ellipse cx="910" cy="247" rx="3.5" ry="2"/><ellipse cx="925" cy="218" rx="4" ry="2.4"/><ellipse cx="871" cy="249" rx="3.2" ry="1.8"/>
  </g>
  <g class="butterfly">
    <g stroke="#743016" stroke-width="1.3" fill="#ed701e">
      <path d="M0 0C-23 -27 -20 3 -11 1C-14 11 -4 10 0 0Z"/>
      <path d="M0 0C16 -32 21 -3 12 -2C16 8 5 10 0 0Z"/>
      <path d="M1 4L-1 -5L-4 -9M-1 -5L1 -10" fill="none"/>
    </g>
  </g>
  <g class="walker">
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
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const pauseButton=document.querySelector('#pause');
let paused=motionPreference.matches;
const trail=document.querySelector('#trail');
const coords=[[403,316,.61],[387,151,.45],[596,314,.58],[824,359,.69],[704,361,.64],[191,397,1]];
const homeIndex=coords.length-1;
const home=coords[homeIndex];
const routes=[
  'M191 397 C245 395 375 366 403 316',
  'M403 316 Q244 277 352 242 C438 199 197 213 387 151',
  'M387 151 C197 213 438 199 352 242 Q244 277 403 316 Q501 308 596 314',
  'M596 314 Q720 374 824 359',
  'M824 359 Q768 363 704 361',
  'M704 361 C586 364 563 289 403 316 Q370 378 191 397'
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
