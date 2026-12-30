import {lookFor} from './wardrobe.js?v=souvenirs'
import {time,museum,catalog,link,label,icon,accessories,drawPins,togglePin} from './pins.js?v=souvenirs'

const known=items=>Array.isArray(items)?Array.from(new Set(items.filter(x=>typeof x==='string' && Object.hasOwn(catalog,x)))):[]
export function installKeepsakes(api){
  const key='pacaverse.souvenirs.v1'
  let found=[],wear=[],era='',chosen='pearle',recipient='',view='',timer,cardToken=0
  function restore(){
    const raw=api.read(key)
    if(!raw)return
    found=known(raw.found)
    wear=known(raw.wear).filter(id=>found.includes(id)).slice(-3)
    era=Object.hasOwn(time,raw.era)&&found.includes(raw.era)?raw.era:''
  }
  restore()
  const has=id=>found.includes(id)
  const rooms=()=>new Set(found.filter(id=>museum[id]&&id!=='firefly').map(id=>museum[id].room))
  const nightReady=()=>rooms().size===5
  const panel=document.createElement('dialog')
  panel.className='ks-book'
  panel.setAttribute('aria-labelledby','ks-title')
  document.body.append(panel)
  const notice=document.createElement('div')
  notice.className='ks-notice'
  notice.setAttribute('role','status')
  notice.setAttribute('aria-live','polite')
  function dismiss(){clearTimeout(timer);notice.remove()}
  function toast(id,unlock){
    dismiss()
    const active=document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('dialog')||document.body
    active.append(notice)
    if(notice.showPopover){
      notice.popover='manual'
      try{notice.showPopover()}catch{notice.removeAttribute('popover')}
    }
    notice.innerHTML=icon(id)+`<span><b>${label(id)} pinned!</b><small>${found.length===16?'Collection complete! Your postcard has a gold seal.':unlock?'Secret exhibition unlocked':'Opaca’s bag · '+found.length+' of 16 souvenirs'}</small></span>`
    timer=setTimeout(dismiss,unlock||found.length===16?3400:2450)
  }
  function avatar(when='',pinsOnBag=wear){
    const art=lookFor(when)
    const pins=pinsOnBag.length?' wearing '+pinsOnBag.map(label).join(', '):''
    return `<span class="ks-buddy" role="img" aria-label="Opaca in ${art.description}${pins}" style="--paca-run:url('${art.run}')"><img src="${art.still}" alt="" draggable="false">${accessories(art,pinsOnBag)}</span>`
  }
  function dressWalker(coat){
    // A flower crown has its own fit on the original portrait.
    const art=lookFor(coat.parentElement.classList.contains('crowned')?'':era)
    coat.style.setProperty('--paca-still',`url('${art.still}')`)
    coat.style.setProperty('--paca-run',`url('${art.run}')`)
    const eyes=coat.querySelector('.soft-eyes')
    if(eyes)eyes.style.translate=art.eyes.map(v=>v*100/418+'%').join(' ')
    const nap=coat.querySelector('.nap-portrait')
    if(nap&&nap.getAttribute('src')!==art.nap)nap.src=art.nap
    coat.querySelector('.roaming-charms')?.remove()
    if(wear.length)coat.insertAdjacentHTML('beforeend',`<span class="roaming-charms">${accessories(art,wear)}</span>`)
  }
  function changed(){
    api.save(key,{found,wear,era})
    window.dispatchEvent(new CustomEvent('pv-keepsakes'))
  }
  function clip(id){
    wear=togglePin(wear,id)
  }
  function collect(id){
    if(!Object.hasOwn(catalog,id)||has(id))return false
    const before=nightReady()
    found.push(id)
    chosen=id
    clip(id)
    if(time[id])era=id
    changed()
    toast(id,!before&&nightReady())
    return true
  }
  const q=selector=>panel.querySelector(selector)
  function shelf(group,title){
    const ids=Object.keys(group)
    const row=items=>items.map(id=>`<button type="button" data-pin="${id}" class="ks-place${has(id)?'':' ks-missing'}" aria-label="${label(id)}, ${has(id)?'toggle on bag':'find at '+catalog[id].place}" ${has(id)?'aria-pressed="'+wear.includes(id)+'"':''}>${icon(id)}<i aria-hidden="true"></i></button>`).join('')
    return `<div class="ks-case"><h3>${title} <small>${ids.filter(has).length} / 8</small></h3><div class="ks-row"><div>${row(ids.slice(0,4))}</div><div>${row(ids.slice(4))}</div></div></div>`
  }
  function selectOutfit(){
    const unlocked=Object.keys(time).filter(has)
    return unlocked.length?`<label class="ks-outfit">Outfit<select aria-label="Opaca’s souvenir outfit"><option value="">Everyday</option>${unlocked.map(id=>`<option value="${id}" ${id===era?'selected':''}>${id==='codex'?'Codex hoodie':time[id].place}</option>`).join('')}</select></label>`:''
  }
  function cabinet(){
    return `<div class="ks-workshop">
      <div class="ks-preview">
        <div class="ks-portrait">${avatar(era)}</div>${selectOutfit()}
        <a class="ks-wardrobe" href="#wardrobe">See all outfits →</a>
      </div>
      <div class="ks-columns">
        <p>${found.length===16?'<b>All 16! Your postcard has a gold seal.</b> ':''}${found.length?'Tap a pin to wear or remove it. A fourth pin replaces the oldest.':'Pick a souvenir to see where to find it.'} <a class="ks-all-pins" href="#pins">Try all 16 pins →</a></p>
        ${shelf(time,'Time Machine')}${shelf(museum,'AI Valley Museum')}
      </div>
      <div class="ks-details" aria-live="polite"></div>
      </div>
      <div class="ks-tail">${nightReady()?'<button type="button" data-page="secret">✦ Enter the secret exhibition →</button>':`<span>Secret exhibition · Collect a souvenir from each event (${rooms().size}/5).</span>`}
      <a href="#museum/night">Museum after dark →</a></div>`
  }
  function details(){
    const id=chosen
    q('.ks-details').innerHTML=icon(id)+`<span><strong>${label(id)}</strong><small>${!has(id)?'Waiting for you':wear.includes(id)?'On Opaca’s bag':'On the shelf'}</small></span><a href="${link(id)}">${catalog[id].place} →</a>`
    panel.querySelectorAll('[data-pin]').forEach(b=>{
      b.classList.toggle('ks-current',b.dataset.pin===id)
      if(has(b.dataset.pin))b.setAttribute('aria-pressed',wear.includes(b.dataset.pin))
    })
    q('.ks-portrait').innerHTML=avatar(era)
    q('.ks-tail a').hidden=id==='firefly'
  }
  const prototypes=[
    ['pearle','jr-trip.png','Pearle','One friend has a folder full of saved posts. Another wants to skip the Louvre. What happens to lunch?','Pearle turned saved places into individual stops. Friends could swap one without losing the rest of the day.'],
    ['village','jr-house.webp','Paca Village','A cottage can tell you where an app lives. Can it show what the app does?','The first still previews arrived 44 minutes after the village’s first commit. Thirteen minutes later the previews could move.'],
    ['sketchbook','jr-dusk.webp','The Bay sketchbook','How do you take a walk home with you?','Six stops became six stamps. A day and night switch changed the view, and a postcard made the walk yours.']
  ]
  // Replay design edge cases from the Studio briefs, not historical bug reports.
  const experiments = {
    pearle:['Remove the place name','“Lunch at Le Marais” → “Lunch”','A guess adds the wrong stop. Leave the location blank until a friend fills it in.'],
    village:['Block the animation','The walkthrough won’t load.','An empty doorway would strand the visitor. Keep the still image and a link to the app.'],
    sketchbook:['Visit the same stop six times','Six visits · One unique stop','A simple counter would unlock the postcard too soon. Count each stop only once.']
  }
  function secret(){
    return `<section class="ks-secret"><p>Lift a print to see what changed, then try a simulated failure from the design studio.</p><div>
      ${prototypes.map(([id,file,title,problem,solution])=>`<details><summary><img src="assets/${file}" alt=""><b>${title}</b><span>${problem}</span><i>Lift the print +</i></summary><p>${solution}</p>
        <button type="button" data-test="${id}" aria-expanded="false">${experiments[id][0]}</button>
        <p class="ks-result" hidden><strong>${experiments[id][1]}</strong>${experiments[id][2]}</p>
        <a href="#studio/${id}">Visit the studio →</a></details>`).join('')}
      </div><a href="#museum/night">Back to the museum after dark →</a></section>`
  }
  function postcard(){
    return `<div class="ks-send"><canvas width="1536" height="1024" aria-label="San Francisco postcard with Opaca and your selected souvenirs"></canvas>
      <div class="ks-form"><label>Who’s it for?<input type="text" placeholder="Your name or a friend’s" maxlength="32" autocomplete="off" spellcheck="false"></label>
      <a class="ks-download" download="Opacas-postcard.png" aria-disabled="true">Preparing…</a></div><small class="ks-note" role="status"></small></div>`
  }
  function show(page){
    if(page==='secret'&&!nightReady())page='shelf'
    view=page
    cardToken++
    const onShelf=view==='shelf'
    panel.innerHTML=`<header>
      <div><small>Opaca’s souvenirs · ${found.length} / 16</small>
      <h2 id="ks-title">${onShelf?'My collection':view==='card'?'A postcard from the Bay':'Before the final cut'}</h2></div>
      <button type="button" data-close aria-label="Close collection">×</button>
    </header>
    <div class="ks-content">${onShelf?cabinet():view==='card'?postcard():secret()}</div>
    <footer>${onShelf?`<span>${wear.length} of 3 pins on the bag</span>`:'<button type="button" data-page="shelf">← My collection</button>'}
    ${view==='card'?'':'<button type="button" class="ks-make" data-page="card">Make a postcard →</button>'}</footer>`
    if(onShelf)details()
    if(view==='card'){
      const input=q('input')
      input.value=recipient
      input.oninput=()=>{recipient=input.value;preview(true)}
      q('.ks-download').onclick=e=>{if(!e.currentTarget.hasAttribute('href'))e.preventDefault()}
      preview()
    }
    if(panel.open)q('[data-close]').focus({preventScroll:true})
  }
  function open(page='shelf'){
    dismiss()
    chosen=found.at(-1)||'pearle'
    show(['secret','card'].includes(page)?page:'shelf')
    if(!panel.open)panel.showModal()
  }
  function refresh(){
    restore()
    if(panel.open)show(view)
  }
  panel.addEventListener('keydown',e=>e.stopPropagation())
  panel.addEventListener('close',()=>{if(!panel.open){cardToken++;panel.replaceChildren()}})
  panel.onchange=e=>{
    if(!e.target.matches('.ks-outfit select'))return
    era=e.target.value
    changed()
    details()
  }
  panel.onclick=e=>{
    if(e.target===panel){
      const r=panel.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
      return
    }
    const el=e.target.closest('a,button')
    if(!el)return
    if(el.matches('[data-close],a[href^="#"]'))panel.close()
    else if(el.dataset.page)show(el.dataset.page)
    else if(el.dataset.test){
      const result=el.nextElementSibling
      result.hidden=!result.hidden
      el.setAttribute('aria-expanded',String(!result.hidden))
      el.textContent=result.hidden?experiments[el.dataset.test][0]:'Undo the test'
    }
    else if(el.dataset.pin){
      chosen=el.dataset.pin
      if(has(chosen)){clip(chosen);changed()}
      details()
      q('footer span').textContent=wear.length+' of 3 pins on the bag'
    }
  }
  window.addEventListener('hashchange',()=>{if(panel.open)panel.close()})
  window.addEventListener('storage',e=>{
    if(e.key!==key)return
    restore()
    window.dispatchEvent(new CustomEvent('pv-keepsakes'))
    if(panel.open)show(view)
  })
  // Each asset is local. The name exists only in memory and in the saved picture.
  let paperAssets
  const load=url=>new Promise((resolve,reject)=>{
    const img=new Image()
    img.onload=()=>resolve(img)
    img.onerror=reject
    img.src=url
  })
  // Keep the on-screen card responsive while the full-size PNG is encoded.
  // On some browsers toBlob waits for idle time, even when the card is ready.
  async function encodeCard(canvas){
    if(typeof OffscreenCanvas!=='undefined'&&OffscreenCanvas.prototype.convertToBlob){
      try{
        const copy=new OffscreenCanvas(canvas.width,canvas.height)
        const context=copy.getContext('2d')
        if(context){
          context.drawImage(canvas,0,0)
          return await copy.convertToBlob({type:'image/png'})
        }
      }catch{ /* Use the original canvas if offscreen encoding is unavailable. */ }
    }
    return new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  }
  async function preview(typing=false){
    const token=++cardToken,canvas=q('canvas'),download=q('.ks-download')
    download.removeAttribute('href')
    download.setAttribute('aria-disabled','true')
    download.textContent='Preparing…'
    q('.ks-note').textContent=''
    try{
      const art=lookFor(era)
      paperAssets??=Promise.all([
        load('assets/jr-bay.webp'),load(art.still),
        Promise.all(wear.map(id=>load(catalog[id].src))),
        document.fonts.load('56px News'),document.fonts.load('88px Madi'),document.fonts.load('600 22px DM')
      ])
      const [bay,paca,pinImages]=await paperAssets
      if(token!==cardToken)return
      const c=canvas.getContext('2d')
      c.fillStyle='#fffaf0'
      c.fillRect(0,0,1536,1024)
      c.drawImage(bay,0,0)
      c.strokeStyle='#bc9278'
      c.lineWidth=3
      c.strokeRect(24,24,1488,976)
      c.strokeStyle='#d5bc9c'
      c.lineWidth=1
      c.strokeRect(32,32,1472,960)
      c.fillStyle='#a15d54'
      c.font='600 22px DM'
      c.fillText('P A C A V E R S E    /    S A N   F R A N C I S C O',79,104)
      c.fillStyle='#584342'
      c.font='56px News'
      c.fillText('A little sunshine for',76,187)
      c.fillStyle='#a15d54'
      c.font='108px Madi'
      c.fillText(recipient.trim()||'you',80,289,720)
      c.beginPath()
      c.ellipse(519,903,166,23,0,0,Math.PI*2)
      c.fillStyle='#775a4521'
      c.fill()
      c.drawImage(paca,278,463,478,478)
      c.save()
      c.translate(278,463)
      c.scale(478/418,478/418)
      drawPins(c,art,wear,pinImages)
      c.restore()
      c.fillStyle='#fff9ebed'
      c.fillRect(879,807,573,137)
      c.fillStyle='#584342'
      c.font='600 22px DM'
      c.fillText('WITH LOVE FROM',912,852)
      c.font='76px Madi'
      c.fillText('Opaca & Courtney',908,919,494)
      if(found.length===16){
        // A gold paper seal in the top right, clear of the recipient's name.
        c.save()
        c.translate(1352,181)
        c.rotate(.17)
        c.fillStyle='#e8c78b'
        c.beginPath()
        for(let i=0;i<72;i++){
          const angle=i*Math.PI/36,r=i%2?101:108
          c.lineTo(Math.cos(angle)*r,Math.sin(angle)*r)
        }
        c.closePath()
        c.strokeStyle='#986a43'
        c.lineWidth=2
        c.fill()
        c.stroke()
        for(const radius of [92,85]){
          c.beginPath()
          c.arc(0,0,radius,0,Math.PI*2)
          c.stroke()
        }
        c.fillStyle='#644330'
        c.textAlign='center'
        c.font='600 19px DM'
        c.fillText('✦',0,-46)
        c.fillText('COLLECTOR',0,49)
        c.font='49px News'
        c.fillText('16/16',0,13)
        c.restore()
      }
      // Redraw on every keystroke, but only encode the latest name.
      if(typing)await new Promise(resolve=>setTimeout(resolve,180))
      if(token!==cardToken)return
      const blob=await encodeCard(canvas)
      if(token!==cardToken)return
      if(!blob)throw new Error('Empty postcard')
      release()
      saved=URL.createObjectURL(blob)
      download.href=saved
      download.textContent='Save postcard'
      download.removeAttribute('aria-disabled')
    }catch{
      if(token!==cardToken)return
      download.textContent='Unavailable'
      q('.ks-note').textContent='The artwork could not load. Reopen the postcard to try again.'
      paperAssets=null
    }
  }
  let saved
  function release(){
    if(saved)URL.revokeObjectURL(saved)
    saved=undefined
  }
  panel.addEventListener('close',()=>{if(!panel.open){release();paperAssets=null}})
  window.addEventListener('pv-keepsakes',()=>{paperAssets=null})
  return {avatar,collect,has,count:()=>found.length,open,nightReady,refresh,icon,name:label,
          outfit:()=>era,worn:()=>wear.slice(),dressWalker}
}
