/*
  HG Studios project library
  ---------------------------
  Add: duplicate a project object and change its fields. Put the asset in /assets.
  Remove: delete the project object.
  Supported categories: still, motion, video-editing, 3d, uiux, front-end.
  Supported types: image, video, youtube.
*/
const PROJECTS = [
  {id:'motion-aquasense-learning',title:'aquaSense+ — How to Use the Learning Feature',category:'motion',label:'Motion Graphics / Product Explainer',type:'youtube',src:'IzDsH82_Es8',url:'https://youtube.com/shorts/IzDsH82_Es8',description:'A step-by-step explainer video showing users how to use the Learning feature in aquaSense+.',tools:'Motion Graphics / Video Editing'},
  {id:'motion-aquasense-intro',title:'aquaSense+ — Digitising Aquaculture',category:'motion',label:'Motion Graphics / Brand Explainer',type:'youtube',src:'bPcEV2e40gs',thumbnail:'assets/motion/aquaSense+ intro-Cover.jpg',url:'https://youtube.com/shorts/bPcEV2e40gs',description:'A motion-graphics introduction to aquaSense+, a digital platform designed to digitise aquaculture through smarter farm management, digital records, financial tracking, production monitoring, analytics and market access.',tools:'Motion Graphics / Video Editing'},
{id:'still-01',title:'Wedding Anniversary Creative',category:'still',label:'Still / Design',type:'image',src:'assets/still-01.webp',description:'A social and event-focused visual composition.',tools:'Photoshop / CorelDRAW'},
{id:'still-02',title:'Editorial Layout',category:'still',label:'Still / Design',type:'image',src:'assets/still-02.webp',description:'Editorial-style composition built for clear visual hierarchy.',tools:'Photoshop / CorelDRAW'},
{id:'still-03',title:'Campaign Creative',category:'still',group:'promotional',label:'Still / Design',type:'image',src:'assets/still-03.webp',description:'Promotional creative designed for social communication.',tools:'Photoshop / CorelDRAW'},
{id:'still-21',title:'OBW Studios — Professional Videography Services',category:'still',group:'promotional',label:'Graphic Design / Promotional Campaign',type:'image',src:'assets/still-21.webp',description:'A promotional flyer for OBW Studios showcasing professional videography services, event coverage, fashion and lifestyle shoots, brand shoots, content creation and video editing. The composition uses a cinematic equipment-led visual direction with a strong service hierarchy.',tools:'Photoshop / CorelDRAW'},
{id:'still-22',title:'OBW Studios — Videography Campaign',category:'still',group:'promotional',label:'Graphic Design / Promotional Campaign',type:'image',src:'assets/still-22.webp',description:'An alternative videography campaign creative that places the subject and camera setup at the centre of the visual story while maintaining clear service information and contact details.',tools:'Photoshop / CorelDRAW'},
{id:'still-23',title:'RosheAgro — Fresh from Farm to Table',category:'still',group:'promotional',label:'Graphic Design / Food & Agriculture',type:'image',src:'assets/still-23.webp',description:'A product-focused campaign for RosheAgro promoting fresh-farmed tilapia and catfish, with a direct WhatsApp call to action and a strong freshness-led visual identity.',tools:'Photoshop / CorelDRAW'},
{id:'still-24',title:'Khaled Ayobola — 4th Birthday & Learning Design',category:'still',group:'birthday',label:'Graphic Design / Birthday & Educational',type:'image',src:'assets/still-24.webp',description:'A personalised fourth-birthday design combining a celebratory portrait layout with a multiplication-table learning panel, balancing playful visual elements with practical educational content.',tools:'Photoshop / CorelDRAW'},
{id:'still-25',title:'Only Sharpened Skills — Create Exceptional Value',category:'still',label:'Graphic Design / Typography',type:'image',src:'assets/still-25.webp',description:'A minimalist typographic motivational composition using a sculptural sharpened-pencil concept to reinforce the message of developing skills and creating exceptional value.',tools:'Photoshop / CorelDRAW'},
  
  
  
  {id:'still-04',title:'Social Media Creative',category:'still',label:'Still / Design',type:'image',src:'assets/still-04.webp',description:'Social-first visual design with a strong headline hierarchy.',tools:'Photoshop / CorelDRAW'},
  {id:'still-06',title:'Social Campaign',category:'still',label:'Still / Design',type:'image',src:'assets/still-06.webp',description:'Campaign artwork for digital distribution.',tools:'Photoshop / CorelDRAW'},
  {id:'still-07',title:'Event Creative',category:'still',label:'Still / Design',type:'image',src:'assets/still-07.webp',description:'Event-focused visual communication.',tools:'Photoshop / CorelDRAW'},
  {id:'still-08',title:'Brand Communication',category:'still',label:'Still / Design',type:'image',src:'assets/still-08.webp',description:'Branded social content with a clear visual system.',tools:'Photoshop'},
  {id:'still-10',title:'Social Media Creative',category:'still',label:'Still / Design',type:'image',src:'assets/still-10.webp',description:'A concise social graphic focused on visual impact.',tools:'Photoshop'},
  {id:'still-12',title:'Anniversary Creative',category:'still',label:'Still / Design',type:'image',src:'assets/still-12.webp',description:'Celebratory social design.',tools:'Photoshop'},
  {id:'still-13',title:'Jumia E-commerce Clone',category:'front-end',label:'Front-End / E-commerce',type:'image',src:'https://github.com/user-attachments/assets/0cdf5e3e-12dc-42bb-ba48-7a89e9276b88',url:'https://hgstudios.github.io/Jumia-Clone/',description:'A frontend clone of the Jumia e-commerce experience. I built it as part of my frontend development practice to strengthen UI/UX, responsive layout implementation, navigation, product grids and marketplace-style interfaces.',tools:'HTML / CSS',linkLabel:'Visit live website ↗'},
  {id:'web-02',title:'YouTube Clone (HTML & CSS)',category:'front-end',label:'Front-End / Responsive Design',type:'image',src:'https://raw.githubusercontent.com/HGSTUDIOS/youtube-clone-html-css/main/screenshot.png',url:'https://hgstudios.github.io/youtube-clone-html-css/',description:'A clean, responsive recreation of the YouTube homepage built without JavaScript. I built it to practise frontend layout structuring, responsive design, Flexbox, CSS Grid, navigation and modern interface implementation.',tools:'HTML5 / CSS3 / Flexbox / Grid',linkLabel:'Visit live website ↗'},
  {id:'web-03',title:'JavaScript Product Search',category:'front-end',label:'Front-End / JavaScript',type:'image',src:'https://raw.githubusercontent.com/HGSTUDIOS/Javascript-Product-Search/main/assets/Images/screenshot1.png',url:'https://hgstudios.github.io/Javascript-Product-Search/',description:'A dynamic product-search web app designed to mimic the browsing and search experience of an e-commerce platform. I built it to practise JavaScript-driven interactions including instant search, category filtering, price sorting, responsive layouts and interactive product cards.',tools:'HTML5 / CSS3 / JavaScript',linkLabel:'Visit live website ↗'},

  {id:'still-18',  title:'Birthday Celebration Creative',  category:'still',group:'birthday',  label:'Graphic Design',  type:'image',  src:'assets/daystar-birthday-design-01.jpg',  description:'Birthday celebration artwork designed with a bold editorial composition and personalised visual treatment.',  tools:'Photoshop / CorelDRAW'  },
  {id:'still-19', title:'Birthday Portrait Design',  category:'still',group:'birthday',  label:'Graphic Design', type:'image',  src:'assets/daystar-birthday-design-02.jpg',  description:'Premium birthday portrait artwork combining photography, typography and elegant visual styling.',  tools:'Photoshop / CorelDRAW'  },
  {id:'still-20',  title:'Wedding Anniversary Creative', category:'still', label:'Graphic Design', type:'image', src:'assets/daystar-wedding-anniversary-01.jpg', description:'Wedding anniversary social media artwork created for Daystar Christian Centre, Mowokekere.', tools:'Photoshop / CorelDRAW' },
  

  
  
  
  
  

  {id:'motion-01',title:'Church Advert',category:'motion',label:'Motion Graphics',type:'youtube',src:'ET58YflUUX8',thumbnail:'assets/motion/motion-1.png', url:'https://youtu.be/ET58YflUUX8',description:'Animated social content combining typography, timing and visual transitions.',tools:'Capcut / Premiere Pro'},
  {id:'motion-02',title:'ProEducArt',category:'motion',label:'Motion Graphics',type:'youtube',src:'PI5UREqa0-E', thumbnail:'assets/motion/motion-2.jpg', url:'https://youtu.be/PI5UREqa0-E', description:'Motion-led educational/promotional content.',tools:'Capcut / Premiere Pro'},
  

  {id:'3d-04',title:'Character Posing Animation',category:'3d',label:'3D / Character Animation',type:'video',src:'assets/Posing Animation.mkv',poster:'assets/posing-animation-thumb.jpg',description:'A short character animation study focused on posing and body language. The model moves through a series of distinct poses, using balance, silhouette and controlled movement to explore character presentation.',tools:'Blender'},
  {id:'3d-05',title:'Low-Poly Island Escape',category:'3d',label:'3D / Environment',type:'image',src:'assets/LOW-POLY-ISLAND.jpg',description:'A stylized low-poly tropical island scene featuring three palm trees, a small wooden boat, a sandy island and surrounding reflective water beneath a soft cloud-filled sky.',tools:'Blender'},
  {id:'3d-06',title:'Nigerian Flag — 3D Cloth Animation',category:'3d',label:'3D / Animation',type:'video',src:'assets/3D Flag Animation.mkv',poster:'assets/3d-flag-animation-thumb.jpg',description:'A 3D simulation of the Nigerian flag waving on a flagpole. The animation focuses on cloth movement, folds, lighting and a grounded studio-style environment with realistic shadowing.',tools:'Blender'},
  {id:'3d-07',title:'Pepsi Can Product Animation',category:'3d',label:'3D / Product Animation',type:'video',src:'assets/Pepsi Product Animation.mkv',poster:'assets/pepsi-product-animation-thumb.jpg',description:'A short product animation featuring a Pepsi can rotating in place against a dark background. The exercise focuses on product presentation, smooth motion, lighting and reflective materials.',tools:'Blender'},

  {id:'3d-01',title:'Low-Poly House',category:'3d',label:'3D / Blender',type:'image',src:'assets/3d-01.webp',description:'3D environment study.',tools:'Blender'},
  {id:'3d-02',title:'3D Low-poly Room',category:'3d',label:'3D / Blender',type:'image',src:'assets/3d-02.webp',description:'Character modelling study.',tools:'Blender'},
  {id:'3d-03',title:'3D Low-poly Room',category:'3d',label:'3D / Blender',type:'image',src:'assets/3d-03.webp',description:'Environment and composition study.',tools:'Blender'},

  {id:'video-01',title:'Flash Race — Trailer',category:'video-editing',label:'Video Editing / VFX',type:'youtube',src:'Q1NSSibGbSc',url:'https://youtu.be/Q1NSSibGbSc',description:'A trailer edit combining pacing, effects and cinematic presentation.',tools:'Premiere Pro / VFX'},
  {id:'video-02',title:'Do You Know? — Insects',category:'video-editing',label:'Video Editing / Social',type:'youtube',src:'VubP-G9_hWM',url:'https://youtu.be/VubP-G9_hWM',description:'Short-form educational content designed for social platforms.',tools:'Video Editing / Motion Graphics'},
  {id:'video-03',title:'Blender Basics for Beginners',category:'video-editing',label:'Video / Education',type:'youtube',src:'Mg5HOixIdls',url:'https://youtu.be/Mg5HOixIdls',description:'Educational video content introducing Blender fundamentals.',tools:'Blender / Video Editing'},
  

  {id:"admin-aquasense-boxing-day-1798306556113",title:"aquaSense Boxing Day",category:'still',group:"season-greetings",label:"Graphic Design / Seasonal",type:'image',src:"assets/still/admin-aquasense-boxing-day-1798306556113.jpg",description:"hi",tools:'Photoshop / CorelDRAW'},
];

