// Stories use public project notes. The exercises are local examples and never
// submit an order, contact a service or add stamps to the visitor’s real trail.
import {icon as pin} from './pins.js?v=souvenirs'
import {startGame,report} from './studio-cases.js?v=programs'
import {play} from './studio-play.js?v=programs'
import {work,brief,facts,studioMode} from './studio-work.js?v=programs'

const portfolio='../portfolio/assets/'
const walkthrough='../project-previews/pacamoney.gif'
const storyKey='paca.journal.studio'
const legacy=['pearle','village','sketchbook']

const stories=[
  {
    id:'pearle', name:'Pearle', badge:pin('pearle'),
    more:'See the original screens', exercise:paris,
    detail:{
      title:'What I left up to friends',
      intro:'A post about hot chocolate at Angelina gives me two details to keep. Angelina is the place, and the hot chocolate is why a friend saved it. Here’s how those ideas turned into an editable trip.',
      images:[['jr-trip.png','Pearle’s original trip assistant asking where the group wants to go.','I asked about the destination, dates and preferences before planning a day.'],['jr-plan.jpeg','The Louvre and Le Marais in the original itinerary, with Edit, Love it and Skip it controls.','Friends could vote on the Louvre or edit that visit while leaving Le Marais alone.']],
      test:'If a post just says “best coffee ever,” there’s no place to put on a map. I’d leave that stop for a friend to fill in.',
      href:'../#pearle', link:'Pearle on my portfolio'
    }
  },
  {
    id:'nvidia', name:'NVIDIA', badge:pin('nvidia'),
    exercise:orders
  },
  {
    id:'valley', name:'AI Valley', badge:pin('valley'),
    exercise:arrivals
  },
  {
    id:'village', name:'Paca Village', badge:'<img src="assets/jr-house.webp" alt="">',
    more:'See the village in action', exercise:village, href:'../paca-village/#pacamoney'
  },
  {
    id:'sketchbook', name:'My portfolio', badge:'<img src="assets/panchita.webp" alt="">',
    more:'Walk the real trail', exercise:stampBook, href:'../#ai-valley'
  }
]
export const studioIds=stories.map(s=>s.id)

function initialStory(){
  const hash=location.hash.split('/')[1]
  if(hash)return Math.max(0,studioIds.indexOf(hash))
  try{
    const saved=sessionStorage.getItem(storyKey)
    return Math.max(0,studioIds.indexOf(legacy[saved]||saved))
  }catch{return 0}
}

function focusStep(target,section){
  if(target.matches('h1,h2,h3'))target.tabIndex=-1
  target.focus({preventScroll:true})
  section.scrollIntoView({block:matchMedia('(max-width:775px)').matches?'start':'nearest'})
}

// A completed attempt adds a personal comparison to the full writeup.
// Keep the visitor’s own words out of the markup and in this session only.
function compare(sheet,review){
  const {result,note,restart}=review
  sheet.insertAdjacentHTML('afterbegin',`<section class="st-review" aria-labelledby="st-compare-title">
    <div>
      <h2 id="st-compare-title">Your playthrough</h2>
      <p class="st-summary"></p>
      ${note.trim()?'<blockquote class="st-reflection"></blockquote>':''}
      <button type="button" data-retry>Play again</button>
    </div>
    <div class="st-comparison">${result.comparison.map(text=>`<p>${text}</p>`).join('')}</div>
  </section>`)
  sheet.querySelector('.st-summary').textContent=result.summary
  if(note.trim())sheet.querySelector('.st-reflection').textContent=note.trim()
  sheet.querySelector('[data-retry]').onclick=restart
}

