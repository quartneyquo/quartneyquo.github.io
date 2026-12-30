import {icon as pin} from './pins.js?v=souvenirs'
import {brief,work} from './studio-work.js?v=field-notes'

const stories=[
  {
    id:'valley', name:'AI Valley', badge:pin('valley')
  },
  {
    id:'pearle', name:'Pearle', badge:pin('pearle'),
    more:'See the original screens',
    detail:{
      title:'What I left up to friends',
      intro:'A post about hot chocolate at Angelina gives me two details to keep. Angelina is the place, and the hot chocolate is why a friend saved it. Here’s how those ideas turned into an editable trip.',
      images:[['jr-trip.png','Pearle’s original trip assistant asking where the group wants to go.','I asked about the destination, dates and preferences before planning a day.'],['jr-plan.jpeg','The Louvre and Le Marais in the original itinerary, with Edit, Love it and Skip it controls.','Friends could vote on the Louvre or edit that visit while leaving Le Marais alone.']],
      test:'If a post just says “best coffee ever,” there’s no place to put on a map. I’d leave that stop for a friend to fill in.',
      href:'../#pearle', link:'Pearle on my portfolio'
    }
  },
  {
    id:'nvidia', name:'NVIDIA', badge:pin('nvidia')
  },
  {
    id:'village', name:'Paca Village', badge:'<img src="assets/jr-house.webp" alt="">',
    more:'See the village in action', href:'../paca-village/#pacamoney'
  },
  {
    id:'sketchbook', name:'My portfolio', badge:'<img src="assets/panchita.webp" alt="">',
    more:'Explore my portfolio', href:'../#ai-valley'
  }
]
export const studioIds=stories.map(s=>s.id)

// Entering the Studio always starts with AI Valley. Project bookmarks keep their destination.
export function initialStory(hash){
  return Math.max(0,studioIds.indexOf(hash.split('/')[1]))
}

function focusStep(target,section){
  if(target.matches('h1,h2,h3'))target.tabIndex=-1
  target.focus({preventScroll:true})
  // The opposite page can be taller than the viewport. Align the event
  // itself so its navigation stays visible when opening a lower row.
  const alignTop=matchMedia('(max-width:775px)').matches||section.classList.contains('st-program-story')
  section.scrollIntoView({block:alignTop?'start':'nearest'})
}

function bindPrograms(tools){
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
    history.replaceState(null,'','#studio/valley/brief'+(current?'/'+current.dataset.program:''))
    document.title=(current?heading.textContent+' · AI Valley':'AI Valley · Project writeup')+' · Courtney Ko'
    if(focus){
      focusStep(current?heading:previous||heading,current?page:tools)
      if(!current&&previous)previous.scrollIntoView({block:'nearest'})
    }
  }
  for(const link of links)link.onclick=()=>select(link.dataset.program)
  for(const button of tools.querySelectorAll('[data-next]'))button.onclick=()=>select(button.dataset.next)
  for(const button of tools.querySelectorAll('[data-index]'))button.onclick=()=>select(null)
  const initial=location.hash.startsWith('#studio/valley/brief/')?location.hash.split('/')[3]:null
  select(initial,false)
  if(current&&matchMedia('(max-width:775px)').matches){
    // The main router returns the viewport to the top after rendering.
    requestAnimationFrame(()=>{
      if(current&&tools.isConnected)tools.scrollIntoView({block:'start'})
    })
  }
  return ()=>select(null)
}

function showWork(sheet,s,api){
  sheet.innerHTML=brief(s,api)
  const original=sheet.querySelector('[data-original]')
  if(original)original.onclick=()=>notes(sheet,s,api)
  const estimate=sheet.querySelector('[data-estimate]')
  if(estimate)estimate.onclick=()=>estimateTime(sheet,api)
  const tools=sheet.querySelector('#st-tools')
  sheet.querySelector('[data-tools]').onclick=()=>focusStep(tools,tools.closest('.st-program-tools,.st-toolkit'))
  const events=sheet.querySelector('[data-events]')
  if(events)events.onclick=bindPrograms(sheet.querySelector('.st-programs'))
}

