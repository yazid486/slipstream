// Slipstream game logic (readable copy). Needs three.js r128 + GLTFLoader, and the GLB data, which Slipstream.html already includes.

const GLB="<base64 .glb data embedded in Slipstream.html>";
const GLB2="<base64 .glb data embedded in Slipstream.html>";
const GLB3="<base64 .glb data embedded in Slipstream.html>";
const GLB4="<base64 .glb data embedded in Slipstream.html>";
const $=id=>document.getElementById(id);
const R=new THREE.WebGLRenderer({antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=THREE.sRGBEncoding;
document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x070714);S.fog=new THREE.Fog(new THREE.Color(0x070714).convertSRGBToLinear(),60,230);
const C=new THREE.PerspectiveCamera(65,1,.1,400);
function resize(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.fov=innerWidth<innerHeight?78:65;C.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

S.add(new THREE.HemisphereLight(0x8d9bff,0x2a1030,1.1));
const sun=new THREE.DirectionalLight(0xffa860,1.6);sun.position.set(-6,8,6);S.add(sun);
const fill=new THREE.DirectionalLight(0x6f86ff,.7);fill.position.set(6,-3,4);S.add(fill);

// ship
const ship=new THREE.Group(),pivot=new THREE.Group();ship.add(pivot);S.add(ship);
const glow=new THREE.Mesh(new THREE.SphereGeometry(.16,12,12),new THREE.MeshBasicMaterial({color:0xff9a4a,transparent:true,opacity:.92}));
glow.position.set(-.44,.06,1.72);ship.add(glow);
const glow2=new THREE.Mesh(glow.geometry,glow.material);glow2.position.set(.44,.06,1.72);ship.add(glow2);
const eng=new THREE.PointLight(0xff8a3d,2,9);eng.position.set(0,.1,2.1);ship.add(eng);
// paint schemes: body colour, light-line colour (glow) and engine-flame colour (core)
const SKINS=[
{n:'Factory',body:'#2c2c3a',glow:'#ff8a1a',core:'#ff9d3d'},
 {n:'Grid',body:'#2f6192',glow:'#19e6ff',core:'#5ff0ff'},
 {n:'Teal & Amber',body:'#1f7f80',glow:'#ffb02e',core:'#ffcf6a'},
 {n:'Toxic',body:'#3f6232',glow:'#b6ff2e',core:'#d4ff5e'},
 {n:'Crimson',body:'#8a2436',glow:'#ffe6d8',core:'#ff8a5a'},
 {n:'Arctic',body:'#c4d2e6',glow:'#2f7dff',core:'#4a95ff'},
 {n:'Royal',body:'#2447d6',glow:'#ffbf1f',core:'#ffa000'},
 {n:'Ultraviolet',body:'#6a2bd9',glow:'#b6f23a',core:'#9be000'},
 {n:'Racer',body:'#dfe3ea',glow:'#ff2e3e',core:'#ff6a4a'},
 {n:'Ivory Gold',body:'#e6dfc9',glow:'#d99a12',core:'#ffcf5a'},
 {n:'Mint',body:'#dcebe5',glow:'#10c79a',core:'#5be8c0'},
 {n:'Ghost',body:'#e4e6ec',glow:'#2b2b3d',core:'#7b7b92'},
 {n:'Black & Red',body:'#17171d',glow:'#ff1f2e',core:'#ff4a36'},
 {n:'Black & Blue',body:'#17171d',glow:'#1f6bff',core:'#3d8bff'},
 {n:'Red Gold',body:'#a50112',glow:'#9f7940',core:'#9f7940'},
 {n:'Sunset',body:'#3a1f5c',glow:'#ff5e7a',core:'#ff9a5a'},
 {n:'Hot Pink',body:'#e0218a',glow:'#7ffcff',core:'#8ff6ff'},
 {n:'Emerald',body:'#0f7a4a',glow:'#ffd75e',core:'#ffc23d'},
 {n:'Sky',body:'#4fb3f6',glow:'#ffffff',core:'#bfe6ff'},
 {n:'Tangerine',body:'#e8650f',glow:'#1a2a6c',core:'#4d7cff'},
 {n:'Bumblebee',body:'#f2c200',glow:'#15151a',core:'#ffdb3d'},
 {n:'Gunmetal',body:'#4a515c',glow:'#3dffb0',core:'#6dffc6'},
 {n:'Copper',body:'#a85a32',glow:'#3fe0d0',core:'#7af0e4'},
 {n:'Midnight',body:'#131c4a',glow:'#c04dff',core:'#d27aff'},
 {n:'Lavender',body:'#b9a6ea',glow:'#ff4fa3',core:'#ff86c0'},
 {n:'Black & Gold',body:'#17171d',glow:'#ffc21a',core:'#ffcf4a'},
 {n:'Black & Green',body:'#17171d',glow:'#22ff66',core:'#5cff8f'}];
// jets: each has its own model transform, material roles, engine-glow spots and hitbox half-width
const JETS=[
 {n:'Light Jet',glb:GLB,roles:{black:'body',tron:'glow'},off:[-16,-50,-1.4],rot:Math.PI/2,scale:7/2228,hw:3.3,home:1,gs:1,
  black:c=>Math.abs(c.x)>.32&&Math.abs(c.x)<.82,
  glows:[[-.44,.06,1.72],[.44,.06,1.72]],eng:[0,.1,2.1],
  prep(m,mats){m.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;
    if(n==='tron')o.material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});   // light-lines: unlit, so the colour is exact
    else{o.material.metalness=.45;o.material.roughness=.2;o.material.side=THREE.DoubleSide}
    o.material.name=n;mats[n]=o.material})}},
 {n:'F3600',glb:GLB2,roles:{Livery:'body',Lights:'glow',AGSystems_Translucents:'glow'},off:[0,-110,7],rot:Math.PI,scale:6/1357,hw:1.25,home:1.1,gs:.55,
  glows:[[-.5,-.31,2.83],[.5,-.31,2.83]],eng:[0,-.23,3.35],
  prep(m,mats){m.traverse(o=>{if(!o.isMesh)return;
    if(/Shadow|Weapon_(Missile|Rockets|Mines|Turbo)|RocketsFrame/.test(o.name)){o.visible=false;return}   // hanging weapon pods + the black shadow plane
    const n=o.material.name;
    if(n==='Livery'){o.material.map=null;o.material.needsUpdate=true}                                    // flat paint, so the skin colour is exact
    else if(n==='Lights')o.material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
    else if(n==='AGSystems_Translucents')o.material=new THREE.MeshBasicMaterial({transparent:true,opacity:.75,side:THREE.DoubleSide});
    o.material.name=n;if(n in this.roles)mats[n]=o.material})}},
 {n:'Trident',glb:GLB3,roles:{black:'body','tron.001':'body',tron:'glow','Material.001':'glow'},off:[15,-4,0],rot:Math.PI/2,scale:7.6/398,hw:3.55,home:.95,gs:1,
  black:(c,s)=>(Math.abs(c.x)>.7&&Math.abs(c.x)<1.05&&s.z>2)||(c.z>-1.55&&c.z<-.8&&s.z<.8&&s.x>.5)||(c.z>1&&s.x>1),
  glows:[[-.86,.05,1.9],[.86,.05,1.9]],eng:[0,.05,2.5],
  prep(m,mats){const sh={};m.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;
    if(n==='tron')o.material=sh.tron||(sh.tron=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));                 // light-lines: unlit, exact colour
    else if(n==='Material.001')o.material=sh.cp||(sh.cp=new THREE.MeshStandardMaterial({transparent:true,opacity:.6,metalness:.5,roughness:.2,side:THREE.DoubleSide}));   // canopy glass, tinted by the skin
    else{o.material.metalness=.45;o.material.roughness=.2;o.material.side=THREE.DoubleSide}
    o.material.name=n;if(n in this.roles)mats[n]=o.material})}}];
