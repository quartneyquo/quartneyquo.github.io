import {garden,picnicPage,bindPicnic,dressGuide} from './garden.js?v=nap'
import {createDoors} from './doors.js'
import {picnic} from './picnic.js?v=nap'
import {arrangeScene} from './handheld.js?v=33'
import {demo} from './demos.js'
import {town} from './town.js?v=33'
import {trail as originalTrail, artStyle} from './trail.js'
import {world as pacaworld} from './world.js?v=33'
import {woodland} from './woodland.js?v=nap'
import {mount as archive} from './museum.js?v=valley-first'
import {timeline as scrapbook} from './journal.js?v=valley-first'
import {studio,studioIds} from './studio.js?v=valley-first'
import {installKeepsakes} from './keepsakes.js?v=casebook'
import {pins} from './pins.js?v=souvenirs'
import {wardrobe} from './wardrobe.js?v=souvenirs'
import {timeMachine as timeline} from './clock.js?v=valley-first'
import {hall as museum} from './hall.js?v=valley-first'

const $=s=>document.querySelector(s)
const inner=$('#inner'),base=$('#base'),modal=$('#panel'),root=$('#view')
const paths={
 left:'<path d="m14.5 6-6 6 6 6"/>',right:'<path d="m9.5 6 6 6-6 6"/>',
 list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1"/>',

 passport:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="10" r="4.5"/><path d="M8.5 17.5h7M7.5 10h9M12 5.5q-4 4.5 0 9 4-4.5 0-9"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 star:'<path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10C8 11 11 8 12 2Z"/>',
 day:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 dusk:'<path d="M2 16h20M6 20h12m-12-4a6 6 0 1 1 12 0M12 3v3M4 8l2 2m14-2-2 2"/>',
 night:'<path d="M20 15A9 9 0 0 1 9 3 9.4 9.4 0 1 0 20 15ZM17 3v6m-3-3h6"/>',
 map:'<path d="m2 5 7-2 6 2 7-2v16l-7 2-6-2-7 2ZM9 3v16m6-14v16"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 pointer:'<path d="m4 3 6 17 3-7 7-3Z"/>',locate:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 5 2.2q-2 1-2 3m0 2.8v.2"/>',
 down:'<path d="m6 9 6 6 6-6"/>',medal:'<circle cx="12" cy="9" r="6.8"/><path d="M7.8 14.6 6 22l6-3 6 3-2-7.6M10 9l1.5 1.5 3-3"/>'
}
const icon=id=>`<svg class="pv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${paths[id]}</svg>`
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const houses=[
 ['travel','Panchita Airport',245,244,'Stamp your next trip','https://travel.courtneyko.com/'],
 ['bakery','Bakes by Paca',510,372,'Pack a cookie box','https://bakes.courtneyko.com/'],
 ['chef','PacaChef',217,521,'Cook breakfast','https://cook.courtneyko.com/'],
 ['language','Paca中文',640,232,'Practice Chinese','https://learn.courtneyko.com/'],
 ['plate','PacaPlate',849,265,'Build a plate','https://paca-plate.vercel.app/'],
 ['life','PacaLife',1170,225,'Plan a day','https://pacalife.app/'],
 ['arcade','Paca Arcade',1260,478,'Play Meadow Pairs','https://courtneyko.com/paca-village/arcade/'],
 ['care','PacaCare',939,492,'Take a moment'],
 ['money','PacaMoney',225,790,'Balance a budget','https://paca-money.vercel.app/'],
 ['job','PacaJob',515,700,'Practice an interview','https://pacajob.courtneyko.com/'],
 ['potluck','Paca Potluck',850,795,'Plan a potluck','https://potluck.courtneyko.com/'],
 ['holiday','Gratitude Garden',1200,850,'Grow a flower','https://courtneyko.com/paca-village/holiday/']
].map(([id,title,x,y,desc,url])=>({id,title,x,y,desc,url}))
// The world is organized by the three visible neighborhoods.
const districts=[
 {id:'harbor',name:'Harbor & Hearth',story:'Travel, cooking, baking and language.',color:'#b65d48',center:[395,425],ids:['travel','bakery','chef','language']},
 {id:'commons',name:'Meadow Commons',story:'The little rituals that make everyday life better.',color:'#54765f',center:[730,550],ids:['plate','life','arcade','care']},
 {id:'makers',name:'Maker’s Row',story:'Money, career, community and creative experiments.',color:'#726783',center:[850,835],ids:['money','job','potluck','holiday']}
]
const projectStories={
 travel:['Travel and curiosity','Panchita’s travel stories and digital passport connect the places Courtney has visited with the little alpaca who inspired this world.'],
 bakery:['Creativity and craft','Bakes by Paca turns Courtney’s love of baking into a real-world creative project, from decorated cookies to event orders.'],
 chef:['Everyday cooking','A recipe companion that helps make cooking approachable, with a small interactive recipe here.'],
 language:['Language and learning','A Chinese practice companion that brings vocabulary and conversation into bite-size daily practice.'],
 plate:['Food and habits','A playful way to organize what you eat and build a food diary.'],
 life:['A calmer daily routine','A personal planning app for bringing tasks and routines into one place.'],
 arcade:['Play and experimentation','A collection of small alpaca-inspired games that explore different interaction patterns and make room for play.'],
 care:['Personal wellbeing','A gentler space for reflection and self-care, separate from medical advice.'],
 money:['Money and decisions','A personal finance tool that turns everyday budgeting into something easier to understand.'],
 job:['Career and confidence','A job-search companion for organizing opportunities and preparing for interviews.'],
 potluck:['Community and gathering','An event companion that makes it easier to coordinate what guests are bringing.'],
 holiday:['Seasonal creativity','A small interactive garden in the spirit of the village’s seasonal experiences.']
}
houses.forEach(h=>{h.district=districts.find(d=>d.ids.includes(h.id)).id;h.story=projectStories[h.id]})
const treasures=[
 ["shell","Bay shell",142,285,"Near the little plane"],
 ["cherry","Cherry blossom",1315,275,"Among the pink branches"],
 ["gold","Gold coin",325,808,"On the edge of a golden roof"],
 ["ticket","Arcade ticket",1360,503,"By the arcade machines"],
 ["poppy","Poppy",1040,880,"In the meadow by the picnic table"],
 ["cookie","Sugar star",468,415,"Tucked into the icing"]
]
const prefix='pacaverse.stamps.v1',ids=houses.map(h=>h.id),trail=['ai-valley','nvidia','pearle','bakes','village','about']
const groups={picnic:['flowers'],return:ids,demo:ids,visit:ids,launch:ids,treasure:treasures.map(t=>t[0]),time:['ucsd','tipbrightly','wells','pearle','valley','nvidia','codex'],studio:studioIds,museum:['dogs','love','brunch','commerce','berlin'],sky:['spring','summer','autumn','winter','night'],trail}
const valid=new Set(Object.entries(groups).flatMap(([k,a])=>a.map(s=>k+':'+s)))
const awards=[
 ['First steps','Enter a building.',s=>s('visit')>0],
 ['Little maker','Try three app activities.',s=>s('demo')>=3],
 ['Treasure hunter','Find all six keepsakes.',s=>s('treasure')===6],
 ['Four seasons','Walk through all four seasons.',s=>s('sky',true)>=4],
 ['Night owl','Walk after dark.',(_,st)=>st.has('sky:night')],
 ['Curator','Explore all five exhibits or play their recaps.',s=>s('museum')===5],
 ['Time traveler','Open all seven memories.',s=>s('time')===7],
 ['Pin collector','Collect all 16 souvenirs for Opaca.',()=>api.keeps.count()===16],
 ['Under the hood','Open three project writeups in the Studio.',s=>s('studio')>=3],
 ['Village regular','Complete all twelve app activities.',s=>s('demo')===12]
]
const read=(k,defaultValue=null)=>{try{return JSON.parse(localStorage.getItem(k))??defaultValue}catch{return defaultValue}}
let durable=true
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{durable=false}}
let stamps=new Set()
function sync(){
 const old=read(prefix,[])
 if(Array.isArray(old))old.filter(s=>valid.has(s)).forEach(s=>stamps.add(s))
 try{const p=JSON.parse(localStorage.getItem('panchita-stamps-v2')||sessionStorage.getItem('panchita-stamps-v2')||'[]')
 for(const t of p)if(trail.includes(t))stamps.add('trail:'+t)}catch{}
}
sync()
const has=id=>stamps.has(id)
const count=(key,skipNight=false)=>groups[key].filter(t=>(!skipNight||t!=='night')&&has(key+':'+t)).length
const totalStamps=()=>count('demo')+count('trail')+count('picnic')
function score(){
 $('#tally').textContent=totalStamps()
 $('#tally').hidden=totalStamps()===0
 $('#passport').title='Passport stamps come from the portfolio trail, village and picnic.'
 $('#passport').setAttribute('aria-label',`Passport, ${totalStamps()} of 19 stamps`)
 world?.refresh?.()
 dressGuide(root,api)
 if(api.keeps)pinsInTown()
 document.querySelectorAll('.building').forEach(b=>b.classList.toggle('done',has('demo:'+b.dataset.id)))
 document.querySelectorAll('.treasure').forEach(b=>b.hidden=has('treasure:'+b.dataset.id))
}
let timer
function notice(text){let n=$('#notice');n.textContent=text;n.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>n.classList.remove('on'),3000)}
const won=()=>awards.map(a=>a[2](count,stamps))
function earn(id){
 sync()
 if(!valid.has(id)||has(id))return
 const prev=won()
 stamps.add(id);save(prefix,[...stamps]);score()
 const i=won().findIndex((q,i)=>q&&!prev[i])
 if(id.startsWith('demo:')&&$('#earned')){$('#earned').innerHTML=`<span class="pv-yes">${i>=0?awards[i][0]+' · ':''}Stamp collected!</span>`}
 else if(i>=0&&!modal.open&&!id.startsWith('studio:'))notice('Achievement unlocked · '+awards[i][0])
}
for(const event of ['storage','pageshow'])window.addEventListener(event,()=>{
 sync();score()
 if(modal.open&&inner.querySelector('.passport-pages')&&!inner.querySelector('.pv-backup:focus'))passport()
})
function panel(title,label,html,foot=''){
 $('#panelTitle').textContent=title;$('#kicker').textContent=label
 inner.innerHTML=html;base.innerHTML=foot;inner.scrollTop=0
 if(!modal.open)modal.showModal()
 $('#close').focus({preventScroll:true})
}
function close(){modal.close()}
$('#close').onclick=close
modal.addEventListener('close',()=>{if(!modal.open){inner.replaceChildren();base.replaceChildren()}})
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}})
function enter(h){
 earn('visit:'+h.id)
 panel(h.title,'Paca Village  ·  Mini app','',`<span role="status" id="earned">${has('demo:'+h.id)?'<span class="pv-yes">Stamp collected!</span>':'Play to earn a stamp'}</span>${h.url?`<a class="pv-btn" href="${h.url}" target="_blank" rel="noopener noreferrer" id="launch">Open full app</a>`:'<button class="pv-btn" id="leave">Back to town</button>'}`)
 if(h.url)$('#launch').onclick=()=>{earn('launch:'+h.id);$('#launch').textContent='Open again'}
 else $('#leave').onclick=close
 const project=document.createElement('section')
 project.className='pv-project-story'
 project.innerHTML='<div class="pv-project-thumb" style="'+crop(h.x,h.y)+'"></div><div><span>Made by Courtney</span><h3>'+h.story[0]+'</h3><p>'+h.story[1]+'</p></div>'
 inner.append(project)
 const activity=document.createElement('div')
 inner.append(activity)
 demo(activity,h.id,api)
}
function passport(){
 sync();score()
 const launched=houses.filter(h=>has('launch:'+h.id)||has('return:'+h.id)),wins=won()
 const labels=['AI Valley','NVIDIA','Pearle','Bakes by Paca','Side projects','About me']
 const stamp=({title,id,x,y})=>`<button class="pv-stamp ${has('demo:'+id)?'':'missing'}" data-app="${id}" aria-label="${title}, ${has('demo:'+id)?'collected':'try activity'}"><i style="${crop(x,y)}"></i>${title}</button>`
 const stopArt=i=>trail[i]==='bakes'?'bakes-mark.webp':'stop-'+(i+1)+'.webp'
 const stop=(id,i)=>`<a class="pv-stamp ${has('trail:'+id)?'':'missing'}" href="../#${id}" aria-label="${labels[i]}, ${has('trail:'+id)?'collected':'visit portfolio stop'}"><i style="background-image:url(../portfolio/assets/${stopArt(i)})"></i>${labels[i]}</a>`
 panel('Opaca’s passport',`${totalStamps()} of 19 stamps  ·  ${wins.filter(Boolean).length} award${wins.filter(Boolean).length===1?'':'s'}`,`
 <div class="passport-pages"><button type="button" class="passport-souvenirs"><span class="pass-buddy">${api.keeps.avatar(api.keeps.outfit())}</span><span><b>Opaca’s souvenirs</b><br>${api.keeps.count()} of 16 · Dress up &amp; make a postcard</span> →</button>
 ${picnicPage(api)}
 <h3>Portfolio trail <small>${count('trail')} / 6</small></h3>
 <div class="pv-stamps portfolio-stops">${trail.map(stop).join('')}</div>
 <h3>Village activities <small>${count('demo')} / 12</small></h3>
 <p>Pick a house and play its mini-app to earn a stamp.</p>
 <div class="pv-stamps">${houses.map(stamp).join('')}</div>
 <details><summary>My keepsakes &amp; achievements</summary>
 <h3>Hidden keepsakes · ${count('treasure')}/6</h3>
 <div class="pv-places">${treasures.map(([k,n,,,hint])=>`<div class="pv-award ${has('treasure:'+k)?'won':''}">${icon('star')}<span>${has('treasure:'+k)?n:'Hidden'}<small>${hint}</small></span></div>`).join('')}</div>
 <h3>Field notes</h3><p>${count('museum')}/5 exhibits explored · ${count('time')}/7 memories · ${count('studio')}/${studioIds.length} Studio stories · ${count('trail')}/6 portfolio stops</p>
 <h3>Achievements</h3>${awards.map(([title,hint],i)=>`<div class="pv-award ${wins[i]?'won':''}">${icon(wins[i]?'medal':'star')}<span>${title}${wins[i]?' · earned':''}<small>${hint}</small></span></div>`).join('')}
 <h3>Full apps</h3><p class="pv-fine">Only the app names you open from the village or bring back to this passport appear here. Your activity inside separate sites stays private.</p>
 <div class="pv-apps">${launched.length?launched.map(h=>h.url?'<a href="'+h.url+'" target="_blank" rel="noopener noreferrer">'+h.title+'</a>':'<span>'+h.title+'</span>').join(''):'No apps opened yet.'}</div>
 </details><details><summary>Transfer stamps to another browser</summary><p class="pv-fine">${durable?'Your stamps stay in this browser.':'Storage is unavailable. Copy your code before you leave.'} The code carries stamps and achievements. Pins, outfits, notes and app entries stay here.</p>
 <textarea class="pv-backup" rows="2" aria-label="Passport code" spellcheck="false" maxlength="3500"></textarea>
 <div class="pv-inline"><button id="export">Copy my code</button><button id="import">Add stamps from code</button></div><p id="result" role="status"></p>
 </details></div>`, '<a href="../">← Courtney’s portfolio</a><a href="#village-world" id="return-street">Paca Village →</a>')
 bindPicnic(api)
 inner.querySelector('.passport-souvenirs').onclick=()=>{close();api.keeps.open()}
 $('#return-street').onclick=close
 const field=$('.pv-backup'),status=$('#result')
 field.value='PAC1.'+btoa(JSON.stringify([...stamps]))
 $('#export').onclick=async()=>{field.value='PAC1.'+btoa(JSON.stringify([...stamps]));field.select();try{await navigator.clipboard.writeText(field.value);status.textContent='Copied your passport code.'}catch{status.textContent='Code selected. Use Copy to save it.'}}
 $('#import').onclick=()=>{
  try{let v=field.value.trim();if(!v.startsWith('PAC1.'))throw Error()
   let keys=JSON.parse(atob(v.slice(5)));if(!Array.isArray(keys)||!keys.every(s=>valid.has(s)))throw Error()
   sync();keys.forEach(s=>stamps.add(s));save(prefix,[...stamps]);save('panchita-stamps-v2',trail.filter(t=>has('trail:'+t)));score();passport();$('#kicker').textContent='Progress combined · '+totalStamps()+' stamps'
  }catch{status.textContent='That code doesn’t look complete. Paste a code beginning with PAC1.'}
 }
 inner.querySelectorAll('[data-app]').forEach(b=>b.onclick=()=>{close();goApp(b.dataset.app)})
}
function crop(x,y){const h=houses.find(h=>h.x===x&&h.y===y);return artStyle(h?.id??'life')}
$('#passport').onclick=passport
// Collapsible phone navigation leaves the illustration itself front and center.
const menu=$('#pv-menu'),mast=$('#mast'),destinations=$('#pv-destinations')
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open Pacaverse destinations');mast.classList.remove('menu-open')}
menu.onclick=()=>{const opened=menu.getAttribute('aria-expanded')==='true';if(opened){closeMenu();return}menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close Pacaverse destinations');mast.classList.add('menu-open')}
destinations.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()})
document.addEventListener('pointerdown',e=>{if(!mast.contains(e.target))closeMenu()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('menu-open')){closeMenu();menu.focus()}})
const compact=matchMedia('(max-width: 900px), (max-height: 540px)')
compact.addEventListener('change',closeMenu)
mast.addEventListener('focusout',e=>{if(e.relatedTarget&&!mast.contains(e.relatedTarget))closeMenu()})
const shade=document.createElement('div')
shade.className='menu-shade'
mast.after(shade)

