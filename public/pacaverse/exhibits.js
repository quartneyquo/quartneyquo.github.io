import { shows, photo, mountAlbum } from './museum.js?v=valley-first'

const rooms = {
  dogs: ['The rescue garden', 'pearle', 'Back to the first hackathon'],
  love: ['The flower cart', 'brunch', 'Bring flowers to brunch'],
  brunch: ['The long table', 'love', 'Where it started'],
  commerce: ['The little storefront', 'berlin', 'Next screening'],
  berlin: ['The screening room', 'commerce', 'Visit the gallery']
}
const tags = ['foster','adopt','alert']
const needs = ['Find a foster home', 'Arrange a first visit', 'Alert shelter staff']
const outcomes = [
  'A dog needs a temporary home. Pawthway pairs rescue dogs with foster families.',
  'Someone fell in love with a pup online. PawMatch helps them arrange their first visit.',
  'A volunteer spots a problem in a kennel. PetPilot sends the alert to the right shelter team in Slack.'
]
const flowers = ['Daisy','Poppy','Aster']
const isArrangement=val=>Array.isArray(val)&&val.length===3&&val.every(i=>[0,1,2].includes(i))
const talks = [
  ['First users','What was the first thing someone paid you for?', 'When did a customer surprise you?', 'Who keeps coming back, and why?'],
  ['Raising a seed round','What could you prove with six more months of runway?', 'Which question would you ask an investor first?', 'What helped you land a second meeting?'],
  ['Building a team','Which job would you hand off tomorrow?', 'How do you celebrate a tiny win?', 'What did you change after your first hire?'],
  ['Series A','Which number tells the story of your growth best?', 'What would convince you to wait another quarter?', 'What changed in your pitch since the seed round?']
]

const btn=(action,label,cls='ex-choice',props='')=>`<button type="button" data-act="${action}" class="${cls}" ${props}>${label}</button>`
const heading=(title,copy)=>`<h3>${title}</h3><p>${copy}</p>`
const medal=(keeps,key)=>`<span class="ex-medal" aria-hidden="true">${keeps.icon(key)}</span>`
const saved=(keeps,key)=>`<p class="ex-earned">${medal(keeps,key)} ${keeps.name(key)} collected</p>`
const paperPhoto=(file,alt,text)=>`<figure class="ex-photo"><img src="assets/${file}.webp" alt="${alt}"><figcaption>${text}</figcaption></figure>`

// Every cutout has its own transparent quadrant in the watercolor sheet.
const cutting=(i,cls='')=>`<span aria-hidden="true" class="ex-cutting ex-cut-${i} ${cls}"></span>`
function arrangement(picks){
  return `<div class="ex-flowers" role="img" aria-label="${picks.map(i=>flowers[i]).join(', ')}">
    ${picks.map((i,n)=>cutting(i,'ex-stem ex-stem-'+n)).join('')}
  </div>`
}
function bouquet(picks,tied,added){
  return `<img class="ex-painting" src="assets/florist.webp" alt="Greenery and baby’s breath wrapped in tissue on the florist’s workbench.">
    <div class="ex-wrap${added?' ex-added':''}">${picks.length?arrangement(picks):''}${tied?cutting(3,'ex-bow'):''}</div>`
}
function table(seat,picks){
  const seats=talks.map(([name],n)=>btn('chair'+n,'','ex-chair ex-cup-'+n,`aria-pressed="${seat===n}" aria-label="Choose teacup for ${name}"`)).join('')
  return `<img class="ex-painting" src="assets/tearoom.webp" alt="Four cups of tea at a sunlit table by a conservatory window.">
    ${picks?arrangement(picks):''}${seats}`
}
// Keep the empty spot and price tag on the same layer as the jars.
function shelf(mode,done,animate){
  const empty=mode===1&&!done
  const goods=`<span class="ex-goods ex-jam"></span>
    ${empty?btn('refill','+','ex-empty','aria-label="Put honey in the empty spot"'):
      `<span class="ex-goods ex-honey${mode===1&&animate?' ex-restocked':''}"></span>`}
    <span class="ex-goods ex-tea"></span>`
  const action=mode===0&&!done?btn('scan','','ex-scan-area','aria-label="Scan the painted counter"'):''
  const tag=mode===2?`<span class="ex-price">$${done?7:8}</span>`:''
  return `<img class="ex-painting" src="assets/pantry.webp" alt="Opaca’s shop under a pink striped awning. Strawberry jam, ${empty?'an empty spot':'wildflower honey'} and green tea on the counter.">
    <div class="ex-counter">${goods}${tag}</div>
    ${action}${mode===0&&animate?'<span class="ex-scan"></span>':''}`
}

