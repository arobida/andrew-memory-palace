import * as THREE from './assets/three.module.js';
import { CanvasRenderer } from './canvas-renderer.js';
import { OrbitControls } from './assets/OrbitControls.js';

const $=s=>document.querySelector(s), mobile=()=>innerWidth<600;
const places=[
{id:'about',title:'@theafr',icon:'✳',x:0,z:0,y:4.9,color:'#2ef0d8',eyebrow:'THE PERSON BEHIND THE PROJECTS',heading:'A builder, at heart.',lead:'Good ideas deserve to exist in the real world.',body:`<img class="portrait" src="assets/andrew.jpg" alt="Stylized 3D portrait of Andrew Robida"><p>I’m Andrew — a solo developer, Marine veteran, and Dad. I turn tangled problems into tools people can actually use.</p><p>My work moves between the web, the cloud, and Apple’s platforms. I like small, thoughtful systems, fast interfaces, and software that earns its place in your day.</p><p>From the first sketch to the last deployment, I’m comfortable wearing a few different hats. Curiosity connects them all.</p><div class="tag-row"><span class="tag">Product engineering</span><span class="tag">Design</span><span class="tag">Automation</span></div><img src="assets/story.jpg" alt="From Glitch to Glory — Andrew’s illustrated lifestyle story"><p><a href="mailto:afrobida@gmail.com">Say hello by email</a> · <a href="assets/andrew-robida-resume.pdf" target="_blank" rel="noopener">Read my résumé</a></p>`},
{id:'projects',title:'GitHub',icon:'⌘',x:-5.6,z:-4.6,y:3.8,color:'#e58e74',eyebrow:'THINGS I’VE PUT INTO THE WORLD',heading:'Ideas, made useful.',lead:'Small tools. Real problems. A bias toward shipping.',body:`<article><span class="period">RUST · SQLITE · ON-DEVICE AI</span><h3>smcli</h3><p>Your terminal remembers commands. This remembers the context: directory, duration, exit code, and session. Keyword search meets private, on-device semantic ranking.</p><a href="https://github.com/arobida/smcli" target="_blank" rel="noopener">Explore smcli on GitHub</a></article><article><span class="period">SWIFT · APPLE KEYCHAIN</span><h3>swift-pass</h3><p>A native macOS command-line home for secrets. Organized scopes, an interactive interface, and diagnostics built around Apple’s Keychain.</p><a href="https://github.com/arobida/swift-pass" target="_blank" rel="noopener">Explore swift-pass on GitHub</a></article><article><span class="period">TYPESCRIPT · CLI + MCP</span><h3>dibs</h3><p>A shared task store for coding agents. Claim work, track blockers, and keep multiple agents coordinated through a project-local store.</p><a href="https://github.com/arobida/dibs" target="_blank" rel="noopener">Explore dibs on GitHub</a></article><article><span class="period">DENO · DEVELOPER TOOLING</span><h3>llmate</h3><p>Preparing code for an LLM shouldn’t become its own project. A CLI for turning code into useful model context, published on JSR.</p><a href="https://github.com/arobida" target="_blank" rel="noopener">Visit my GitHub</a></article>`},
{id:'career',title:'Career',icon:'▥',x:4.5,z:-5.1,y:4.4,color:'#8ba8b3',eyebrow:'EXPERIENCE THAT SHAPED MY THINKING',heading:'A winding road.<br>A steady purpose.',lead:'Different environments. The same instinct to make things work better.',body:`<article><span class="period">2023–2024 · ADZZ</span><h3>Connecting the moving parts</h3><p>Built event-driven systems across Cloudflare and AWS, joining subscriber capture, validation, geolocation, and real-time updates. Infrastructure serving more than 30 domains and 200,000 subscribers.</p></article><article><span class="period">2019–PRESENT · FREELANCE</span><h3>From friction to flow</h3><p>Performance, automation, and thoughtful front ends. Work ranges from repairing thousands of broken URLs to taking a client site’s Lighthouse performance score from 55 to 84.</p></article><article><span class="period">2017–2018 · LENDIT</span><h3>Building for the person using it</h3><p>Developed a responsive interface for a peer-to-peer rental platform and worked with the engineering team to connect the front end to its APIs.</p></article><article><span class="period">2016–2019 · KES RECRUITING</span><h3>People, systems, and better processes</h3><p>Recruited technical talent for defense and engineering roles, modernized applicant tracking, and helped bring annual recruiting-system costs below $20,000.</p></article><article><span class="period">2004–2016 · U.S. MARINE CORPS</span><h3>The foundation</h3><p>Twelve years in logistics, management, and recruiting, including two combat tours. A foundation in ownership, adaptability, and following through.</p></article><p><a href="assets/andrew-robida-resume.pdf" target="_blank" rel="noopener">Download the full résumé</a></p>`},
{id:'tools',title:'Terminal',icon:'›_',x:6.2,z:2,y:4.3,color:'#78a88b',eyebrow:'THE TOOLS BEHIND THE THINKING',heading:'Less friction.<br>More building.',lead:'The best stack is the one that helps solve the problem.',body:`<article><h3>At the edge & in the cloud</h3><p>Cloudflare Workers, Hono, AWS Lambda, and SST. Event-driven services, sensible caching, and automation that removes repetitive work.</p><div class="tag-row"><span class="tag">TypeScript</span><span class="tag">Redis</span><span class="tag">REST APIs</span></div></article><article><h3>On Apple’s platforms</h3><p>Swift and SwiftUI for experiences that feel at home on iOS and macOS. Native capabilities and on-device intelligence are especially interesting to me.</p><div class="tag-row"><span class="tag">Swift</span><span class="tag">SwiftUI</span><span class="tag">Core ML</span></div></article><article><h3>In the browser</h3><p>React, Next.js, and Astro, with performance treated as part of the experience. A fast page is a design decision as much as an engineering one.</p></article><article><h3>At the command line</h3><p>Bun, Deno, Bash, and tools I build myself. If something interrupts the flow often enough, there’s probably a useful little tool waiting to happen.</p></article>`},
{id:'family',title:'Dad',icon:'♡',x:-5.7,z:2.3,y:2.9,color:'#e5ad81',eyebrow:'THE REASON BEHIND THE REST',heading:'My favorite<br>place to be.',lead:'Husband. Dad. Here for the little moments.',body:`<img src="assets/family.jpg" alt="Illustrated moment between a father and baby"><p>Life with Yafit and our three kids — David, Ethan, and Zoe — is the center everything else circles around.</p><img src="assets/kids.jpg" alt="Two boys sitting together on a park bench"><p>Family time, new places, and the ordinary moments in between keep me grounded. Building a good life matters just as much as building good software.</p><div class="tag-row"><span class="tag">Family first</span><span class="tag">Israel</span><span class="tag">Everyday adventures</span></div>`},
{id:'hobbies',title:'Stay sharp',icon:'☀',x:.3,z:7,y:2.9,color:'#ba98b7',eyebrow:'SPACE TO RESET & STAY CURIOUS',heading:'There’s a world<br>outside the editor.',lead:'Move a little. Explore a little. Come back with better ideas.',body:`<img src="assets/adventure.jpg" alt="JUST ANDREW desk lifestyle illustration"><article><h3>Stay sharp</h3><p>Fitness is a chance to reset, build discipline, and get out of my own head. Progress has a way of carrying over into the rest of life.</p></article><article><h3>Take the scenic route</h3><p>Travel, time around the water, and a family adventure are always welcome. New surroundings tend to come with new perspectives.</p></article><img src="assets/cinema.jpg" alt="Child with popcorn enjoying a movie theater"><article><h3>Follow the curiosity</h3><p>Movies, games, good food, and a good idea to tinker with. Not every interest needs a deliverable.</p></article>`}
];

