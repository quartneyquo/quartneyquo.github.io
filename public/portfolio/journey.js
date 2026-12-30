// A stop can open its own page while still tracking a chapter on this page.
const sections = links.map(a=>$(a.dataset.section || a.hash));
// Only the painted details animate. Navigation and content are ready immediately.
if ('IntersectionObserver' in window) {
  const arrivals = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('in-view');
      arrivals.unobserve(target);
    }
  }, {rootMargin:'0px 0px -12%'});
  sections.forEach(section => arrivals.observe(section));
  arrivals.observe($('.signature'));

  // Let Opaca greet visitors again if they return to a chapter.
  const greetings = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('greeting', entry.intersectionRatio >= .8);
    }
  }, {threshold:.8, rootMargin:'0px 0px -6%'});
  document.querySelectorAll('.opaca').forEach(opaca => greetings.observe(opaca));
}
const hiker = $('#hiker');
const pathBar = $('.track');
const book = $('#book');
const compactTrail=matchMedia('(max-width:740px), (max-width:960px) and (max-height:500px)');
// Use the same destinations for touch navigation and desktop links.
const picker=document.createElement('label');
picker.className='trail-picker';
const destinationSelect=document.createElement('select');
destinationSelect.setAttribute('aria-label','Jump to section');
const jumpPrompt=new Option('Jump to…','');
jumpPrompt.disabled=true;
destinationSelect.add(jumpPrompt);
for(const link of links){
  destinationSelect.add(new Option(link.getAttribute('aria-label') || link.textContent,link.getAttribute('href')));
}
destinationSelect.onchange=()=>links[destinationSelect.selectedIndex-1]?.click();
picker.append(destinationSelect);
pathBar.before(picker);
function placeBook(){
  if(compactTrail.matches)toggle.before(book);
  else pathBar.after(book);
  for(const link of links){
    link.tabIndex=compactTrail.matches?-1:0;
  }
}
placeBook();
compactTrail.addEventListener('change',()=>{placeBook();schedule()});
const stampNotice=$('#stamp-note');
let noticeTimer;
const hints=['Browse the photos or read the stories behind my AI Valley events.','Move the slider to see how much time a batch saves.','Plan a sample day in Seoul or San Francisco.','Pick a treat at the Bakes by Paca counter.','Pick a house to meet one of my side projects.','Open a photo from my album.'];
const collected = new Set();
const stampKey='panchita-stamps-v2';
const passportKey='pacaverse.stamps.v1';
const villageStamps=['travel','bakery','chef','language','plate','life','arcade','care','money','job','potluck','holiday'].map(id=>'demo:'+id);
villageStamps.push('picnic:flowers');
function readStampList(key,session=false){
  try {
    const value=JSON.parse((session?sessionStorage:localStorage).getItem(key));
    if(Array.isArray(value))return value;
  } catch {}
  return [];
}
// Merge the old per-tab trail even when another tab has started a passport.
for(const id of readStampList(stampKey,true)){
  if(stops.includes(id))collected.add(stops.indexOf(id));
}
for(const old of readStampList('opaca-stamps-v1',true)){
  // The bakery was inserted before the original village and about stops.
  if(Number.isInteger(old)&&old>=0&&old<5)collected.add(old>=3?old+1:old);
}
function syncPassport(){
  const trailIds=new Set(readStampList(stampKey));
  const passport=new Set(readStampList(passportKey));
  const previousTrail=trailIds.size, previousTotal=passport.size;
  stops.forEach((id,i)=>{
    if(trailIds.has(id)||passport.has('trail:'+id))collected.add(i);
    if(collected.has(i)){
      trailIds.add(id);
      passport.add('trail:'+id);
    }
  });
  // Preserve unrelated Pacaverse awards. Only new records need a cross-tab write.
  try {
    if(trailIds.size>previousTrail)localStorage.setItem(stampKey,JSON.stringify([...trailIds]));
    if(passport.size>previousTotal)localStorage.setItem(passportKey,JSON.stringify([...passport]));
  } catch {
    try{sessionStorage.setItem(stampKey,JSON.stringify([...trailIds]))}catch{}
  }
  const total=stops.length+villageStamps.length;
  const count=collected.size+villageStamps.filter(key=>passport.has(key)).length;
  const score=count+'/'+total;
  document.querySelectorAll('[data-passport-count]').forEach(el=>{
    if(el.textContent!==score)el.textContent=score;
  });
  book.setAttribute('aria-label','Open passport, '+count+' of '+total+' stamps collected');
  book.classList.toggle('complete',count===total);
}
function stopArt(i){
  return links[i].hash==='#bakes'?'bakes-mark.webp':'stop-'+(i+1)+'.webp';
}
links.forEach((a,i)=>{
  const icon=document.createElement('span');
  icon.className='landmark';
  icon.style.backgroundImage='url(/portfolio/assets/'+stopArt(i)+')';
  icon.setAttribute('aria-hidden','true');
  a.prepend(icon);
});
// The stamp book and the trail share the same destinations.
const impressions=pins.map((pin,i)=>{
  const link=document.createElement('a');
  const illustration=document.createElement('img');
  illustration.src='/portfolio/assets/'+stopArt(i);
  illustration.alt='';
  link.href=links[i].getAttribute('href');
  link.append(illustration,links[i].textContent);
  link.onclick=()=>trail.close();
  $('#collection').append(link);
  return link;
});
function showStamps(){
  syncPassport();
  const count=collected.size;
  $('#delivery-label').textContent=count===stops.length?'Personalize your postcard':'Open your stamp book';
  if(count<stops.length)$('#progress').textContent=count+' of '+stops.length+' portfolio stamps collected';
  pins.forEach((pin,i)=>{
    pin.classList.toggle('stamped',collected.has(i));
    links[i].classList.toggle('stamped',collected.has(i));
    const stamp=impressions[i];
    stamp.classList.toggle('stamped',collected.has(i));
    stamp.setAttribute('aria-label','Visit '+pin.getAttribute('aria-label')+
      (collected.has(i)?', stamp collected':', stamp missing'));
  });
  if (count===stops.length && window.checkCollection) checkCollection();
  $('#hint').textContent=collected.has(stopIndex)?'Stamp collected · '+pins[stopIndex].getAttribute('aria-label'):hints[stopIndex];
}
function collect(i){
  if(collected.has(i))return;
  collected.add(i);
  if(i===0 && !trail.open)showHeart(hiker);
  showStamps();
  clearTimeout(noticeTimer);
  const complete=collected.size===stops.length;
  stampNotice.textContent=complete?'All six stamps! View your postcard':'✓ '+pins[i].getAttribute('aria-label')+' stamp collected';
  // On phones the counter is always visible, so confirm there without covering the work.
  const inline=compactTrail.matches && !complete;
  book.classList.toggle('earned',inline);
  stampNotice.hidden=inline;
  noticeTimer=setTimeout(()=>{
    book.classList.remove('earned');
    stampNotice.hidden=true;
  },complete?5500:1900);
  if(!paused && book.animate)book.querySelector('svg').animate([{transform:'scale(1)'},{transform:'scale(1.16) rotate(-6deg)'},{transform:'scale(1)'}],{duration:510});
}
// Save the stamp before leaving, even if the visitor skipped the chapter.
const villageIndex=stops.indexOf('village');
document.addEventListener('click',event=>{
  const link=event.target.closest('a');
  if(link && (link.href===links[villageIndex].href || link.closest('#village')))collect(villageIndex);
});
showStamps();
window.addEventListener('pageshow',showStamps);
window.addEventListener('storage',event=>{
  if(event.key===stampKey||event.key===passportKey)showStamps();
});
function openBook(){
  stampNotice.hidden=true;
  choose(Math.min(currentStop,homeIndex));
  showStamps();
  trail.showModal();
  trail.scrollTop=0;
  travelTo(homeIndex,true);
  travelTo(stopIndex);
}
function makeWalker(){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','-75 -148 155 158');
  svg.setAttribute('aria-hidden','true');
  const model=heroArt.querySelector('.walker').cloneNode(true);
  model.removeAttribute('transform');
  svg.append(model);
  return svg;
}
hiker.append(makeWalker());
// Keep the path clear behind Panchita, including when visitors double back.
const trailTreats=links.slice(1,stops.length).map(link=>{
  const treat=document.createElement('span');
  treat.className='pastry trail-treat';
  treat.setAttribute('aria-hidden','true');
  link.append(treat);
  return treat;
});
let currentStop=0,drag=null,lastX=-1,walkTimer,queued=false;
function setPos(x){
  if(Math.abs(lastX-x)<.0001)return;
  if(lastX>=0&&!paused){
    hiker.classList.toggle('leftward',x<lastX);
    hiker.classList.add('walking');
    clearTimeout(walkTimer);
    walkTimer=setTimeout(()=>hiker.classList.remove('walking'),170);
  }
  hiker.style.left=(x*100)+'%';
  let pickedUp=false;
  trailTreats.forEach((t,i)=>{
    const passed=x*links.length>=i+(compactTrail.matches?1.32:1.04);
    if(passed && !t.hidden)pickedUp=true;
    t.hidden=passed;
  });
  if(lastX>=0 && pickedUp && !trail.open)showHeart(hiker);
  lastX=x;
}
function locate(value,points){
  for(let i=1;i<points.length;i++){
    if(value<points[i])return i-1+Math.max(0,(value-points[i-1])/Math.max(1,points[i]-points[i-1]));
  }
  return points.length-1;
}
function syncTrack(){
  queued=false;
  if(drag)return;
  const remaining=document.documentElement.scrollHeight-innerHeight-scrollY;
  const height=$('header').offsetHeight+$('#journey').offsetHeight;
  const bounds=sections.map(section=>section.getBoundingClientRect());
  // On tall phones, a glimpse of the next project can otherwise
  // award its stamp while the visitor is still reading the previous one.
  if(scrollY>0 && !trail.open && innerHeight>height){
    for(let i=0;i<stops.length;i++){
      if(collected.has(i))continue;
      const rect=bounds[i];
      if(compactTrail.matches && rect.top>(height+innerHeight)/2)continue;
      const visible=Math.min(innerHeight,rect.bottom)-Math.max(height,rect.top);
      if(visible>0 && visible>=Math.min(rect.height,innerHeight-height)/3)collect(i);
    }
  }
  const points=bounds.map((rect,i)=>Math.min(remaining-(links.length-1-i)*Math.min(115,innerHeight*.16),rect.top-height));
  const progress=locate(0,points);
  // Sample inside the section's top padding so a webfont settling after a
  // direct anchor jump doesn't leave the preceding stop selected.
  const labelOffset=24;
  const stop=compactTrail.matches
    ? Math.floor(locate(labelOffset,points))
    : Math.round(progress);
  // Keep a separate page selectable even when its chapter is already visible.
  const selected=bounds[0].top>height+labelOffset || !isChapter(links[stop]) ? 0 : stop+1;
  if(destinationSelect.selectedIndex!==selected)destinationSelect.selectedIndex=selected;
  currentStop=stop;
  document.getElementById('journey').style.setProperty('--distance',(progress/(links.length-1)*100)+'%');
  links.forEach((a,i)=>i===stop?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  // Center Panchita above the active label when the phone trail has no buildings.
  setPos(((paused?stop:progress)+(compactTrail.matches ? .5 : .21))/links.length);
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(syncTrack)}}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
window.addEventListener('load',schedule);
new ResizeObserver(schedule).observe(document.body);
pauseButton.addEventListener('click',schedule);
syncTrack();
stampNotice.onclick=openBook;
trail.addEventListener("close",schedule);
$('#postman').onclick=openBook;
// Arrow keys and dragging move along the portfolio without leaving the page.
hiker.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)){
    e.preventDefault();
    const i=e.key==='Home'?0:e.key==='End'?links.length-1:currentStop+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1);
    location.hash=sections[Math.min(links.length-1,Math.max(0,i))].id;
  }
};
hiker.onclick=e=>{if(e.detail===0)openBook()};
hiker.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  hiker.setPointerCapture(e.pointerId);
  drag={x:e.clientX,moved:false};
};
hiker.onpointermove=e=>{
  if(!drag||!e.isPrimary)return;
  if(Math.abs(e.clientX-drag.x)>5)drag.moved=true;
  if(drag.moved){
    const rect=pathBar.getBoundingClientRect();
    const x=Math.min(.96,Math.max(.04,(e.clientX-rect.left)/rect.width));
    setPos(x);
    drag.stop=Math.min(links.length-1,Math.floor(x*links.length));
    links.forEach((a,i)=>a.classList.toggle('targeted',i===drag.stop));
  }
};
function release(){
  drag=null;
  links.forEach(a=>a.classList.remove('targeted'));
  schedule();
}
hiker.onpointercancel=release;
hiker.onpointerup=()=>{
  if(!drag)return;
  const chosen=drag;
  release();
  if(chosen.moved)location.hash=sections[chosen.stop].id;
  else openBook();
};

