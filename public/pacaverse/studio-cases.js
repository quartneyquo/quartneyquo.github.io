// Local Studio games. These are playable analogies, never production orders,
// event floor plans, real reservations or changes to the visitor’s passport.
export const challenges={
  pearle:{
    kind:'Travel puzzle', title:'A day in Paris',
    brief:'Friends sent you four places to visit. Fit a museum, lunch and a sunset cruise into one day. Keep the group together if plans change.',
    how:'Drag each place to a time, or tap the two in order. To swap stops, drag one onto the other.',
    desk:'Your itinerary'
  },
  nvidia:{
    kind:'Automation puzzle', title:'Four NFR orders, one run',
    brief:'Opaca has four NFR orders to process. Wire the first slip so the next three can go through on their own.',
    how:'Connect a value to its destination by dragging or tapping both ends. Then run the batch. The slips and fields are fictional.',
    desk:'Wire the batch'
  },
  valley:{
    kind:'Route puzzle', title:'Doors open in 14 steps',
    brief:'It’s opening time at Build What You Love. Help first-timers, ready teams and online builders get started before Opaca runs out of steps.',
    how:'Tap a floor tile to walk there or use the arrow keys. Each square costs a step. Visit all three stations and walk around the plants.',
    desk:'Open the floor'
  },
  village:{
    kind:'Photo hunt', title:'The walkthrough froze.',
    brief:'A visitor is peeking inside PacaMoney. The animation won’t play. Take three useful stills so they can see what the app does.',
    how:'Move the viewfinder with a tap, a drag or the arrow keys. Center the requested detail, then take the shot.',
    desk:'Shoot the preview'
  },
  sketchbook:{
    kind:'Memory game', title:'Twice around the Bay',
    brief:'A visitor went to each stop twice. Pair up their visits to fill the postcard with one stamp per place.',
    how:'Flip two cards at a time. Matching visits earn a stamp. If they differ, remember their places and turn another card.',
    desk:'Match the visits'
  }
}

function shuffle(values,random){
  const deck=[...values]
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1))
    ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  return deck
}

export function startGame(id,random=Math.random){
  const base={id,done:false,attempted:false,message:'',note:'',selected:null}
  switch(id){
    case 'pearle':return {...base,slots:[null,null,null],closed:null,moves:0,checks:0}
    case 'nvidia':return {...base,wires:[null,null,null],processed:0,runs:0,errors:[]}
    case 'valley':return {...base,path:[entrance]}
    case 'village':return {...base,x:50,y:50,shots:[],tries:0,current:0}
    case 'sketchbook':return {...base,deck:shuffle([...stamps.keys(),...stamps.keys()],random),up:[],pairs:[],turns:0}
    default:throw new Error('Unknown Studio project')
  }
}

// Pearle. The first museum is a free choice. Its closure creates a second
// round where the booked lunch and boat should survive the edit.
export const times=['9 am','12:30 pm','6 pm']
export const places=[
  {name:'Louvre',slot:0,art:0,hint:'Museum'},
  {name:'Seine cruise',slot:2,art:2,hint:'Sunset'},
  {name:'Le Marais',slot:1,art:1,hint:'Lunch'},
  {name:'Orsay',slot:0,art:3,hint:'Museum'}
]
export function placeStop(g,place,slot){
  if(g.done||!places[place]||g.closed===place||!times[slot])return
  const from=g.slots.indexOf(place)
  g.selected=null
  if(from===slot)return
  if(from!==-1)g.slots[from]=g.slots[slot]
  g.slots[slot]=place
  g.moves++
  g.message=''
}
export function checkDay(g){
  if(g.done||g.slots.includes(null))return
  g.selected=null
  g.checks++
  const wrong=g.slots.findIndex((place,i)=>places[place].slot!==i)
  if(wrong!==-1){
    g.attempted=true
    const place=places[g.slots[wrong]]
    g.message=`${place.name} doesn’t fit at ${times[wrong]}. ${['The museums have morning tickets.','The café only has a lunch table.','The boat sails at sunset.'][place.slot]}`
    return
  }
  if(g.closed===null){
    g.closed=g.slots[0]
    g.slots[0]=null
    g.message=`New message! ${places[g.closed].name} sold out. Save the morning without losing lunch or the boat.`
    return
  }
  g.done=g.attempted=true
  g.message=`Trip saved! ${places[g.slots[0]].name} at 9, lunch in Le Marais and a sunset cruise.`
}