function bindPrograms(tools,review){
  const menu=tools.querySelector('.st-program-index')
  const links=[...menu.querySelectorAll('[data-program]')]
  const pages=[...tools.querySelectorAll('.st-program-story')]
  let current=null
  function select(id,focus=true){
    const previous=current
    current=links.find(button=>button.dataset.program===id)
    menu.hidden=!!current
    for(const page of pages)page.hidden=page.id!==current?.getAttribute('aria-controls')
    const page=current?pages.find(el=>!el.hidden):menu
    const heading=page.querySelector('h2')
    if(!review){
      history.replaceState(null,'','#studio/valley/brief'+(current?'/'+current.dataset.program:''))
      document.title=(current?heading.textContent+' · AI Valley':'AI Valley · Project writeup')+' · Courtney Ko'
    }
    if(focus){
      focusStep(current?heading:previous||heading,tools)
      if(!current&&previous)previous.scrollIntoView({block:'nearest'})
    }
  }
  for(const link of links)link.onclick=()=>select(link.dataset.program)
  for(const button of tools.querySelectorAll('[data-next]'))button.onclick=()=>select(button.dataset.next)
  for(const button of tools.querySelectorAll('[data-index]'))button.onclick=()=>select(null)
  const initial=!review&&location.hash.startsWith('#studio/valley/brief/')?location.hash.split('/')[3]:null
  select(initial,false)
  if(current&&matchMedia('(max-width:775px)').matches){
    // The main router returns the viewport to the top after rendering.
    requestAnimationFrame(()=>{
      if(current&&tools.isConnected)tools.scrollIntoView({block:'start'})
    })
  }
  return ()=>select(null)
}

function showWork(sheet,s,api,review=null){
  sheet.innerHTML=brief(s,api)
  if(review)compare(sheet,review)
  const original=sheet.querySelector('[data-original]')
  if(original)original.onclick=()=>notes(sheet,s,api)
  const tools=sheet.querySelector('.st-toolkit')
  const showPrograms=s.id==='valley'?bindPrograms(tools,review):null
  const practice=sheet.querySelector('.st-practice')
  const tryButton=sheet.querySelector('[data-try]')
  const estimateLabel=sheet.querySelector('[data-estimate] span')
  function setSample(open){
    tools.hidden=open
    practice.hidden=!open
    tryButton.setAttribute('aria-expanded',String(open))
    if(estimateLabel)estimateLabel.textContent=open?'Show tools':work[s.id].demo
  }
  function returnToWriteup(jump=false){
    setSample(false)
    if(jump)focusStep(tools.querySelector('.st-program-story:not([hidden]) h2')||tools.querySelector('h2'),tools)
    else focusStep(tryButton,tryButton)
  }
  sheet.querySelector('[data-tools]').onclick=()=>{
    if(!showPrograms)return returnToWriteup(true)
    setSample(false)
    showPrograms()
  }
  tryButton.onclick=()=>{
    if(!practice.hidden)return returnToWriteup()
    if(!practice.firstElementChild){
      s.exercise(practice,api)
      const back=document.createElement('button')
      back.type='button'
      back.className='st-compare-back'
      back.textContent='Back to the writeup'
      back.onclick=()=>returnToWriteup(true)
      practice.append(back)
    }
    setSample(true)
    focusStep(practice.querySelector('h3'),practice)
  }
}