// Keep the print, caption and filmstrip in sync for touch, mouse and keyboard.
const photoTap=$('#photo-next');
const filmstrip=document.createElement('div');
filmstrip.className='filmstrip';
filmstrip.setAttribute('role','group');
filmstrip.setAttribute('aria-label','Choose an AI Valley photo');
const frames=photos.map(([file,description],i)=>{
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-label',(i+1)+'. '+description);
  button.setAttribute('aria-pressed',i===current);
  const image=new Image();
  image.alt='';
  image.loading='lazy';
  image.src='/portfolio/photos/'+file+'.webp';
  button.append(image);
  button.onclick=()=>{selectEventPhoto(i);markPrint()};
  filmstrip.append(button);
  return button;
});
$('.gallery').append(filmstrip);
function markPrint(){
  frames.forEach((button,i)=>button.setAttribute('aria-pressed',i===current));
  collect(0);
}
document.querySelectorAll('.gallery [data-step]').forEach(button=>button.addEventListener('click',markPrint));
photoTap.onclick=()=>frames[(current+1)%photos.length].click();
$('.gallery').addEventListener('keydown',e=>{
  if(e.target.closest('.opaca') || !['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const next=e.key==='Home'?0:e.key==='End'?frames.length-1:current+(e.key==='ArrowLeft'?-1:1);
  selectEventPhoto(next);
  markPrint();
  if(filmstrip.contains(e.target))frames[current].focus({preventScroll:true});
});
function swipePhoto(surface,move){
  let start;
  surface.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  surface.addEventListener('touchcancel',()=>{start=null});
  surface.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
      if(e.cancelable)e.preventDefault();
      move(dx<0?1:-1);
    }
  },{passive:false});
}
swipePhoto(photoTap,step=>{selectEventPhoto(current+step);markPrint()});
$('[data-open="events"]').addEventListener('click',()=>collect(0));

