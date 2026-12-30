// One writeup per project. The Studio and the post-game comparison both
// render this same account of the work. Game scores and notes stay separate.
export const work={
  pearle:{
    role:'Founder & product lead', period:'Mar – Sep 2025',
    title:'From saved posts to a shared itinerary',
    problem:'Travelers I interviewed had plenty of ideas in their group chats and Instagram saves. One friend still had to find each place and fit everyone’s picks into a day.',
    scope:'I built Pearle to extract places and activities from saved captions and turn them into a trip friends could edit together. I used feedback from 25+ travelers to refine the first release.',
    stats:[['3,900+','itineraries in private beta'],['10 weeks','to first release']],
    tools:[
      ['OpenAI API','I combined the saved places with the trip dates and the group’s preferences to draft a day-by-day plan.'],
      ['Google Places API','I added location details to each stop so friends could see where they were going.'],
      ['React & TypeScript','I built the editor so friends could vote on a stop, move it to another day or swap it out.']
    ],
    decisionTitle:'Why vote on each stop?',
    decision:'If a friend taps “Skip it” on a whole day, what do you change? I put that choice on each activity so the group could swap the Louvre for the Musée d’Orsay and keep lunch in Le Marais.',
    result:'3,900+ itineraries in private beta',
    shortTools:'OpenAI API, Google Places API, React, TypeScript',
    demo:'Try swapping one stop'
  },
  nvidia:{
    role:'Software Operations Business Analyst', period:'Oct 2025 – Aug 2026',
    title:'NFR orders in 30 minutes',
    problem:'One NFR order took our team two hours to process by hand. I wanted to know how much of that work actually changed from one order to the next.',
    scope:'I walked through the process with sales, operations and systems teams. Once we identified the steps every order had in common, I built a self-service Python tool my teammates could run on their own.',
    stats:[['75%','less time per NFR order'],['3+','teammates used the tool']],
    tools:[
      ['Python','I used each order’s details as inputs to a script that automated the repetitive parts of NFR order processing.'],
      ['SAP & Salesforce','I managed software orders in both systems as part of my broader operations role on the Enterprise Monetization Systems team.']
    ],
    decisionTitle:'What counted as time saved?',
    decision:'I counted the full time a teammate spent processing an order, including any manual steps. The total fell from two hours to 30 minutes, saving 90 minutes per order.',
    result:'2 hours to 30 minutes per NFR order',
    shortTools:'Python for NFR automation',
    demo:'Calculate time saved'
  },
  valley:{
    role:'Chief Operating Officer', period:'Feb 14, 2026 · San Francisco & online',
    title:'Build What You Love',
    problem:'I organized a hybrid hackathon for women and nonbinary builders. First-timers needed help getting set up. Teams with a prototype wanted every minute to build.',
    scope:'I made the workshop optional so teams could start coding right away. I lined up mentors to answer questions and worked with sponsors to design challenges around their tools.',
    stats:[['500+','registrations'],['150+','participants'],['49','projects submitted']],
    tools:[
      ['Luma','I managed registration and the guest list for the hybrid event.'],
      ['AI Valley project gallery','I collected demos from in-person and online teams in one place. I could then check which sponsor tools teams listed in their submissions.']
    ],
    decisionTitle:'Which tools made it into a demo?',
    decision:'19 of 49 projects named Replit, one of our sponsors. The winning team, Equilibrium AI, paired it with BEM to estimate a product’s carbon footprint from purchase orders and shipping labels.',
    evidence:['See all 49 projects','https://www.aivalley.io/events/build-what-you-love-women-in-tech-hackathon/projects'],
    result:'150+ participants, 49 projects submitted',
    shortTools:'Luma, AI Valley project gallery',
    demo:'Try the three ways to join'
  },
  village:{
    role:'Designer & developer', period:'Paca Village',
    title:'A walkthrough you can pause',
    problem:'A screenshot of PacaMoney showed a budget. A walkthrough showed how to get there, but it could move on before someone finished reading the numbers.',
    scope:'I built a preview people could pause on the exact step they cared about. I kept the link to the app outside the player so visitors could open it even if the animation failed.',
    stats:[['5','apps with walkthroughs'],['1','shared preview component']],
    tools:[
      ['React & TypeScript','I built one preview component that takes a screenshot, walkthrough and caption for each app.'],
      ['Framer Motion','I used the device’s reduced-motion setting to start on a still image for visitors who prefer it.'],
      ['Canvas API','I captured the frame on screen when someone pressed Pause.']
    ],
    decisionTitle:'What if the preview fails?',
    decision:'A GIF has no pause control of its own. If the browser can’t capture a frame or the GIF fails to load, I show the original screenshot. Try switching off the animation in the demo.',
    evidence:['View the code','https://github.com/quartneyquo/quartneyquo.github.io/blob/master/src/components/PacaVillage.tsx#L28-L78'],
    result:'One reusable preview across five apps',
    shortTools:'React, TypeScript, Framer Motion, Canvas API',
    demo:'Test the preview'
  },
  sketchbook:{
    role:'Designer & developer', period:'courtneyko.com',
    title:'One stamp for each place',
    problem:'Visitors can explore my portfolio in any order. A simple counter could say “five of six,” but it couldn’t tell someone which place they’d missed or recognize a repeat visit.',
    scope:'I gave each stop an ID and turned the passport into a map of places visited. A missing stamp links to that stop. Collect all six and the site makes a San Francisco postcard you can personalize.',
    stats:[['6','stops in any order'],['1','stamp per place']],
    tools:[
      ['JavaScript','I kept the IDs in a Set. Visiting AI Valley three times still earns one stamp.'],
      ['Web Storage','I saved progress in localStorage, synced it across tabs and used sessionStorage as a fallback.'],
      ['Canvas API','I drew the Bay, six stamps and an optional name into a 1,500 × 1,000 PNG in the browser.']
    ],
    decisionTitle:'What stays on your device?',
    decision:'I wanted someone to pick up the trail tomorrow without creating an account. The browser remembers their stamps. The name they add to the postcard stays on their device.',
    evidence:['View the code','https://github.com/quartneyquo/quartneyquo.github.io/blob/master/public/portfolio/journey.js#L54-L99'],
    result:'Six unique stamps unlock a personal postcard',
    shortTools:'JavaScript, Web Storage, Canvas API',
    demo:'Try the stamp book'
  }
}