export function studio(root,api){
  const games=studioIds.map(id=>startGame(id))
  let dispose=null
  let index=initialStory()
  let reading=studioMode(location.hash)==='brief'
  root.innerHTML=`<section class="st-desk" aria-labelledby="st-title">
    <header class="st-heading">
      <div>
        <div class="st-label" id="st-kicker"></div>
        <h1 id="st-title"></h1>
      </div>
      <div class="st-actions">
        <div class="st-modes" role="group" aria-label="Project view">
          <button type="button" data-mode="brief" aria-controls="st-story">
            <svg class="pv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/><path d="M6 9h2m-2 4h2m8-4h2m-2 4h2"/></svg>Writeup
          </button>
          <button type="button" data-mode="play" aria-controls="st-story">
            <svg class="pv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M9 6h6c4-2 6 2 7 10 0 4-3 4-6 0H8c-3 4-6 4-6 0C3 8 5 4 9 6Z"/><path d="M5.5 11h4m-2-2v4m8-1h.1m2.3-2h.1"/></svg><span>Play game</span>
          </button>
        </div>
        <a class="st-resume" href="../Courtney_Ko_Resume_2026.pdf" target="_blank" rel="noopener" aria-label="Courtney Ko’s résumé (PDF, new tab)">Résumé <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <div class="st-book">
      <div class="st-tabs" role="tablist" aria-label="Choose a project">
        ${stories.map(s=>`<button type="button" role="tab" id="st-tab-${s.id}" aria-controls="st-story" data-case="${s.id}">${s.badge}<span>${s.name}</span></button>`).join('')}
      </div>
      <article id="st-story" role="tabpanel" class="st-pages" tabindex="0"></article>
      <nav class="st-turn" aria-label="Turn the page">
        <button type="button" data-turn="-1">${api.icon('left')} <span></span></button>
        <span class="st-count"></span>
        <button type="button" data-turn="1"><span></span> ${api.icon('right')}</button>
      </nav>
    </div>
  </section>`
  const sheet=root.querySelector('.st-pages')
  const tabs=[...root.querySelectorAll('[role="tab"]')]
  const modes=[...root.querySelectorAll('[data-mode]')]
  const turns=root.querySelectorAll('[data-turn]')
  const count=stories.length
  function openPage(i,turn=false){
    index=(i+count)%count
    const s=stories[index]
    tabs.forEach((tab,n)=>{
      tab.setAttribute('aria-selected',String(n===index))
      tab.tabIndex=n===index?0:-1
    })
    sheet.setAttribute('aria-labelledby',tabs[index].id)
    sheet.dataset.case=s.id
    const heading=root.querySelector('#st-title')
    for(const button of modes)button.setAttribute('aria-pressed',String((button.dataset.mode==='brief')===reading))
    function show(step,focus=true){
      dispose?.()
      dispose=null
      const game=games[index]
      const result=step==='reveal'?report(game):null
      document.title=s.name+' · '+(reading?'Project writeup':result?'How I solved it':'Studio game')+' · Courtney Ko'
      sheet.dataset.step=reading?'brief':result?'reveal':'play'
      root.querySelector('#st-kicker').textContent='Courtney Ko · '+(reading?'Project writeups':'Behind the scenes')
      const hasResult=!!result||(reading&&game.revealed)
      root.querySelector('[data-mode="play"] span').textContent=hasResult?'Your result':'Play game'
      if(reading){
        heading.innerHTML='Behind the <em>scenes</em>'
        showWork(sheet,s,api)
      }else if(result){
        heading.innerHTML='How I <em>solved it</em>'
        showWork(sheet,s,api,{result,note:game.note,restart:()=>show('restart')})
        if(!game.revealed)api.earn('studio:'+s.id)
        game.revealed=true
      }else{
        heading.innerHTML='How would <em>you solve it?</em>'
        if(step==='restart')games[index]=startGame(s.id)
        dispose=play(sheet,games[index],api,{
          facts:facts(work[s.id]),
          reveal:()=>show('reveal'),
          restart:()=>show('restart','board')
        })
      }
      if(focus==='board'){
        focusStep(sheet.querySelector('#gm-title'),sheet.querySelector('.gm-panel'))
      }else if(focus){
        heading.tabIndex=-1
        heading.focus({preventScroll:true})
        root.querySelector('.st-heading').scrollIntoView({block:'start'})
      }
    }
    show(games[index].revealed?'reveal':'play',false)
    turns[0].querySelector('span').textContent=stories[(index+count-1)%count].name
    turns[1].querySelector('span').textContent=stories[(index+1)%count].name
    root.querySelector('.st-count').textContent=`Project ${index+1} of ${count}`
    if(!reading||s.id!=='valley')history.replaceState(null,'','#studio/'+s.id+(reading?'/brief':'/play'))
    try{sessionStorage.setItem(storyKey,s.id)}catch{}
    if(turn){
      tabs[index].focus({preventScroll:true})
      root.querySelector('.st-heading').scrollIntoView({block:'start'})
    }
  }
  for(const button of modes)button.onclick=()=>{
    const next=button.dataset.mode==='brief'
    if(next===reading)return
    reading=next
    openPage(index)
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>{if(i!==index)openPage(i)})
  root.querySelector('.st-tabs').onkeydown=e=>{
    const target={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:count-1}[e.key]
    if(typeof target!=='number')return
    e.preventDefault()
    openPage(target)
    tabs[index].focus({preventScroll:true})
  }
  for(const button of turns)button.onclick=()=>openPage(index+Number(button.dataset.turn),true)
  openPage(index)
  return ()=>dispose?.()
}