// Show the same batch size on both sides of the comparison.
$('#requests').addEventListener('input',e=>{
  const n=Number(e.target.value);
  $('.chart').style.setProperty('--batch', n / Number(e.target.max));
  $('#manual').textContent=n*2+' hours';
  $('#automatic').textContent=n===1?'30 minutes':n===2?'1 hour':n/2+' hours';
  e.target.setAttribute('aria-valuetext',n+(n===1?' order, ':' orders, ')+n*1.5+' hours saved');
  collect(1);
});

// A local, editable example of the planning flow.
const days=[
  [
    ['Gwangjang Market pancakes','Mandu in Insadong','Tea in Ikseon-dong','Barbecue in Jongno'],
    ['National Museum of Modern and Contemporary Art','Gallery walk in Samcheong-dong','Crafts in Insadong','Dongdaemun Design Plaza'],
    ['Walk the Seoul City Wall','Stroll along Cheonggyecheon','Explore Seoul Forest','Sunset at Namsan']
  ],[
    ['Ferry Building pastries','Dim sum in Chinatown','Picnic at Washington Square','Pasta in North Beach'],
    ['SFMOMA','Yerba Buena Gardens','Asian Art Museum','Mission District murals'],
    ['Coastal Trail at Lands End','Baker Beach','Presidio Tunnel Tops','Sunset at Crissy Field']
  ]
];
let theme=0,alternate=false;
const themes=[...document.querySelectorAll('#themes button')];
function renderDay(){
  $('#copy-day').textContent='Copy day';
  const day=days[$('#city').selectedIndex][theme];
  themes.forEach((b,i)=>b.setAttribute('aria-pressed',i===theme));
  $('#plan').replaceChildren(...[0,alternate?2:1,3].map((i,k)=>{
    const li=document.createElement('li'),time=document.createElement('b');
    time.textContent=['9 am','2 pm','6 pm'][k];
    li.append(time,day[i]);
    return li;
  }));
}
$('#try-trip').onclick=()=>{
  $('.product').hidden=true;$('#sample').hidden=false;
  renderDay();$('#city').focus({preventScroll:true});collect(2);
};
$('#back-product').onclick=()=>{
  $('#sample').hidden=true;$('.product').hidden=false;$('#try-trip').focus({preventScroll:true});
};
$('#city').onchange=()=>{alternate=false;renderDay()};
themes.forEach((b,i)=>b.onclick=()=>{theme=i;alternate=false;renderDay()});
$('#calculate').onclick=()=>{
  $('#workflow').close();
  $('#requests').focus({preventScroll:true});
  $('.comparison').scrollIntoView({block:'center'});
};
$('#copy-day').onclick=async()=>{
  const plan=[...$('#plan').children].map(item=>item.firstElementChild.textContent+' · '+item.lastChild.textContent);
  try{
    await navigator.clipboard.writeText(['One day in '+$('#city').value,...plan].join('\n'));
    $('#copy-day').textContent='Copied ✓';
  }catch{
    window.getSelection().selectAllChildren($('#plan'));
    $('#copy-day').textContent='Select Copy';
  }
};
$('#swap').onclick=()=>{alternate=!alternate;renderDay()};

