import * as THREE from 'three';

const canvas = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x070812, 0.045);
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(0, 2.5, 11);

const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.35;

scene.add(new THREE.HemisphereLight(0xaaaaff, 0x171027, 2.0));
const key = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(3,7,5); scene.add(key);
const purpleLight = new THREE.PointLight(0x8757ff, 35, 16); purpleLight.position.set(-3,2,1); scene.add(purpleLight);
const cyanLight = new THREE.PointLight(0x38ddec, 22, 12); cyanLight.position.set(4,1,-2); scene.add(cyanLight);

const world = new THREE.Group(); scene.add(world);
const mat = (color, metalness=.3, roughness=.35, emissive=0x000000) => new THREE.MeshStandardMaterial({color,metalness,roughness,emissive,emissiveIntensity:.6});
const purple = mat(0x8258df,.65,.25,0x28104c);
const pale = mat(0xd8d6f4,.45,.24);
const dark = mat(0x17172b,.6,.3);
const cyan = mat(0x4bd8e8,.55,.2,0x0c7180);
const gold = mat(0xe5b96a,.55,.27,0x57320a);

function roundedBox(w,h,d,material,x,y,z,r=.12){
  const geo = new THREE.BoxGeometry(w,h,d,2,2,2);
  const mesh = new THREE.Mesh(geo,material); mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; world.add(mesh); return mesh;
}

// A huge sculptural H acts as the hero landmark.
const hGroup = new THREE.Group(); world.add(hGroup);
function block(parent,w,h,d,material,x,y,z,bevel=.08){
  const shape = new THREE.Shape();
  const r=bevel;
  shape.moveTo(-w/2+r,-h/2); shape.lineTo(w/2-r,-h/2); shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);
  shape.lineTo(w/2,h/2-r); shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);
  shape.lineTo(-w/2+r,h/2); shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);
  shape.lineTo(-w/2,-h/2+r); shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
  const geo = new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.045,bevelThickness:.045});
  const m = new THREE.Mesh(geo,material); m.position.set(x,y,z); m.castShadow=true; parent.add(m); return m;
}
block(hGroup,.48,3.5,.48,purple,-1.05,1.85,0);
block(hGroup,.48,3.5,.48,purple,1.05,1.85,0);
block(hGroup,2.25,.48,.5,cyan,0,1.85,.03);
hGroup.position.set(1.15,-.15,-.35);
hGroup.rotation.y=-.12;

// Floating circular platform and illuminated rings.
const platform = new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.85,.22,96),dark);
platform.position.set(1.15,-.22,-.35); platform.receiveShadow=true; world.add(platform);
const rim = new THREE.Mesh(new THREE.TorusGeometry(2.55,.035,12,100),cyan); rim.rotation.x=Math.PI/2; rim.position.set(1.15,-.08,-.35); world.add(rim);
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.2,.012,8,120),purple); ring2.rotation.x=Math.PI/2; ring2.position.set(1.15,-.35,-.35); world.add(ring2);

