import {artStyle} from './trail.js'

// Shared map-space coordinates keep the 3D town and the interactive path graph aligned.
const lanes=[
 // The harbour loop, a winding cottage lane and a short climb to the teahouse.
 [[245,284],[300,312],[360,347],[430,392],[510,412],[593,432],[669,475],[730,550]],
 [[360,347],[347,260],[359,217],[438,207],[553,241],[640,272]],
 [[245,284],[180,340],[167,413],[177,506],[217,561],[317,588],[431,585],[560,570],[730,550]],
 // Meadow's park-side loop connects four more homes to the central square.
 [[730,550],[793,589],[861,581],[939,532],[1060,557],[1165,562],[1260,518],[1320,459],[1335,380],[1290,310],[1223,271],[1170,265]],
 [[1170,265],[1090,281],[1005,314],[920,326],[849,305],[764,353],[733,425],[730,550]],
 // The lower orchard and makers' meandering lane, with a studio spur.
 [[730,550],[665,632],[598,708],[515,740],[443,793],[353,818],[225,830]],
 [[225,830],[310,900],[436,931],[548,940],[590,963],[707,899],[850,835],[955,854],[1040,880],[1130,901],[1200,890]],
 [[730,550],[766,645],[817,738],[850,835]],
 [[1200,890],[1300,855],[1360,800],[1370,710],[1335,628],[1260,518]]
]
const nodes=[],adj=[],byPoint=new Map()
const add=p=>{const key=p.join(',');if(byPoint.has(key))return byPoint.get(key);adj.push([]);nodes.push(p);byPoint.set(key,nodes.length-1);return nodes.length-1}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const connect=(a,b)=>{if(a!==b&&!adj[a].includes(b)){adj[a].push(b);adj[b].push(a)}}
lanes.forEach(row=>row.forEach((p,i)=>{const n=add(p);if(i)connect(add(row[i-1]),n)}))
function project(p){
 let best={d:Infinity}
 nodes.forEach((a,i)=>adj[i].forEach(j=>{
  if(i>j)return
  const b=nodes[j],x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)))
  const q=[a[0]+x*t,a[1]+y*t],d=dist(q,p)
  if(d<best.d)best={d,q,i,j}
 }))
 return best
}
function walkPath(from,to){
 const start=project(from),end=project(to)
 if(start.i===end.i&&start.j===end.j)return [start.q,end.q]
 const cost=nodes.map(()=>Infinity),prev=[],todo=new Set(nodes.keys())
 for(const i of [start.i,start.j])cost[i]=dist(start.q,nodes[i])
 while(todo.size){
  const n=[...todo].reduce((a,b)=>cost[a]<=cost[b]?a:b)
  todo.delete(n)
  for(const k of adj[n]){
   const val=cost[n]+dist(nodes[n],nodes[k])
   if(val<cost[k]){cost[k]=val;prev[k]=n}
  }
 }
 const total=i=>cost[i]+dist(end.q,nodes[i])
 let k=total(end.i)<total(end.j)?end.i:end.j,path=[end.q]
 while(k!=null){path.unshift(nodes[k]);k=prev[k]}
 return [start.q,...path]
}
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
const seasons=['spring','summer','autumn','winter'],times=['day','dusk','night']
const title=s=>s[0].toUpperCase()+s.slice(1)
const dirs={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]}
let lastPosition=[730,550]
export function town(root,api){
 const {icon,houses,treasures,modal,notice,score,earn,has,save,read,close,districts}=api
 const $=s=>root.querySelector(s),pct=(a,b)=>a/b*100+'%',place=(x,y)=>'left:'+pct(x,1536)+';top:'+pct(y,1024)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const choices=['auto',...times]
 let season=read('pv-season'),mode=read('pv-light','auto'),motion=read('pv-motion',!reduce)
 if(!seasons.includes(season))season=seasons[Math.floor((new Date().getMonth()+10)%12/3)]
 if(!choices.includes(mode))mode='auto'
 const small=()=>matchMedia('(max-width:860px)').matches
 const help=()=>small()?'Tap a building to visit. Drag to explore.':'Click a building to enter or use the arrow keys to walk.'
 const use=fn=>{const b=new AbortController();fn(b.signal);return b}
 root.innerHTML=`<section id="town" aria-label="Paca Village">
  <div id="stage" tabindex="0" aria-label="Village map. Use arrow keys to walk, Enter by a door, or Tab through the buildings.">
  <div id="world"><img class="land town-fallback" draggable="false" alt="Watercolor trails through three village neighborhoods." src="assets/watercolor-paths.svg">
  ${houses.map(h=>api.door(h.id,`data-id="${h.id}" aria-label="Enter ${h.title}" class="building" data-district="${h.district}" style="${place(h.x-105,h.y-152)};width:13.67%;height:15.2%"`,`<i class="painted-house" style="${artStyle(h.id)}"></i><span><i></i>${h.title}</span>`)).join('')}
  ${treasures.map(([id,name,x,y],i)=>`<button class="treasure" style="${place(x,y)};animation-delay:${i*.6}s" data-id="${id}" title="Look closer" aria-label="Collect ${name}">${icon('star')}</button>`).join('')}
  ${districts.map(d=>'<div class="world-district" style="'+place(d.center[0],d.center[1]+23)+';--district:'+d.color+'"><span>'+d.name+'</span></div>').join('')}
  <button class="world-gate" style="${place(107,106)}" data-gate="museum" aria-label="Travel to the AI Valley Museum"><span class="gate-symbol">♧</span><span>AI Valley Museum</span></button>
  <button class="world-gate" style="${place(1404,120)}" data-gate="timeline" aria-label="Travel to the Time Machine"><span class="gate-symbol">◷</span><span>Time Machine</span></button>
  <button class="world-gate" style="${place(590,965)}" data-gate="studio" aria-label="Travel to Maker’s Studio"><span class="gate-symbol">✎</span><span>Maker’s Studio</span></button>
  <button class="world-origin" style="${place(770,494)}" aria-label="Read Panchita’s origin story" data-gate="origin">?</button>
  <div id="walker" aria-label="Panchita" role="img"><i></i></div></div></div>
  <canvas id="weather" aria-hidden="true"></canvas>
  <div id="world-guide">
    <span class="world-eyebrow">A LITTLE WALK</span>
    <h1>Take a walk.</h1>
    <p>Explore a cottage, find a keepsake or walk with Panchita.</p>
    <button id="start-explore">Explore village</button><a class="work-shortcut" href="#world">Back to the Pacaverse</a>
   </div>
   <div id="world-atlas"><div class="atlas-title"><span>YOU ARE HERE</span><strong id="district-name">Meadow Commons</strong></div>
    <button id="overview" aria-label="Open world atlas"><img src="assets/watercolor-paths.svg" alt=""><span id="map-dot"></span></button>
    <div id="district-buttons">${districts.map(d=>'<button data-region="'+d.id+'" style="--district:'+d.color+'"><i></i>'+d.name+'</button>').join('')}</div>
   </div>
  <button id="where" aria-haspopup="dialog" aria-label="Change season, weather and time"></button>
  <button id="enter" class="pv-btn" hidden></button>
 </section>
 <div id="town-tools"><div class="pv-controls"><button class="pv-ctl" id="directory">${icon('map')}<span>World atlas</span></button><button class="pv-ctl" id="fullmap" aria-label="Show whole village"><span>Overview</span></button><button class="round" id="help" aria-label="How to play">${icon('help')}</button></div>
 <span class="pv-help">${icon('pointer')}${help()}</span>
 <div class="pv-controls"><button class="pv-ctl" id="home" title="Find Panchita" aria-label="Find Panchita">${icon('locate')}<span class="extra">Find Panchita</span></button>
 <div class="pv-zoom"><button aria-label="Zoom out" id="out">${icon('minus')}</button><button aria-label="Zoom in" id="in">${icon('plus')}</button></div></div></div>`
 const stage=$('#stage'),world=$('#world'),walker=$('#walker'),ctx=$('#weather').getContext('2d')
 const world3d=null
 let pos=lastPosition.slice(),path=[],keys=new Set(),pending=null,near=null,zoom=1.0,W,H,w,h,ox=0,oy=0,drag=null,stay=false
 let dark='',clock=0,last=performance.now(),raf=0,particles=[],particleTime=0,hide=0,manual=false
 function view(x,y){
  ox=w<W?(W-w)/2:clamp(x,W-w,0);oy=h<H?(H-h)/2:clamp(y,H-h,0)
  world.style.transform=`translate3d(${ox}px,${oy}px,0)`
 }
 function center(p=pos){view(W/2-p[0]/1536*w,H/2-p[1]/1024*h)}
 function follow(){
  let x=pos[0]/1536*w+ox,y=pos[1]/1024*h+oy
  const mx=Math.min(140,W*.32),my=Math.min(148,H*.4)
  view(ox+clamp(x,mx,W-mx)-x,oy+clamp(y,my,H-my*.65)-y)
 }
 function resize(){
  W=stage.clientWidth;H=stage.clientHeight
  const min=small()?Math.min(1030,Math.max(820,H*1.43)):1070
  const baseWidth=small()?Math.max(min,W,H*1.5):Math.min(W,H*1.5)
  w=baseWidth*zoom;h=w/1.5
  world.style.width=w+'px';world.style.height=h+'px'
  const scale=Math.min(1.5,devicePixelRatio||1)
  ctx.canvas.width=W*scale;ctx.canvas.height=H*scale;ctx.scale(scale,scale)
  center();$('#in').disabled=zoom>=1.91;$('#out').disabled=zoom<=.71
 }
 const observe=new ResizeObserver(()=>zoomTo(zoom));observe.observe(stage);resize()
 function zoomTo(n){
  zoom=clamp(n,.7,1.92)
  const minZoom=small()?.85:1
  zoom=Math.max(minZoom,zoom);resize();$('#out').disabled=zoom<=minZoom+.01
 }
 zoomTo(zoom)
 $('#in').onclick=()=>zoomTo(zoom+.23);$('#out').onclick=()=>zoomTo(zoom-.23)
 $('#fullmap').onclick=()=>{stay=true;zoomTo(small()?.85:1);view((W-w)/2,(H-h)/2);dismiss()}
 $('#home').onclick=()=>{stay=false;zoomTo(1.31);center();stage.focus({preventScroll:true})}
 const endOf=h=>[h.x,h.y+40]
 function arrived(){
  walker.classList.remove('walk')
  world3d?.move(...pos,facing,false)
  if(pending){let cb=pending;pending=null;cb()}
 }
 function stop(){
  pending=null;keys.clear();path=[];walker.classList.remove('walk')
  root.querySelector('.chosen')?.classList.remove('chosen')
 }
 function walk(to,done){
  stop();stay=false;path=walkPath(pos,to);pending=done
  if(reduce||!motion){pos=path.at(-1);path=[];move();center();arrived()}
  else walker.classList.add('walk')
 }
 function visit(id){
  const h=houses.find(h=>h.id===id);if(!h)return
  walk(endOf(h),()=>{manual=false;$('#enter').hidden=true;api.enter(h)})
  $('.building[data-id="'+h.id+'"]').classList.add('chosen')
 }
 function find(n){
  const [k,name,x,y]=n
  walk([x,y],()=>{
   if(has('treasure:'+k))return
   earn('treasure:'+k)
   const total=treasures.filter(t=>has('treasure:'+t[0])).length
   notice(`${name} · ${total} of 6 keepsakes${total===6?' · Treasure hunter!':''}`)
  })
 }
 function move(){
  const region=[...districts].sort((a,b)=>dist(a.center,pos)-dist(b.center,pos))[0]
  world.dataset.district=region.id
  $('#district-name').textContent=region.name
  $('#map-dot').style.cssText=place(...pos)
  root.querySelectorAll('[data-region]').forEach(b=>b.setAttribute('aria-current',b.dataset.region===region.id?'location':'false'))
  walker.style.cssText=place(...pos)+';--dir:'+facing
  world3d?.move(...pos,facing,!!(path.length||keys.size))
  lastPosition=pos.slice()
  const veryClose=houses.find(b=>dist(endOf(b),pos)<90)
  if(veryClose!==near){near=veryClose;if(near)$('#enter').textContent='Enter '+near.title}
  $('#enter').hidden=!(near&&manual)
  if(!stay)follow()
 }
 let facing=1;move()
 function launch(id,source){stop();api.launch(id,source)}
 $('#enter').onclick=()=>{if(near)launch(near.id)}
 function walkKeys(dt){
  let dx=0,dy=0
  keys.forEach(k=>{dx+=dirs[k][0];dy+=dirs[k][1]})
  const mag=Math.hypot(dx,dy)
  if(mag===0)return
  const d=Math.min(dt,.055)*300/mag
  if(dx)facing=Math.sign(dx)
  // Keep the feet on land, outside the storefronts.
  const valid=(x,y)=>x>13&&x<1521&&y>160&&y<1010&&project([x,y]).d<46&&!houses.some(h=>Math.abs(x-h.x)<112&&y<h.y-6&&y>h.y-162)
  if(valid(pos[0]+dx*d,pos[1]))pos[0]+=dx*d
  if(valid(pos[0],pos[1]+dy*d))pos[1]+=dy*d
  move()
 }
 function dismiss(){if(small())$('.pv-help').style.display='none';$('#world-guide').classList.add('departed');save('pv-intro-seen',true)}
 const bindings=use(signal=>{
  const on=(el,event,cb)=>el.addEventListener(event,cb,{signal})
  on(window,'keydown',e=>{
   if(modal.open||e.metaKey||e.altKey||e.ctrlKey)return
   const k=e.key.toLowerCase()
   if(Object.hasOwn(dirs,k)){
    e.preventDefault();if(!keys.size)stop();keys.add(k)
    stage.focus({preventScroll:true});stay=false;manual=true;dismiss();walker.classList.add('walk')
   }else if(e.key==='Enter'&&near&&e.target===stage){e.preventDefault();launch(near.id)}
   else if(e.key==='Escape')stop()
  })
  on(window,'keyup',e=>{if(keys.delete(e.key.toLowerCase())&&!keys.size){walker.classList.remove('walk');world3d?.move(...pos,facing,false)}})
  on(window,'blur',()=>{keys.clear();if(!path.length)walker.classList.remove('walk')})
  on(modal,'close',()=>{$('.chosen')?.classList.remove('chosen')})
  on(stage,'pointerdown',e=>{
   if(e.button!==0)return
   drag={x:e.clientX,y:e.clientY,ox,oy,id:e.pointerId,moved:false}
  })
  on(stage,'pointermove',e=>{
   if(!drag||e.pointerId!==drag.id||e.buttons===0)return
   const x=e.clientX-drag.x,y=e.clientY-drag.y
   if(Math.hypot(x,y)>7){drag.moved=true;stage.setPointerCapture(e.pointerId);dismiss();stay=true;stop()}
   if(drag.moved)view(drag.ox+x,drag.oy+y)
  })
  on(window,'pointerup',e=>{if(drag&&drag.id===e.pointerId){if(!drag.moved)drag=null;else drag.id=-1}})
  on(stage,'pointercancel',()=>{drag=null})
  on(stage,'focusin',e=>{
   if(!e.target.matches(':is(button,a):focus-visible'))return
   const el=e.target
   center([(el.offsetLeft+el.offsetWidth/2)/w*1536,(el.offsetTop+el.offsetHeight/2)/h*1024])
   stage.scrollTop=0;stage.scrollLeft=0
  })
  on(stage,'scroll',()=>{stage.scrollTop=stage.scrollLeft=0})
  on(stage,'click',e=>{
   if(drag?.moved&&e.detail){drag=null;e.preventDefault();return}
   drag=null;dismiss()
   const obj=e.target.closest('button,a')
   if(obj){
    if(obj.classList.contains('building'))launch(obj.dataset.id,obj)
    else if(obj.dataset.gate==='origin')showOrigin()
    else if(obj.dataset.gate)location.hash=obj.dataset.gate
    else if(obj.classList.contains('treasure'))find(treasures.find(t=>t[0]===obj.dataset.id))
    return
   }
   const r=world.getBoundingClientRect();manual=true
   walk([(e.clientX-r.left)*1536/r.width,(e.clientY-r.top)*1024/r.height],null)
  })
 })
 function showOrigin(){
  stop()
  api.panel('The alpaca who started it all','Panchita’s fountain','<div class="origin-story"><img src="assets/jr-panchita.webp" alt="Panchita"><div><h3>From Peru to the Bay</h3><p>Courtney met a little alpaca named Panchita in Peru. Panchita inspired the playful characters, illustrated portfolio and apps throughout this world.</p><p>Every stop is a project, an experience or a little curiosity turned into something you can explore.</p></div></div><div class="atlas-journeys"><a href="#museum"><b>AI Valley Museum</b><small>Explore the community work</small></a><a href="#timeline"><b>Time Machine</b><small>Trace the personal story</small></a><a href="#studio"><b>Maker’s Studio</b><small>See behind the scenes</small></a></div>')
  api.inner.querySelectorAll('a').forEach(a=>a.onclick=()=>close())
 }
 function openAtlas(){
  stop();dismiss()
  api.panel('The World Atlas','Three neighborhoods · one winding village',`<div class="atlas-intro"><p>Explore Courtney’s apps by neighborhood, or step into her work and life beyond the village.</p><div class="atlas-journeys"><a href="#museum"><b>AI Valley Museum</b><small>Events, people &amp; projects</small></a><a href="#timeline"><b>Time Machine</b><small>Follow Courtney’s journey</small></a><a href="#studio"><b>Maker’s Studio</b><small>How the projects are built</small></a></div></div>${districts.map(d=>'<section class="atlas-group" style="--district:'+d.color+'"><h3>'+d.name+'</h3><p>'+d.story+'</p><div class="pv-places">'+houses.filter(h=>h.district===d.id).map(h=>'<button data-id="'+h.id+'"><i style="'+api.crop(h.x,h.y)+'"></i><span>'+h.title+'<small>'+(has('demo:'+h.id)?'Stamp collected':h.desc)+'</small></span></button>').join('')+'</div></section>').join('')}`)
  api.inner.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{close();launch(b.dataset.id)})
  api.inner.querySelectorAll('.atlas-journeys a').forEach(a=>a.onclick=()=>close())
 }
 $('#directory').onclick=openAtlas
 $('#overview').onclick=openAtlas
 $('#start-explore').onclick=()=>{root.querySelector('#world-guide').classList.add('departed');save('pv-intro-seen',true);stage.focus({preventScroll:true})}
 if(read('pv-intro-seen',false))$('#world-guide').classList.add('departed')
 root.querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>{const d=districts.find(d=>d.id===b.dataset.region);$('#world-guide').classList.add('departed');walk(d.center,()=>center(d.center))})
 $('#help').onclick=()=>{
  stop()
  api.panel('A walk with Panchita','How to play',`<p>Tap the path to walk, or tap any shop to go inside. Use the atlas to travel between neighborhoods, and the three green signposts to discover Courtney’s work and story. Use the arrow keys or WASD to roam freely. Press Enter near a doorway.</p><p>Drag the village to look around. The crosshair brings Panchita back into view. The directory can take you straight to a shop.</p><p>Try a mini app to earn its stamp. Look for six tiny gold glints in the scenery and tap them to find keepsakes. Your passport holds clues and saves your discoveries.</p><p>Tap the season to change the weather, switch to night or pause motion. A village day lasts four minutes.</p><a href="../">Courtney’s portfolio</a>`)
 }
 const weather={spring:'Cherry blossoms',summer:'Drifting fireflies',autumn:'Falling leaves',winter:'Light snow'}
 function updateSky(force=false){
  const t=mode==='auto'?(clock<138?'day':clock<166?'dusk':clock<224?'night':'dusk'):mode
  if(t===dark&&!force)return
  dark=t;world.dataset.time=t;world.dataset.season=season
  world3d?.setSky(t,season)
  $('#where').innerHTML=icon(t)+title(season)+'<i></i><b>'+title(t)+'</b>'+icon('down')
  earn('sky:'+season);if(t==='night')earn('sky:night')
 }
 function settings(){
  stop()
  const choose=(a,v,k)=>`<div class="pv-choice">${a.map(q=>`<button data-${k}="${q}" aria-pressed="${q===v}">${title(q)}</button>`).join('')}</div>`
  api.panel('Village weather','By the bay',`<h3>Season</h3>${choose(seasons,season,'season')}<p style="margin:10px 0 0">${weather[season]}</p><h3>Time of day</h3>${choose(choices,mode,'mode')}<p class="pv-fine" style="margin:10px 0">Auto cycles from day to night every four minutes.</p><div class="pv-inline"><button id="motionChoice">${motion?'Pause weather and clock':'Resume weather and clock'}</button></div>`,'<span>Settings saved on this device</span><button class="pv-btn">Done</button>')
  api.inner.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   if(b.dataset.season){season=b.dataset.season;save('pv-season',season)}
   else if(b.dataset.mode){mode=b.dataset.mode;save('pv-light',mode);clock=0}
   else{motion=!motion;save('pv-motion',motion);ctx.clearRect(0,0,W,H);walker.classList.toggle('still',!motion)}
   updateSky(true);settings()
   api.inner.querySelector(b.dataset.mode?'[data-mode="'+mode+'"]':b.dataset.season?'[data-season="'+season+'"]':'#motionChoice').focus({preventScroll:true})
  })
  api.base.querySelector('button').onclick=close
 }
 $('#where').onclick=settings
 updateSky();walker.classList.toggle('still',!motion)
 particles=Array.from({length:74},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28])
 function paint(dt){
  ctx.clearRect(0,0,W,H)
  const summer=season==='summer',snow=season==='winter'
  for(const p of particles){
   const f=p[2];p[3]+=dt*(.5+f);p[0]=(p[0]+dt*(Math.sin(p[3])*.018+(snow?.005:.016))+1)%1;p[1]=(1+p[1]+dt*(.04+.053*f)*(summer?-.24:1))%1
   if(summer&&f<.47)continue
   const x=p[0]*W,y=p[1]*H
   ctx.globalAlpha=summer?.53+.4*Math.cos(p[3]):.43+.5*f
   ctx.fillStyle=summer?'#fff48b':snow?'#fff':season==='spring'?'#ffc4d5':(f<.5?'#b6450c':'#f29227')
   ctx.beginPath()
   if(summer||snow)ctx.arc(x,y,1+1.7*f,0,Math.PI*2)
   else ctx.ellipse(x,y,1.8+f*2.3,1.3+f,p[3]*3,0,Math.PI*2)
   ctx.fill()
  }
 }
 function tick(now){
  const dt=Math.min((now-last)/1000,.15);last=now
  if(modal.open&&keys.size){keys.clear();walker.classList.remove('walk')}
  if(!modal.open&&!document.hidden){
   if(motion){clock=(clock+dt)%240;updateSky();particleTime+=dt;if(particleTime>.032){paint(particleTime);particleTime=0}}
   if(keys.size)walkKeys(dt)
   else if(path.length){
    let step=dt*680
    while(path.length&&step>0){
     const dest=path[0],len=dist(pos,dest)
     if(Math.abs(dest[0]-pos[0])>1)facing=Math.sign(dest[0]-pos[0])
     if(len<=step){pos=path.shift().slice();step-=len}
     else{pos=[pos[0]+(dest[0]-pos[0])*step/len,pos[1]+(dest[1]-pos[1])*step/len];step=0}
    }
    move();if(!path.length)arrived()
   }
  }
  raf=requestAnimationFrame(tick)
 }
 raf=requestAnimationFrame(tick);hide=setTimeout(()=>{if(small())$('.pv-help').style.display='none'},6000)
 return {visit,dispose(){cancelAnimationFrame(raf);bindings.abort();observe.disconnect();clearTimeout(hide);world3d?.dispose()}}
}