const CATEGORY_LABELS={all:'All',still:'Still / Design',motion:'Motion Graphics','video-editing':'Video Editing','3d':'3D / Blender',uiux:'UI / UX','front-end':'Front-End'};
const STILL_GROUPS=[
  {id:'birthday',title:'Birthday Flyers',description:'Birthday celebrations, portraits and personalised designs.'},
  {id:'new-month',title:'Happy New Month',description:'Monthly greeting and new-month creatives.'},
  {id:'season-greetings',title:'Season’s Greetings',description:'Festive, holiday and seasonal greeting designs.'},
  {id:'promotional',title:'Promotional Flyers',description:'Business promotions, products, services and campaigns.'},
  {id:'uncategorised',title:'Other Still Designs',description:'Existing designs not yet assigned to one of the four flyer groups.'}


  {id:"admin-rosheagro-fish-bonanza-1798308662929",title:"Rosheagro Fish Bonanza",category:'still',group:"promotional",label:"Graphic Design / Promotional",type:'image',src:"assets/still/admin-rosheagro-fish-bonanza-1798308662929.jpg",description:"Project Overview:\n[What is this project, and what was it created for?]\n\nCreative Direction:\n[Describe the concept, visual approach, style or storytelling.]\n\nExecution:\n[Explain the process, techniques and important production details.]\n\nTools Used:\n[List the software and tools used.]\n\nOutcome:\n[Describe the final result or value delivered.]",tools:'Photoshop / CorelDRAW'},

  {id:"admin-rosheagro-bonanza-1798316239911",title:"Rosheagro Bonanza",category:'still',group:"promotional",label:"Graphic Design / Promotional",type:'image',src:"assets/still/admin-rosheagro-bonanza-1798316239911.png",description:"Design to meet the needs of the customers in a way they can easily relate to.",tools:'Photoshop / CorelDRAW'},

];
const grid=document.getElementById('projectGrid');
const filters=document.getElementById('projectFilters');
const count=document.getElementById('projectCount');
let active=new URLSearchParams(location.search).get('category')||'all';
let activeStillGroup=new URLSearchParams(location.search).get('group')||'';
if(!CATEGORY_LABELS[active]) active='all';
if(!STILL_GROUPS.some(g=>g.id===activeStillGroup)) activeStillGroup='';
function setFilter(key){
  active=key;activeStillGroup='';
  history.replaceState(null,'',key==='all'?'projects.html':`projects.html?category=${encodeURIComponent(key)}`);
  document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===key));
  renderProjects();
}
Object.entries(CATEGORY_LABELS).forEach(([key,label])=>{
  const b=document.createElement('button');
  b.className='filter'+(key===active?' active':'');b.dataset.filter=key;b.textContent=label;
  b.addEventListener('click',()=>setFilter(key));
  filters.appendChild(b);
});

