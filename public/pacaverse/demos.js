// Tiny, self-contained editions of the village apps. Only non-personal game choices persist.
const pictures = {
  bloom: '<path fill="#f4a19e" d="M30 24C11 17 20 1 31 12 36-3 55 8 44 23 62 14 70 36 51 38 70 51 50 65 40 51 37 72 16 61 24 45 4 55-1 31 18 32 3 24 14 11 30 24Z"/><circle cx="34" cy="34" r="10" fill="#ffdc80"/>',
  sun: '<path d="M32 4v8m0 40v8M4 32h8m40 0h8M12 12l6 6m28 28 6 6m0-40-6 6M18 46l-6 6"/><circle cx="32" cy="32" r="15" fill="#fcd47a"/><path d="M28 36q4 5 8 0M26 29v2m12-2v2"/>',
  tea: '<path d="M24 18q-6-5 0-11m10 11q-6-5 0-11M47 28q17-4 11 10-2 5-13 5" fill="none"/><path d="M8 24q2 27 20 27 20 0 21-27Z" fill="#a8cdb4"/><path d="M25 35q-6-5 0-6l4 3q8-7 7 1l-7 7Z" fill="#fff7de"/><path d="M7 54q24 4 44 0"/>',
  boat: '<path fill="#7bb9c5" d="M4 41h56L47 54H16Z"/><path fill="#ffce8d" d="M30 5v31H9Z"/><path fill="#ffd3d1" d="M36 15v21h18Z"/><path d="M10 59q6-4 11 0t11 0 11 0 11 0"/>',
  berry: '<path d="M32 56Q6 42 10 24q3-15 22-8 19-6 22 8 4 16-22 32Z" fill="#ed948f"/><path d="M30 13Q18-1 11 12l13 5-8 8 16-5 15 6-6-9 12-5Q43 3 34 12l1-8h-5Z" fill="#8fb58a"/><path stroke="#fff2c8" d="M20 31v2m12-4v2m10 0v2m-15 7v2m9-2v2"/>',
  cake: '<path fill="#f5c279" d="M10 30h44l-6 26H16Z"/><path d="m20 36 4 15m8-15v15m12-15-4 15"/><path d="M17 34Q1 34 12 21 14 12 25 14 35 2 42 15 53 12 54 23 64 38 45 33q-5 6-12 0-8 6-16 1Z" fill="#f9d0d6"/><circle cx="33" cy="10" r="6" fill="#dc7775"/>',
  bud: '<path d="M32 58V32"/><path fill="#9fb885" d="M32 44Q10 44 9 21q21 0 23 23ZM33 36Q31 12 54 12 54 34 33 36Z"/>',
  pencil: '<path fill="#fac974" d="m9 54 5-15L43 9l12 12-30 29Z"/><path d="m14 39 11 11m-5-6 28-29M8 55l7-2-5-5Z"/><path fill="#f1aaa5" d="m43 9 6-6 12 12-6 6Z"/><path d="M31 57h25"/>',
  purse: '<path d="M9 28 6 17Q4 13 9 12l34-6 5 19" fill="#a1be9d"/><rect x="6" y="17" width="48" height="38" rx="7" fill="#eab0a4"/><path d="M57 29v15H42a7.5 7.5 0 0 1 0-15Z" fill="#ffde99"/><circle cx="44" cy="36.5" r="1.5"/>',
  heart: '<path fill="#e79a98" d="M32 55Q-1 33 7 17 17 1 32 18 46 1 56 17 64 33 32 55Z"/><path d="M13 24q0-6 6-7" stroke="#fffaf1"/>',
  bowl: '<path d="M33 27 56 4M43 26 61 9"/><path d="M10 30Q7 18 18 21 21 9 31 18 38 13 42 23 50 19 54 30Z" fill="#a7c898"/><path d="M4 28h56Q55 51 32 51T4 28Z" fill="#f8cf99"/><path d="M21 54h23M9 35h46"/>',
  chat: '<path fill="#a5c9c6" d="M11 32q-10-28 22-25 29 0 26 23-3 20-29 17L12 56l3-16Z"/><path d="M19 27h1m11 0h1m11 0h1" stroke-width="5"/>'
}
const art = k => '<svg class="dm-art" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="#6a483e" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+pictures[k]+'</svg>'
const escape = v=>String(v).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
const button = (key,text,extra='')=>'<button type="button" data-dm="'+key+'" '+extra+'>'+text+'</button>'
const main = (key,text)=>button(key,text,'class="dm-main"')
const heading=(icon,title,sub='')=>'<div class="dm-intro">'+art(icon)+'<div><strong>'+title+'</strong>'+(sub?'<p>'+sub+'</p>':'')+'</div></div>'
const row=(items,selected=-1)=>'<div class="dm-row">'+items.map((it,i)=>button(i,it,'aria-pressed="'+(Array.isArray(selected)?selected.includes(i):selected===i)+'"')).join('')+'</div>'
const note=text=>'<div class="dm-note" role="status">'+text+'</div>'
const meter=(num,max)=>'<progress aria-label="'+(max===80?'Dollars allocated':'Tasks complete')+'" value="'+num+'" max="'+max+'"></progress>'
const marks=['bloom','sun','boat','cake','berry','tea']
const names=['Flower','Sun','Sailboat','Cupcake','Strawberry','Tea']

