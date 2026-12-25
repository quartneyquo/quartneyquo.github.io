import * as T from './vendor/three.module.min.js'
import {RoundedBoxGeometry} from './vendor/RoundedBoxGeometry.js'

// Small, purpose-built set of miniature architectural primitives. Everything is
// modeled in code and rendered at the current light, not a generated backdrop.
const W=1536,H=1024,angle=Math.PI/5.4,scaleZ=1/Math.sin(angle)
const ground=(x,y)=>new T.Vector3(x-W/2,0,(y-H/2)*scaleZ)
const art={
 travel:{wall:0xf9ecd8,roof:0x5e97a8,trim:0x294b64,sign:'PANCHITA AIR',kind:'airport'},
 bakery:{wall:0xfbe4cf,roof:0xbf746d,trim:0x723c3b,sign:'BAKES',kind:'shop'},
 chef:{wall:0xf9e7cd,roof:0x677f6b,trim:0x41594e,sign:'PACA CHEF',kind:'cottage'},
 language:{wall:0xeed8b8,roof:0x386b68,trim:0xa04a44,sign:'PACA 中文',kind:'pagoda'},
 plate:{wall:0xf5dfbb,roof:0xc87c5e,trim:0x854b45,sign:'PACA PLATE',kind:'shop'},
 life:{wall:0xede1f2,roof:0x8a7dba,trim:0x554f80,sign:'PACA LIFE',kind:'clock'},
 arcade:{wall:0xf5d9e7,roof:0x596da7,trim:0x674d77,sign:'PACA ARCADE',kind:'arcade'},
 care:{wall:0xc8e2cc,roof:0x72a49c,trim:0x3e7d74,sign:'PACA CARE',kind:'greenhouse'},
 money:{wall:0xf3e9d5,roof:0x96b2a3,trim:0x416b60,sign:'PACA MONEY',kind:'bank'},
 job:{wall:0xe2ebee,roof:0x7489ab,trim:0x4d5c7a,sign:'PACA JOB',kind:'studio'},
 potluck:{wall:0xf6e5c9,roof:0xca8a64,trim:0x855536,sign:'POTLUCK',kind:'hall'},
 holiday:{wall:0xf2e0d8,roof:0xcc8d9c,trim:0x965a73,sign:'GRATITUDE',kind:'garden'}
}
function seeded(seed=42){return()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296}
export function mountWorld3D(container,houses,nodes,adj,lanes){
 let renderer
 try{renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:true})}catch{return null}
 renderer.setSize(W,H,false)
 renderer.setPixelRatio(Math.min(1,window.devicePixelRatio||1))
 renderer.outputColorSpace=T.SRGBColorSpace
 renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.16
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 renderer.domElement.className='land village-3d';renderer.domElement.setAttribute('aria-hidden','true')
 container.prepend(renderer.domElement);container.classList.add('has-3d')
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-W/2,W/2,H/2,-H/2,1,6000)
 cam.position.set(0,Math.sin(angle)*2000,Math.cos(angle)*2000);cam.lookAt(0,0,0)
 const hemi=new T.HemisphereLight(0xfff5e5,0x8d9d98,1.55);scene.add(hemi)
 const light=new T.DirectionalLight(0xffecd0,2.6);light.position.set(-850,1150,420);light.castShadow=true;scene.add(light)
 Object.assign(light.shadow.camera,{left:-1150,right:1150,top:1150,bottom:-1150,near:20,far:3000})
 light.shadow.mapSize.set(2048,2048);light.shadow.bias=-.0004;light.shadow.normalBias=1.2;light.target.position.set(0,0,0);scene.add(light.target)
 const materials=new Map(),geometries=new Map(),windows=[],trees=[],water=[]
 const mat=(c,options={})=>{const key=JSON.stringify([c,options]);if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({color:c,roughness:.83,...options}));return materials.get(key)}
 const geo=(key,fn)=>{if(!geometries.has(key))geometries.set(key,fn());return geometries.get(key)}
 const cube=geo('box',()=>new T.BoxGeometry(1,1,1)),softCube=geo('soft-box',()=>new RoundedBoxGeometry(1,1,1,2,.065)),ballGeo=geo('sphere',()=>new T.SphereGeometry(1,14,10)),ico=geo('ico',()=>new T.IcosahedronGeometry(1,1))
 function mesh(g,c,parent,x,y,z,sx=1,sy=1,sz=1,opts={}){
  const m=new T.Mesh(g,typeof c==='object'&&c.isMaterial?c:mat(c,opts));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m
 }
 function box(p,c,x,y,z,w,h,d){return mesh(w>22&&h>22&&d>22?softCube:cube,c,p,x,y,z,w,h,d)}
 function ball(p,c,x,y,z,w,h,d,smooth=true){return mesh(smooth?ballGeo:ico,c,p,x,y,z,w,h,d)}
 function cylinder(p,c,x,y,z,r,h,rTop=r,segments=20){
  return mesh(geo('cyl'+[r,rTop,h,segments],()=>new T.CylinderGeometry(rTop,r,h,segments)),c,p,x,y,z)
 }
 function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
 function at(x,y,parent=scene){const p=ground(x,y);return group(parent,p.x,0,p.z)}
 function groundShape(points,color,y=0){
  const shape=new T.Shape()
  // Round the shoreline and lawn edges with a centripetal curve.
  const outline=new T.CatmullRomCurve3(points.map(p=>ground(...p)),true,'centripetal',.5)
  outline.getPoints(points.length*7).forEach((p,i)=>{i?shape.lineTo(p.x,-p.z):shape.moveTo(p.x,-p.z)});shape.closePath()
  const m=new T.Mesh(new T.ShapeGeometry(shape),mat(color));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;scene.add(m);return m
 }
 function road(a,b,w=45,color=0xdfcca6,y=2){
  const v1=ground(...a),v2=ground(...b),len=v1.distanceTo(v2)
  if(!len)return
  const m=box(scene,color,(v1.x+v2.x)/2,y,(v1.z+v2.z)/2,w,2,len+10)
  m.rotation.y=Math.atan2(v2.x-v1.x,v2.z-v1.z);m.castShadow=false
 }
 const bay=box(scene,0x6bafb5,0,-22,0,2200,25,2500);water.push(bay.material);bay.castShadow=false
 const island=[[25,240],[71,190],[160,170],[290,155],[389,97],[509,87],[630,110],[759,162],[878,172],[1020,141],[1165,119],[1340,153],[1468,230],[1512,340],[1510,520],[1480,610],[1512,769],[1460,902],[1345,975],[1200,995],[1040,969],[900,999],[750,975],[623,1012],[460,990],[337,960],[166,951],[61,872],[22,730],[44,587],[13,422]]
 groundShape(island.map(([x,y])=>[768+(x-768)*1.022,512+(y-512)*1.021]),0x628b80,-7)
 groundShape(island.map(([x,y])=>[768+(x-768)*1.015,512+(y-512)*1.015]),0xd9d1ac,-2)
 const grass=groundShape(island,0x92b592,0)
 const grassTint=grass.material
 // Open lawn and coastal inlets have winding edges, instead of three strips
 // of identical lots. The oat-colored walking trails link the districts.
 const warmSand=0xe2d3b6
 const patches=[
  [[[50,260],[165,183],[330,176],[431,281],[402,480],[260,554],[80,536]],0xa7c59c],
  [[[760,255],[882,193],[1119,151],[1360,230],[1450,414],[1330,550],[945,581],[760,455]],0x9ebd94],
  [[[145,717],[379,686],[590,656],[782,737],[1030,739],[1360,789],[1392,921],[1020,952],[615,983],[260,935]],0xa5bf99]
 ]
 patches.forEach(([pts,c])=>groundShape(pts,c,.35))
 // Soft watercolor-like paper grain, created procedurally at low contrast.
 const paper=document.createElement('canvas');paper.width=paper.height=384
 const pc=paper.getContext('2d');pc.fillStyle='#f6f3e8';pc.fillRect(0,0,384,384)
 const pr=seeded(18)
 for(let i=0;i<15000;i++){const grey=220+Math.floor(pr()*30);pc.fillStyle='rgba('+grey+','+grey+','+grey+',.14)';pc.fillRect(pr()*384,pr()*384,1+pr()*1.7,1+pr()*1.7)}
 const paperTexture=new T.CanvasTexture(paper)
 paperTexture.colorSpace=T.SRGBColorSpace;paperTexture.wrapS=paperTexture.wrapT=T.RepeatWrapping;paperTexture.repeat.set(3,3)
 for(const m of [grass]){
   const pos=m.geometry.attributes.position,uv=m.geometry.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+W/2)/W,(pos.getY(i)+H*scaleZ/2)/(H*scaleZ))
   uv.needsUpdate=true;m.material.map=paperTexture;m.material.needsUpdate=true
 }
 // Continuous ribbons give each lane rounded bends rather than square
 // intersections. Resample with short corner curves, close to the path graph.
 function ribbon(lane,width,tint,y){
   const points=[]
   const v=lane.map(p=>ground(...p))
   points.push(v[0])
   for(let i=1;i<v.length-1;i++){
     const a=v[i-1],b=v[i],c=v[i+1],l=Math.min(19,a.distanceTo(b)*.22,b.distanceTo(c)*.22)
     const p=b.clone().add(a.clone().sub(b).normalize().multiplyScalar(l)),q=b.clone().add(c.clone().sub(b).normalize().multiplyScalar(l))
     points.push(p);for(let j=1;j<=5;j++){const t=j/5;points.push(p.clone().multiplyScalar((1-t)**2).addScaledVector(b,2*t*(1-t)).addScaledVector(q,t*t))}
   }
   points.push(v.at(-1))
   const vertices=[],indices=[]
   for(let i=0;i<points.length;i++){
     const a=points[Math.max(0,i-1)],b=points[Math.min(i+1,points.length-1)],p=points[i]
     const d=b.clone().sub(a).normalize(),dx=d.z*width/2,dz=-d.x*width/2
     vertices.push(p.x+dx,y,p.z+dz,p.x-dx,y,p.z-dz)
     if(i){const j=i*2;indices.push(j-2,j,j-1,j-1,j,j+1)}
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals()
   const m=new T.Mesh(g,mat(tint,{side:T.DoubleSide}));m.receiveShadow=true;scene.add(m)
 }
 for(const lane of lanes){ribbon(lane,52,0xc6c9a4,1.5);ribbon(lane,44,warmSand,3)}
 for(const [x,y] of nodes){const p=ground(x,y),m=cylinder(scene,warmSand,p.x,2.35,p.z,21,1.1,21,18);m.castShadow=false}
 // Coast details, the bridge landmark and layered mountain silhouettes.
 const bridge=at(80,190);bridge.rotation.y=-.56;bridge.scale.setScalar(.78)
 box(bridge,0xcebca4,0,8,0,160,5,35)
 for(const x of [-54,54]){
  for(const z of [-17,17])box(bridge,0xc06d55,x,49,z,8,98,8)
  box(bridge,0xc06d55,x,83,0,9,7,42);box(bridge,0xc06d55,x,57,0,9,6,42)
 }
 const railMat=mat(0xd7785e)
 function rod(parent,c,a,b,r=2){const aa=new T.Vector3(...a),bb=new T.Vector3(...b),d=bb.clone().sub(aa);const rod=mesh(geo('rod',()=>new T.CylinderGeometry(1,1,1,8)),c,parent,...aa.clone().add(bb).multiplyScalar(.5).toArray(),r,d.length(),r);rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return rod}
 for(const z of [-17,17]){
  rod(bridge,railMat,[-80,16,z],[-54,85,z]);rod(bridge,railMat,[-54,85,z],[0,32,z]);rod(bridge,railMat,[0,32,z],[54,85,z]);rod(bridge,railMat,[54,85,z],[80,16,z])
 }
 function boat(x,y,rot,color){const g=at(x,y);g.rotation.y=rot;ball(g,0xf3e7ce,0,-5,0,18,6,36);box(g,0x58796e,0,3,0,4,38,4);const sail=new T.Mesh(new T.BufferGeometry().setFromPoints([new T.Vector3(0,37,-1),new T.Vector3(23,3,-1),new T.Vector3(0,3,-1)]),mat(color,{side:T.DoubleSide}));sail.geometry.setIndex([0,1,2]);sail.geometry.computeVertexNormals();g.add(sail)}
 boat(778,76,.4,0xffd6ae);boat(925,95,-.5,0xfff1dc);boat(355,72,-.3,0xf2b6ab)
 // A few softly colored stepping waves give the bay a deliberate toy-set rhythm.
 for(let i=0;i<24;i++){
  const x=70+(i*67)%1390,y=36+((i*31)%85),p=ground(x,y)
  const wave=box(scene,0xa6cfd0,p.x,-8,p.z,24+(i%5)*7,1.6,2.4);wave.castShadow=false
 }

 for(const [x,y,r,h,c] of [[1380,193,68,75,0x86a699],[1455,245,75,94,0x729889],[1470,175,52,78,0x9cb5a1]]){
  const g=at(x,y);cylinder(g,c,0,h/2,0,r,h,0,5);cylinder(g,0xe5e6cd,0,h*.86,0,r*.29,h*.28,0,5)
 }
 const rand=seeded()
 function tree(x,y,s=1,style='round'){
  const g=at(x,y);g.scale.setScalar(s);cylinder(g,0x866b52,0,22,0,5,44,4,8)
  const leaves=mat(style==='pink'?0xdca8a8:style==='cone'?0x598c7a:0x79a47c)
  if(style==='cone'){
   for(const [h,r] of [[28,22],[25,17],[22,12]]){cylinder(g,leaves,0,24+h/2,0,r,h,0,7)}
  }else{
   ball(g,leaves,0,49,0,22,28,20,true);ball(g,leaves,-14,39,-2,16,18,16,true);ball(g,leaves,14,43,0,15,19,16,true)
  }
  trees.push({g,leaves,style});return g
 }
 // Small groves and isolated flowering trees frame the landmarks; the
 // paths and empty meadow deliberately leave visual breathing room.
 const rows=[[110,265],[126,307],[113,382],[267,412],[83,485],[314,217],[410,273],[680,201],[697,287],[745,199],[749,155],[994,212],[1008,397],[1214,335],[1430,430],[1100,470],[1425,563],[1120,681],[1280,677],[1310,710],[1360,745],[120,710],[139,889],[357,883],[449,922],[393,900],[655,770],[710,866],[949,906],[1320,935]]
 rows.forEach(([x,y],i)=>tree(x,y,.66+rand()*.42,i%6===0?'pink':i%5===0?'cone':'round'))
 for(const [x,y] of [[95,320],[304,367],[420,477],[625,403],[825,390],[1305,389],[1402,615],[1050,740],[304,726],[640,906],[1003,931]]){
  const g=at(x,y);for(let i=0;i<3;i++){const a=i*2.4;ball(g,0x8fae82,Math.sin(a)*13,7,Math.cos(a)*11,10,9,9)}
 }
 function flowerPatch(x,y,colors){
  const g=at(x,y);cylinder(g,0xd1c1a5,0,2,0,19,4,19,20);cylinder(g,0x85a576,0,5,0,16,2,16,20)
  for(let i=0;i<5;i++){const t=i*2.4,r=6+((i*7)%10);const px=Math.cos(t)*r,pz=Math.sin(t)*r;ball(g,colors[i%colors.length],px,11,pz,4,3.5,4)}
 }
 for(const [x,y] of [[375,385],[610,262],[679,596],[810,455],[1110,573],[1350,582],[423,741],[964,828],[1195,750]])flowerPatch(x,y,[0xe0adad,0xf4d99f,0xcda8c2])
 // A shallow pond and reed banks give the east meadow its own landmark.
 const lagoon=at(1090,694);ball(lagoon,0xcbbfa1,0,1,0,105,2.3,76);ball(lagoon,0x85bfc1,0,3,0,96,2.1,68)
 for(const [x,z] of [[-66,-36],[-38,54],[65,38],[75,-25],[-82,22]]){
   ball(lagoon,0xa1b6a0,x,7,z,12,6,8)
   for(let k=0;k<3;k++)ball(lagoon,0x82a47f,x+k*4-4,13+k*3,z+2,4,12,4)
 }
 for(const [x,z] of [[10,23],[-35,8],[28,-27]]){const lily=cylinder(lagoon,0x85a77d,x,7,z,8,1,8,12);lily.castShadow=false;ball(lagoon,0xeab5b5,x,11,z,4.5,3,4.5)}
 function lamp(x,y){const g=at(x,y);cylinder(g,0x53655e,0,14,0,2.7,28,2,8);const glow=mat(0xffedc7,{emissive:0xeca85e,emissiveIntensity:.16});box(g,glow,0,29,0,8,10,8);windows.push(glow);cylinder(g,0x4e6158,0,35,0,7,5,2,6)}
 for(const [x,y] of [[245,284],[360,347],[541,206],[217,561],[510,412],[730,550],[849,305],[1170,265],[1260,518],[939,532],[515,740],[225,830],[850,835],[1200,890]])lamp(x+12,y+9)
 function roof(g,c,w,d,wallH,rise){
  const r=new T.BufferGeometry(),ww=w/2+7,dd=d/2+7
  const a=[-ww,wallH,-dd,ww,wallH,-dd,ww,wallH,dd,-ww,wallH,dd,0,wallH+rise,-dd,0,wallH+rise,dd]
  r.setAttribute('position',new T.Float32BufferAttribute(a,3));r.setIndex([0,3,5,0,5,4,1,4,5,1,5,2,0,4,1,3,2,5,0,1,2,0,2,3]);const surface=r.toNonIndexed();r.dispose();surface.computeVertexNormals()
  mesh(surface,c,g,0,0,0)
  const roofColor=new T.Color(c);roofColor.lerp(new T.Color(0xffe9d3),.14)
  for(const z of [-dd*.48,dd*.48])for(const k of [-1,1]){const trim=box(g,roofColor.getHex(),k*ww*.5,wallH+rise*.5+1,z,Math.hypot(ww,rise),1.8,1.8);trim.rotation.z=-k*Math.atan2(rise,ww)}
  for(const x of [-ww,ww])box(g,0xe5d9bf,x,wallH,0,4,5,d+14)
  // A small contrasting ridge keeps the handcrafted roof readable.
  box(g,c,0,wallH+rise+.5,0,5,4,d+14)
 }
 const glass=mat(0x9ad5d3,{roughness:.35,metalness:.08,emissive:0x9ecec5,emissiveIntensity:.02});windows.push(glass)
 const trimWhite=0xfff0d8
 function pane(g,x,y,z,w=25,h=31,frame=0xf7e8cd){
  box(g,frame,x,y,z,w+6,h+6,4);box(g,glass,x,y,z+2.5,w,h,2.5)
  box(g,frame,x,y,z+4,2,h,2);box(g,frame,x,y,z+4,w,2,2)
 }
 function door(g,x,y,z,c,w=27,h=44){box(g,trimWhite,x,y,z,w+6,h+5,5);box(g,c,x,y,z+3,w,h,5);ball(g,0xf9d89c,x+w*.29,y-2,z+6,2.4,2.4,2.4)}
 function sign(g,text,fg,bg,y,z,w=111){
  // Hand-set lettering on the physical sign, not an image-model's text.
  const c=document.createElement('canvas');c.width=512;c.height=128
  const ctx=c.getContext('2d');ctx.fillStyle='#'+bg.toString(16).padStart(6,'0');ctx.fillRect(0,0,512,128)
  ctx.font='bold 46px system-ui, sans-serif';ctx.fillStyle='#'+fg.toString(16).padStart(6,'0');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,66,468)
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace
  const material=new T.MeshBasicMaterial({map:texture});const m=mesh(new T.PlaneGeometry(w,w/4),material,g,0,y,z)
  m.castShadow=false
 }
 function bench(g,x,z,c=0x936f50){box(g,c,x,13,z,42,4,13);for(const q of [-16,16])box(g,0x53645c,x+q,7,z,4,13,4);box(g,c,x,24,z-6,42,9,4)}
 function planter(g,x,z,c=0xb57865){cylinder(g,c,x,6,z,9,12,7,12);for(let i=0;i<4;i++)ball(g,0x6c9b70,x+(i-1.5)*4,15,z+Math.cos(i*2)*5,5,10,5,false)}
 function stripes(g,y,z,w,c){for(let i=0;i<10;i++){const a=box(g,i%2?0xf7e8d0:c,(i-4.5)*w/10,y,z,w/10-1,5,26);a.rotation.x=.23}}
 function platform(g,w,d,c=0xd0c3a5){box(g,c,0,2,0,w+18,5,d+23)}
 function arcadePad(g,y,z){box(g,0xeee4d6,0,y,z,63,18,7);for(const x of [-13,13]){cylinder(g,x<0?0x778eaa:0xd58ca3,x,y,z+5,4,3);};box(g,0x748aa9,-15,y,z+6,16,4,3);box(g,0x748aa9,-15,y,z+6,4,16,3)}
 function building(h,i){
  const cfg=art[h.id],g=at(h.x,h.y-43)
  g.rotation.y=[.18,-.24,.20,-.15,-.31,.13,-.12,.18,-.24,.18,-.18,.1][i]
  let w=[168,148,166,158,148,156,174,156,165,161,178,139][i],d=[96,100,106,89,89,106,103,105,93,96,111,87][i],wh=[82,80,74,64,72,82,82,85,83,92,80,69][i],rise=[26,33,36,24,29,29,31,34,25,30,26,37][i]
  if(['airport','arcade','bank','hall'].includes(cfg.kind))w=176
  if(cfg.kind==='clock')wh=88
  platform(g,w,d)
  if(cfg.kind==='airport'){
   box(g,cfg.wall,0,32,0,180,64,94);box(g,cfg.roof,0,66,0,192,7,104)
   for(const x of [-61,-30,30,61])pane(g,x,34,48,24,39,cfg.trim)
   door(g,0,21,48,cfg.trim,36,42);sign(g,cfg.sign,0xfff4e0,cfg.trim,56,52,130)
   box(g,cfg.wall,-68,94,-30,34,61,36);box(g,cfg.roof,-68,129,-30,46,9,44)
   for(const x of [-70,-48])pane(g,x,110,-9,12,13,cfg.trim)
   const plane=group(g,116,2,45);plane.rotation.y=.6;ball(plane,0xf9e9d2,0,8,0,8,7,24);box(plane,0x7799a4,0,8,-2,48,3,12);box(plane,0x7799a4,0,10,-19,23,3,8);box(plane,0xe99682,0,16,-16,3,17,8)
  }else if(cfg.kind==='pagoda'){
   box(g,cfg.wall,0,32,0,156,64,95)
   for(const x of [-66,-33,33,66])box(g,cfg.trim,x,34,51,7,67,7)
   door(g,0,22,51,cfg.trim,30,44);pane(g,-43,37,50,25,38,cfg.trim);pane(g,43,37,50,25,38,cfg.trim)
   const hip=(y,ww,dd,r)=>{const rgeo=new T.CylinderGeometry(ww*.45,ww*.76,r,4,1);const m=mesh(rgeo,cfg.roof,g,0,y,0,1,1,dd/ww);m.rotation.y=Math.PI/4;box(g,0x314e52,0,y-r/2,0,ww+12,5,dd+10)}
   hip(78,190,128,25);box(g,cfg.wall,0,99,0,96,30,65);hip(120,128,91,26);box(g,0xe4c27c,0,138,0,12,8,12)
   sign(g,cfg.sign,0xffeacd,cfg.trim,53,56,90)
   for(const x of [-78,78])ball(g,0xdf8b6d,x,47,61,7,12,7)
  }else if(cfg.kind==='greenhouse'){
   const transparent=mat(0xc2e0c9,{opacity:.66,transparent:true,roughness:.4,side:T.DoubleSide})
   box(g,transparent,0,43,0,154,79,94);roof(g,transparent,154,94,84,37)
   for(const x of [-76,-38,0,38,76]){box(g,cfg.trim,x,42,49,4,80,5);box(g,cfg.trim,x,43,-49,4,80,5)}
   for(const y of [6,43,83]){box(g,cfg.trim,0,y,49,156,4,6);box(g,cfg.trim,0,y,-49,156,4,6)}
   for(const x of [-51,0,51])for(const z of [-22,22]){cylinder(g,0xc28d6c,x,11,z,13,20);ball(g,0x759c78,x,33,z,19,24,19,false)}
   door(g,0,24,52,cfg.trim,28,48);sign(g,cfg.sign,0xfff4d9,cfg.trim,69,54,105)
  }else{
   box(g,cfg.wall,0,wh/2,0,w,wh,d)
   box(g,trimWhite,0,6,d/2+1,w+2,12,4)
   if(cfg.kind==='studio'||cfg.kind==='arcade'){
    box(g,cfg.roof,0,wh+5,0,w+14,10,d+12)
    box(g,cfg.trim,0,wh+14,-d*.22,w*.7,12,d*.35)
   }else if(cfg.kind==='bank'){
    roof(g,cfg.roof,w,d,wh,28)
    for(const x of [-67,-44,44,67]){cylinder(g,trimWhite,x,36,58,5,66,6,8);box(g,trimWhite,x,9,58,15,5,15);box(g,trimWhite,x,70,58,15,6,15)}
    box(g,trimWhite,0,73,61,162,9,9)
   }else roof(g,cfg.roof,w,d,wh,rise)
   pane(g,-w*.30,wh*.55,d/2+2,35,32,cfg.trim)
   pane(g,w*.30,wh*.55,d/2+2,35,32,cfg.trim)
   // Show windows on each side as well.
   for(const x of [-1,1]){const paneG=group(g,x*w/2,0,-10);paneG.rotation.y=x*Math.PI/2;pane(paneG,0,wh*.55,2,27,35,cfg.trim)}
   door(g,0,23,d/2+3,cfg.trim,29,44)
   if(cfg.kind==='shop'){stripes(g,wh-10,d/2+12,w*.91,cfg.roof);box(g,cfg.trim,0,wh+3,d/2+4,w*.82,17,4);sign(g,cfg.sign,0xfff4df,cfg.trim,wh+3,d/2+8,100)}
   else sign(g,cfg.sign,0xfff2de,cfg.trim,wh-4,d/2+6,112)
   if(cfg.kind==='clock'){
    const tower=group(g,-30,0,-16);box(tower,cfg.wall,0,102,0,48,70,46);roof(tower,cfg.roof,48,46,137,29)
    const face=cylinder(tower,0xf6ebd4,0,121,25,14,2);face.rotation.x=Math.PI/2
    rod(tower,cfg.trim,[0,121,27],[0,131,27],1);rod(tower,cfg.trim,[0,121,27],[7,119,27],1)
   }
   if(cfg.kind==='arcade')arcadePad(g,wh+25,d/2+4)
   if(cfg.kind==='cottage'||cfg.kind==='garden'){box(g,0xa3765e,-w*.29,wh+23,-12,15,38,16);box(g,0xe6b3a0,-w*.29,wh+43,-12,20,6,20)}
   if(cfg.kind==='hall'){bench(g,-57,80);bench(g,57,80);box(g,0xaf805a,0,19,87,59,5,27);for(const x of [-17,17])box(g,0x7b6f5e,x,9,87,4,18,5)}
   if(cfg.kind==='garden'||cfg.kind==='cottage')for(const x of [-82,82])planter(g,x,60,cfg.roof)
   if(cfg.kind==='studio'){box(g,cfg.trim,0,wh-15,-49,w*.8,8,5);for(const x of [-60,-20,20,60])pane(g,x,41,-52,19,38,cfg.trim)}
  }
  if(cfg.kind!=='hall'){planter(g,-w/2+8,d/2+20,cfg.roof);planter(g,w/2-8,d/2+20,cfg.roof)}
  if(h.id==='bakery'){
    const cookie=group(g,0,wh+34,28);const disc=cylinder(cookie,0xc2955d,0,0,0,15,4,15,20);disc.rotation.x=Math.PI/2
    for(const [x,y] of [[-6,6],[6,4],[-1,-6],[7,-5]])ball(cookie,0x74513c,x,y,3,2.8,2.8,1.4)
  }
  if(h.id==='plate'){
    for(const x of [-53,53]){const table=group(g,x,d/2+35,0);table.position.set(x,0,d/2+41);cylinder(table,0xe9ccad,0,16,0,12,3);cylinder(table,0x7d958b,0,8,0,2,15);cylinder(table,0xc3876d,22,8,0,8,4);cylinder(table,0xc3876d,-22,8,0,8,4)}
  }
  if(h.id==='chef'||h.id==='holiday'){
    const plot=group(g,101,0,-5);box(plot,0x9c785b,0,5,0,36,8,62);box(plot,0x6b8c65,0,9,0,31,3,57)
    for(let i=0;i<10;i++){const x=(i%2?1:-1)*8,z=(Math.floor(i/2)-2)*10;ball(plot,i%3===0?0xe5a5a0:0x6fa06e,x,13,z,5,7,5,false)}
  }
  if(h.id==='job'){
    for(const x of [-35,35]){const panel=box(g,0x476f8a,x,wh+11,-10,52,4,40);panel.rotation.x=.24;for(let i=-1;i<=1;i++)box(g,0x8ca7b3,x+i*15,wh+15,-10,1,2,38)}
  }
  if(h.id==='money'){
    for(let i=0;i<3;i++)box(g,0xd8c8a7,0,6-i*1.7,d/2+9+i*8,95,5,13)
  }
  if(h.id==='arcade'){
    for(const x of [-60,60]){box(g,0x997dab,x,25,d/2+28,23,45,16);box(g,0x334c66,x,34,d/2+37,17,18,4);box(g,0xe7b7cc,x,17,d/2+39,23,5,7);ball(g,0xf0c56b,x,23,d/2+41,3,3,3)}
  }

  box(g,0xd0bd9c,0,3,d/2+24,44,4,28)
 }
 houses.forEach(building)
 // Central little civic square and fountain, a physical place to meet Panchita.
 // Two landmark pavilions for Courtney’s work, connected to the town by
 // little boardwalks rather than anonymous floating navigation markers.
 function islandPavilion(x,y,kind){
   const g=at(x,y);g.rotation.y=-.3
   cylinder(g,0x88a58c,0,1,0,76,10,78,12)
   cylinder(g,0xc7c2a5,0,7,0,58,3,58,12)
   if(kind==='museum'){
     box(g,0xf2e3cc,0,28,0,89,44,62)
     roof(g,0x809d96,89,62,50,14)
     for(const x of [-29,-10,10,29])cylinder(g,0xfaf0d7,x,27,34,3.5,38,4.5,8)
     box(g,0xe5c9a6,0,52,37,91,6,7)
     sign(g,'AI VALLEY',0xfff2d9,0x57746a,45,43,75)
     for(let i=1;i<=3;i++)box(g,0xd9c59d,0,3+i*2,42-i*3,67,4,14)
   }else{
     cylinder(g,0x9cacc2,0,41,0,21,67,19,10)
     cylinder(g,0xf0e3cc,0,78,0,27,15,27,12)
     cylinder(g,0xb18e9d,0,96,0,28,20,0,10)
     const clock=cylinder(g,0xffebca,0,75,28,13,2);clock.rotation.x=Math.PI/2
     rod(g,0x546478,[0,75,30],[0,84,30],1.2);rod(g,0x546478,[0,75,30],[7,71,30],1.2)
   }
   return g
 }
 islandPavilion(107,106,'museum');islandPavilion(1404,120,'timeline')
 const studio=at(590,938);studio.rotation.y=-.27;studio.scale.setScalar(1.2)
 box(studio,0xbac7b6,0,2,0,100,5,65)
 box(studio,0xf6ddbd,0,26,0,95,48,49)
 box(studio,0x688978,0,52,0,103,6,57)
 pane(studio,-24,26,26,21,24,0x55786c);pane(studio,24,25,26,21,24,0x55786c)
 door(studio,0,17,29,0x55786c,20,33);sign(studio,'MAKER STUDIO',0xfff3d9,0x537564,46,30,80)
 const center=at(749,488);cylinder(center,0xd4c6a7,0,3,0,54,5)
 cylinder(center,0xf3e4c6,0,9,0,30,12);cylinder(center,0xa9d9d4,0,16,0,25,2)
 cylinder(center,0xf1e4c5,0,28,0,7,26);cylinder(center,0xe8d8b9,0,41,0,16,5,20)
 ball(center,0x8cbfbf,0,46,0,5,7,5)
 bench(center,-66,20);bench(center,66,20)
 const notice=group(center,65,0,-35)
 for(const x of [-17,17])box(notice,0x806c51,x,18,0,3,36,3)
 box(notice,0xe8d9b9,0,30,0,41,25,4);sign(notice,'TODAY',0x506f5d,0xe5d7b7,35,3,38)
 const pergola=group(center,-70,0,-38)
 for(const x of [-20,20])for(const z of [-14,14])box(pergola,0xa8906c,x,16,z,4,32,4)
 for(const z of [-12,0,12])box(pergola,0xaf9872,0,32,z,50,4,4)
 bench(pergola,0,0,0xc29d79)

 // Authentic low-poly alpaca, built from geometry and animated on the path.
 const alpaca=group(scene),body=group(alpaca),cream=0xf9e9cb,hooves=0x756355
 alpaca.scale.setScalar(1.35)
 const shadow=mesh(geo('circle',()=>new T.CircleGeometry(1,24)),new T.MeshBasicMaterial({color:0x506f60,transparent:true,opacity:.25,depthWrite:false}),alpaca,0,4,0,28,19,1);shadow.rotation.x=-Math.PI/2;shadow.castShadow=false
 ball(body,cream,0,24,-3,17,17,24);ball(body,cream,0,38,12,9,19,9);ball(body,cream,0,52,16,12,10,11)
 for(const [x,y,z] of [[-12,28,-13],[12,30,-10],[-11,32,6],[12,32,4],[0,37,-13],[0,59,12],[-6,58,16],[6,58,16]])ball(body,0xffefcf,x,y,z,7.5,6.4,8)

 ball(body,0xf3d8b9,0,49,25,8,5,6)
 for(const x of [-5.5,5.5]){ball(body,cream,x,64,12,3.8,12,3.8);ball(body,0xdaa69d,x,64,15,2.2,7.5,1.8);ball(body,0x493d37,x+Math.sign(x)*2,54,23,2,2.4,2)}
 ball(body,cream,0,31,-26,8,8,8)
 const feet=[]
 for(const x of [-10,10])for(const z of [-14,12]){const g=group(body,x,7,z);box(g,cream,0,7,0,7,17,7);box(g,hooves,0,0,0,7,5,7);feet.push(g)}
 cylinder(body,0x508a7b,0,38,12,10.5,6,10.5,12);ball(body,0xdda571,0,37,21,3.5,3.2,2)
 let theme='day',season='summer',lastX=730,lastY=550,disposed=false
 const render=()=>{if(!disposed)renderer.render(scene,cam)}
 function setSky(time,s){
  if(disposed)return
  theme=time;season=s
  scene.background=new T.Color(time==='night'?0x253b50:time==='dusk'?0xc3b5b4:0xcee2d8)
  hemi.color.set(time==='night'?0x9db9df:time==='dusk'?0xffc6a8:0xfff5e5)
  hemi.intensity=time==='night'?1.0:time==='dusk'?1.38:1.6
  light.color.set(time==='night'?0xb3ccec:time==='dusk'?0xffb68f:0xffe2b7);light.intensity=time==='night'?1.35:time==='dusk'?2.3:2.6
  renderer.toneMappingExposure=time==='night'?1.08:1.16
  grassTint.color.set(s==='winter'?0xc2d2b5:s==='autumn'?0xb6b17a:s==='spring'?0x9fbc8c:0x93b186)
  for(const {leaves,style} of trees)leaves.color.set(style==='pink'?s==='winter'?0xd4c2c4:0xdba8ac:s==='autumn'?0xc49464:s==='winter'?0x9aac9f:style==='cone'?0x60947d:0x79a47c)
  for(const w of windows){w.emissive?.set(time==='night'?0xe2a768:0x9ecec5);w.emissiveIntensity=time==='night'?.72:time==='dusk'?.24:.04}
  bay.material.color.set(time==='night'?0x426782:0x75b4b9)
  renderer.shadowMap.needsUpdate=true;render()
 }
 function move(x,y,facing,moving=false){
  if(disposed)return
  const p=ground(x,y),dx=x-lastX,dy=(y-lastY)*scaleZ;alpaca.position.copy(p)
  if(Math.hypot(dx,dy)>.1)alpaca.rotation.y=Math.atan2(dx,dy)
  else if(!moving&&x===lastX&&y===lastY&&facing!==undefined&&alpaca.rotation.y===0)alpaca.rotation.y=facing>0?.75:-.75
  const t=performance.now()*.012
  body.position.y=moving?Math.abs(Math.sin(t))*4:0
  feet.forEach((f,i)=>f.rotation.x=moving?Math.sin(t+i*Math.PI/2)*.3:0)
  lastX=x;lastY=y;render()
 }
 setSky('day','summer');move(730,550,1)
 return {move,setSky,dispose(){
  disposed=true
  const all=new Set()
  scene.traverse(o=>{if(o.isMesh){all.add(o.geometry);all.add(o.material);if(o.material.map)all.add(o.material.map)}})
  for(const item of all)item?.dispose?.()
  renderer.dispose();renderer.domElement.remove()
 }}
}
