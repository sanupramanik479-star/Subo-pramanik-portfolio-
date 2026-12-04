const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '✕' : '☰';
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));


const filterButtons = document.querySelectorAll('.filter-btn');
const creativeItems = document.querySelectorAll('.creative-item');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  creativeItems.forEach(item => {
    item.hidden = filter !== 'all' && item.dataset.kind !== filter;
  });
}));


// Reference-inspired intro counter and click-to-enter reveal.
const intro = document.getElementById('introScreen');
const introCount = document.getElementById('introCount');
const introEnter = document.getElementById('introEnter');
let introValue = 0;
const introTimer = window.setInterval(() => {
  introValue = Math.min(100, introValue + Math.ceil(Math.random() * 8));
  if (introCount) introCount.textContent = String(introValue).padStart(3, '0');
  if (introValue >= 100) window.clearInterval(introTimer);
}, 65);
function enterPortfolio(){ if(intro) intro.classList.add('is-gone'); }
if(introEnter) introEnter.addEventListener('click', enterPortfolio);
window.setTimeout(enterPortfolio, 2600);

// Drag-to-scroll skill wall on desktop; native swipe remains available on touch.
const skillWall = document.querySelector('.skill-wall');
if(skillWall){
  let dragging = false, startX = 0, scrollStart = 0;
  skillWall.addEventListener('pointerdown', e => { dragging=true; startX=e.clientX; scrollStart=skillWall.scrollLeft; skillWall.setPointerCapture(e.pointerId); });
  skillWall.addEventListener('pointermove', e => { if(dragging) skillWall.scrollLeft = scrollStart - (e.clientX-startX); });
  ['pointerup','pointercancel','lostpointercapture'].forEach(evt => skillWall.addEventListener(evt,()=>dragging=false));
}

// Ability card: tilt with pointer movement and tap/click to flip.
const abilityModal = document.getElementById('abilityModal');
const abilityCard = document.getElementById('abilityCard');
const abilityClose = document.getElementById('abilityClose');
document.querySelectorAll('.ability-trigger').forEach(btn => btn.addEventListener('click',()=>{
  abilityModal.classList.add('open'); abilityModal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
}));
function closeAbility(){ abilityModal.classList.remove('open'); abilityModal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); abilityCard.classList.remove('flipped'); abilityCard.style.transform=''; }
if(abilityClose) abilityClose.addEventListener('click',closeAbility);
if(abilityModal) abilityModal.addEventListener('click',e=>{if(e.target===abilityModal) closeAbility();});
if(abilityCard){
  abilityCard.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch') return;
    const r=abilityCard.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    abilityCard.style.transform=`rotateX(${(0.5-y)*12}deg) rotateY(${(x-0.5)*14}deg)`;
  });
  abilityCard.addEventListener('pointerleave',()=>abilityCard.style.transform='');
  abilityCard.addEventListener('click',()=>abilityCard.classList.toggle('flipped'));
  abilityCard.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abilityCard.classList.toggle('flipped');}});
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&abilityModal?.classList.contains('open'))closeAbility();});