// Browse the illustrated bakery counter. Actual quotes stay on the bakery site.
const treats=[...document.querySelectorAll('.bake-options button')];
const notes=[
  'A classic cookie dotted with chocolate chips.',
  'Sweet caramel with a little heat from gochujang.',
  'A sugar cookie in one of my custom shapes.',
  'Thin slices of apple layered in a tender cake.'
];
let selectedBake=0;
function taste(index){
  selectedBake=index;
  treats.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
  $('#next-bake span').className=treats[index].firstElementChild.className;
  $('#flavor').textContent=treats[index].getAttribute('aria-label');
  $('#taste').textContent=notes[index];
  collect(3);
}
treats.forEach((btn,i)=>btn.onclick=()=>taste(i));
$('#next-bake').onclick=()=>taste((selectedBake+1)%treats.length);

// Move Panchita on hover or focus without intercepting the building links.
const houses=[...document.querySelectorAll('.houses a')];
const localGuide=makeWalker();
localGuide.classList.add('local-guide');
$('.houses').append(localGuide);
let visitTimer;
houses.forEach((a,i)=>{
  function approachHouse(){
    if(i===Number(localGuide.dataset.stop||0))return;
    localGuide.classList.toggle('leftward',i<Number(localGuide.dataset.stop||0));
    localGuide.dataset.stop=i;
    localGuide.style.left=(i*100/3+6)+'%';
    if(!paused){
      localGuide.classList.add('walking');
      clearTimeout(visitTimer);
      visitTimer=setTimeout(()=>{
        localGuide.classList.remove('walking');
        showHeart(localGuide);
      },650);
    }
  }
  a.addEventListener('pointerenter',approachHouse);
  a.addEventListener('focus',approachHouse);
});

