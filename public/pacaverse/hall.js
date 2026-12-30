import {openExhibit} from './exhibits.js?v=valley-first'

// Coordinates are relative to the hall painting, shared by day and night.
const rooms = [
  ['love',12,'Build What You Love','Make a bouquet',['bouquet']],
  ['brunch',31,'Founder Brunch','Pull up a chair',['teacup']],
  ['dogs',50,'Dogathon','Meet a rescue dog',['foster','adopt','alert']],
  ['commerce',69,'Commerce Gallery','Try the winning projects',['frame']],
  ['berlin',88,'Berlin Cinema','Start the projector',['reel']]
]
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export function hall(root,api){
 const {keeps,icon}=api
 const route=location.hash.split('/')[1]
 const hasRoom=rooms.some(r=>r[0]===route)
 const prev=api.read('pacaverse.hall.stop','dogs')
 let index=Math.max(0, rooms.findIndex(r=>r[0]===(hasRoom?route:prev)))
 let night=route==='night'||(route!=='day'&&api.read('pacaverse.hall.night')===true)
 const abort=new AbortController()
 const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:abort.signal})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const stars=Array.from({length:32},(_,i)=>`<i style="left:${(i*33.71)%98}%;top:${(i*17.1)%70+10}%;--lag:-${i*.61}s"></i>`).join('')
 root.innerHTML=`<section class="hall" aria-label="Walk through the AI Valley Museum">
  <div class="hall-port">
   <div class="hall-plane">
    <img src="assets/hall.webp" draggable="false" alt="A sunlit glass rotunda with five arches around a compass rose.">
    <img src="assets/night.webp" class="hall-evening" draggable="false" alt="">
    <div class="hall-specks" aria-hidden="true">${stars}</div>
    ${rooms.map(([id,x,name,action],i)=>`<button type="button" class="hall-door" data-room="${id}" style="left:${x}%" aria-label="Enter ${name}. ${action}" aria-haspopup="dialog"><span>${name}<b aria-hidden="true">✓</b></span></button>`).join('')}
    <div class="hall-track" aria-hidden="true"></div>
    <button type="button" class="hall-paca" aria-label="Dress Opaca and see your souvenirs" aria-haspopup="dialog"><span></span></button>
    <button type="button" class="hall-fly" aria-label="Catch the glowing firefly">${keeps.icon('firefly')}</button>
   </div>
  </div>
  <header class="hall-head">
   <button class="hall-light" type="button"></button>
   <h1>AI Valley <em>Museum</em></h1>
   <button class="hall-shelf" type="button" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="4"/><path d="M8 7V5Q8 3 10 3H14Q16 3 16 5V7M2 12h20M7 7v14M17 7v14"/><path d="M11 11h2v3h-2z"/></svg><span>Souvenirs</span> <b></b></button>
  </header>
  <nav class="hall-dock" aria-label="Museum controls">
   <button type="button" class="hall-prev" aria-label="Walk to previous exhibit">${icon('left')}</button>
   <div class="hall-target" aria-live="polite"><small></small><strong></strong></div>
   <button type="button" class="hall-enter" aria-haspopup="dialog">Enter ${icon('right')}</button>
   <button type="button" class="hall-next" aria-label="Walk to next exhibit">${icon('right')}</button>
  </nav>
  <div class="hall-help"><button type="button" class="hall-guide" aria-label="Guide">${icon('map')}<span>Guide</span></button><span class="hall-tip"></span><button type="button" class="hall-vault">${icon('star')}<span></span></button></div>
 </section>`
 const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
 const page=q('.hall'),view=q('.hall-port'),plane=q('.hall-plane'),paca=q('.hall-paca'),doors=all('.hall-door')
 let x=rooms[index][1],y=hasRoom?68:78,viewW=1,viewH=1,w=1,h=1,offset=0,frame=0,disposeRoom=null,walking=false
 let drag=null,ignore=false
 const collected=r=>r[4].some(id=>keeps.has(id))
 function refresh(){
   q('.hall-shelf b').textContent=keeps.count()+'/16'
   q('.hall-shelf').setAttribute('aria-label','Souvenirs, '+keeps.count()+' of 16')
   q('.hall-paca>span').innerHTML=keeps.avatar(keeps.outfit())
   doors.forEach((b,i)=>{b.classList.toggle('found',collected(rooms[i]))})
   page.classList.toggle('unlocked',keeps.nightReady())
   q('.hall-vault span').textContent=keeps.nightReady()?'Secret room':'Secret room · '+rooms.filter(collected).length+'/5'
   q('.hall-vault').setAttribute('aria-label',q('.hall-vault span').textContent)
   q('.hall-fly').hidden=!night||keeps.has('firefly')
   q('.hall-tip').textContent=night&&!keeps.has('firefly')?'Catch the firefly above the puppy':w>viewW+16?'Swipe to explore · Tap a doorway':'Tap the floor to walk or a doorway to visit'
 }
 function lighting(){
   page.classList.toggle('after-dark',night)
   q('.hall-plane>img').alt=(night?'A moonlit':'A sunlit')+' glass rotunda with five arches around a compass rose.'
   api.save('pacaverse.hall.night',night)
   q('.hall-light').innerHTML=icon(night?'day':'night')+'<span>'+(night?'Daylight':'After dark')+'</span>'
   q('.hall-light').setAttribute('aria-label',night?'Switch to daylight':'Explore after dark')
   refresh()
 }
 const hallHash=()=>night?'#museum/night':'#museum'
 function update(i){
   index=(i+rooms.length)%rooms.length
   const [id,,name,action]=rooms[index]
   api.save('pacaverse.hall.stop',id)
   q('.hall-target strong').textContent=name
   q('.hall-target small').textContent=action
   doors.forEach((b,j)=>b.classList.toggle('near',j===index))
 }
 function pan(n){
   offset=clamp(n,viewW-w,0)
   // Let a doorway peek in at the edge without showing a clipped fragment of its label.
   doors.forEach((button,i)=>{
     const cx=offset+w*rooms[i][1]/100, margin=w*.071
     button.classList.toggle('clipped',cx<margin||cx>viewW-margin)
   })
   plane.style.transform='translate3d('+offset+'px,'+Math.round((viewH-h)*.48)+'px,0)'
 }
 function follow(){
   pan((viewW-w*x/50)/2)
 }
 let floorLimit=83
 function place(track=true){
   const feet=Math.min(y,floorLimit)
   paca.style.left=x+'%';paca.style.top=feet+'%'
   paca.style.setProperty('--perspective',.8+(feet-60)*.011)
   if(track)follow()
 }
 function size(){
   viewW=view.clientWidth;viewH=view.clientHeight
   w=Math.max(viewW,viewH*1.62,850)
   h=Math.max(viewH,Math.min(w*.563,viewH*1.13))
   plane.style.width=w+'px';plane.style.height=h+'px'
   plane.style.setProperty('--buddy',Math.min(h*.205,w*.132,196)+'px')
   place()
   refresh()
 }
 function reserveFloor(){
   // Keep Opaca's feet above the controls even when an exhibit title wraps.
   const dock=q('.hall-dock'),tip=q('.hall-tip')
   const top=Math.min(dock.getBoundingClientRect().top,tip.offsetHeight?tip.getBoundingClientRect().top:Infinity)
   floorLimit=clamp((top-plane.getBoundingClientRect().top-12)*100/h,64,83)
   place(false)
 }
 const observer=new ResizeObserver(()=>{size();reserveFloor()})
 const controls=new ResizeObserver(reserveFloor)
 observer.observe(view)
 controls.observe(q('.hall-dock'))
 controls.observe(q('.hall-tip'))
 function stop(){
   cancelAnimationFrame(frame)
   paca.classList.remove('in-motion')
   walking=false
 }
 function walk(X,Y,done,track=true){
   stop()
   const a=x,b=y
   const dx=X-x,dy=Y-y
   const pixels=Math.hypot(dx*w/100,dy*h/100)
   if(Math.abs(dx)>.05)paca.style.setProperty('--dir',dx<0?-1:1)
   const ms=reduced.matches?0:Math.min(1500,Math.max(120,pixels*1.7))
   const from=performance.now(),initialOffset=offset
   const dest=clamp(viewW/2-w*X/100,viewW-w,0)
   let last=-40
   function move(now){
     const t=ms?clamp((now-from)/ms,0,1):1
     const u=t*t*(3-2*t)
     x=a+dx*u;y=b+dy*u+Math.sin(Math.PI*u)*Math.min(Math.abs(dx)*.11,4)
     place(false)
     if(track)pan(initialOffset+(dest-initialOffset)*u)
     if(!reduced.matches&&u*pixels>last+40&&t<.94){
       const step=document.createElement('i')
       step.style.cssText=`left:${x}%;top:${Math.min(y,floorLimit)-.4}%;rotate:${Math.atan2(dy*h,dx*w)*180/Math.PI+90}deg`
       q('.hall-track').append(step)
       step.onanimationend=()=>step.remove()
       last=u*pixels
     }
     if(t<1)frame=requestAnimationFrame(move)
     else {stop();done?.()}
   }
   walking=true
   paca.classList.add('in-motion')
   move(from)
 }
 function exitExhibit(id){
   disposeRoom=null
   history.replaceState(null,'',hallHash())
   refresh()
   if(!reduced.matches)walk(rooms[index][1],78)
   else {y=78;place()}
   q('.hall-enter').focus({preventScroll:true})
 }
 function enter(startInAlbum=false){
   if(disposeRoom||!page.isConnected||document.querySelector('dialog[open]'))return
   const id=rooms[index][0]
   history.replaceState(null,'','#museum/'+id+(startInAlbum?'/album':''))
   disposeRoom=openExhibit(id,{...api,museumNight:night,exitExhibit},startInAlbum)
 }
 function go(i,open=false){
   update(i)
   walk(rooms[index][1],open?67:78,open?enter:null)
 }
 function nearest(X){
   return rooms.reduce((best,r,i)=>Math.abs(r[1]-X)<Math.abs(rooms[best][1]-X)?i:best,0)
 }
 function map(){
   api.panel('Museum guide','Explore the five arches',`<div class="hall-list">${rooms.map(([id,x,name,action],i)=>`<button data-stop="${i}"><i style="background-position:${(x-8)/84*100}% 47%"></i><span><b>${name}</b><small>${action}</small></span>${icon(collected(rooms[i])?'medal':'right')}</button>`).join('')}</div><p class="hall-how">Choose a room, tap the floor or walk with the arrow keys. Press Enter to visit. Look for a firefly after dark.</p>`,'<a href="#archive/dogs">Event albums</a><a href="#timeline/pearle">Time Machine →</a>')
   api.inner.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>{api.close();go(+b.dataset.stop,true)})
 }
 function shelf(){stop();keeps.open()}
 function secret(){
   stop()
   if(keeps.nightReady()){keeps.open('secret');return}
   api.panel('A hidden passage','The secret exhibition',`<p>Bring back a souvenir from each of the five events to open the door to Courtney’s early prototypes.</p><div class="hall-list">${rooms.filter(r=>!collected(r)).map(([id,,name,act,keys])=>`<button data-visit="${id}">${keeps.icon(keys[0])}<span><b>${name}</b><small>${act}</small></span>${icon('right')}</button>`).join('')}</div>`)
   api.inner.querySelectorAll('[data-visit]').forEach(b=>b.onclick=()=>{api.close();go(rooms.findIndex(r=>r[0]===b.dataset.visit),true)})
 }
 on(q('.hall-light'),'click',()=>{night=!night;lighting();history.replaceState(null,'',hallHash());if(night&&!keeps.has('firefly'))go(2)})
 on(q('.hall-fly'),'click',()=>{stop();keeps.collect('firefly');refresh();q('.hall-light').focus({preventScroll:true})})
 on(q('.hall-prev'),'click',()=>go(index-1))
 on(q('.hall-next'),'click',()=>go(index+1))
 on(q('.hall-enter'),'click',()=>go(index,true))
 on(q('.hall-vault'),'click',secret)
 on(q('.hall-guide'),'click',()=>{stop();map()})
 on(q('.hall-shelf'),'click',shelf)
 on(window,'pv-keepsakes',refresh)
 on(window,'keydown',e=>{
   if(document.querySelector('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,select'))return
   const k=e.key.toLowerCase()
   if(k==='enter'&&(e.target.closest('.hall-prev,.hall-next')||!e.target.closest('a,button'))){e.preventDefault();go(index,true);return}
   if(k==='escape'){stop();return}
   if(!['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].includes(k))return
   e.preventDefault()
   if(e.repeat)return
   q('.hall-enter').focus({preventScroll:true})
   if(['arrowleft','arrowright','a','d'].includes(k))go(index+(['a','arrowleft'].includes(k)?-1:1))
   else walk(x,clamp(y+(['w','arrowup'].includes(k)?-6:6),64,floorLimit))
 })
 doors.forEach((b,i)=>on(b,'focus',()=>{if(b.matches(':focus-visible'))pan(viewW/2-w*rooms[i][1]/100)}))
 on(view,'pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return
   ignore=false;drag={start:e.clientX,top:e.clientY,id:e.pointerId,offset}
 })
 on(view,'pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return
   const dx=e.clientX-drag.start
   if(!ignore&&Math.abs(dx)>8&&w>viewW+1){
     stop();ignore=true;view.setPointerCapture(e.pointerId)
   }
   if(ignore)pan(drag.offset+dx)
 })
 on(view,'lostpointercapture',()=>drag=null)
 on(view,'pointerup',()=>drag=null)
 on(view,'pointercancel',()=>drag=null)
 on(view,'click',e=>{
   if(ignore&&e.detail)return
   const door=e.target.closest('.hall-door')
   if(door){go(doors.indexOf(door),true);return}
   if(e.target.closest('.hall-paca')){shelf();return}
   if(e.target.closest('button'))return
   const rect=plane.getBoundingClientRect()
   const X=clamp((e.clientX-rect.left)/w*100,10,90),Y=clamp((e.clientY-rect.top)/h*100,64,floorLimit)
   update(nearest(X));walk(X,Y,null,false)
 })
 if(route==='night'&&!keeps.has('firefly'))index=2
 x=rooms[index][1]
 update(index);size();lighting()
 if(hasRoom)enter(location.hash.split('/')[2]==='album')
 return ()=>{abort.abort();observer.disconnect();controls.disconnect();stop();disposeRoom?.()}
}