const J=JETS.map(()=>({pivot:null,mats:{}}));let skinIdx=0,jetIdx=0,hw=3.3;
try{jetIdx=Math.min(+localStorage.getItem('slip_jet')||0,JETS.length-1)}catch(e){}
try{skinIdx=Math.min(+localStorage.getItem('slip_skin')||0,SKINS.length-1)}catch(e){}
function skin(i){skinIdx=i;const s=SKINS[i];
 JETS.forEach((jd,k)=>{const mt=J[k].mats;for(const n in mt)mt[n].color.set(s[jd.roles[n]]||'#ffffff').convertSRGBToLinear()});   // hex is sRGB; r128 wants linear
 glow.material.color.set(s.core||s.glow).convertSRGBToLinear();eng.color.set(s.core||s.glow).convertSRGBToLinear();
 [...$('sw').children].forEach((b,n)=>b.classList.toggle('on',n===i));$('skn').textContent=s.n;tint(s);try{localStorage.setItem('slip_skin',i)}catch(e){}}
SKINS.forEach((s,n)=>{const b=document.createElement('button');b.style.background='linear-gradient(135deg,'+s.body+' 50%,'+s.glow+' 50%)';b.setAttribute('aria-label',s.n);b.onclick=()=>{skin(n);b.blur()};$('sw').appendChild(b)});
skin(skinIdx);
function tint(s){const c=s.core||s.glow,r=document.documentElement.style;r.setProperty('--acc',c);r.setProperty('--hot',c)}
function ready(){$('play').disabled=false;$('play').textContent='Play'}
// permanent black areas: whole hull panels that stay black under every colour scheme
const fixedBlack=new THREE.MeshStandardMaterial({color:0x020203,roughness:.45,metalness:.3,side:THREE.DoubleSide});
function blackOut(pv,test){pv.updateMatrixWorld(true);const list=[];pv.traverse(o=>{if(o.isMesh&&o.material.name==='black')list.push(o)});
  list.forEach(o=>{const g=o.geometry,p=g.attributes.position,I=Array.from(g.index?g.index.array:Array(p.count).keys()),seen=new Map(),pts=[],par=[];
    const find=i=>{while(par[i]!==i)i=par[i]=par[par[i]];return i};
    const id=I.map(i=>{const v=new THREE.Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld),k=v.toArray().map(n=>n.toFixed(3)).join();
      if(!seen.has(k)){seen.set(k,pts.length);par.push(pts.length);pts.push(v)}return seen.get(k)});
    for(let t=0;t<id.length;t+=3){par[find(id[t+1])]=find(id[t]);par[find(id[t+2])]=find(id[t])}
    const box=new Map();pts.forEach((v,i)=>{const r=find(i);if(!box.has(r))box.set(r,new THREE.Box3());box.get(r).expandByPoint(v)});
    const dark=new Map();box.forEach((b,r)=>dark.set(r,test(b.getCenter(new THREE.Vector3()),b.getSize(new THREE.Vector3()))));
    const keep=[],blk=[];for(let t=0;t<I.length;t+=3)(dark.get(find(id[t]))?blk:keep).push(I[t],I[t+1],I[t+2]);
    g.setIndex(keep);const g2=g.clone();g2.setIndex(blk);o.add(new THREE.Mesh(g2,fixedBlack))})}
function loadJet(k){const jd=JETS[k],st=J[k];return new Promise(res=>{try{
  const bin=atob(jd.glb.split(',')[1]),buf=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
  new THREE.GLTFLoader().parse(buf.buffer,'',g=>{
    const m=g.scene;jd.prep(m,st.mats);
    m.position.set(...jd.off);                       // recentre on the fuselage (model units)
    const pv=new THREE.Group();pv.add(m);pv.rotation.y=jd.rot;pv.scale.setScalar(jd.scale);pv.visible=false;if(jd.black)blackOut(pv,jd.black);ship.add(pv);st.pivot=pv;
    skin(skinIdx);refreshJet();res(true)
  },e=>{console.error(e);res(false)})}catch(e){console.error(e);res(false)}})}
function refreshJet(){const jd=JETS[jetIdx];
  J.forEach((st,k)=>{if(st.pivot)st.pivot.visible=k===jetIdx});
  glow.position.set(...jd.glows[0]);glow2.position.set(...jd.glows[1]);eng.position.set(...jd.eng);hw=jd.hw;
  [...$('jt').children].forEach((b,n)=>b.classList.toggle('on',n===jetIdx));
  if(J[jetIdx].pivot)ready();else{$('play').disabled=true;$('play').textContent='Loading jet…'}}
JETS.forEach((jd,k)=>{const b=document.createElement('button');b.textContent=jd.n;b.onclick=()=>{jetIdx=k;try{localStorage.setItem('slip_jet',k)}catch(e){};refreshJet();b.blur()};$('jt').appendChild(b)});
refreshJet();
loadJet(jetIdx).then(()=>JETS.reduce((p,_,k)=>k===jetIdx?p:p.then(()=>loadJet(k)),Promise.resolve())).then(()=>{if(!J.some(x=>x.pivot))fallback()});
function fallback(){const c=new THREE.Mesh(new THREE.ConeGeometry(.6,3.4,5),new THREE.MeshStandardMaterial({color:0xcfd6ff}));c.rotation.x=-Math.PI/2;pivot.add(c);ready()}