// Each skill door opens its own full-screen room, as on the reference site.
const roomData = {
  performance: {n:'01',title:'Performance<br><em>Marketing.</em>',desc:'Meta Ads and lead-generation work focused on audience targeting, creative testing, cost-per-lead monitoring, budget optimization and reporting. Selected results include AVRO Recycling, Azucation and XYLO Marketing campaigns.',tags:['Meta Ads','Lead generation','Audience targeting','CPL monitoring','Retargeting','Campaign reporting'],href:'#work'},
  social: {n:'02',title:'Social Media<br><em>Management.</em>',desc:'Social media planning and management across Instagram and Facebook: content calendars, captions, reels, promotional campaigns, SMO and local SEO support for brands across education, study abroad, automobiles and hospitality.',tags:['Content planning','Instagram','Facebook','Reels','Captions','SMO','Local SEO'],href:'#creative-work'},
  design: {n:'03',title:'Creative &<br><em>Graphic Design.</em>',desc:'Original promotional graphics created for social posts, Meta ads, carousels, reel covers, educational posters, admission campaigns, event creatives, festival campaigns and brand communication.',tags:['Social posts','Ad creatives','Carousels','Reel covers','Posters','Branding','Promotional design'],href:'#creative-work'},
  strategy: {n:'04',title:'Campaign<br><em>Strategy.</em>',desc:'A complete campaign workflow: understand the business objective, research the audience, shape the creative, launch campaigns, monitor performance, optimize and report the next action.',tags:['Business objective','Audience research','Creative strategy','Campaign setup','Optimization','Reporting'],href:'#work'}
};
const roomOverlay=document.getElementById('roomOverlay');
const roomClose=document.getElementById('roomClose');
document.querySelectorAll('[data-room]').forEach(door=>door.addEventListener('click',()=>{
  const d=roomData[door.dataset.room]; if(!d)return;
  document.getElementById('roomEyebrow').textContent=d.n+' / STEP INSIDE';
  document.getElementById('roomTitle').innerHTML=d.title;
  document.getElementById('roomDescription').textContent=d.desc;
  document.getElementById('roomTags').innerHTML=d.tags.map(t=>`<span>${t}</span>`).join('');
  document.getElementById('roomAction').href=d.href;
  roomOverlay.classList.add('open');roomOverlay.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
}));
function closeRoom(){roomOverlay.classList.remove('open');roomOverlay.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}
if(roomClose)roomClose.addEventListener('click',closeRoom);
if(roomOverlay)roomOverlay.addEventListener('click',e=>{if(e.target===roomOverlay)closeRoom();});

// Reference-like numbered experience timeline: one career chapter at a time.
const timelineItems=[...document.querySelectorAll('.timeline article')];
let timelineIndex=0;
function showTimeline(index){
  if(!timelineItems.length)return;
  timelineIndex=(index+timelineItems.length)%timelineItems.length;
  timelineItems.forEach((item,i)=>{item.classList.toggle('timeline-active',i===timelineIndex);item.style.opacity=i===timelineIndex?'1':'.42';item.style.transform=i===timelineIndex?'translateX(0)':'translateX(5px)';});
  const count=document.getElementById('timelineCount');if(count)count.textContent=String(timelineIndex+1).padStart(2,'0')+' / '+String(timelineItems.length).padStart(2,'0');
}
showTimeline(0);
document.getElementById('timelinePrev')?.addEventListener('click',()=>showTimeline(timelineIndex-1));
document.getElementById('timelineNext')?.addEventListener('click',()=>showTimeline(timelineIndex+1));

// Reveal sections as they enter the viewport for a paced, editorial scroll.
const revealTargets=document.querySelectorAll('.section-head,.about-grid,.case-feature,.case-card,.creative-item,.timeline article,.framework,.contact-inner,.proof-grid');
if('IntersectionObserver' in window){
  revealTargets.forEach(el=>el.classList.add('reveal-ready'));
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}else{revealTargets.forEach(el=>el.classList.add('is-visible'));}

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&roomOverlay?.classList.contains('open'))closeRoom();});


// Hire-me enquiry: prepare an email with the visitor's project details.
const enquiryForm=document.getElementById('enquiryForm');
if(enquiryForm){
  enquiryForm.addEventListener('submit',e=>{
    e.preventDefault();
    const data=new FormData(enquiryForm);
    const subject=encodeURIComponent('Portfolio enquiry — '+data.get('project'));
    const body=encodeURIComponent('Name: '+data.get('name')+'\nProject: '+data.get('project')+'\n\nDetails:\n'+data.get('message'));
    window.location.href='mailto:pramaniksubo@gmail.com?subject='+subject+'&body='+body;
  });
    }