function dogs({keeps,room,draw,award}){
  let i=-1
  function render(){
    const hero=paperPhoto('03-Dogathon','A rescue pup in a blue harness at Dogathon','Copper’s Dream')
    if(i<0){
      draw(hero,heading('Meet the dogs first','We invited rescue dogs to meet 200 builders before anyone wrote code. How would you help?')+
        tags.map((key,n)=>btn('pick'+n,medal(keeps,key)+needs[n]+`<span aria-hidden="true">${keeps.has(key)?'✓':'→'}</span>`,'ex-choice',keeps.has(key)?'aria-label="'+needs[n]+', collected"':'')).join(''))
    }else{
      const key=tags[i],project=[1,2,0][i]
      draw(hero,`<small>${['First','Second','Third'][project]} place · 30 projects</small>`+heading(room.winners[project][0],outcomes[i])+
        (keeps.has(key)?saved(keeps,key):btn('clip',medal(keeps,key)+'Clip tag to Opaca’s bag','ex-primary'))+
        btn('again','← Try another challenge','ex-subtle'))
    }
  }
  render()
  return act=>{
    if(act==='clip')award(tags[i])
    else i=act==='again'?-1:Number(act.slice(-1))
    render()
  }
}
function love({keeps,draw,award,api,room}){
  const savedPicks=api.read('pacaverse.bouquet')
  let tied=keeps.has('bouquet')&&isArrangement(savedPicks)
  let picks=tied?savedPicks.slice():[]
  function render(added=false){
    const project=room.winners[picks.at(-1)]
    let text
    if(tied){
      text=`<h3>Ready for <em>brunch</em></h3>
        <p>Your bouquet has a spot at the founders’ table.</p>
        <ul class="ex-posy">${picks.map(i=>`<li>${cutting(i)}${flowers[i]}</li>`).join('')}</ul>`+
        btn('clear','Make another bouquet','ex-subtle')
    }else{
      const full=picks.length===3
      text=`<h3>Pick three <em>blooms</em></h3>
        <p>We took a flower break at the hackathon. Pick a bloom to meet a winning team.</p>
        <div class="ex-petals">${flowers.map((name,n)=>btn('petal'+n,cutting(n)+name,'ex-petal',full?'disabled':'')).join('')}</div>`+
        (project?`<div class="ex-team"><b>${project[0]}</b> ${project[2]}</div>`:'')+
        `<div class="ex-row">${full?btn('tie','Tie the ribbon','ex-primary'):`<span class="ex-count">${picks.length} of 3 picked</span>`}${picks.length?btn('undo','Undo','ex-subtle'):''}</div>`
    }
    draw(bouquet(picks,tied,added),text,tied?'bouquet':null)
  }
  render()
  return act=>{
    if(act==='clear'){picks=[];tied=false}
    else if(act==='undo')picks.pop()
    else if(act==='tie'){tied=true;api.save('pacaverse.bouquet',[...picks]);award('bouquet')}
    else if(act.startsWith('petal')&&picks.length<3)picks.push(Number(act.slice(-1)))
    render(act.startsWith('petal'))
  }
}
function brunch({keeps,draw,award,api}){
  let seat=-1,topic=0
  const bunch=api.read('pacaverse.bouquet',[])
  const picks=keeps.has('bouquet')&&isArrangement(bunch)?bunch:null
  function render(){
    const collected=keeps.has('teacup')
    const text=seat<0?
      `<h3>Pull up a <em>chair</em></h3>
       <p>Our table brought together a16z Speedrun and YC founders, Forbes 30 Under 30 honorees and investors. Tap a teacup to join in.</p>
       <div class="ex-menu">${talks.map(([name],n)=>btn('seat'+n,
          `<span aria-hidden="true" class="ex-saucer ex-cup-${n}"></span>${name}${api.icon('right')}`,'ex-seat')).join('')}
       </div>`:
      btn('topics',api.icon('left')+'All topics','ex-subtle')+
      `<small>${talks[seat][0]}</small>
       <blockquote>“${talks[seat][topic+1]}”</blockquote>
       <div class="ex-row">${collected?'':btn('toast',medal(keeps,'teacup')+'Raise a toast','ex-primary')}
         ${btn('next','Next question '+api.icon('right'),collected?'ex-primary':'ex-subtle')}
       </div>`
    draw(table(seat,picks),text,collected?'teacup':null)
  }
  render()
  return act=>{
    if(act==='toast')award('teacup')
    else if(act==='next')topic=(topic+1)%3
    else if(act==='topics')seat=-1
    else{seat=Number(act.slice(-1));topic=0}
    render()
  }
}
function commerce({api,room,draw,award,keeps}){
  let item=0,fav=api.read('pacaverse.commerce',-1),price
  const tried=[false,false,false]
  const questions=[
    'Scan the shelf to see what customers can order from Opaca’s shop.',
    'The last jar of honey just sold. Tap the empty spot to restock it.',
    'Opaca wants $8 for a jar of wildflower honey. What would you offer?'
  ]
  function render(animate=false){
    const done=tried[item]
    const results=[
      'Shelfie found strawberry jam, wildflower honey and green tea in stock.',
      'The Store spotted the gap and called a teammate. Honey is back in stock!',
      price<7?'Opaca can do $7. Want to take the deal?':'Deal! You saved $1 on the honey.'
    ]
    const projects=['Shelfie','The Store','Haggle'].map((name,n)=>btn('go'+n,name,'ex-project',
      `aria-pressed="${item===n}" title="${room.winners[n][0]} · ${room.winners[n][2]}"`))
    const offers=[5,6,7].map(n=>btn('bid'+n,'$'+n,'ex-select',`aria-pressed="${price===n}"`))
    const action=item===2?`<div class="ex-row" role="group" aria-label="Your offer">${offers.join('')}</div>`:
      done?'':btn('run',item===0?'Scan shelf':'Restock shelf','ex-primary')
    const favorite=done?btn('vote',fav===item?'♥ Your favorite':'♡ Choose as favorite','ex-like',`aria-pressed="${fav===item}"`):''
    draw(shelf(item,done,animate),
      `<span class="ex-goods ex-register" aria-hidden="true"></span>
       <h3>Opaca’s <em>Pantry</em></h3>
       <div class="ex-projects" role="group" aria-label="Winning projects">${projects.join('')}</div>
       <p>${done?results[item]:questions[item]}</p>
       ${action}${favorite}
       <div class="ex-note">Demo only · Votes stay on this device.</div>`,
      keeps.has('frame')?'frame':null)
  }
  render()
  return act=>{
    if(act.startsWith('go'))item=Number(act.slice(-1))
    else if(act==='vote'){fav=item;api.save('pacaverse.commerce',item);award('frame')}
    else{tried[item]=true;if(item===2)price=Number(act.slice(-1))}
    render(act==='scan'||act==='refill'||act==='run')
  }
}
function berlin({keeps,draw,award,dialog}){
  draw(`<div class="ex-cinema">
   <div class="ex-screen">
    <video preload="metadata" muted playsinline poster="assets/mu-berlin.jpg" aria-label="Silent footage of Berlin and the screening">
     <source src="assets/berlin.mp4" type="video/mp4">
    </video>
    <div class="ex-reel" hidden></div>
   </div>
   <button type="button" class="ex-curtain" data-act="curtain" aria-label="Open curtains and start film">
     <span class="ex-velvet"></span><span class="ex-velvet"></span>
     <span class="ex-pull" aria-hidden="true">Open curtains</span>
   </button>
  </div>`,
  heading('Lights down','We gave the Berlin audience 40 minutes to make a film. At eight, we screened their shorts.')+
  `<div class="ex-program"><small>October 20 · Program</small>
   <div><b>6:45</b> AI Filmmakers Berlin</div>
   <div><b>7:20</b> Audience filmmaking</div>
   <div><b>8:00</b> Premiere</div></div>
   ${btn('project','▶ &nbsp; Start projector','ex-primary')}
   <div class="ex-note">Silent short · 10 seconds</div>
   <div class="ex-reward"></div>`)
  const video=dialog.querySelector('video'),screen=dialog.querySelector('.ex-cinema'),control=dialog.querySelector('[data-act="project"]')
  const reward=dialog.querySelector('.ex-reward'),reel=dialog.querySelector('.ex-reel')
  const curtain=dialog.querySelector('.ex-curtain')
  let interval,slide=-1,fallback=false
  function light(on){
    if(!screen.classList.contains('ex-on'))return
    curtain.setAttribute('aria-label',on?'Pause screening':'Resume screening')
    control.textContent=on?'Ⅱ  Pause film':'▶  Resume film'
    if(on&&!keeps.has('reel'))award('reel')
    if(keeps.has('reel'))reward.innerHTML=saved(keeps,'reel')
  }
  function end(){
    clearInterval(interval);interval=null
    screen.classList.remove('ex-on')
    curtain.setAttribute('aria-label','Open curtains and replay film')
    control.textContent='↻  Replay film'
    slide=-1
  }
  // An illustrated program can still be projected on browsers without H.264.
  function illustrate(){
    if(!dialog.open||screen.closest('[hidden]'))return
    fallback=true
    video.hidden=true
    reel.hidden=false
    dialog.querySelector('.ex-note').textContent='Illustrated program · Film unavailable'
    if(interval){clearInterval(interval);interval=null;light(false);return}
    const frames=['San Francisco','Berlin','40 minutes to make a short','8 pm · The audience takes the screen']
    const advance=()=>{
      slide++
      if(slide===frames.length)return end()
      reel.innerHTML=`<img src="assets/${slide===0?'jr-bay.webp':'mu-berlin.jpg'}" alt=""><span>${frames[slide]}</span>`
    }
    light(true)
    if(slide===-1)advance()
    interval=setInterval(advance,2700)
  }
  video.onplaying=()=>light(true)
  video.onpause=()=>light(false)
  video.onended=end
  if(keeps.has('reel'))reward.innerHTML=saved(keeps,'reel')
  const action=()=>{
    screen.classList.add('ex-on')
    if(fallback)return illustrate()
    if(video.paused){if(video.ended)video.currentTime=0;video.play().catch(e=>{if(e.name!=='AbortError')illustrate()})}
    else video.pause()
  }
  action.pause=()=>{
    if(interval){clearInterval(interval);interval=null;light(false)}
    video.pause()
  }
  action.cleanup=action.pause
  return action
}