// stars
const N=1400,sp=new Float32Array(N*3);
for(let i=0;i<N;i++){sp[i*3]=(Math.random()-.5)*160;sp[i*3+1]=(Math.random()-.5)*100;sp[i*3+2]=-Math.random()*300+20}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
S.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xcfd6ff,size:1.6,sizeAttenuation:false,fog:false})));

// obstacles
const rockGeo=new THREE.IcosahedronGeometry(1,1);
{const p=rockGeo.attributes.position,seen={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join();if(!seen[k])seen[k]=.72+Math.random()*.5;const s=seen[k];p.setXYZ(i,p.getX(i)*s,p.getY(i)*s,p.getZ(i)*s)}rockGeo.computeVertexNormals()}
const rocks=[],X=20,Y=11;
const rockMats=Array.from({length:6},()=>new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(.02+Math.random()*.08,.25+Math.random()*.2,.22+Math.random()*.14),flatShading:true,roughness:.9,metalness:0}));
function add(o,kind,u){o.userData=Object.assign({kind},u);S.add(o);rocks.push(o)}
function spawn(x,y,r,z){
  const m=new THREE.Mesh(rockGeo,rockMats[Math.random()*6|0]);
  m.scale.set(r*(.8+Math.random()*.4),r*(.8+Math.random()*.4),r*(.8+Math.random()*.4));
  m.position.set(x,y,z);m.rotation.set(Math.random()*6,Math.random()*6,0);
  add(m,'rock',{r:r*.92,spin:new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5)})}
const glowMat=new THREE.MeshBasicMaterial({color:new THREE.Color(0xff8a3d).convertSRGBToLinear()});
// enemy drones: weave toward you faster than the rocks; 2 hits to kill, +40 m each
// drone model: "Red Lynx" by DIP (CC BY 4.0), merged into two meshes and repainted white and grey
const DRM={/* merged drone mesh data (white and grey parts), embedded in Slipstream.html */};
function drGeo(d){const buf=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer,geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(new Int16Array(buf(d[0]))).map(v=>v*4.8829615e-05),3));
  geo.setIndex(new THREE.BufferAttribute(new Uint16Array(buf(d[1])),1));return geo}
const drPaint=hex=>{const c=new THREE.Color(hex).convertSRGBToLinear();return new THREE.MeshStandardMaterial({color:c,emissive:c.clone().multiplyScalar(.18),roughness:.55,metalness:.15,flatShading:true,side:THREE.DoubleSide})};
const drW=drGeo(DRM.w),drG=drGeo(DRM.g),drWhite=drPaint('#eef0f3'),drGrey=drPaint('#767b84');
const drEye=new THREE.SphereGeometry(.13,10,8),drEyeMat=new THREE.MeshBasicMaterial({color:new THREE.Color(0xff3347).convertSRGBToLinear()});
function drone(x,y,z,amp,ay){if(peace||rocks.reduce((n,q)=>n+(q.userData.kind==='drone'?1:0),0)>=5+Math.round(hardK()*2))return;const g=new THREE.Group(),hull=new THREE.Group();hull.add(new THREE.Mesh(drW,drWhite),new THREE.Mesh(drG,drGrey));
  hull.rotation.x=.22;g.add(hull);   // nose dipped a little, so the wings show from the chase camera
  const eye=new THREE.Mesh(drEye,drEyeMat);eye.position.set(0,-.06,1.5);hull.add(eye);   // red nose light: swells just before it fires
  g.position.set(x,y,z);g.scale.setScalar(1.6);   // bigger drones
  add(g,'drone',{r:1.9,hp:2,eye,cd:2,bx:x,by:y,amp,ay,f:1.3,ph:Math.random()*6.28,vz:16})}
// bulkheads: full-width slabs with a 5-unit-high slot
const slabMat=new THREE.MeshStandardMaterial({color:0x252340,roughness:.7,metalness:.3,flatShading:true});
function slab(y1,y2,z,e){const h=y2-y1,g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(70,h,2),slabMat));const s=new THREE.Mesh(new THREE.BoxGeometry(70,.3,2.1),glowMat);s.position.y=e*h/2;g.add(s);g.position.set(0,(y1+y2)/2,z);add(g,'slab',{y1,y2,r:1.3})}
function slot(gy,z){slab(gy+6.5,gy+22,z,-1);slab(gy-22,gy-6.5,z,1)}   // 13-unit opening (was 8)
function collide(o){
  const u=o.userData,s=ship.position,dz=o.position.z-s.z,rx=o.position.x-s.x;
  if(Math.abs(dz)>u.r+1.4)return false;
  if(u.kind==='slab')return Math.abs(dz)<1.3&&s.y+.5>u.y1&&s.y-.5<u.y2;
  const px=Math.max(-hw,Math.min(hw,rx)),w=.18+.42*(1-Math.abs(px)/hw);   // wing-shaped hitbox
  return Math.hypot(rx-px,o.position.y-s.y,dz)<u.r*.9+w}
let slotRun=0;const ebolts=[],ebGeo=new THREE.BoxGeometry(.2,.2,1.6),ebMat=new THREE.MeshBasicMaterial({color:new THREE.Color(0xff3347).convertSRGBToLinear(),fog:false});
// drone shots: aimed at the jet, 62 u/s, cost half a hull pip
function ebFire(o){const m=new THREE.Mesh(ebGeo,ebMat),d=new THREE.Vector3(ship.position.x-o.position.x,ship.position.y-o.position.y,-o.position.z).normalize();m.position.copy(o.position);m.lookAt(m.position.clone().add(d));S.add(m);ebolts.push({m,v:d.multiplyScalar(42*(1+.2*hardK()))})}
function stepEb(dt){for(let i=ebolts.length-1;i>=0;i--){const b=ebolts[i],p=b.m.position;p.addScaledVector(b.v,dt);let dead=p.z>2.5;
  if(!dead&&inv<=0&&!hyper&&p.z>-1.2&&Math.abs(p.x-ship.position.x)<hw*.65&&Math.abs(p.y-ship.position.y)<1){burst(p,5);hit(null,.5,.7);dead=true}
  if(dead){S.remove(b.m);ebolts.splice(i,1)}}}