function notes(sheet,s,api){
  const d=s.detail
  const dialog=document.createElement('dialog')
  dialog.className='st-notes'
  dialog.setAttribute('aria-labelledby','st-detail-title')
  dialog.innerHTML=`<div>
    <button type="button" aria-label="Close notes" autofocus>${api.icon('close')}</button>
    <div class="st-label">${s.name} &nbsp;·&nbsp; My notes</div>
    <h2 id="st-detail-title">${d.title}</h2><p>${d.intro}</p>
    <div class="st-pictures">${d.images.map(([src,alt,text])=>`<figure><a href="assets/${src}" target="_blank" rel="noopener" aria-label="Enlarge in a new tab. ${alt}"><img src="assets/${src}" alt="${alt}"></a><figcaption>${text}</figcaption></figure>`).join('')}</div>
    <p class="st-test"><strong>How I’d test it</strong> ${d.test}</p>
    <a href="${d.href}">${d.link} ${api.icon('right')}</a>
  </div>`
  sheet.append(dialog)
  dialog.onclose=()=>dialog.remove()
  dialog.querySelector('button').onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  dialog.showModal()
}

function timeSaved(box){
  box.innerHTML=`<label for="st-n">NFR orders</label><output for="st-n"></output>
    <input type="range" id="st-n" min="1" max="20" value="5">
    <div class="st-bars"><p>By hand <strong></strong></p><i></i>
    <p>With my tool <strong></strong></p><i></i></div>
    <p class="st-total" role="status"></p>`
  const input=box.querySelector('input')
  const hours=n=>n===.5?'30 minutes':n+(n===1?' hour':' hours')
  input.oninput=()=>{
    const n=input.valueAsNumber
    box.querySelector('output').textContent=n
    const [before,after]=box.querySelectorAll('strong')
    before.textContent=hours(n*2)
    after.textContent=hours(n/2)
    box.style.setProperty('--total',n/Number(input.max))
    box.querySelector('.st-total').textContent=hours(n*1.5)+' saved at 90 minutes per order.'
  }
  input.oninput()
}

