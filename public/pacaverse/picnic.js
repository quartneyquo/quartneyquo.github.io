import {picnicArt} from './picnic-art.js'

const foods=['apple','carrot','strawberry','pear']
const names={apple:'Apple',carrot:'Carrot',strawberry:'Strawberry',pear:'Pear'}
const key='pv-picnic-v1'
const growTime=30000
const article=k=>k==='apple'?'an':'a'

// Test the entire stride, including instant travel and long steps.
export function crossed([ax,ay],[bx,by],[x,y],length=0){
 if(length){
  const nearest=x+Math.round(((ax+bx)/2-x)/length)*length
  return nearest>=Math.min(ax,bx)-26 && nearest<=Math.max(ax,bx)+26
 }
 const dx=bx-ax,dy=by-ay
 const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(x-ax-dx*t,y-ay-dy*t)<=22
}
export function picnic(root,api,{area,points,length=0,go,position}){
 const $=s=>root.querySelector(s),plane=$('.immersive-plane,#trail-route'),paca=$('#world-paca,#trail-panchita')
 const saved=api.read(key,null)
 const counts=Object.fromEntries(foods.map(f=>[f,Number.isSafeInteger(saved?.counts?.[f])?Math.max(0,saved.counts[f]):0]))
 const picked={...saved?.picked}
 let foundCount=Number.isSafeInteger(saved?.foundCount)?saved.foundCount:Object.values(counts).reduce((a,b)=>a+b,0)
 const save=()=>api.save(key,{counts,picked,foundCount})
 const basket=document.createElement('button')
 basket.className='snack-basket'
 basket.innerHTML=picnicArt('basket')+'<span></span>'
 basket.setAttribute('aria-haspopup','dialog')
 $('.scene-nav,#trail-controls').prepend(basket)
 const live=document.createElement('span')
 live.className='snack-live';live.setAttribute('role','status');root.querySelector('.immersive-world,.original-trail').append(live)
 function score(){
  const n=foods.reduce((total,k)=>total+counts[k],0)
  basket.querySelector('span').textContent=n>99?'99+':n
  basket.setAttribute('aria-label','Picnic basket, '+n+(n===1?' snack':' snacks'))
  basket.title='Picnic basket'
 }
 function react(kind,feeding=false,won=false){
  score()
  paca.dispatchEvent(new CustomEvent('snack',{detail:{feeding,won,foundCount}}))
  const word=names[kind]
  live.textContent=feeding?'Opaca ate '+article(kind)+' '+kind:word+' collected'
  const pop=document.createElement('span')
  pop.className='picnic-pop'
  pop.innerHTML=won?'Crown earned!':picnicArt(kind)+(feeding?'♡':'+1')
  if(won){live.textContent+=' · Flower crown and picnic stamp earned';pop.classList.add('prize-pop')}
  pop.setAttribute('aria-hidden','true')
  paca.querySelector('.picnic-pop')?.remove()
  paca.append(pop)
  setTimeout(()=>pop.remove(),won?2100:1050)
 }
 function feed(kind=foods.find(f=>counts[f])){
  if(!kind||!counts[kind]){show();return}
  counts[kind]--;save();api.close();react(kind,true)
 }
 function show(){
  const full=foods.some(f=>counts[f])
  api.panel('Picnic basket','On the trail',
   '<p>Walk over fruit and carrots to collect them. You can also tap a snack to walk to it.</p>'+
   '<div class="picnic-grid">'+foods.map(f=>`<button data-feed="${f}" ${counts[f]?'':'disabled'} aria-label="Feed Opaca ${article(f)} ${f}, ${counts[f]} available">${picnicArt(f)}<span>${names[f]} × ${counts[f]}</span></button>`).join('')+
   '</div><p class="picnic-help">'+(full?'Choose a snack to feed Opaca.':'Your basket is empty. Look for snacks on the path.')+'</p>')
  api.inner.querySelectorAll('[data-feed]').forEach(b=>b.onclick=()=>feed(b.dataset.feed))
 }
 basket.onclick=show
 score()
 let last=null,scale=1
 const items=points.map((point,i)=>{
  const [x,y]=point,kind=foods[i%foods.length],id=area+i
  const button=document.createElement('button')
  button.className='trail-snack'
  button.setAttribute('aria-label','Walk to '+kind)
  if(position)button.style.cssText=position(point)
  else {button.style.left=x+'px';button.style.top=y+'px'}
  button.innerHTML=picnicArt(kind)
  button.hidden=Date.now()-(picked[id]||0)<growTime
  button.onclick=e=>{e.stopPropagation();go(point,i)}
  plane.insertBefore(button,paca)
  return {id,point,button,kind,copy:x}
 })
 // The vertical trail reflows when the phone turns or the fonts load.
 function reflow(points){
  last=null
  items.forEach((item,i)=>{
   item.point=points[i];item.copy=points[i][0]
   item.button.style.left=item.copy+'px'
   item.button.style.top=points[i][1]+'px'
  })
 }
 function move(pos,focus=pos[0]){
  const now=Date.now()
  let found=null
  for(const item of items){
   const {id,point,button,kind}=item
   if(length){
    const copy=point[0]+length*Math.round((focus-point[0])/length)
    if(item.copy!==copy){button.style.left=copy+'px';item.copy=copy}
   }
   if(button.hidden && now-picked[id]>=growTime && Math.hypot(item.copy-pos[0],point[1]-pos[1])>180)button.hidden=false
   if(!button.hidden && last && crossed(last,pos,point,length)){
    button.hidden=true;picked[id]=now;counts[kind]++;foundCount++;found=kind
   }
  }
  last=pos
  if(found){
   save()
   const won=foundCount>=3&&!api.has('picnic:flowers')
   if(won)api.earn('picnic:flowers')
   react(found,false,won)
  }
 }
 function size(z){
  if(Math.abs(scale-z)<.001)return
  scale=z
  plane.style.setProperty('--snack-size',Math.max(36,Math.min(76,44/z))+'px')
 }
 return {move,feed:()=>feed(),size,reflow}
}
