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