const C={
  water:'#1ec8d4', waterNight:'#0a3a48',
  sky:'#7ec8e8', skyNight:'#0d2430',
  pcb:'#0d4a38', pcbDark:'#083528',
  gold:'#e0b12a', goldLite:'#f0d060',
  sand:'#e6d4a0', grass:'#2f9b55',
  charcoal:'#1a2030', slate:'#2a3144', glass:'#3d4a62',
  neon:'#2ef0d8', neonPink:'#ff4fd8', neonLime:'#c6ff4a', neonOrange:'#ff7a3c',
  metal:'#c9d0dc', white:'#f4f7fb'
};

let active=null,lastFocus=null,scene,camera,renderer,controls,night=false,goal=null,goalZoom=1;
const labels=[],roofs=[],cutaways=[],boats=[],ripples=[],waterMeshes=[],neonMats=[];
let time=0,hemi,sun,water;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

function openPlace(id){const p=places.find(p=>p.id===id);if(!p)return;active=id;lastFocus=document.activeElement;$('#detail-content').innerHTML=`<div class="eyebrow"><span class="tiny-star">${p.icon}</span>${p.eyebrow}</div><h2 id="detail-title">${p.heading}</h2><div class="lead">${p.lead}</div>${p.body}`;$('#detail').hidden=false;$('#detail').scrollTop=0;$('#shade').hidden=false;document.body.classList.add('scene-focused');document.querySelectorAll('[data-place]').forEach(b=>b.classList.toggle('active',b.dataset.place===id));labels.forEach(l=>l.el.classList.toggle('current',l.p.id===id));if(camera){goal=new THREE.Vector3(p.x+(mobile()?0:6.0),0,p.z-(mobile()?0:6.0));goalZoom=mobile()?1.9:1.6;}history.replaceState(null,'','#'+id);if(camera)resize();$('#close').focus();}
function closePlace(){active=null;$('#detail').hidden=true;$('#shade').hidden=true;document.body.classList.remove('scene-focused');document.querySelectorAll('[data-place]').forEach(b=>b.classList.remove('active'));labels.forEach(l=>l.el.classList.remove('current'));if(camera){goal=new THREE.Vector3(0,0,0);goalZoom=1;}history.replaceState(null,'',location.pathname);if(camera)resize();lastFocus?.focus();}
document.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>openPlace(b.dataset.place));
$('#close').onclick=closePlace;$('#back-map').onclick=closePlace;$('#shade').onclick=closePlace;
$('.brand').onclick=e=>{e.preventDefault();closePlace();resetCamera();};
$('#next-place').onclick=()=>openPlace(places[(places.findIndex(p=>p.id===active)+1)%places.length].id);
$('#start').onclick=()=>openPlace('about');
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePlace();if(e.key==='Tab'&&!$('#detail').hidden){const f=[...$('#detail').querySelectorAll('button,a')],first=f[0],last=f.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});

