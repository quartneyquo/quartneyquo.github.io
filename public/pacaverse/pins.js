// The four sheets have a 2 × 2 grid. Loop centers are in each 627 px square.
// All display sizes, including the postcard, use this same clip and pivot.
const cell=627
function sheet(file,version=''){
  const src=`assets/pins-${file}.webp`+version
  return (slot,loopX,loopY,name,place,room)=>({
    src,x:slot%2*cell,y:Math.floor(slot/2)*cell,loopX,loopY,name,place,room
  })
}
const first=sheet('beginnings'),later=sheet('horizons','?v=robot-pin')
const friends=sheet('friends'),evenings=sheet('evenings')

export const time={
  ucsd:first(0,328,120,'Graduation cap','UC San Diego'),
  tipbrightly:first(1,302,109,'Tip coin','TipBrightly'),
  wells:first(2,349,76,'Hotel key','Wells Fargo'),
  pearle:first(3,312,127,'Builder badge','Pearle'),
  valley:later(0,315,99,'AI Valley robot','AI Valley'),
  nvidia:later(1,307,82,'Stopwatch','NVIDIA'),
  codex:later(2,321,86,'Code star','Codex'),
  future:later(3,253,78,'Moon key','2027')
}
export const museum={
  foster:friends(0,322,101,'Foster home','Dogathon','dogs'),
  adopt:friends(1,306,103,'First visit','Dogathon','dogs'),
  alert:friends(2,329,86,'Shelter bell','Dogathon','dogs'),
  bouquet:friends(3,295,72,'Bouquet','Build What You Love','love'),
  teacup:evenings(0,313,111,'Brunch cup','Founder Brunch','brunch'),
  frame:evenings(1,302,107,'Gallery frame','AI Commerce Gallery','commerce'),
  reel:evenings(2,311,89,'Film reel','Berlin film night','berlin'),
  firefly:evenings(3,300,78,'Firefly','Museum after dark','night')
}
export const catalog={...time,...museum}
export const link=id=>catalog[id].room?'#museum/'+catalog[id].room:'#timeline/'+id
export const label=id=>catalog[id]?.name||''

// A square viewport clips one watercolor even in a non-square badge or button.
function tile({src,x,y},size){
  return `<svg width="${size}" height="${size}" viewBox="${x} ${y} ${cell} ${cell}" overflow="hidden"><image href="${src}" width="${2*cell}" height="${2*cell}"/></svg>`
}
export function icon(id){
  if(!Object.hasOwn(catalog,id))return ''
  return `<svg class="ks-pin" viewBox="0 0 ${cell} ${cell}" aria-hidden="true" focusable="false">${tile(catalog[id],cell)}</svg>`
}

// Spread the pins from the loops so their wider ends can fan out.
const positions=[
  [],
  [[0,2,0,78]],
  [[-22,2,12,64],[23,0,-12,64]],
  [[-34,0,14,51],[0,8,0,53],[34,0,-14,51]]
]
function placed(art,wear){
  return wear.map((id,i)=>{
    const [dx,dy,angle,size]=positions[wear.length][i],pin=catalog[id]
    return {pin,x:art.pocket[0]+dx,y:art.pocket[1]+dy,angle,size,
            left:-size*pin.loopX/cell,top:-size*pin.loopY/cell}
  })
}
export function accessories(art,wear){
  if(!wear.length)return ''
  const tiles=placed(art,wear).map(({pin,x,y,angle,size,left,top})=>
    `<g transform="translate(${x} ${y}) rotate(${angle}) translate(${left} ${top})">${tile(pin,size)}</g>`
  ).join('')
  return `<svg width="418" height="418" viewBox="0 0 418 418" aria-hidden="true" focusable="false">${tiles}</svg>`
}
export function drawPins(context,art,wear,images){
  placed(art,wear).forEach(({pin,x,y,angle,size,left,top},i)=>{
    context.save()
    context.translate(x,y)
    context.rotate(angle*Math.PI/180)
    context.drawImage(images[i],pin.x,pin.y,cell,cell,left,top,size,size)
    context.restore()
  })
}

export const togglePin=(wear,id)=>wear.includes(id)?wear.filter(x=>x!==id):[...wear.slice(-2),id]

// A fitting room for all 16 pins. Only the real collection saves changes.
export function pins(root,{keeps,icon:arrow}){
  let trial=keeps.worn()
  const group=(items,title)=>`<section class="pin-set">
    <h2>${title}</h2>
    <div>${Object.keys(items).map(id=>`<button type="button" data-try="${id}" aria-pressed="false">
      ${icon(id)}<span>${label(id)}</span>
    </button>`).join('')}</div>
  </section>`
  root.innerHTML=`<section class="wd-page pin-page" aria-labelledby="pin-title">
    <div class="wd-top">
      <a href="#wardrobe">${arrow('left')} Wardrobe</a>
      <button type="button" aria-haspopup="dialog">Souvenirs ${arrow('right')}</button>
    </div>
    <h1 id="pin-title">Opaca’s <em>pins</em></h1>
    <div class="pin-book">
      <aside class="pin-model" aria-label="Try pins on Opaca">
        <div class="ks-portrait"></div>
        <div class="pin-caption">
          <p>Try up to three pins on Opaca’s bag. Your collection won’t change.</p>
          <div class="pin-info" aria-live="polite" aria-atomic="true"></div>
        </div>
      </aside>
      <div class="pin-sets">
        ${group(time,'Time Machine')}
        ${group(museum,'AI Valley Museum')}
      </div>
    </div>
  </section>`
  const portrait=root.querySelector('.ks-portrait'),info=root.querySelector('.pin-info')
  const buttons=root.querySelectorAll('[data-try]')
  function render(){
    for(const button of buttons)button.setAttribute('aria-pressed',trial.includes(button.dataset.try))
    portrait.innerHTML=keeps.avatar(keeps.outfit(),trial)
    const id=trial.at(-1)
    info.innerHTML=id?`${icon(id)}<div><strong>${label(id)}</strong><a href="${link(id)}">${catalog[id].place} →</a></div>`:''
  }
  for(const button of buttons)button.onclick=()=>{
    trial=togglePin(trial,button.dataset.try)
    render()
  }
  root.querySelector('.wd-top button').onclick=()=>keeps.open()
  const reset=()=>{trial=keeps.worn();render()}
  window.addEventListener('pv-keepsakes',reset)
  render()
  return ()=>window.removeEventListener('pv-keepsakes',reset)
}
