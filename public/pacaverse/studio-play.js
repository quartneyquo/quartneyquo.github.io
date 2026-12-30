import {
  challenges, times, places, placeStop, checkDay, sockets, slips, wire, formatSlip, runBatch, processNext,
  plants, stations, remaining, opened, routeTo, neighbors, walk, undoStep, width, height,
  targets, aim, snap, stamps, flip
} from './studio-cases.js?v=writeups'

const portfolio='../portfolio/assets/'
const piece=n=>`<i class="gm-piece" aria-hidden="true" style="background-position:${(n%3)*50}% ${Math.floor(n/3)*50}%"></i>`
const stamp=i=>`<img draggable="false" src="${portfolio}${i===3?'bakes-mark':'stop-'+(i+1)}.webp" alt="">`
const tick='<span aria-hidden="true" class="gm-check">✓</span>'
const action=(key,label,disabled=false,primary=false)=>`<button type="button" data-key="${key}" ${disabled?'disabled':''} class="${primary?'st-action':''}">${label}</button>`
const pick=(key,current)=>`data-key="${key}" data-handle aria-pressed="${current===key}"`

// The left page changes as the player works on the right.
function picture(g){
  switch(g.id){
    case 'pearle':return `<div class="st-paris"><div><img src="${portfolio}travel-world.webp" alt=""></div><img src="assets/opaca-pearle.webp" alt=""></div>`
    case 'nvidia':return `<div class="gm-inbox">${piece(8)}<img src="assets/opaca-nvidia.webp" alt=""></div>`
    case 'valley':return `<div class="st-snapshot"><img src="assets/01-Build-What-You-Love.webp" alt=""></div>`
    case 'village':return `<div class="gm-stills">${targets.map((t,i)=>{
      if(i===g.shots.length)return crop(g,'gm-live')
      return g.shots[i]?crop(g.shots[i],g.done&&g.current===i?'gm-current':''):`<div class="gm-empty">${i+1}</div>`
    }).join('')}</div>`
    case 'sketchbook':return `<div class="gm-card-art"><img src="assets/jr-bay.webp" alt=""><div>${stamps.map((_,i)=>`<span class="${g.pairs.includes(i)?'ink':''}">${stamp(i)}</span>`).join('')}</div></div>`
  }
}

function paris(g){
  const selected=g.selected===null?null:places[Number(g.selected.slice(1))]
  const stops=g.slots.filter(p=>p!==null).length
  const tray=places.map((place,i)=>{
    const used=g.slots.includes(i),closed=g.closed===i
    return `<button type="button" ${pick('p'+i,g.selected)} class="gm-place ${closed?'sold':used?'used':''}"
        aria-label="${place.name}, ${closed?'sold out':place.hint+(used?', in itinerary':'')}" ${closed||g.done?'disabled':''}>
        ${piece(place.art)}<strong>${place.name}</strong><small>${closed?'Sold out':place.hint}</small>${used?tick:''}</button>`
  }).join('')
  const day=g.slots.map((id,i)=>{
    const stop=places[id],current=stop&&g.selected==='p'+id
    return `<button type="button" data-key="t${i}" data-handle class="gm-slot ${stop?'filled':''} ${current?'picked':''}"
        aria-label="${times[i]}, ${stop?.name||'open slot'}" ${g.done?'disabled':''}>
      <span>${times[i]}</span>${stop?piece(stop.art):'<i aria-hidden="true">+</i>'}
      <strong>${stop?.name||'Place a stop'}</strong>
      <span aria-hidden="true">${g.done?'✓':stop?'↕':''}</span></button>`
  }).join('')
  return {
    progress:g.done?'Trip saved':g.closed!==null?'Change of plans':`${stops} / 3 stops`,
    field:`<div class="gm-places">${tray}</div><div class="gm-day">${day}</div>`,
    hint:selected?`${selected.name} selected. Tap a time below.`:stops===3?'All three times are filled. Check that each stop fits.':
      g.closed!==null?'Choose another museum for the morning.':`${3-stops} ${stops===2?'space':'spaces'} left. The lunch reservation is at 12:30.`,
    controls:action('check',g.closed===null?'Check my day':'Save the new plan',stops!==3,true)
  }
}
function arrange(g,from,to){
  if(g.done)return
  const index=Number(from.slice(1))
  const id=from[0]==='p'?index:g.slots[index]
  if(to?.[0]==='t'&&id!==null)return placeStop(g,id,Number(to.slice(1)))
  if(from[0]==='t'&&to?.[0]==='p')return placeStop(g,Number(to.slice(1)),index)
  if(to)return
  if(from[0]==='t'&&g.selected!==null){
    return placeStop(g,Number(g.selected.slice(1)),index)
  }
  if(id===null){g.message='Start with a place from the four saved posts.';return}
  g.selected=g.selected==='p'+id?null:'p'+id
  g.message=''
}

