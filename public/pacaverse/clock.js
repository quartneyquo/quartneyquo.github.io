import { memories, photos } from './journal.js?v=souvenirs'

export const stops = [...memories, ['future','2027','The future','','A door to tomorrow']]
const objects = {
  ucsd: ['Toss the cap','Graduation day','#studio/sketchbook','Explore the sketchbook','#34749a'],
  tipbrightly: ['Flip the coin','TipBrightly','#timeline/wells','Follow the payment','#895749'],
  wells: ['Turn the key','San Francisco','#timeline/pearle','Travel to Pearle','#586881'],
  pearle: ['Flip my badge','My first hackathon','#museum/dogs','Step into Dogathon','#475b85'],
  valley: ['Tap the robot','Build What You Love','#museum/love','Visit the hackathon','#45457c'],
  nvidia: ['Start the watch','At NVIDIA','#timeline/codex','Jump to Codex','#3b7168'],
  codex: ['Light the star','Pacaverse','#village-world','Walk through Paca Village','#564784'],
  future: ['Unlock the door','A little wish','#world','Return to the present','#694977']
}
const shortStories = {
  ucsd:'At UC San Diego, I studied how people think and learn. Watching someone try a design taught me to pay attention to the moment they pause.',
  tipbrightly:'How do you leave a tip when you have no cash? At TipBrightly I worked on a way to thank someone with just a QR code and a phone.',
  wells:'What happens after you tap your card at the hotel desk? I worked on the software behind that moment for more than 7,500 hotels.',
  pearle:'I’m the friend who plans the trip. I built Pearle to turn everyone’s saved places into an itinerary we could edit together. It took third place at my first hackathon!',
  valley:'Three months after my first hackathon, I was helping organize one. At AI Valley I got to decide who would be in the room, from first-time builders to rescue dogs.',
  nvidia:'Turning a license request into a sales order took two hours. I sat down with the people who knew every step and built a tool that cut it to 30 minutes.',
  codex:'Cooking, practicing Chinese, planning my week. By the time I became a Codex Ambassador, I’d turned my everyday routines into a little village of apps.',
  future:'The next page is still blank. Opaca found a little moon key in the observatory. Want to leave a note for your future self?'
}
const repeat = (n,fn) => Array.from({length:n},(_,i) => fn(i)).join('')
const glint = '<path d="M0 -9Q1 -1 6 0Q1 1 0 9Q-1 1 -6 0Q-1 -1 0 -9Z"/>'
const starfield = repeat(48,i=>`<i style="left:${(29*i+2)%99}%;top:${(17*i*i+37*i+2)%99}%;--tw:${i%7*-.63}s;--size:${4+i%6*2}px"></i>`)
const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="M4 12H20M13 5L20 12L13 19"/></svg>'
// Painted wooden dial, little petals between the dates and a red paper pointer.
const brass = `<svg class="tm-bezel" viewBox="-300 -300 600 600" aria-hidden="true">
 <g fill="none"><circle r="290" stroke="#be855c" stroke-width="20"/>
  <circle r="290" stroke="#e9bf8d" stroke-width="16"/>
  <circle r="293" stroke="#ffe6bd" stroke-width="2.6"/>
  <circle r="279" stroke="#f5dbae" stroke-width="2.4"/>
  <circle r="254" stroke="#eedac1" opacity=".5" stroke-width="1.1"/>
  <circle r="174" stroke="#f4dfc8" opacity=".56" stroke-width="1.5"/>
  <circle r="165" stroke="#eac098" stroke-width="8"/><circle r="161" stroke="#fff2d5" stroke-width="2.6"/>
 </g>
 ${repeat(8,i=>`<g transform="rotate(${i*45+22.5})">
    <circle cy="-289" r="4" stroke="#b87856" fill="#ffe0a7" stroke-width="1.5"/>
    <g transform="translate(0 -213)" fill="#ffdc9a">${glint}</g>
    <path d="M0 -200Q-4 -193 0 -188Q4 -193 0 -200ZM0 -226Q-4 -233 0 -238Q4 -233 0 -226Z" fill="#e8cfab"/>
    </g>`)}
 </svg>`
const ticks=`<svg class="tm-ticks" viewBox="-300 -300 600 600" aria-hidden="true">
 <g stroke="#f3d9b9" stroke-linecap="round">${repeat(96,i=>`<path transform="rotate(${i*3.75})" d="M0 -270v${i%4?5:11}" stroke-width="${i%4?1.7:3.2}"/>`)}</g></svg>`
