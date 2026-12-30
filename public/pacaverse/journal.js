// Public images and milestones from Courtney's portfolio. The interactive examples
// below are local reconstructions. They never send visitor input to an AI service.
export const photos = {
  ucsd: ['jr-grad.jpg', 'Courtney in a blue UC San Diego graduation stole by the ocean', 'Graduation day in La Jolla'],
  tipbrightly: ['jr-panchita.webp', 'Panchita carrying a little bag of pencils', 'A little help from Panchita'],
  wells: ['jr-sf.jpeg', 'Courtney with the Golden Gate Bridge behind her', 'San Francisco Bay'],
  pearle: ['jr-trip.png', 'The original Pearle assistant asking where the group wants to go', 'Pearle’s trip planning screen'],
  valley: ['01-Build-What-You-Love.webp', 'Build What You Love, an AI Valley hackathon', 'Build What You Love, 2026'],
  nvidia: ['jr-nvidia.jpeg', 'Courtney beside the NVIDIA sign at headquarters', 'A day at NVIDIA'],
  codex: ['05-Pacaverse.webp', 'A collection of Courtney’s Pacaverse projects', 'A few things I’ve built']
};
export const memories = [
  ['ucsd','2018','UC San Diego','B.S. in Cognitive Science','Where it started',
    'I studied how people think and learn, then got to test those ideas in human-computer interaction. In 2020, I finished my master’s in psychology at San Francisco State.',
    'Watch someone use the thing you made. The moment they pause is worth a follow-up question.'],
  ['tipbrightly','2020','TipBrightly','Founding product manager','A tip without cash',
    'I worked on a way for guests to tip service workers with a QR code. I helped redesign the payment flow and set up tracking so we could see how people used it. When I returned in 2024, I built a dashboard and worked on predicting which customers might leave.',
    'Decide what a successful payment looks like before designing the first screen. Then measure where people drop off.'],
  ['wells','2021','Wells Fargo','Design producer','Payments behind the desk',
    'I worked with designers and engineers on the software that makes a hotel card payment possible. We rolled it out across more than 7,500 hotels. I also helped standardize over 100 pieces of API documentation.',
    'Try following the setup guide from scratch. A missing instruction can slow down every team that uses it.'],
  ['pearle','Mar 2025','Pearle','Founder & product lead','Out of the group chat',
    'I’m usually the friend who plans the trip. Other travelers told me they had the same problem I did. Everyone had a list of places saved on their phone, and nobody had a plan. I built Pearle to turn those saves into an itinerary we could all edit. It placed third at my first hackathon.',
    'A group needs to change its mind about lunch without losing the rest of the day. Make every stop editable.'],
  ['valley','Sep 2025','AI Valley','Chief operating officer','The other side of the mic',
    'Three months after my first hackathon, I was helping organize one. At AI Valley, I lead partnerships and technical programs. For Dogathon, we invited rescue dogs into the room. By the end of the day, 200 builders had made 30 projects for animal rescues.',
    'Let people meet the community they’re building for before you start the clock.'],
  ['nvidia','Oct 2025','NVIDIA','Software operations business analyst','From two hours to 30 minutes',
    'Only a handful of people knew how to turn a software license request into a sales order. I mapped the fields with them and built a Python tool so teammates could do it themselves. I also made an AI tool to summarize cases for review.',
    'Ask the expert to walk you through one real request. That’s where the exceptions show up.'],
  ['codex','Nov 2026','Codex','Codex Ambassador','From builder to ambassador',
    'I became a Codex Ambassador in November 2026. By then I’d built a whole collection of little apps around things I do every day, like saving recipes, practicing Chinese and planning my week. Panchita ties them together.',
    'Give a prototype one small job you can try yourself. For a cooking app, that might be getting through a recipe with flour on your hands.']
];
const tag = (text) => '<span class="jr-tag">'+text+'</span>';
const stepper = (titles, active, name) => '<div class="jr-switch" role="group" aria-label="'+name+'">'+titles.map((t,i)=>'<button type="button" aria-pressed="'+(active===i)+'" data-index="'+i+'">'+t+'</button>').join('')+'</div>';
function bindSwitch(node, work) {
  const choices = [...node.querySelectorAll('.jr-switch > button')];
  choices.forEach((b,i) => b.onclick=()=>{
    choices.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    work(i);
  });
}
function recall(name, limit) {
  try {const n=Number(sessionStorage.getItem('paca.journal.'+name));return Number.isInteger(n)&&n>=0&&n<limit?n:0;} catch{return 0;}
}
function save(name,index) {
  try {sessionStorage.setItem('paca.journal.'+name,String(index));} catch{}
}
export function timeline(root,api) {
  let current=memories.findIndex(t=>location.hash==='#scrapbook/'+t[0]);if(current<0)current=recall('time',memories.length);
  root.innerHTML=`<section class="jr-page jr-time">
    <a class="pv-return" href="#timeline">← Time machine</a><header class="jr-intro"><h1>Time <em>machine</em></h1>
    <p>My scrapbook, from a seaside graduation to the Pacaverse.</p></header>
    <div class="jr-years" role="group" aria-label="Choose a memory">${memories.map(([id,year,name],i)=>`<button type="button" data-step="${i}"><span>${year}</span><i></i>${name}</button>`).join('')}</div>
    <article class="jr-memory" aria-live="polite" aria-atomic="true"></article>
    <div class="jr-steps"><button type="button">Previous</button><span class="jr-index"></span><button type="button">Next</button></div>
  </section>`;
  const rail=root.querySelector('.jr-years'), items=[...rail.querySelectorAll('button')];
  const [prev,next]=root.querySelectorAll('.jr-steps button');
  const panel=root.querySelector('.jr-memory');
  function go(i,manual=true) {
    current=(i+items.length)%items.length;
    const [id,year,name,role,title,story,lesson]=memories[current], [file,alt,caption]=photos[id];
    items.forEach((el,k)=>{el.setAttribute('aria-pressed',String(k===current));});
    const target=items[current], r=rail.getBoundingClientRect(), t=target.getBoundingClientRect();
    rail.scrollLeft+=t.left-r.left+t.width/2-r.width/2;
    panel.innerHTML=`<figure class="jr-photo jr-img-${id}"><img src="assets/${file}" alt="${alt}"><figcaption>${caption}</figcaption></figure>
      <div class="jr-writing">${tag(year+' &nbsp; / &nbsp; '+name)}<h2>${title}</h2><strong>${role}</strong><p>${story}</p>
      <aside>${tag('What I took with me')}<p>${lesson}</p></aside></div>`;
    root.querySelector('.jr-index').textContent=(current+1)+' of '+items.length;
    prev.textContent=current?'Previous':'Latest';
    next.textContent=current===items.length-1?'Start again':'Next memory';
    history.replaceState(null,'','#scrapbook/'+id);save('time',current);
    root.querySelector('.pv-return').href='#timeline/'+id;api.earn('time:'+id);
  }
  items.forEach((b,i)=>b.onclick=()=>go(i));
  rail.onkeydown=e=>{
    const i={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:items.length-1}[e.key];
    if(typeof i!=='number')return;
    e.preventDefault();go(i);items[current].focus({preventScroll:true});
  };
  function flip(delta) {
    go(current+delta);
    if(rail.getBoundingClientRect().top<0) rail.scrollIntoView({block:'start'});
  }
  prev.onclick=()=>flip(-1);
  next.onclick=()=>flip(1);
  go(current,false);
}
const repo='https://github.com/quartneyquo/quartneyquo.github.io/';
const briefs={
  pearle:['Convert a travel caption into a list of stops. For each stop, keep the original phrase, place and activity. Leave out anything you cannot infer from the text. Give every stop a stable ID.','Try a caption with no place name, then move lunch to the morning. Check that no invented stop appears and the other edits survive.'],
  village:['Build a single preview component from the app directory. Show a still image first and let the visitor opt into a short walkthrough. Keep the app link available throughout.','Block the animation file. Can you still read the screenshot, open the full app and dismiss the preview with a keyboard?'],
  sketchbook:['Track six sections as they enter the viewport. Award one stamp per section. Unlock the downloadable postcard when all six have been visited.','Visit the same section six times. The counter must stay at one. Then visit the remaining five in reverse order and check the postcard.']
};
const projects=[
 {
  id:'pearle',name:'Pearle',date:'Spring 2025',title:'How a saved post became a plan',
  summary:'I interviewed travelers about where they saved trip ideas. The hard part was keeping all those ideas together, so I asked a language model to pull a place and an activity out of a caption. Leave the final order up to the travelers.',
  metric:'10 weeks',unit:'to ship the first version',fact:'25+ travelers tried the private beta. Pearle generated more than 3,900 itineraries.',
  source:'https://courtneyko.com/#pearle',sourceLabel:'See Pearle on my portfolio',
  flow:[['Saved caption','A friend shares a post with a place buried in the text.'],['Language model','My language processing pipeline identifies the place and the activity.'],['Editable stop','The app gives the suggestion its own place in the itinerary.'],['Shared trip','Friends can move a stop or replace it without asking the model for a whole new trip.']],
  notes:[['Research','A folder of saved posts still leaves one friend doing all the planning.'],['Prototype','The trip assistant asks about dates, destinations and preferences before suggesting a day.'],['Beta','Friends can react to individual stops. If the group skips the Louvre, the rest of Paris stays put.']]
 },
 {
  id:'village',name:'Paca Village',date:'October–December 2026',title:'From a map to a miniature world',
  summary:'I started with cottages that previewed the apps I made. The December prototype replaces the static scenery with hand-modeled 3D buildings, a walkable Panchita, an atlas and linked experiences about my work. The village itself became another project to explore.',
  metric:'57 minutes',unit:'between the first village commit and animated previews',fact:'The first commit landed at 05:30 UTC on October 12. Static previews followed at 06:14 and animated previews at 06:27.',
  source:repo+'commits/master/src/components/PacaVillage.tsx',sourceLabel:'See the village changes',
  flow:[['App directory','Each TypeScript entry holds an app name, address, description and preview files.'],['Village stop','A React component pairs the app with a building and an entrance.'],['Preview','The preview displays a still image or a short animation. If motion fails, the still remains.'],['Open app','An ordinary link takes the visitor to the full product.']],
  notes:[['First pass','The original path let you walk between products.'],['Still image','A screenshot made it possible to see the app without opening another tab.'],['Motion','A short walkthrough showed what changed after a tap. People could pause it to read the screen.'],['3D prototype','Each building is modeled from geometric parts. The same walking graph drives Panchita, app entrances and the atlas; lights change with the time and season.']]
 },
 {
  id:'sketchbook',name:'My portfolio',date:'December 2026',title:'A postcard from San Francisco',
  summary:'I wanted a portfolio someone could wander through. I gave Panchita a path between my projects, turned the stops into stamps and made a San Francisco postcard to take home.',
  metric:'4 hr 25 min',unit:'from the first watercolor portfolio commit to the Bay sketchbook',fact:'On December 12 the first version landed at 01:50 UTC. The stamp book followed at 04:56, nightfall at 05:57 and the Bay sketchbook at 06:15.',
  source:repo+'commits/master/public/portfolio/',sourceLabel:'See the sketchbook changes',
  flow:[['Page sections','Each chapter of the portfolio has its own place on the trail.'],['Scroll observer','The browser watches which chapters enter the viewport.'],['Stamp book','A visit marks the corresponding chapter. All six unlock a postcard.'],['Canvas','The browser draws a 1,500 × 1,000 pixel card and adds an optional name.']],
  notes:[['Trail','The first watercolor version connected the sections with Panchita’s trail.'],['Stamps','A stamp book gave visitors a reason to stop at all six chapters.'],['Nightfall','The same San Francisco scene can be viewed in daylight or at dusk.']]
 }
];
function trial(box,id){
  if(id==='pearle'){
    box.innerHTML=`${stepper(['Saved post','Trip editor','Original screens'],0,'Pearle prototype views')}<div class="jr-test"></div>`;
    const demo=box.querySelector('.jr-test');
    let swap=false;
    function draw(i){
      if(i===0) {
        demo.innerHTML=`<div class="jr-caption">${tag('Sample caption')}<blockquote>“Start at the Louvre, then wander through Le Marais for lunch.”</blockquote><button class="jr-action" type="button">Make a day in Paris</button></div>`;
        demo.querySelector('button').onclick=()=>box.querySelector('[data-index="1"]').click();
      } else if(i===1) {
        const stops=[['Musée du Louvre','Explore the collection'],['Le Marais','Walk the neighborhood']];
        if(swap)stops.reverse();
        demo.innerHTML=`<div class="jr-caption">${tag('Paris · Day one')}${stops.map(([place,n],j)=>`<p><b>${j?'Afternoon':'Morning'} · ${place}</b><br>${n}</p>`).join('')}<button class="jr-action" type="button">Swap stops</button></div>`;
        demo.querySelector('button').onclick=()=>{swap=!swap;draw(i);demo.querySelector('button').focus({preventScroll:true});};
      } else demo.innerHTML='<div class="jr-shots"><img src="assets/jr-trip.png" alt="Pearle’s destination picker"><img src="assets/jr-plan.jpeg" alt="Pearle’s Paris itinerary and voting controls"></div>';
    }
    bindSwitch(box,draw);draw(0);
  } else if(id==='village'){
    box.innerHTML=`${stepper(['Cottage','App preview'],0,'PacaMoney views')}<div class="jr-test"></div>`;
    const demo=box.querySelector('.jr-test');
    function draw(i){
      demo.innerHTML=i?'<img src="assets/jr-money.jpg" alt="A sample budget inside PacaMoney">':'<button class="jr-door" type="button"><img src="assets/jr-house.webp" alt="">Peek inside PacaMoney</button>';
      if(!i)demo.querySelector('button').onclick=()=>box.querySelector('[data-index="1"]').click();
    }
    bindSwitch(box,draw);draw(0);
  } else {
    box.innerHTML=`<div class="jr-land"><img src="assets/jr-bay.webp" alt="Watercolor of Panchita beside the Golden Gate Bridge"><img src="assets/jr-dusk.webp" alt=""></div>
      <label class="jr-day">Daylight<input type="range" min="0" max="100" value="30" aria-label="Amount of dusk">Dusk</label>`;
    const input=box.querySelector('input');
    input.oninput=()=>{box.querySelector('img+img').style.opacity=Number(input.value)/100;};
    input.oninput();
  }
}
export function studio(root,api){
  let index=projects.findIndex(t=>location.hash==='#studio/'+t.id);if(index<0)index=recall('studio',projects.length);
  root.innerHTML=`<section class="jr-page jr-studio">
    <header class="jr-intro"><h1>Behind the <em>scenes</em></h1>
    <p>I use AI to prototype ideas and test them one interaction at a time. Here’s what changed between a first pass and the version people could use.</p></header>
    <div class="jr-chooser">${stepper(projects.map(p=>p.name),index,'Choose a project')}</div>
    <article class="jr-build"></article></section>`;
  const panel=root.querySelector('.jr-build');
  function show(i,manual=true){
    index=i;const p=projects[i];
    panel.innerHTML=`<div class="jr-lead"><div>${tag(p.date+' &nbsp; / &nbsp; '+p.name)}<h2>${p.title}</h2>
      <p>${p.summary}</p><div class="jr-stat"><strong>${p.metric}</strong><span>${p.unit}</span></div>
      <p class="jr-detail">${p.fact}</p>
      <a href="${p.source}" target="_blank" rel="noopener noreferrer">${p.sourceLabel}</a>
      </div>
      <figure class="jr-demo"><div class="jr-example"></div>
       <figcaption>${i===0?'Recreated with a sample caption. No live AI calls.':i===1?'Recreated entrance with the original PacaMoney screenshot.':'Compare the original day and night artwork.'}</figcaption></figure>
      </div>
      <details class="jr-brief"><summary>Try a sample AI coding brief</summary>
      <p class="jr-detail">An example you can reuse, written for this walkthrough.</p>
      <blockquote>${briefs[p.id][0]}</blockquote><p><strong>What to test</strong> &nbsp; ${briefs[p.id][1]}</p></details>
      <div class="jr-under"><div><h3>Design iterations</h3>
      <ol class="jr-notes">${p.notes.map(([k,v])=>`<li><strong>${k}</strong><p>${v}</p></li>`).join('')}</ol></div>
      <div class="jr-diagram"><h3>How it works</h3>
      <ol aria-label="Architecture diagram in processing order">${p.flow.map(([k,v])=>`<li><strong>${k}</strong><span>${v}</span></li>`).join('')}</ol></div></div>`;
    trial(panel.querySelector('.jr-example'),p.id);
    api.earn('studio:'+p.id);
    history.replaceState(null,'','#studio/'+p.id);save('studio',index);
  }
  bindSwitch(root.querySelector('.jr-chooser'),show);show(index,false);
}