// aim assist: the nearest drone within ~9 degrees of straight ahead gets locked; bolts curve onto it
function aimTarget(){let best=null,bs=1e9;const s=ship.position;
  for(const o of rocks){if(o.userData.kind!=='drone')continue;const dz=s.z-2.2-o.position.z;if(dz<4||dz>150)continue;
    const m=Math.hypot(o.position.x-s.x,o.position.y-s.y)/dz;if(m<.16+1.2/dz&&dz<bs){bs=dz;best=o}}
  return best}
const xh=$('xh'),xv=new THREE.Vector3();let rx=0,ry=0;
function reticle(){const on=state==='play'&&!peace;xh.classList.toggle('hide',!on);if(!on)return;
  const o=aimTarget();if(o)xv.copy(o.position);else xv.set(ship.position.x,ship.position.y+.05,-60);
  xv.project(C);rx+=((xv.x+1)/2*innerWidth-rx)*.45;ry+=((1-xv.y)/2*innerHeight-ry)*.45;
  xh.style.transform='translate('+rx+'px,'+ry+'px)';xh.classList.toggle('lock',!!o)}
// game mode: enemies on (default) or off (no drones, guns disabled)
let peace=false;try{peace=localStorage.getItem('slip_mode')==='peace'}catch(e){}
function setMode(p){peace=p;try{localStorage.setItem('slip_mode',p?'peace':'war')}catch(e){}[...$('md').children].forEach((b,n)=>b.classList.toggle('on',(n===1)===p));document.body.classList.toggle('peace',p)}
['Enemies','No enemies'].forEach((t,n)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{setMode(n===1);b.blur()};$('md').appendChild(b)});setMode(peace);
// after 10,000 m the game gets a bit harder, easing in over the next 2,000 m
function hardK(){return Math.max(0,Math.min((dist-10000)/2000,1))}
function wave(z){
  const pool=dist<120?['field','drones']:dist<400?['field','drones','slot','ring']:['field','drones','slot','ring','swarm',...(dist>=10000?['drones','swarm']:[])];
  const pl=peace?pool.filter(k=>k!=='drones'&&k!=='swarm'):pool.filter(k=>k!=='ring'||Math.random()<.4);let type=pl[Math.random()*pl.length|0];const rnd=a=>(Math.random()*2-1)*a;
  if(type==='slot'&&slotRun>=3)type='field';if(type!=='slot')slotRun=0;   // never more than 3 bulkheads in a row
  if(type==='field'){let cx=rnd(12);for(let i=0;i<4;i++){cx=Math.max(-13,Math.min(13,cx+rnd(8)));for(let k=0;k<(peace?5:3)+(dist>=10000?1:0);k++){const r=1+Math.random()*1.6,s=Math.random()<.5?-1:1;spawn(cx+s*(9+r+Math.random()*11),rnd(11),r,z-i*14-k*3)}}return 50}
  if(type==='drones'){const n=3+(Math.random()*3|0),cx=Math.max(-X+8,Math.min(X-8,rnd(10))),cy=rnd(3);   // V formation
    for(let i=0;i<n;i++){const t=i-(n-1)/2;drone(Math.max(-X,Math.min(X,cx+t*5.5)),cy+Math.abs(t)*1.6,z-Math.abs(t)*6,0,0)}return 14}
  if(type==='swarm'){const cx=rnd(6);   // weaving line
    for(let i=0;i<4;i++)drone(Math.max(-X+5,Math.min(X-5,cx+(i-1.5)*7)),rnd(4),z-i*9,5,3);return 30}
  if(type==='slot'){const n=Math.min(1+(Math.random()*3|0),3-slotRun);let gy=rnd(6);for(let i=0;i<n;i++){slot(gy,z-i*46);gy=Math.max(-7,Math.min(7,gy+rnd(7)))}slotRun+=n;return (n-1)*46+12}
  const gx=rnd(9),gy=rnd(5);   // ring: rock wall with a wide oval opening
  for(let x=-23.8;x<=23.8;x+=3.4)for(let y=-13.6;y<=13.6;y+=3.4){const dx=(x-gx)/9.5,dy=(y-gy)/5.5;if(dx*dx+dy*dy>1)spawn(x+rnd(.3),y+rnd(.3),1.7,z)}
  return 0}

// state
let shotCd=0,firing=false;
const MAXHULL=5;let paused=false,gt=0,state='home',dist=0,speed=0,hull=MAXHULL,inv=0,shake=0,tx=0,ty=0,spawnAt=0,best=0;
try{best=+localStorage.getItem('slip_best')||0}catch(e){}
function updateBest(){$('best').textContent=best?'Best run: '+best+' m':'No flights logged yet.'}
function goHome(){endHyper();clearPickups();clearShots();rocks.forEach(r=>S.remove(r));rocks.length=0;paused=false;$('pz').classList.add('hide');state='home';ship.visible=true;$('ov').classList.add('hide');$('home').classList.remove('hide');$('hud').classList.add('hide');updateBest()}
updateBest();
const keys={};let kb=false;
function setPause(v){if(state!=='play'||paused===v)return;paused=v;$('pz').classList.toggle('hide',!v);$('pause').blur()}
addEventListener('keydown',e=>{keys[e.code]=1;
  if(e.code==='Space'){e.preventDefault();const a=document.activeElement;if(a&&a!==document.body)a.blur();   // stop a focused button also 'clicking' on Space
    return}   // Space = fire (held), handled in the frame loop
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat&&state==='play')setPause(!paused);return}
  kb=true;if(e.code==='Enter'&&!e.repeat&&state!=='play'&&!$('play').disabled)start()});