// Keep the same captions on the prints and inside the album.
const albumTitles=['Courtney Ko','Machu Picchu, Peru','Seoul, South Korea'];
const album=[...document.querySelectorAll('.album img')];
let page=0;
function printPhoto(i){
  page=(i+album.length)%album.length;
  $('#memory-title').textContent=albumTitles[page];
  $('#print').src=album[page].src;
  $('#print').alt=album[page].alt;
  $('#memory .stops span').textContent=(page+1)+' of '+album.length;
}
album.forEach((img,i)=>{
  const btn=document.createElement('button');
  btn.type='button';
  btn.setAttribute('aria-label','View photo, '+albumTitles[i]);
  btn.setAttribute('aria-haspopup','dialog');
  const caption=document.createElement('span');
  caption.textContent=albumTitles[i];
  img.replaceWith(btn);btn.append(img,caption);
  btn.onclick=()=>{printPhoto(i);$('#memory').showModal();collect(5)};
});
$('#memory .stops button:first-child').onclick=()=>printPhoto(page-1);
$('#memory .stops button:last-child').onclick=()=>printPhoto(page+1);
swipePhoto($('#print'),step=>printPhoto(page+step));
$('#memory').onkeydown=e=>{
  if(e.key==='ArrowLeft')printPhoto(page-1);
  if(e.key==='ArrowRight')printPhoto(page+1);
};