function mediaMarkup(p){
  if(p.type==='youtube') return `<button class="project-media media-button youtube-thumb" data-id="${p.id}" aria-label="Watch ${p.title}"><img src="${p.thumbnail || `https://img.youtube.com/vi/${p.src}/hqdefault.jpg`}" alt="${p.title} YouTube thumbnail" loading="lazy"><span class="youtube-overlay"><span class="youtube-play">▶</span><small>WATCH</small></span></button>`;
  if(p.type==='instagram') return `<div class="project-media instagram-project"><iframe src="https://www.instagram.com/reel/${p.src}/embed/" title="${p.title}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>`;
  if(p.type==='video') return `<button class="project-media media-button" data-id="${p.id}" aria-label="Open ${p.title}"><video muted playsinline preload="metadata" poster="${p.poster||''}"><source src="${p.src}"></video><span class="play-badge">▶</span></button>`;
  return `<button class="project-media media-button" data-id="${p.id}" aria-label="Open ${p.title}"><img src="${p.src}" alt="${p.title}" loading="lazy"></button>`;
}

function renderProjects(){
  const stillItems=PROJECTS.filter(p=>p.category==='still');
  const assigned=stillItems.filter(p=>p.group);
  const unassigned=stillItems.filter(p=>!p.group);
  const groupCounts=Object.fromEntries(STILL_GROUPS.map(g=>[g.id,stillItems.filter(p=>(p.group||'uncategorised')===g.id).length]));
  if(active==='still'){
    if(!activeStillGroup){
      count.textContent=`${stillItems.length} designs · ${STILL_GROUPS.length} collections`;
      grid.innerHTML=STILL_GROUPS.map(g=>{
        const items=stillItems.filter(p=>(p.group||'uncategorised')===g.id);
        const cover=items[0];
        const preview=cover?`<img class="collection-cover-image" src="${cover.src}" alt="${g.title} collection cover" loading="lazy">`:'<div class="collection-empty"><span>HG</span><small>COLLECTION</small></div>';
        return `<article class="project-card collection-card reveal"><button class="collection-open" data-group="${g.id}" aria-label="Open ${g.title}"><div class="collection-preview">${preview}<span class="collection-count">${items.length} ${items.length===1?'design':'designs'}</span></div><div class="work-meta"><span>STILL / DESIGN COLLECTION</span><strong>${g.title}</strong><p>${g.description}</p><span class="collection-link">Explore collection ↗</span></div></button></article>`;
      }).join('');
      document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
      document.querySelectorAll('.collection-open').forEach(btn=>btn.addEventListener('click',()=>{
        activeStillGroup=btn.dataset.group;
        history.replaceState(null,'',`projects.html?category=still&group=${encodeURIComponent(activeStillGroup)}`);
        renderProjects();
      }));
      return;
    }
    const group=STILL_GROUPS.find(g=>g.id===activeStillGroup);
    const visible=stillItems.filter(p=>(p.group||'uncategorised')===activeStillGroup);
    count.innerHTML=`<button class="collection-back" id="backToCollections">← All collections</button> · ${visible.length} designs`;
    grid.innerHTML=`<div class="collection-heading"><span>STILL / DESIGN</span><h2>${group.title}</h2><p>${group.description}</p></div>`+visible.map(p=>`<article class="project-card reveal"><div>${mediaMarkup(p)}</div><div class="work-meta"><span>${p.label}</span><strong>${p.title}</strong><button class="details-link" data-details="${p.id}">View project ↗</button></div></article>`).join('');
    document.getElementById('backToCollections').addEventListener('click',()=>{
      activeStillGroup='';history.replaceState(null,'','projects.html?category=still');renderProjects();
    });
  }else{
    const visible=PROJECTS.filter(p=>active==='all'||p.category===active);
    count.textContent=`${visible.length} ${visible.length===1?'project':'projects'}`;
    grid.innerHTML=visible.map(p=>`<article class="project-card reveal ${p.category==='front-end'?'web-project':''}"><div>${mediaMarkup(p)}</div><div class="work-meta"><span>${p.label}</span><strong>${p.title}</strong><button class="details-link" data-details="${p.id}">View project ↗</button></div></article>`).join('');
  }
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  document.querySelectorAll('.media-button').forEach(btn=>btn.addEventListener('click',()=>openMedia(PROJECTS.find(p=>p.id===btn.dataset.id))));
  document.querySelectorAll('.details-link').forEach(btn=>btn.addEventListener('click',e=>{e.stopPropagation();openProjectDetails(PROJECTS.find(p=>p.id===btn.dataset.details));}));
}

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.08});
function openMedia(p){
  const box=document.getElementById('lightbox'),content=document.getElementById('lightboxContent');
  if(p.type==='youtube'){
    const box=document.getElementById('detailModal');
    openProjectDetails(p);
    return;
  }
  content.innerHTML=p.type==='video'?`<div class="viewer-shell"><video class="lightbox-video" controls autoplay poster="${p.poster||''}"><source src="${p.src}" type="video/mp4"></video><div class="viewer-caption"><b>${p.title}</b><span>${p.label}</span></div></div>`:`<div class="viewer-shell"><img src="${p.src}" alt="${p.title}"><div class="viewer-caption"><b>${p.title}</b><span>${p.label}</span></div></div>`;
  box.classList.add('open');box.setAttribute('aria-hidden','false');
}
function openProjectDetails(p){
  const box=document.getElementById('detailModal'),content=document.getElementById('detailContent');
  content.innerHTML=`<div class="detail-media">${p.type==='video'?`<video controls poster="${p.poster||''}"><source src="${p.src}" type="video/mp4"></video>`:p.type==='youtube'?`<div class="yt-wrap"><iframe src="https://www.youtube.com/embed/${p.src}?rel=0&modestbranding=1" title="${p.title}" allowfullscreen></iframe></div>`:p.type==='instagram'?`<div class="instagram-detail"><iframe src="https://www.instagram.com/reel/${p.src}/embed/" title="${p.title}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>`:`<img src="${p.src}" alt="${p.title}">`}</div><div class="detail-copy"><div class="section-kicker">${p.label}</div><h2>${p.title}</h2><p>${p.description||''}</p><p class="detail-tools"><strong>Tools</strong>${p.tools||'—'}</p>${p.url?`<a class="button primary" href="${p.url}" target="_blank" rel="noopener">${p.linkLabel||"Visit live website ↗"}</a>`:''}</div>`;
  box.classList.add('open');box.setAttribute('aria-hidden','false');
}
function closeLayer(id){const box=document.getElementById(id);box.classList.remove('open');box.setAttribute('aria-hidden','true');box.querySelector('[id$="Content"]')?.replaceChildren();}

document.querySelector('.lightbox-close')?.addEventListener('click',()=>closeLayer('lightbox'));
document.querySelector('.detail-close')?.addEventListener('click',()=>closeLayer('detailModal'));
document.getElementById('lightbox')?.addEventListener('click',e=>{if(e.target.id==='lightbox')closeLayer('lightbox')});
document.getElementById('detailModal')?.addEventListener('click',e=>{if(e.target.id==='detailModal')closeLayer('detailModal')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeLayer('lightbox');closeLayer('detailModal')}});
renderProjects();
