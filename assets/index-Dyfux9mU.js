const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./hud-BJJFwTiE.js","./lens-Bvm_P7i1.js","./slabs-BI7QLc1J.js","./silicon-RIor8zpJ.js","./intro-CdPRFg44.js","./human-C5uyALIq.js","./sound-BUZGuiD_.js","./layers-ui-Cwihmfoh.js","./perf-C31lxXed.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();const U="modulepreload",V=function(e,t){return new URL(e,t).href},R={},h=function(t,n,a){let r=Promise.resolve();if(n&&n.length>0){let A=function(u){return Promise.all(u.map(p=>Promise.resolve(p).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const s=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),k=l?.nonce||l?.getAttribute("nonce");r=A(n.map(u=>{if(u=V(u,a),u in R)return;R[u]=!0;const p=u.endsWith(".css"),f=p?'[rel="stylesheet"]':"";if(a)for(let g=s.length-1;g>=0;g--){const v=s[g];if(v.href===u&&(!p||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const d=document.createElement("link");if(d.rel=p?"stylesheet":U,p||(d.as="script"),d.crossOrigin="",d.href=u,k&&d.setAttribute("nonce",k),document.head.appendChild(d),p)return new Promise((g,v)=>{d.addEventListener("load",g),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function i(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return r.then(s=>{for(const l of s||[])l.status==="rejected"&&i(l.reason);return t().catch(i)})},c={email:"",linkedin:"",github:"https://github.com/nizampuram-srix",city:"",anchor:{repo:"",year:""},usbcam:{repo:"",year:""},underneath:{repo:""}},y=e=>typeof e=="string"&&e.trim()!=="",P=e=>y(e)?[{label:"Code",href:e}]:[],F=typeof window<"u"&&(window.matchMedia?.("(hover: none) and (pointer: coarse)").matches??!1),b={site:{lang:"en",title:"Nizampuram Srivardhan (srix) · UNDERNEATH",description:"Portfolio of Nizampuram Srivardhan, a first-year B.Tech CSE student who builds apps and tools."},person:{name:"Nizampuram Srivardhan",handle:"srix",school:"Anurag University",classOf:2030,location:c.city},nav:[{label:"Work",href:"#work"},{label:"About",href:"#about"},{label:"Contact",href:"#contact"}],hero:{eyebrow:"Portfolio · Class of 2030",headline:"I build apps and tools.",lead:"I'm Srivardhan (srix), a first-year B.Tech CSE student at Anurag University. I am learning C and cybersecurity, and I like to see how things work underneath.",actions:[{label:"See my work",href:"#work"},{label:"GitHub",href:c.github}],hint:F?"Long-press to look deeper":"Shift + hold click to look deeper",photo:{src:"./me.jpg",alt:"Portrait of Srivardhan: a young man with short dark hair and a dark shirt, in front of a light background.",caption:"srix · Class of 2030"},facts:["I think problems through.","Hours of focus, no breaks.","Consistent, day after day."]},about:{heading:"About",paragraphs:["I'm Nizampuram Srivardhan, a first-year B.Tech CSE student at Anurag University, class of 2030. Online I go by srix.","I build apps and tools, and I learn by making things that work.","Right now I am learning C and cybersecurity. I want to understand what a computer really does under the page. That is also why this site is built the way it is."]},work:{heading:"Work",intro:"Things I have built.",projects:[{id:"work-anchor",title:"Anchor",kind:"Mobile app",year:c.anchor.year,tagline:"An app with two roles: Circle and Patient.",description:"Anchor has games, a Today timeline and a Family tab.",study:["The app is built with Flutter, and Firebase is the backend."],tags:["Flutter","Firebase"],links:[{label:"Live demo",href:"./anchor-demo/"},...P(c.anchor.repo)],placeholder:!1},{id:"work-usbcam",title:"USBCam Clone",kind:"Android app + Windows client",year:c.usbcam.year,tagline:"Turns an Android phone into a USB webcam for Windows.",description:"A Kotlin app runs on the phone. A Python client runs on the Windows PC.",study:["The phone and the PC each run their own piece. Together they let Windows use the phone as a USB webcam."],tags:["Kotlin","Python","Android","Windows"],links:P(c.usbcam.repo),placeholder:!1},{id:"work-underneath",title:"UNDERNEATH",kind:"Website · this one",year:"2026",tagline:"This portfolio.",description:"The page is the top layer. The idea is to show what is underneath it: the HTML, the code, the bytes and the bits.",study:["It is built with plain JavaScript and Vite. No frameworks and no paid services.","The Surface comes first. The glass lens and the deeper layers are added step by step."],tags:["JavaScript","Vite","CSS"],links:P(c.underneath.repo),placeholder:!1}]},stack:{heading:"Stack",groups:[{name:"Building with",items:["Flutter","Firebase","Kotlin","Python","JavaScript","HTML + CSS"]},{name:"Learning",items:["C","Cybersecurity"]},{name:"Tools",items:["Git","GitHub","Vite","PowerShell"]}]},now:{heading:"Now",items:["Learning C.","Learning cybersecurity.","Building this portfolio, UNDERNEATH, one step at a time.","Working on Anchor."]},contact:{heading:"Contact",text:(y(c.email)?"Email is the best place to start.":"GitHub is the best place to find me.")+(y(c.city)?` I am based in ${c.city}.`:""),links:[y(c.email)&&{label:"Email",href:`mailto:${c.email}`,text:c.email},{label:"GitHub",href:c.github,text:c.github.replace(/^https?:\/\//,"")},y(c.linkedin)&&{label:"LinkedIn",href:c.linkedin,text:c.linkedin.replace(/^https?:\/\//,"")}].filter(Boolean)},human:{label:"LAYER 5 · HUMAN",lines:["Underneath all of it, there is a person.","That is me. Srivardhan.","And on the other side of the screen, there is you."],panelTitle:"What this page can already see about you",privacy:"Read on your device. Sent nowhere.",showCode:"Show the code",hideCode:"Hide the code",back:"Back to the surface"},sound:{label:"Depth hum",on:"Sound is on. Press to turn it off.",off:"Sound is off. Press to turn it on."}},o=(e="")=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),x=(e="")=>String(e).includes("YOUR_"),D=e=>String(e).padStart(2,"0"),w=(e,t)=>`<p class="label" aria-hidden="true">§ ${D(e)} — ${o(t)}</p>`;function C(e,t=""){const n=t?` class="${t}"`:"";return x(e.href)?`<span class="link-todo">${o(e.label)} (coming soon)</span>`:`<a${n} href="${o(e.href)}">${o(e.label)}</a>`}function H(e,t){return`<ul class="${t}">${e.map(n=>`<li>${o(n)}</li>`).join("")}</ul>`}function M(e){const t=e.nav.map(n=>`<li><a href="${o(n.href)}">${o(n.label)}</a></li>`).join("");return`
    <header class="site-header block" data-block="header">
      <a class="brand" href="#hero">${o(e.person.name)}</a>
      <nav aria-label="Main">
        <ul class="nav">${t}</ul>
      </nav>
    </header>`}function q(e){const t=e.hero.photo,n=e.hero.facts||[],a=t&&t.src?`
          <figure class="hero__photo">
            <img src="${o(t.src)}" alt="${o(t.alt||"")}" width="400" height="400" decoding="async" fetchpriority="high" />
          </figure>`:"",r=n.length?`<ul class="hero__facts" aria-label="A few things about me">${n.map(i=>`<li>${o(i)}</li>`).join("")}</ul>`:"";return!a&&!r?"":`
          <div class="hero__side">${a}${r}
          </div>`}function W(e){const t=e.hero.actions.map(i=>`<li>${C(i,"button")}</li>`).join(""),n=e.person.name.split(" "),a=n.pop(),r=n.join(" ");return`
    <div class="hero-scroll" id="hero-scroll">
      <section id="hero" class="block hero" data-block="hero" aria-labelledby="hero-title">
        <div class="hero__top">
          <h1 id="hero-title"><span class="hero__w1">${o(r)}</span> <span class="hero__w2 nobreak">${o(a)}<span class="dot" aria-hidden="true"></span></span></h1>${q(e)}
        </div>
      </section>
    </div>
    <section id="intro" class="block intro" data-block="intro" aria-label="Introduction">
      <div class="hero__bottom">
        <div class="hero__body">
          <p class="eyebrow">${o(e.hero.eyebrow)}</p>
          <p class="hero__headline">${o(e.hero.headline)}</p>
          <p class="lead">${o(e.hero.lead)}</p>
          <ul class="actions">${t}</ul>
        </div>
        <div class="hero__hint" data-hint="${o(e.hero.hint)}" aria-hidden="true"></div>
      </div>
    </section>`}function z(e){const t=e.about.paragraphs.map((n,a)=>`<p${a===0?' class="about__lead"':""}>${o(n)}</p>`).join("");return`
    <section id="about" class="block about" data-block="about" aria-labelledby="about-title">
      ${w(1,e.about.heading)}
      <h2 id="about-title">${o(e.about.heading)}</h2>
      ${t}
    </section>`}function G(e,t){const n=!e.year||x(e.year)?"":e.year,a=e.placeholder?" project--empty":"",r=e.tags.length?`<p class="project__stack">${o(e.tags.join(" · "))}</p>`:"",i=e.links.length?`<ul class="links">${e.links.map(l=>`<li>${C(l)}</li>`).join("")}</ul>`:"",s=e.study.length?`
        <details class="project__study">
          <summary>Read the short case study</summary>
          <div class="project__body">
            <p class="project__kind">${o(e.kind)}</p>
            <p>${o(e.description)}</p>
            ${e.study.map(l=>`<p>${o(l)}</p>`).join("")}
            ${i}
          </div>
        </details>`:"";return`
      <article class="block project${a}" data-block="${o(e.id)}" aria-labelledby="${o(e.id)}-title">
        <div class="project__row">
          <span class="project__num" aria-hidden="true">${D(t+1)}</span>
          <div class="project__main">
            <h3 id="${o(e.id)}-title" class="project__title"><span class="project__title-text">${o(e.title)}</span></h3>
            <p class="project__tagline">${o(e.tagline)}</p>
          </div>
          <div class="project__meta">
            ${n?`<p class="project__year">${o(n)}</p>`:""}
            ${r}
          </div>${s}
        </div>
      </article>`}function K(e){return`
    <section id="work" class="work" aria-labelledby="work-title">
      <div class="block work__head" data-block="work-head">
        ${w(2,e.work.heading)}
        <h2 id="work-title">${o(e.work.heading)}</h2>
        <p>${o(e.work.intro)}</p>
      </div>
      ${e.work.projects.map(G).join("")}
    </section>`}function J(e){const t=e.stack.groups.map(n=>`
        <div class="stack-group">
          <h3>${o(n.name)}</h3>
          ${H(n.items,"tags")}
        </div>`).join("");return`
    <section id="stack" class="block stack" data-block="stack" aria-labelledby="stack-title">
      ${w(3,e.stack.heading)}
      <h2 id="stack-title">${o(e.stack.heading)}</h2>
      <div class="stack__groups">${t}</div>
    </section>`}function Y(e){return`
    <section id="now" class="block now" data-block="now" aria-labelledby="now-title">
      ${w(4,e.now.heading)}
      <h2 id="now-title">${o(e.now.heading)}</h2>
      ${H(e.now.items,"now-list")}
    </section>`}function Q(e){const t=e.contact.links.map(n=>`<li>${C(n)}</li>`).join("");return`
    <section id="contact" class="block contact" data-block="contact" aria-labelledby="contact-title">
      ${w(5,e.contact.heading)}
      <h2 id="contact-title">${o(e.contact.heading)}</h2>
      <p>${o(e.contact.text)}</p>
      <ul class="links">${t}</ul>
    </section>`}function X(e){return`
    <footer class="site-footer block" data-block="footer">
      <p>© ${new Date().getFullYear()} ${o(e.person.name)} (${o(e.person.handle)}). Built with plain JavaScript and Vite.</p>
    </footer>`}function Z(e,t){return e.innerHTML=`
    <a class="skip-link" href="#surface">Skip to content</a>
    ${M(t)}
    <main id="surface" tabindex="-1">
      ${W(t)}
      ${z(t)}
      ${K(t)}
      ${J(t)}
      ${Y(t)}
      ${Q(t)}
    </main>
    ${X(t)}`,e.querySelector("#surface")}const ee=["intro","about","stack","now"],te=.7;let $=!1,E=null,_=0,m=null,S=!1,j=[];const L=document.documentElement,ne=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;function oe(){const e=window.innerHeight*te,t=j.some(n=>{const a=n.getBoundingClientRect();return a.top<=e&&a.bottom>e});L.classList.toggle("tone-dark",t)}function B(){if(_=0,L.classList.toggle("hero-clean",window.scrollY<window.innerHeight*.12),oe(),!S||!m)return;const e=m.getBoundingClientRect(),t=e.height-window.innerHeight,n=t>0?Math.min(1,Math.max(0,-e.top/t)):0,a=n*n*(3-2*n);m.style.setProperty("--p",n.toFixed(4)),m.style.setProperty("--e",a.toFixed(4))}function T(){_||(_=requestAnimationFrame(B))}function O(){$&&($=!1,E?.abort(),E=null,cancelAnimationFrame(_),_=0,L.classList.remove("cine-on","hero-clean","tone-dark"),m?.style.removeProperty("--p"),m?.style.removeProperty("--e"),m=null,j=[],S=!1)}function re(){if($)return O;if(m=document.getElementById("hero-scroll"),!m)return()=>{};$=!0,S=!ne(),j=ee.map(t=>document.getElementById(t)).filter(Boolean),E=new AbortController;const e={signal:E.signal,passive:!0};return S&&L.classList.add("cine-on"),window.addEventListener("scroll",T,e),window.addEventListener("resize",T,e),window.addEventListener("load",T,e),B(),O}document.documentElement.lang=b.site.lang;Z(document.getElementById("app"),b);re();const I=document.getElementById("deep");I&&(I.setAttribute("aria-hidden","true"),I.inert=!0);function ae(e){const t=document.querySelector('#surface [data-block="contact"]'),n=e.contact&&e.contact.links;if(!t||!n||!n.length||t.querySelector(".contact__plain"))return;const a=document.createElement("ul");a.className="contact__plain";for(const r of n){const i=document.createElement("li"),s=document.createElement("span");s.className="contact__plain-label",s.textContent=r.label;const l=document.createElement("a");l.href=r.href,l.textContent=r.text||r.href,i.append(s,l),a.append(i)}t.append(a)}ae(b);function ie(){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window))return;const t=document.querySelectorAll("#surface .block");if(!t.length)return;const n=new IntersectionObserver((a,r)=>{for(const i of a)i.isIntersecting&&(i.target.classList.add("is-in"),r.unobserve(i.target))},{rootMargin:"0px 0px -8% 0px",threshold:0});document.documentElement.classList.add("reveal-on"),t.forEach(a=>n.observe(a))}ie();async function se(){const[e,t,n,a,r,i,s,l,k,A,u,p]=await Promise.all([h(()=>import("./lens-Bvm_P7i1.js"),[],import.meta.url),h(()=>import("./hud-BJJFwTiE.js"),__vite__mapDeps([0,1]),import.meta.url),h(()=>import("./slabs-BI7QLc1J.js"),__vite__mapDeps([2,1]),import.meta.url),h(()=>import("./blueprint-ud2nQVZM.js"),[],import.meta.url),h(()=>import("./source-Bo-psNLT.js"),[],import.meta.url),h(()=>import("./memory-kvxAj3c-.js"),[],import.meta.url),h(()=>import("./silicon-RIor8zpJ.js"),__vite__mapDeps([3,1]),import.meta.url),h(()=>import("./intro-CdPRFg44.js"),__vite__mapDeps([4,1]),import.meta.url),h(()=>import("./human-C5uyALIq.js"),__vite__mapDeps([5,1]),import.meta.url),h(()=>import("./sound-BUZGuiD_.js"),__vite__mapDeps([6,1]),import.meta.url),h(()=>import("./layers-ui-Cwihmfoh.js"),__vite__mapDeps([7,1,5]),import.meta.url),h(()=>import("./perf-C31lxXed.js"),__vite__mapDeps([8,1]),import.meta.url)]);if(e.startLens(),t.startHud(),n.registerLayer(1,a.default),n.registerLayer(2,r.default),n.registerLayer(3,i.default),n.registerLayer(4,s.default),n.startSlabs(),k.startHuman(b),A.startSound(b.sound),u.startLayersUi(),p.startPerf(),new URLSearchParams(location.search).has("og")){document.documentElement.classList.add("og-shot"),await document.fonts.ready,window.scrollTo(0,0);const f=document.querySelector('#surface [data-block="hero"] h1'),d=f?f.getBoundingClientRect():null;e.setAuto(!0),e.moveTo(d?d.left+d.width*.35:innerWidth/2,d?d.top+d.height/2:innerHeight/2),e.setDepthTarget(3.4);return}l.startIntro({hint:b.hero.hint})}function le(e){"requestIdleCallback"in window?requestIdleCallback(e,{timeout:1500}):setTimeout(e,200)}function N(){le(()=>{se().catch(e=>console.warn("Deep layers did not load:",e))})}document.readyState==="complete"?N():window.addEventListener("load",N,{once:!0});
