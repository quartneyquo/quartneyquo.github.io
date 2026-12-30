const { test, before } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const path = require('node:path')

let notebook, projects, programs
const studio = name => readFileSync(path.join(__dirname, '../public/pacaverse/', name))
const moduleURL = source => 'data:text/javascript;base64,'+Buffer.from(source).toString('base64')
before(async () => {
  // The site serves native ES modules. The repository also runs on Node 20.
  const eventsURL=moduleURL(studio('studio-events.js'))
  programs = (await import(eventsURL)).programs
  const workURL=moduleURL(studio('studio-work.js').toString().replace(/\.\/studio-events\.js\?v=[\w-]+/,eventsURL))
  projects = await import(workURL)
  notebook = await import(moduleURL(studio('studio.js').toString()
    .replace(/\.\/studio-work\.js\?v=[\w-]+/,workURL)
    .replace(/\.\/pins\.js\?v=[\w-]+/,moduleURL(studio('pins.js')))))
})

test('AI Valley opens first and project bookmarks still resolve to their original writeups', () => {
  const {initialStory,studioIds}=notebook
  assert.deepEqual(studioIds,['valley','pearle','nvidia','village','sketchbook'])
  for(const [index,id] of studioIds.entries()){
    for(const suffix of ['','/brief','/play'])assert.equal(initialStory('#studio/'+id+suffix),index)
  }
  assert.equal(initialStory('#studio/valley/brief/berlin'),0)
  assert.equal(initialStory('#studio/valley/brief/clinic'),0)
  assert.equal(initialStory('#studio/unknown'),0)
  assert.equal(initialStory('#studio'),0)
})