addEventListener('keyup',e=>{keys[e.code]=0;if(e.code==='Space')e.preventDefault()});
$('pause').onclick=()=>setPause(true);$('rs').onclick=()=>setPause(false);$('pzh').onclick=goHome;
const fb=$('fire');fb.addEventListener('pointerdown',e=>{firing=true;e.preventDefault()});['pointerup','pointercancel','pointerleave'].forEach(t=>fb.addEventListener(t,()=>{firing=false}));fb.addEventListener('pointermove',e=>e.stopPropagation());   // on-screen FIRE button (touch)
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!(e.target.closest&&e.target.closest('button')))firing=true});
addEventListener('pointerup',e=>{if(e.pointerType==='mouse')firing=false});
addEventListener('blur',()=>{firing=false;keys.Space=0});
$('pause').addEventListener('pointermove',e=>e.stopPropagation());   // touching the button must not steer the ship
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!e.buttons&&state!=='play'&&false)return;kb=false;tx=((e.clientX/innerWidth)*2-1)*X;ty=-((e.clientY/innerHeight)*2-1)*Y*1.1});
$('go').onclick=start;$('play').onclick=start;$('hm').onclick=goHome;$('how').onclick=()=>$('help').classList.toggle('hide');
// secret: Konami code (up up down down left right left right B A) = 500 m of hyperdrive. You glow and smash through everything.
let hyper=0,hyperEnd=0,hyM=1,kSeq=[];const KONAMI=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','KeyB','KeyA'];
const hyTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const hyHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:hyTex,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,fog:false})),hyLight=new THREE.PointLight(0xffffff,0,30);
hyHalo.visible=false;ship.add(hyHalo);ship.add(hyLight);
const hyEl=document.createElement('div');hyEl.style.cssText='position:fixed;top:66px;left:50%;transform:translateX(-50%);padding:7px 14px;border-radius:99px;font:700 12px/1 Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#fff;background:rgba(0,0,0,.35);border:1px solid currentColor;z-index:6;pointer-events:none;display:none;white-space:nowrap';document.body.appendChild(hyEl);
function startHyper(){hyper=1;hyperEnd=dist+500;const c=new THREE.Color(SKINS[skinIdx].glow);hyHalo.material.color.copy(c.clone().convertSRGBToLinear());hyLight.color.copy(c);hyHalo.visible=true;hyEl.style.color='#'+c.getHexString();hyEl.style.boxShadow='0 0 14px currentColor';hyEl.style.display='block'}
function endHyper(){hyper=0;hyHalo.visible=false;hyLight.intensity=0;hyEl.style.display='none'}
function hyperHit(r,pz0){   // swept test: at 5x speed a rock can cross the jet's z between two frames
  const z=r.position.z,sz=ship.position.z,pad=r.userData.r+1.4;if(Math.min(pz0,z)-pad>sz||Math.max(pz0,z)+pad<sz)return false;
  r.position.z=sz;const h=collide(r);r.position.z=z;return h}
function smash(r,i){burst(r.position,14);S.remove(r);rocks.splice(i,1);shake=Math.max(shake,.25)}
function stepHyper(dt){const bf=innerWidth<innerHeight?78:65;C.fov+=((bf+(hyper?22:0))-C.fov)*Math.min(1,dt*6);C.updateProjectionMatrix();
  if(!hyper)return;const pu=.5+.5*Math.sin(gt*14);
  hyEl.textContent='Hyperdrive \u00b7 '+Math.ceil(Math.max(0,hyperEnd-dist))+' m';
  hyHalo.material.opacity=.55+.3*pu;hyHalo.scale.set(hw*(3.1+.4*pu),hw*(2.1+.3*pu),1);hyLight.intensity=3+2*pu;
  inv=Math.max(inv,.05);shake=Math.max(shake,.06);if(dist>=hyperEnd)endHyper()}
addEventListener('keydown',e=>{if(e.repeat)return;kSeq.push(e.code);if(kSeq.length>10)kSeq.shift();
  if(kSeq.length===10&&kSeq.every((k,i)=>k===KONAMI[i])){kSeq=[];if(state==='play'&&!paused&&!hyper)startHyper()}});
function start(){
  endHyper();hyM=1;kSeq=[];clearPickups();clearShots();shotCd=0;paused=false;$('pz').classList.add('hide');rocks.forEach(r=>S.remove(r));rocks.length=0;
  dist=0;speed=42;hull=MAXHULL;inv=0;pickT=500;slotRun=0;spawnAt=-60;tx=ty=0;ship.position.set(0,0,0);ship.rotation.set(0,0,0);ship.scale.setScalar(1);ship.visible=true;state='play';$('ov').classList.add('hide');$('home').classList.add('hide');$('hud').classList.remove('hide');pips()}
function pips(){[...$('hull').children].forEach((p,i)=>p.className=hull>=i+1?'':hull>=i+.5?'half':'off')}
function hit(r,dmg,iv){
  if(r&&(r.userData.kind==='rock'||r.userData.kind==='drone')){S.remove(r);rocks.splice(rocks.indexOf(r),1)}hull-=dmg||1;pips();inv=iv||1.6;shake=dmg?.35:.6;$('flash').style.opacity=.45;setTimeout(()=>$('flash').style.opacity=0,60);
  if(hull<=0){state='over';clearShots();const d=Math.floor(dist);if(d>best){best=d;try{localStorage.setItem('slip_best',d)}catch(e){}}
    $('t').textContent='Hull breached';$('msg').textContent='You flew '+d+' m. Best run: '+best+' m.';updateBest();$('ov').classList.remove('hide')}}

// muzzle flash: "animation of fire shoot (flame VFX)" by space88engineer (CC BY 4.0), tinted with the skin's secondary (glow) colour
const FL={tpl:null,clip:null,mats:[],pool:[],act:[],cb:[],cp:[],ts:1.7},flGeo=new THREE.SphereGeometry(.5,14,10),flMat=new THREE.MeshBasicMaterial({transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,fog:false});
function flStatus(t){try{const c=$('credit');if(c)c.insertAdjacentHTML('beforeend',' <span>· '+t+'</span>')}catch(e){}}
(function(){try{const bin=atob(GLB4.split(',')[1]),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
  new THREE.GLTFLoader().parse(buf.buffer,'',g=>{const seen=new Map();
    g.scene.traverse(o=>{if(!o.isMesh)return;const om=o.material;if(om.name==='material_5'){o.visible=false;return}   // drop the dark reference plane
      let nm=seen.get(om);if(!nm){nm=new THREE.MeshBasicMaterial({map:om.map,transparent:true,opacity:om.opacity,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,side:THREE.DoubleSide,fog:false});seen.set(om,nm);FL.mats.push(nm)}
      o.material=nm;o.frustumCulled=false;o.renderOrder=20});
    FL.tpl=g.scene;FL.clip=g.animations[0];if(!FL.clip)console.warn('flame: no animation clip found');flStatus(FL.clip?'flame VFX loaded':'flame VFX: no animation found')},e=>{console.error('flame model failed to load',e);flStatus('flame VFX failed to load')})}catch(e){console.error('flame model failed',e);flStatus('flame VFX failed: '+e.message)}})();