// Draft only. Nothing is transmitted.
const drafts=['Hi Courtney, I’d love to explore a partnership around ','Hi Courtney, I’m planning a hackathon and would love to talk about ','Hi Courtney, I found your portfolio and '];
const topics=[...document.querySelectorAll('#topics button')];
let subject=2;
const note=$('#draft');
note.value=drafts[subject];
function pickTopic(i){
  drafts[subject]=note.value;
  subject=i;note.value=drafts[i];
  topics.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  $('#feedback').textContent='';
}
topics.forEach((b,i)=>b.onclick=()=>{pickTopic(i);note.focus()});
pickTopic(2);
note.oninput=()=>$('#feedback').textContent='';
$('#copy-note').onclick=async()=>{
  if(!note.value.trim())return note.focus();
  try{await navigator.clipboard.writeText(note.value);$('#feedback').textContent='Draft copied.'}
  catch{note.focus();note.select();$('#feedback').textContent='Select Copy to copy your draft.'}
};
window.refreshStamps=showStamps;

$('.cookie-link').onclick=()=>taste(1);
$('#favorite').onclick=()=>{taste(1);$('#next-bake').focus({preventScroll:true});$('#next-bake').scrollIntoView({block:'nearest'})};
$('#try-from-story').onclick=()=>{
  $('#planning').close();
  $('#try-trip').click();
  $('#sample').scrollIntoView({block:'center'});
};
// Only hand the draft to the visitor's email app when they choose to open it.
const address=$('#copy-address');
let addressTimer;
address.onclick=async()=>{
  const feedback=address.querySelector('[role=status]');
  const email=address.querySelector('.email-text');
  try{
    await navigator.clipboard.writeText(email.textContent);
    feedback.textContent='Copied ✓';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(email);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    feedback.textContent='Select Copy';
  }
  clearTimeout(addressTimer);
  addressTimer=setTimeout(()=>{feedback.textContent=''},2600);
};

const emailNote=$('#email-note');
const recipient=emailNote.href;
function syncEmailDraft(){
  const topic=topics[subject].textContent;
  emailNote.href=recipient+'?subject='+encodeURIComponent(topic)+'&body='+encodeURIComponent(note.value);
}
emailNote.addEventListener('click',syncEmailDraft);