// Independent edits demonstrate why the unit of a change is one stop.
function paris(box){
  const day=[
    ['Morning','Musée du Louvre','Musée d’Orsay','Tuileries Garden'],
    ['Lunch','Le Marais','Canal Saint-Martin','Saint-Germain'],
    ['Evening','Walk along the Seine','Montmartre','Eiffel Tower']
  ]
  const choices=day.map(()=>1)
  const swapIcon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h17l-4-4m5 12H4l4 4"/></svg>'
  box.innerHTML=`<div class="st-paris" aria-hidden="true">
    <div><img src="${portfolio}travel-world.webp" alt=""></div>
    <img src="assets/opaca-pearle.webp" alt="">
  </div>
  <h3 id="st-try">A day in Paris</h3>
  <p class="st-hint">A friend wants to skip the Louvre. Can you keep lunch?</p>
  <ol class="st-stops">${day.map(([time,place])=>`<li>
    <span>${time}</span><strong>${place}</strong>
    <button type="button" aria-label="Swap ${time.toLowerCase()} stop">${swapIcon} Swap</button></li>`).join('')}</ol>
  <p class="st-feedback" role="status">Try swapping one stop in this sample itinerary.</p>`
  const rows=[...box.querySelectorAll('li')]
  rows.forEach((row,i)=>{
    row.querySelector('button').onclick=()=>{
      choices[i]=choices[i]%(day[i].length-1)+1
      const place=day[i][choices[i]]
      row.querySelector('strong').textContent=place
      rows.forEach(el=>el.classList.toggle('st-changed',el===row))
      const lunch=day[1][choices[1]]
      const explanations=[
        `Your morning stop is now ${place}. Lunch is still in ${lunch}.`,
        `Lunch moved to ${place}. Your morning and evening plans stayed put.`,
        `New evening plan · ${place}. You still have lunch in ${lunch}.`
      ]
      box.querySelector('[role="status"]').textContent=explanations[i]
    }
  })
}

function orders(box){
  box.innerHTML=`<div class="gm-inbox" aria-hidden="true"><img src="assets/opaca-nvidia.webp" alt=""></div>
    <h3 id="st-try">Time saved on NFR orders</h3>
    <p class="st-hint">Two hours by hand. Half an hour with my Python script.</p>
    <div class="st-times"></div>`
  timeSaved(box.querySelector('.st-times'))
}

function arrivals(box){
  const paths=[
    ['It’s my first time','album/love-09.jpg','Builders working on laptops at Build What You Love.','Start with a workshop or ask a mentor for help. You can get going even if you’ve never built with AI.'],
    ['Ready to build','album/love-25.jpg','A presenter sharing the prizes for Build What You Love.','Take your idea straight into the build. Making the workshop optional protects your team’s time to work.'],
    ['Joining online','mu-love.jpg','The Build What You Love event poster.','Join the virtual event from home. Being in San Francisco wasn’t a requirement for submitting a project.']
  ]
  box.innerHTML=`<figure class="st-print">
    <img src="assets/01-Build-What-You-Love.webp" alt="The group at Build What You Love.">
    <figcaption>Build What You Love &nbsp;·&nbsp; February 14</figcaption></figure>
    <h3 id="st-try">How are you joining?</h3>
    <div class="st-options" role="group" aria-labelledby="st-try">
      ${paths.map(([title])=>`<button type="button" aria-pressed="false">${title}</button>`).join('')}
    </div>
    <p class="st-feedback" role="status">Pick a starting point to see how I planned for it.</p>`
  const buttons=box.querySelectorAll('button')
  const photo=box.querySelector('img')
  buttons.forEach((button,i)=>{
    button.onclick=()=>{
      const [,src,alt,response]=paths[i]
      photo.src='assets/'+src
      photo.alt=alt
      photo.classList.toggle('st-poster',i===2)
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
      box.querySelector('[role="status"]').textContent=response
    }
  })
}