const needle=`<svg class="tm-needle" viewBox="0 0 64 65" aria-hidden="true"><path d="M11 19Q13 5 31 5Q52 4 54 20L33 60Q31 64 28 58Z" fill="#b66455" stroke="#87534a" stroke-width="2"/><path d="M14 19Q17 10 31 9Q46 8 49 19L31 54Z" fill="#db8570"/><circle cx="31" cy="22" r="9" fill="#ffe4a4" stroke="#a85d49" stroke-width="2"/></svg>`
const door = `<div class="tm-door"><div><b aria-hidden="true">✧</b></div><span>A wish for 2027<br>More tables where strangers become friends.</span></div>`
function badge(keeps) {
  return `<span class="tm-badge">
    <span class="tm-badge-face"><small>PEARLE &nbsp; · &nbsp; 2025</small>${keeps.icon('pearle')}<strong>Builder</strong><em>Courtney Ko</em></span>
    <span class="tm-badge-face tm-reverse"><small>DOGATHON &nbsp; · &nbsp; 2026</small>${keeps.icon('valley')}<strong>Organizer</strong><em>Courtney Ko</em></span>
  </span>`
}

export function timeMachine(root,api) {
  const {keeps}=api
  let current=stops.findIndex(s=>location.hash==='#timeline/'+s[0])
  if (current<0) {
    try {current=stops.findIndex(s=>s[0]===sessionStorage.getItem('pacaverse.clock.stop'))} catch {}
    if(current<0)current=3
  }
  const normalize=n=>((n%8)+8)%8
  const prefersStill=window.matchMedia('(prefers-reduced-motion: reduce)')
  const events=new AbortController()
  const listen=(node,event,fn)=>node.addEventListener(event,fn,{signal:events.signal})
  root.innerHTML=`<section class="tm-stage">
    <div class="tm-stars" aria-hidden="true">${starfield}</div>
    <header class="tm-top"><h1>Time <em>Machine</em></h1>
      <button class="tm-shelf" type="button" aria-haspopup="dialog"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true"><path d="M8 7V5Q8 3 10 3H14Q16 3 16 5V7M2 11Q2 7 6 7H18Q22 7 22 11V19Q22 21 20 21H4Q2 21 2 19ZM2 12H22M6 7V21M18 7V21"/><path d="M11 11H13V14H11Z"/></svg>Souvenirs <span></span></button>
    </header>
    <div class="tm-main">
      <div class="tm-instrument">
        <div class="tm-clock" role="group" aria-label="Time machine dial. Drag, tap a date, or use the arrow keys.">
          <div class="tm-sky"><div class="tm-stars" aria-hidden="true">${starfield}</div></div>
          <div class="tm-wheel">${ticks}${brass}
            ${stops.map(([id,date,title],i)=>`<button type="button" class="tm-stop" data-index="${i}" style="--deg:${i*45}deg" aria-label="${date}, ${title}"><span>${date}</span><small>${id==='future'?'? ? ?':title}</small></button>`).join('')}
          </div>
          <div class="tm-avatar" aria-hidden="true"></div>${needle}
        </div>
        <div class="tm-dirs"><button type="button" aria-label="Previous memory">${arrow}</button><span>Spin the dial or tap a year</span><button type="button" aria-label="Next memory">${arrow}</button></div>
      </div>
      <div class="tm-book"><article class="tm-paper" aria-live="polite"></article></div>
    </div>
  </section>`
  const q=s=>root.querySelector(s)
  const stage=q('.tm-stage'), clock=q('.tm-clock'), paper=q('.tm-paper'), wheel=q('.tm-wheel')
  const buttons=[...clock.querySelectorAll('.tm-stop')]
  const refresh=()=>{
    q('.tm-shelf span').textContent=keeps.count()+'/16'
    q('.tm-avatar').innerHTML=keeps.avatar(stops[current][0])
    buttons.forEach((button,i)=>button.classList.toggle('tm-got',keeps.has(stops[i][0])))
  }
  listen(window,'pv-keepsakes',refresh)
  q('.tm-shelf').onclick=()=>keeps.open()
  function open(index) {
    current=normalize(index)
    const [id,date,title,,,story,lesson]=stops[current]
    const [label,caption,href,portal,hue]=objects[id]
    const future=id==='future',pearle=id==='pearle'
    const shot=future?door:`<img src="assets/${photos[id][0]}" alt="${photos[id][1]}" draggable="false">`
    const scene=pearle?badge(keeps):`<span class="tm-artifact">${keeps.icon(id)}</span>`
    stage.style.setProperty('--tm-color',hue)
    stage.dataset.era=id
    q('.tm-sky').style.setProperty('--sceneX', (current%3)*50+'%')
    q('.tm-sky').style.setProperty('--sceneY', Math.floor(current/3)*50+'%')
    buttons.forEach((button,i)=>{
      button.setAttribute('aria-pressed',i===current)
      // Leave the selected and opposite dates in full, with shorter labels at the sides.
      const edge=normalize(i-current)%4!==0
      const dateText=stops[i][1]
      button.querySelector('span').textContent=edge?dateText.replace(' 20',' ’'):dateText
      button.querySelector('small').textContent=i===7?'? ? ?':edge&&i===0?'UCSD':stops[i][2]
      button.classList.toggle('tm-edge',edge)
      button.tabIndex=i===current?0:-1
    })
    paper.dataset.id=id
    paper.innerHTML=`<div class="tm-page">
      <div class="tm-photos">
        <figure class="tm-shot">${future?shot:`<button type="button" class="tm-zoom" aria-label="Enlarge this Polaroid">${shot}</button>`}<figcaption>${caption}</figcaption></figure>
        <button type="button" class="tm-object" aria-expanded="false" aria-label="${label}">${scene}<span class="tm-action">${label} <b aria-hidden="true">↻</b></span></button>
      </div>
      <div class="tm-writing">
        <div class="tm-date">${date} <i>✦</i> ${future?'Unwritten':stops[current][3]}</div>
        <h2>${title}</h2>
        <p>${shortStories[id]||story}</p>
        <div class="tm-extra" hidden></div>
      </div>
      <div class="tm-links">
        ${future?'':`<a class="tm-source" href="#scrapbook/${id}">Read my scrapbook</a>`}
        <a class="tm-portal" href="${pearle?'#studio/pearle':href}">${pearle?'Try Pearle':portal}${arrow}</a>
      </div>
    </div>`
    const object=q('.tm-object'), extra=q('.tm-extra')
    if(!future)q('.tm-zoom').onclick=()=>{
      const image=q('.tm-shot img').cloneNode()
      api.panel(q('.tm-shot figcaption').textContent,'Opaca’s photo album','')
      image.className='tm-full-image'
      api.inner.append(image)
    }
    object.onclick=()=>{
      const show=object.getAttribute('aria-expanded')!=='true'
      object.setAttribute('aria-expanded',show)
      paper.classList.toggle('tm-open',show)
      const action=show?(pearle?'Flip back':future?'Close door':'Back to story'):label
      q('.tm-action').innerHTML=`${action} <b aria-hidden="true">↻</b>`
      object.setAttribute('aria-label',action)
      q('.tm-writing p').hidden=show
      extra.hidden=!show
      if(show){
        keeps.collect(id)
        if(future) {
          extra.innerHTML=`<form><label for="tm-note">A note to my future self</label><textarea id="tm-note" rows="2" placeholder="By this time next year…" maxlength="500"></textarea><div><small role="status">Only on this device</small><button>Save note</button></div></form>`
          const input=q('#tm-note'), status=q('.tm-extra small')
          try {input.value=localStorage.getItem('pacaverse.clock.note')||''}catch{}
          q('.tm-extra form').onsubmit=e=>{
            e.preventDefault()
            try {
              if(input.value.trim())localStorage.setItem('pacaverse.clock.note',input.value)
              else localStorage.removeItem('pacaverse.clock.note')
              status.textContent=input.value.trim()?'Saved on this device':'Note cleared'
            }catch{status.textContent='Storage unavailable'}
          }
        }else {
          extra.innerHTML=pearle?`<p>Three months later, I was organizing a hackathon. Fast-forward to Dogathon in 2026, where our first guests had four paws.</p>`:`<p><em>What I took with me</em> ${lesson}</p>`
        }
      }
      if(pearle){
        q('.tm-portal').href=show?href:'#studio/pearle'
        q('.tm-portal').innerHTML=(show?portal:'Try Pearle')+arrow
        q('.tm-shot img').src=show?'assets/03-Dogathon.webp':'assets/'+photos[id][0]
        q('.tm-shot img').alt=show?'A rescue dog at Dogathon':photos[id][1]
        q('.tm-shot figcaption').textContent=show?'Our first guest':caption
        q('.tm-date').textContent=show?'Aug 2026  ✦  AI Valley':'Mar 2025  ✦  Founder & product lead'
        q('.tm-writing h2').textContent=show?'Dogathon':title
      }
    }
    paper.classList.remove('tm-open')
    try {sessionStorage.setItem('pacaverse.clock.stop',id)}catch{}
    history.replaceState(null,'','#timeline/'+id)
    if(!future)api.earn('time:'+id)
    refresh()
  }

  let angle=-current*45, frame, drag, suppressClick=false, settle=-current*45
  const rotate=a=>{
    angle=a
    wheel.style.setProperty('--rotation',a+'deg')
  }
  const nearest=target=>target+360*Math.round((angle-target)/360)
  function snap(target,focus=false){
    cancelAnimationFrame(frame)
    settle=target
    const index=normalize(Math.round(-target/45))
    if(current!==index)open(index)
    if(focus)buttons[index].focus({preventScroll:true})
    const initial=angle, delta=target-initial
    if(prefersStill.matches||Math.abs(delta)<.2){rotate(target);return}
    const start=performance.now(),duration=Math.min(750,315+Math.abs(delta)*2.1)
    function tick(now){
      const progress=Math.max(0,Math.min(1,(now-start)/duration))
      rotate(initial+delta*(1-(1-progress)**3*Math.cos(3.85*progress)))
      if(progress<1)frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
  }
  buttons.forEach((button,i)=>button.onclick=e=>{
    if(e.detail && suppressClick)return
    snap(nearest(-i*45))
  })
  q('.tm-dirs button:first-child').onclick=()=>snap(settle+45)
  q('.tm-dirs button:last-child').onclick=()=>snap(settle-45)
  function onKey(e){
    if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
    const target={ArrowLeft:settle+45,ArrowRight:settle-45,ArrowUp:settle+45,ArrowDown:settle-45,Home:nearest(0),End:nearest(-315)}[e.key]
    if(typeof target==='number'){e.preventDefault();snap(target,true)}
  }
  clock.onkeydown=onKey
  listen(window,'keydown',e=>{
    if(document.querySelector('dialog[open]'))return
    if((e.target===document.body||e.target===root)&&['ArrowLeft','ArrowRight'].includes(e.key))onKey(e)
  })
  const bearing=(e,d)=>Math.atan2(e.clientY-d.cy,e.clientX-d.cx)*180/Math.PI
  clock.onclick=e=>{
    if(suppressClick||e.target.closest('button'))return
    // Make the outer brass and intervening ticks as tappable as the date labels.
    const r=clock.getBoundingClientRect()
    const center={cx:r.x+r.width/2,cy:r.y+r.height/2}
    if(Math.hypot(e.clientX-center.cx,e.clientY-center.cy)<r.width*.26)return
    snap(nearest(Math.round((angle-bearing(e,center)-90)/45)*45))
  }
  clock.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    suppressClick=false
    const r=clock.getBoundingClientRect()
    drag={cx:r.x+r.width/2,cy:r.y+r.height/2,x:e.clientX,y:e.clientY,id:e.pointerId,velocity:0,time:e.timeStamp}
    drag.last=bearing(e,drag)
  }
  clock.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return
    if(!suppressClick){
      if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<7)return
      suppressClick=true
      cancelAnimationFrame(frame)
      clock.setPointerCapture(e.pointerId)
      clock.classList.add('tm-grabbing')
    }
    const next=bearing(e,drag)
    const delta=(next-drag.last+540)%360-180
    const dt=Math.max(6,e.timeStamp-drag.time)
    drag.last=next
    drag.time=e.timeStamp
    drag.velocity=.5*drag.velocity+.5*delta/dt
    rotate(angle+delta)
  }
  const finish=e=>{
    if(!drag||drag.id!==e.pointerId)return
    if(suppressClick) {
      const glide=prefersStill.matches||e.timeStamp-drag.time>90||e.type!=='pointerup'?0:Math.max(-175,Math.min(175,drag.velocity*135))
      snap(Math.round((angle+glide)/45)*45)
      clock.classList.remove('tm-grabbing')
    }
    drag=null
  }
  clock.onpointerup=clock.onpointercancel=finish
  // Touch starts with implicit capture on the date button. Its own capture
  // loss bubbles when the dial takes over and must not end a drag early.
  clock.onlostpointercapture=e=>{if(e.target===clock)finish(e)}
  clock.onpointerleave=e=>{if(!suppressClick&&drag?.id===e.pointerId)drag=null}
  rotate(angle)
  open(current)
  return ()=>{cancelAnimationFrame(frame);events.abort()}
}
