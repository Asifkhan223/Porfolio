const V=(id,title,category,desc,shape,duration)=>({id,title,category,desc,shape,duration,poster:category==='ai'?'assets/videos/portfolio-'+String(id).padStart(2,'0')+'.webp':'assets/videos/v'+String(id).padStart(2,'0')+'.webp',video:'assets/videos/v'+String(id).padStart(2,'0')+'.mp4'});
const videos=[
 V(13,'Bluebell Residence — Motion Film','ai','Cinematic property promotion with motion typography and architectural imagery.','portrait','0:12'),
 V(12,'Ajman Uptown — Townhouse Campaign','ai','Property launch film presenting townhouses, payment information and location.','portrait','0:23'),
 V(11,'Luxury Tower — Cinematic Campaign','ai','A cinematic vertical property campaign featuring architectural reveals, lifestyle imagery and a premium visual finish.','portrait','0:31'),
 V(2,'Al Ameerah — 2 Bedroom Apartment','ai','A mobile-first property film with an introduction through a social media reveal, interior views and smooth visual transitions.','portrait','0:55'),
 V(3,'Studio Apartment — Property Reel','ai','A short vertical property showcase combining an architectural introduction, transitions and apartment highlights.','portrait','0:21'),
 V(1,'EBDAA — Investment Explained','character','A character-led real estate investment explainer combining animated presenters, 3D environments and motion graphics.','square','1:07'),
 V(5,'Trading Platform — Animated Explainer','character','A 3D character-led corporate explainer with animated presentations, stage sets and branded visual storytelling.','landscape','0:56'),
 V(4,'Trading Tools — Character Campaign','character','A short animated promotional explainer using character animation and graphic overlays.','landscape','0:25'),
 V(9,'Retail Campaign — Billboard & Sale Reveal','promo','A fast-paced product and retail advertising montage with immersive billboard visuals and a bold sale reveal.','square','0:15'),
 V(6,'Forex — Dynamic Trading Promo','promo','A branded promotional edit featuring market graphics, energetic typography and short-form pacing.','landscape','0:25'),
 V(7,'MT5 — Kinetic Typography','promo','A typography-driven promotional edit, using animated words, contrasts and motion effects.','landscape','0:18'),
 V(8,'EBDAA — Premium Interiors Promo','ai','A property lifestyle montage featuring interior imagery and bold animated typography.','square','0:23'),
 V(10,'Modern Villa — Property Walkthrough','ai','A property walkthrough edit highlighting exterior architecture, interiors, kitchen fittings and branded end graphics.','classic','0:46')
];
const still=(id,title,category,desc,images,shape='square')=>({id,title,category,desc,images,shape,poster:'assets/'+images[0]+'.webp'});
const existing=[
 still('creek','Waterfront Living','design','A luxury property marketing creative for Ajman Creek Towers.',['creek'],'portrait'),
 still('national','UAE National Day','design','A festive campaign creative for Nextwave Investments.',['national'],'portrait'),
 still('lily','Lily Tower','design','A premium property advertising composition.',['lily'],'portrait'),
 still('flyer','Modern City Living','design','A real estate sales creative with a bold visual hierarchy.',['flyer'],'portrait'),
 still('living','Warm Minimalism','visual','AI-assisted interior visualization studies exploring light, materials and space.',['living','bedroom'],'landscape'),
 still('map','Location in Motion','visual','Sequential concept frames for an animated location reveal.',['map1','map2'],'portrait'),
 still('phone','The Social Reveal','visual','An AI-assisted storyboard frame for a mobile-first property reveal.',['phone'],'portrait'),
 {...still('reel','Al Ameerah — Property Film','ai','Previously featured cinematic real estate reel.',['reel'],'portrait'),video:'assets/reel.mp4',poster:'assets/videos/portfolio-reel.webp',duration:''}
];
const concept=(id,title,group,desc)=>({...still(id,title,'design',desc,['graphics/'+id],'portrait'),group,concept:true});
const designConcepts=[
 concept('aurel-residences','Aurel Residences','property','Luxury waterfront campaign · editorial typography and warm architectural imagery.'),
 concept('vita-care','Vita Care Clinic','health','Healthcare campaign · approachable visual identity and clear communication.'),
 concept('nova-diagnostics','Nova Diagnostics','health','Medical imaging campaign · futuristic environment and clean information design.'),
 concept('lumiere-dental','Lumière Dental','health','Dental CGI-style concept · translucent materials and refined typography.'),
 concept('elan-skin','Élan Skin Clinic','health','Premium skincare clinic campaign · editorial portrait and muted tones.'),
 concept('saffron-ember','Saffron & Ember','food','Fine dining campaign · cinematic lighting and elegant type.'),
 concept('kora-dining','Kōra — The Art of Flavour','food','Japanese dining concept · sculptural food composition and editorial type.'),
 concept('stack-house','Stack House — Built to Crave','food','Burger promotional creative · dynamic CGI-style product presentation.'),
 concept('pistachio-season','Pistachio Season','food','Beverage campaign · premium product styling and splash composition.'),
 concept('velvet-roast','Velvet Roast','food','Iced coffee campaign · warm tones and motion-inspired product styling.'),
 concept('urban-form','Urban Form — Step Into the New','retail','Footwear launch concept · futuristic product showcase.'),
 concept('weekend-drop','Weekend Drop','retail','Retail sale creative · energetic type and bold visual contrast.'),
 concept('aura-tech','Aura Tech — Sound Without Limits','retail','Electronics campaign · dramatic purple lighting and CGI-style presentation.'),
 concept('nacre-beauty','Nacre Beauty — The Glow Edit','retail','Beauty product campaign · luxurious materials and soft lighting.'),
 concept('beyond-limits','Beyond Limits','corporate','Automotive campaign · cinematic product lighting and dramatic contrast.'),
 concept('meridian-global','Meridian Global','corporate','Logistics campaign · strong typography and global trade imagery.')
];
const groups=[
 {id:'property',title:'Real Estate & Property Design',copy:'Luxury launches, property campaigns and sales creatives.'},
 {id:'health',title:'Healthcare & Wellness',copy:'Clinics, diagnostics, dental and skincare concepts.'},
 {id:'food',title:'Restaurants & Food & Beverage',copy:'Fine dining, coffee and food advertising.'},
 {id:'retail',title:'E-commerce & Product Advertising',copy:'Retail promotions, footwear, electronics and beauty.'},
 {id:'corporate',title:'Corporate & Automotive',copy:'Professional brand campaigns and automotive visuals.'},
 {id:'occasion',title:'Event & Occasion Campaigns',copy:'Celebratory and seasonal brand communication.'}
];
existing.filter(p=>p.category==='design').forEach(p=>p.group=p.id==='national'?'occasion':'property');
const showcase=(id,title,category,desc,folder,label)=>({...still(id,title,category,desc,[folder+'/'+id],'landscape'),concept:true,conceptLabel:label});
const branding=[
 showcase('velora','Velora — Luxury Real Estate','branding','A premium property identity concept with a sculptural gold logo, business cards, brochure and presentation folder.','branding','AI-assisted brand identity concept'),
 showcase('monve','Monvé — Luxury Monogram','branding','An elegant interwoven monogram, elevated packaging, garment label and retail stationery.','branding','AI-assisted brand identity concept'),
 showcase('nexora','Nexora — Technology Identity','branding','A bold geometric logo and electric-blue identity applied to digital devices and stationery.','branding','AI-assisted brand identity concept'),
 showcase('sera','SÉRA — Clean Beauty','branding','Botanical typography, a refined palette, skincare packaging and tactile brand applications.','branding','AI-assisted brand identity concept'),
 showcase('orbitra','Orbitra — Logistics Identity','branding','A dynamic corporate symbol, vehicle livery, packaging and business stationery.','branding','AI-assisted brand identity concept'),
 showcase('morrow','Morrow — Coffee Brand','branding','A warm sunrise-inspired logo applied to coffee packaging, cups, signage and wrapping.','branding','AI-assisted brand identity concept')
];
const architecture=[
 showcase('desert-villa','Desert Villa — Golden Hour','architecture','Luxury residential exterior with warm evening light, natural materials and an infinity pool.','architecture','AI-assisted architectural visualization concept'),
 showcase('waterfront-towers','Waterfront Towers — Blue Hour','architecture','A waterfront residential development study with illuminated façades, landscaping and water reflections.','architecture','AI-assisted architectural visualization concept'),
 showcase('tropical-resort','Arabian Sea — Tropical Resort','architecture','A hospitality concept with sculptural timber architecture, tropical landscaping and a bright coastal setting.','architecture','AI-assisted architectural visualization concept'),
 showcase('sunset-penthouse','Sunset Penthouse — Interior','architecture','A luxury interior visualization study with curved forms, soft ambient lighting and panoramic sea views.','architecture','AI-assisted architectural visualization concept')
];
const cats=[
 {id:'design',page:'graphic-design.html',title:'Graphic Design',copy:'Brand campaigns, social media creatives, posters and product advertising.',cover:'creek',tools:['Adobe Photoshop','Adobe Illustrator','Adobe InDesign','AI-assisted concepts'],skills:['Art direction','Typography','Photo manipulation','Social media design','Campaign layouts']},
 {id:'branding',page:'branding.html',title:'Branding & Logo Design',copy:'Visual identities, logos, packaging systems and brand mockups.',cover:'velora',tools:['Adobe Illustrator','Adobe Photoshop','Adobe InDesign'],skills:['Logo design','Visual identity','Typography','Packaging concepts','Brand presentations']},
 {id:'ai',page:'ai-real-estate.html',title:'Real Estate Videos',copy:'AI-assisted property films, cinematic reels and property walkthroughs.',cover:11,tools:['Kling AI','Google Vids','Adobe Premiere Pro','Adobe After Effects','ElevenLabs'],skills:['Cinematic editing','Architectural reveals','AI-assisted filmmaking','Property walkthroughs','Sound design']},
 {id:'character',page:'character-animation.html',title:'3D Character Animation',copy:'Cartoon-led explainers, 3D environments and character storytelling.',cover:5,tools:['SketchUp','Create Studio','iClone'],skills:['3D modeling','Character animation','Scene building','Motion graphics','Animated explainers']},
 {id:'promo',page:'promotional-videos.html',title:'Promotional & Trending Videos',copy:'Social campaigns, trading videos, product promos and motion design.',cover:9,tools:['Adobe Premiere Pro','Adobe After Effects','CapCut','AI-assisted editing'],skills:['Kinetic typography','Motion graphics','Social media reels','Promotional editing','Audio & transitions']},
 {id:'architecture',page:'architectural-visualization.html',title:'3D Architectural Visualization',copy:'Exterior, interior and architectural rendering concepts — residential and hospitality.',cover:'desert-villa',tools:['SketchUp','Lumion','Twinmotion'],skills:['Architectural modeling','Rendering','Lighting & materials','Exterior visualization','Interior visualization']},
 {id:'visual',page:'visualization.html',title:'3D & Visual Concepts',copy:'Interior visual studies and motion storyboards.',cover:'living',tools:['SketchUp','Lumion','Twinmotion','Blender','AI-assisted visualization'],skills:['Architectural visualization','Lighting & materials','Interior composition','Visual storyboarding']}
];
const all=[...videos,...designConcepts.filter(p=>p.group!=='property'),concept('property-new-1','Waterfront Villas','property','Real estate marketing creative.'),concept('property-new-2','Modern Townhouses','property','Real estate marketing creative.'),concept('property-new-3','Modern Villa Living','property','Real estate marketing creative.'),concept('property-new-4','Luxury Apartments','property','Real estate marketing creative.'),concept('property-new-5','Luxury UAE Living','property','Real estate marketing creative.'),concept('property-new-6','Property Campaign VI','property','Real estate marketing creative.'),concept('property-new-7','Property Campaign VII','property','Real estate marketing creative.'),concept('property-new-8','Property Campaign VIII','property','Real estate marketing creative.'),...branding,...architecture,...existing.filter(p=>!['lily','flyer'].includes(p.id))], cur=document.body.dataset.page, home=cur==='home', cat=cats.find(c=>c.id===cur);
const get=id=>all.find(p=>String(p.id)===String(id));
const play=(p,hero=false)=>`<button class="media ${p.shape} ${p.category==='design'?'design-media':''} ${hero?'hero-media':''}" data-open="${p.id}" aria-label="${p.video?'Play':'View'} ${p.title}"><img src="${p.poster}" alt="${p.title} preview" ${hero?'fetchpriority="high"':'loading="lazy"'} decoding="async">${p.video?'<span class="play" aria-hidden="true">▶</span>':''}${p.duration?'<span class="duration">'+p.duration+'</span>':''}</button>`;
const card=p=>`<article class="project reveal ${p.category==='design'?'design-card':''} ${['branding','architecture'].includes(p.category)?'wide-card':''}">${play(p)}<div class="project-info"><div><h3>${p.title}</h3><p>${p.desc}</p>${p.concept?'<span class="concept-label">'+(p.conceptLabel||'AI-assisted design concept')+'</span>':''}</div><button class="arrow" data-open="${p.id}" aria-label="Open ${p.title}">＋</button></div></article>`;
const category=c=>{const p=get(c.cover),n=all.filter(p=>p.category===c.id&&!p.previous).length;return `<a class="category reveal" href="${c.page}"><div class="cat-visual landscape"><img src="assets/covers-v6/${c.id==='ai'?'ai-v10':c.id}.webp" width="1920" height="1080" alt="" loading="lazy"><span class="arrow">+</span></div><div class="cat-info"><h3>${c.title}</h3><p>${c.copy}</p><span class="category-count">${n} ${['design','visual','architecture','branding'].includes(c.id)?'projects':'videos'}</span><div class="category-tools">${c.tools.slice(0,3).map(t=>'<span>'+t+'</span>').join('')}</div></div></a>`};
const toolkit=c=>`<section class="toolkit" aria-label="Creative toolkit"><div><h2>Creative toolkit</h2><p>Software and workflows in my wider creative practice.</p></div><div class="toolkit-details"><div><h3>Software</h3><div class="tool-chips">${c.tools.map(t=>`<span>${t}</span>`).join('')}</div>${c.id==='character'?'<p class="tool-roles">SketchUp — 3D scene modeling · Create Studio — animation and motion · iClone — character animation</p>':c.id==='architecture'?'<p class="tool-roles">SketchUp — modeling · Lumion and Twinmotion — real-time visualization and rendering. Featured architectural studies are AI-assisted concepts.</p>':''}</div><div><h3>Capabilities</h3><div class="tool-chips skill-chips">${c.skills.map(t=>`<span>${t}</span>`).join('')}</div></div></div></section>`;
const designGallery=()=>`<div class="design-intro"><p>Selected design concepts and campaign work. Open any creative to see the full artwork.</p><nav aria-label="Graphic design industries" class="industry-nav">${groups.map(g=>`<a href="#${g.id}">${g.title}</a>`).join('')}</nav></div>${groups.map(g=>`<section class="design-group" id="${g.id}"><div class="group-head"><h2>${g.title}</h2><p>${g.copy}</p></div><div class="project-grid graphic-grid">${all.filter(p=>p.category==='design'&&p.group===g.id).map(card).join('')}</div></section>`).join('')}`;
document.querySelector('header').innerHTML=`<div class="shell nav"><a class="brand" href="index.html" aria-label="Asif Khan home"><span class="mark">ak<span>.</span></span><span>ASIF KHAN<small>Creative portfolio</small></span></a><button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="navlinks"><span></span><span></span></button><nav id="navlinks"><a href="index.html#work">Work</a><a href="index.html#about">About</a><a href="index.html#projects">Projects</a><a class="nav-contact" href="#contact">Let's talk</a></nav></div>`;
const featured=get(11);
const galleryRows=[
 [get('property-new-1'),get('property-new-2'),get(5),get('property-new-3'),get('property-new-4'),get(13)],
 [get('property-new-5'),get(12),get('property-new-6'),get('property-new-7'),get(11),get('property-new-8')]
];
const marquee=()=>`<section class="motion-gallery" aria-label="Portfolio gallery">${galleryRows.map((row,i)=>`<div class="gallery-row" data-direction="${i===0?1:-1}"><div class="gallery-track">${[...row,...row].map((p,j)=>`<button class="gallery-tile" data-open="${p.id}" aria-label="${p.video?'Play':'View'} ${p.title}" ${j>=row.length?'tabindex="-1" aria-hidden="true"':''}><img src="${p.poster}" width="760" height="475" alt="" loading="lazy" decoding="async">${p.video?'<span class="play">▶</span>':''}</button>`).join('')}</div></div>`).join('')}</section>`;
const highlights=[{p:get('velora'),extra:[get('monve'),get('sera')]},{p:featured,extra:[get(2),get(3)]},{p:get('desert-villa'),extra:[get('waterfront-towers'),get('sunset-penthouse')]}];
const highlightCard=({p,extra},i)=>`<div class="highlight-slot" style="--stack-index:${i}"><article class="feature-card"><div class="feature-top"><div><span class="eyebrow">${cats.find(c=>c.id===p.category).title}</span><h3>${p.title}</h3><p>${p.desc}</p>${p.concept?'<span class="concept-label">'+p.conceptLabel+'</span>':''}</div><button type="button" class="button ghost" data-open="${p.id}">${p.video?'Play video':'View project'}</button></div><div class="feature-mosaic"><div class="feature-side">${extra.map(x=>play(x)).join('')}</div>${play(p)}</div></article></div>`;
document.querySelector('main').innerHTML=home?`
<section class="hero shell hero-pro"><div class="hero-title"><p class="location"><span></span> Dubai, United Arab Emirates</p><h1>Asif <em>Khan.</em></h1></div><div class="portrait-stage"><div class="portrait-ring" aria-hidden="true"></div><div class="portrait-frame"><img src="assets/profile/asif-portrait-v6.png" alt="Asif Khan, graphic designer and creative video editor" fetchpriority="high" loading="eager" decoding="sync"></div><div class="mascot-orbit"><div class="mascot-sprite" role="img" aria-label="Animated 3D designer drawing on a tablet"></div><span class="mascot-shadow" aria-hidden="true"></span><button class="mascot-toggle" type="button" aria-pressed="false" aria-label="Pause mascot animation" title="Pause animation">Ⅱ</button></div><div class="floating-cube" aria-hidden="true"></div></div><div class="hero-copy reveal"><p class="hero-kicker">DESIGN / MOTION / 3D</p><p class="role hero-role">Graphic Designer &amp;<br><em>Creative Video Editor.</em><br>3D Visualizer</p><p class="intro">I create visual identities, cinematic films and immersive 3D experiences for brands that want to stand out.</p></div><div class="hero-bottom"><div class="portrait-name"><strong>ASIF KHAN</strong><span>Creative professional · Dubai, UAE</span></div><button data-open="11" class="hero-film"><img src="assets/videos/v11.webp" alt="" loading="eager"><span><strong>Watch featured film</strong><small>Luxury Tower · 0:31</small></span><span class="film-play" aria-hidden="true">▶</span></button><div class="actions"><a class="button primary" href="#work">Explore portfolio</a><a class="button secondary" href="#contact">Hire me</a><a class="button secondary" href="assets/Asif-Khan-CV.pdf" download>Download CV</a></div></div></section>
<section class="shell upgrade-section" id="showreel"><p class="eyebrow">MOTION / SELECTED WORK</p><h2>Creative showreel.</h2><div class="upgrade-grid" style="grid-template-columns:minmax(0,1fr)">${card({...get(5),id:"showreel-playlist",poster:"assets/videos/character-showreel.webp",title:"3D Character Animation Showreel",desc:"Three animated films in one continuous showreel.",duration:"2:28"})}</div></section>${marquee()}
<section id="about" class="about"><div class="shell about-inner"><div><p class="eyebrow">ABOUT ME</p><h2>Ideas with purpose.<br><em>Details with impact.</em></h2></div><div><p class="about-motion-text">I'm Asif Khan, a multidisciplinary creative based in Dubai, UAE. I blend graphic design, creative video editing, AI visual workflows, brand identity and 3D animation to create polished, engaging content.</p><div class="experience-strip"><strong>6+</strong><span>Years of creative experience<br>Dubai, United Arab Emirates</span></div><div class="skills"><span>Graphic design</span><span>AI filmmaking</span><span>Video editing</span><span>3D character animation</span><span>Brand identity</span><span>Architectural visualization</span></div><div class="software-strip"><span>Photoshop</span><span>Illustrator</span><span>After Effects</span><span>Premiere Pro</span><span>SketchUp</span><span>Lumion</span><span>Twinmotion</span><span>CreateStudio Pro</span></div><a class="button primary" href="#contact">Get in touch</a></div></div><div class="about-orb orb-left" aria-hidden="true"></div><div class="about-orb orb-right" aria-hidden="true"></div></section>
<section class="shell upgrade-section" id="cases"><p class="eyebrow">FEATURED CASE STUDIES</p><h2>From concept to campaign.</h2><div class="upgrade-grid">${[ {...get(13),poster:"assets/videos/bluebell-portrait.webp"}, {...get(12),poster:"assets/videos/uptown-portrait.webp"} ].map(card).join('')}</div></section><section class="shell upgrade-section" id="services"><p class="eyebrow">WHAT I DO</p><h2>Creative services.</h2><div class="upgrade-grid">${[['01','Graphic design','Campaign artwork, brand identity and social media creatives.'],['02','Video & AI filmmaking','Cinematic property films, editing and motion graphics.'],['03','3D visualization','Architectural imagery and character animation.'],['04','Creative workflow','Brief → concept → production → refinement → delivery.']].map(x=>`<article class="service-card"><small>${x[0]}</small><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}</div></section><section class="work" id="work"><div class="shell"><div class="section-heading reveal"><div><p class="eyebrow">THE PORTFOLIO</p><h2>Explore by category<span>.</span></h2></div><p>From graphic design to cinematic motion, explore the disciplines and tools behind my work.</p></div><div class="category-grid">${[...cats].sort((a,b)=>["design","ai","character","branding","architecture","promo","visual"].indexOf(a.id)-["design","ai","character","branding","architecture","promo","visual"].indexOf(b.id)).map(category).join('')}</div></div></section>
<section class="selected" id="projects"><div class="shell"><div class="section-heading reveal"><div><p class="eyebrow">SELECTED PROJECTS</p><h2>Creative highlights<span>.</span></h2></div><p>Brand identities, cinematic motion and architectural visualization.</p></div><div class="feature-stack">${highlights.map(highlightCard).join('')}</div></div></section>`:`
<section class="shell collection"><a class="back" href="index.html#work">All categories</a><p class="eyebrow">PORTFOLIO</p><h1>${cat.title}<span>.</span></h1><p class="intro">${cat.copy}</p><nav class="category-nav" aria-label="Portfolio categories">${cats.map(c=>`<a href="${c.page}" ${cur===c.id?'aria-current="page"':''}>${c.title}</a>`).join('')}</nav>${cur==='design'?designGallery():`<div class="project-grid ${cur==='ai'?'real-estate-grid':['branding','architecture'].includes(cur)?'showcase-grid':''}">${all.filter(p=>p.category===cur).map(card).join('')}</div>`}${toolkit(cat)}</section>
<section class="shell related"><div class="section-heading"><h2>More work<span>.</span></h2></div><div class="related-links">${cats.filter(c=>c.id!==cur).map(c=>`<a href="${c.page}">${c.title}<span>+</span></a>`).join('')}</div></section>`;
document.querySelector('main').insertAdjacentHTML('beforeend',`<section class="shell contact" id="contact"><div class="contact-panel"><div><p class="eyebrow">LET'S CONNECT</p><h2>Let's create<br><em>something great.</em></h2><p>Have a project in mind? I'd love to hear from you.</p></div><div class="contact-links"><a href="assets/Asif-Khan-CV.pdf" target="_blank" rel="noopener"><strong>↓ &nbsp; View Resume</strong><span>PDF · Creative CV</span></a><a href="https://wa.me/971551590828" target="_blank" rel="noopener"><strong>↗ &nbsp; WhatsApp</strong><span>+971 55 159 0828</span></a><a href="mailto:asifkhan11311131@gmail.com"><strong>✉ &nbsp; Email</strong><span>asifkhan11311131@gmail.com</span></a></div></div></section>`);
document.querySelector('footer').innerHTML='<div class="shell footer-inner"><a class="brand" href="index.html"><span class="mark">ak<span>.</span></span><span>ASIF KHAN</span></a><span>Dubai, UAE · © 2026 Asif Khan</span><a href="#top">Back to top</a></div>';
const dialog=document.querySelector('dialog'), media=document.querySelector('#dialog-media');let trigger;
function openProject(p,el){trigger=el;document.querySelector('#dialog-title').textContent=p.title;document.querySelector('#dialog-desc').textContent=p.desc+(p.concept?' · '+(p.conceptLabel||'AI-assisted design concept'):'');media.replaceChildren();if(p.video){const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=p.poster;v.src=p.video;v.setAttribute('aria-label',p.title);media.append(v);v.addEventListener('error',()=>{const a=document.createElement('a');a.href=p.video;a.textContent='Open video directly';media.append(a)},{once:true});dialog.showModal();v.play().catch(()=>{});}else{p.images.forEach(s=>{const img=new Image();img.src='assets/'+s+'.webp';img.alt=p.title;media.append(img)});dialog.showModal();}document.body.classList.add('modal-open');document.querySelector('#close-dialog').focus()}
function openShowreel(el){
 const list=[5,1,4].map(get); let i=0;
 openProject(list[0],el); const v=media.querySelector('video');
 const update=()=>{document.querySelector('#dialog-title').textContent='3D Character Animation Showreel';document.querySelector('#dialog-desc').textContent=`${i+1} / ${list.length} · ${list[i].title}`;v.setAttribute('aria-label',list[i].title);};
 update(); v.addEventListener('ended',()=>{if(!dialog.open||closing)return;i=(i+1)%list.length;v.poster=list[i].poster;v.src=list[i].video;update();v.play().catch(()=>{});});
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-open]');if(el){if(el.dataset.open==='showreel-playlist')openShowreel(el);else openProject(get(el.dataset.open),el)}});
let closing=false;
function closeProject(){
 if(!dialog.open||closing)return;
 media.querySelector('video')?.pause();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){dialog.close();return;}
 closing=true;dialog.classList.add('is-closing');
 setTimeout(()=>{if(dialog.open)dialog.close();},170);
}
document.querySelector('#close-dialog').onclick=closeProject;
dialog.addEventListener('click',e=>{if(e.target===dialog)closeProject()});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeProject()});
dialog.addEventListener('close',()=>{closing=false;dialog.classList.remove('is-closing');media.querySelector('video')?.pause();media.replaceChildren();document.body.classList.remove('modal-open');trigger?.focus()});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navlinks');toggle.onclick=()=>{const o=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',o);toggle.setAttribute('aria-label',o?'Close menu':'Open menu')};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu')});
// Editorial, scroll-linked motion. The original content and layout are preserved.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const mobileMotion=matchMedia('(max-width:640px)');
const clamp=(x,min=0,max=1)=>Math.min(max,Math.max(min,x));
const easeOut=x=>1-Math.pow(1-x,2.35);
const flowCards=[...document.querySelectorAll('.project')];
const textTargets=[...document.querySelectorAll('.section-heading h2,.group-head h2,.collection>h1,.about-inner h2,.contact-panel h2,.hero-title h1,.toolkit h2')];
const softTargets=[...document.querySelectorAll('.hero-copy .role,.hero-copy .intro,.hero-copy .actions,.hero-film,.group-head>p,.toolkit-details,.contact-links,.related-links>a,.collection>.intro,.category-nav,.design-intro,.section-heading>p,.section-heading .eyebrow')];
function splitWords(el){
 if(el.dataset.words)return;
 el.dataset.words='true';let index=0;
 const dot=el.lastElementChild;if(dot&&dot.textContent==='.'&&dot.previousSibling?.nodeType===Node.TEXT_NODE){dot.previousSibling.nodeValue+='.';dot.remove();}
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const n of nodes){
  if(!n.nodeValue.trim())continue;
  const fragment=document.createDocumentFragment();
  for(const token of n.nodeValue.split(/(\s+)/)){
   if(!token)continue;
   if(/^\s+$/.test(token)){fragment.append(document.createTextNode(token));continue;}
   const word=document.createElement('span');word.className='motion-word';word.textContent=token;
   word.style.setProperty('--word-delay',Math.min(index++,11)*54+'ms');fragment.append(word);
  }
  n.replaceWith(fragment);
 }
}
function docTop(el){let top=0;for(let node=el;node;node=node.offsetParent)top+=node.offsetTop;return top;}
let cardData=[],motionFrame=0,enabled=false,measurePending=false,observer=null;
const stacks=[...document.querySelectorAll('.highlights-grid')];
function measureMotion(){
 if(!enabled)return;
 stacks.forEach(g=>g.classList.remove('motion-stack'));
 const viewport=window.innerHeight;
 cardData=flowCards.map(el=>{
   const peers=[...el.parentElement.children],i=peers.indexOf(el);
   const columns=Math.max(1,getComputedStyle(el.parentElement).gridTemplateColumns.split(' ').filter(x=>x&&x!=='none').length);
   const col=i%columns,fan=columns>1?((col-(columns-1)/2)/Math.max(1,(columns-1)/2)):(i%2?1:-1);
   return {el,y:docTop(el),height:el.offsetHeight,fan,stagger:columns>1?col*26:0,last:null};
 });
 if(mobileMotion.matches){
  stacks.forEach(g=>{
   const kids=[...g.querySelectorAll('.project')];
   if(kids.length>1&&kids.every(c=>c.offsetHeight<viewport-150)){
    g.classList.add('motion-stack');
    kids.forEach((c,i)=>c.style.setProperty('--stack-top',(82+i*12)+'px'));
   }
  });
 }
 measurePending=false;updateMotion();
}
function updateMotion(){
 motionFrame=0;if(!enabled)return;
 const h=window.innerHeight,y=window.scrollY,phone=mobileMotion.matches;
 for(const item of cardData){
  const top=item.y-y;
  // Cards settle upright when reaching the center of the viewport; scrolling back reverses the approach.
  const start=h*.96+item.stagger,end=h*(phone?.59:.50);
  const t=easeOut(clamp((start-top)/(start-end)));
  const v=1-t,key=v.toFixed(3);
  if(key===item.last)continue;item.last=key;
  const el=item.el;
  el.style.setProperty('--flow-y',(v*(phone?26:49)).toFixed(2)+'px');
  el.style.setProperty('--flow-scale',(1-v*(phone?.055:.105)).toFixed(4));
  el.style.setProperty('--flow-rx',(v*(phone?7:12)).toFixed(2)+'deg');
  el.style.setProperty('--flow-ry',(v*item.fan*(phone?3.5:12)).toFixed(2)+'deg');
  el.style.setProperty('--flow-opacity',(1-v*(phone?.27:.40)).toFixed(3));
  el.style.setProperty('--flow-image',(1+v*.035).toFixed(4));
  el.dataset.flowProgress=t.toFixed(2);
 }
}
function queueMotion(){if(enabled&&!motionFrame)motionFrame=requestAnimationFrame(updateMotion);}
function queueMeasure(){if(enabled&&!measurePending){measurePending=true;requestAnimationFrame(measureMotion)}}
function enableMotion(){
 if(enabled||reduceMotion.matches)return;
 enabled=true;document.documentElement.classList.add('editorial-motion');
 flowCards.forEach(el=>el.dataset.flow='true');
 textTargets.forEach(splitWords);
 if('IntersectionObserver'in window){
  observer=new IntersectionObserver(entries=>{
   const entering=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);
   entering.forEach((entry,i)=>{const el=entry.target;el.style.setProperty('--motion-delay',Math.min(i,3)*55+'ms');el.classList.add('editorial-enter');observer.unobserve(el)});
  },{threshold:.08,rootMargin:'0px 0px -12px 0px'});
  [...textTargets,...softTargets].forEach(el=>observer.observe(el));
 }
 measureMotion();document.fonts?.ready.then(queueMeasure);
}
function disableMotion(){
 enabled=false;cancelAnimationFrame(motionFrame);motionFrame=0;observer?.disconnect();document.documentElement.classList.remove('editorial-motion');
 flowCards.forEach(el=>{delete el.dataset.flow;el.removeAttribute('data-flow-progress')});
 [...textTargets,...softTargets].forEach(el=>el.classList.remove('editorial-enter'));
 stacks.forEach(g=>g.classList.remove('motion-stack'));
}
addEventListener('scroll',queueMotion,{passive:true});
addEventListener('resize',queueMeasure,{passive:true});
addEventListener('pageshow',queueMeasure);
if('ResizeObserver'in window)new ResizeObserver(queueMeasure).observe(document.querySelector('main'));
reduceMotion.addEventListener?.('change',e=>e.matches?disableMotion():enableMotion());
document.addEventListener('focusin',e=>{const card=e.target.closest('[data-flow]');if(card){card.style.setProperty('--flow-opacity','1')}});
enableMotion();

