'use client';
import {useState,useRef,useEffect} from 'react';
import {ArrowUpRight,ArrowRight,ArrowLeft,ArrowDown,Menu,X,Code2,Scissors,ShoppingBag,Globe,BarChart3,Layers,Plus,Check,Play,Pause,Quote} from 'lucide-react';
import {projects, type Project} from './projects';
const mobileHeroServices=[
  {name:'Web Development',type:'WEBSITES & DIGITAL EXPERIENCES',image:'/studio-service-web-premium.avif'},
  {name:'Shopify & E-commerce',type:'COMMERCE & STOREFRONTS',image:'/studio-service-shopify-premium.avif'},
  {name:'Custom Software & SaaS',type:'PRODUCTS & SYSTEMS',image:'/studio-service-saas-premium.avif'},
  {name:'Video Editing & Content',type:'POST-PRODUCTION & CONTENT',image:'/studio-service-video-premium.avif'},
  {name:'Digital Marketing',type:'GROWTH & CAMPAIGNS',image:'/studio-service-marketing-premium.avif'},
  {name:'Social Media Management',type:'CONTENT & COMMUNITY',image:'/studio-service-social-premium.avif'}
];
const services=[{icon:Scissors,name:'Video editing & clipping',href:'/services/video-editing/',text:'From the first frame to the final cut. Videos that hold attention and tell your story.',tags:['Short-form & reels','YouTube & podcasts','Ads & brand films','Captions & motion']},{icon:Code2,name:'Custom software & SaaS',href:'/services/custom-software-development/',text:'Turn a complex business workflow into a product that feels effortless to use.',tags:['SaaS platforms','CRMs & dashboards','APIs & integrations','Workflow automation']},{icon:ShoppingBag,name:'Shopify & e-commerce',href:'/services/shopify-development/',text:'Distinctive storefronts that make discovering, choosing and buying feel natural.',tags:['Custom Liquid themes','Shopify OS 2.0','WooCommerce','Store improvements']},{icon:Globe,name:'Websites & digital experiences',href:'/services/web-development/',text:'A considered digital home for your brand, built around your audience and goals.',tags:['WordPress','Webflow & Framer','Responsive design','Landing pages']},{icon:BarChart3,name:'Digital marketing',href:'/services/digital-marketing/',text:'Connect your brand with the right audience through purposeful creative and campaigns.',tags:['Campaign strategy','Ad creatives','Content planning','Performance reporting']},{icon:Layers,name:'Social media management',href:'/services/social-media-management/',text:'Keep your presence consistent, your content moving and your community connected.',tags:['Account handling','Content calendars','Publishing','Community management']}];
const serviceImages=[{src:'/video-editing-workspace.webp',width:1400,height:788,alt:'Professional video editing workstation and timeline',label:'VIDEO & CONTENT'},{src:'/realestate.webp',width:1348,height:595,alt:'Real Estate Operations software dashboard from our portfolio',label:'SOFTWARE & SAAS'},{src:'/karma-kreations.webp',width:1348,height:926,alt:'Karma Kreations by Nitu Shopify storefront',label:'SHOPIFY & COMMERCE'},{src:'/webflow1.webp',width:1600,height:730,alt:'Agile by Design website from our portfolio',label:'WEB EXPERIENCES'},{src:'/service-marketing.webp',width:1200,height:855,alt:'Laptop displaying marketing analytics on a desk',label:'STRATEGY & GROWTH'},{src:'/service-social.webp',width:1200,height:800,alt:'Browsing a social media content grid on a smartphone',label:'SOCIAL & COMMUNITY'}];
const categories=['All projects','Software & SaaS','Shopify','WordPress','Webflow & Framer','AI & automation','Design Concepts'];
const group=(p:Project)=>p.category==='Full stack'?'Software & SaaS':p.category==='Webflow'?'Webflow & Framer':p.category;
function StudioWebGL({image}:{image:string}){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const sceneRef=useRef<{setTilt:(x:number,y:number)=>void;setImage:(url:string)=>void;setPaused:(value:boolean)=>void;dispose:()=>void}|null>(null);
  const [ready,setReady]=useState(false);
  const [unsupported,setUnsupported]=useState(false);
  useEffect(()=>{
    const canvas=canvasRef.current;
    if(!canvas||!window.matchMedia('(max-width: 760px)').matches||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let canceled=false;
    let observer:IntersectionObserver|null=null;
    let visibility=()=>{};
    import('./studio-webgl.js').then(({makeScene})=>{
      if(canceled)return;
      try{
        const scene=makeScene(canvas,image,()=>{if(!canceled)setReady(true);});
        if(!scene){setUnsupported(true);return;}
        sceneRef.current=scene;
        visibility=()=>scene.setPaused(document.hidden);
        document.addEventListener('visibilitychange',visibility);
        observer=new IntersectionObserver((entries)=>scene.setPaused(!entries[0]?.isIntersecting||document.hidden),{threshold:.05});
        observer.observe(canvas);
      }catch{setUnsupported(true);}
    }).catch(()=>{if(!canceled)setUnsupported(true);});
    return()=>{canceled=true;observer?.disconnect();document.removeEventListener('visibilitychange',visibility);sceneRef.current?.dispose();sceneRef.current=null;};
  },[]);
  useEffect(()=>{sceneRef.current?.setImage(image);},[image]);
  function move(event:React.PointerEvent<HTMLDivElement>){
    const rect=event.currentTarget.getBoundingClientRect();
    sceneRef.current?.setTilt(Math.max(-1,Math.min(1,((event.clientY-rect.top)/rect.height-.5)*2)),Math.max(-1,Math.min(1,((event.clientX-rect.left)/rect.width-.5)*2)));
  }
  return <div className={'studio-3d-object'+(ready&&!unsupported?' is-ready':'')} onPointerMove={move} onPointerLeave={()=>sceneRef.current?.setTilt(0,0)}>
    <div className="studio-3d-aura" aria-hidden="true"/>
    <img className="studio-3d-fallback" src={image} width={960} height={540} alt="Illustrative preview of a Weblynx Hive service" aria-hidden="true"/>
    <canvas ref={canvasRef} className="studio-webgl-canvas" aria-hidden="true"/>
  </div>;
}
export default function Home(){const [menu,setMenu]=useState(false);const [orbitPaused,setOrbitPaused]=useState(false);const [heroSlide,setHeroSlide]=useState(0);const serviceGesture=useRef<{x:number;y:number}|null>(null);const lastManualService=useRef(0);const [filter,setFilter]=useState('All projects');const [all,setAll]=useState(false);const [selected,setSelected]=useState<Project|null>(null);const [sent,setSent]=useState(false);const dialog=useRef<HTMLDialogElement>(null);const filtered=projects.filter(p=>filter==='All projects'?p.category!=='Design Concepts':group(p)===filter);useEffect(()=>{const mobile=window.matchMedia('(max-width: 760px)');const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let interval:number|undefined;function mobileSlideMotion(){if(interval!==undefined){window.clearInterval(interval);interval=undefined;}if(mobile.matches&&!reduced.matches){interval=window.setInterval(()=>{if(!document.hidden&&Date.now()-lastManualService.current>12000)setHeroSlide(v=>(v+1)%mobileHeroServices.length)},6200);}}mobileSlideMotion();mobile.addEventListener('change',mobileSlideMotion);reduced.addEventListener('change',mobileSlideMotion);return()=>{if(interval!==undefined)window.clearInterval(interval);mobile.removeEventListener('change',mobileSlideMotion);reduced.removeEventListener('change',mobileSlideMotion);};},[]);useEffect(()=>{
    if(typeof window==='undefined'||!('IntersectionObserver' in window))return;
    const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(prefersReduced.matches)return;
    const query=[
      '.expertise-intro','.expertise-item','.services .section-head','.service-grid article',
      '.work-section .section-head','.filters','.project','.video-intro > div',
      '.editing-photo','.video-samples','.client-section-heading','.creator-card',
      '.about-grid > div','.process .section-head','.steps > div','.reviews > div',
      '.faq > div','.contact-grid > div','.contact-grid form','.footer-top'
    ].join(',');
    const elements=Array.from(document.querySelectorAll<HTMLElement>(query));
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('motion-visible');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:0.09,rootMargin:'0px 0px -25px 0px'});
    elements.forEach((element,index)=>{
      if(element.classList.contains('motion-visible'))return;
      const bounds=element.getBoundingClientRect();
      if(bounds.top<window.innerHeight*.93&&bounds.bottom>0)return;
      element.classList.add('motion-reveal');
      if(element.matches('.service-grid article,.project,.creator-card,.expertise-item,.steps > div')){
        element.style.setProperty('--motion-delay',String(Math.min(index%4,3)*75)+'ms');
      }
      observer.observe(element);
    });
    return()=>observer.disconnect();
  },[filter,all]);
  useEffect(()=>{
    if(typeof window==='undefined')return;
    let raf=0;
    const update=()=>{
      raf=0;
      const max=document.documentElement.scrollHeight-window.innerHeight;
      document.documentElement.style.setProperty('--reading-progress',max>0?(window.scrollY/max*100).toFixed(2)+'%':'0%');
    };
    const onScroll=()=>{if(!raf)raf=window.requestAnimationFrame(update)};
    update();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll,{passive:true});
    return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)window.cancelAnimationFrame(raf);};
  },[]);
  function changeService(direction:number){lastManualService.current=Date.now();setHeroSlide(v=>(v+direction+mobileHeroServices.length)%mobileHeroServices.length);}