function flash(sx){
  const c=new THREE.Color(SKINS[skinIdx].glow).convertSRGBToLinear().multiplyScalar(1.7);FL.mats.forEach(m=>m.color.copy(c));flMat.color.copy(c);
  const x=sx*hw*.2,core=FL.cp.pop()||(()=>{const m=new THREE.Mesh(flGeo,flMat);m.renderOrder=21;m.frustumCulled=false;ship.add(m);return m})();   // quick muzzle burst (works even without the model)
  core.position.set(x,.05,-2.3);core.userData.t=0;core.scale.setScalar(.3);core.visible=true;FL.cb.push(core);
  if(!FL.tpl||!FL.clip)return;
  let f=FL.pool.pop();
  if(!f){const holder=new THREE.Group(),inner=FL.tpl.clone(true),mixer=new THREE.AnimationMixer(inner);mixer.timeScale=FL.ts;
    holder.rotation.y=Math.PI/2;holder.scale.setScalar(5);holder.add(inner);   // model flame points +X; the jet flies down -Z
    f={holder,mixer,act:mixer.clipAction(FL.clip),t:0};f.act.setLoop(THREE.LoopOnce);f.act.clampWhenFinished=true;ship.add(holder)}
  f.holder.position.set(x,.05,-2);f.holder.visible=true;f.t=0;f.act.reset().play();FL.act.push(f)}
function stepFlash(dt){
  for(let i=FL.act.length-1;i>=0;i--){const f=FL.act[i];f.mixer.update(dt);f.t+=dt;
    if(f.t>=FL.clip.duration/FL.ts+.02){f.holder.visible=false;f.act.stop();FL.act.splice(i,1);FL.pool.push(f)}}
  for(let i=FL.cb.length-1;i>=0;i--){const m=FL.cb[i];m.userData.t+=dt;const k=m.userData.t/.14;m.scale.setScalar(.18+Math.min(k,1)*.42);if(k>=1){m.visible=false;FL.cb.splice(i,1);FL.cp.push(m)}}}
function clearFlash(){FL.act.forEach(f=>{f.holder.visible=false;f.act.stop();FL.pool.push(f)});FL.act.length=0;FL.cb.forEach(m=>{m.visible=false;FL.cp.push(m)});FL.cb.length=0}

// shooting: bolts fly at 200 u/s; small rocks break in one hit, big rocks and drones take two; slabs just stop the bolt
const shots=[],fx=[];
const shotGeo=new THREE.BoxGeometry(.13,.13,1.7),shotMat=new THREE.MeshBasicMaterial({fog:false}),debGeo=new THREE.BoxGeometry(.3,.3,.3),debMat=new THREE.MeshBasicMaterial({color:0xd7a27a,fog:false});
let side=1;
function fire(){const s=SKINS[skinIdx];shotMat.color.set(s.core||s.glow).convertSRGBToLinear();side=-side;flash(side);
  const m=new THREE.Mesh(shotGeo,shotMat);m.position.set(ship.position.x+side*hw*.2,ship.position.y+.05,ship.position.z-2.2);S.add(m);
  let vx=0,vy=0;const o=aimTarget();if(o){const u=o.userData,dz=ship.position.z-2.2-o.position.z,t=Math.max(dz/(200+(u.hold?0:speed+(u.vz||0))),.02);vx=(o.position.x-m.position.x)/t;vy=(o.position.y-m.position.y)/t;m.lookAt(m.position.x+vx,m.position.y+vy,m.position.z-200)}
  shots.push({m,vx,vy})}
function burst(p,n){for(let i=0;i<n;i++){const m=new THREE.Mesh(debGeo,debMat);m.position.copy(p);S.add(m);fx.push({m,v:new THREE.Vector3((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),life:.6})}}
function stepShots(dt){
  for(let i=shots.length-1;i>=0;i--){const sh=shots[i],m=sh.m,z0=m.position.z;m.position.z-=200*dt;m.position.x+=sh.vx*dt;m.position.y+=sh.vy*dt;
    const z1=m.position.z,lo=z1-.85-speed*dt,hi=z0+.85;let dead=z1<-250;
    if(!dead)for(let j=rocks.length-1;j>=0;j--){const o=rocks[j],u=o.userData,h=u.kind==='slab'?1.1:u.r,oz=o.position.z;
      if(oz+h<lo||oz-h>hi)continue;
      const dx=m.position.x-o.position.x;let hit;
      if(u.kind==='slab')hit=m.position.y>u.y1&&m.position.y<u.y2;
      else hit=Math.hypot(dx,m.position.y-o.position.y)<u.r+.2;
      if(!hit)continue;
      dead=true;
      if(u.kind==='rock'||u.kind==='drone'){if(u.hp===undefined)u.hp=u.r>1.5?2:1;u.hp--;burst(o.position,u.hp<=0?10:3);if(u.hp<=0){if(u.kind==='drone')dist+=40;S.remove(o);rocks.splice(j,1)}}
      else burst(m.position,3);
      break}
    if(dead){S.remove(m);shots.splice(i,1)}}}
function stepFx(dt){for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;if(f.life<=0){S.remove(f.m);fx.splice(i,1);continue}
  f.m.position.x+=f.v.x*dt;f.m.position.y+=f.v.y*dt;f.m.position.z+=(f.v.z+speed)*dt;f.m.scale.setScalar(f.life/.6);f.m.rotation.x+=dt*6}}
function clearShots(){clearFlash();ebolts.forEach(b=>S.remove(b.m));ebolts.length=0;shots.forEach(b=>S.remove(b.m));shots.length=0;fx.forEach(f=>S.remove(f.m));fx.length=0}

// life power-up: a spinning green "+" that repairs one hull pip (max MAXHULL)
const pickups=[];let pickT=500;
const lpMat=new THREE.MeshBasicMaterial({color:new THREE.Color(0x3dff8a).convertSRGBToLinear(),fog:false}),lpRingMat=new THREE.MeshBasicMaterial({color:new THREE.Color(0x3dff8a).convertSRGBToLinear(),transparent:true,opacity:.55,fog:false}),
 lpBar=new THREE.BoxGeometry(1.3,.38,.38),lpBarV=new THREE.BoxGeometry(.38,1.3,.38),lpRing=new THREE.TorusGeometry(1.25,.07,8,28);