// Lightweight pointer tilt for a dimensional feel, only on a desktop mouse or trackpad.
if(!reduceMotion.matches&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 document.querySelectorAll('.category,.project').forEach(el=>{
   let frame=0;
   el.addEventListener('pointermove',e=>{
     if(e.pointerType==='touch'||reduceMotion.matches)return;
     cancelAnimationFrame(frame);const x=e.clientX,y=e.clientY;
     frame=requestAnimationFrame(()=>{const r=el.getBoundingClientRect();el.style.setProperty('--tilt-y',((x-r.left)/r.width-.5)*5+'deg');el.style.setProperty('--tilt-x',(.5-(y-r.top)/r.height)*5+'deg');});
   });
   el.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);el.style.removeProperty('--tilt-x');el.style.removeProperty('--tilt-y')});
 });
}

// Internal links get a short tap/click zoom before the next document opens.
let leaving=false;
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download')||reduceMotion.matches)return;
 const url=new URL(a.href,location.href);
 if(url.origin!==location.origin||!url.pathname.endsWith('.html')||url.pathname===location.pathname)return;
 e.preventDefault();
 if(leaving)return;leaving=true;
 a.classList.add('motion-selected');document.documentElement.classList.add('motion-leaving');
 setTimeout(()=>location.assign(url.href),170);
});
addEventListener('pageshow',()=>{leaving=false;document.documentElement.classList.remove('motion-leaving');document.querySelectorAll('.motion-selected').forEach(el=>el.classList.remove('motion-selected'))});