let seed=204;function rnd(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646}
const matCache=new Map();
function material(color,extra={}){const key=color+JSON.stringify(extra);if(!matCache.has(key))matCache.set(key,new THREE.MeshStandardMaterial({color,roughness:.78,...extra}));return matCache.get(key)}
function neon(color){const m=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:night?1.4:.55,roughness:.35,metalness:.2});neonMats.push(m);return m}
function mesh(geo,color,parent,x=0,y=0,z=0,extra={}){const m=new THREE.Mesh(geo,typeof color==='string'?material(color,extra):color);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function box(parent,x,y,z,w,h,d,color){return mesh(new THREE.BoxGeometry(w,h,d),color,parent,x,y,z)}
function cyl(parent,x,y,z,rt,rb,h,color,segments=24){return mesh(new THREE.CylinderGeometry(rt,rb,h,segments),color,parent,x,y,z)}
function sphere(parent,x,y,z,r,color,sx=1,sy=1,sz=1){const m=mesh(new THREE.SphereGeometry(r,12,8),color,parent,x,y,z);m.scale.set(sx,sy,sz);return m}

function palm(g,x,z,s=1){const t=new THREE.Group();t.position.set(x,.28,z);t.scale.setScalar(s);g.add(t);const trunk=cyl(t,0,.7,0,.05,.1,1.4,'#c4a06a',7);trunk.rotation.z=-.1;sphere(t,-.05,1.4,0,.14,'#2f8f45');for(let j=0;j<7;j++){const a=j*Math.PI*2/7;const leaf=sphere(t,Math.sin(a)*.4,1.48,Math.cos(a)*.4,.52,j%2?'#1f7a3a':'#3aab55',.28,.16,1);leaf.rotation.y=a;leaf.rotation.x=.28;}}
function shrub(g,x,z,color='#2f9b55',s=.28){sphere(g,x,.4,z,s,color,1,.7,1)}
function lamp(g,x,z){cyl(g,x,.55,z,.03,.03,.7,C.charcoal,6);const bulb=mesh(new THREE.SphereGeometry(.09,10,8),neon(C.neonLime),g,x,1,z);bulb.castShadow=false}

function pcbPlate(g,r){
  const shape=new THREE.Shape();
  for(let i=0;i<36;i++){const a=i/36*Math.PI*2;const rad=r*(1+.04*Math.sin(a*5)+.03*Math.cos(a*7));if(i===0)shape.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);else shape.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}
  shape.closePath();
  const geo=new THREE.ExtrudeGeometry(shape,{depth:.42,bevelEnabled:true,bevelSize:.14,bevelThickness:.12,bevelSegments:2,steps:1});
  geo.rotateX(-Math.PI/2);
  mesh(geo,C.pcb,g,0,-.22,0,{roughness:.55,metalness:.15});
  cyl(g,0,.14,0,r*.92,r*.94,.12,C.pcbDark,48);
  // sand/shore ring
  cyl(g,0,.05,0,r*1.08,r*1.12,.05,C.sand,48);
  // gold circuit pads + traces on deck
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const rr=r*(.35+rnd()*.45);cyl(g,Math.cos(a)*rr,.22,Math.sin(a)*rr,.08,.08,.04,C.gold,10)}
  for(let i=0;i<8;i++){const a=rnd()*Math.PI*2;const len=.4+rnd()*.9;const m=box(g,Math.cos(a)*r*.4,.21,Math.sin(a)*r*.4,.07,.025,len,C.goldLite);m.rotation.y=a}
}

