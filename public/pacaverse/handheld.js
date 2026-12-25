// A drag across a painted link or a path should neither navigate nor move Opaca.
// Let the browser handle vertical scrolling, pinch zoom and keyboard activation.
export function tapsOnly(scene,signal){
 let press=null
 scene.addEventListener('pointerdown',e=>{
  if(e.isPrimary&&e.button===0)press={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
 },{signal,capture:true})
 const track=e=>{
  if(press?.id===e.pointerId&&Math.hypot(press.x-e.clientX,press.y-e.clientY)>9)press.moved=true
 }
 scene.addEventListener('pointermove',track,{signal,passive:true})
 scene.addEventListener('pointerup',track,{signal})
 scene.addEventListener('pointercancel',()=>{press=null},{signal})
 scene.addEventListener('click',e=>{
  if(press?.moved&&e.detail){e.preventDefault();e.stopPropagation()}
  press=null
 },{signal,capture:true})
}

// Both layouts use the same controls, walk state and button handlers.
export function arrangeScene(root,{compact,icon}){
 const $=q=>root.querySelector(q)
 const plane=$('.immersive-plane'),actions=$('.immersive-actions'),tools=$('.scene-tools')
 const light=$('#woods-light,#world-light'),back=$('#woods-back,#world-prev'),next=$('#woods-next,#world-next')
 const atlas=$('#scene-atlas'),link=actions?.querySelector('a:last-of-type'),lane=!!$('#woods-view')
 const originals=new Map([back,next,link,atlas].filter(Boolean).map(b=>[b,b.innerHTML]))
 const abort=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:abort.signal})
 const explore=$('.world-scene')
 const lightLabel=()=>{
  const time=plane.dataset.light
  light.innerHTML=explore||compact.matches?icon(time):time
  light.title='Change time of day · '+time
  light.setAttribute('aria-description','Currently '+time)
 }
 on(light,'click',lightLabel)
 if(explore){
  tapsOnly(explore,abort.signal)
  lightLabel()
  return ()=>abort.abort()
 }
 function layout(){
  if(compact.matches){
   actions.append(light)
   back.innerHTML=icon('left')
   next.innerHTML=icon('right')
   if(link){
    link.setAttribute('aria-label',lane?'Village map':'Village walk')
    link.innerHTML=lane?icon('map')+' Map':icon('left')+' Walk'
   }
   if(atlas){
    atlas.setAttribute('aria-label',link?'View all houses':'Pacaverse map')
    atlas.innerHTML=link?icon('list'):icon('map')+' Map'
   }
  }else{
   tools.append(light)
   for(const [b,html] of originals)b.innerHTML=html
   atlas?.removeAttribute('aria-label')
   link?.removeAttribute('aria-label')
  }
  lightLabel()
 }
 on(compact,'change',layout)
 layout()
 // Prevent half-clipped map captions and keep off-camera fruit out of the tab order.
 const visible=new IntersectionObserver(entries=>{
  for(const {target,intersectionRatio} of entries){
   const fits=intersectionRatio>.98
   if(target.matches('.world-sign'))target.classList.toggle('fits',fits)
   else target.tabIndex=fits?0:-1
  }
 },{root:$('.immersive-viewport'),threshold:[0,.98,1]})
 root.querySelectorAll('.world-sign,.trail-snack').forEach(el=>visible.observe(el))
 const strip=$('.scene-status')
 let start
 on(strip,'pointerdown',e=>{
  if(!compact.matches||!e.isPrimary)return
  start=[e.clientX,e.clientY]
  strip.setPointerCapture(e.pointerId)
 })
 on(strip,'pointercancel',()=>{start=null})
 on(strip,'pointerup',e=>{
  if(!start)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1]
  if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4)(dx<0?next:back).click()
  start=null
 })
 return ()=>{visible.disconnect();abort.abort()}
}
