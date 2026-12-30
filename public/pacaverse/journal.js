// The Time Machine and scrapbook share the same public milestones and photos.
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

// Older cached entry points still import the Studio from this module.
export {studio} from './studio.js?v=your-turn'
