import {stops} from './clock.js?v=souvenirs'

// All poses for a stop share one costume. The pocket anchor and the adjustment
// for the happy eyes are measured in the original 418 × 418 portrait coordinates.
function outfit(id,description,pocket,eyes){
  // Keep the saved outfit ID, but request all three new paintings on an old save.
  const version=id==='valley'?'?v=robot':''
  const pose=suffix=>'assets/opaca-'+id+suffix+'.webp'+version
  return {description,pocket,eyes,still:pose(''),run:pose('-run'),nap:pose('-nap')}
}
const everyday={
  description:'a sage bandana',pocket:[166,265],eyes:[0,0],
  still:'assets/panchita.webp',run:'assets/gallop.webp',nap:'assets/opaca-nap.png'
}
const outfits={
  ucsd:outfit('ucsd','a blue graduation cap and gold stole',[162,244],[-9,-1]),
  tipbrightly:outfit('tipbrightly','a straw hat and peach pinafore',[161,248],[-10,0]),
  wells:outfit('wells','a cranberry beret and concierge jacket',[163,248],[-9,0]),
  pearle:outfit('pearle','brass flight goggles and a seafoam scarf',[166,249],[-13,-3]),
  valley:outfit('valley','the AI Valley robot sweatshirt and indigo headphones',[165,246],[-8,-3]),
  nvidia:outfit('nvidia','a green ball cap and varsity jacket',[162,244],[-12,-3]),
  codex:outfit('codex','the Codex hoodie',[166,249],[-7,-3]),
  future:outfit('future','a golden crown and constellation cape',[161,246],[-10,-6])
}
export const lookFor=id=>Object.hasOwn(outfits,id)?outfits[id]:everyday

// This preview never collects a souvenir or overwrites an outfit selection.
export function wardrobe(root,api){
  root.innerHTML=`<section class="wd-page" aria-labelledby="wd-name">
    <div class="wd-top">
      <a href="#timeline">${api.icon('left')} Time Machine</a>
      <button type="button" aria-haspopup="dialog">Souvenirs ${api.icon('right')}</button>
    </div>
    <h1 id="wd-name">Opaca’s <em>wardrobe</em></h1>
    <div class="wd-poses" role="group" aria-label="Opaca’s pose">
      <button type="button" data-pose="still" aria-pressed="true">Standing</button>
      <button type="button" data-pose="run" aria-pressed="false">Running</button>
      <button type="button" data-pose="nap" aria-pressed="false">Napping</button>
    </div>
    <div class="wd-grid" data-pose="still">
      ${stops.map(([id,date,title])=>{
        const art=lookFor(id)
        return `<a href="#timeline/${id}" style="--run:url('${art.run}');--nap:url('${art.nap}')">
          <span class="wd-stage"><img src="${art.still}" alt="Opaca in ${art.description}" draggable="false"></span>
          <span class="wd-label">${title}</span><span class="wd-date">${date}</span>
        </a>`
      }).join('')}
    </div>
    <p>Pick an outfit to visit its stop in the Time Machine, or <a href="#pins">try on the pins</a>.</p>
  </section>`
  const grid=root.querySelector('.wd-grid')
  root.querySelector('.wd-top button').onclick=()=>api.keeps.open()
  const buttons=root.querySelectorAll('.wd-poses button')
  // Leave the current paintings visible while the requested ones load.
  // Only the most recent tap may change the pose, even on a slow connection.
  let request=0
  const ready=new Set(['still'])
  for(const button of buttons)button.onclick=async()=>{
    const token=++request,pose=button.dataset.pose
    if(!ready.has(pose)){
      grid.setAttribute('aria-busy','true')
      try{
        await Promise.all(stops.map(([id])=>{
          const image=new Image()
          image.src=lookFor(id)[pose]
          return image.decode()
        }))
        ready.add(pose)
      }catch{
        if(token===request&&grid.isConnected)api.notice('Couldn’t load that pose. Tap it to try again.')
      }
    }
    if(token!==request||!grid.isConnected)return
    grid.removeAttribute('aria-busy')
    if(!ready.has(pose))return
    grid.dataset.pose=pose
    for(const choice of buttons)choice.setAttribute('aria-pressed',choice===button)
  }
}