function island(p,r,{tech=true}={}){
  const g=new THREE.Group();g.position.set(p.x,0,p.z);g.userData.place=p.id;scene.add(g);p.group=g;
  pcbPlate(g,r);
  if(!tech){cyl(g,0,.18,0,r*.85,r*.88,.1,C.grass,40)}
  for(let i=0;i<12;i++){const a=rnd()*Math.PI*2;const rr=r*(.72+rnd()*.18);if(i%3===0)palm(g,Math.cos(a)*rr,Math.sin(a)*rr,.65+rnd()*.2);else shrub(g,Math.cos(a)*rr,Math.sin(a)*rr)}
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5;lamp(g,Math.cos(a)*r*.68,Math.sin(a)*r*.68)}
  return g;
}

function building(g,x,z,w,d,h,color=C.charcoal,roofColor=C.slate){
  box(g,x,.28+h/2,z-d/2,w,h,.1,color);box(g,x-w/2,.28+h/2,z,.1,h,d,color);
  const front=box(g,x,.28+h/2,z+d/2,w,h,.1,color),side=box(g,x+w/2,.28+h/2,z,.1,h,d,color);
  cutaways.push({mesh:front,id:g.userData.place},{mesh:side,id:g.userData.place});
  box(g,x,.25,z,w+.18,.12,d+.18,C.pcbDark);
  const roof=box(g,x,.32+h,z,w+.14,.12,d+.14,roofColor);roofs.push({mesh:roof,y:roof.position.y,id:g.userData.place});
  // neon window strips
  for(let j=0;j<Math.floor(h/.45);j++){
    const wy=.55+j*.45;
    cutaways.push({mesh:box(g,x,.0+wy,z+d/2+.04,w*.7,.12,.03,neon(C.neon)),id:g.userData.place});
    box(g,x+w/2+.04,wy,z, .03,.12,d*.7, neon(j%2?C.neonPink:C.neon));
  }
  // gold edge accent
  box(g,x,.32+h+.05,z,w+.2,.03,d+.2,C.gold);
  return roof;
}

function sign(g,text,x,y,z,w,bg='#101820',fg='#f4f7fb'){
  const c=document.createElement('canvas');c.width=512;c.height=160;const ctx=c.getContext('2d');
  ctx.fillStyle=bg;ctx.fillRect(0,0,512,160);
  ctx.strokeStyle='#2ef0d888';ctx.lineWidth=8;ctx.strokeRect(10,10,492,140);
  ctx.fillStyle=fg;ctx.font='bold 64px Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,88,460);
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*160/512),new THREE.MeshStandardMaterial({map:tx,roughness:.55,metalness:.1,emissive:'#0a2030',emissiveIntensity:.25}));
  m.position.set(x,y,z);g.add(m);return m;
}