// Build a stylised 3D person from geometric forms; deliberately original, not a real person's likeness.
const person = new THREE.Group(); world.add(person);
const skin=mat(0x9a6549,.12,.55), jacket=mat(0x171a31,.55,.28), shirt=mat(0xeeeaff,.15,.45), shoes=mat(0x080a14,.5,.3);
function sphere(parent,geo,material,pos,scale){const m=new THREE.Mesh(geo,material);m.position.set(...pos);if(scale)m.scale.set(...scale);m.castShadow=true;parent.add(m);return m;}
const torso=sphere(person,new THREE.CapsuleGeometry(.34,.72,6,12),jacket,[0,1.45,0],[1,1,0.62]);
sphere(person,new THREE.SphereGeometry(.25,24,18),skin,[0,2.22,0],[.85,1.05,.82]);
sphere(person,new THREE.SphereGeometry(.26,24,18),dark,[0,2.36,-.035],[.95,.62,.88]); // hair silhouette
sphere(person,new THREE.SphereGeometry(.045,12,12),pale,[-.09,2.23,.205],[1,1, .5]);
sphere(person,new THREE.SphereGeometry(.045,12,12),pale,[.09,2.23,.205],[1,1,.5]);
const leftArm=new THREE.Group(),rightArm=new THREE.Group();person.add(leftArm,rightArm);
leftArm.position.set(-.38,1.83,0);rightArm.position.set(.38,1.83,0);
sphere(leftArm,new THREE.CapsuleGeometry(.105,.58,4,8),jacket,[0,-.34,0],[1,1,.9]).rotation.z=-.16;
sphere(rightArm,new THREE.CapsuleGeometry(.105,.58,4,8),jacket,[0,-.34,0],[1,1,.9]).rotation.z=.16;
sphere(leftArm,new THREE.SphereGeometry(.11,12,12),skin,[0,-.72,.02]);
sphere(rightArm,new THREE.SphereGeometry(.11,12,12),skin,[0,-.72,.02]);
const legs=[];
for(const x of [-.17,.17]){
 const leg=new THREE.Group();leg.position.set(x,1.0,0);person.add(leg);
 sphere(leg,new THREE.CapsuleGeometry(.13,.63,4,8),dark,[0,-.36,0]);
 sphere(leg,new THREE.BoxGeometry(.22,.13,.38),shoes,[0,-.78,.09]);
 legs.push(leg);
}
person.scale.setScalar(.78);
person.position.set(1.15,1.05,.25);
person.rotation.y=-.18;

// Little 3D bird with flapping wings, carrying a glowing letter.
const bird=new THREE.Group();world.add(bird);
sphere(bird,new THREE.SphereGeometry(.18,18,14),pale,[0,0,0],[1.35,.72,.7]);
sphere(bird,new THREE.ConeGeometry(.09,.22,12),gold,[.25,.02,0],[1,1,1]).rotation.z=-Math.PI/2;
const wingL=sphere(bird,new THREE.SphereGeometry(.2,14,10),cyan,[-.02,.13,-.12],[1.4,.22,.55]);
const wingR=sphere(bird,new THREE.SphereGeometry(.2,14,10),cyan,[-.02,.13,.12],[1.4,.22,.55]);
const letterMesh=new THREE.Mesh(new THREE.BoxGeometry(.28,.38,.07),purple);letterMesh.position.set(-.1,-.35,0);bird.add(letterMesh);
bird.position.set(-4,3.7,0);

// Floating title letters: fly in individually, then settle behind the H.
const letters=[];
const chars=['H','I','Z','Z','O',' ','H','U','B'];
chars.forEach((ch,i)=>{
 if(ch===' ')return;
 // Canvas textures create crisp floating title letters without extra font assets.
 const c=document.createElement('canvas');c.width=256;c.height=256;
 const ctx=c.getContext('2d');ctx.clearRect(0,0,256,256);ctx.font='900 190px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#e7e0ff';ctx.shadowColor='#8a5cff';ctx.shadowBlur=28;ctx.fillText(ch,128,132);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 const plane=new THREE.Mesh(new THREE.PlaneGeometry(.55,.65),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide}));
 plane.position.set(-4+i*.85,4.5,-.4);plane.userData={target:[-2.3+i*.58,4.1,-.55],delay:1.5+i*.34};world.add(plane);letters.push(plane);
});

// Stars and dust particles.
const particleCount=850, positions=new Float32Array(particleCount*3);
for(let i=0;i<particleCount;i++){positions[i*3]=(Math.random()-.5)*18;positions[i*3+1]=(Math.random()-.5)*10;positions[i*3+2]=(Math.random()-.5)*10-2;}
const pGeo=new THREE.BufferGeometry();pGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
const particles=new THREE.Points(pGeo,new THREE.PointsMaterial({color:0xb9a9ff,size:.025,transparent:true,opacity:.8}));scene.add(particles);

// Small orbiting decorative gems.
const gems=[];
for(let i=0;i<12;i++){const g=new THREE.Mesh(new THREE.OctahedronGeometry(.07),i%2?cyan:gold);g.userData={a:i/12*Math.PI*2,r:3.1+(i%3)*.25,y:.3+(i%4)*.42};world.add(g);gems.push(g);}