const colors=['#a44456','#366b80','#946423']
function wiring(g){
  const row=slips[Math.max(0,g.processed-1)],preview=formatSlip(g.wires,row)
  const source=row.map((v,i)=>`<button type="button" ${pick('s'+i,g.selected)} style="--wire:${colors[i]}" class="gm-port"
    aria-label="Source ${v}" ${g.processed?'disabled':''}>${v}</button>`).join('')
  const cables=g.wires.map((s,t)=>{
    if(s===null)return ''
    const y=50+s*100,end=50+t*100
    return `<path d="M0 ${y} C45 ${y} 55 ${end} 100 ${end}" stroke="${colors[s]}" vector-effect="non-scaling-stroke"/>`
  }).join('')
  const output=sockets.map((name,i)=>{
    const error=g.errors.includes(i)
    return `<button type="button" ${pick('d'+i,g.selected)} class="gm-port ${error?'error':''}"
      style="--wire:${colors[g.wires[i]]||'#907e65'}" aria-label="Destination ${name}${preview[i]?', '+preview[i]:''}"
      ${g.processed?'disabled':''}><small>${name}</small><b>${preview[i]||'–'}</b>${error?'<i>!</i>':''}</button>`
  }).join('')
  const connected=g.wires.filter(s=>s!==null).length
  return {
    progress:g.processed?`${g.processed} / 4 orders`:`${connected} / 3 wires`,
    field:`<div class="gm-wiring">
        <div class="gm-ports">${source}</div>
        <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">${cables}</svg>
        <div class="gm-ports gm-output">${output}</div>
      </div>
      <div class="gm-slips">${slips.map((r,i)=>`<span class="${g.processed>i?'processed':''}">${g.processed>i?tick:''}${r[2]}</span>`).join('')}</div>`,
    hint:g.selected?'Tap a socket on the other side to connect it.':connected<3?'Each slip has a team name, an order ID and a kit count.':'Run the batch to test all four slips.',
    controls:action('batch',g.processed?'Processing…':'Run batch',connected!==3||g.processed>0,true)
  }
}
function connect(g,key,to){
  if(g.processed)return
  const a=to?key:g.selected,b=to||key
  if(a&&a[0]!==b[0]){
    const [source,destination]=a[0]==='s'?[a,b]:[b,a]
    return wire(g,Number(source.slice(1)),Number(destination.slice(1)))
  }
  g.selected=g.selected===b?null:b
  g.message=''
}