// NVIDIA. One wiring diagram is applied to every fictional row. The work is
// defining reusable connections, not entering data into four separate forms.
export const slips=[
  ['Poppy','2','NFR-17'],['Fern','7','NFR-18'],['Iris','4','NFR-19'],['Aster','3','NFR-20']
]
export const sockets=['Order ID','Team','Kits']
const fieldOrder=[2,0,1]
export function wire(g,source,target){
  if(g.done||g.processed||slips[0][source]===undefined||!sockets[target])return
  const old=g.wires.indexOf(source)
  if(old!==-1)g.wires[old]=null
  g.wires[target]=source
  g.selected=null
  g.errors=[]
  g.message=''
}
export function formatSlip(wires,row){
  return wires.map(source=>row[source]??'')
}
export function runBatch(g){
  if(g.done||g.processed||g.wires.includes(null))return
  g.runs++
  g.selected=null
  g.attempted=true
  g.errors=fieldOrder.map((source,i)=>source===g.wires[i]?null:i).filter(i=>i!==null)
  if(g.errors.length){
    const i=g.errors[0]
    const value=formatSlip(g.wires,slips[0])[i]
    g.message=`The first slip put “${value}” in ${sockets[i]}. Reconnect the marked fields and run it again.`
    return
  }
  processNext(g)
}
export function processNext(g){
  if(!g.runs||g.errors.length||g.done||g.wires.includes(null))return
  const row=slips[g.processed]
  const [id,team,kits]=formatSlip(g.wires,row)
  g.processed++
  g.done=g.processed===slips.length
  g.message=g.done?'All four NFR orders went through on the same connections.':`Processed ${id} · ${team} · ${kits} kits`
}

// AI Valley. A click walks the same legal squares as keyboard movement.
// Keep the path so undo, the breadcrumb trail and the report always agree.
export const width=6, height=5, entrance=24, stepLimit=14
export const plants=[7,8,10,14,16,18,20,22]
export const stations=[
  {at:1,name:'Workshop',art:5,detail:'First-timers have help setting up.'},
  {at:5,name:'Online room',art:6,detail:'Remote builders can join the room.'},
  {at:29,name:'Build tables',art:4,detail:'Ready teams can start coding.'}
]
export const opened=g=>stations.filter(s=>g.path.includes(s.at)).sort((a,b)=>g.path.indexOf(a.at)-g.path.indexOf(b.at))
export const remaining=g=>stepLimit+1-g.path.length
export function neighbors(at){
  const x=at%width
  return [x>0?at-1:-1,x<width-1?at+1:-1,at-width,at+width].filter(n=>n>=0&&n<width*height&&!plants.includes(n))
}
export function routeTo(start,destination){
  const routes=[[start]],seen=new Set([start])
  for(const path of routes){
    const at=path.at(-1)
    if(at===destination)return path.slice(1)
    for(const n of neighbors(at)){
      if(seen.has(n))continue
      seen.add(n)
      routes.push([...path,n])
    }
  }
  return []
}
export function walk(g,to){
  if(g.done||remaining(g)===0||!neighbors(g.path.at(-1)).includes(to))return
  const station=stations.find(s=>s.at===to&&!g.path.includes(to))
  g.path.push(to)
  g.message=station?.detail||''
  if(opened(g).length===stations.length){
    g.attempted=g.done=true
    g.message=`All three stations open in ${g.path.length-1} steps! Everyone can start building.`
  }else if(!remaining(g)){
    g.attempted=true
    g.message='Out of steps. Try starting along the bottom row, or undo your last step.'
  }
}
export function undoStep(g){
  if(g.done||g.path.length===1)return
  g.path.pop()
  g.message='One step back. You can try a different path.'
}

