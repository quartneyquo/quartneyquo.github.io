// Explore stays fixed. Only the village clearing uses a tracking camera.
const landscape={
 name:'Pacaverse',image:'impressionist-world.webp',subtitle:'A little curiosity. A lot of heart.',spawn:[594,633],area:'The meadow path',
 places:[
 {id:'village',name:'Paca Village',note:'Everyday apps & games',x:275,y:575,foot:[285,577],w:34,h:32},
 {id:'museum',name:'AI Valley Museum',note:'People, events & projects',x:517,y:315,foot:[559,304],w:29,h:26},
 {id:'timeline',name:'Time Machine',note:'Moments that made me',x:1036,y:207,foot:[1035,197],w:18,h:22},
 {id:'studio',name:'Maker’s Studio',note:'Behind the scenes',x:889,y:585,foot:[867,566],w:34,h:30}],
 lanes:[
 [[547,734],[530,695],[594,633],[516,569],[555,512],[609,484],[594,439],[633,389],[684,367],[625,328],[559,304]],
 [[633,389],[780,366],[867,336],[910,300],[973,273],[1012,252],[984,221],[1035,197]],
 [[594,633],[609,633],[685,619],[785,603],[855,584],[867,566]],
 [[516,569],[455,577],[377,581],[285,577]]],
 secret:[1020,688],keepsake:'poppy'
}
const village={
 name:'Paca Village',image:'impressionist-village.webp',subtitle:'Twelve homes. A thousand little possibilities.',spawn:[610,633],area:'The village lane',
 places:[
 {id:'travel',name:'Panchita Airport',note:'Stamp your next trip',x:211,y:254,foot:[225,230],w:22,h:23},
 {id:'bakery',name:'Bakes by Paca',note:'Pack a cookie box',x:484,y:255,foot:[484,238],w:20,h:19},
 {id:'chef',name:'PacaChef',note:'Cook breakfast',x:828,y:281,foot:[820,263],w:20,h:20},
 {id:'language',name:'Paca中文',note:'Practice Chinese',x:1043,y:176,foot:[1043,155],w:17,h:18},
 {id:'plate',name:'PacaPlate',note:'Build a plate',x:127,y:416,foot:[141,402],w:21,h:16},
 {id:'life',name:'PacaLife',note:'Plan a day',x:365,y:409,foot:[367,383],w:21,h:18},
 {id:'arcade',name:'Paca Arcade',note:'Play Meadow Pairs',x:740,y:438,foot:[736,418],w:21,h:19},
 {id:'care',name:'PacaCare',note:'Take a moment',x:1074,y:410,foot:[1073,391],w:20,h:21},
 {id:'money',name:'PacaMoney',note:'Balance a budget',x:232,y:650,foot:[232,625],w:23,h:23},
 {id:'job',name:'PacaJob',note:'Practice an interview',x:470,y:645,foot:[469,622],w:21,h:22},
 {id:'potluck',name:'Paca Potluck',note:'Holiday Village · Plan a potluck',x:742,y:636,foot:[741,613],w:23,h:21},
 {id:'holiday',name:'Paca Holiday Village',note:'Gratitude Garden & Paca Potluck',x:1031,y:603,foot:[1031,577],w:17,h:20}],
 lanes:[
 [[533,730],[449,675],[531,652],[610,633],[629,589],[610,543],[576,503],[553,461],[533,440],[504,436],[471,424],[409,415],[367,383]],
 [[449,675],[345,661],[270,664],[234,644],[232,625]],
 [[449,675],[482,652],[469,622]],
 [[409,415],[313,430],[219,430],[140,411],[141,402]],
 [[471,424],[486,383],[531,344],[535,293],[508,270],[484,238],[430,247],[350,220],[300,245],[225,230]],
 [[553,461],[618,452],[685,437],[736,418],[783,393],[796,367],[820,263],[878,273],[976,254],[939,216],[958,173],[1043,155]],
 [[736,418],[790,437],[889,432],[984,424],[1073,391],[1150,416],[1180,473],[1165,537],[1090,584],[1031,577]],
 [[610,633],[720,657],[840,649],[970,602],[1031,577]],
 [[720,657],[743,634],[741,613]]],
 secret:[330,676],keepsake:'cherry'
}
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function graph(lanes){
 const nodes=[],edges=[],byPos=new Map
 function node(p){const k=p.join(',');if(!byPos.has(k)){byPos.set(k,nodes.length);nodes.push(p);edges.push([])}return byPos.get(k)}
 for(const lane of lanes)for(let i=0;i<lane.length;i++){const n=node(lane[i]);if(i){const m=node(lane[i-1]);if(!edges[n].includes(m)){edges[n].push(m);edges[m].push(n)}}}
 function project(p){
  let best={d:Infinity,i:0,j:0,q:nodes[0]}
  for(let i=0;i<nodes.length;i++)for(const j of edges[i])if(i<j){
   const a=nodes[i],b=nodes[j],x=b[0]-a[0],y=b[1]-a[1],t=clamp(((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y),0,1),q=[a[0]+x*t,a[1]+y*t],d=dist(p,q)
   if(d<best.d)best={d,i,j,q}
  }return best
 }
 function routePoints(from,to){
  const a=project(from),b=project(to)
  if(a.i===b.i&&a.j===b.j)return [from,a.q,b.q]
  const costs=nodes.map(()=>Infinity),prev=[],todo=new Set(nodes.keys())
  for(const i of [a.i,a.j])costs[i]=dist(a.q,nodes[i])
  while(todo.size){let i=[...todo].reduce((a,b)=>costs[a]<=costs[b]?a:b);todo.delete(i);for(const j of edges[i]){let d=costs[i]+dist(nodes[i],nodes[j]);if(d<costs[j]){costs[j]=d;prev[j]=i}}}
  let end=costs[b.i]+dist(b.q,nodes[b.i])<=costs[b.j]+dist(b.q,nodes[b.j])?b.i:b.j
  const path=[b.q];while(end!==undefined){path.unshift(nodes[end]);end=prev[end]}
  return [from,a.q,...path]
 }
 return {routePoints,project}
}
export const routePoints=graph(landscape.lanes).routePoints
export const villageRoutePoints=graph(village.lanes).routePoints
export const ground=(p)=>'left:'+p[0]/12+'%;top:'+p[1]/8+'%'
// Lights belong to painted doors and windows, not to floating markers.
const villageWindows=[[137,566,18,24],[311,566,18,24],[230,562,15,24],
 [401,570,22,23],[536,570,22,23],[476,574,14,23],[698,565,13,17],[806,565,13,17],
 [746,571,15,24],[990,527,15,17],[1067,527,15,17],[1028,541,14,25],
 [219,200,15,21],[154,195,12,14],[280,195,12,14],
 [442,201,16,16],[523,201,16,16],[481,210,13,17],
 [772,230,16,18],[858,230,16,18],[817,231,14,21],
 [1005,120,14,18],[1080,120,14,18],[1045,121,13,20],
 [291,346,13,18],[402,346,17,17],[355,350,14,22],
 [660,379,20,15],[804,379,19,15],[738,385,15,18],
 [995,344,19,26],[1070,350,25,29],[1142,343,19,26]]
const worldWindows=[[275,504,45,30],[520,245,24,20],[1035,151,19,19],[875,520,30,23]]
export function cameraLayout(width,height,z,focus){
 const base=Math.max(width/1200,height/800),scale=base*z,sw=1200*scale,sh=800*scale
 return {scale,x:sw<=width?(width-sw)/2:clamp(width/2-focus[0]*scale,width-sw,0),y:sh<=height?(height-sh)/2:clamp(height/2-focus[1]*scale,height-sh,0)}
}
export const walkingZoom=(width,inside)=>inside?(width<760?1.1:1.48):(width<760?1:1.25)
export const walkingFocus=(p,width,inside)=>[p[0],p[1]-(inside?(width<760?78:95):55)]
export function world(root,api,inside=false){
 const scene=inside?village:landscape,{panel,earn,notice}=api,places=scene.places,network=graph(scene.lanes)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let pos=scene.spawn.slice(),active=-1,raf=0,leaving=false,walking=false,path=[],afterWalk=null,worldScale=1,base=1,zoom=1,center=[600,440],target=center.slice(),following=inside,overview=false,drag=null,skipClick=false,tickLast=performance.now(),W=1,H=1,keys=new Set(),light=api.read('pv-world-light','day')
 const phone=api.compact
 if(inside&&phone.matches)pos=[531,652]
 const dirs={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]}
 const $=s=>root.querySelector(s)
 function destination(p,i,pin){
  const style=pin?`style="${ground([p.x,p.y])};--hit-width:${p.w}%;--hit-height:${p.h}%"`:''
  const attrs=`class="${pin?'map-place':'map-row'}" ${style} data-place="${p.id}" data-index="${i}" aria-label="${pin?'Visit':'Open'} ${p.name}"`
  const number=`<i aria-hidden="true">${i+1}</i>`
  const label=pin?`<span class="map-pin">${number}<b>${p.name}</b></span>`
    :`${number}<span>${p.name}<small>${p.note}</small></span>${api.icon('right')}`
  return `<button ${attrs}>${label}</button>`
 }
 const explorePage=()=>`<section class="pacaworld immersive-world world-scene" aria-label="${scene.name} map">
  <div class="atlas-page">
   <div class="map-illustration">
    <div class="immersive-viewport" id="world-spread" tabindex="0" aria-label="Walk with Opaca. Tap a path, choose a destination, or use the arrow keys.">
     <div class="immersive-plane" id="immersive-plane" data-light="${light}">
      <img class="world-painting" src="assets/${scene.image}" alt="A watercolor countryside with the village, museum, observatory and studio." draggable="false">
      <img class="world-painting moonlit" src="assets/village/world-night.webp" alt="" draggable="false" fetchpriority="${light==='night'?'high':'low'}">
      <div class="village-light" aria-hidden="true">${worldWindows.map(([x,y,w,h])=>'<i style="'+ground([x,y])+';width:'+w/12+'%;height:'+h/8+'%"></i>').join('')}</div>
      <div class="world-atmosphere" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      ${places.map((p,i)=>destination(p,i,true)).join('')}
      <div id="world-paca" role="img" aria-label="Opaca"><i></i></div>
      <button class="meadow-secret" id="meadow-secret" style="${ground(scene.secret)}" aria-label="Look among the flowers" title="Look closely" ${api.has('treasure:'+scene.keepsake)?'hidden':''}>✧</button>
     </div>
    </div>
    <div class="map-tools">
     <span>Tap a path to walk with Opaca</span>
     <div class="scene-nav">
      <button id="world-feed" aria-label="Feed Opaca">Feed</button>
      <button id="world-pet" aria-label="Pet Opaca">♡</button>
      <button id="world-light" aria-label="Change time of day">${light}</button>
     </div>
    </div>
   </div>
   <div class="map-directory">
    <header><h1>Explore</h1><a href="#village-world">Village walk</a></header>
    <p>Choose a place to visit.</p>
    <div class="map-rows" role="group" aria-label="Places to visit">
     ${places.map((p,i)=>destination(p,i,false)).join('')}
    </div>
    <footer><a href="#apps">All mini-apps</a><a href="../">Courtney’s portfolio</a></footer>
   </div>
  </div>
 </section>`
 const villagePage=()=>`<section class="pacaworld immersive-world village-scene" aria-label="${scene.name} world">
  <div class="immersive-viewport" id="world-spread" tabindex="0" aria-label="Walk with Opaca. Tap a place, drag the scene, or use the arrow keys.">
   <div class="immersive-plane" id="immersive-plane" data-light="${light}" data-view="walk">
    <img class="world-painting" src="assets/${scene.image}" alt="A watercolor village with twelve charming individual cottages and winding footpaths." draggable="false">
    <img class="world-painting moonlit" src="assets/village/village-night.webp" alt="" draggable="false" fetchpriority="${light==='night'?'high':'low'}">
    <div class="village-light" aria-hidden="true">${villageWindows.map(([x,y,w,h])=>'<i style="'+ground([x,y])+';width:'+w+'px;height:'+h+'px"></i>').join('')}</div>
    <div class="world-atmosphere" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="painted-foreground" aria-hidden="true"><div class="foreground-left"></div><div class="foreground-right"></div></div>
    ${places.map(p=>{
     const attrs=`class="world-place" style="${ground([p.x,p.y])};--hit-width:${p.w}%;--hit-height:${p.h}%" data-place="${p.id}" aria-label="Visit ${p.name}"`
     const sign=`<div class="world-sign"><span>${p.name}</span></div>`
     return api.door(p.id,attrs,sign)
    }).join('')}
    <div id="world-paca" role="img" aria-label="Opaca"><i></i></div>
    <button class="meadow-secret" id="meadow-secret" style="${ground(scene.secret)}" aria-label="Look among the flowers" title="Look closely" ${api.has('treasure:'+scene.keepsake)?'hidden':''}>✧</button>
   </div>
  </div>
  <div class="immersive-top"><div class="immersive-title"><p>COURTNEY KO’S LITTLE WORLD</p><h1>${scene.name}</h1><span>${scene.subtitle}</span></div><div class="immersive-actions"><a href="#village-world">Village walk</a><button id="scene-atlas">Atlas</button></div></div>
  <div class="immersive-bottom"><div class="scene-status"><b id="world-where">${scene.area}</b><span id="world-help">Tap a path to walk · Tap a door to visit</span></div><div class="scene-nav"><button id="world-prev" aria-label="Previous place">‹</button><button id="world-next" aria-label="Next place">›</button><button id="world-enter">Enter</button><button id="world-pet" aria-label="Pet Opaca">♡</button><button id="world-feed" aria-label="Feed Opaca">Feed</button></div><div class="scene-tools"><button id="world-overview">Overview</button><button id="world-home" aria-label="Follow Opaca">Follow Opaca</button><button id="world-light" aria-label="Change time of day">${light}</button></div></div>
  <div class="immersive-links"><a href="https://courtneyko.com/paca-village/" target="_blank" rel="noopener noreferrer">Original village</a><span> · </span><a href="#apps">All mini-apps</a><span> · </span><a href="../">Courtney’s portfolio</a></div>
 </section>`
 root.innerHTML=inside?villagePage():explorePage()
 const field=$('#world-spread'),plane=$('#immersive-plane'),paca=$('#world-paca'),abort=new AbortController()
 const picnic=api.picnic({
  area:inside?'map':'meadow',position:inside?undefined:ground,
  points:inside?[[345,661],[660,645],[940,614],[586,492],[273,429],[511,316],[350,220],[796,367],[939,216],[1150,416]]:[[397,580],[491,573],[609,484],[780,366],[973,273],[728,612]],
  go:point=>{if(!skipClick)walk(point)}
 })
 const on=(el,e,f)=>el.addEventListener(e,f,{signal:abort.signal})
 function measure(){
  const r=field.getBoundingClientRect(),initial=W===1
  if(!r.width||!r.height)return
  W=r.width;H=r.height;base=Math.max(W/1200,H/800)
  if(initial){
   zoom=walkingZoom(W,true);following=true
   target=walkingFocus(pos,W,true)
   if(phone.matches){select(9);target=[469,540];following=false;zoom=1}
  }else if(overview){zoom=Math.min(W/1200,H/800)/base;target=[600,400]}
  else if(following){zoom=walkingZoom(W,inside);target=walkingFocus(pos,W,inside)}
  worldScale=base*zoom;renderCamera(true);nearbySigns()
  if(active<0&&phone.matches)select(9)
  if(active>=0)describe(places[active])
  plane.style.setProperty('--map-sign',Math.min(31,16/worldScale)+'px')
 }
 function describe(p){
  $('#world-help').textContent=phone.matches?p.note:'Tap a path to walk · Tap a door to visit'
 }
 function renderCamera(immediate=false){
   const desired=base*zoom
   if(immediate){worldScale=desired;center=target.slice()}else{worldScale+=(desired-worldScale)*.12;center[0]+=(target[0]-center[0])*.16;center[1]+=(target[1]-center[1])*.16}
   picnic.size(worldScale)
   const {x,y}=cameraLayout(W,H,worldScale/base,center)
   plane.style.transform=`translate3d(${x}px,${y}px,0) scale(${worldScale})`
   const fx=reduced||overview?0:clamp((target[0]-center[0])*.045,-8,8),fy=reduced||overview?0:clamp((target[1]-center[1])*.03,-5,5)
   plane.style.setProperty('--foreground-x',fx+'px');plane.style.setProperty('--foreground-y',fy+'px')
   return {x,y}
 }
 function nearbySigns(){if(!inside)return;places.forEach((p,i)=>{const b=root.querySelector('[data-place="'+p.id+'"]');b?.classList.toggle('nearby',dist(pos,p.foot)<(W<760?185:230)||i===active)})}
 function viewWalk(){if(!inside)return;overview=false;plane.dataset.view='walk';following=true;zoom=walkingZoom(W,inside);target=walkingFocus(pos,W,inside);$('#world-overview').setAttribute('aria-pressed','false')}
 function place(p){pos=p.slice();picnic.move(pos);paca.style.cssText=ground(p)+';--face:'+(paca.dataset.face??'1')+';--paca-size:'+(3.4+(p[1]/800)*2.6)+'%';if(following)target=walkingFocus(pos,W,inside);nearbySigns()}
 function stop(){path=[];keys.clear();afterWalk=null;walking=false;paca.classList.remove('moving')}
 function walk(dest,done){stop();if(!inside&&!done)select(-1);viewWalk();path=network.routePoints(pos,dest);afterWalk=done;if(reduced){path.forEach(place);path=[];following=false;if(inside)renderCamera(true);done?.();return}walking=true;paca.classList.add('moving')}
 function select(i){
  active=inside?(i+places.length)%places.length:i
  const p=places[active]
  root.querySelectorAll('[data-place]').forEach(b=>b.classList.toggle('selected',b.dataset.place===p?.id))
  if(inside){$('#world-where').textContent=p.name;describe(p)}
  return p
 }
 function choose(i,open=false,source){
  const p=select(i)
  if(inside&&open){stop();api.launch(p.id,source);return}
  walk(p.foot,()=>{
   if(open)location.hash=p.id==='village'?'village-world':p.id
   else if(!phone.matches)$('#world-help').textContent='You’re here · Enter when ready'
  })
 }
 function atlas(){
  stop()
  if(phone.matches){
   const src=light==='night'?'village/'+(inside?'village':'world')+'-night.webp':scene.image
   const pins=places.map((p,i)=>`<button data-atlas="${i}" aria-label="Visit ${p.name}" style="${ground([p.x,p.y-p.h*3.5])}"><span>${i+1}</span></button>`).join('')
   const rows=places.map((p,i)=>`<button data-atlas="${i}"><i>${i+1}</i><span>${p.name}<small>${p.note}</small></span>${api.icon('right')}</button>`).join('')
   panel(inside?'Village map':'Pacaverse map','Choose a destination',`<div class="pocket-map"><img alt="" src="assets/${src}" width="1200" height="800">${pins}</div><div class="pocket-list">${rows}</div><button class="pocket-follow">${api.icon('locate')} Find Opaca</button>`)
   api.inner.querySelector('.pocket-follow').onclick=()=>{api.close();$('#world-home').click()}
  }else panel(scene.name,'Choose a destination',`<div class="atlas-journeys">${places.map((p,i)=>'<button data-atlas="'+i+'"><b>'+p.name+'</b><small>'+p.note+'</small></button>').join('')}</div>${inside?'<p><a href="#village-world">Village walk</a> · <a href="#world">Back to Pacaverse</a> · <a href="https://courtneyko.com/paca-village/" target="_blank" rel="noopener noreferrer">Original village</a></p>':''}`)
 api.inner.querySelectorAll('[data-atlas]').forEach(b=>b.onclick=()=>{api.close();choose(+b.dataset.atlas,true)})}
 function manual(dt){
  let dx=0,dy=0;keys.forEach(k=>{dx+=dirs[k][0];dy+=dirs[k][1]});const mag=Math.hypot(dx,dy);if(!mag)return
  const p=[pos[0]+dx/mag*dt*240,pos[1]+dy/mag*dt*240],q=network.project(p).q
  if(Math.abs(dx)>.1)paca.dataset.face=dx<0?-1:1
  place(q);paca.classList.add('moving')
  let n=places.findIndex(p=>dist(p.foot,pos)<58);if((!inside||n>=0)&&n!==active)select(n)
 }
 function frame(now){
  if(leaving)return;const dt=clamp((now-tickLast)/1000,0,.075);tickLast=now
  if(api.modal.open&&(walking||keys.size))stop()
  if(!api.modal.open&&keys.size)manual(dt)
  else if(path.length){
   let d=dt*(phone.matches?545:inside?300:380)
   while(path.length&&d>0){const p=path[0],l=dist(pos,p);if(Math.abs(p[0]-pos[0])>1)paca.dataset.face=p[0]<pos[0]?-1:1
      if(l<=d){place(p);path.shift();d-=l}else{place([pos[0]+(p[0]-pos[0])*d/l,pos[1]+(p[1]-pos[1])*d/l]);d=0}}
   if(!path.length){walking=false;paca.classList.remove('moving');const cb=afterWalk;afterWalk=null;cb?.()}
  }
  if(leaving)return
  if(inside)renderCamera(reduced)
  raf=requestAnimationFrame(frame)
 }
 place(pos)
 let obs
 if(inside){obs=new ResizeObserver(measure);obs.observe(field);measure()}
 raf=requestAnimationFrame(frame)
 root.querySelectorAll('[data-place]').forEach((b,i)=>on(b,'click',e=>{
  if(skipClick){e.preventDefault();return}
  choose(inside?i:+b.dataset.index,true,b)
 }))
 on($('#world-pet'),'click',()=>{notice('Opaca feels loved ♡');paca.classList.remove('loved');requestAnimationFrame(()=>paca.classList.add('loved'))})
 on($('#world-feed'),'click',picnic.feed)
 on($('#meadow-secret'),'click',()=>{earn('treasure:'+scene.keepsake);notice('A little treasure among the flowers · keepsake collected!');$('#meadow-secret').hidden=true})
 on($('#world-light'),'click',()=>{const choices=['day','dusk','night'];light=choices[(choices.indexOf(light)+1)%3];plane.dataset.light=light;api.save('pv-world-light',light);$('#world-light').textContent=light;earn('sky:'+((light==='night')?'night':'spring'))})
 if(inside){
  on($('#scene-atlas'),'click',atlas)
  on($('#world-prev'),'click',()=>choose(active<0?places.length-1:active-1));on($('#world-next'),'click',()=>choose(active+1));on($('#world-enter'),'click',()=>choose(Math.max(active,0),true))
  on($('#world-home'),'click',()=>{stop();viewWalk();field.focus({preventScroll:true})})
  on($('#world-overview'),'click',()=>{stop();overview=true;plane.dataset.view='overview';following=false;zoom=Math.min(W/1200,H/800)/base;target=[600,400];$('#world-overview').setAttribute('aria-pressed','true');if(reduced)renderCamera(true);field.focus({preventScroll:true})})
  on(field,'pointerdown',e=>{
   if(e.button!==0||!e.isPrimary)return
   const rect=plane.getBoundingClientRect(),frame=field.getBoundingClientRect()
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,origin:[(frame.left+W/2-rect.left)/worldScale,(frame.top+H/2-rect.top)/worldScale],moved:false}
  })
  on(field,'pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)>7){drag.moved=true;stop();following=false;field.setPointerCapture(drag.id)}if(drag.moved){target=[clamp(drag.origin[0]-dx/worldScale,0,1200),clamp(drag.origin[1]-dy/worldScale,0,800)];renderCamera(true)}})
  on(window,'pointerup',e=>{if(drag&&drag.id===e.pointerId){skipClick=drag.moved;drag=null;if(skipClick)setTimeout(()=>{skipClick=false},0)}})
  on(field,'pointercancel',()=>{drag=null;skipClick=false})
 }
 on(field,'click',e=>{if(skipClick||e.target.closest('button,a'))return;const r=plane.getBoundingClientRect(),p=[(e.clientX-r.left)/r.width*1200,(e.clientY-r.top)/r.height*800];walk(p)})
 on(window,'keydown',e=>{if(api.modal.open||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('button,a,input,textarea,select'))return;const k=e.key.toLowerCase();if(Object.hasOwn(dirs,k)){e.preventDefault();if(!keys.size){stop();viewWalk()}keys.add(k)}else if(k==='enter'&&(inside||active>=0)){e.preventDefault();choose(Math.max(active,0),true)}else if(k==='escape')stop()})
 on(window,'keyup',e=>{if(keys.delete(e.key.toLowerCase())&&!keys.size)paca.classList.remove('moving')})
 on(window,'blur',()=>{keys.clear();if(!walking)paca.classList.remove('moving')})
 return {dispose(){leaving=true;cancelAnimationFrame(raf);obs?.disconnect();abort.abort()}}
}
