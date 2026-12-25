const $ = selector => document.querySelector(selector);
const toggle = $('#toggle');
function menu(open) {
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.onclick = () => menu(toggle.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true'){
    menu(false);
    toggle.focus();
  }
});

const photos = [
  ['aivalley-founder-brunch','Two hosts raising a toast at AI Valley’s Female Founder Brunch','Female Founder Brunch'],
  ['aivalley-return-of-the-agents','Builders at the Return of the Agents hackathon in San Francisco','Return of the Agents'],
  ['aivalley-founder-talk','Courtney speaking at Build What You Love in San Francisco','Build What You Love'],
  ['aivalley-builder-table','Builders talking in a small group','Builder conversations'],
  ['aivalley-workshop-room','A speaker leading an AI Valley workshop in a packed room','Technical workshop']
];
let current = 0;
function selectEventPhoto(index) {
  current = (index + photos.length) % photos.length;
  const [file, description, caption] = photos[current];
  $('#event').src = '/portfolio/photos/' + file + '.webp';
  $('#event').alt = description;
  $('#photo-next span').textContent = caption;
  $('#count').textContent = (current+1) + ' / ' + photos.length;
}
document.querySelectorAll('.gallery [data-step]').forEach(button => {
  button.onclick = () => selectEventPhoto(current + Number(button.dataset.step));
});
$('#requests').oninput = event => {
  const total = Number(event.target.value);
  $('#total').textContent = total + (total === 1 ? ' order' : ' orders');
  $('#saved').textContent = total * 1.5 + ' hours saved';
};

document.querySelectorAll('[data-open]').forEach(button => {
  button.onclick = () => {
    const dialog = document.getElementById(button.dataset.open);
    dialog.showModal();
    if(dialog.id === "trail"){travelTo(homeIndex,true);travelTo(stopIndex);}
    dialog.scrollTop = 0;
  };
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if(event.clientX < box.left || event.clientX > box.right ||
       event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
});

const stops = ['ai-valley','nvidia','pearle','bakes','village','about'];
const links = [...document.querySelectorAll('.track a')];
// Pacaverse has its own fragment routes. Only a bare fragment stays on this page.
const isChapter = link => link.getAttribute('href').startsWith('#');
const pins = [...document.querySelectorAll('.pins button')];
let stopIndex = 0;
function choose(index) {
  stopIndex = (index + stops.length) % stops.length;
  if (window.refreshStamps) window.refreshStamps();
  if (trail.open) travelTo(stopIndex);
  pins.forEach((pin,i) => pin.setAttribute('aria-pressed', i === stopIndex));
  $('#stopcount').textContent = 'Stop ' + (stopIndex+1) + ' of ' + stops.length;
  const link = links[stopIndex];
  $('#destination').textContent = pins[stopIndex].getAttribute('aria-label') + (isChapter(link) ? ' ↘' : ' →');
  $('#destination').href = link.getAttribute('href');
}
pins.forEach((button,i) => button.onclick = () => {
  if (isChapter(links[i])) choose(i);
  else links[i].click();
});
$('#next').onclick = () => choose(stopIndex + 1);
$('#prev').onclick = () => choose(stopIndex - 1);
$('#trail').onkeydown = event => {
  if (event.target.matches('input')) return;
  if (event.key === 'ArrowRight') choose(stopIndex + 1);
  if (event.key === 'ArrowLeft') choose(stopIndex - 1);
};
$('#destination').onclick = () => $('#trail').close();
choose(0);

// Honor links shared from the previous portfolio.
const oldStops = {'#paca-village':'#village','#nvidia-lab':'#nvidia','#pearle-port':'#pearle','#case-studies':'#work','#toolkit':'#about','#basecamp':'#top','#world':'#top'};
function followOldStop(){
  const target=oldStops[location.hash];
  if(target)location.replace(target);
}
window.addEventListener('hashchange',followOldStop);
followOldStop();
