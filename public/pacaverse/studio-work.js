// One writeup per project. The Studio and the post-game comparison both
// render this same account of the work. Game scores and notes stay separate.
import {programs,projectCount} from './studio-events.js?v=programs'

export const work={
  pearle:{
    role:'Founder & product lead', period:'Mar – Sep 2025',
    title:'From saved posts to a shared itinerary',
    problem:'Travelers I interviewed had plenty of ideas in their group chats and Instagram saves. One friend still had to find each place and fit everyone’s picks into a day.',
    scope:'I built Pearle in Replit. It pulled places and activities from saved captions and turned them into a trip friends could edit together. I refined the planner with feedback from 25+ travelers.',
    stats:[['3,900+','itineraries in private beta'],['10 weeks','to first release']],
    tools:[
      ['Replit','I built the trip planner that combined saved places, travel dates and the group’s preferences into a day-by-day itinerary.'],
      ['Google Places API','I added location details to each stop so friends could see where they were going.'],
      ['React & TypeScript','I built the editor so friends could vote on a stop, move it to another day or swap it out.']
    ],
    decisionTitle:'Why vote on each stop?',
    decision:'If a friend taps “Skip it” on a whole day, what do you change? I put that choice on each activity so the group could swap the Louvre for the Musée d’Orsay and keep lunch in Le Marais.',
    result:'3,900+ itineraries in private beta',
    shortTools:'Replit, Google Places API, React, TypeScript',
    demo:'Try swapping one stop'
  },
  nvidia:{
    role:'Software Operations Business Analyst', period:'Oct 2025 – Aug 2026',
    title:'NFR orders in 30 minutes',
    problem:'One NFR order took our team two hours to process by hand. I wanted to know how much of that work actually changed from one order to the next.',
    scope:'I walked through the process with sales, operations and systems teams. I wrote a Python script to automate the steps we repeated on every NFR order so teammates could process orders on their own.',
    stats:[['75%','less time per NFR order'],['3+','teammates used the script']],
    tools:[
      ['Python','The script took each order’s details as inputs and handled the repetitive parts of NFR order processing.'],
      ['Coding assistants','I started writing the script with Claude Code, then switched to Codex.'],
      ['SAP & Salesforce','I managed software orders in both systems as part of my broader operations role.']
    ],
    decisionTitle:'What counted as time saved?',
    decision:'I counted the full time a teammate spent processing an order, including any manual steps. The total fell from two hours to 30 minutes, saving 90 minutes per order.',
    result:'2 hours to 30 minutes per NFR order',
    shortTools:'Python · Claude Code, then Codex',
    demo:'Calculate time saved'
  },
  valley:{
    role:'Chief Operating Officer', period:'Sep 2025 – Present · San Francisco & Berlin',
    title:'Developer partnerships at AI Valley',
    problem:'How do I get builders to try a partner’s tool and show what they made with it? For Dogathon, I started by bringing rescue dogs and developers into the same room.',
    scope:'I lead developer marketing and partnerships. I secured $50K+ in sponsorships by reaching out to 50+ companies and negotiating packages from $1K to $15K+. I worked with partners on workshops, challenges and cloud credits for builders.',
    stats:[['$50K+','sponsorship revenue'],['15K+','community members'],[String(projectCount),'projects across 3 hackathons']],
    tools:[
      ['Luma','Registration and guest lists'],
      ['AI Valley project gallery','I checked which tools teams used. At Build What You Love, 19 of 49 projects listed Replit.']
    ],
    result:`$50K+ in sponsorships · ${projectCount} projects across three hackathons`,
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

// Show the scope of the role first. Each row turns the right page to a
// specific program, keeping the project overview visible alongside it.
function programPages(api,demo){
  const entries=Object.entries(programs)
  return `<section class="st-toolkit st-programs" aria-label="AI Valley events">
    <div class="st-program-index">
      <div class="st-compare-top">
        <div><h2 id="st-events-title">Inside six events</h2>
          <p>AI Valley has hosted 70+ events, including 20+ hackathons.</p></div>
        <img src="assets/opaca-valley.webp" alt="">
      </div>
      <div class="st-program-list">${entries.map(([key,event])=>`
        <button type="button" data-program="${key}" aria-controls="st-program-${key}">
          <img alt="" src="${event.photo}">
          <span><strong>${event.name}</strong><small>${event.highlight}</small></span>
          ${api.icon('right')}
        </button>`).join('')}
      </div>
    </div>
    ${entries.map(([key,event],i)=>{
      const url='https://www.aivalley.io/events/'+event.slug
      const next=entries[(i+1)%entries.length][0]
      return `<section id="st-program-${key}" class="st-program-story" aria-labelledby="st-title-${key}" hidden>
        <div class="st-program-nav">
          <button type="button" data-index>${api.icon('left')} All six events</button>
          <span>${i+1} / ${entries.length}</span>
          <button type="button" data-next="${next}">Next event ${api.icon('right')}</button>
        </div>
        <img class="st-event-photo" src="${event.photo}" alt="${event.alt}" loading="lazy">
        <header class="st-intro">
          <div class="st-label">${event.location} · ${event.date}, 2026</div>
          <h2 id="st-title-${key}">${event.name}</h2>
        </header>
        <p>${event.story}</p><p>${event.outcome}</p>
        <div class="st-controls st-show-work">
          ${key==='clinic'?'':`<a class="st-action" href="#museum/${key}/album">Event album ${api.icon('right')}</a>`}
          <a href="${url}${event.projects?'/projects':''}" target="_blank" rel="noopener noreferrer">
            ${event.projects?'See '+event.projects+' projects':'Event page'} <span aria-hidden="true">↗</span>
          </a>
        </div>
        ${key==='love'?demo:''}
      </section>`
    }).join('')}
  </section>`
}

export function brief(s,api){
  const job=work[s.id]
  const photo={village:'jr-house',sketchbook:'panchita'}[s.id]||'opaca-'+s.id
  const external=job.evidence
  const calculator=s.id==='nvidia'
  const valley=s.id==='valley'
  const results=`<dl class="st-impact" aria-label="Results">${job.stats.map(([value,label])=>`<div><dt>${value}</dt><dd>${label}</dd></div>`).join('')}</dl>`
  const demo=`<button type="button" data-try ${calculator?'class="st-action" data-estimate':'class="st-demo"'} aria-controls="st-sample" aria-expanded="false"><span>${job.demo}</span> ${api.icon('right')}</button>`
  return `<section class="st-case" aria-labelledby="st-question">
    <header class="st-intro">
      <div class="st-label">${job.role}</div>
      <h2 id="st-question">${job.title}</h2>
      <p class="st-period">${job.period}</p>
    </header>
    ${valley?results:''}
    <button class="st-jump-tools" type="button" data-tools aria-controls="${valley?'st-events-title':'st-tools'}">
      ${valley?'<strong>Explore six events</strong><span></span>':`<strong>Tools</strong><span>${job.shortTools}</span>`}${api.icon('down')}
    </button>
    <div class="st-part"><h3>The problem</h3><p>${job.problem}</p></div>
    <div class="st-part"><h3>What I did</h3><p>${job.scope}</p></div>
    ${valley?'':results}
    ${valley?`<div class="st-part st-program-tools">
      <h3>Tools I used</h3>
      ${job.tools.map(([name,how])=>`<p><strong>${name}</strong> · ${how}</p>`).join('')}
    </div>`:`<div class="st-controls st-show-work">
      ${s.detail?`<button type="button" data-original aria-haspopup="dialog" class="st-action">${s.more} ${api.icon('right')}</button>`:
        calculator?demo:`<a href="${s.href}" class="st-action">${s.more} ${api.icon('right')}</a>`}
      ${external?`<a href="${external[1]}" rel="noopener noreferrer" target="_blank">${external[0]} <span aria-hidden="true">↗</span></a>`:''}
    </div>`}
  </section>
  ${valley?programPages(api,demo):`<section class="st-toolkit" aria-labelledby="st-tools">
    <div class="st-compare-top"><h2 id="st-tools">Tools I used</h2><img alt="" src="assets/${photo}.webp"></div>
    <dl>${job.tools.map(([tool,use])=>`<div><dt>${tool}</dt><dd>${use}</dd></div>`).join('')}</dl>
    <div class="st-decision">
      <h3>${job.decisionTitle}</h3>
      <p>${job.decision}</p>
    </div>
    ${calculator?'':demo}
  </section>`}
  <section class="st-practice" id="st-sample" aria-labelledby="st-try" hidden></section>`
}