function selectService(index:number){lastManualService.current=Date.now();setHeroSlide(index);}
function onServiceTouchStart(e:React.TouchEvent<HTMLDivElement>){if(e.touches.length!==1){serviceGesture.current=null;return;}serviceGesture.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}
function onServiceTouchEnd(e:React.TouchEvent<HTMLDivElement>){const start=serviceGesture.current;serviceGesture.current=null;if(!start||e.changedTouches.length!==1)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){changeService(dx<0?1:-1);}}
function open(p:Project){setSelected(p);dialog.current?.showModal()}return <>
<header><a href="#home" aria-label="Weblynx Hive home"><img className="logo" src="/logo.webp" width={640} height={191} alt="Weblynx Hive"/></a><nav className={menu?'open':''} aria-label="Main navigation">{[['Services','services'],['Our work','work'],['Video & social','video-social'],['The agency','about'],['Reviews','reviews']].map(([label,id])=><a key={id} href={id==='services'?'/services/':'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav><a className="button small" href="#contact">Let’s talk <ArrowUpRight size={16}/></a><button className="menu" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
<main><section className="premium-hero" id="home"><div className="hero-inner"><div className="hero-meta"><span><i className="dot"/> INDEPENDENT THINKING. CONNECTED EXPERTISE.</span><span>PAKISTAN ↗ WORLDWIDE</span></div><div className="premium-grid"><div className="premium-copy"><h1>Digital Solutions for<br/><span>Modern Brands.</span></h1><p>We build websites, Shopify stores and custom software, with video editing, digital marketing and social media support for businesses worldwide.</p><div className="hero-actions"><a className="button" href="#contact">Start your project <ArrowUpRight size={18}/></a><a className="text-link" href="#work">Explore our work <ArrowDown size={17}/></a></div><div className="hero-service-strip">{[{icon:Code2,label:'Development'},{icon:Play,label:'Video & Content'},{icon:ShoppingBag,label:'E-commerce'},{icon:BarChart3,label:'Digital Marketing'}].map(s=><a href="#services" key={s.label}><span><s.icon size={23}/></span>{s.label}</a>)}</div><div className="hero-proof"><div><strong>{projects.filter(p=>p.category!=='Design Concepts').length}</strong><span>Portfolio projects</span></div><div><strong>6</strong><span>Connected services</span></div><div><strong>Worldwide</strong><span>Remote collaboration</span></div></div></div><div className={'device-scene'+(orbitPaused?' is-paused':'')}><div className="device-ring" aria-hidden="true"/><img className="hero-devices" src="/hero-devices.webp" srcSet="/hero-devices-768.webp 768w, /hero-devices.webp 1536w" sizes="(max-width: 760px) 100vw, (max-width: 1500px) 58vw, 850px" width={1536} height={1024} alt="Teal-lit laptop and smartphone showcasing a digital experience and video editing" fetchPriority="high"/><div className="orbit-cards">{[{icon:Code2,title:'Custom Software',detail:'& SaaS'},{icon:Scissors,title:'Video Editing',detail:'& Clipping'},{icon:BarChart3,title:'Digital',detail:'Marketing'},{icon:ShoppingBag,title:'Shopify &',detail:'E-commerce'}].map((s,i)=><a className={'orbit-card orbit-card-'+i} key={s.title} href="#services"><s.icon size={28}/><span>{s.title}<br/>{s.detail}</span></a>)}</div><button className="orbit-toggle" onClick={()=>setOrbitPaused(!orbitPaused)} aria-label={orbitPaused?'Resume service animation':'Pause service animation'} aria-pressed={orbitPaused}>{orbitPaused?<Play size={13}/>:<Pause size={13}/>}<span>{orbitPaused?'Resume motion':'Pause motion'}</span></button></div></div><div className="mobile-hero-layout">
  <div className="studio-kicker"><span className="studio-kicker-label"><i/> CREATIVE & TECHNOLOGY STUDIO</span><span className="studio-kicker-index">WEBLYNX HIVE®</span></div>
  <h1 className="studio-headline">Made to stand out.<br/><span>Built to perform.</span></h1>
  <p className="studio-intro">Independent digital agency building standout websites, Shopify experiences, custom software and content for ambitious brands worldwide.</p>
  <div className="studio-actions">
    <a className="studio-primary" href="#contact">Start a project <ArrowUpRight size={18}/></a>
    <a className="studio-secondary" href="#work">Explore our work <ArrowRight size={17}/></a>
  </div>
  <div className="studio-open-stage" aria-label="Interactive 3D showcase of our digital services">
    <div className="studio-stage-topline"><span>THE WORK BEHIND THE WORK</span><span>SWIPE TO EXPLORE ↔</span></div>
    <div className="studio-stage-visual" onTouchStart={onServiceTouchStart} onTouchEnd={onServiceTouchEnd} onTouchCancel={()=>serviceGesture.current=null}>
      <div className="studio-stage-light" aria-hidden="true"/>
      <StudioWebGL image={mobileHeroServices[heroSlide].image}/>
    </div>
    <div className="studio-stage-bottom">
      <div className="studio-stage-caption" aria-live="off">
        <span>{mobileHeroServices[heroSlide].type}</span>
        <strong>{mobileHeroServices[heroSlide].name}</strong>
      </div>
      <span className="studio-stage-count">0{heroSlide+1}<em> / 0{mobileHeroServices.length}</em></span>
    </div>
    <div className="studio-stage-nav" aria-label="Choose a service visual">
      <button className="studio-stage-arrow" type="button" onClick={()=>changeService(-1)} aria-label="Previous service"><ArrowLeft size={17}/></button>
      <div className="studio-stage-dots">
        {mobileHeroServices.map((service,i)=><button key={service.name} type="button" onClick={()=>selectService(i)} aria-label={'View '+service.name} aria-pressed={heroSlide===i} className={heroSlide===i?'is-current':''}><span/></button>)}
      </div>
      <button className="studio-stage-arrow" type="button" onClick={()=>changeService(1)} aria-label="Next service"><ArrowRight size={17}/></button>
    </div>
  </div>
  <div className="studio-proof">
    <div><strong>{projects.filter(p=>p.category!=='Design Concepts').length}</strong><span>PORTFOLIO PROJECTS</span></div>
    <div><strong>06</strong><span>CONNECTED SERVICES</span></div>
    <div><strong>Global</strong><span>REMOTE COLLABORATION</span></div>
  </div>
</div></div></section>
<section className="expertise-band" aria-label="Our approach"><div className="expertise-inner"><div className="expertise-intro"><span className="eyebrow">CONNECTED EXPERTISE</span><p>From the first idea<br/>to what comes next.</p></div><div className="expertise-items">{['Strategy','Design','Development','Content','Growth'].map((item,i)=><div className="expertise-item" key={item}><span className="expertise-number">0{i+1}</span><span>{item}</span></div>)}</div></div></section>
<section className="wrap services" id="services"><div className="section-head"><div><span className="eyebrow">01 / WHAT WE DO</span><h2>One creative partner.<br/><em>Every digital possibility.</em></h2></div><p>From your next big idea to your everyday content.<br/>The expertise to bring it all together.</p></div><div className="service-grid">{services.map((s,i)=><article key={s.name}><div className="service-photo"><img src={serviceImages[i].src} width={serviceImages[i].width} height={serviceImages[i].height} alt={serviceImages[i].alt} loading="lazy"/><div className="service-photo-caption"><span>{serviceImages[i].label}</span><span>0{i+1}</span></div></div><div className="service-card-body"><h3><a href={s.href}>{s.name}</a></h3><p>{s.text}</p><div className="tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><a href={s.href} aria-label={'Explore '+s.name}>Explore this service <ArrowUpRight size={16}/></a></div></article>)}</div></section>
<section className="work-section" id="work"><div className="wrap"><div className="section-head"><div><span className="eyebrow">02 / SELECTED WORK</span><h2>Good ideas.<br/><em>Made real.</em></h2></div><p>Live websites, useful software and original design concepts.<br/>Explore the work and the ideas behind it.</p></div><div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={filter===c} className={filter===c?'active':''} onClick={()=>{setFilter(c);setAll(false)}}>{c}{c==='All projects'&&<small>{projects.filter(p=>p.category!=='Design Concepts').length}</small>}</button>)}</div><div className="project-grid">{filtered.slice(0,all?100:6).map((p,i)=><button className="project" key={p.name} onClick={()=>open(p)}><div className={'project-image tone-'+i%4}><img src={p.image} width={p.imageWidth} height={p.imageHeight} alt={p.name+' project screenshot'} loading="lazy"/><span className="round"><ArrowUpRight size={22}/></span></div><div className="project-info"><div><span className="eyebrow">{group(p)}</span><h3>{p.name}</h3></div><span className="project-tech">{p.stack[0]}</span></div></button>)}</div>{filtered.length>6&&<button className="button outline more" onClick={()=>setAll(!all)}>{all?'Show selected projects':`Explore all ${filtered.length} projects`} <Plus size={17}/></button>}</div></section>
<section className="video-social-section" id="video-social"><div className="wrap"><div className="video-intro"><div><span className="eyebrow">VIDEO EDITING & SOCIAL MEDIA</span><h2>Your story.<br/><em>Expertly edited.</em></h2><p>From stream highlights and short-form clips to full-length videos, we edit content and manage social pages for creators who care about their craft.</p><div className="tags"><span>Video editing</span><span>Clipping & reels</span><span>Social media management</span></div><a className="text-link" href="#contact">Let’s work on your content <ArrowUpRight size={18}/></a></div><figure className="editing-photo"><img src="/video-editing-workspace.webp" width={1400} height={788} alt="A real video editing workstation with an editing timeline on an ultrawide display" loading="lazy"/><figcaption>THE CRAFT BEHIND THE CONTENT <a href="https://unsplash.com/photos/O2-EZNGZIyk" target="_blank" rel="noreferrer">Photo: Onur Binay / Unsplash ↗</a></figcaption></figure></div><div className="video-samples"><div><span className="eyebrow">SAMPLES THAT FIT YOUR VISION</span><h3>Your next edit starts here.</h3><p>Contact us for sample videos relevant to your project. Tell us your niche, preferred style and platform, and we’ll share examples that match what you have in mind.</p></div><a className="button" href="mailto:contact.weblynx.hive@gmail.com?subject=Video%20editing%20samples%20request">Request sample videos <ArrowUpRight size={18}/></a></div></div></section>
<section className="about-section" id="about"><div className="wrap about-grid"><div className="founder-image"><span className="founder-bg">BUILD<br/>WITH<br/>INTENT.</span><img src="/portrait.webp" width={1000} height={1500} style={{height:'auto'}} alt="Kumail Raza, Founder and CEO of Weblynx Hive" loading="lazy"/><div className="founder-caption"><b>Kumail Raza</b><span>FOUNDER & CEO</span><ArrowUpRight/></div></div><div className="about-copy"><span className="eyebrow">03 / THE PEOPLE BEHIND THE WORK</span><h2>Creative minds.<br/><em>Builder’s mindset.</em></h2><p>Weblynx Hive brings creative production and software development under one roof. We connect how your business looks, how it works and how it reaches people.</p><p>Founded by Kumail Raza, a full-stack and Shopify developer based in Pakistan, the agency works with businesses, founders and creators remotely.</p><div className="values"><span><Check size={16}/> Direct communication</span><span><Check size={16}/> Purposeful design</span><span><Check size={16}/> Thoughtful engineering</span><span><Check size={16}/> Collaborative delivery</span></div><a className="button outline" href="https://devkumailraza.site/" target="_blank" rel="noreferrer">Who is Kumail? <ArrowUpRight size={18}/></a></div></div></section>
<section className="wrap process"><div className="section-head"><div><span className="eyebrow">04 / HOW WE WORK</span><h2>Clear steps.<br/><em>Better collaboration.</em></h2></div><p>You stay part of the process.<br/>From our first conversation to the final handover.</p></div><div className="steps">{[['Discover','We listen, understand your goals and define the scope together.'],['Create','We turn the direction into designs, working software or a first edit.'],['Refine','We review with you, test the details and make thoughtful improvements.'],['Launch','We deliver the finished work and agree the right next steps for support.']].map(([t,d],i)=><div key={t}><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></div>)}</div></section>
<section className="reviews wrap" id="reviews"><div><span className="eyebrow">05 / CLIENT VOICES</span><h2>Great work starts<br/><em>with great relationships.</em></h2></div><div className="review-empty"><Quote size={34}/><h3>Client stories, coming soon.</h3><p>We’re preparing this space for feedback and experiences from the people behind our projects.</p><a className="text-link" href="#work">Explore the work in the meantime <ArrowUpRight size={16}/></a></div></section>
<section className="wrap faq"><span className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</span><div>{[['Can we work together remotely?','Yes. We work remotely with clients worldwide, with communication and review schedules agreed around your time zone.'],['Can you help with just one service?','Absolutely. Bring us a single video, a Shopify improvement or a full product idea. We’ll shape the scope around what you need.'],['How much will my project cost?','Pricing depends on scope, complexity and timeline. Tell us what you have in mind and we’ll prepare a clear proposal before work begins.'],['What do you need to get started?','A short brief, your goals, any existing brand assets and your preferred timeline. We can help clarify the details together.']].map(([q,a])=><details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}</div></section>
<section className="contact-section" id="contact"><div className="wrap contact-grid"><div><span className="eyebrow"><i className="dot"/> LET’S BUILD YOUR NEXT CHAPTER</span><h2>Your vision.<br/>Our next<br/><em>great project.</em></h2><p>Have a brief, an idea or a question?<br/>We’d love to hear it.</p><a className="email" href="mailto:contact.weblynx.hive@gmail.com">contact.weblynx.hive@gmail.com <ArrowUpRight size={18}/></a></div><form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);window.location.href='mailto:contact.weblynx.hive@gmail.com?subject='+encodeURIComponent('Weblynx Hive inquiry: '+f.get('service'))+'&body='+encodeURIComponent('Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\nService: '+f.get('service')+'\n\n'+f.get('brief'));setSent(true)}}><h3>Tell us what you’re thinking.</h3><div className="form-row"><label>Your name<input name="name" placeholder="Kumail Raza" required autoComplete="name"/></label><label>Email address<input type="email" name="email" placeholder="contact.weblynx.hive@gmail.com" required autoComplete="email"/></label></div><label>What can we help with?<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s.name}>{s.name}</option>)}<option>Multiple services / Something else</option></select></label><label>A little about your project<textarea name="brief" placeholder="Your goals, ideas and timeline…" required rows={4}/></label><button className="button" type="submit">Prepare project email <ArrowUpRight size={18}/></button><small role="status">{sent?'Your email draft is ready in your email app. Send it there to reach us.':'Opens your email app with your brief. Nothing is sent automatically.'}</small></form></div></section></main>
<footer className="wrap"><div className="footer-top"><a href="#home"><img className="logo" src="/logo.webp" width={640} height={191} alt="Weblynx Hive"/></a><p>Ideas. Code. Content.<br/>Connected by purpose.</p><a href="https://devkumailraza.site/" target="_blank" rel="noreferrer">Who is Kumail? <ArrowUpRight size={16}/></a><a href="https://github.com/kumailraza5" target="_blank" rel="noreferrer">Founder’s GitHub <ArrowUpRight size={16}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Weblynx Hive. All rights reserved.</span><span>BASED IN PAKISTAN. BUILT FOR EVERYWHERE.</span><a href="#home">Back to top ↑</a></div></footer>
<dialog ref={dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}} aria-labelledby="project-title"><button className="dialog-close" aria-label="Close project" onClick={()=>dialog.current?.close()}><X/></button>{selected&&<><img className="dialog-image" src={selected.image} width={selected.imageWidth} height={selected.imageHeight} alt={selected.name}/><div className="dialog-body"><span className="eyebrow">{group(selected)} · {selected.category==='Design Concepts'?'ORIGINAL CONCEPT WORK':'SELECTED WORK'}</span><h2 id="project-title">{selected.name}</h2><p>{selected.description}</p><div className="tags">{selected.stack.map(s=><span key={s}>{s}</span>)}</div><ul>{selected.features.map(f=><li key={f}>{f}</li>)}</ul><div className="dialog-links">{selected.category==='Design Concepts'&&<a className="button" href={selected.image} target="_blank" rel="noreferrer">View full design <ArrowUpRight size={16}/></a>}{selected.live&&<a className="button" href={selected.live} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16}/></a>}{selected.code&&<a className="text-link" href={selected.code} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={16}/></a>}<a className="text-link" href="#contact" onClick={()=>dialog.current?.close()}>Build something like this <ArrowRight size={16}/></a></div></div></>}</dialog></>}
