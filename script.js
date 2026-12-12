const loader=document.getElementById('loader');
window.addEventListener('load',()=>setTimeout(()=>loader.classList.add('hide'),450));
const menuToggle=document.getElementById('menuToggle'),nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

// Reveal elements and count-up stats
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const statObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target,target=Number(el.dataset.count);let start=0;
  const step=Math.max(1,Math.ceil(target/45));
  const timer=setInterval(()=>{start=Math.min(target,start+step);el.textContent=start.toLocaleString()+(target===96?'%':'+');if(start>=target)clearInterval(timer);},28);
  statObserver.unobserve(el);
}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>statObserver.observe(el));

// Set minimum booking date to today
const dateInput=document.getElementById('bookingDate');
const today=new Date();dateInput.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');

// Membership buttons preselect the plan
document.querySelectorAll('[data-plan]').forEach(btn=>btn.addEventListener('click',()=>{
  const plan=document.querySelector('select[name="plan"]');if(plan)plan.value=btn.dataset.plan;
}));

// Demo booking: opens WhatsApp with all form details. Replace the number before launch.
document.getElementById('bookingForm').addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.currentTarget,fd=new FormData(form);
  const details=[
    'Hi IRONFORGE FITNESS! I would like to book a free trial / enquire about membership.',
    `Name: ${fd.get('name')}`,`Phone: ${fd.get('phone')}`,`Program: ${fd.get('program')}`,
    `Plan: ${fd.get('plan')}`,`Preferred date: ${fd.get('date')}`,`Preferred time: ${fd.get('time')}`,
    `Message: ${fd.get('message')||'Not provided'}`
  ].join('\n');
  const phone='919876543210'; // CHANGE THIS to the gym's WhatsApp number (country code + number, no + sign)
  document.getElementById('formStatus').textContent='Opening WhatsApp with your booking details…';
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(details)}`,'_blank','noopener');
});

// Editable sample testimonials
const quotes=[
  {text:"The environment pushes me to show up even on the days I don't feel like it. That's where the real change started.",name:"ALEX R.",type:"MEMBER / SAMPLE REVIEW",initials:"AR"},
  {text:"The coaches helped me build a routine I can actually stick to. Every session has a purpose.",name:"PRIYA M.",type:"MEMBER / SAMPLE REVIEW",initials:"PM"},
  {text:"The equipment, the energy and the people make this place feel different. I look forward to training.",name:"DANIEL K.",type:"MEMBER / SAMPLE REVIEW",initials:"DK"}
];
let quoteIndex=0;
function renderQuote(){const q=quotes[quoteIndex];document.getElementById('quoteText').textContent=q.text;document.getElementById('quoteName').textContent=q.name;document.getElementById('quoteType').textContent=q.type;document.querySelector('.quote-avatar').textContent=q.initials;document.getElementById('quoteIndex').textContent=`0${quoteIndex+1} / 03`;}
document.getElementById('prevQuote').addEventListener('click',()=>{quoteIndex=(quoteIndex+quotes.length-1)%quotes.length;renderQuote();});
document.getElementById('nextQuote').addEventListener('click',()=>{quoteIndex=(quoteIndex+1)%quotes.length;renderQuote();});

// Lightweight Three.js particle field. If WebGL/CDN is unavailable, the page remains fully usable.
(function(){
  const canvas=document.getElementById('particleCanvas');
  if(!window.THREE||!canvas)return;
  try{
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,1,.1,100);
    camera.position.z=28;
    const count=450,positions=new Float32Array(count*3);
    for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*42;positions[i*3+1]=(Math.random()-.5)*22;positions[i*3+2]=(Math.random()-.5)*18;}
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
    const material=new THREE.PointsMaterial({color:0xff7448,size:.055,transparent:true,opacity:.72});
    const particles=new THREE.Points(geometry,material);scene.add(particles);
    function resize(){const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
    resize();window.addEventListener('resize',resize);
    let frame=0;function animate(){requestAnimationFrame(animate);frame+=.0015;particles.rotation.y=frame;particles.rotation.x=Math.sin(frame)*.08;renderer.render(scene,camera);}animate();
  }catch(err){console.warn('3D particle layer unavailable:',err);}
})();


// Interactive Three.js barbell showcase. Optimised for touch and mobile screens.
(function initForge3D(){
  const canvas=document.getElementById('forge3DCanvas');
  if(!canvas||!window.THREE)return;
  try{
    const THREE=window.THREE;
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.setClearColor(0x000000,0);
    if('outputColorSpace' in renderer) renderer.outputColorSpace=THREE.SRGBColorSpace;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(34,1,.1,100);
    camera.position.set(0,2.8,10.8);
    scene.add(new THREE.HemisphereLight(0xb8c7d8,0x17100c,2.0));
    const key=new THREE.DirectionalLight(0xffffff,3.0);key.position.set(4,7,6);scene.add(key);
    const rim=new THREE.PointLight(0xff5722,22,15);rim.position.set(-4,2,2);scene.add(rim);
    const warm=new THREE.PointLight(0xff9a55,13,12);warm.position.set(3,-1,-3);scene.add(warm);
    const metal=new THREE.MeshStandardMaterial({color:0x9ca3aa,metalness:.92,roughness:.22});
    const darkMetal=new THREE.MeshStandardMaterial({color:0x25292d,metalness:.88,roughness:.3});
    const orange=new THREE.MeshStandardMaterial({color:0xff5b24,metalness:.62,roughness:.28,emissive:0x351006});
    const barbell=new THREE.Group();scene.add(barbell);
    function cylinder(radius,length,material,x){const m=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,length,48,1),material);m.rotation.z=Math.PI/2;m.position.x=x;barbell.add(m);return m;}
    // Main steel shaft and knurled centre grip.
    cylinder(.075,5.9,metal,0);
    cylinder(.085,1.35,darkMetal,0);
    for(let i=0;i<17;i++){const ring=cylinder(.087,.018,metal,-.62+i*.078);ring.position.y=.0;}
    // Stacked weight plates on both sleeves.
    [-1,1].forEach(side=>{
      const positions=[1.52,1.83,2.08];
      positions.forEach((x,i)=>{
        const plate=new THREE.Mesh(new THREE.CylinderGeometry([.76,.62,.48][i], [.76,.62,.48][i], .22,64),i===0?darkMetal:metal);
        plate.rotation.z=Math.PI/2;plate.position.x=side*x;barbell.add(plate);
        const hub=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.235,40),orange);hub.rotation.z=Math.PI/2;hub.position.x=side*x;barbell.add(hub);
        const outer=new THREE.Mesh(new THREE.TorusGeometry([.76,.62,.48][i]-.045,.018,8,64),i===0?metal:darkMetal);outer.position.x=side*x;outer.rotation.y=Math.PI/2;barbell.add(outer);
      });
      cylinder(.12,.12,orange,side*2.48);
      cylinder(.105,.7,metal,side*2.82);
    });
    // Subtle floor grid and circular platform.
    const grid=new THREE.GridHelper(16,32,0x5b3022,0x303030);grid.position.y=-1.35;scene.add(grid);
    const platform=new THREE.Mesh(new THREE.CylinderGeometry(3.8,3.8,.12,80),new THREE.MeshStandardMaterial({color:0x151719,metalness:.55,roughness:.55}));platform.position.y=-1.43;scene.add(platform);
    const platformEdge=new THREE.Mesh(new THREE.TorusGeometry(3.78,.025,8,100),orange);platformEdge.rotation.x=Math.PI/2;platformEdge.position.y=-1.35;scene.add(platformEdge);
    const shadow=new THREE.Mesh(new THREE.CircleGeometry(2.9,64),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.32}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-1.34;scene.add(shadow);
    let targetX=-.18,targetY=-.38,dragging=false,lastX=0,lastY=0,auto=true;
    barbell.rotation.set(targetX,targetY,.08);
    const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    resize();window.addEventListener('resize',resize);
    canvas.addEventListener('pointerdown',e=>{dragging=true;auto=false;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener('pointermove',e=>{if(!dragging)return;targetY+=(e.clientX-lastX)*.009;targetX+=(e.clientY-lastY)*.006;targetX=Math.max(-.95,Math.min(.65,targetX));lastX=e.clientX;lastY=e.clientY;});
    const stopDrag=()=>{dragging=false;};canvas.addEventListener('pointerup',stopDrag);canvas.addEventListener('pointercancel',stopDrag);
    document.querySelectorAll('.forge-control').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('.forge-control').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
      if(btn.dataset.view==='front'){targetX=-.18;targetY=-.38;}else if(btn.dataset.view==='side'){targetX=.05;targetY=.85;}else{targetX=-.18;targetY=-.38;auto=true;}
    }));
    let frame=0;function animate(){requestAnimationFrame(animate);frame+=.01;if(auto&&!dragging)targetY+=.0018;barbell.rotation.x+=(targetX-barbell.rotation.x)*.045;barbell.rotation.y+=(targetY-barbell.rotation.y)*.045;barbell.position.y=Math.sin(frame*.7)*.055;barbell.rotation.z=.08+Math.sin(frame*.35)*.025;renderer.render(scene,camera);}animate();
  }catch(error){console.warn('Interactive 3D showcase could not start:',error);}
})();
