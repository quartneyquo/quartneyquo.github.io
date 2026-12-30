const { test, before } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const path = require('node:path')

let games, projects, programs
const studio = name => readFileSync(path.join(__dirname, '../public/pacaverse/', name))
const moduleURL = source => 'data:text/javascript;base64,'+Buffer.from(source).toString('base64')
before(async () => {
  // The site serves native ES modules. The repository also runs on Node 20.
  games = await import(moduleURL(studio('studio-cases.js')))
  const eventsURL=moduleURL(studio('studio-events.js'))
  programs = (await import(eventsURL)).programs
  projects = await import(moduleURL(studio('studio-work.js').toString().replace(/\.\/studio-events\.js\?v=[\w-]+/,eventsURL)))
})

test('Behind the scenes opens on the writeup unless the link explicitly offers a game', () => {
  assert.equal(projects.studioMode('#studio'),'brief')
  for(const id of Object.keys(games.challenges)){
    const base='#studio/'+id
    assert.equal(projects.studioMode(base),'brief')
    assert.equal(projects.studioMode(base+'/brief'),'brief')
    assert.equal(projects.studioMode(base+'/play'),'play')
  }
  assert.match(studio('clock.js').toString(),/#studio\/pearle\/play/)
  assert.match(studio('keepsakes.js').toString(),/#studio\/\$\{id\}\/play/)
})

test('all five writeups include the problem, approach, tools, results and demo without a game score', () => {
  assert.deepEqual(Object.keys(projects.work), Object.keys(games.challenges))
  for(const [id,job] of Object.entries(projects.work)){
    const g = games.startGame(id)
    const summary = projects.facts(job)
    const story = {id,detail:id==='pearle',more:'View project',href:'#example'}
    // No earn callback or player data is needed to read a project.
    const html = projects.brief(story,{icon:()=>''})
    for(const text of [job.role,job.result,job.shortTools])assert.ok(text && summary.includes(text))
    const detail=id==='valley'?['Inside six events']:[job.decisionTitle,job.decision,job.shortTools]
    for(const text of [job.title,job.period,job.problem,job.scope,job.role,...detail,job.demo]){
      assert.ok(text && html.includes(text),id+' is missing '+text)
    }
    assert.match(html,/The problem.*What I did.*Tools I used/s)
    assert.match(html,/aria-label="Results"/)
    assert.equal(html.match(/data-try/g)?.length,1)
    const target=id==='valley'?'st-events-title':'st-tools'
    assert.ok(html.includes('data-tools aria-controls="'+target+'"') && html.includes('id="'+target+'"'))
    assert.match(html,/aria-controls="st-sample".*id="st-sample"/s)
    assert.ok(job.tools.length>=2)
    assert.ok(job.stats.length>=2)
    for(const [label,value] of [...job.tools,...job.stats]){
      assert.ok(label && html.includes(label))
      assert.ok(value && html.includes(value))
    }
    if(job.evidence)assert.ok(html.includes(job.evidence[1]))
    assert.doesNotMatch(html,/st-reflection|st-compare-title|undefined/)
    assert.equal(games.report(g),null)
  }
})

test('project briefs link to the original work and separate personal tools from sponsor use', () => {
  const render = id=>projects.brief({id,detail:id==='pearle',more:'Open',href:'#museum/love/album'},{icon:()=>''})
  assert.match(render('pearle'),/data-original/)
  assert.match(render('pearle'),/built Pearle in Replit.*Google Places API/s)
  assert.match(projects.work.pearle.shortTools,/^Replit/)
  assert.doesNotMatch(render('pearle')+projects.facts(projects.work.pearle),/OpenAI/i)
  assert.match(render('valley'),/#museum\/love\/album/)
  assert.match(render('valley'),/19 of 49 projects named Replit/)
  assert.doesNotMatch(projects.work.valley.shortTools,/Replit/)
  assert.match(render('nvidia'),/data-estimate/)
  assert.match(render('nvidia'),/75%.*less time per NFR order/s)
  assert.match(render('nvidia'),/Python.*NFR order processing.*SAP & Salesforce.*broader operations role/s)
  assert.match(render('nvidia'),/two hours to 30 minutes, saving 90 minutes per order/)
  assert.match(render('nvidia'),/wrote a Python script.*Claude Code, then switched to Codex/s)
  assert.match(projects.work.nvidia.shortTools,/Python.*Claude Code, then Codex/)
  assert.equal(projects.work.nvidia.period,'Oct 2025 – Aug 2026')
})

test('AI Valley combines operating scope with six event stories, five albums and three galleries', () => {
  const html=projects.brief({id:'valley'},{icon:()=>''})
  assert.match(html,/\$50K\+.*sponsorship revenue.*15K\+.*127.*The problem.*50\+ companies/s)
  assert.match(html,/independently produced.*Berlin.*34 guests/s)
  assert.equal((html.match(/data-program="/g)||[]).length,6)
  assert.equal((html.match(/#museum\/\w+\/album/g)||[]).length,5)
  assert.equal(Object.values(programs).reduce((sum,e)=>sum+e.projects,0),127)
  assert.equal(Object.values(programs).filter(e=>e.projects).length,3)
  for (const [id,e] of Object.entries(programs)){
    assert.ok(html.includes('data-program="'+id+'"'))
    assert.ok(html.includes('id="st-program-'+id+'"'))
    assert.ok(html.includes(e.story)&&html.includes(e.outcome)&&html.includes(e.highlight))
    if(id!=='clinic')assert.ok(html.includes('#museum/'+id+'/album'))
    const url='https://www.aivalley.io/events/'+e.slug+(e.projects?'/projects':'')
    assert.ok(html.includes('href="'+url+'"'))
    for(const file of [e.photo,'..'+e.poster])assert.ok(studio(file).length>0)
  }
})

test('portfolio and Pacaverse credit Replit for Pearle and Claude Code then Codex for NVIDIA', () => {
  for(const filename of ['src/pages/index.tsx','src/data/trips.ts','src/components/PortfolioHomepage.tsx','public/pacaverse/clock.js','public/pacaverse/journal.js','public/pacaverse/studio-cases.js']){
    const text=readFileSync(path.join(__dirname,'..',filename),'utf8')
    assert.doesNotMatch(text,/OpenAI API/i,filename)
    assert.match(text,/Pearle in Replit/,filename)
    assert.match(text,/Python script[\s\S]{0,275}Claude Code[^.]{0,55}Codex/,filename)
  }
})

test('NFR feedback identifies the simulated field that went wrong and labels the slips fictional', () => {
  const game=games.startGame('nvidia')
  games.wire(game,0,0)
  games.wire(game,1,1)
  games.wire(game,2,2)
  games.runBatch(game)
  const result=games.report(game)
  assert.match(result.comparison[0],/“Poppy” in Order ID/)
  assert.match(result.comparison[1],/fictional/)
  assert.doesNotMatch(projects.work.nvidia.scope,/Poppy|Kits|slips/)
})

test('all five games start with their answers locked and keep separate state', () => {
  const ids = ['pearle','nvidia','valley','village','sketchbook']
  assert.deepEqual(Object.keys(games.challenges),ids)
  for(const id of ids){
    const game = games.startGame(id)
    assert.equal(games.report(game),null)
    assert.equal(game.done,false)
    game.note = 'A private thought'
    assert.equal(games.startGame(id).note,'')
  }
})

test('either museum may sell out, and replacing it preserves lunch and the cruise', () => {
  for(const museum of [0,3]){
    const g = games.startGame('pearle')
    games.placeStop(g,museum,0)
    games.placeStop(g,2,1)
    games.checkDay(g)
    assert.equal(games.report(g),null)
    games.placeStop(g,1,2)
    games.checkDay(g)
    assert.equal(g.closed,museum)
    assert.deepEqual(g.slots,[null,2,1])
    assert.equal(games.report(g),null)
    games.placeStop(g,museum,0)
    assert.equal(g.slots[0],null)
    games.placeStop(g,3-museum,0)
    games.checkDay(g)
    assert.equal(g.done,true)
    assert.match(games.report(g).summary,/Le Marais → Seine cruise/)
  }
})

test('a timing conflict gives feedback, and moving an occupied stop swaps it', () => {
  const g = games.startGame('pearle')
  ;[0,1,2].forEach((id,i)=>games.placeStop(g,id,i))
  games.checkDay(g)
  assert.equal(g.done,false)
  assert.match(g.message,/sunset/)
  assert.ok(games.report(g))
  games.placeStop(g,2,1)
  assert.deepEqual(g.slots,[0,2,1])
  games.checkDay(g)
  assert.equal(g.closed,0)
})

test('NFR wiring validates every permutation and applies the same automation to four rows', () => {
  for(const mapping of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
    const g = games.startGame('nvidia')
    mapping.forEach((source,i)=>games.wire(g,source,i))
    games.runBatch(g)
    if(mapping.join('')==='201'){
      for(const [team,kits,id] of games.slips){
        assert.deepEqual(games.formatSlip(g.wires,[team,kits,id]),[id,team,kits])
        games.processNext(g)
      }
      assert.equal(g.processed,4)
      assert.equal(g.done,true)
      assert.match(games.report(g).summary,/4 of 4 sample NFR orders/)
    }else{
      assert.equal(g.processed,0)
      assert.equal(g.done,false)
      assert.ok(g.errors.length>=2)
      assert.ok(games.report(g))
    }
  }
})

test('rewiring unplugs a previous connection and a partial run never reveals the story', () => {
  const g = games.startGame('nvidia')
  games.wire(g,1,1)
  games.wire(g,1,2)
  assert.deepEqual(g.wires,[null,null,1])
  games.runBatch(g)
  assert.equal(games.report(g),null)
  ;[2,0,1].forEach((source,i)=>games.wire(g,source,i))
  games.runBatch(g)
  games.wire(g,1,1)
  assert.deepEqual(g.wires,[2,0,1])
  assert.equal(g.processed,1)
})

test('Pacaverse describes NFR automation without presenting the old renewal story', () => {
  for(const name of ['studio.js','studio-work.js','studio-cases.js','clock.js','journal.js']){
    const copy = studio(name).toString()
    assert.match(copy,/NFR/)
    assert.doesNotMatch(copy,/renewal|sales order|license request|term in months/i)
  }
})

test('all possible paths respect the walls and edges, including the row breaks', () => {
  const {width,height,plants,neighbors,routeTo} = games
  const walkable = Array.from({length:width*height},(_,i)=>i).filter(i=>!plants.includes(i))
  for(const a of walkable){
    for(const b of neighbors(a)){
      assert.ok(walkable.includes(b))
      assert.equal(Math.abs(a%width-b%width)+Math.abs(Math.floor(a/width)-Math.floor(b/width)),1)
      assert.ok(neighbors(b).includes(a))
    }
    for(const b of walkable){
      let cell = a
      for(const step of routeTo(a,b)){
        assert.ok(neighbors(cell).includes(step))
        cell = step
      }
      assert.equal(cell,b)
    }
  }
})

function walkTo(game,target){
  for(const point of games.routeTo(game.path.at(-1),target))games.walk(game,point)
}
test('the host can open three stations under budget, and cannot walk through plants', () => {
  const g = games.startGame('valley')
  games.walk(g,18)
  assert.equal(games.remaining(g),14)
  walkTo(g,29)
  assert.equal(games.opened(g).length,1)
  games.undoStep(g)
  assert.equal(games.opened(g).length,0)
  walkTo(g,29)
  walkTo(g,5)
  assert.equal(games.report(g),null)
  walkTo(g,1)
  assert.equal(g.done,true)
  assert.equal(games.remaining(g),1)
  assert.match(games.report(g).summary,/13 steps · 3 of 3/)
})
test('a longer route stops at zero steps with a hint and an undo', () => {
  const g = games.startGame('valley')
  for(const to of [1,5,29])walkTo(g,to)
  assert.equal(games.remaining(g),0)
  assert.equal(g.done,false)
  assert.match(g.message,/Out of steps/)
  assert.ok(games.report(g))
  games.undoStep(g)
  assert.equal(games.remaining(g),1)
})

test('aiming clamps to the image, repeating a miss cannot skip the game, and all captures persist', () => {
  const g=games.startGame('village')
  games.aim(g,-10,200)
  assert.deepEqual([g.x,g.y],[17,82])
  for(let i=0;i<6;i++)games.snap(g)
  assert.equal(games.report(g),null)
  assert.match(g.message,/right/)
  for(const target of games.targets){
    games.aim(g,Math.round(target.x/5)*5,Math.round(target.y/5)*5)
    games.snap(g)
  }
  assert.equal(g.done,true)
  assert.equal(g.shots.length,3)
  assert.equal(g.tries,4)
  games.snap(g)
  assert.equal(g.tries,4)
  assert.match(games.report(g).summary,/3 of 3/)
})

test('a memory deck has six pairs, ignores double taps and stamps each location once', () => {
  for(const rng of [()=>0,()=>0.33,()=>0.99]){
    const g=games.startGame('sketchbook',rng)
    assert.equal(g.deck.length,12)
    for(const place of games.stamps.keys()){
      const pair=g.deck.flatMap((s,i)=>s===place?[i]:[])
      assert.equal(pair.length,2)
      games.flip(g,pair[0])
      games.flip(g,pair[0])
      assert.equal(g.pairs.length,place)
      games.flip(g,pair[1])
      games.flip(g,pair[0])
      assert.equal(g.pairs.length,place+1)
    }
    assert.equal(g.done,true)
    assert.equal(g.turns,6)
    assert.match(games.report(g).summary,/6 of 6/)
  }
})

test('mismatches stay visible until the next flip, with no time penalty', () => {
  const g=games.startGame('sketchbook',()=>0.99)
  games.flip(g,0)
  games.flip(g,1)
  assert.deepEqual(g.up,[0,1])
  assert.equal(g.pairs.length,0)
  games.flip(g,2)
  assert.deepEqual(g.up,[2])
  assert.equal(games.report(g),null)
})