export function studio(root,api){
  let index=initialStory(location.hash)
  root.innerHTML=`<section class="st-desk" aria-labelledby="st-title">
    <header class="st-heading">
      <div>
        <div class="st-label">Courtney Ko · Case studies</div>
        <h1 id="st-title">Behind the <em>scenes</em></h1>
      </div>
      <div class="st-contact">
        <a href="mailto:courtneythko@gmail.com" aria-label="Email Courtney Ko">Email me</a>
        <a href="../Courtney_Ko_Resume_2026.pdf" target="_blank" rel="noopener" aria-label="Courtney Ko’s résumé (PDF, new tab)">Résumé <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <div class="st-book">
      <div class="st-tabs" role="tablist" aria-label="Choose a project">
        ${stories.map(s=>`<button type="button" role="tab" id="st-tab-${s.id}" aria-controls="st-story" data-case="${s.id}" aria-label="${s.name}" aria-describedby="st-summary-${s.id}">${s.badge}<span>${s.name}<small id="st-summary-${s.id}">${work[s.id].summary}</small></span></button>`).join('')}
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
    document.title=s.name+' · Project writeup · Courtney Ko'
    showWork(sheet,s,api)
    api.earn('studio:'+s.id)
    turns[0].querySelector('span').textContent=stories[(index+count-1)%count].name
    turns[1].querySelector('span').textContent=stories[(index+1)%count].name
    root.querySelector('.st-count').textContent=`Project ${index+1} of ${count}`
    if(s.id!=='valley')history.replaceState(null,'','#studio/'+s.id+'/brief')
    if(turn){
      tabs[index].focus({preventScroll:true})
      root.querySelector('.st-heading').scrollIntoView({block:'start'})
    }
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
}

function showDetail(sheet,api,content,kind){
  const dialog=document.createElement('dialog')
  dialog.className='st-notes'
  dialog.setAttribute('aria-labelledby','st-detail-title')
  dialog.innerHTML=`<div><button type="button" aria-label="Close ${kind}" autofocus>${api.icon('close')}</button>${content}</div>`
  sheet.append(dialog)
  dialog.onclose=()=>dialog.remove()
  dialog.querySelector('button').onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  dialog.showModal()
  return dialog
}

function notes(sheet,s,api){
  const d=s.detail
  showDetail(sheet,api,`
    <div class="st-label">${s.name} &nbsp;·&nbsp; My notes</div>
    <h2 id="st-detail-title">${d.title}</h2><p>${d.intro}</p>
    <div class="st-pictures">${d.images.map(([src,alt,text])=>`<figure><a href="assets/${src}" target="_blank" rel="noopener" aria-label="Enlarge in a new tab. ${alt}"><img src="assets/${src}" alt="${alt}"></a><figcaption>${text}</figcaption></figure>`).join('')}</div>
    <p class="st-test"><strong>How I’d test it</strong> ${d.test}</p>
    <a href="${d.href}">${d.link} ${api.icon('right')}</a>
  `,'notes')
}

function estimateTime(sheet,api){
  const dialog=showDetail(sheet,api,`
    <div class="st-label">NVIDIA · Time estimate</div>
    <h2 id="st-detail-title">Time saved on NFR orders</h2>
    <p>Each order took two hours by hand and 30 minutes with my Python script. Adjust the order count to compare the totals.</p>
    <div class="st-times"></div>
  `,'calculator')
  timeSaved(dialog.querySelector('.st-times'))
}

function timeSaved(box){
  box.innerHTML=`<label for="st-n">NFR orders</label><output for="st-n"></output>
    <input type="range" id="st-n" min="1" max="20" value="5">
    <div class="st-bars"><p>By hand <strong></strong></p><i></i>
    <p>With my script <strong></strong></p><i></i></div>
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