function bigLabel(g,text,x,y,z,w=2.2,color='#f4f7fb',bg='#111820'){
  const c=document.createElement('canvas');c.width=1024;c.height=256;const ctx=c.getContext('2d');
  ctx.clearRect(0,0,1024,256);
  ctx.fillStyle=bg;ctx.fillRect(0,40,1024,176);
  ctx.fillStyle=color;ctx.font='900 140px Arial Black,Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,512,128,980);
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
  // standing slab with depth
  const depth=.18;const body=box(g,x,y,z,w,w*.25,depth,C.metal);
  const face=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.25),new THREE.MeshStandardMaterial({map:tx,roughness:.4,metalness:.25,emissive:'#102030',emissiveIntensity:.35}));
  face.position.set(x,y,z+depth/2+.01);g.add(face);
  return body;
}

function circuitBridge(a,b){
  const from=new THREE.Vector3(a.x,0,a.z),to=new THREE.Vector3(b.x,0,b.z);
  const dir=new THREE.Vector3().subVectors(to,from).normalize();
  from.addScaledVector(dir,2.05);to.addScaledVector(dir,-2.05);
  const g=new THREE.Group();scene.add(g);
  const len=from.distanceTo(to);const mid=from.clone().add(to).multiplyScalar(.5);
  g.position.set(mid.x,.1,mid.z);g.rotation.y=Math.atan2(to.x-from.x,to.z-from.z);
  // parallel gold traces
  for(const x of [-.22,0,.22]){
    box(g,x,0,0,.1,.06,len,C.gold);
    for(let z=-len/2;z<=len/2;z+=.55)cyl(g,x,.05,z,.09,.09,.05,C.goldLite,8);
  }
  box(g,0,-.04,0,.7,.04,len,C.pcbDark);
}

function boat(x,z,scale=1){
  const g=new THREE.Group();g.position.set(x,-.02,z);g.scale.setScalar(scale);scene.add(g);
  sphere(g,0,.05,0,.42,C.white,.55,.28,1);box(g,0,.16,.05,.28,.12,.42,'#2a3144');
  cyl(g,0,.65,0,.016,.016,1,C.metal,6);
  const sail=new THREE.Shape();sail.moveTo(.03,.2);sail.lineTo(.03,1.15);sail.lineTo(.5,.2);sail.closePath();
  const s=mesh(new THREE.ShapeGeometry(sail),'#e8fbff',g,0,0,0,{side:THREE.DoubleSide});s.rotation.y=-.7;
  boats.push({g,x,z,phase:rnd()*6});return g;
}