let world,cleanup,active
const {door,launch}=createDoors(houses,{earn,enter,navigate:url=>location.assign(url)})
const api={door,launch,garden,passport,compact,picnic:settings=>picnic(root,api,settings),earn,has,notice,score,icon,enter,modal,panel,close,inner,base,read,save,crop,houses,treasures,districts}
api.keeps=installKeepsakes(api)
function pinsInTown(){
 const coat=root.querySelector('#world-paca>i,#trail-panchita>i')
 if(coat)api.keeps.dressWalker(coat)
}
window.addEventListener('pv-keepsakes',pinsInTown)
const resizeMast=()=>document.documentElement.style.setProperty('--mast-h',mast.offsetHeight+'px')
new ResizeObserver(resizeMast).observe(mast)
resizeMast()
function goApp(id){
 if(!world?.visit){location.hash='apps/'+id;return}
 world.visit(id)
}
function route(){
 closeMenu()
 const [hash,app]=location.hash.slice(1).split('/')
 if(hash==='village'&&!app){location.replace('https://courtneyko.com/paca-village/');return}
 const pages={scrapbook:'Scrapbook',archive:'Event albums',world:'Pacaverse','village-world':'Paca Village','village-clearing':'Paca Village',apps:'Mini-app Trail',village:'Paca Village',map:'Village Map',museum:'AI Valley Museum',timeline:'Time Machine',wardrobe:'Opaca’s wardrobe',pins:'Opaca’s pins',studio:'Behind the scenes'}
 const next=hash==='village'?'apps':Object.hasOwn(pages,hash)?hash:'world'
 if(modal.open)close()
 if(active!==next||!["world","village-world","village-clearing","apps","map"].includes(next)){
  if(typeof cleanup==='function')cleanup()
  world=null;cleanup=null;active=next
  root.replaceChildren();document.body.classList.toggle('in-game',active==='map')
  document.title=active==='world'?'Pacaverse · Courtney Ko':pages[active]+' · Pacaverse'
  document.querySelectorAll('#mast nav a').forEach(a=>{if(a.dataset.view===active||(active==='archive'&&a.dataset.view==='museum')||((active==='scrapbook'||active==='wardrobe'||active==='pins')&&a.dataset.view==='timeline')||((active==='map'||active==='village-world'||(active==='village-clearing'&&!compact.matches))&&a.dataset.view==='village'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
  if(active==='map'||active==='apps'){world=(active==='map'?town:originalTrail)(root,api);cleanup=world.dispose}
  else if(active==='village-world'){world=woodland(root,api);cleanup=world.dispose}
  else if(active==='world'||active==='village-clearing'){world=pacaworld(root,api,active==='village-clearing');cleanup=world.dispose}
  else {cleanup=({museum,timeline,wardrobe,pins,studio,archive,scrapbook})[active](root,api)}
  if(root.querySelector('.immersive-world')){
   const dispose=cleanup,restore=arrangeScene(root,api)
   cleanup=()=>{restore();dispose()}
  }
  score();window.scrollTo(0,0)
 }
 if(hash==='passport'){
   if(ids.includes(app))earn('return:'+app)
   history.replaceState(null,'','#world')
   passport()
 }else if(world?.visit&&ids.includes(app)){world.visit(app);history.replaceState(null,'','#'+active)}
}
window.addEventListener('hashchange',route)
route()