// Paca Village. The targets are percentages of the actual 800 × 500
// PacaMoney screenshot, independent of viewport size or pointer type.
export const targets=[
  {name:'Opaca',clue:'Find Opaca sitting on the savings.',x:53.5,y:73.5},
  {name:'Add expense',clue:'Frame the green “Add expense” button.',x:32.5,y:72},
  {name:'Import PDF',clue:'Find the button to import a PDF statement.',x:82,y:62}
]
export function aim(g,x,y){
  if(g.done)return
  g.x=Math.max(17,Math.min(83,x))
  g.y=Math.max(18,Math.min(82,y))
  g.message=''
}
export function snap(g){
  if(g.done)return
  const position=[g.x,g.y].join(',')
  if(position!==g.lastPosition)g.tries++
  g.lastPosition=position
  const t=targets[g.shots.length],dx=t.x-g.x,dy=t.y-g.y
  if(Math.abs(dx)>7||Math.abs(dy)>9){
    const horizontal=dx>0?'right':'left',vertical=dy>0?'down':'up'
    const hint=Math.abs(dx)*1.6>Math.abs(dy)?horizontal:vertical
    g.message=`Move the frame ${hint} to center ${t.name}.`
    if(g.tries>=4)g.attempted=true
    return
  }
  g.shots.push({x:g.x,y:g.y})
  g.done=g.shots.length===targets.length
  if(g.done)g.attempted=true
  g.message=g.done?'Your preview works without animation. Flip through your three photos.':`${t.name} captured. Find the next detail.`
}

// Portfolio. Matching two visits to one place prints just one stamp.
export const stamps=['AI Valley','NVIDIA','Pearle','Bakes','Village','About']
export function flip(g,i){
  if(g.done||!Number.isInteger(i)||i<0||i>=g.deck.length||g.pairs.includes(g.deck[i]))return
  if(g.up.length===2)g.up=[]
  if(g.up.includes(i))return
  g.up.push(i)
  const place=g.deck[i]
  if(g.up.length===1){
    g.message=`${stamps[place]}. Where’s the other visit?`
    return
  }
  g.turns++
  if(g.turns>=6)g.attempted=true
  if(g.deck[g.up[0]]!==place){
    g.message=`${stamps[g.deck[g.up[0]]]} and ${stamps[place]}. Pick another card to keep looking.`
    return
  }
  g.pairs.push(place)
  g.up=[]
  g.done=g.pairs.length===stamps.length
  g.message=g.done?`Postcard complete! Six stamps in ${g.turns} turns.`:`${stamps[place]} stamped! Two visits, one stamp.`
}

// No story, result or shortcut to the comparison before meaningful play.
export function report(g){
  if(!g.attempted)return null
  switch(g.id){
    case 'pearle':{
      const itinerary=g.slots.map(id=>places[id]?.name||'Open slot').join(' → ')
      return {
        summary:itinerary,
        comparison:[g.done
          ?`When ${places[g.closed].name} sold out, you could replace that visit and keep the other two. Imagine doing that after five friends have voted on the day.`
          :'A single timing conflict can make a whole itinerary feel wrong. I wanted the group to fix that one detail without losing what already worked.',
          'I gave each activity its own vote and edit controls. A friend could suggest another museum without taking away anyone’s lunch plans.']
      }
    }
    case 'nvidia':return {
      summary:`${g.processed} of ${slips.length} sample NFR orders · ${g.runs} ${g.runs===1?'run':'runs'}`,
      comparison:[g.done
        ?'Your connections worked for four different slips. The important part was that you only had to set them up once.'
        :'One crossed wire would repeat the same mistake across the whole batch. Try checking the first output before sending the rest through.',
        'The slips are a game example. At NVIDIA, I used Python to automate the repeated work on NFR orders.']
    }
    case 'valley':{
      const order=opened(g)
      return {
        summary:`${g.path.length-1} steps · ${order.length} of 3 stations open`,
        comparison:[order.length?`You opened the ${order[0].name.toLowerCase()} first. ${order[0].detail} Every extra step meant another group was waiting.`:'The room filled up before anyone could get started.',
          'In the game Opaca has to visit each station. At Build What You Love, I gave builders several ways to start at once so nobody had to wait for a single host.']
      }
    }
    case 'village':return {
      summary:`${g.shots.length} of 3 frames captured · ${g.tries} shots`,
      comparison:[g.done
        ?'Your stills let someone linger on the savings, the expense button and the statement import. A visitor can see where to start without waiting for a video.'
        :'A picture is only useful if it shows the detail someone came to see. Even a working animation can go by too fast to read.',
        'I paired a still budget overview with a walkthrough people could pause. The link to the app stays available either way.']
    }
    case 'sketchbook':return {
      summary:`${g.pairs.length} of 6 stamps · ${g.turns} turns`,
      comparison:[g.done?'You found twelve visits but collected six stamps. In the real passport, you can revisit the same place a hundred times and it still counts once.':'You saw how often the same place can come up. Treating each sighting as progress would give away the postcard too early.',
        'In the game you remember where each visit happened. On my site the browser takes care of that, so people can pick up the trail tomorrow.']
    }
  }
}