test('the Studio, Time Machine and souvenir room link directly to project stories', () => {
  const desk=studio('studio.js').toString()
  const clock=studio('clock.js').toString()
  const keepsakes=studio('keepsakes.js').toString()
  const passport=studio('main.js').toString()
  assert.match(desk,/Courtney_Ko_Resume_2026\.pdf/)
  assert.match(desk,/api\.earn\('studio:'\+s\.id\)/)
  assert.match(passport,/Open three project writeups in the Studio/)
  assert.match(clock,/#studio\/pearle\/brief/)
  assert.match(keepsakes,/#studio\/\$\{id\}\/brief/)
  assert.doesNotMatch(desk+clock+keepsakes+passport,/data-mode="play"|studio-(?:play|cases)\.js|#studio\/[^\s'"]+\/play|Play game|Play in the Studio|Studio games/i)
})

test('each project leads with its outcome and shows the work without a separate game or demo', () => {
  assert.deepEqual(Object.keys(projects.work),notebook.studioIds)
  for(const [id,job] of Object.entries(projects.work)){
    const story = {id,detail:id==='pearle',more:'View project',href:'#example'}
    const html = projects.brief(story,{icon:()=>''})
    const detail=id==='valley'?['Inside six events',job.example]:[job.problem,job.decisionTitle,job.decision,job.shortTools]
    assert.ok(job.summary,id+' needs a short tab description')
    for(const text of [job.title,job.period,job.scope,job.role,...detail]){
      assert.ok(text && html.includes(text),id+' is missing '+text)
    }
    assert.match(html,id==='valley'?/What I owned.*How I checked the results.*Tools I used/s:/The problem.*What I did.*Tools I used/s)
    if (['valley','nvidia','pearle'].includes(id)){
      assert.ok(job.stats.length>=2)
      assert.match(html,/aria-label="Results".*(The problem|What I owned)/s)
    } else {
      assert.doesNotMatch(html,/aria-label="Results"/)
      assert.ok(job.evidence, 'Design projects should link to the implementation')
    }
    assert.ok(html.includes('data-tools aria-controls="st-tools"') && html.includes('id="st-tools"'))
    if(id==='valley')assert.ok(html.includes('data-events aria-controls="st-events-title"') && html.includes('id="st-events-title"'))
    assert.doesNotMatch(html,/data-try|st-sample|st-practice|st-demo|Play game|Your result/i)
    assert.ok(job.tools.length>=2)
    for(const [label,value] of [...job.tools,...(job.stats||[])]){
      assert.ok(label && html.includes(label))
      assert.ok(value && html.includes(value))
    }
    if(job.evidence)assert.ok(html.includes(job.evidence[1]))
    assert.doesNotMatch(html,/st-reflection|st-compare-title|undefined/)
  }
})

test('project briefs link to the original work and separate personal tools from sponsor use', () => {
  const render = id=>projects.brief({id,detail:id==='pearle',more:'Open',href:'#museum/love/album'},{icon:()=>''})
  assert.match(render('pearle'),/data-original/)
  assert.match(render('pearle'),/built Pearle in Replit.*Google Places API/s)
  assert.match(projects.work.pearle.shortTools,/^Replit/)
  assert.doesNotMatch(render('pearle'),/OpenAI/i)
  assert.match(render('valley'),/#museum\/love\/album/)
  assert.match(render('valley'),/19 of 49 projects named Replit/)
  assert.doesNotMatch(projects.work.valley.tools.map(([name])=>name).join(),/Replit/)
  assert.match(render('nvidia'),/data-estimate/)
  assert.match(render('nvidia'),/75%.*less time per NFR order/s)
  assert.match(render('nvidia'),/Python.*NFR order processing.*SAP & Salesforce.*broader operations role/s)
  assert.match(render('nvidia'),/two hours to 30 minutes, saving 90 minutes per order/)
  assert.match(render('nvidia'),/wrote a Python script.*Claude Code, then switched to Codex/s)
  assert.match(projects.work.nvidia.shortTools,/Python.*Claude Code, then Codex/)
  assert.equal(projects.work.nvidia.period,'Oct 2025 – Aug 2026')
})

test('AI Valley shows Courtney’s event workflow and keeps demo tools in the event stories', () => {
  const tools=projects.work.valley.tools
  assert.deepEqual(tools.map(([name])=>name),['Codex','AI Valley platform','Luma','Canva'])
  assert.match(tools[0][1],/sponsors.*invite lists.*Fix My Agent.*attendance/)
  assert.match(tools[1][1],/event pages.*hackathon submissions.*photo albums/)
  assert.match(tools[2][1],/invitations.*RSVPs/)
  assert.match(tools[3][1],/event graphics.*decks.*slides/)
  const html=projects.brief({id:'valley'},{icon:()=>''})
  const overview=html.split('aria-label="AI Valley events"')[0]
  assert.doesNotMatch(overview,/GMI Cloud MCP|AI Valley project gallery|Replit/)
  assert.match(programs.clinic.story,/Doctor Hog.*GMI Cloud MCP/)
  assert.match(programs.love.outcome,/19 of 49 projects named Replit/)
})

test('AI Valley combines operating scope with six event stories, five albums and three galleries', () => {
  const html=projects.brief({id:'valley'},{icon:()=>''})
  assert.match(html,/\$50K\+.*sponsor revenue I secured.*15K\+.*127.*What I owned.*50\+ companies.*\$1K to \$15K\+/s)
  assert.match(html,/independently produced.*Berlin.*NVIDIA GTC.*40 minutes/s)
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

test('public gallery evidence distinguishes track entries from technology lists', () => {
  const html=projects.brief({id:'valley'},{icon:()=>''})
  assert.match(projects.work.valley.example,/8 of 30 projects listed Arcade/)
  assert.match(programs.commerce.outcome,/38 of 48 projects entered ZooWork’s track/)
  assert.match(programs.dogs.outcome,/Eight of the 30 projects listed Arcade/)
  assert.match(programs.love.outcome,/19 of 49 projects named Replit/)
  const museum=studio('museum.js').toString()
  for (const e of Object.values(programs)){
    if(!e.projects){assert.equal(e.winner,undefined);continue}
    const {name,id}=e.winner
    assert.ok(museum.includes('["'+name+'","'+id+'"'))
    assert.ok(e.outcome.includes(name))
    assert.ok(html.includes('href="https://www.aivalley.io/events/'+e.slug+'/projects/'+id+'"'))
  }
  assert.doesNotMatch(html,/conversion rate|retention rate|adoption rate/i)
})

test('event stories credit Courtney’s demo and brunch guests and describe Berlin through the screening', () => {
  const {clinic,brunch,berlin}=programs
  assert.deepEqual(Object.keys(programs).slice(0,3),['clinic','brunch','berlin'])
  for(const copy of [clinic.highlight,clinic.story]){
    assert.match(copy,/Doctor Hog/)
    assert.match(copy,/GMI Cloud Ambassador/)
  }
  assert.match(clinic.story,/GMI Cloud MCP/)
  assert.match(brunch.story,/a16z Speedrun.*Y Combinator.*Forbes 30 Under 30 honorees/)
  assert.match(berlin.outcome,/40 minutes.*screening/)
  for(const filename of ['public/pacaverse/studio-events.js','src/data/trips.ts','src/components/PortfolioHomepage.tsx']){
    const copy=readFileSync(path.join(__dirname,'..',filename),'utf8')
    assert.doesNotMatch(copy,/\b34 (?:guests|attendees|people|participants)\b/i)
    assert.match(copy,/GMI Cloud Ambassador/)
    assert.match(copy,/Doctor Hog/)
    assert.match(copy,/Speedrun.*YC founders.*Forbes 30 Under 30/)
  }
})

test('portfolio and Pacaverse credit Replit for Pearle and Claude Code then Codex for NVIDIA', () => {
  for(const filename of ['src/pages/index.tsx','src/data/trips.ts','src/components/PortfolioHomepage.tsx','public/pacaverse/clock.js','public/pacaverse/journal.js']){
    const text=readFileSync(path.join(__dirname,'..',filename),'utf8')
    assert.doesNotMatch(text,/OpenAI API/i,filename)
    assert.match(text,/Pearle in Replit/,filename)
    assert.match(text,/Python script[\s\S]{0,275}Claude Code[^.]{0,55}Codex/,filename)
  }
})

test('Pacaverse describes NFR automation without presenting the old renewal story', () => {
  for(const name of ['studio.js','studio-work.js','clock.js','journal.js']){
    const copy = studio(name).toString()
    assert.match(copy,/NFR/)
    assert.doesNotMatch(copy,/renewal|sales order|license request|term in months/i)
  }
})