// The map, direct project bookmarks and previous /brief URLs open the
// writeup. Links that explicitly invite someone to play go to /play.
export function studioMode(hash){
  return hash.split('/')[2]==='play'?'play':'brief'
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
  const calculator=s.id==='nvidia'
  const demo=`<button type="button" data-try ${calculator?'class="st-action" data-estimate':'class="st-demo"'} aria-controls="st-sample" aria-expanded="false"><span>${job.demo}</span> ${api.icon('right')}</button>`
  return `<section class="st-case" aria-labelledby="st-question">
    <header class="st-intro">
      <div class="st-label">${job.role}</div>
      <h2 id="st-question">${job.title}</h2>
      <p class="st-period">${job.period}</p>
    </header>
    <button class="st-jump-tools" type="button" data-tools aria-controls="st-tools">
      <strong>Tools</strong><span>${job.shortTools}</span>${api.icon('down')}
    </button>
    <div class="st-part"><h3>The problem</h3><p>${job.problem}</p></div>
    <div class="st-part"><h3>What I did</h3><p>${job.scope}</p></div>
    <dl class="st-impact" aria-label="Results">${job.stats.map(([value,label])=>`<div><dt>${value}</dt><dd>${label}</dd></div>`).join('')}</dl>
    <div class="st-controls st-show-work">
      ${s.detail?`<button type="button" data-original aria-haspopup="dialog" class="st-action">${s.more} ${api.icon('right')}</button>`:
        calculator?demo:`<a href="${s.href}" class="st-action">${s.more} ${api.icon('right')}</a>`}
      ${external?`<a href="${external[1]}" rel="noopener noreferrer" target="_blank">${external[0]} <span aria-hidden="true">↗</span></a>`:''}
    </div>
  </section>
  <section class="st-toolkit" aria-labelledby="st-tools">
    <div class="st-compare-top"><h2 id="st-tools">Tools I used</h2><img alt="" src="assets/${photo}.webp"></div>
    <dl>${job.tools.map(([tool,use])=>`<div><dt>${tool}</dt><dd>${use}</dd></div>`).join('')}</dl>
    <div class="st-decision">
      <h3>${job.decisionTitle}</h3>
      <p>${job.decision}</p>
    </div>
    ${calculator?'':demo}
  </section>
  <section class="st-practice" id="st-sample" aria-labelledby="st-try" hidden></section>`
}