function makeCity(){
  // —— @theafr hub (about) ——
  const hub=island(places[0],2.35);
  // CPU die
  box(hub,0,.55,0,1.9,1.0,1.9,C.metal);
  box(hub,0,1.1,0,1.55,.18,1.55,C.charcoal);
  sign(hub,'@theafr',0,1.22,.8,1.7,'#151b28',C.neon);
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    if(Math.abs(i)+Math.abs(j)<1)continue;
    box(hub,i*.28,.42,j*.28,.12,.12,.12,C.gold);
  }
  // copper heat pipes
  for(const x of [-.95,.95])cyl(hub,x,1.35,0,.08,.08,1.1,'#c8793a',10);
  bigLabel(hub,'@theafr',0,2.55,0,2.4,C.white,'#0d1520');
  building(hub,-1.35,.9,.55,.55,1.1);building(hub,1.35,.9,.55,.55,1.25);

  // —— GitHub / projects ——
  const gh=island(places[1],2.5);
  building(gh,0,-.2,2.2,1.5,1.8,C.charcoal,C.glass);
  bigLabel(gh,'GITHUB',0,2.5,.2,2.4);
  sign(gh,'GITHUB',0,1.9,.65,1.8,'#0e1420',C.neonLime);
  const repos=[['smcli',-1.5,.7],['dibs',1.5,.7],['llmate',-1.35,-1.1],['swift-pass',1.35,-1.1],['pi-do',0,-1.35]];
  repos.forEach(([name,x,z],i)=>{building(gh,x,z,.7,.7,1.05+i*.08,C.slate,C.charcoal);sign(gh,name,x,.95+i*.08,z+.38,.7,'#121820',C.neon)});
  box(gh,1.9,.55,-.2,.45,.7,.55,C.neonOrange);sign(gh,'NOMAD',1.9,.95,-.2,.55,'#3a1808','#ffe7c8');

  // —— Career / hard drive ——
  const car=island(places[2],2.4);
  building(car,0,-.2,2.1,1.7,1.5,C.slate,'#3a4258');
  // platter
  cyl(car,0,1.85,-.1,1.05,1.05,.08,C.metal,48);
  cyl(car,0,1.92,-.1,.18,.18,.12,C.charcoal,16);
  const arm=box(car,.55,1.95,.2,.9,.05,.12,C.gold);arm.rotation.y=-.4;
  bigLabel(car,'CAREER',0,2.55,.1,2.2);
  sign(car,'HARD DRIVE',0,1.2,.75,1.9,'#101820',C.neon);
  sign(car,'US MARINES',-1.15,.7,.95,1.1,'#6b1212','#ffe0e0');
  sign(car,'DEV',1.15,.7,.95,.7,'#101820',C.neonLime);
  building(car,-1.35,.85,.55,.7,1.0);building(car,1.35,.85,.55,.7,1.15);

  // —— Terminal ——
  const term=island(places[3],2.4,{tech:true});
  building(term,0,-.25,1.5,1.4,2.9,C.charcoal,'#121820');
  bigLabel(term,'TERMINAL',0,3.55,.15,2.35,C.neonLime,'#07140f');
  sign(term,'>_',0,1.9,.55,.9,'#07140f',C.neonLime);
  const tools=[['zsh',-1.2,.55],['mise',1.2,.55],['lazygit',-1.15,-.9],['zoxide',1.15,-.9],['smcli',0,-1.15]];
  tools.forEach(([name,x,z],i)=>{building(term,x,z,.55,.55,.95+i*.05,C.slate);sign(term,name,x,.85+i*.05,z+.3,.55,'#0b1210',C.neon)});
  for(let i=0;i<4;i++)box(term,-.45+i*.3,.45,1.05,.12,.1,.35,neon(C.neonLime));

  // —— Dad / family ——
  const dad=island(places[4],2.35,{tech:false});
  building(dad,0,-.25,1.6,1.35,1.15,'#d9b889','#c45a45');
  const roofGeo=new THREE.CylinderGeometry(0,1.25,.75,4);roofGeo.rotateY(Math.PI/4);
  const roof=mesh(roofGeo,'#b84535',dad,0,1.7,-.25);roof.scale.z=.9;roofs.push({mesh:roof,y:1.7,id:'family'});
  bigLabel(dad,'DAD',0,2.35,.15,1.6,'#fff4e8','#5a2018');
  // plaza statue
  cyl(dad,1.35,.35,.9,.35,.4,.12,C.gold,20);
  cyl(dad,1.35,.7,.9,.08,.1,.55,C.gold,8);sphere(dad,1.35,1.05,.9,.12,C.gold);
  sign(dad,'DAD',1.35,.55,1.2,.55,'#5a2018','#ffe8c8');
  palm(dad,-1.4,-.7,.9);palm(dad,1.5,-.85,.75);
  for(let i=0;i<8;i++)box(dad,-1.4+i*.28,.42,1.35,.08,.35,.08,C.white);

  // —— Stay sharp / movies / hobbies ——
  const fun=island(places[5],2.65);
  // cinema + games
  building(fun,-1.0,-.55,1.35,1.1,1.45,'#3a2748','#6b3d7a');
  sign(fun,'MOVIES',-1.0,1.55,.1,1.35,'#2a1038',C.neonPink);
  for(let i=0;i<5;i++)sphere(fun,-1.45+i*.22,1.35,.15,.04,neon(C.neonLime));
  building(fun,-1.05,.85,.9,.8,1.05,'#2b2150','#5a3d9a');
  sign(fun,'GAMES',-1.05,1.35,1.2,.9,'#1a1030',C.neon);
  // gym + track
  box(fun,1.05,.28,.2,1.5,.08,2.0,'#2a3144');
  const track=mesh(new THREE.TorusGeometry(.7,.12,8,48),'#e4572e',fun,1.05,.35,.2);track.rotation.x=-Math.PI/2;track.scale.x=.7;
  for(let i=0;i<3;i++){const ring=mesh(new THREE.TorusGeometry(.7-i*.05,.012,6,40),C.goldLite,fun,1.05,.48,.2);ring.rotation.x=-Math.PI/2;ring.scale.x=.7}
  building(fun,1.15,-.85,.9,.7,1.2,C.charcoal);
  bigLabel(fun,'STAY SHARP',.2,2.35,-1.15,2.5,C.neonOrange,'#1a1008');
  sign(fun,'GYM',1.15,1.25,-.85,.8,'#101820',C.neonOrange);
  // pull-up rig
  box(fun,1.55,.7,.55,.05,.9,.05,C.charcoal);box(fun,.55,.7,.55,.05,.9,.05,C.charcoal);box(fun,1.05,1.15,.55,1.05,.05,.05,C.metal);

  // tiny desks inside cutaways for a few districts
  box(hub,0,.55,.2,.7,.08,.35,'#3a4258');
  box(gh,-.4,.55,0,.55,.08,.3,'#3a4258');

  for(const p of places.slice(1))circuitBridge(places[0],p);

  // dock near dad
  for(let i=0;i<10;i++)box(dad,-.45+i*.1,.2,2.45,.07,.07,1.1,C.gold);
  boat(-8,3.5,.9);boat(3.2,8.6,.85);boat(7,-8,.7);boat(-5.2,-8.2,.7);boat(9.2,1.2,.8);boat(-10,-2,.6);

  for(let i=0;i<55;i++){const x=(rnd()-.5)*32,z=(rnd()-.5)*28;if(places.some(p=>Math.hypot(x-p.x,z-p.z)<3.2))continue;const wave=box(scene,x,-.06,z,.2+rnd()*.4,.01,.03,'#b8f3f0');wave.rotation.y=-.45;ripples.push(wave)}
  for(const [x,z,r] of [[-12,-7,1],[-8.5,-12,.7],[11.5,-9,.95],[13.5,5.5,.65],[-8.5,10.5,.8],[9,11,.55]]){
    const g=new THREE.Group();g.position.set(x,-.12,z);scene.add(g);
    cyl(g,0,0,0,r,r*1.15,.22,C.sand,24);cyl(g,0,.14,0,r*.78,r*.9,.08,C.grass,24);palm(g,0,0,.7);
  }
}

