// All artwork is same-origin. The souvenir is drawn locally, without tracking.
function paintPostcard(ctx, images, guest) {
  const [city,panchita,mascot,lettering,...stamps]=images;
  ctx.fillStyle='#fdf8f0';
  ctx.fillRect(0,0,1500,1000);
  ctx.save();
  ctx.globalCompositeOperation='multiply';
  ctx.drawImage(city,220,121,1020,680);
  ctx.restore();
  ctx.drawImage(panchita,496,518,180,180);
  ctx.lineWidth=3;ctx.strokeStyle='#c68976';
  ctx.strokeRect(25,25,1450,950);
  ctx.fillStyle='#471a32';
  ctx.font='italic 54px Georgia, serif';
  ctx.fillText(guest ? guest + ', greetings from' : 'Greetings from',81,110,1040);
  ctx.font='84px Georgia, serif';
  ctx.fillText('San Francisco',76,191);
  ctx.drawImage(mascot,0,0,470,724,80,824,74,114);
  ctx.drawImage(lettering,165,855,283,283*lettering.naturalHeight/lettering.naturalWidth);
  ctx.save();
  ctx.translate(1300,160);ctx.rotate(.2);
  ctx.strokeStyle=ctx.fillStyle='#8f3843';ctx.lineWidth=3;
  for(const radius of [100,91]){ctx.beginPath();ctx.arc(0,0,radius,0,2*Math.PI);ctx.stroke()}
  ctx.textAlign='center';ctx.font='bold 19px Arial,sans-serif';ctx.fillText('PANCHITA',0,-41);
  ctx.font='bold 52px Georgia,serif';ctx.fillText('6 / 6',0,16);
  ctx.font='bold 16px Arial,sans-serif';ctx.fillText('TRAIL CLUB',0,51);
  ctx.restore();
  stamps.forEach((img,i)=>{
    ctx.save();ctx.translate(595+i*151,878);ctx.rotate([-.09,.04,-.05,.1,-.08,.07][i]);
    ctx.setLineDash([5,5]);ctx.strokeStyle='#bd8775';ctx.lineWidth=2;
    ctx.strokeRect(-62,-65,124,130);
    ctx.drawImage(img,-57,-58,114,114);
    ctx.restore();
  });
}
let keepsakeReady;
async function makeKeepsake(){
  const items=['sketchbook-bay.webp','panchita.webp','courtney-ko.webp','courtney-signature.svg',
    ...stops.map((_,i)=>stopArt(i))];
  const images=await Promise.all(items.map(async item=>{
    const image=new Image();image.src='/portfolio/assets/'+item;await image.decode();return image;
  }));
  const card=document.createElement('canvas');card.width=1500;card.height=1000;
  // Keep the dedication on the visitor's device and out of the URL.
  const guest=$('#guest');
  function render(){
    paintPostcard(card.getContext('2d'),images,guest.value.trim());
    const url=card.toDataURL('image/png');
    $('#souvenir img').src=url;
    $('#souvenir a').href=url;
  }
  let pending;
  guest.addEventListener('input',()=>{
    cancelAnimationFrame(pending);
    pending=requestAnimationFrame(render);
  });
  render();
}
function checkCollection(){
  if(collected.size!==stops.length)return;
  book.classList.add('complete');
  book.querySelector('span').textContent='Postcard';
  book.setAttribute('aria-label','All six stamps collected. Open your souvenir postcard.');
  $('#progress').textContent='All six stamps! Your San Francisco postcard is ready.';
  if(!keepsakeReady){
    keepsakeReady=makeKeepsake().then(()=>{
      $('#souvenir').hidden=false;
    }).catch(()=>{
      $('#progress').textContent='All six stamps! Thanks for exploring my world.';
      keepsakeReady=null;
    });
  }
}
checkCollection();