if(location.hash.length>1){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}))}

// Display the eight poses explicitly. No GIF/animated WebP decoder or autoplay permission needed.
const mascot=document.querySelector('.mascot-sprite'), mascotToggle=document.querySelector('.mascot-toggle');
if(mascot&&mascotToggle){
 const delays=[600,210,200,230,190,260,220,650];
 let frame=0,paused=reduceMotion.matches,timer;
 function show(){mascot.style.backgroundPosition=(frame/7*100)+'% 0';mascot.dataset.frame=String(frame);}
 function tick(){show();timer=setTimeout(()=>{frame=(frame+1)%8;tick()},delays[frame]);}
 function playState(){clearTimeout(timer);if(!paused&&!document.hidden)tick();}
 mascotToggle.addEventListener('click',()=>{paused=!paused;mascotToggle.setAttribute('aria-pressed',String(paused));mascotToggle.setAttribute('aria-label',paused?'Play mascot animation':'Pause mascot animation');mascotToggle.title=paused?'Play animation':'Pause animation';mascotToggle.textContent=paused?'▶':'Ⅱ';playState();});
 document.addEventListener('visibilitychange',playState);
 if(paused){mascotToggle.setAttribute('aria-pressed','true');mascotToggle.setAttribute('aria-label','Play mascot animation');mascotToggle.textContent='▶';} const preload=new Image();preload.onload=()=>{mascot.classList.add('loaded');playState()};preload.src='assets/profile/designer-frames-v6.png';if(preload.complete&&preload.naturalWidth){mascot.classList.add('loaded');playState();}
}