function setup(){
  scene=new THREE.Scene();
  scene.background=new THREE.Color(C.sky);
  scene.fog=new THREE.Fog(C.sky,48,110);
  camera=new THREE.OrthographicCamera(-20,20,15,-15,.1,180);
  camera.position.set(30,34,38);
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch{renderer=new CanvasRenderer();}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
  $('#world').appendChild(renderer.domElement);

  hemi=new THREE.HemisphereLight('#fff6df','#1a8a9a',2.4);scene.add(hemi);
  sun=new THREE.DirectionalLight('#fff2d0',3.5);sun.position.set(-14,26,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:85});sun.shadow.normalBias=.035;sun.shadow.bias=-.0005;scene.add(sun);
  scene.add(new THREE.AmbientLight('#d9fbff',.45));

  water=mesh(new THREE.PlaneGeometry(260,260),C.water,scene,0,-.18,0,{roughness:.35,metalness:.12});
  water.rotation.x=-Math.PI/2;water.castShadow=false;waterMeshes.push(water);

  controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;controls.dampingFactor=.08;controls.enableRotate=true;
  controls.minPolarAngle=.55;controls.maxPolarAngle=1.12;controls.minZoom=.6;controls.maxZoom=3.6;controls.maxDistance=90;
  controls.target.set(0,0,0);
  controls.mouseButtons={LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};
  controls.touches={ONE:THREE.TOUCH.PAN,TWO:THREE.TOUCH.DOLLY_ROTATE};
  controls.addEventListener('start',()=>{goal=null;goalZoom=camera.zoom});
  controls.addEventListener('end',()=>{goalZoom=camera.zoom});

  makeCity();
  places.forEach(p=>{
    const el=document.createElement('button');el.className='map-label';
    el.innerHTML=`<i>${p.icon}</i>${p.title}<span class="enter">+</span>`;
    el.setAttribute('aria-label','Explore '+p.title);el.onclick=()=>openPlace(p.id);
    $('#labels').appendChild(el);labels.push({p,el});
  });

  resize();addEventListener('resize',resize);
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down;
  renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()}});
  renderer.domElement.addEventListener('pointerup',e=>{
    if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>7||performance.now()-down.t>500)return;
    pointer.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);
    ray.setFromCamera(pointer,camera);
    const hits=ray.intersectObjects(places.map(p=>p.group),true);
    if(hits.length){let o=hits[0].object;while(o&&!o.userData.place)o=o.parent;if(o)openPlace(o.userData.place)}
  });

  $('#zoom-in').onclick=()=>{goalZoom=Math.min(3.6,camera.zoom*1.25)};
  $('#zoom-out').onclick=()=>{goalZoom=Math.max(.6,camera.zoom/1.25)};
  $('#reset').onclick=()=>{closePlace();resetCamera()};
  $('#daynight').onclick=()=>{
    night=!night;document.body.classList.toggle('night',night);
    scene.background.set(night?C.skyNight:C.sky);scene.fog.color.copy(scene.background);
    water.material=material(night?C.waterNight:C.water,{roughness:.35,metalness:.12});
    hemi.intensity=night?.9:2.4;sun.intensity=night?1.2:3.5;sun.color.set(night?'#9ec8e8':'#fff2d0');
    neonMats.forEach(m=>m.emissiveIntensity=night?1.6:.55);
    $('#daynight').textContent=night?'☀':'☾';
    $('#daynight').setAttribute('aria-label',night?'Switch to day':'Switch to night');
  };
  animate();
}

