// Facts refer to the work itself. The games, example data and game scores
// are deliberately separate, so a reader can browse without earning stamps.
export const work={
  pearle:{
    role:'Founder & product lead', period:'Mar – Sep 2025',
    title:'A trip out of the group chat',
    scope:'I interviewed travelers, set the roadmap and shipped Pearle’s first version in ten weeks. It turned places friends saved on social media into a day-by-day plan they could edit together.',
    decision:'Friends wanted to keep the parts they’d already agreed on. I gave each activity its own vote and edit controls so changing lunch wouldn’t undo dinner.',
    stats:[['3,900+','itineraries in private beta'],['25+','travelers gave feedback']],
    tools:[
      ['OpenAI API','I used the group’s dates and preferences to draft a daily itinerary.'],
      ['Google Places API','I added location details to the places in the plan.'],
      ['React & TypeScript','I built the planning interface where friends could vote on stops and suggest changes.']
    ],
    result:'3,900+ itineraries in private beta',
    shortTools:'OpenAI API, Google Places API, React',
  },
  nvidia:{
    role:'Software Operations Business Analyst', period:'Oct 2025 – Aug 2026',
    title:'Automating NFR orders',
    scope:'I worked with sales, operations and systems teams to identify which steps repeated on every NFR order. I built a self-service tool so my teammates could process an order on their own.',
    decision:'I measured the time to finish a whole order, including the steps a teammate still had to do. That went from two hours to 30 minutes.',
    stats:[['75%','less time per NFR order'],['3+','teammates used the tool']],
    tools:[
      ['Python','I automated the repetitive steps in NFR order processing. That saved a teammate 90 minutes per order.'],
      ['SAP & Salesforce','I used both systems to manage software orders in my broader operations role.']
    ],
    result:'75% less time per NFR order',
    shortTools:'Python for NFR automation',
  },
  valley:{
    role:'Chief Operating Officer', period:'Feb 14, 2026',
    title:'Build What You Love',
    scope:'I designed a hybrid hackathon for women and nonbinary builders. I coordinated partners and mentors and made workshops optional so experienced teams could start right away. Builders could join in San Francisco or online.',
    stats:[['500+','registrations'],['150+','participants'],['49','projects']],
    tools:[
      ['Luma','I used Luma for event registration and guest lists.'],
      ['AI Valley project gallery','We collected team submissions in one place, including demos and the tools each team listed.']
    ],
    result:'150+ participants, 49 projects submitted',
    shortTools:'Luma, AI Valley project gallery',
    decision:'19 of 49 projects named Replit, one of our sponsors. The winning team used it with BEM to estimate a product’s carbon footprint from shipping records.',
    evidence:['See all 49 projects','https://www.aivalley.io/events/build-what-you-love-women-in-tech-hackathon/projects']
  },
  village:{
    role:'Designer & developer', period:'Paca Village',
    title:'A closer look at five apps',
    scope:'I designed and built one preview for five apps. Each walkthrough shows a real task, like checking a category budget in PacaMoney, before a visitor decides whether to open the app.',
    decision:'People need time to read a budget. I added a pause control and kept the app link outside the player so a failed animation never blocks the next step.',
    stats:[['1','reusable component'],['5','apps with previews']],
    tools:[
      ['React & TypeScript','Each app supplies a caption, a still and a walkthrough to the same preview component.'],
      ['Framer Motion','I read the visitor’s reduced-motion preference so the preview can start on a still.'],
      ['Canvas API','I capture an image when someone pauses. If the capture fails, the original screenshot is still available.']
    ],
    result:'One reusable preview across five apps',
    shortTools:'React, TypeScript, Framer Motion, Canvas',
    evidence:['View the component','https://github.com/quartneyquo/quartneyquo.github.io/blob/master/src/components/PacaVillage.tsx#L28-L78']
  },
  sketchbook:{
    role:'Designer & developer', period:'courtneyko.com',
    title:'A passport for my portfolio',
    scope:'I designed a trail through six parts of my portfolio. Visitors can explore in any order, return later and turn their collected stamps into a personalized San Francisco postcard.',
    decision:'A visit count couldn’t tell someone which stop they missed. I stored the places they’d seen, so the stamp book can point to the next stop and ignore repeat visits.',
    stats:[['6','distinct stops'],['1','personalized postcard']],
    tools:[
      ['JavaScript','I use a Set of stop IDs so a repeat visit never earns a second stamp.'],
      ['Web Storage','I save stamps in localStorage and sync changes across tabs. If that fails, I try sessionStorage.'],
      ['Canvas API','I draw the Bay, six stamps and an optional name in the browser. Visitors can download a 1,500 × 1,000 PNG without sending me their name.']
    ],
    result:'Six unique stamps unlock a personal postcard',
    shortTools:'JavaScript, Web Storage, Canvas API',
    evidence:['View the code','https://github.com/quartneyquo/quartneyquo.github.io/blob/master/public/portfolio/journey.js#L54-L99']
  }
}

export function facts(project){
  return `<dl class="st-facts">
    <div><dt>My role</dt><dd>${project.role}</dd></div>
    <div><dt>Tools</dt><dd>${project.shortTools}</dd></div>
    <div><dt>Result</dt><dd>${project.result}</dd></div>
  </dl>`
}

export function brief(s,api){
  const job=work[s.id]
  const photo={village:'jr-house',sketchbook:'panchita'}[s.id]||'opaca-'+s.id
  const external=job.evidence
  return `<section class="st-case" aria-labelledby="st-question">
    <div class="st-label">${job.role}</div>
    <h2 id="st-question">${job.title}</h2>
    <p class="st-period">${job.period}</p>
    <p>${job.scope}</p>
    <dl class="st-impact">${job.stats.map(([value,label])=>`<div><dt>${value}</dt><dd>${label}</dd></div>`).join('')}</dl>
    <div class="st-controls st-show-work">
      ${s.detail?`<button type="button" data-original aria-haspopup="dialog" class="st-action">${s.more} ${api.icon('right')}</button>`:
        s.id==='nvidia'?`<button type="button" class="st-action" data-estimate aria-expanded="false" aria-controls="st-estimate">Calculate time saved ${api.icon('down')}</button>`:
        `<a href="${s.href}" class="st-action">${s.more} ${api.icon('right')}</a>`}
      ${external?`<a href="${external[1]}" rel="noopener noreferrer" target="_blank">${external[0]} <span aria-hidden="true">↗</span></a>`:''}
    </div>
    ${s.id==='nvidia'?'<div class="st-times" id="st-estimate" hidden></div>':''}
  </section>
  <section class="st-toolkit" aria-labelledby="st-tools">
    <div class="st-compare-top"><h2 id="st-tools">Tools I used</h2><img alt="" src="assets/${photo}.webp"></div>
    <dl>${job.tools.map(([tool,use])=>`<div><dt>${tool}</dt><dd>${use}</dd></div>`).join('')}</dl>
    <div class="st-decision">
      <h3>${s.id==='valley'?'What teams built':'A decision I made'}</h3>
      <p>${job.decision}</p>
    </div>
  </section>`
}
