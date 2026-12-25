import {plantMeadow} from './meadow.js'

import {crown} from './crown.js'

const eyes=`<svg class="soft-eyes" viewBox="0 0 418 418" aria-hidden="true">
 <g fill="#ffebce"><ellipse cx="230" cy="132" rx="16" ry="17"/><ellipse cx="296" cy="125" rx="14" ry="17"/></g>
 <path d="M220 130q10 13 21-1M286 125q10 12 19-2" fill="none" stroke="#573626" stroke-width="6.5" stroke-linecap="round"/>
 <g fill="#f58878" opacity=".55"><ellipse cx="222" cy="153" rx="16" ry="9"/><ellipse cx="308" cy="145" rx="14" ry="9"/></g></svg>`
const progress=api=>api.has('picnic:flowers')?3:Math.min(3,api.read('pv-picnic-v1')?.foundCount||0)
const wearing=api=>api.has('picnic:flowers')&&api.read('pv-wear-crown',true)
export function dressGuide(root,api){
 const guide=root.querySelector('#world-spread #world-paca,#trail-panchita')
 if(!guide)return
 const coat=guide.querySelector('i')
 if(coat&&!coat.querySelector('.flower-crown'))coat.insertAdjacentHTML('beforeend',crown)
 guide.classList.toggle('crowned',wearing(api))
}
export function garden(root,api,signal){
 plantMeadow(root)
 const paca=root.querySelector('#world-paca'),coat=paca.querySelector('i')
 coat.innerHTML=crown+eyes
 const tag=document.createElement('button')
 tag.className='flower-task'
 tag.setAttribute('aria-haspopup','dialog')
 tag.innerHTML=crown+'<b></b><em></em>'
 root.querySelector('.immersive-top').append(tag)
 tag.addEventListener('click',api.passport,{signal})
 const pet=paca.querySelector('.pet-opaca')
 const label=pet.getAttribute('aria-label')
 const rest=new Image()
 rest.alt=''
 rest.className='nap-portrait'
 rest.src='assets/opaca-nap.png'
 coat.prepend(rest)
 coat.insertAdjacentHTML('beforeend','<span class="garden-nap"><b>z</b><b>z</b></span>')
 let sleepy,reset,held=false,amount=progress(api)
 function refresh(){
  const won=api.has('picnic:flowers')
  amount=Math.max(amount,progress(api))
  paca.classList.toggle('crowned',wearing(api))
  tag.classList.toggle('complete',won)
  tag.querySelector('b').textContent=won?'Crown earned':'Collect snacks'
  tag.querySelector('em').textContent=won?'✓':amount+'/3'
  tag.setAttribute('aria-label',won?'Flower crown earned. Open passport':'Collect 3 snacks for a flower crown, '+amount+' collected. Open passport')
 }
 function sleep(){
  if(held||signal.aborted||paca.classList.contains('moving'))return
  // Keep the standing artwork visible if the sleeping portrait is still loading.
  if(!rest.complete){rest.addEventListener('load',sleep,{once:true,signal});return}
  if(!rest.naturalWidth)return
  paca.classList.add('napping')
  pet.setAttribute('aria-label','Wake and pet Opaca')
 }
 function cancelNap(){
  clearTimeout(sleepy)
  rest.removeEventListener('load',sleep)
 }
 function wake(){
  cancelNap()
  if(paca.classList.contains('napping')){
   paca.classList.remove('napping')
   pet.setAttribute('aria-label',label)
  }
  if(!held&&!paca.classList.contains('moving'))sleepy=setTimeout(sleep,12000)
 }
 function hold(value){
  held=value
  if(held)cancelNap()
  else if(!paca.classList.contains('napping'))wake()
 }
 function joy(hearts,won){
  wake()
  clearTimeout(reset)
  paca.classList.remove('delighted')
  paca.querySelector('.garden-burst')?.remove()
  const burst=document.createElement('span')
  burst.className='garden-burst'
  burst.setAttribute('aria-hidden','true')
  burst.innerHTML=[-1,1,-.65,.65].map((sign,i)=>'<b style="--fly:'+sign*48+'px;--delay:'+i*80+'ms">'+(won?'✿':hearts?'♥':'✦')+'</b>').join('')
  paca.append(burst)
  requestAnimationFrame(()=>{if(!signal.aborted)paca.classList.add('delighted')})
  reset=setTimeout(()=>{burst.remove();paca.classList.remove('delighted')},1250)
 }
 paca.addEventListener('snack',({detail:{feeding,won,foundCount}})=>{
  amount=Math.min(3,foundCount)
  refresh()
  joy(feeding,won)
 },{signal})
 signal.addEventListener('abort',()=>{cancelNap();clearTimeout(reset)},{once:true})
 refresh()
 return {wake,hold,refresh,pet(){joy(true,false);root.querySelector('.snack-live').textContent='Opaca feels loved!'}}
}

export function picnicPage(api){
 const won=api.has('picnic:flowers'),n=progress(api)
 return `<section class="picnic-page ${won?'earned':''}">
  <div class="picnic-print ${wearing(api)?'crowned':''}"><img src="assets/panchita.webp" alt="Opaca">${crown}</div>
  <div class="picnic-copy">
   <small>${won?'Picnic stamp earned':'Picnic walk · '+n+'/3 snacks'}</small>
   <h3>Flower crown</h3>
   <p>${won?'Opaca found three snacks on the path.':'Tap three snacks along the path to earn a crown for Opaca.'}</p>
   <div>${won?'<button id="crown-wear">'+(wearing(api)?'Take off crown':'Wear crown')+'</button>':''}<a href="#village-world" id="picnic-walk">${document.querySelector('.woods-route')?'Back to walk':'Visit village'} →</a></div>
  </div></section>`
}
export function bindPicnic(api){
 const toggle=api.inner.querySelector('#crown-wear')
 if(toggle)toggle.onclick=()=>{
  const on=!wearing(api)
  api.save('pv-wear-crown',on)
  api.inner.querySelector('.picnic-print').classList.toggle('crowned',on)
  toggle.textContent=on?'Take off crown':'Wear crown'
  api.score()
 }
 api.inner.querySelector('#picnic-walk').onclick=()=>api.close()
}