function resize(){
  renderer.setSize(innerWidth,innerHeight);
  const aspect=innerWidth/innerHeight;const size=mobile()?21/aspect:25;const shift=mobile()?0:.12;
  camera.left=-size*aspect*(.5+shift);camera.right=size*aspect*(.5-shift);
  camera.top=size*(mobile()?(active?.38:.67):.54);camera.bottom=-size*(mobile()?(active?.62:.33):.46);
  camera.updateProjectionMatrix();
}
function resetCamera(){if(!camera)return;camera.position.copy(controls.target).add(new THREE.Vector3(30,34,38));goal=new THREE.Vector3(0,0,0);goalZoom=1}

const projected=new THREE.Vector3();
function animate(){
  requestAnimationFrame(animate);time+=.012;
  if(goal){const delta=goal.clone().sub(controls.target).multiplyScalar(reduced?1:.055);controls.target.add(delta);camera.position.add(delta);if(delta.length()<.001)goal=null}
  if(Math.abs(camera.zoom-goalZoom)>.001){camera.zoom=THREE.MathUtils.lerp(camera.zoom,goalZoom,reduced?1:.09);camera.updateProjectionMatrix()}
  controls.update();
  for(const c of cutaways)c.mesh.visible=active!==c.id;
  for(const r of roofs){r.mesh.visible=active!==r.id;const wanted=r.y+(active===r.id?1.2:0);r.mesh.position.y=THREE.MathUtils.lerp(r.mesh.position.y,wanted,reduced?1:.06)}
  if(!reduced&&!renderer.isSoftware){
    boats.forEach(({g,x,z,phase})=>{g.position.y=-.02+Math.sin(time+phase)*.035;g.position.x=x+Math.sin(time*.12+phase)*.55;g.position.z=z+Math.cos(time*.12+phase)*.3;g.rotation.y=Math.sin(time*.15+phase)*.25});
    ripples.forEach((r,i)=>{r.scale.x=1+Math.sin(time+i)*.15});
  }
  for(const l of labels){
    projected.set(l.p.x,l.p.y,l.p.z).project(camera);
    const x=(projected.x*.5+.5)*innerWidth,y=(-projected.y*.5+.5)*innerHeight;
    l.el.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;
    l.el.style.opacity=projected.z>1||x<10||x>innerWidth-10||y<75||y>innerHeight-100?'0':'1';
    l.el.style.pointerEvents=l.el.style.opacity==='0'?'none':'auto';
  }
  if(renderer.isSoftware&&renderer.active!==active){renderer.last='';renderer.active=active}
  renderer.render(scene,camera);
}

try{setup()}catch(e){console.error(e);$('#fallback').hidden=false}
finally{$('#loading').style.opacity='0';setTimeout(()=>$('#loading').remove(),600);const initial=location.hash.slice(1);if(places.some(p=>p.id===initial))openPlace(initial)}