function village(box,api){
  const still='assets/jr-money.jpg'
  const url=api.houses.find(h=>h.id==='money').url
  box.innerHTML=`<h3 id="st-try">Peek inside PacaMoney</h3>
    <div class="st-window">
      <img src="assets/jr-house.webp" alt="PacaMoney’s pink-roofed cottage." class="st-cottage">
      <img src="${still}" alt="PacaMoney’s sample budget overview." hidden>
    </div>
    <div class="st-village-controls">
      <button class="st-action" type="button">Open the door</button>
      <a href="${url}" target="_blank" rel="noopener noreferrer">Open app ↗</a>
    </div>
    <label class="st-failure"><input type="checkbox"> Simulate a failed animation</label>
    <p class="st-feedback" role="status">Can you tell what the app does from the cottage alone?</p>`
  const [house,preview]=box.querySelectorAll('img')
  const check=box.querySelector('input')
  const button=box.querySelector('button')
  const response=box.querySelector('[role="status"]')
  let playing=false
  function showStill(message){
    preview.hidden=false
    house.hidden=true
    playing=false
    preview.src=still
    button.disabled=check.checked
    button.textContent=check.checked?'Animation off':'Play walkthrough'
    response.textContent=message
  }
  preview.onerror=()=>{
    if(playing)showStill('The walkthrough couldn’t load. The screenshot and app link still work.')
    else response.textContent='The preview is unavailable. You can still open PacaMoney.'
  }
  button.onclick=()=>{
    if(!house.hidden)return showStill('Now you can see a real sample budget. Try turning off the animation.')
    if(playing){
      // Freeze the current frame when the browser permits reading the image.
      const canvas=document.createElement('canvas')
      canvas.width=preview.naturalWidth
      canvas.height=preview.naturalHeight
      try{
        if(!canvas.width)throw Error()
        canvas.getContext('2d').drawImage(preview,0,0)
        preview.src=canvas.toDataURL('image/jpeg',.9)
      }catch{preview.src=still}
      playing=false
      button.textContent='Replay walkthrough'
      response.textContent='Paused so you can read the budget at your own pace.'
    }else{
      playing=true
      preview.src=walkthrough
      button.textContent='Pause walkthrough'
      response.textContent='Try blocking the animation while the walkthrough plays.'
    }
  }
  check.onchange=()=>showStill(check.checked?
    'The screenshot stays in place. You can still see the budget and open the app.':
    'Motion is available again. You can choose when to play it.')
}

function stampBook(box){
  const stops=['AI Valley','NVIDIA','Pearle','Bakes by Paca','Paca Village','About me']
  const collected=new Set()
  const art=i=>portfolio+(i===3?'bakes-mark':'stop-'+(i+1))+'.webp'
  box.innerHTML=`<h3 id="st-try">Try the stamp book</h3>
    <div class="st-bay">
      <img src="assets/jr-bay.webp" alt="A watercolor view of the Golden Gate Bridge.">
      <img src="assets/jr-dusk.webp" alt="">
      <span>Greetings from San Francisco</span>
    </div>
    <label class="st-dusk">Daylight<input type="range" min="0" max="100" value="20" aria-label="Amount of dusk">Dusk</label>
    <div class="st-stamps" role="group" aria-label="Sample trail">
      ${stops.map((name,i)=>`<button type="button" aria-label="Visit ${name}" aria-pressed="false"><img src="${art(i)}" alt=""></button>`).join('')}
    </div>
    <div class="st-counter"><span>0 / 6 stamps</span><button type="button">Reset sample</button></div>
    <p class="st-feedback" role="status">Try visiting the same stop twice. This sample won’t change your passport.</p>`
  const sky=box.querySelector('.st-bay')
  const dusk=box.querySelector('input')
  dusk.oninput=()=>{sky.querySelector('img+img').style.opacity=dusk.valueAsNumber/100}
  dusk.oninput()
  const status=box.querySelector('[role="status"]')
  const message=status.textContent
  const buttons=box.querySelectorAll('.st-stamps button')
  function render(text){
    const done=collected.size===stops.length
    sky.classList.toggle('st-complete',done)
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(collected.has(i))))
    box.querySelector('.st-counter span').textContent=`${collected.size} / 6 stamps`
    status.textContent=done?'All six places, one postcard. The real trail lets you add your name and save it.':text
  }
  buttons.forEach((button,i)=>{
    button.onclick=()=>{
      const repeat=collected.has(i)
      collected.add(i)
      render(repeat?`You’ve already visited ${stops[i]}. It still counts once. Try a different stop.`:
        `${stops[i]} stamped. ${stops.length-collected.size} to go, in any order.`)
    }
  })
  box.querySelector('.st-counter button').onclick=()=>{collected.clear();render(message)}
}