function spawnLife(){const g=new THREE.Group();g.add(new THREE.Mesh(lpBar,lpMat),new THREE.Mesh(lpBarV,lpMat),new THREE.Mesh(lpRing,lpRingMat));
  const lt=new THREE.PointLight(0x3dff8a,1.4,12);g.add(lt);
  g.position.set((Math.random()*2-1)*(X-6),(Math.random()*2-1)*(Y-2),-230);S.add(g);pickups.push(g)}
function clearPickups(){pickups.forEach(g=>S.remove(g));pickups.length=0}
function stepPickups(dt){
  if(state==='play'){pickT-=speed*dt*.5;if(pickT<=0){pickT=650+Math.random()*450;if(hull<MAXHULL&&pickups.length<1)spawnLife()}}   // every ~650-1100 m, only while hurt
  for(let i=pickups.length-1;i>=0;i--){const g=pickups[i];g.position.z+=speed*dt;g.rotation.y+=dt*3;g.scale.setScalar(1+Math.sin(gt*5)*.08);
    if(state==='play'){const s=ship.position,rx=g.position.x-s.x,px=Math.max(-hw,Math.min(hw,rx));
      if(Math.abs(g.position.z-s.z)<2.2&&Math.hypot(rx-px,g.position.y-s.y,g.position.z-s.z)<1.9){
        if(hull<MAXHULL){hull=Math.min(MAXHULL,Math.floor(hull)+1);pips()}
        burst(g.position,12);$('flash').style.background='#3dff8a';$('flash').style.opacity=.3;setTimeout(()=>{$('flash').style.opacity=0;setTimeout(()=>$('flash').style.background='',400)},80);
        S.remove(g);pickups.splice(i,1);continue}}
    if(g.position.z>14){S.remove(g);pickups.splice(i,1)}}}

const PLT={/* planet texture data URIs (jpeg/webp) embedded in Slipstream.html: smac, gas, cont, frozen, lava, lava_emis, barren + 4 cloud layers */};
// distant planets: "Various Planets" by feivelyn (CC BY 4.0, textures downsized). 1-3 at a time, drifting past in the background and never overlapping.
const PS=new THREE.Scene(),PC=new THREE.PerspectiveCamera(65,1,10,40000);
PS.add(new THREE.AmbientLight(0x8a92bc,.5));const pSun=new THREE.DirectionalLight(0xfff0da,1.7);pSun.position.set(-1,.55,.7);PS.add(pSun);
R.autoClear=false;R.setClearColor(0x070714,1);S.background=null;   // planets render first in their own scene, then the game on top
const PTex={},pTexLoader=new THREE.TextureLoader();
function ptex(n){if(!PTex[n]){const t=pTexLoader.load(PLT[n]);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;PTex[n]=t}return PTex[n]}
const PDEF=[{base:'smac',cl:[['smac_cloud',1.018]]},{base:'gas',cl:[['gas_cloud1',1.008],['gas_cloud2',1.018]]},{base:'cont',cl:[['cont_cloud',1.01]]},{base:'frozen',cl:[]},{base:'lava',emis:'lava_emis',cl:[]},{base:'barren',cl:[]}];
const pGeo=new THREE.SphereGeometry(1,64,48),PL={list:[],tau:0,last:-1e9,target:2,lastB:'',K:1.7,D:3400};
function planetMake(d,R){const g=new THREE.Group(),m={map:ptex(d.base),roughness:1,metalness:0,fog:false};
  if(d.emis){m.emissive=new THREE.Color(0xffffff);m.emissiveMap=ptex(d.emis);m.emissiveIntensity=.9}
  g.add(new THREE.Mesh(pGeo,new THREE.MeshStandardMaterial(m)));const clouds=[];
  for(const[n,r]of d.cl){const c=new THREE.Mesh(pGeo,new THREE.MeshStandardMaterial({map:ptex(n),transparent:true,depthWrite:false,roughness:1,metalness:0,fog:false}));c.scale.setScalar(r);g.add(c);clouds.push(c)}
  g.scale.setScalar(R);g.rotation.set((Math.random()-.5)*.5,Math.random()*6.28,(Math.random()-.5)*.7);PS.add(g);return{g,clouds}}
// angular gap between two planets (radians) minus their angular sizes; <0 means they would overlap on screen
function pGap(a,b){const da=Math.hypot(a.x,a.y,a.z),db=Math.hypot(b.x,b.y,b.z),dot=(a.x*b.x+a.y*b.y+a.z*b.z)/(da*db);
  return Math.acos(Math.max(-1,Math.min(1,dot)))-Math.asin(Math.min(1,a.R/da))-Math.asin(Math.min(1,b.R/db))}
function planetFits(c){for(const p of PL.list){for(let d=0;d<=PL.D+400;d+=100){
    const a={x:c.x,y:c.y,z:c.z+d,R:c.R},b={x:p.x,y:p.y,z:p.z+d,R:p.R};if(a.z>-90||b.z>-90)break;
    if(pGap(a,b)<.3)return false}}return true}   // keep at least ~17 degrees of sky between any two planets, for their whole flyby
function trySpawn(z0){const tH=Math.tan(PC.fov*Math.PI/360),tW=tH*PC.aspect;
  for(let t=0;t<30;t++){const R=200+Math.random()*220,z=z0,sgn=Math.random()<.5?-1:1,x=sgn*(.14+Math.random()*.55)*tW*-z,y=(Math.random()-.5)*1.1*tH*-z;
    if(Math.hypot(x,y)<R*1.4+40)continue;   // must pass beside the jet, never through it
    const c={x,y,z,R};if(!planetFits(c))continue;
    const opts=PDEF.filter(d=>d.base!==PL.lastB),d=opts[Math.random()*opts.length|0],o=planetMake(d,R);PL.lastB=d.base;
    Object.assign(o,c,{spin:.025+Math.random()*.04});PL.list.push(o);PL.last=PL.tau;PL.target=1+(Math.random()*3|0);return true}return false}
function stepPlanets(dt){
  PC.position.copy(C.position);PC.quaternion.copy(C.quaternion);PC.fov=C.fov;PC.aspect=C.aspect;PC.updateProjectionMatrix();
  const adv=Math.max(speed,0)*PL.K*dt;PL.tau+=adv;
  for(let i=PL.list.length-1;i>=0;i--){const p=PL.list[i];p.z+=adv;
    if(p.z>-60){PS.remove(p.g);PL.list.splice(i,1);continue}
    p.g.position.set(PC.position.x+p.x,PC.position.y+p.y,PC.position.z+p.z);p.g.rotation.y+=p.spin*dt;p.clouds.forEach((c,k)=>c.rotation.y+=(.012+k*.008)*dt)}
  if(PL.list.length===0)trySpawn(-(1800+Math.random()*1400));
  else if(PL.list.length<PL.target&&PL.tau-PL.last>1100)trySpawn(-PL.D)}