// Scroll-linked gallery and elastic portrait, with no third-party runtime.
if(home){
 const tracks=[...document.querySelectorAll('.gallery-row')];
 const paragraph=document.querySelector('.about-motion-text');
 const text=paragraph.textContent;paragraph.setAttribute('aria-label',text);
 const frag=document.createDocumentFragment();let chars=[];
 for(const part of text.split(/(\s+)/)){
  if(/^\s+$/.test(part)){frag.append(document.createTextNode(part));continue;}
  const word=document.createElement('span');word.className='about-word';word.setAttribute('aria-hidden','true');
  for(const ch of part){const span=document.createElement('span');span.className='about-char';span.textContent=ch;word.append(span);chars.push(span)}frag.append(word)
 }
 paragraph.replaceChildren(frag);
 const stack=document.querySelector('.feature-stack'),slots=[...document.querySelectorAll('.highlight-slot')];
 // Measure only when the layout changes. Scrolling uses cached geometry and
 // updates only the currently visible section with compositor transforms.
 const gallery=document.querySelector('.motion-gallery');
 let darkFrame=0,geometryDirty=true,measureState=null,lastText=-1,lastScale=[],lastX=[];
 function measureDark(){
  const y=scrollY,h=innerHeight;
  const galleryRect=gallery.getBoundingClientRect(),aboutRect=paragraph.getBoundingClientRect();
  const stacking=!reduceMotion.matches&&innerWidth>=850&&h>=740&&slots.every(s=>s.firstElementChild.offsetHeight<h-165);
  stack.classList.toggle('stacking',stacking);
  const stackRect=stack.getBoundingClientRect();
  measureState={h,stacking,galleryTop:galleryRect.top+y,galleryHeight:galleryRect.height,
    aboutTop:aboutRect.top+y,aboutHeight:aboutRect.height,stackTop:stackRect.top+y,stackHeight:stackRect.height,
    rows:tracks.map(row=>{const track=row.firstElementChild;
      const gap=parseFloat(getComputedStyle(track).columnGap)||0;
      return {track,dir:Number(row.dataset.direction),period:(track.scrollWidth+gap)/2};
    })};
  geometryDirty=false;
 }
 function darkMotion(){
  darkFrame=0;
  if(reduceMotion.matches){
   paragraph.classList.remove('scroll-text');stack.classList.remove('stacking');
   tracks.forEach(row=>row.firstElementChild.style.removeProperty('transform'));
   slots.forEach(slot=>slot.firstElementChild.style.removeProperty('--stack-scale'));
   geometryDirty=true;lastText=-1;lastScale=[];lastX=[];return;
  }
  if(geometryDirty||!measureState)measureDark();
  const {h,galleryTop,galleryHeight,aboutTop,aboutHeight,stacking,stackTop,stackHeight,rows}=measureState;
  const y=scrollY,visible=galleryTop-y<h+50&&galleryTop-y+galleryHeight>-50;
  if(visible||lastX.length===0){
   const offset=clamp(y+h-galleryTop,0,h+galleryHeight)*.25;
   rows.forEach(({track,dir,period},i)=>{
    if(!period)return;
    const x=-((period+((dir===1?-offset:offset)+220)%period)%period);
    const rounded=Math.round(x*10)/10;
    if(lastX[i]!==rounded){track.style.transform='translate3d('+rounded+'px,0,0)';lastX[i]=rounded;}
   });
  }
  const progress=clamp((h*.85-(aboutTop-y))/(h*.70+aboutHeight*.2));
  const step=Math.round(progress*100);
  if(aboutTop-y<h && aboutTop-y+aboutHeight>0 && step!==lastText){
   paragraph.classList.add('scroll-text');
   const old=lastText;lastText=step;
   chars.forEach((c,i)=>{
    const begin=.85*i/Math.max(1,chars.length-1);
    const opacity=(.32+.68*clamp((step/100-begin)/.15)).toFixed(2);
    if(old<0||opacity!==c.dataset.fade){c.style.setProperty('--char-opacity',opacity);c.dataset.fade=opacity;}
   });
  }
  if(stacking&&stackTop-y<h&&stackTop-y+stackHeight>0){
   const scales=slots.map((slot,i)=>slots[i+1]?(1-.045*clamp((h*.82-slots[i+1].getBoundingClientRect().top)/(h*.6))).toFixed(4):'1');
   scales.forEach((scale,i)=>{if(lastScale[i]!==scale){slots[i].firstElementChild.style.setProperty('--stack-scale',scale);lastScale[i]=scale;}});
  }else if(!stacking&&lastScale.length){slots.forEach(slot=>slot.firstElementChild.style.removeProperty('--stack-scale'));lastScale=[];}
 }
 const queueDark=()=>{if(!darkFrame)darkFrame=requestAnimationFrame(darkMotion)};
 const refreshDark=()=>{geometryDirty=true;lastX=[];queueDark()};
 addEventListener('scroll',queueDark,{passive:true});
 addEventListener('resize',refreshDark,{passive:true});
 addEventListener('pageshow',refreshDark);
 reduceMotion.addEventListener?.('change',refreshDark);
 document.fonts?.ready.then(refreshDark);
 if('ResizeObserver'in window)new ResizeObserver(refreshDark).observe(document.querySelector('main'));
 queueDark();
 if('IntersectionObserver'in window&&!reduceMotion.matches){const ob=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('category-enter');ob.unobserve(e.target)}})},{threshold:.15});document.querySelectorAll('.work .category').forEach(e=>ob.observe(e))}
 const hero=document.querySelector('.hero-pro'),portrait=document.querySelector('.portrait-frame');
 if(matchMedia('(pointer:fine) and (hover:hover)').matches){hero.addEventListener('pointermove',e=>{if(reduceMotion.matches)return;const r=portrait.getBoundingClientRect();const dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;portrait.style.setProperty('--magnet-x',clamp(dx/15,-22,22)+'px');portrait.style.setProperty('--magnet-y',clamp(dy/20,-18,18)+'px')});hero.addEventListener('pointerleave',()=>{portrait.style.removeProperty('--magnet-x');portrait.style.removeProperty('--magnet-y')})}
}
