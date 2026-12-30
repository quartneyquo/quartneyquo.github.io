// Stories use public project notes. The exercises are local examples and never
// submit an order, contact a service or add stamps to the visitor’s real trail.
import {icon as pin} from './pins.js?v=souvenirs'
import {challenges,canTest,testPlan} from './studio-cases.js?v=your-turn'

const portfolio='../portfolio/assets/'
const walkthrough='../project-previews/pacamoney.gif'
const storyKey='paca.journal.studio'
const legacy=['pearle','village','sketchbook']

const stories=[
  {
    id:'pearle', name:'Pearle', badge:pin('pearle'), role:'Founder & product lead',
    title:'I made one stop easy to change.',
    problem:'I was usually the friend piecing a trip together. When I interviewed other travelers, I recognized my own group chat. Everyone had Instagram saves. One person still had to turn them into a day.',
    move:'I asked for dates, a destination and preferences. Then I used AI to pull a place and an activity from each caption. A post about a café could become a stop on Tuesday.',
    why:'If a friend tapped “Skip it,” I wanted to know what they meant. I put <mark>the vote on the stop</mark> and let anyone move or replace it without regenerating the trip.',
    check:'Could a friend swap the Louvre, keep lunch and tell everyone exactly what changed?',
    note:['How did a post become a stop?','Imagine a caption that says “Get the hot chocolate at Angelina in Paris.” I used language models to pull out both the place and the activity. Saving the café alone would lose the reason my friend wanted to go there.'],
    tryLabel:'Swap a stop in Paris',
    result:'I shipped Pearle in <strong>10 weeks</strong> and refined it with 25+ travelers. Pearle generated <strong>3,900+ itineraries</strong> in beta.',
    more:'See the original screens', exercise:paris,
    detail:{
      title:'What I left up to friends',
      intro:'A whole day looks tidy in a single block of text. But if a friend votes “skip,” what do they mean? I put the vote on the individual activity.',
      images:[['jr-trip.png','Pearle’s original trip assistant asking where the group wants to go.','I asked about the destination, dates and preferences before planning a day.'],['jr-plan.jpeg','The Louvre and Le Marais in the original itinerary, with Edit, Love it and Skip it controls.','Friends could vote on the Louvre or edit that visit while leaving Le Marais alone.']],
      test:'If a post just says “best coffee ever,” there’s no place to put on a map. I’d leave that stop for a friend to fill in.',
      href:'../#pearle', link:'Pearle on my portfolio'
    }
  },
  {
    id:'nvidia', name:'NVIDIA', badge:pin('nvidia'), role:'Software operations analyst',
    title:'I started with the specialists.',
    problem:'My teammates knew what to order. They got stuck translating a license request into the fields our sales system expected. A few people were doing that translation for everyone.',
    move:'I sat with those specialists and <mark>mapped each detail to a field</mark>. I built a form that let teammates describe the license in terms they already knew.',
    why:'I gave Python the repetitive work of formatting those details for the order system. In this sample, converting two years to months is a rule. Choosing a missing term would be a guess.',
    check:'Could two people use the same request and get the same order? Where would your plan ask a person for help?',
    note:['Why build a form as well as a script?','A script needs consistent inputs. The form gave each piece of the request a home. That let me put the translation in the code once, so the next teammate could focus on the request in front of them.'],
    tryLabel:'Try the sample form',
    result:'At least <strong>three teammates</strong> could finish an order on their own in <strong>30 minutes</strong>, saving 90 minutes per order.',
    more:'Calculate the time saved', exercise:orders,
    detail:{
      title:'What does 90 minutes add up to?',
      intro:'I compared the time it took to finish one order by hand with the time it took using my tool. Move the slider to see what that difference means over several orders.',
      test:'Give two teammates the same sample request. Can both produce the same order without asking a specialist? I’d try a request with a missing detail next.',
      href:'../#nvidia',link:'My work at NVIDIA'
    }
  },
  {
    id:'valley', name:'AI Valley', badge:pin('valley'), role:'Chief operating officer',
    title:'I made the workshop optional.',
    problem:'I designed Build What You Love for women and nonbinary builders. A single opening session would make a prepared team wait, while a first-timer might still need help afterward.',
    move:'I gave people <mark>different ways to start</mark>. A workshop covered the tools. A mentor could help with one specific problem. Teams with a plan could go straight to work.',
    why:'In the exercise you only had two activities. At the actual event we offered all three paths, and people outside San Francisco could build and submit online.',
    check:'Where would someone go if they got stuck ten minutes after skipping the workshop? Could they still get help from home?',
    note:['What did people end up building?','We had over 500 registrations. The part I’d show you is what came out of the room. The winning team, Equilibrium AI, used Replit and BEM to turn purchase orders and shipping labels into carbon estimates for individual products.'],
    tryLabel:'Try each arrival',
    result:'We brought together <strong>150+ participants</strong> in person and online. Teams submitted <strong>49 projects</strong>.',
    more:'See the event album', exercise:arrivals, href:'#museum/love/album'
  },
  {
    id:'village', name:'Paca Village', badge:'<img src="assets/jr-house.webp" alt="">', role:'Designer & developer',
    title:'I kept a still frame handy.',
    problem:'I wanted a visitor to understand PacaMoney before opening another tab. A screenshot showed the numbers, but it couldn’t show what changed after a tap.',
    move:'I added a short walkthrough with <mark>a pause button</mark>. If you’re trying to read how much you spent on groceries, the last thing you want is the screen changing under you.',
    why:'I kept the still for visitors who prefer less motion and for times when the animation fails. The app link works independently of the preview.',
    check:'If the walkthrough never plays, can you see a sample budget and get to the app? What if you want to stop on one frame?',
    note:['How do you pause a moving image?','The walkthrough is a GIF, so there’s no built-in pause button. I use a canvas to take a picture when you tap pause. If the browser can’t capture it, I already have the original screenshot to show you.'],
    tryLabel:'Test the preview',
    result:'I used this preview for <strong>five village apps</strong>. You can peek at a budget in PacaMoney or a flashcard in Paca中文 before opening either one.',
    more:'See the village in action', exercise:village, href:'../paca-village/#pacamoney'
  },
  {
    id:'sketchbook', name:'My portfolio', badge:'<img src="assets/panchita.webp" alt="">', role:'Designer & developer',
    title:'I gave each place its own stamp.',
    problem:'A count of five tells you how close you are. It can’t tell you which stop you missed. I wanted the passport to answer both questions, even if you took a different route.',
    move:'I gave every stop an ID and saved the IDs in <mark>a set in the browser</mark>. Add AI Valley three times and it still takes up one spot. Compare the set with the full list and you can see what’s left.',
    why:'That let me keep the walk open-ended. Come back tomorrow in the same browser and the stamps are there. Name and save the finished postcard right on your device.',
    check:'Can you tell which stop is missing after five visits? What happens when you go back to the first stop tomorrow?',
    note:['How does the postcard get made?','Once all six places are in the set, I draw the Bay, Opaca, the stamps and an optional name on a 1,500 × 1,000 canvas. The browser turns that drawing into a picture you can save without sending me your name.'],
    tryLabel:'Try the stamp book',
    result:'Collect <strong>six different stamps</strong> and the browser draws a San Francisco postcard you can personalize and save.',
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

// Drafts belong to one open notebook. Only the project ID and existing
// passport stamps persist. The reveal is reached through a tested plan.
function newDraft(){
  return {write:false,text:'',values:{},step:'plan'}
}

function artwork(id){
  switch(id){
    case 'pearle':return `<div class="st-paris"><div><img src="${portfolio}travel-world.webp" alt=""></div><img src="assets/opaca-pearle.webp" alt=""></div>`
    case 'nvidia':return `<div class="st-renewal"><div><b>Renewal request</b>12 seats · 2 years</div><img src="assets/opaca-nvidia.webp" alt=""></div>`
    case 'valley':return `<div class="st-snapshot"><img src="assets/01-Build-What-You-Love.webp" alt=""></div>`
    case 'village':return `<div class="st-door"><img src="assets/jr-house.webp" alt=""><img src="assets/panchita.webp" alt=""></div>`
    case 'sketchbook':return `<div class="st-snapshot"><img src="assets/jr-bay.webp" alt=""></div>`
  }
}

function groupMarkup({key,question,numbers,options,pick}){
  if(numbers)return `<fieldset><legend>${question}</legend>
    <div class="st-entries">${numbers.map(([field,label])=>`<label>${label}
      <input type="text" inputmode="numeric" name="${field}" maxlength="3" pattern="[1-9][0-9]{0,2}" required aria-describedby="st-range"></label>`).join('')}</div>
    <p id="st-range">Use whole numbers from 1 to 999.</p></fieldset>`
  const hasDetails=options.some(o=>o[2])
  return `<fieldset><legend>${question}</legend>
    <div class="st-choices ${hasDetails?'st-lines':'st-compact'}">
      ${options.map(([value,title,detail])=>`<label>
        <input type="${pick?'checkbox':'radio'}" name="${key}" value="${value}" ${pick?'':'required'}>
        <span>${title}${detail?`<small>${detail}</small>`:''}</span>
      </label>`).join('')}
    </div>
    ${pick?'<p class="st-picked" role="status"></p>':''}</fieldset>`
}

function plan(sheet,c,draft,api,change){
  sheet.innerHTML=`<section class="st-brief">
    <div class="st-label">1 of 3 &nbsp;·&nbsp; The brief</div>
    <h2 id="st-question">${c.title}</h2>
    <p>${c.brief}</p>
    <div class="st-art" aria-hidden="true">${artwork(sheet.dataset.case)}</div>
    <p class="st-goal"><strong>Your goal</strong>${c.goal}</p>
  </section>
  <form class="st-task" aria-labelledby="st-plan-title" autocomplete="off">
    <h2 id="st-plan-title">${draft.write?'Write your own plan':c.desk}</h2>
    ${draft.write?`<div class="st-write">
        <label for="st-idea">What would you do first, and why?</label>
        <textarea id="st-idea" maxlength="480" rows="6" required aria-describedby="st-privacy" placeholder="I’d start by…"></textarea>
        <p id="st-privacy">Your idea stays in this open notebook. It won’t be sent or graded.</p>
      </div>`:c.groups.map(groupMarkup).join('')}
    <div class="st-controls">
      <button type="submit" class="st-action" disabled>Test my plan ${api.icon('right')}</button>
      <button type="button" data-mode>${draft.write?'Use guided choices':'Write my own plan'}</button>
    </div>
    <p class="st-after">Try a scenario, then see how I solved it.</p>
  </form>`
  const form=sheet.querySelector('form')
  const submit=form.querySelector('[type=submit]')
  const inputs=[...form.querySelectorAll('input')]
  if(draft.write)form.querySelector('textarea').value=draft.text
  for(const input of inputs){
    const value=draft.values[input.name]
    if(input.type==='text')input.value=value||''
    else input.checked=input.type==='checkbox'?value?.includes(input.value)??false:value===input.value
  }
  function update(){
    if(draft.write)draft.text=form.querySelector('textarea').value
    else for(const group of c.groups){
      const {key,pick,numbers}=group
      if(numbers){
        for(const [field] of numbers)draft.values[field]=form.elements.namedItem(field).value
      }else if(pick){
        const choices=inputs.filter(input=>input.name===key)
        const checked=choices.filter(input=>input.checked).map(input=>input.value)
        draft.values[key]=checked
        const full=checked.length===pick
        for(const input of choices)input.disabled=full&&!input.checked
        form.querySelector('.st-picked').textContent=`${checked.length} of ${pick} chosen${full?' · Uncheck one to swap.':''}`
      }else draft.values[key]=form.elements.namedItem(key).value
    }
    submit.disabled=!canTest(c,draft)
  }
  update()
  form.oninput=update
  form.onsubmit=e=>{
    e.preventDefault()
    update()
    if(canTest(c,draft))change('test')
  }
  form.querySelector('[data-mode]').onclick=()=>{
    draft.write=!draft.write
    change('plan',draft.write?'textarea':'#st-plan-title')
  }
}

function testScenario(sheet,c,result,api,change){
  sheet.innerHTML=`<section class="st-brief">
    <div class="st-label">2 of 3 &nbsp;·&nbsp; A test run</div>
    <h2 id="st-question">${c.surprise}</h2>
    <p>${c.situation}</p>
    ${result.trace?`<dl class="st-trace">${result.trace.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`:
      `<div class="st-art" aria-hidden="true">${artwork(sheet.dataset.case)}</div>`}
  </section>
  <section class="st-task st-review">
    <h2>Your plan</h2><blockquote class="st-summary"></blockquote>
    ${result.effects?result.effects.map(([key,text])=>`<div><h3>${key}</h3><p>${text}</p></div>`).join(''):
      `<div><h3>Put your idea to the test</h3><ol>${result.questions.map(q=>`<li>${q}</li>`).join('')}</ol></div>`}
    <div class="st-controls">
      <button type="button" class="st-action" data-see>See how I solved it ${api.icon('right')}</button>
      <button type="button" data-edit>Edit my plan</button>
    </div>
  </section>`
  sheet.querySelector('.st-summary').textContent=result.summary
  sheet.querySelector('[data-edit]').onclick=()=>change('plan','#st-plan-title')
  sheet.querySelector('[data-see]').onclick=()=>change('reveal')
}

function reveal(sheet,s,result,api,change){
  sheet.innerHTML=`<section class="st-writing" aria-labelledby="st-question">
    <div class="st-label">3 of 3 &nbsp;·&nbsp; ${s.role}</div>
    <h2 id="st-question">${s.title}</h2>
    <p>${s.problem}</p>
    <p>${s.move}</p>
    <p>${s.why}</p>
  </section>
  <div class="st-outcome">
    <p class="st-result">${s.result}</p>
    <div class="st-sources">
      ${s.href?`<a href="${s.href}">${s.more} ${api.icon('right')}</a>`:`<button type="button" aria-haspopup="dialog">${s.more} ${api.icon('right')}</button>`}
    </div>
  </div>
  <section class="st-task st-review st-compare" aria-labelledby="st-compare-title">
    <div class="st-compare-top"><h2 id="st-compare-title">Your plan &amp; mine</h2>
      <img src="assets/${s.id==='village'?'jr-house':s.id==='sketchbook'?'panchita':'opaca-'+s.id}.webp" alt=""></div>
    <blockquote class="st-summary"></blockquote>
    ${result.comparison?result.comparison.map(text=>`<p>${text}</p>`).join(''):`<div><h3>What I’d check</h3><p>${s.check}</p></div>`}
    <details class="st-extra"><summary>${s.note[0]}</summary><p>${s.note[1]}</p></details>
    <div class="st-controls">
      <button type="button" class="st-action" data-try>${s.tryLabel} ${api.icon('right')}</button>
      <button type="button" data-retry>Try another plan</button>
    </div>
  </section>
  <section class="st-practice" aria-labelledby="st-try" hidden></section>`
  if(s.detail)sheet.querySelector('.st-sources button').onclick=()=>notes(sheet,s,api)
  sheet.querySelector('.st-summary').textContent=result.summary
  sheet.querySelector('[data-retry]').onclick=()=>change('plan')
  const comparison=sheet.querySelector('.st-compare')
  const practice=sheet.querySelector('.st-practice')
  const tryButton=sheet.querySelector('[data-try]')
  tryButton.onclick=()=>{
    if(!practice.firstElementChild){
      s.exercise(practice,api)
      const back=document.createElement('button')
      back.type='button'
      back.className='st-compare-back'
      back.textContent='Back to comparison'
      back.onclick=()=>{
        practice.hidden=true
        comparison.hidden=false
        tryButton.focus({preventScroll:true})
        comparison.scrollIntoView({block:'nearest'})
      }
      practice.append(back)
    }
    comparison.hidden=true
    practice.hidden=false
    focusStep(practice.querySelector('h3'),practice)
  }
}

function focusStep(target,section){
  if(target.matches('h1,h2,h3'))target.tabIndex=-1
  target.focus({preventScroll:true})
  section.scrollIntoView({block:'nearest'})
}

export function studio(root,api){
  const drafts=stories.map(newDraft)
  let index=initialStory()
  root.innerHTML=`<section class="st-desk" aria-labelledby="st-title">
    <header class="st-heading">
      <div class="st-label">Behind the scenes</div>
      <h1 id="st-title"></h1>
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
    const c=challenges[s.id]
    const draft=drafts[index]
    const heading=root.querySelector('#st-title')
    function show(step,target){
      const tested=step!=='plan'&&testPlan(c,draft)
      if(!tested)step='plan'
      draft.step=step
      sheet.dataset.step=step
      if(step==='plan'){
        heading.innerHTML='How would <em>you solve it?</em>'
        plan(sheet,c,draft,api,show)
      }else if(step==='test'){
        heading.innerHTML='What <em>happens next?</em>'
        testScenario(sheet,c,tested,api,show)
      }else{
        heading.innerHTML='How I <em>solved it</em>'
        reveal(sheet,s,tested,api,show)
        api.earn('studio:'+s.id)
      }
      if(target){
        focusStep(sheet.querySelector(target),sheet.querySelector('.st-task'))
      }else if(target!==false){
        heading.tabIndex=-1
        heading.focus({preventScroll:true})
        root.querySelector('.st-heading').scrollIntoView({block:'start'})
      }
    }
    show(draft.step,false)
    turns[0].querySelector('span').textContent=stories[(index+count-1)%count].name
    turns[1].querySelector('span').textContent=stories[(index+1)%count].name
    root.querySelector('.st-count').textContent=`Project ${index+1} of ${count}`
    history.replaceState(null,'','#studio/'+s.id)
    try{sessionStorage.setItem(storyKey,s.id)}catch{}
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

function notes(sheet,s,api){
  const d=s.detail
  const dialog=document.createElement('dialog')
  dialog.className='st-notes'
  dialog.setAttribute('aria-labelledby','st-detail-title')
  dialog.innerHTML=`<div>
    <button type="button" aria-label="Close notes" autofocus>${api.icon('close')}</button>
    <div class="st-label">${s.name} &nbsp;·&nbsp; My notes</div>
    <h2 id="st-detail-title">${d.title}</h2><p>${d.intro}</p>
    ${d.images?`<div class="st-pictures">${d.images.map(([src,alt,text])=>`<figure><a href="assets/${src}" target="_blank" rel="noopener" aria-label="Enlarge in a new tab. ${alt}"><img src="assets/${src}" alt="${alt}"></a><figcaption>${text}</figcaption></figure>`).join('')}</div>`:'<div class="st-times"></div>'}
    <p class="st-test"><strong>How I’d test it</strong> ${d.test}</p>
    <a href="${d.href}">${d.link} ${api.icon('right')}</a>
  </div>`
  sheet.append(dialog)
  if(!d.images)timeSaved(dialog.querySelector('.st-times'))
  dialog.onclose=()=>dialog.remove()
  dialog.querySelector('button').onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  dialog.showModal()
}

function timeSaved(box){
  box.innerHTML=`<label for="st-n">Sample orders</label><output for="st-n"></output>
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
  box.innerHTML=`<div class="st-order-head">
    <img src="assets/opaca-nvidia.webp" alt="">
    <div><h3 id="st-try">From request to order</h3>
    <p class="st-hint">Try a fictional license request.</p></div></div>
    <div class="st-slip">
      <div class="st-label">Sample request</div>
      <div class="st-request">
        <label>Seats to renew
          <select aria-label="Seats to renew"><option>5</option><option selected>12</option><option>30</option></select>
        </label>
        <label>License term
          <select aria-label="License term"><option value="1">1 year</option><option value="2" selected>2 years</option><option value="3">3 years</option><option value="">Missing</option></select>
        </label>
      </div>
      <dl class="st-fields">
        <div><dt>Order type</dt><dd>—</dd></div>
        <div><dt>Quantity</dt><dd>—</dd></div>
        <div><dt>Duration</dt><dd>—</dd></div>
      </dl>
      <button class="st-action" type="button">Format the order</button>
    </div>
    <p class="st-feedback" role="status">Which details can a rule fill in for you?</p>`
  const [seats,years]=box.querySelectorAll('select')
  const [type,quantity,duration]=box.querySelectorAll('dd')
  const button=box.querySelector('button')
  const response=box.querySelector('[role="status"]')
  let lastTerm=years.value,formatted=false
  function format(){
    formatted=true
    type.textContent='Renewal'
    quantity.textContent=seats.value
    duration.classList.toggle('st-missing',!years.value)
    if(years.value){
      lastTerm=years.value
      duration.textContent=Number(years.value)*12+' months'
      button.textContent='Try a missing term'
      response.textContent=`${seats.value} seats for ${duration.textContent}. A rule can convert years to months, but what if the term is missing?`
    }else{
      duration.textContent='Check term'
      button.textContent='Restore the term'
      response.textContent='I’d pause here and ask how long to renew. A default could turn a missing detail into the wrong order.'
    }
  }
  button.onclick=()=>{
    if(formatted)years.value=years.value?'':lastTerm
    format()
  }
  box.onchange=()=>{if(formatted||!years.value)format()}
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