export function demo(root,id,api) {
  const host=document.createElement('div')
  host.className='dm-wrap dm-'+id
  root.replaceChildren(host)
  const earn=()=>api.earn('demo:'+id)
  const key='pacaverse:sample:v1:'+id
  const read=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
  const save=v=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}}
  let draw,act
  function paint(focusKey) {
    host.innerHTML=draw()
    if(focusKey!=null){
      const target=host.querySelector('[data-dm="'+focusKey+'"]:not(:disabled)')||
        host.querySelector('.dm-main:enabled, .dm-board button:enabled')||host.querySelector('button:enabled')
      target?.focus({preventScroll:true})
    }
  }
  host.onclick=e=>{
    const btn=e.target.closest('button[data-dm]')
    if(!btn||btn.disabled)return
    let key=btn.dataset.dm
    if(act(/^\d+$/.test(key)?+key:key)!==false)paint(e.detail===0?key:null)
  }
  if(id==='chef'){
    let n=0,step=0
    const steps=['Whisk the eggs with the milk and a pinch of cinnamon.','Dip the brioche briefly on both sides. Cook in a buttered pan over medium heat until the center is set and both sides are golden.','Top with sliced strawberries and a spoonful of yogurt.']
    draw=()=>heading('berry','Strawberry French toast','Pick your serving size and cook along.')+row(['2 servings','4 servings','6 servings'],n)+
      '<div class="dm-recipe">'+[[(n+1)*4,'slices of brioche'],[(n+1)*2,'eggs'],[(n+1)*60,'ml milk'],[(n+1)*150,'g strawberries']].map(([q,v])=>'<span><b>'+q+'</b> '+v+'</span>').join('')+'</div>'+
      note(step<3?'<b>Step '+(step+1)+' of 3</b> · '+steps[step]:'Breakfast is ready. Save a slice for Panchita!')+
      '<div class="dm-row">'+(step?button('prev','Back'):'')+main('next',['Next step','Next step','Finish cooking','Cook again'][step])+'</div>'
    act=k=>{if(k==='next'){step=(step+1)%4;if(step===3)earn()}else if(k==='prev')step--;else n=k}
  } else if(id==='arcade'){
    let deck,open,done,turns,best=Number(read())||0
    function shuffle(){
      deck=[0,1,2,3,4,5,0,1,2,3,4,5];open=[];done=[];turns=0
      for(let i=11;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
    }
    shuffle()
    draw=()=>heading('bloom','Meadow pairs','Match six pairs. Each turn flips two cards.')+
      '<div class="dm-board">'+deck.map((c,i)=>{
        const paired=done.includes(i),show=paired||open.includes(i)
        return button(i,show?art(marks[c]):'<span aria-hidden="true">✧</span>','aria-label="Card '+(i+1)+(show?', '+names[c]:'')+(paired?', matched':'')+'" class="'+(paired?'dm-paired':show?'dm-open':'dm-back')+'" '+(paired?'disabled':''))
      }).join('')+'</div><div class="dm-row"><span role="status">'+(done.length===12?'All pairs found! ':done.length/2+'/6 pairs · ')+turns+' turns'+(best?' · Best '+best:'')+'</span>'+button('new','Shuffle')+'</div>'
    act=k=>{
      if(k==='new')return shuffle()
      if(open.length===2)open=[]
      if(open.includes(k)||done.includes(k))return false
      open.push(k)
      if(open.length===2){
        turns++
        if(deck[open[0]]===deck[open[1]]){
          done.push(...open);open=[]
          if(done.length===12){if(!best||turns<best){best=turns;save(best)}earn()}
        }
      }
    }
  } else if(id==='plate'){
    const foods=['Jasmine rice','Tofu','Carrots','Bok choy','Avocado','Fried egg','Sesame','Mushrooms']
    let chosen=[0,1],logged=false
    draw=()=>heading('bowl','Build a lunch bowl','Select up to six ingredients for today’s food diary.')+
      '<div class="dm-bento" aria-live="polite">'+(chosen.length?chosen.map(i=>'<span style="--dm-chip:'+['#fffdf1','#ffe3a8','#ffd1a2','#d8e6be','#bcd8a3','#fff1ac','#f0dfc3','#dfc8b4'][i]+'">'+foods[i]+'</span>').join(''):'An empty lunchbox')+'</div>'+
      (logged?note('Lunch logged with '+chosen.length+' ingredient'+(chosen.length===1?'':'s')+' for this visit.')+button('edit','Edit lunch'):row(foods,chosen)+(chosen.length===6?note('Full bowl. Remove an ingredient to add another.'):'')+button('log','Log lunch','class="dm-main" '+(chosen.length?'':'disabled')))
    act=k=>{
      if(k==='log'){logged=true;earn()}
      else if(k==='edit')logged=false
      else if(chosen.includes(k))chosen=chosen.filter(i=>i!==k)
      else if(chosen.length<6)chosen.push(k)
    }
  } else if(id==='life'){
    let draft='',list=['Sketch the village map','Pack a picnic','Meet Panchita by the bakery'],done=[]
    draw=()=>heading('pencil','A day in the village',done.length===list.length?'Everything checked off!':done.length+' of '+list.length+' tasks complete')+
      meter(done.length,list.length)+'<div class="dm-list">'+list.map((item,i)=>button(i,'<span>'+ (done.includes(i)?'✓':'')+'</span>'+escape(item),'role="checkbox" aria-checked="'+done.includes(i)+'"')).join('')+'</div>'+
      '<form class="dm-entry"><input aria-label="New task" placeholder="Add a task…" value="'+escape(draft)+'" required maxlength="60" autocomplete="off"><button type="submit" class="dm-main">Add</button></form>'
    host.oninput=e=>{draft=e.target.value}
    host.onsubmit=e=>{e.preventDefault();let text=e.target.querySelector('input').value.trim();if(text){list.push(text);draft='';earn();paint();host.querySelector('input').focus()}}
    act=k=>{if(done.includes(k))done=done.filter(i=>i!==k);else{done.push(k);earn()}}
  } else if(id==='money'){
    let budget=[28,18,24],finished=false
    const balance=()=>80-budget.reduce((a,b)=>a+b,0)
    const result=()=>'<b>$'+Math.abs(balance())+(balance()<0?' over budget':balance()===0?' perfectly allocated':' left to save')+'</b>'+meter(80-balance(),80)
    draw=()=>heading('purse','Your $80 weekend','Set aside at least $15 for your next trip.')+
      '<div class="dm-balance" aria-live="polite">'+result()+'</div>'+
      ['Cafés','Transit','Fun'].map((label,i)=>'<label class="dm-slider">'+label+'<input type="range" min="0" max="60" step="1" value="'+budget[i]+'" data-budget="'+i+'"><output>$'+budget[i]+'</output></label>').join('')+
      '<div class="dm-outcome" role="status">'+(finished?note(balance()>=15?'Goal met. That leaves $'+balance()+' in your travel fund.':'Trim $'+(15-balance())+' from the plan to hit your goal.'):'')+'</div><div class="dm-row">'+main('check','Check plan')+button('reset','Reset')+'</div>'
    host.oninput=e=>{
      const el=e.target;budget[+el.dataset.budget]=+el.value;finished=false
      el.nextElementSibling.textContent='$'+el.value
      host.querySelector('.dm-balance').innerHTML=result()
      host.querySelector('.dm-outcome').textContent=''
    }
    act=k=>{if(k==='reset'){budget=[28,18,24];finished=false}else{finished=true;if(balance()>=15)earn()}}
  } else if(id==='job'){
    let stage=0,answer='',drafts=['','','']
    const qs=['Tell me about a process you improved.','How did you decide what to build first?','Tell me about a partnership you led.']
    const hints=[['the original bottleneck','the change you made','a before-and-after result'],['the user problem','an alternative you ruled out','what happened after launch'],['each partner’s goal','your specific contribution','what each side gained']]
    draw=()=>heading('pencil','Interview practice','Use a real example. Your draft stays here until you leave.')+row(['Operations','Product','Partnerships'],stage)+
      '<label class="dm-question">'+qs[stage]+'<textarea rows="3" maxlength="900" required placeholder="I noticed that…">'+escape(answer)+'</textarea></label>'+
      '<div class="dm-feedback" role="status"></div>'+main('review','Review my answer')
    act=k=>{
      if(k!=='review'){drafts[stage]=host.querySelector('textarea').value;stage=k;answer=drafts[k];return}
      const box=host.querySelector('textarea');answer=box.value.trim()
      const count=answer?answer.split(/\s+/).length:0
      const text=!count?'Write a few lines first.':count+' words. Check that you covered '+hints[stage].join(', ').replace(/, ([^,]+)$/,' and $1.')+(/\d/.test(answer)?' Can you explain how you measured it?':' Could you quantify the result?')
      host.querySelector('.dm-feedback').innerHTML=note(text)
      if(count)earn();else box.focus()
      return false
    }
  } else if(id==='language'){
    const cards=[
      ['你好','nǐ hǎo','你好','nei5 hou2','Hello'],
      ['你在做什么？','nǐ zài zuò shénme?','你做緊咩呀？','nei5 zou6 gan2 me1 aa3?','What are you working on?'],
      ['一起吃饭吧！','yìqǐ chī fàn ba!','一齊食飯啦！','jat1 cai4 sik6 faan6 laa1!','Let’s eat together!'],
      ['明天见！','míngtiān jiàn!','聽日見！','ting1 jat6 gin3!','See you tomorrow!']
    ]
    let lang=0,i=0,guess=-1
    draw=()=>heading('chat','At a meet-up','Which translation fits?')+row(['Mandarin','Cantonese'],lang)+
      '<div class="dm-word"><b lang="'+(lang?'yue-Hant':'zh-Hans')+'">'+cards[i][2*lang]+'</b><span>'+cards[i][2*lang+1]+'</span></div><div class="dm-row">'+
      [(i+1)%4,(i+2)%4,i].sort((a,b)=>(a*3+1)%4-(b*3+1)%4).map(n=>button('a'+n,cards[n][4],'aria-pressed="'+(guess===n)+'"')).join('')+'</div>'+
      (guess===i?'<div class="dm-row"><span role="status">Correct! '+(i+1)+' of 4</span>'+main('next',i===3?'Practice again':'Next phrase')+'</div>':guess>=0?note('Try again. That means “'+cards[guess][lang*2]+'”.'):'')
    act=k=>{if(typeof k==='number'){lang=k;i=0;guess=-1}else if(k==='next'){i=(i+1)%4;guess=-1}else{guess=+k.slice(1);if(guess===i)earn()}}
  } else if(id==='travel'){
    const places=[['ICN','Seoul','Tea and a walk through the lanes of Ikseon-dong','A picnic on the Han River','tea'],['MEX','Mexico City','Look up at the tiles of the Casa de los Azulejos','Wander the tree-lined paths of Parque México','bloom'],['LIS','Lisbon','Climb the narrow streets of Alfama','Watch the sailboats from the waterfront','boat']]
    let n=0;const log=read();let stamps=places.map((_,i)=>log?.[i]===true)
    draw=()=>heading('boat','A day abroad',stamps.filter(Boolean).length+' of 3 souvenir stamps collected')+row(places.map(p=>p[1]),n)+
      '<div class="dm-ticket"><div><small>BOARDING PASS</small><strong>SFO ··· '+places[n][0]+'</strong></div><div class="dm-stamp '+(stamps[n]?'dm-visited':'')+'">'+art(places[n][4])+'</div></div>'+
      '<div class="dm-plan"><b>AM</b><span>'+places[n][2]+'.</span><b>PM</b><span>'+places[n][3]+'.</span></div>'+
      (stamps[n]?note('You have a '+places[n][1]+' stamp!'):main('add','Stamp my ticket'))
    act=k=>{if(k==='add'){stamps[n]=true;save(stamps);earn()}else n=k}
  } else if(id==='holiday'){
    const wishes=['A good friend','A homemade meal','A quiet morning','A little courage','A fresh start']
    const past=read();let grown=wishes.map((_,i)=>past?.[i]===true)
    draw=()=>heading('bud','Plant a little gratitude','Pick something you’re thankful for to grow a flower.')+
      '<div class="dm-garden">'+grown.map((v,i)=>'<div class="'+(v?'dm-grown':'')+'">'+art(v?'bloom':'bud')+'</div>').join('')+'</div>'+
      '<div class="dm-row">'+wishes.map((s,i)=>button(i,(grown[i]?'✓ ':'')+s,grown[i]?'disabled':'')).join('')+'</div>'+
      (grown.every(Boolean)?note('All five flowers are in bloom.'):note(grown.filter(Boolean).length+' of 5 flowers in bloom'))+
      (grown.some(Boolean)?button('new','Replant garden'):'')
    act=k=>{if(k==='new')grown.fill(false);else{grown[k]=true;earn()}save(grown)}
  } else if(id==='potluck'){
    const dishes=['Scallion pancakes','Mango sticky rice','Jasmine tea','Cucumber salad']
    let mine=-1,ready=false
    draw=()=>heading('bowl','Picnic at Golden Gate Park','Pick a dish to round out the neighborhood potluck.')+
      '<div class="dm-plan"><b>Jo</b><span>Handmade dumplings</span><b>Sam</b><span>Sesame noodles</span><b>You</b><span>'+(mine>=0?dishes[mine]:'Still deciding')+'</span></div>'+
      (ready?note('Your dish is on the picnic list. '+['Bring a dipping sauce to share.','Pack small bowls and spoons.','Bring reusable cups for everyone.','Keep the dressing separate until serving.'][mine])+button('edit','Change dish'):row(dishes,mine)+button('save','Add my dish','class="dm-main" '+(mine<0?'disabled':'')))
    act=k=>{if(k==='save'){ready=true;earn()}else if(k==='edit')ready=false;else mine=k}
  } else if(id==='care'){
    let mood=-1,finished=false
    const options=['Happy','Tired','Restless','Calm']
    const rest=['Think of a small win you’d like to remember.','Let your shoulders drop and take a moment away from the screen.','Look around and find three things in your favorite color.','Listen for the quietest sound you can hear.']
    draw=()=>heading('heart','How are you feeling?','This check-in disappears when you leave.')+
      '<div class="dm-row dm-moods">'+options.map((x,i)=>button(i,art(['sun','tea','boat','bloom'][i])+x,'aria-pressed="'+(mood===i)+'"')).join('')+'</div>'+
      (finished?note('Thanks for taking a moment for yourself.')+button('reset','Check in again'):mood>=0?note(rest[mood])+main('finish','Done'):'')
    act=k=>{if(k==='reset'){mood=-1;finished=false}else if(k==='finish'){finished=true;earn()}else{mood=k;finished=false}}
  } else if(id==='bakery'){
    const colors=['#f6b2b9','#b4d4a6','#fff0c7']
    let glaze=0,shape=0,box=[]
    draw=()=>heading('cake','Ice a sugar cookie','Pack a tiny box of three cookies.')+
      '<div class="dm-cookie"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="61" r="54" fill="#d28d53"/><circle cx="60" cy="58" r="53" fill="#f3c884"/><circle cx="60" cy="58" r="45" fill="'+colors[glaze]+'" stroke="#fff8e2" stroke-width="3" stroke-dasharray="2 5"/><svg x="26" y="24" width="68" height="68" viewBox="0 0 64 64">'+art(['bloom','heart','berry'][shape])+'</svg></svg><div>'+row(['Rose','Matcha','Vanilla'],glaze)+
      '<div class="dm-row">'+['Flower','Heart','Berry'].map((s,i)=>button('s'+i,s,'aria-pressed="'+(shape===i)+'"')).join('')+'</div></div></div>'+
      '<div class="dm-row"><div class="dm-box" aria-label="'+box.length+' cookies in box">'+[0,1,2].map(i=>box[i]||'<i></i>').join('')+'</div>'+main('box',box.length===3?'New box':'Pack cookie')+'</div>'+(box.length===3?note('Your cookie box is ready to share!'):'')
    act=k=>{if(k==='box'){if(box.length===3)box=[];else{box.push(host.querySelector('.dm-cookie > svg').outerHTML);if(box.length===3)earn()}}else if(typeof k==='number')glaze=k;else shape=+k[1]}
  } else { throw new Error('Unknown village demo: '+id) }
  paint()
}