export function openExhibit(id,api,startInAlbum=false){
  const room=shows.find(r=>r.id===id)
  if(!room)return ()=>{}
  const [place,portal,label]=rooms[id]
  const dialog=document.createElement('dialog'), keeps=api.keeps
  dialog.className='ex-room ex-'+id
  dialog.setAttribute('aria-labelledby','ex-name')
  dialog.innerHTML=`<header class="ex-top"><div>
     <small>${place} · ${room.date}, 2026</small><h2 id="ex-name">${room.name}</h2>
    </div>
    <div class="ex-tabs" role="tablist" aria-label="${room.name}">
      <button type="button" id="ex-play-tab" role="tab" aria-controls="ex-play" aria-selected="true">${api.icon('star')} Activity</button>
      <button type="button" id="ex-album-tab" role="tab" aria-controls="ex-album" aria-selected="false" tabindex="-1">
        <span class="ex-prints" aria-hidden="true"><img alt="" src="${photo(room.frames[1])}"><img alt="" src="${photo(room.frames[0])}"></span>Event album
      </button>
    </div>
    <button type="button" class="ex-dismiss" aria-label="Return to the museum floor" autofocus>${api.icon('close')}</button>
   </header>
   <div id="ex-play" role="tabpanel" aria-labelledby="ex-play-tab">
   <div class="ex-inside"><section class="ex-stage">
    <div class="ex-still"></div>
    <div class="ex-guide"></div>
   </section>
   <section class="ex-content" aria-label="${place} activity" aria-live="polite"></section></div>
   <footer class="ex-links"><span>${api.icon('locate')} ${room.city}</span><a href="#${portal==='pearle'?'timeline':'museum'}/${portal}">${label} →</a></footer>
   </div>
   <div id="ex-album" class="ex-album mu-page" role="tabpanel" aria-labelledby="ex-album-tab" hidden></div>`
  const old=document.body.style.overflow
  const $=s=>dialog.querySelector(s)
  const dress=()=>{$('.ex-guide').innerHTML=keeps.avatar(keeps.outfit())}
  const illustrated=id==='love'||id==='brunch'||id==='commerce'
  if(illustrated){
    dialog.classList.add('ex-illustrated')
    $('.ex-links').prepend($('.ex-guide'))
  }
  const draw=(scene,body,souvenir)=>{
    const active=document.activeElement?.dataset?.act
    $('.ex-still').innerHTML=scene
    $('.ex-content').innerHTML=body
    if(illustrated){
      $('.ex-links>span').innerHTML=souvenir?
        medal(keeps,souvenir)+keeps.name(souvenir)+' collected':api.icon('locate')+' '+room.city
      if(id==='love')$('.ex-links a').textContent=(souvenir?label:'Visit Founder Brunch')+' →'
    }
    if(active){
      const target=$('[data-act="'+active+'"]:enabled')||$('.ex-content .ex-primary:enabled')||$('.ex-like')||$('.ex-content button:enabled')
      target?.focus({preventScroll:true})
    }
  }
  let origin
  const award=key=>{
    api.earn('museum:'+id)
    const added=keeps.collect(key)
    dress()
    if(!added||!origin||matchMedia('(prefers-reduced-motion: reduce)').matches||!dialog.animate)return
    const box=dialog.getBoundingClientRect(),end=$('.ex-guide').getBoundingClientRect()
    const pin=document.createElement('span')
    pin.className='ex-flight'
    pin.innerHTML=keeps.icon(key)
    const x=origin.left+origin.width/2,y=origin.top+origin.height/2
    const dx=end.left+end.width*.4-x,dy=end.top+end.height*.72-y
    pin.style.left=x-box.left+'px'
    pin.style.top=y-box.top+dialog.scrollTop+'px'
    dialog.append(pin)
    const trip=pin.animate([
      {transform:'rotate(-18deg) scale(.5)'},
      {transform:`translate(${dx*.44}px,${dy*.45-42}px) rotate(12deg) scale(1.1)`,offset:.4},
      {transform:`translate(${dx}px,${dy}px) rotate(-5deg) scale(.33)`,opacity:.1}
    ],{duration:740,easing:'ease-in-out'})
    trip.onfinish=trip.oncancel=()=>pin.remove()
  }
  dress()
  document.body.append(dialog)
  const handle=({dogs,love,brunch,commerce,berlin})[id]({room,draw,award,api,keeps,dialog})
  const activity=$('#ex-play'), pages=$('#ex-album')
  const tabs=[...dialog.querySelectorAll('[role="tab"]')]
  let album
  // Keep both panels mounted, including unfinished activities and the current frame.
  function selectTab(showAlbum,focus=true){
    if(showAlbum){
      handle.pause?.()
      album??=mountAlbum(pages,api,room,{inRoom:true})
    }else album?.pause()
    activity.hidden=showAlbum
    pages.hidden=!showAlbum
    const selected=tabs[Number(showAlbum)]
    for(const tab of tabs){
      tab.setAttribute('aria-selected',String(tab===selected))
      tab.tabIndex=tab===selected?0:-1
    }
    const hash='#museum/'+id+(showAlbum?'/album':'')
    if(location.hash!==hash)history.replaceState(null,'',hash)
    dialog.scrollTop=0
    if(focus)selected.focus({preventScroll:true})
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>selectTab(i===1))
  $('.ex-tabs').onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
    e.preventDefault()
    selectTab(e.key==='Home'?false:e.key==='End'?true:pages.hidden)
  }
  if(startInAlbum)selectTab(true,false)
  let done=false
  function dispose(){
    if(done)return
    done=true
    album?.dispose()
    handle.cleanup?.()
    if(dialog.open)dialog.close()
    document.body.style.overflow=old
    dialog.remove()
  }
  function exit(){
    if(done)return
    dispose()
    if(api.exitExhibit)api.exitExhibit(id)
    else history.replaceState(null,'',api.museumNight?'#museum/night':'#museum')
  }
  dialog.oncancel=e=>{e.preventDefault();exit()}
  dialog.onclose=exit
  dialog.onclick=e=>{
    if(e.target===dialog){
      const b=dialog.getBoundingClientRect()
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)exit()
    }
    if(e.target.closest('.ex-dismiss'))return exit()
    if(e.target.closest('.ex-links a')){
      if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
        const hash=e.target.closest('a').hash
        e.preventDefault()
        dispose()
        location.hash=hash
      }
      return
    }
    const el=e.target.closest('button[data-act]')
    if(el&&!el.disabled){
      origin=el.getBoundingClientRect()
      handle(el.dataset.act)
    }
  }
  document.body.style.overflow='hidden'
  dialog.showModal()
  return dispose
}