// Floor grid.
const grid=new THREE.GridHelper(24,48,0x52418b,0x26213e);grid.position.y=-.38;grid.position.z=-1;world.add(grid);

let pointerX=0,pointerY=0,dragging=false,lastX=0,rotation=0;
canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(dragging){rotation+=(e.clientX-lastX)*.006;lastX=e.clientX;}else{pointerX=(e.clientX/innerWidth-.5)*.35;pointerY=(e.clientY/innerHeight-.5)*.2;}});
canvas.addEventListener('pointerup',()=>dragging=false);
canvas.addEventListener('pointercancel',()=>dragging=false);

function resize(){
 const rect=canvas.getBoundingClientRect();const w=Math.max(1,rect.width),h=Math.max(1,rect.height);
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);resize();
const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);
 const t=clock.getElapsedTime();
 bird.position.x=-4+Math.sin(t*.65)*1.4;
 bird.position.y=3.7+Math.sin(t*1.7)*.18;
 bird.position.z=Math.cos(t*.7)*.4;
 wingL.rotation.z=Math.sin(t*12)*.55;wingR.rotation.z=-Math.sin(t*12)*.55;
 letters.forEach((l,i)=>{
   const p=Math.max(0,Math.min(1,(t-l.userData.delay)/1.25));
   const ease=1-Math.pow(1-p,3);
   l.position.x=THREE.MathUtils.lerp(-4+i*.85,l.userData.target[0],ease);
   l.position.y=THREE.MathUtils.lerp(4.5,l.userData.target[1],ease)+Math.sin(t*1.8+i)*.035;
   l.position.z=l.userData.target[2];
   l.material.opacity=Math.min(1,p*2);
 });
 // Character arrives, then settles into a seated pose on the H crossbar.
 const arrival=Math.max(0,Math.min(1,(t-2.2)/3));
 person.position.x=THREE.MathUtils.lerp(-3.8,1.15,1-Math.pow(1-arrival,3));
 person.position.y=1.05+Math.sin(t*7)*.035*(1-arrival);
 const sit=Math.max(0,Math.min(1,(t-6.2)/1.8));
 legs[0].rotation.z=THREE.MathUtils.lerp(0,-1.05,sit);legs[1].rotation.z=THREE.MathUtils.lerp(0,1.05,sit);
 legs[0].rotation.x=THREE.MathUtils.lerp(0,-.25,sit);legs[1].rotation.x=THREE.MathUtils.lerp(0,-.25,sit);
 person.rotation.y=-.18+Math.sin(t*.35)*.08;
 leftArm.rotation.z=Math.sin(t*1.2)*.08;rightArm.rotation.z=-.15+Math.sin(t*1.1)*.08;
 hGroup.rotation.y=-.12+Math.sin(t*.4)*.045+rotation*.25;
 platform.rotation.y=t*.08;
 gems.forEach(g=>{g.position.set(1.15+Math.cos(g.userData.a+t*.22)*g.userData.r,g.userData.y+Math.sin(t*1.5+g.userData.a)*.16,-.35+Math.sin(g.userData.a+t*.22)*g.userData.r);g.rotation.x=t*.7;g.rotation.y=t;});
 camera.position.x=pointerX+rotation*.12;camera.position.y=2.5-pointerY;camera.lookAt(0,1.8,0);
 particles.rotation.y=t*.008;
 renderer.render(scene,camera);
}
animate();

// Mobile navigation.
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));

// Gentle reveal as sections enter view.
const revealTargets=document.querySelectorAll('.feature-card,.movie-card,.about-panel');
revealTargets.forEach(el=>{el.style.opacity='0';el.style.transform='translateY(24px)';el.style.transition='opacity .7s ease, transform .7s ease';});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.style.opacity='1';entry.target.style.transform='translateY(0)';observer.unobserve(entry.target);}}),{threshold:.12});
revealTargets.forEach(el=>observer.observe(el));