function floor(g){
  const here=g.path.at(-1)
  const cells=Array.from({length:width*height},(_,i)=>{
    if(plants.includes(i))return `<span class="gm-plant">${piece(7)}</span>`
    const station=stations.find(s=>s.at===i)
    const walked=g.path.includes(i)
    const position=`Row ${Math.floor(i/width)+1} column ${i%width+1}`
    const label=(station?station.name+(walked?', open':'')+', ':'')+position
    return `<button type="button" tabindex="${i===here?0:-1}" data-key="f${i}" aria-label="${i===here?'Opaca, ':''}${label}"
       class="gm-tile ${station?'station':''} ${walked?'walked':''} ${here===i?'here':''}">
      ${station?piece(station.art):''}${station&&walked?tick:''}
      ${i===here?'<img src="assets/opaca-valley.webp" draggable="false" alt="">':''}
    </button>`
  }).join('')
  return {
    progress:`${remaining(g)} ${remaining(g)===1?'step':'steps'} left`,
    field:`<div class="gm-key">${stations.map(s=>`<span class="${g.path.includes(s.at)?'opened':''}">${piece(s.art)}${s.name}${g.path.includes(s.at)?tick:''}</span>`).join('')}</div>
      <div class="gm-floor" role="group" aria-label="Event floor. Use arrow keys to walk.">${cells}</div>`,
    hint:`${opened(g).length} of 3 stations open. Tap a tile or use the arrow keys to move Opaca.`,
    controls:action('undo','Undo step',g.path.length===1)
  }
}

function cropOffset({x,y}){
  return `left:${-100*(x-17)/34}%;top:${-100*(y-18)/36}%`
}
function crop(position,extra=''){
  return `<div class="gm-crop ${extra}"><img src="assets/jr-money.jpg" alt="" style="${cropOffset(position)}"></div>`
}
function camera(g){
  if(g.done)return {
    progress:'3 / 3 photos',
    field:`<div class="gm-gallery">
      ${crop(g.shots[g.current])}
      <div><button type="button" data-key="previous" aria-label="Previous photo">←</button>
        <span aria-live="polite">${g.current+1} / 3 &nbsp;·&nbsp; ${targets[g.current].name}</span>
        <button type="button" data-key="next" aria-label="Next photo">→</button>
      </div>
    </div>`
  }
  const t=targets[g.shots.length]
  return {
    progress:`${g.shots.length} / 3 photos`,
    field:`<div class="gm-clue">${t.clue}</div>
      <div class="gm-camera" tabindex="0" role="group" aria-label="PacaMoney viewfinder. Use arrow keys to aim.">
        <img draggable="false" src="assets/jr-money.jpg" alt="Sample PacaMoney budget screen with an alpaca, expense controls and statement import.">
        <span class="gm-frame" style="left:${g.x}%;top:${g.y}%"></span>
      </div>`,
    hint:'Tap the picture, drag the frame or aim with the arrow keys. Press Enter to shoot.',
    controls:action('snap','Take photo',false,true)
  }
}
function memory(g){
  const cards=g.deck.map((place,i)=>{
    const won=g.pairs.includes(place),show=won||g.up.includes(i)
    const name=show?stamps[place]+(won?', stamped':''):'face down'
    return `<button type="button" data-key="m${i}" aria-label="Card ${i+1}, ${name}"
       class="gm-memory ${show?'face':''} ${won?'won':''}" ${won?'disabled':''}>
       ${show?stamp(place):`<i aria-hidden="true">${i+1}</i>`}${won?tick:''}</button>`
  }).join('')
  return {
    progress:`${g.pairs.length} / 6 stamps`,
    field:`<div class="gm-deck">${cards}</div>`,
    hint:'Flip two cards to find two visits to the same place.',
    controls:`<small class="gm-turns">${g.turns} ${g.turns===1?'turn':'turns'}</small>`
  }
}
const boards={pearle:paris,nvidia:wiring,valley:floor,village:camera,sketchbook:memory}

