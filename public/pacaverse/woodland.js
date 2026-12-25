// Paca Village is a circular lane. Use unwrapped positions for movement and
// wrap only the scenery well outside the viewport, so a lap has no cut.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const lights=['day','dusk','night']
const artWidth=1983,overlap=32
const stride=artWidth-overlap
// The trees overlap along their trunks. Offset each painting vertically so
// both ends of the lane share a baseline. Path samples follow the bends.
export const neighborhoods=[
 {id:'redwoods',name:'Redwood Square',baseline:602,path:[[0,0],[195,-8],[420,-14],[720,1],[1025,-15],[1310,0],[1600,-15],[1830,-9]]},
 {id:'gardens',name:'Willow Pond',baseline:561,path:[[0,0],[250,-2],[422,-13],[638,-10],[941,12],[1250,-10],[1410,-4],[1610,8],[1850,4]]},
 {id:'orchard',name:'Orchard Hill',baseline:595,path:[[0,0],[230,2],[466,-12],[740,4],[1010,-16],[1320,5],[1630,-17],[1870,-1]]},
 {id:'bay',name:'Bayside',baseline:542,path:[[0,0],[220,0],[435,-10],[623,-6],[857,9],[1215,-11],[1410,-2],[1570,4],[1770,-8]]}
]
export const woodlandLength=neighborhoods.length*stride
export const wrap=x=>x-Math.floor(x/woodlandLength)*woodlandLength
export const nearestCopy=(x,from)=>x+woodlandLength*Math.round((from-x)/woodlandLength)
export const woodlandTrail=neighborhoods.flatMap(({path},i)=>path.map(([x,y])=>[x+i*stride,y])).concat([[woodlandLength,0]])
export function woodlandPoint(position){
 const x=wrap(position)
 const i=woodlandTrail.findIndex(p=>p[0]>x)
 const [x0,y0]=woodlandTrail[i-1],[x1,y1]=woodlandTrail[i]
 const t=(x-x0)/(x1-x0)
 return [position,y0+(y1-y0)*t*t*(3-2*t)]
}
// The stepping stones and house bounds are measured in the original paintings.
// Only the transparent hit targets use the bounds; no artwork is cut out.
export const woodlandStops=[
 {id:'money',name:'PacaMoney',note:'Balance a budget',entry:442,bounds:[196,192,600,476]},
 {id:'job',name:'PacaJob',note:'Practice an interview',entry:1022,bounds:[818,159,1227,473]},
 {id:'potluck',name:'Paca Potluck',note:'Plan a gathering',entry:1550,bounds:[1373,170,1845,497]},
 {id:'holiday',name:'Paca Holiday Village',note:'Gratitude Garden & Paca Potluck',entry:398,bounds:[239,174,502,432]},
 {id:'care',name:'PacaCare',note:'Take a moment',entry:942,bounds:[777,117,1139,457]},
 {id:'arcade',name:'Paca Arcade',note:'Play Meadow Pairs',entry:1575,bounds:[1408,177,1768,454]},
 {id:'chef',name:'PacaChef',note:'Cook breakfast',entry:480,bounds:[258,189,648,473]},
 {id:'language',name:'Paca中文',note:'Practice Chinese',entry:998,bounds:[811,161,1173,466]},
 {id:'bakery',name:'Bakes by Paca',note:'Pack a cookie box',entry:1595,bounds:[1384,191,1716,470]},
 {id:'life',name:'PacaLife',note:'Plan a day',entry:446,bounds:[225,144,583,433]},
 {id:'plate',name:'PacaPlate',note:'Build a plate',entry:958,bounds:[763,223,1160,436]},
 {id:'travel',name:'Panchita Airport',note:'Stamp your next trip',entry:1569,bounds:[1281,135,1778,439]}
].map((s,i)=>{
 const district=Math.floor(i/3),origin=district*stride
 return {...s,district,distance:origin+s.entry,center:origin+(s.bounds[0]+s.bounds[2])/2}
})
// A pair of snacks on each stretch, clear of the front steps.
export const laneSnacks=woodlandStops.flatMap(s=>[-140,140].map(offset=>woodlandPoint(s.distance+offset)))
export function adjacentDoor(x,dir){
 const offsets=woodlandStops.map(s=>wrap((s.distance-x)*dir)).filter(d=>d>15)
 return x+dir*Math.min(...offsets)
}
function closestStop(x){
 const gap=s=>Math.abs(nearestCopy(s.distance,x)-x)
 return woodlandStops.reduce((a,b)=>gap(a)<gap(b)?a:b)
}
// Fit the tallest roof, widest property and controls once per viewport.
// Travel is then a pure pan, with an eased bias toward each house center.
export function streetCamera(w,h){
 const phone=w<=760,short=h<490&&w>h+50
 const dock=phone&&!short?Math.min(h*.30,158):Math.min(105,h*.35)
 const roof=short?h*.08:Math.min(w<970?146:93,h*.26)
 // Keep the farthest recycling point outside even a very wide, short window.
 const minScale=w/(woodlandLength-stride-overlap)
 const road=Math.min(Math.max(h*(phone&&!short ? .68 : .74),roof+450*minScale),h-dock-12)
 const scale=Math.max(minScale,Math.min(w*.91/497,(road-roof)/450,h/745))
 return {scale,road,span:w/scale}
}
export function streetFocus(x){
 const stop=closestStop(x),gap=nearestCopy(stop.distance,x)-x
 const t=clamp((245-Math.abs(gap))/215,0,1)
 return x+(stop.center-stop.distance)*t*t*(3-2*t)
}
export function enterHouse(api,stop){
 if(stop.id==='holiday'){
  api.earn('visit:holiday')
  api.panel('Paca Holiday Village','THE GINGERBREAD HOUSE','<p>A little holiday magic! Visit the Gratitude Garden or gather with friends at Paca Potluck.</p><div class="pv-places"><button data-holiday="holiday"><span>Gratitude Garden<small>Grow a flower of gratitude</small></span></button><button data-holiday="potluck"><span>Paca Potluck<small>Plan a gathering together</small></span></button></div><p><a href="https://courtneyko.com/paca-village/holiday/" target="_blank" rel="noopener noreferrer">Explore the full Paca Holiday Village</a></p>')
  api.inner.querySelectorAll('[data-holiday]').forEach(button=>button.onclick=()=>{const h=api.houses.find(h=>h.id===button.dataset.holiday);if(h)api.enter(h)})
  return
 }
 const h=api.houses.find(h=>h.id===stop.id);if(h)api.enter(h)
}
function streetPanel({id,baseline,name},i,door){
 const buildings=woodlandStops.filter(stop=>stop.district===i).map(({id,name,bounds})=>{
  const [x,y,r,b]=bounds
  return door(id,`class="woods-house" data-house="${id}" aria-label="Visit ${name}" style="left:${x}px;top:calc(var(--sky) + ${y}px);width:${r-x}px;height:${b-y}px"`,`<span>${name}</span>`)
 }).join('')
 return `<div class="street-panel" data-district="${id}" style="--baseline:${baseline}px">
   <div class="street-paint" role="img" aria-label="${name}" style="--art:url(assets/village/${id}.webp)"></div>
   <div class="street-paint moonlit" aria-hidden="true" style="--art:url(assets/village/${id}-night.webp)"></div>
   ${buildings}
   <div class="world-atmosphere" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  </div>`
}
export function woodland(root,api){
 let light=api.read('pv-world-light','day')
 if(!lights.includes(light))light='day'
 const initial=woodlandStops[api.read('pv-woodland-stop',6)]||woodlandStops[0]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 root.innerHTML=`<section class="immersive-world woods-scene woods-route" aria-label="Paca Village">
  <div class="immersive-viewport woods-view" id="woods-view" tabindex="0" aria-label="Walk with Opaca. Tap a path, swipe or use the left and right arrow keys.">
   <div class="immersive-plane woods-plane" data-light="${light}">
    ${neighborhoods.map((n,i)=>streetPanel(n,i,api.door)).join('')}
    <div id="world-paca"><i aria-hidden="true"></i><button type="button" class="pet-opaca" aria-label="Give Opaca a pat" title="Pet Opaca"></button></div>
    <button class="meadow-secret woods-secret" aria-label="Look among the poppies" title="Look closely" ${api.has('treasure:poppy')?'hidden':''}>✧</button>
   </div>
  </div>
  <div class="immersive-top woods-top">
   <div class="immersive-title"><p id="woods-district"></p><h1>Paca Village</h1></div>
   <div class="immersive-actions"><a href="#world">Pacaverse</a><a href="#village-clearing">Village map</a></div>
  </div>
  <div class="immersive-bottom woods-controls">
   <div class="scene-status" aria-live="polite"><b id="woods-location"></b><span id="woods-help"></span></div>
   <div class="scene-nav">
    <button id="woods-back" aria-label="Previous house">‹</button>
    <button id="woods-enter">Enter</button>
    <button id="woods-next" aria-label="Next house">Next house</button>
    <button id="woods-stroll">Stroll</button>
    <button id="woods-pet" aria-label="Pet Opaca">♡</button>
   </div>
   <div class="scene-tools"><button id="woods-light" aria-label="Change time of day">${light}</button></div>
  </div>
  <div class="woods-progress" aria-hidden="true"><i></i></div>
 </section>`
 const $=s=>root.querySelector(s),field=$('#woods-view'),plane=$('.woods-plane'),paca=$('#world-paca')
 const panels=[...root.querySelectorAll('.street-panel')],homes=[...root.querySelectorAll('.woods-house')]
 const next=$('#woods-next'),enter=$('#woods-enter'),stroll=$('#woods-stroll'),secret=$('.woods-secret')
 const abort=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:abort.signal})
 let x=initial.distance,target=x,face=1,speed=0,mode='idle',arrival=null,frame=0,last=0
 let camera,active=null,swipe=null,suppressClick=false,key=''
 const moving=()=>mode!=='idle'
 const companion=api.garden(root,api,abort.signal)
 const picnic=api.picnic({area:'lane',points:laneSnacks,length:woodlandLength,go:([at])=>{
  if(!suppressClick)walk(nearestCopy(at,x))
 }})
 function status(stop){
  active=stop
  const index=woodlandStops.indexOf(stop)
  plane.dataset.stop=stop.id
  $('#woods-district').textContent=neighborhoods[stop.district].name
  $('#woods-location').textContent=stop.name
  $('#woods-help').textContent=stop.id==='holiday'?'Gratitude & potlucks':stop.note
  enter.setAttribute('aria-label','Enter '+stop.name)
  homes.forEach(b=>b.classList.toggle('nearby',b.dataset.house===stop.id))
  api.save('pv-woodland-stop',index)
 }
 function updateTarget(button,position,focus,span){
  const inView=Math.abs(nearestCopy(position,focus)-focus)<span/2
  if(!inView&&document.activeElement===button)field.focus({preventScroll:true})
  // Keep partially visible homes clickable even with their centers offscreen.
  const tabIndex=inView?0:-1
  if(button.tabIndex!==tabIndex)button.tabIndex=tabIndex
 }
 function render(){
  const [,y]=woodlandPoint(x),focus=streetFocus(x),{span,scale,road}=camera
  picnic.move([x,y],focus)
  const stop=closestStop(x)
  if(stop!==active)status(stop)
  plane.classList.toggle('at-house',Math.abs(nearestCopy(stop.distance,x)-x)<15)
  // Recycle each neighborhood only on the far side of the loop, off camera.
  panels.forEach((panel,i)=>{
   const origin=nearestCopy(i*stride+stride/2,focus)-stride/2
   panel.style.left=origin+'px'
   if(i===0)secret.style.left=(origin+121)+'px'
  })
  homes.forEach((b,i)=>updateTarget(b,woodlandStops[i].center,focus,span))
  updateTarget(secret,121,focus,span)
  plane.style.transform=`translate3d(${(span/2-focus)*scale}px,${road}px,0) scale(${scale})`
  paca.style.left=x+'px';paca.style.top=y+'px';paca.style.setProperty('--face',face)
  $('.woods-progress i').style.width=wrap(x)/woodlandLength*100+'%'
 }
 function measure(){
  const {width,height}=field.getBoundingClientRect()
  if(!width||!height)return
  camera=streetCamera(width,height)
  picnic.size(camera.scale)
  plane.style.setProperty('--sky-height',Math.ceil(camera.road/camera.scale+2)+'px')
  plane.style.setProperty('--street-height',Math.ceil(height/camera.scale+4)+'px')
  plane.style.setProperty('--paca-size',clamp(85/camera.scale,103,132)+'px')
  render()
 }
 function setMode(value){
  mode=value
  paca.classList.toggle('moving',moving())
  companion.wake()
  stroll.textContent=moving()?'Pause':'Stroll'
  stroll.setAttribute('aria-label',moving()?'Pause walk':'Stroll through the village')
  stroll.hidden=reduced&&!moving()
 }
 function stop(){
  cancelAnimationFrame(frame);frame=0;key='';arrival=null;target=x;setMode('idle')
 }
 function finish(){
  const done=arrival
  stop();render();done?.()
 }
 function tick(now){
  const dt=clamp((now-last)/1000,0,.05);last=now
  if(api.modal.open||!moving()){stop();return}
  if(mode==='walk'){
   const gap=target-x
   if(Math.abs(gap)<=speed*dt){x=target;finish();return}
  }
  x+=face*speed*dt
  render()
  frame=requestAnimationFrame(tick)
 }
 function begin(kind,direction,pace){
  face=direction;speed=pace;last=performance.now();setMode(kind)
  frame=requestAnimationFrame(tick)
 }
 function walk(to,done){
  stop();target=to;arrival=done
  const gap=target-x
  if(gap)face=Math.sign(gap)
  if(reduced||Math.abs(gap)<1){x=target;finish();return}
  begin('walk',face,Math.max(238,Math.abs(gap)/(api.compact.matches?1.25:3.4)))
 }
 function visit(stop){walk(nearestCopy(stop.distance,x),()=>enterHouse(api,stop))}
 function step(dir){walk(adjacentDoor(x,dir))}
 function toggleStroll(){
  if(moving())stop()
  else if(reduced)step(1)
  else begin('stroll',1,154)
 }
 on(stroll,'click',toggleStroll)
 on(next,'click',()=>step(1))
 on($('#woods-back'),'click',()=>step(-1))
 on(enter,'click',()=>{stop();api.launch(active.id)})
 on(secret,'click',()=>walk(nearestCopy(121,x),()=>{
  api.earn('treasure:poppy');api.notice('A little poppy for your passport ♡');secret.hidden=true
 }))
 on($('#woods-pet'),'click',()=>{stop();companion.pet()})
 on($('#woods-light'),'click',()=>{
  light=lights[(lights.indexOf(light)+1)%lights.length];plane.dataset.light=light
  api.save('pv-world-light',light);$('#woods-light').textContent=light;api.earn('sky:'+(light==='night'?'night':'spring'))
 })
 on(field,'pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  if(moving())stop()
  // A paw or ear stays tappable until the click, even at the edge of her sleeping pose.
  companion.hold(true)
  swipe={id:e.pointerId,start:e.clientX,x,drag:false,time:performance.now()}
 })
 on(field,'pointermove',e=>{
  if(!swipe||swipe.id!==e.pointerId)return
  const dx=e.clientX-swipe.start
  if(!swipe.drag&&Math.abs(dx)>8){
   swipe.drag=true;companion.wake();field.setPointerCapture(e.pointerId)
  }
  if(swipe.drag){
   const to=swipe.x-dx/camera.scale
   if(to!==x)face=Math.sign(to-x)
   x=to;render()
  }
 })
 on(window,'pointerup',e=>{
  if(!swipe||swipe.id!==e.pointerId)return
  if(swipe.drag){
   suppressClick=true
   setTimeout(()=>{suppressClick=false},0)
   const off=nearestCopy(active.distance,x)-x
   const drag=swipe.start-e.clientX
   if(api.compact.matches&&Math.abs(drag)>45&&performance.now()-swipe.time<450){
    const to=adjacentDoor(swipe.x,Math.sign(drag))
    if((to-x)*drag>0)walk(to)
    else if(Math.abs(off)<105)walk(x+off)
   }else if(Math.abs(off)<105)walk(x+off)
  }
  swipe=null;companion.hold(false)
 })
 on(field,'pointercancel',()=>{swipe=null;companion.hold(false)})
 on(field,'click',e=>{
  if(suppressClick){e.preventDefault();return}
  if(e.target.closest('.woods-secret,.trail-snack'))return
  if(e.target.closest('#world-paca')){stop();companion.pet();return}
  const home=e.target.closest('.woods-house')
  if(home){stop();api.launch(home.dataset.house,home);return}
  const rect=plane.getBoundingClientRect()
  walk((e.clientX-rect.left)/camera.scale)
 })
 on(window,'keydown',e=>{
  if(api.modal.open||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,textarea,select'))return
  const k=e.key.toLowerCase()
  if(['arrowleft','arrowright','a','d'].includes(k)){
   e.preventDefault()
   if(e.repeat)return
   const dir=k==='arrowleft'||k==='a'?-1:1
   if(reduced){walk(x+dir*68);return}
   stop();key=k;begin('keys',dir,235)
  }else if(k==='escape')stop()
  else if(!e.target.closest('button,a')){
   if(k==='enter'){e.preventDefault();stop();api.launch(active.id)}
   if(k===' '&&!e.repeat){e.preventDefault();toggleStroll()}
  }
 })
 on(window,'keyup',e=>{if(key===e.key.toLowerCase())stop()})
 on(window,'blur',()=>{swipe=null;companion.hold(false);stop()})
 const observer=new ResizeObserver(measure)
 observer.observe(field);measure();setMode('idle')
 return {visit(id){const home=woodlandStops.find(s=>s.id===id);if(home)visit(home)},refresh:companion.refresh,dispose(){stop();observer.disconnect();abort.abort()}}
}