function draw(){R.clear();R.render(PS,PC);R.clearDepth();R.render(S,C)}

let last=performance.now();
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min((now-last)/1000,.05);last=now;
  if(paused){draw();return}
  const play=state==='play';
  if(play){
    gt+=dt;hyM+=((hyper?5:1)-hyM)*Math.min(1,dt*4);speed=(Math.min(42+dist*.018,115)+hardK()*18)*hyM;dist+=speed*dt*.5;
    if(kb){const k=36*dt;tx+=((keys.ArrowRight||keys.KeyD)?k:0)-((keys.ArrowLeft||keys.KeyA)?k:0);ty+=((keys.ArrowUp||keys.KeyW)?k:0)-((keys.ArrowDown||keys.KeyS)?k:0)}
    tx=Math.max(-X,Math.min(X,tx));ty=Math.max(-Y,Math.min(Y,ty));
    const px=ship.position.x,py=ship.position.y,a=1-Math.exp(-dt*7);
    ship.position.x+=(tx-px)*a;ship.position.y+=(ty-py)*a;
    ship.rotation.z+=((-(tx-px)*.35)-ship.rotation.z)*a;ship.rotation.x+=(((ty-py)*.25)-ship.rotation.x)*a;ship.rotation.y+=(((px-tx)*.08)-ship.rotation.y)*a;
    spawnAt+=speed*dt;if(spawnAt>=0){const dp=wave(-230);spawnAt=-(dp+(36+Math.random()*22)*(peace?1:1.5)*(1-Math.min(dist/9000,.4))*(1-.22*hardK()))}
    inv=Math.max(0,inv-dt);ship.visible=inv<=0||Math.floor(inv*14)%2===0;
    for(let i=rocks.length-1;i>=0;i--){const r=rocks[i];
      const u=r.userData,pz0=r.position.z;r.position.z+=speed*dt;if(u.spin){r.rotation.x+=u.spin.x*dt;r.rotation.y+=u.spin.y*dt}if(u.kind==='drone'&&!u.hold&&r.position.z>-34&&rocks.reduce((n,q)=>n+(q.userData.hold?1:0),0)<5){u.hold=1;u.ox=Math.max(-10,Math.min(10,r.position.x-ship.position.x));u.hz=-30-Math.random()*10;u.cd=2.5+Math.random()*1.5}   // up to 4 drones park ahead of the jet
      if(u.hold){const k=1-Math.exp(-dt*2.6),k2=1-Math.exp(-dt*2),zz=r.position.z-speed*dt;r.position.z=zz+(u.hz-zz)*k;r.position.x+=(Math.max(-X,Math.min(X,ship.position.x+u.ox+Math.sin(gt*.9+u.ph)*3))-r.position.x)*k2;r.position.y+=(Math.max(-Y,Math.min(Y,ship.position.y*.7+Math.sin(gt*1.1+u.ph)*2.5))-r.position.y)*k2;u.cd-=dt;u.eye.scale.setScalar(u.cd<.7?1.9:1);if(u.cd<=0){ebFire(r);u.cd=(3.5+Math.random()*1.5)*(1-.3*hardK())}}
      else{if(u.amp)r.position.x=u.bx+Math.sin(gt*u.f+u.ph)*u.amp;if(u.vz)r.position.z+=u.vz*dt;if(u.ay)r.position.y=u.by+Math.sin(gt*u.f*.8+u.ph*1.7)*u.ay}if(u.inner)u.inner.rotation.y+=dt*9;if(hyper){if(hyperHit(r,pz0)){smash(r,i);continue}}else if(inv<=0&&collide(r)){hit(r);continue}
      if(r.position.z>14){S.remove(r);rocks.splice(i,1)}}
    shotCd=Math.max(0,shotCd-dt);if(!peace&&(keys.Space||firing)&&shotCd<=0){fire();shotCd=.13}stepShots(dt);stepFx(dt);stepEb(dt);stepPickups(dt);stepFlash(dt);stepHyper(dt);
    $('sc').textContent=Math.floor(dist)+' m';$('sp').textContent=Math.round(speed*3.6);
  }else{
    if(state==='home'){const pt=innerWidth<innerHeight,k=1-Math.exp(-dt*4);ship.visible=true;ship.scale.setScalar((pt?.5:.72)*JETS[jetIdx].home);ship.position.x+=((pt?0:3.3)-ship.position.x)*k;ship.position.y+=((pt?1.5:0)+Math.sin(now/700)*.12-ship.position.y)*k;ship.rotation.y=now/2600;ship.rotation.x=.16;ship.rotation.z=Math.sin(now/1100)*.1;speed=30}
    else{ship.position.y=Math.sin(now/600)*.15;ship.rotation.z=Math.sin(now/900)*.08;speed=12}
    rocks.forEach(r=>r.position.z+=speed*dt*.2)}
  const p=sg.attributes.position;
  for(let i=0;i<N;i++){let z=p.array[i*3+2]+speed*dt*1.3;if(z>20)z-=320;p.array[i*3+2]=z}p.needsUpdate=true;
  {const gs=(.8+Math.random()*.5+speed/200)*JETS[jetIdx].gs;glow.scale.setScalar(gs);glow2.scale.setScalar(gs)}eng.intensity=1.6+Math.random()*.8;
  shake=Math.max(0,shake-dt*1.4);
  const hm=state==='home',cx=hm?0:ship.position.x*.85,cy=hm?1.4:ship.position.y*.85+2.1;
  C.position.x+=(cx-C.position.x)*(1-Math.exp(-dt*5));C.position.y+=(cy-C.position.y)*(1-Math.exp(-dt*5));C.position.z+=((hm?7.5:(innerWidth<innerHeight?14:10.5))-C.position.z)*(1-Math.exp(-dt*5));
  C.position.x+=(Math.random()-.5)*shake;C.position.y+=(Math.random()-.5)*shake;
  if(hm)C.lookAt(0,ship.position.y*.3,0);else{C.lookAt(ship.position.x*.4,ship.position.y*.4,-16);C.rotation.z+=(-Math.max(-.5,Math.min(.5,ship.rotation.z))*.2)}
  stepPlanets(dt);draw();reticle();
}
requestAnimationFrame(frame);
