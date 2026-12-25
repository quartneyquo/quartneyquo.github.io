// An illustrated walking trail using Courtney's original house paintings.
const original={chef:'pacachef-house.png',arcade:'arcade-house.png',travel:'panchita-airport.png',holiday:'gingerbread-house.png',bakery:'bakes-mascot.webp',care:'panchita.webp',potluck:'paca-houses.png'}
const tiles={plate:['0%','0%'],life:['50%','0%'],money:['100%','0%'],job:['0%','100%'],language:['50%','100%'],potluck:['0%','0%']}
export function artStyle(id){
 if(tiles[id])return 'background-image:url(assets/paca-houses.png);background-size:300% 200%;background-position:'+tiles[id].join(' ')+';background-repeat:no-repeat'
 return 'background-image:url(assets/'+(original[id]??'town-icon-'+id+'.svg')+');background-size:contain;background-position:center;background-repeat:no-repeat'
}
const entries=[
 ['Everyday life','A few small comforts for the everyday.',['chef','plate','life','money','care']],
 ['Curiosity & play','A little adventure, wherever the path goes.',['arcade','language','travel','holiday']],
 ['Making & gathering','Make something, share something, meet someone.',['job','bakery','potluck']]
]
const short={chef:'Save recipes and cook with Panchita.',plate:'Keep a friendly food diary.',life:'Plan your days in one cozy place.',money:'Make personal finance feel approachable.',care:'Take a quiet moment for yourself.',arcade:'A little time to play.',language:'Practice Mandarin and Cantonese.',travel:'Explore Panchita’s travels.',holiday:'A garden of little thank-yous.',job:'Prepare for your next opportunity.',bakery:'Pack a box of handmade cookies.',potluck:'Bring people together around food.'}
const hidden={travel:'shell',life:'cherry',money:'gold',arcade:'ticket',holiday:'poppy',bakery:'cookie'}
export function trail(root,api){
 const {houses,enter,has,earn,notice,modal,treasures}=api
 const order=entries.flatMap(e=>e[2]),byId=id=>houses.find(h=>h.id===id),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let index=0,current=-1,race=0,frame=0,walking=false,position=null,disposed=false
 root.innerHTML=`<div class="original-trail">
 <section class="original-hero"><div class="original-copy"><span>BUILT BY ME, FOR EVERYDAY LIFE</span><h1>Paca Village</h1><h2>Small ideas. Shipped products.</h2><p>Follow Panchita down a winding trail of little worlds, each one something I’ve made.</p><button class="pv-btn" id="trail-start">Start walking</button><a class="trail-secondary" href="#map">Explore the map</a></div><img class="hero-paca" src="assets/panchita.webp" alt="Panchita"></section>
 <nav class="trail-guide" aria-label="Village neighborhoods">${entries.map(([title],i)=>'<button data-jump="'+i+'">'+title+'</button>').join('')}<a href="#map">Village map</a></nav>
 <div class="trail-stops"><div id="trail-route"><svg id="trail-line" aria-hidden="true"></svg><div id="trail-panchita" aria-hidden="true"><i></i><span class="paca-heart">♡</span></div>
 ${entries.map(([title,desc,ids],i)=>`<section class="trail-neighborhood" id="trail-${i}"><header><h2>${title}</h2><p>${desc}</p></header><div class="trail-houses">${ids.map(id=>{const h=byId(id);let n=order.indexOf(id);return `<article class="trail-stop ${n%2?'from-right':'from-left'}" data-stop="${id}" id="stop-${id}"><div class="trail-caption"><h3>${h.title}</h3><p>${short[id]}</p><button class="trail-enter building" data-id="${id}" aria-label="Enter ${h.title}">Peek inside <small>${h.desc}</small></button></div><span class="trail-node" aria-hidden="true"></span>${api.door(id,`class="trail-art" aria-label="Open ${h.title}" data-app="${id}" style="${artStyle(id)}"`)}${hidden[id]?'<button class="trail-keepsake" data-keep="'+hidden[id]+'" aria-label="Look for a keepsake" '+(has('treasure:'+hidden[id])?'hidden':'')+'>✦</button>':''}</article>`}).join('')}</div></section>`).join('')}
 </div>
 <section class="trail-further"><h2>Beyond the village</h2><p>Explore the places, people and projects that have shaped my journey.</p><div><a href="#museum">AI Valley Museum</a><a href="#timeline">Time Machine</a><a href="#studio">Maker’s Studio</a></div></section><footer>A little curiosity. A lot of heart. <a href="../">Courtney Ko</a></footer></div>
 <aside id="trail-controls" aria-label="Walk with Panchita"><div class="trail-progress"><span id="trail-name">Stroll with Panchita</span><small id="trail-count">1 of 12 stops</small></div><button id="trail-prev" aria-label="Previous stop">↑</button><button id="trail-next" aria-label="Next stop">↓</button><button id="trail-visit">Enter</button><button id="trail-pet" aria-label="Pet Panchita">♡</button></aside></div>`
 const $=s=>root.querySelector(s),list=$('#trail-route'),sprite=$('#trail-panchita'),line=$('#trail-line'),bar=$('#trail-controls'),stops=Array.from(root.querySelectorAll('[data-stop]'))
 bar.inert=true;const abort=new AbortController(),on=(el,e,fn)=>el.addEventListener(e,fn,{signal:abort.signal})
 const points=()=>{const r=list.getBoundingClientRect();return stops.map(stop=>{const n=stop.querySelector('.trail-node').getBoundingClientRect();return [n.left+n.width/2-r.left,n.top+n.height/2-r.top]})}
 let coords=[],picnic
 // Leave the two neighborhood headings free of pickups.
 const between=order.map((_,i)=>i).filter(i=>i+1<order.length&&!entries.some(e=>e[2][0]===order[i+1]))
 const snacks=()=>between.map(i=>coords[i].map((v,j)=>(v+coords[i+1][j])/2))
 function paintPath(){
   if(disposed)return;const old=coords;coords=points();const h=list.offsetHeight,w=list.offsetWidth
   line.setAttribute('viewBox','0 0 '+w+' '+h);line.setAttribute('width',w);line.setAttribute('height',h)
   const first=coords[0],last=coords.at(-1)
   let d='M '+(w*.5)+' 0 Q '+first[0]+' '+(first[1]*.35)+' '+first.join(' ')
   for(let i=1;i<coords.length;i++){const a=coords[i-1],b=coords[i],m=(a[1]+b[1])/2;d+=' C '+a[0]+' '+m+' '+b[0]+' '+m+' '+b.join(' ')}
   d+=' Q '+last[0]+' '+(last[1]+(h-last[1])*.65)+' '+w*.5+' '+h
   line.innerHTML='<path d="'+d+'" class="path-wash"/><path d="'+d+'" class="path-trace"/>'
   if(!picnic)picnic=api.picnic({area:'trail',points:snacks(),go:(_,n)=>go(index>between[n]?between[n]:between[n]+1)})
   else picnic.reflow(snacks())
   if(!walking||!old.length)place(coords[Math.max(index,0)])
 }
 function place(p){if(!p)return;position=p.slice();picnic.move(position);sprite.style.left=p[0]+'px';sprite.style.top=p[1]+'px'}
 function selected(i){index=i;stops.forEach((el,j)=>{el.classList.toggle('trail-current',j===i);if(j===i)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')});$('#trail-name').textContent=byId(order[i]).title;$('#trail-count').textContent=(i+1)+' of '+order.length+' stops';$('#trail-prev').disabled=i===0;$('#trail-next').disabled=i===order.length-1}
 function animate(i,callback){
   cancelAnimationFrame(frame);const token=++race;const start=position??coords[index]??coords[0],end=coords[i];if(!end)return
   if(reduced){
    const dir=Math.sign(i-index)
    if(dir)for(let n=index+dir;n!==i;n+=dir)place(coords[n])
    place(end);walking=false;selected(i);callback?.();return
   }
   const dy=end[1]-start[1],duration=Math.min(1850,Math.max(460,Math.abs(dy)*.95))
   const intermediate=coords.filter(p=>p[1]>Math.min(start[1],end[1])+.01&&p[1]<Math.max(start[1],end[1])-.01);if(dy<0)intermediate.reverse();const legs=[start,...intermediate,end]
   // A frame already in progress can have a timestamp earlier than this event.
   const now=performance.now();walking=true;sprite.classList.add('is-walking');sprite.style.setProperty('--walk-dir',end[0]<start[0]?-1:1)
   function step(t){if(disposed||token!==race)return;const k=Math.max(0,Math.min(1,(t-now)/duration));const f=k*(legs.length-1),j=Math.min(legs.length-2,Math.floor(f)),u=f-j,a=legs[j],b=legs[j+1],ease=u*u*(3-2*u);place([a[0]+(b[0]-a[0])*ease,a[1]+(b[1]-a[1])*u]);if(k<1)frame=requestAnimationFrame(step);else{walking=false;sprite.classList.remove('is-walking');selected(i);if(end!==coords[i])place(coords[i]);callback?.()}}
   frame=requestAnimationFrame(step)
 }
 function go(i,open=false){i=Math.max(0,Math.min(order.length-1,i));current=i;bar.classList.add('active');bar.inert=false;stops[i].scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'});animate(i,()=>{if(open&&!modal.open)enter(byId(order[i]))});selected(i)}
 function visit(id){const i=order.indexOf(id);if(i>=0)go(i,true)}
 const nearest=()=>{const mid=innerHeight*.48;return stops.map((s,i)=>[i,Math.abs(s.getBoundingClientRect().top+s.offsetHeight*.5-mid)]).sort((a,b)=>a[1]-b[1])[0][0]}
 function onScroll(){
  const r=list.getBoundingClientRect(),visible=r.top<innerHeight*.73&&r.bottom>innerHeight*.18
  bar.classList.toggle('active',visible);bar.inert=!visible
  if(!visible||walking||modal.open)return
  let i=nearest();if(i!==current){current=i;animate(i);selected(i)}
 }
 on(window,'scroll',onScroll);on(window,'resize',paintPath)
 on($('#trail-start'),'click',()=>go(0))
 root.querySelectorAll('[data-jump]').forEach(b=>on(b,'click',()=>go(order.indexOf(entries[+b.dataset.jump][2][0]))))
 root.querySelectorAll('[data-app]').forEach(b=>on(b,'click',()=>api.launch(b.dataset.app,b)))
 root.querySelectorAll('[data-id]').forEach(b=>on(b,'click',()=>visit(b.dataset.id)))
 on($('#trail-prev'),'click',()=>go(index-1));on($('#trail-next'),'click',()=>go(index+1))
 on($('#trail-visit'),'click',()=>api.launch(order[index]))
 on($('#trail-pet'),'click',()=>{sprite.classList.remove('loved');requestAnimationFrame(()=>sprite.classList.add('loved'));notice('Panchita feels loved ♡')})
 root.querySelectorAll('[data-keep]').forEach(b=>on(b,'click',()=>{let key=b.dataset.keep,name=treasures.find(t=>t[0]===key)?.[1]??'Keepsake';earn('treasure:'+key);b.hidden=true;notice(name+' collected!')}))
 on(window,'keydown',e=>{if(modal.open||!bar.classList.contains('active')||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,textarea,select,a,button'))return;const k=e.key.toLowerCase();if(k==='arrowdown'||k==='s'){e.preventDefault();go(index+1)}else if(k==='arrowup'||k==='w'){e.preventDefault();go(index-1)}else if(k==='enter'){e.preventDefault();api.launch(order[index])}})
 const obs=new ResizeObserver(paintPath);obs.observe(list)
 paintPath();selected(0)
 requestAnimationFrame(()=>{if(!disposed){paintPath();onScroll()}})
 return {visit,dispose(){disposed=true;cancelAnimationFrame(frame);obs.disconnect();abort.abort()}}
}