// Only the board is repainted on a move. The message region, notebook, and
// any personal note stay mounted. No play data leaves this Studio session.
export function play(sheet,g,api,{facts,reveal,restart}){
  const c=challenges[g.id]
  sheet.innerHTML=`<section class="st-brief gm-brief" aria-labelledby="st-question">
      ${facts}
      <div class="gm-kicker"><div class="st-label">Your turn &nbsp;·&nbsp; ${c.kind}</div>
        <button type="button" class="gm-jump" aria-controls="gm-title">Play ${api.icon('down')}</button>
      </div>
      <h2 id="st-question">${c.title}</h2>
      <p>${c.brief}</p>
      <div class="st-art" aria-hidden="true"></div>
      <p class="st-goal"><strong>How to play</strong> ${c.how}</p>
      <details class="gm-note" hidden>
        <summary>Add a note about your approach</summary>
        <label for="gm-note">What did you try?</label>
        <textarea id="gm-note" rows="2" maxlength="480" autocomplete="off" placeholder="I started by…"></textarea>
        <small>Only in this notebook. Cleared when you leave the Studio.</small>
      </details>
    </section>
    <section class="gm-panel" aria-labelledby="gm-title">
      <div class="gm-bar"><h2 id="gm-title">${c.desk}</h2><span class="gm-progress"></span></div>
      <div class="gm-field"></div>
      <p class="gm-message" role="status" aria-atomic="true"></p>
      <div class="gm-actions st-controls"></div>
    </section>`
  const panel=sheet.querySelector('.gm-panel'),field=panel.querySelector('.gm-field')
  sheet.querySelector('.gm-jump').onclick=()=>{
    const title=panel.querySelector('#gm-title')
    title.tabIndex=-1
    title.focus({preventScroll:true})
    panel.scrollIntoView({block:'start'})
  }
  const controls=panel.querySelector('.gm-actions'),progress=panel.querySelector('.gm-progress')
  const message=panel.querySelector('.gm-message'),pictureBox=sheet.querySelector('.st-art')
  const note=sheet.querySelector('.gm-note'),text=note.querySelector('textarea')
  text.value=g.note
  text.oninput=()=>{g.note=text.value}
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
  let timer,drag,ignoreClick=false
  function draw(focus){
    const view=boards[g.id](g)
    if(!pictureBox.firstChild||g.id==='village'||g.id==='sketchbook')pictureBox.innerHTML=picture(g)
    progress.textContent=view.progress
    panel.classList.toggle('gm-complete',g.done)
    field.innerHTML=view.field
    const status=g.message||view.hint
    if(message.textContent!==status)message.textContent=status
    const busy=g.id==='nvidia'&&g.processed&&!g.done
    const canRead=g.attempted&&!busy
    note.hidden=!canRead
    controls.innerHTML=(g.done?'':view.controls)
      +(canRead?action('reveal','See how I solved it '+api.icon('right'),false,g.done):'')
      +action('reset',g.done?'Play again':'Restart',!!busy)
    if(focus){
      const button=panel.querySelector(`[data-key="${focus}"]:enabled`)
      const next=button||panel.querySelector('.gm-field :enabled:not([tabindex="-1"])')
      if(g.done&&!button)controls.querySelector('[data-key="reveal"]').focus({preventScroll:true})
      else if(focus==='camera')field.querySelector('.gm-camera').focus({preventScroll:true})
      else next?.focus({preventScroll:true})
    }
  }

  // Follow one square at a time, stopping if the player taps a new destination.
  function follow(route,keyboard){
    clearTimeout(timer)
    if(!route.length||!remaining(g)||g.done)return
    const next=route.shift()
    walk(g,next)
    draw(keyboard?'f'+next:null)
    if(route.length&&remaining(g)&&!g.done)timer=setTimeout(()=>follow(route,keyboard),reduced?0:125)
  }
  function run(keyboard){
    draw(keyboard?'batch':null)
    if(g.processed&&!g.done){
      timer=setTimeout(()=>{processNext(g);run(keyboard)},reduced?0:390)
    }
  }
  function press(key,keyboard=false,to=null){
    if(key==='reveal'&&g.attempted)return reveal()
    if(key==='reset')return restart()
    if(key==='next'||key==='previous'){
      g.current=(g.current+(key==='next'?1:-1)+g.shots.length)%g.shots.length
      return draw(keyboard?key:null)
    }
    if(g.done)return
    if(key==='check')checkDay(g)
    else if(key==='batch'){runBatch(g);return run(keyboard)}
    else if(key==='undo'){clearTimeout(timer);undoStep(g)}
    else if(key==='snap')snap(g)
    else if(g.id==='pearle')arrange(g,key,to)
    else if(g.id==='nvidia')connect(g,key,to)
    else if(g.id==='valley')return follow(routeTo(g.path.at(-1),Number(key.slice(1))),keyboard)
    else if(g.id==='sketchbook')flip(g,Number(key.slice(1)))
    draw(keyboard?key:null)
  }
  panel.onclick=e=>{
    if(ignoreClick&&e.detail)return
    const key=e.target.closest('[data-key]')?.dataset.key
    if(key)press(key,e.detail===0)
  }
  panel.onkeydown=e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||g.done||!field.contains(e.target))return
    if(g.id==='village'&&['Enter',' '].includes(e.key)){
      e.preventDefault()
      snap(g)
      draw('camera')
      return
    }
    const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
    if(!delta||!['valley','village'].includes(g.id))return
    e.preventDefault()
    const [dx,dy]=delta
    if(g.id==='village'){
      aim(g,g.x+5*dx,g.y+5*dy)
      draw('camera')
    }else{
      const current=g.path.at(-1),next=current+dy*width+dx
      if(neighbors(current).includes(next))follow([next],true)
      else if(!g.done&&remaining(g))message.textContent='That way is blocked. Try a different direction.'
    }
  }

  function positionCamera(e){
    const camera=field.querySelector('.gm-camera')
    const rect=camera.getBoundingClientRect()
    aim(g,100*(e.clientX-rect.left)/rect.width,100*(e.clientY-rect.top)/rect.height)
    const frame=camera.querySelector('.gm-frame')
    frame.style.left=g.x+'%'
    frame.style.top=g.y+'%'
    pictureBox.querySelector('.gm-live img').style.cssText=cropOffset(g)
    message.textContent='Ready when you are. Take a photo to check the framing.'
  }
  function finishDrag(){
    if(!drag)return
    drag.copy?.remove()
    drag.over?.classList.remove('gm-over')
    drag=null
  }
  function target(e){
    const button=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-handle]:enabled')
    return button&&field.contains(button)?button:null
  }
  field.onpointerdown=e=>{
    if(g.done||!e.isPrimary||e.button!==0)return
    ignoreClick=false
    const camera=e.target.closest('.gm-camera')
    const handle=e.target.closest('[data-handle]:enabled')
    if(!camera&&!handle)return
    finishDrag()
    drag={handle,camera,id:e.pointerId,x:e.clientX,y:e.clientY}
    if(camera){
      camera.focus({preventScroll:true})
      positionCamera(e)
    }
    ;(camera||handle).setPointerCapture(e.pointerId)
  }
  field.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return
    if(drag.camera)return positionCamera(e)
    if(!drag.copy){
      if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
      const copy=drag.handle.cloneNode(true)
      copy.removeAttribute('data-handle')
      copy.setAttribute('aria-hidden','true')
      copy.tabIndex=-1
      copy.classList.add('gm-ghost')
      copy.style.width=Math.min(144,drag.handle.offsetWidth)+'px'
      field.append(copy)
      drag.copy=copy
    }
    drag.copy.style.left=e.clientX+'px'
    drag.copy.style.top=e.clientY+'px'
    drag.over?.classList.remove('gm-over')
    drag.over=target(e)
    drag.over?.classList.add('gm-over')
  }
  field.onpointerup=e=>{
    if(!drag||drag.id!==e.pointerId)return
    if(drag.camera)positionCamera(e)
    if(!drag.copy)return finishDrag()
    const from=drag.handle.dataset.key,to=target(e)?.dataset.key
    finishDrag()
    ignoreClick=true
    setTimeout(()=>{ignoreClick=false},0)
    if(to&&to!==from)press(from,false,to)
  }
  field.onpointercancel=field.onlostpointercapture=finishDrag
  field.ondragstart=e=>e.preventDefault()
  draw(null)
  if(g.id==='nvidia'&&g.processed&&!g.done)run(false)
  return ()=>{clearTimeout(timer);finishDrag()}
}
