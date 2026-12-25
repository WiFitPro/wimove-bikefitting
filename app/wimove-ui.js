/* ==========================================================================
   wimove – gemeinsame Funktionen für Bikefitting und Leistungsdiagnostik.
   Beim Laden: Seite erst einblenden, wenn das Design bereit ist (siehe #wmPre im Kopf bzw. Anfang der Seite). Dieses Skript
   steht nach wimove-design.css und läuft deshalb erst, wenn das Stylesheet geladen ist; zusätzlich wird kurz auf die Schriften
   und die erste Anpassung der Seite gewartet (höchstens 900 ms), dann .wmReady gesetzt.
   Wird von beiden Seiten am Ende des <body> geladen.
   Enthält: Glas-Logo der Startseiten, Menü-Position (Diagnostik), Sicherung
   „ein i-Knopf je Überschrift“, Auswahllisten mit Suchfeld.
   Gemeinsames Verhalten NUR hier ändern, nicht in den Seiten.
   ========================================================================== */
/* Einblenden erst, wenn Design, Schriften und die ersten Anpassungen (Tab-Köpfe, Karten, Symbole) stehen */
(()=>{ const de=document.documentElement; if(de.classList.contains("wmReady")) return;
  const wait=ms=>new Promise(r=>setTimeout(r,ms)), fonts=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,wait(1200)]):Promise.resolve();
  /* Startbilder (Logo, Foto) abwarten, höchstens 4 s: sonst erscheint die Startseite erst leer und füllt sich ruckweise */
  const img=s=>s?new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>r();i.src=s;if(i.complete)r()}):0, st=document.querySelector('#startScr:not([hidden]),#start:not([hidden])'), lo=st&&st.querySelector('img');
  const pics=st?Promise.race([Promise.all([img(lo&&lo.src),img(document.getElementById('startScr')?'brand/start_bg.jpg':'assets/start-bg.jpg')]),wait(4000)]):0;
  Promise.all([fonts,pics,wait(950)]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>de.classList.add("wmReady")))); })();
/* Logo und Schriftzug wie die Glas-Knöpfe: Schatten darunter, milchige Glasfüllung, helle Lichtkante entlang der Form */
(function(){
 const sel='#startLogo,#authScr .authLogo,#start>img';
 if(!document.getElementById('lgRimSvg')){const d=document.createElement('div');d.id='lgRimSvg';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML='<svg width="0" height="0" aria-hidden="true"><filter id="lgRim" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="er"/><feComposite in="SourceAlpha" in2="er" operator="out" result="edge"/><feFlood flood-color="#ffffff" flood-opacity=".95"/><feComposite in2="edge" operator="in"/></filter><filter id="lgBevel" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="b"/><feOffset in="b" dx="-1" dy="3" result="bd"/><feComposite in="SourceAlpha" in2="bd" operator="out" result="hi"/><feFlood flood-color="#ffffff" flood-opacity=".9"/><feComposite in2="hi" operator="in" result="hiC"/><feOffset in="b" dx="1" dy="-3" result="bu"/><feComposite in="SourceAlpha" in2="bu" operator="out" result="lo"/><feFlood flood-color="#00324e" flood-opacity=".32"/><feComposite in2="lo" operator="in" result="loC"/><feMerge><feMergeNode in="loC"/><feMergeNode in="hiC"/></feMerge></filter><filter id="lgText" x="-10%" y="-30%" width="120%" height="190%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="sb"/><feOffset in="sb" dy="6" result="so"/><feFlood flood-color="#000" flood-opacity=".30"/><feComposite in2="so" operator="in" result="sh"/><feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/><feOffset in="b" dx="-.6" dy="2" result="bd"/><feComposite in="SourceAlpha" in2="bd" operator="out" result="hi"/><feFlood flood-color="#ffffff" flood-opacity=".9"/><feComposite in2="hi" operator="in" result="hiC"/><feOffset in="b" dx=".6" dy="-2" result="bu"/><feComposite in="SourceAlpha" in2="bu" operator="out" result="lo"/><feFlood flood-color="#00324e" flood-opacity=".32"/><feComposite in2="lo" operator="in" result="loC"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="loC"/><feMergeNode in="hiC"/></feMerge></filter></svg>';   /* lgText: Schriftzug unter dem Logo mit gleicher Prägung und gleichem Schatten wie das Logo */
  document.body.appendChild(d)}
 const add=img=>{if(img.dataset.lg)return;img.dataset.lg=1;img.classList.add('lgLogoImg');
  const mk=(tag,c)=>{const e=document.createElement(tag);e.className=c;e.setAttribute('aria-hidden','true');if(tag==='img')e.alt='';return e};
  const sh=mk('img','lgLogoSh'),gl=mk('span','lgLogo'),rim=mk('img','lgLogoRim'),L=[sh,gl,rim];
  const set=()=>{const p=img.offsetParent;if(!p||img.hidden||!img.offsetWidth){L.forEach(e=>{if(!e.hidden)e.hidden=true});return}
   if(gl.parentNode!==p){L.forEach(e=>p.appendChild(e))}if(getComputedStyle(p).position==='static')p.style.position='relative';
   const src=img.currentSrc||img.src,u='url("'+src.replace(/"/g,'%22')+'")';if(gl.dataset.u!==u){gl.dataset.u=u;gl.style.webkitMaskImage=u;gl.style.maskImage=u;sh.src=src;rim.src=src}
   const r=img.getBoundingClientRect(),q=p.getBoundingClientRect(),st={left:(r.left-q.left+p.scrollLeft-p.clientLeft)+'px',top:(r.top-q.top+p.scrollTop-p.clientTop)+'px',width:r.width+'px',height:r.height+'px'};
   const key=JSON.stringify(st);if(gl.dataset.k===key&&!gl.hidden)return;gl.dataset.k=key;L.forEach(e=>{for(const k in st)e.style.setProperty(k,st[k],'important');['right','bottom'].forEach(k=>e.style.setProperty(k,'auto','important'));e.style.setProperty('position','absolute','important');e.style.setProperty('margin','0','important');e.style.setProperty('padding','0','important');e.style.setProperty('border','0','important');e.style.setProperty('transform','none','important');e.style.setProperty('max-width','none','important');if(e.hidden)e.hidden=false})};
  new ResizeObserver(set).observe(img);addEventListener('resize',set);img.addEventListener('load',set);
  new MutationObserver(set).observe(img,{attributes:true,attributeFilter:['hidden','src','class','style']});
  {const s=img.closest('#startScr,#authScr,#start');s&&new MutationObserver(()=>requestAnimationFrame(set)).observe(s,{attributes:true,subtree:true,attributeFilter:['hidden','class']})}
  set();setTimeout(set,300);setTimeout(set,1200)};
 const run=()=>document.querySelectorAll(sel).forEach(i=>i.tagName==='IMG'&&!i.classList.contains('lgLogoSh')&&!i.classList.contains('lgLogoRim')&&add(i));
 run();setTimeout(run,600);
})();
/* Startseiten: Text der Auswahlknöpfe in <span class="lgTxt"> fassen, damit er wie das Logo als Glas-Schrift gestaltet werden kann (Stil in wimove-design.css) */
(function(){const sel='#startScr .startBtn,#start .sk button';
 const wrap=()=>document.querySelectorAll(sel).forEach(b=>{b.childNodes.forEach(n=>{if(n.nodeType===3&&n.nodeValue.trim()){const s=document.createElement('span');s.className='lgTxt';n.parentNode.insertBefore(s,n);s.appendChild(n)}})});
 const go=()=>{wrap();document.querySelectorAll('#startScr,#start').forEach(r=>new MutationObserver(wrap).observe(r,{childList:true,subtree:true,characterData:true}))};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
/* Symbole an Knöpfen: „hinzufügen / anlegen / neu“ bekommt ein Plus, „löschen / entfernen / leeren / verwerfen“ einen Papierkorb.
   Knöpfe mit eigenem Symbol (SVG oder Zeichen am Anfang wie „＋“, „⇄“, „‹“) bleiben unverändert. Stil: .wmIco in wimove-design.css */
(function(){
 const ICO={add:'<path d="M12 5v14M5 12h14"/>',del:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>'};
 const ADD=/(hinzufügen|anlegen|^neue?[rsnm]?(\s|$))/i, DEL=/(löschen|entfernen|leeren|verwerfen)/i;
 const txt=b=>{let s='';b.childNodes.forEach(n=>{if(n.nodeType===3)s+=n.nodeValue;else if(n.nodeType===1&&!n.matches('svg,input,small,.wmIco'))s+=n.textContent});return s.replace(/\s+/g,' ').trim()};
 const run=()=>document.querySelectorAll('button,label.btn').forEach(b=>{
  if(b.querySelector('svg')||(b.closest('.selpop,#startScr,#start,.vTools,.subtabs,.tabs,#ldPanel,#ldStage,#dg,#wmPkRow')&&!b.matches('.wmLdClr')))return;   /* „… leeren“ der Diagnostik bekommt denselben Papierkorb wie im Bikefitting */   /* Diagnostik setzt eigene Symbole (ldIco) */
  const t=txt(b);if(!t||!/^[A-Za-zÄÖÜäöü]/.test(t))return;
  const k=DEL.test(t)?'del':ADD.test(t)?'add':'';if(!k)return;
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','wmIco');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=ICO[k];b.insertBefore(s,b.firstChild)});
 let t=0;const go=()=>{run();new MutationObserver(()=>{clearTimeout(t);t=setTimeout(run,120)}).observe(document.body,{childList:true,subtree:true,characterData:true})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
/* Bikefitting, Bike Set Up: „Alle Radarten anzeigen“ unter den Strich der Überschrift „Fahrrad“ setzen und
   „Ist-Zustand / Optimiert“ direkt darüber, unmittelbar über den Feldern (die Tabelle wird von der Seite neu gezeichnet, daher beobachten) */
/* Bikefitting, Video → Messen: Anzeige des aktuellen Messwerts (#vVal) ausblenden, solange nichts gemessen wird (nur „–“) */
(function(){const go=()=>{const v=document.getElementById('vVal');if(!v)return;
 const upd=()=>{const t=v.textContent.trim();v.classList.toggle('wmEmpty',!t||t==='–'||t==='-'||t==='—')};
 upd();new MutationObserver(upd).observe(v,{childList:true,characterData:true,subtree:true})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
/* Bikefitting: Reiter-Leiste – passt sie nicht in eine Zeile, zeigt sie statt der Beschriftungen Symbole (Name bleibt als Tooltip). Stil: .wmIcoTabs in wimove-design.css */
(function(){const ICO={"befund":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4.5\" y=\"4.5\" width=\"15\" height=\"17\" rx=\"2\"/><path d=\"M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z\"/><path stroke=\"var(--icon-accent, #1673d1)\" d=\"M7.5 13.5h2.5l1.5-3 2 5.5 1.5-2.5h1.5\"/></svg>","setup":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 36 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><defs><clipPath id=\"bsL\"><rect x=\"0\" y=\"0\" width=\"16.6\" height=\"24\"/></clipPath><clipPath id=\"bsR\"><rect x=\"19.4\" y=\"0\" width=\"16.6\" height=\"24\"/></clipPath></defs><g clip-path=\"url(#bsL)\"><g transform=\"translate(18.6 3.4) scale(-0.66 0.66)\" stroke-width=\"1.97\"><circle cx=\"6\" cy=\"16.5\" r=\"5\"/><circle cx=\"22\" cy=\"16.5\" r=\"5\"/><path d=\"M6 16.5 11 9.5h8L13 16.5H6\"/><path d=\"M10.6 7.5 13 16.5\"/><path d=\"M19 9.5l3 7\"/><path d=\"M8.6 7.5h4\"/><path d=\"M19 9.5l.4-2h2.1c1 0 1.6.8 1.6 1.8s-.6 1.7-1.5 1.7\"/><circle cx=\"13\" cy=\"16.5\" r=\".6\" fill=\"currentColor\"/></g></g><path stroke=\"var(--icon-accent, #1673d1)\" d=\"M18 4v16\"/><g clip-path=\"url(#bsR)\"><g transform=\"translate(17.4 3.4) scale(0.66)\" stroke-width=\"1.97\"><circle cx=\"6\" cy=\"16.5\" r=\"5\"/><circle cx=\"22\" cy=\"16.5\" r=\"5\"/><path d=\"M6 16.5 11 9.5h8L13 16.5H6\"/><path d=\"M10.6 7.5 13 16.5\"/><path d=\"M19 9.5l3 7\"/><path d=\"M8.6 7.5h4\"/><path d=\"M19 9.5l.4-2h2.1c1 0 1.6.8 1.6 1.8s-.6 1.7-1.5 1.7\"/><circle cx=\"13\" cy=\"16.5\" r=\".6\" fill=\"currentColor\"/></g></g></svg>","person":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"7.5\" r=\"4\"/><path d=\"M4.5 20.5v-1c0-3.3 3.4-5.5 7.5-5.5s7.5 2.2 7.5 5.5v1z\"/></svg>","bike":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 28 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"16.5\" r=\"5\"/><circle cx=\"22\" cy=\"16.5\" r=\"5\"/><path d=\"M6 16.5 11 9.5h8L13 16.5H6\"/><path d=\"M10.6 7.5 13 16.5\"/><path d=\"M19 9.5l3 7\"/><path d=\"M8.6 7.5h4\"/><path d=\"M19 9.5l.4-2h2.1c1 0 1.6.8 1.6 1.8s-.6 1.7-1.5 1.7\"/><circle cx=\"13\" cy=\"16.5\" r=\".6\" fill=\"currentColor\"/></svg>","comp":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><defs><mask id=\"btM\"><rect width=\"24\" height=\"24\" fill=\"#fff\" stroke=\"none\"/><rect x=\"-4\" y=\"-4.1\" width=\"17\" height=\"8.2\" rx=\"4.1\" fill=\"#000\" stroke=\"none\" transform=\"translate(12 12) rotate(135)\"/></mask></defs><g mask=\"url(#btM)\"><circle cx=\"12\" cy=\"12\" r=\"10.1\" stroke-width=\"2.2\" stroke-dasharray=\"1.45 1.45\" stroke-linecap=\"butt\"/><circle cx=\"12\" cy=\"12\" r=\"8.4\"/><circle cx=\"12\" cy=\"12\" r=\"3.4\"/><path d=\"M14.40 9.60 L17.80 6.20\"/><path d=\"M14.40 14.40 L17.80 17.80\"/><path d=\"M9.60 9.60 L6.20 6.20\"/></g><g transform=\"translate(12 12) rotate(135)\"><rect x=\"-2.6\" y=\"-2.7\" width=\"14.2\" height=\"5.4\" rx=\"2.7\"/><circle cx=\"9\" cy=\"0\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/></g><rect x=\"10.9\" y=\"10.9\" width=\"2.2\" height=\"2.2\" rx=\".3\" transform=\"rotate(45 12 12)\" fill=\"var(--icon-accent, #1673d1)\" stroke=\"none\"/></svg>","fit":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 34 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(0 2.6) scale(0.9)\" stroke-width=\"1.75\"><circle cx=\"6\" cy=\"16.5\" r=\"5\"/><circle cx=\"22\" cy=\"16.5\" r=\"5\"/><path d=\"M6 16.5 11 9.5h8L13 16.5H6\"/><path d=\"M10.6 7.5 13 16.5\"/><path d=\"M19 9.5l3 7\"/><path d=\"M8.6 7.5h4\"/><path d=\"M19 9.5l.4-2h2.1c1 0 1.6.8 1.6 1.8s-.6 1.7-1.5 1.7\"/><circle cx=\"13\" cy=\"16.5\" r=\".6\" fill=\"currentColor\"/></g><g stroke=\"var(--icon-accent, #1673d1)\"><path d=\"M9 4h12M11 2.2 9 4l2 1.8M19 2.2 21 4l-2 1.8\"/><path d=\"M31 8v13M29.2 10 31 8l1.8 2M29.2 19l1.8 2 1.8-2\"/></g></svg>","video":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"3\"/><path d=\"M10 9v6l5-3z\" stroke=\"var(--icon-accent, #1673d1)\" fill=\"var(--icon-accent, #1673d1)\"/></svg>","pdf":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5z\"/><path d=\"M14 2.5v5h5\"/><g fill=\"var(--icon-accent, #1673d1)\" stroke=\"none\"><rect x=\"8\" y=\"14\" width=\"2\" height=\"4\" rx=\".4\"/><rect x=\"11\" y=\"11\" width=\"2\" height=\"7\" rx=\".4\"/><rect x=\"14\" y=\"13\" width=\"2\" height=\"5\" rx=\".4\"/></g></svg>","data":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"2.75\"/><path d=\"M4 5v14c0 1.5 3.6 2.75 8 2.75s8-1.25 8-2.75V5\"/><path d=\"M4 9.7c0 1.5 3.6 2.75 8 2.75s8-1.25 8-2.75M4 14.4c0 1.5 3.6 2.75 8 2.75s8-1.25 8-2.75\"/></svg>","admin":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.5 4.5 5.5v6c0 4.6 3.2 8.3 7.5 10 4.3-1.7 7.5-5.4 7.5-10v-6z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/><path d=\"M8.3 16.2c.7-1.6 2.1-2.5 3.7-2.5s3 .9 3.7 2.5\"/></svg>"};
 const go=()=>{const bar=document.querySelector('aside>.tabs');if(!bar)return;
  bar.querySelectorAll('.tab[data-tab]').forEach(b=>{if(b.querySelector('.wmTabIco'))return;const s=ICO[b.dataset.tab];if(!s)return;const lab=document.createElement('span');lab.className='wmTabLab';[...b.childNodes].forEach(n=>lab.appendChild(n));b.insertAdjacentHTML('afterbegin',s);b.appendChild(lab);const t=lab.textContent.trim();if(!b.title)b.title=t;if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',t)});
  const wraps=()=>{const c=bar.cloneNode(true);c.classList.remove('wmIcoTabs');c.removeAttribute('role');c.style.cssText='position:absolute;visibility:hidden;pointer-events:none;left:-99999px;top:0;width:'+bar.getBoundingClientRect().width+'px';c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));bar.parentElement.appendChild(c);
   const v=[...c.querySelectorAll('.tab')].filter(t=>t.offsetWidth>0);const r=v.length>1&&v.some(t=>Math.abs(t.offsetTop-v[0].offsetTop)>4);c.remove();return r};
  let raf=0;const check=()=>{const w=wraps();if(bar.classList.contains('wmIcoTabs')!==w)bar.classList.toggle('wmIcoTabs',w)};const q=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(check)};
  new ResizeObserver(q).observe(bar.parentElement||bar);addEventListener('resize',q);new MutationObserver(q).observe(document.body,{attributes:true,attributeFilter:['class']});q();setTimeout(q,800)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
/* Leistungsdiagnostik: Reiter-Leiste genauso – bei Platzmangel Symbole statt Beschriftungen (Reiter entstehen erst beim Aufbau, daher warten) */
(function(){const ICO={"befund":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4.5\" y=\"4.5\" width=\"15\" height=\"17\" rx=\"2\"/><path d=\"M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z\"/><path stroke=\"var(--icon-accent, #1673d1)\" d=\"M7.5 13.5h2.5l1.5-3 2 5.5 1.5-2.5h1.5\"/></svg>","laktat":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"371 52 210 251\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M476 76C470 108 406 156 406 209A70 70 0 0 0 546 209C546 156 482 108 476 76Z\"/><path stroke-width=\"11\" opacity=\".5\" d=\"M458 144Q444 158 436 180\"/><path stroke-width=\"11\" d=\"M444 222L510 196\"/><path stroke=\"var(--icon-accent, #1673d1)\" stroke-width=\"13\" d=\"M444 237L480 231Q500 214 508 180\"/><g fill=\"var(--icon-accent, #1673d1)\" stroke=\"none\"><circle cx=\"444\" cy=\"237\" r=\"11.5\"/><circle cx=\"480\" cy=\"231\" r=\"11.5\"/><circle cx=\"508\" cy=\"180\" r=\"11.5\"/></g></svg>","A":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"66 66 220 212\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path stroke=\"var(--icon-accent, #1673d1)\" stroke-width=\"10\" d=\"M143 184L125 171L120 159M125 171L114 176M140 196L125 208L110 209M125 208L126 220M141 200L140 222\"/><path d=\"M150 158V130Q150 119 139 119.5C107 122 80 172 80 232C80 249 86 259 97 259C109 259 108 246 150 228Q167 220 165 203L160 184\"/><path d=\"M176 160L141 192\"/><g transform=\"matrix(-1 0 0 1 352 0)\"><path stroke=\"var(--icon-accent, #1673d1)\" stroke-width=\"10\" d=\"M143 184L125 171L120 159M125 171L114 176M140 196L125 208L110 209M141 200L140 222\"/><path d=\"M150 158V130Q150 119 139 119.5C107 122 80 172 80 232C80 249 86 259 97 259C109 259 108 246 150 228Q167 220 165 203L160 184\"/><path d=\"M176 160L141 192\"/></g><path fill=\"currentColor\" stroke=\"none\" d=\"M164 96V88a12 12 0 0 1 24 0V96zM164 103h24v9h-24zM164 120h24v9h-24zM164 137h24v28h-24z\"/></svg>","grafik":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 3.5v17h17\"/><path stroke=\"var(--icon-accent, #1673d1)\" d=\"M7 15.5l3.5-4.5 3 2.5 5.5-7\"/><g fill=\"var(--icon-accent, #1673d1)\" stroke=\"none\"><circle cx=\"7\" cy=\"15.5\" r=\"1.3\"/><circle cx=\"10.5\" cy=\"11\" r=\"1.3\"/><circle cx=\"13.5\" cy=\"13.5\" r=\"1.3\"/><circle cx=\"19\" cy=\"6.5\" r=\"1.3\"/></g></svg>","R":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5z\"/><path d=\"M14 2.5v5h5\"/><g fill=\"var(--icon-accent, #1673d1)\" stroke=\"none\"><rect x=\"8\" y=\"14\" width=\"2\" height=\"4\" rx=\".4\"/><rect x=\"11\" y=\"11\" width=\"2\" height=\"7\" rx=\".4\"/><rect x=\"14\" y=\"13\" width=\"2\" height=\"5\" rx=\".4\"/></g></svg>","optionen":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.5 4.5 5.5v6c0 4.6 3.2 8.3 7.5 10 4.3-1.7 7.5-5.4 7.5-10v-6z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/><path d=\"M8.3 16.2c.7-1.6 2.1-2.5 3.7-2.5s3 .9 3.7 2.5\"/></svg>"};
 const go=()=>{const f=document.querySelector('#ldPanel .ntab[data-nt]');if(!f)return setTimeout(go,500);const bar=f.parentElement;bar.classList.add('wmLdTabs');
  const put=()=>bar.querySelectorAll('.ntab[data-nt]').forEach(b=>{if(b.querySelector('.wmTabIco'))return;const s=ICO[b.dataset.nt];if(!s)return;const lab=document.createElement('span');lab.className='wmTabLab';[...b.childNodes].forEach(n=>lab.appendChild(n));b.insertAdjacentHTML('afterbegin',s);b.appendChild(lab);const t=lab.textContent.trim();if(!b.title)b.title=t;if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',t)});
  const wraps=()=>{const c=bar.cloneNode(true);c.classList.remove('wmIcoTabs');c.removeAttribute('role');c.style.cssText='position:absolute;visibility:hidden;pointer-events:none;left:-99999px;top:0;width:'+bar.getBoundingClientRect().width+'px';c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));bar.parentElement.appendChild(c);
   const v=[...c.querySelectorAll('.ntab')].filter(t=>t.offsetWidth>0);const r=v.length>1&&v.some(t=>Math.abs(t.offsetTop-v[0].offsetTop)>4);c.remove();return r};
  let raf=0;const check=()=>{put();if(!bar.classList.contains('wmIcoTabs'))bar.classList.add('wmIcoTabs')};const q=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(check)};   /* wie im Bikefitting: immer Symbole, Name als Tooltip */
  new ResizeObserver(q).observe(bar.parentElement||bar);addEventListener('resize',q);q();setTimeout(q,800)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(go,300));else setTimeout(go,300);})();
/* Admin-Einstellungen übertragen
   WM_LDX: alle Admin-Daten der Leistungsdiagnostik sammeln/zurückschreiben (Admin, Felder je Tab; Pakete und Standardwerte gehören jedem Konto selbst) – zentral (db) und im Browser.
   WM_FITX: dasselbe für das Bikefitting, wenn dessen Seite nicht offen ist (aus der Leistungsdiagnostik heraus).
   In beiden Admin-Bereichen: „Fitting und Diagnostik exportieren/importieren“ in einer gemeinsamen Datei. */
(function(){
 /* Datei speichern: im Artefakt über die Download-Funktion von Claude, sonst als normaler Download */
 window.WM_SAVE=async(name,text)=>{const b=new Blob([text],{type:'application/json'});let dl=null;try{dl=window.claude&&claude.use?await claude.use('downloads'):null}catch(e){}
  if(dl){await dl.save({filename:name,data:b});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)};
 const saveErr=e=>e&&e.code==='declined'?'Export abgebrochen.':'Nicht exportiert ('+((e&&(e.message||e.code))||e)+').';window.WM_SAVE.err=saveErr;
 const LSK=k=>k==='wm-ldadmin'||/(ldfeld|ldf_|felder)/i.test(k);
 const dbP=()=>window.claude&&claude.use?claude.use('db').catch(()=>null):Promise.resolve(null);
 window.WM_LDX={
  collect:async()=>{const ls={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(LSK(k))ls[k]=localStorage.getItem(k)}}catch(e){}
   const docs={},db=await dbP();if(db){for(const p of ['settings/ldadmin','settings/ldfelder']){try{const s=await db.doc(p).get();if(s&&s.exists)docs[p]=s.data()}catch(e){}}}
   return{app:'wimove-ld-all',v:1,at:Date.now(),ls,docs}},
  apply:async x=>{Object.entries((x&&x.ls)||{}).forEach(([k,v])=>{if(LSK(k))try{localStorage.setItem(k,v)}catch(e){}});const db=await dbP();let ok=0,bad=0;
   if(db)for(const[p,v]of Object.entries((x&&x.docs)||{}).filter(([p])=>p.startsWith('settings/'))){try{await db.doc(p).set(v);ok++}catch(e){bad++}}return{ok,bad,central:!!db}}};
 const LIB=['customParts','partFix','partDel','partRename','partBrands','customBikes','bikeFix','bikeDel','bikeRename','bikeType'],BF='bike-geo-v3';
 const local=()=>{try{return JSON.parse(localStorage.getItem(BF)||'null')}catch(e){return null}};
 window.WM_FITX={
  /* gleicher Aufbau wie „Admin-Einstellungen exportieren“ im Bikefitting; es zählt der neuere Stand (zentral oder in diesem Browser) */
  collect:async()=>{const st=local()||{},db=await dbP();let f=null,l=null;if(db){const g=async p=>{const x=await db.doc(p).get();return x&&x.exists?x.data():null};f=await g('settings/factory');l=await g('settings/library')}
   const fl=st.modelStd&&(!f||!f.vals||st.modelStdAt>=f.at),ll=!l||!l.data||st.libAt>l.at,src=ll?st:l.data;
   if(!db&&!st.modelStd)throw new Error('Einstellungen vom Fitting nicht erreichbar');
   return JSON.parse(JSON.stringify({kind:'wifitpro-admin',v:1,at:Date.now(),factory:{vals:(fl?st.modelStd:f&&f.vals)||{},at:(fl?st.modelStdAt:f&&f.at)||null},library:{data:Object.fromEntries(LIB.map(k=>[k,src[k]||null]))}}))},
  apply:async o=>{const now=Date.now(),vals=o.factory.vals,L=(o.library&&o.library.data)||{},data=Object.fromEntries(LIB.map(k=>[k,L[k]||null])),db=await dbP();let central=!!db;
   if(db)try{await db.doc('settings/factory').set({vals,at:now});await db.doc('settings/library').set({at:now,data})}catch(e){central=false}
   if(!central){const st=local();if(!st)throw new Error('Fitting konnte nicht gespeichert werden');Object.assign(st,{modelStd:vals,modelStdAt:now,libAt:now},Object.fromEntries(LIB.map(k=>[k,L[k]||(/^(partDel|bikeDel|customBikes)$/.test(k)?[]:{})])));localStorage.setItem(BF,JSON.stringify(st))}
   return{central}}};
 const okFit=o=>!!(o&&o.kind==='wifitpro-admin'&&o.factory&&o.factory.vals&&typeof o.factory.vals==='object');
 /* Knöpfe unter die vorhandene Export-Zeile setzen; bc = Knopfklassen, F/D = Zugriff auf Fitting und Diagnostik */
 const build=(row,bc,go1,note,F,D,after)=>{const w=document.createElement('div');w.className='row wmAllRow';w.innerHTML=`<button class="${bc}" type="button" id="wmAllExp">Fitting und Diagnostik exportieren</button><button class="${bc}" type="button" id="wmAllImpB">Fitting und Diagnostik importieren</button><input type="file" id="wmAllImpF" accept=".json,application/json" hidden>`;row.after(w);
  const ask=document.createElement('div');ask.className='row wmAllRow';ask.hidden=true;ask.innerHTML=`<span id="wmAllTxt" style="flex:1 1 100%"></span><button class="${go1}" type="button" id="wmAllOk">Ja, beides ersetzen</button><button class="${bc}" type="button" id="wmAllNo">Abbrechen</button>`;w.after(ask);
  const $=id=>document.getElementById(id),bad=e=>note('Import nicht möglich ('+(e.message||e)+').');
  $('wmAllExp').onclick=async()=>{note('Exportiere …');try{const f=await F.collect(),d=await D.collect(),t=new Date(),p=n=>String(n).padStart(2,'0'),day=`${t.getFullYear()}-${p(t.getMonth()+1)}-${p(t.getDate())}`,name=`wimove-admin-fitting-diagnostik-${day}.json`;
   await WM_SAVE(name,JSON.stringify({app:'wimove-admin-all',v:1,at:Date.now(),fitting:{name:`WiFitPro_Admin_${day}.json`,text:JSON.stringify(f)},diagnostik:d},null,1));note('Exportiert: '+name)}catch(e){note(saveErr(e))}};
  let pend=null;const fi=$('wmAllImpF');$('wmAllImpB').onclick=()=>{fi.value='';fi.click()};
  fi.onchange=()=>{const f=fi.files&&fi.files[0];if(!f)return;f.text().then(t=>{let j=null,o=null;try{j=JSON.parse(t);o=j&&j.app==='wimove-admin-all'&&j.fitting?JSON.parse(j.fitting.text):null}catch(e){}if(!okFit(o))throw new Error('keine gemeinsame Datei von Fitting und Diagnostik');pend={o,d:j.diagnostik};
   $('wmAllTxt').textContent=`„${f.name}“ importieren? Die Admin-Einstellungen von Fitting und Diagnostik werden ersetzt.`;ask.hidden=false;note('')}).catch(e=>{pend=null;ask.hidden=true;bad(e)})};
  $('wmAllNo').onclick=()=>{pend=null;ask.hidden=true};
  $('wmAllOk').onclick=async()=>{if(!pend)return;const{o,d}=pend;pend=null;ask.hidden=true;note('Importiere …');try{const a=await F.apply(o),b=d?await D.apply(d):null;after(a,b)}catch(e){bad(e)}}};
 const go=()=>{if(document.getElementById('wmAllExp'))return;
  const exp=document.getElementById('admExp');   /* Bikefitting */
  if(exp&&window.WM_FIT){const note=t=>{const n=document.getElementById('admXferNote');if(n)n.textContent=t};
   return build(exp.closest('.row'),'btn ghost small','btn small',note,WM_FIT,WM_LDX,(a,b)=>note('Fitting und Diagnostik importiert'+((b&&(!b.central||b.bad))||!a.central?', aber nicht alles zentral gespeichert (gilt nur in diesem Browser)':'')+'. Die Diagnostik übernimmt die Einstellungen beim nächsten Öffnen.'))}
  const le=document.getElementById('ldaExp');   /* Leistungsdiagnostik: Admin-Bereich entsteht erst beim Aufbau */
  if(le&&window.LD_ADMX)return build(le.parentElement,'ghost','go',LD_ADMX.note,WM_FITX,LD_ADMX,a=>LD_ADMX.done(a.central?'':'Fitting nur in diesem Browser gespeichert. '));
  if(++n<60)setTimeout(go,500)};let n=0;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(go,600));else setTimeout(go,600);
})();
/* Sicherung: je Überschrift höchstens ein i-Knopf (der zum aktuellen Text passende) */
(function(){const lab=h=>{let s='';h.childNodes.forEach(n=>{if(n.nodeType===3)s+=n.nodeValue});return s.replace(/\s+/g,' ').trim()};
 const run=()=>{const seen=new Set();document.querySelectorAll('.infoBtn').forEach(b=>{const h=b.parentElement;if(!h||seen.has(h))return;seen.add(h);
  const bs=[...h.querySelectorAll(':scope>.infoBtn')].filter(x=>!x.hidden);if(bs.length<2)return;const t=lab(h);
  const keep=bs.find(x=>(x.dataset.tipk||'').split('|').slice(1).join('|').trim()===t)||bs[0];bs.forEach(x=>{if(x!==keep)x.remove()})})};
 let t=0;const go=()=>{run();new MutationObserver(()=>{clearTimeout(t);t=setTimeout(run,80)}).observe(document.body,{childList:true,subtree:true})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
/* Leistungsdiagnostik: Menü immer unter dem Menü-Knopf öffnen (nicht überlappend) */
(function(){const m=document.getElementById('wmMenu');if(!m)return;
 const place=()=>{if(m.hidden)return;const b=document.querySelector('#ldStageBar .menuB,.menuB');if(!b||!b.offsetWidth)return;const r=b.getBoundingClientRect();
  m.style.setProperty('top',Math.round(r.bottom+10)+'px','important');m.style.setProperty('left',Math.round(r.left)+'px','important')};
 new MutationObserver(place).observe(m,{attributes:true,attributeFilter:['hidden']});addEventListener('resize',place);place();})();

/* Auswahllisten mit Suchfeld: Klick öffnet eine eigene Liste mit Suchzeile oben; Tippen auf einer geschlossenen Liste
   öffnet sie direkt mit dem getippten Text. Alle Wörter müssen im Namen vorkommen (Reihenfolge egal), Treffer am Anfang zuerst.
   Pfeiltasten wählen, Enter/Klick übernimmt, Esc bricht ab. Auf Touch-Geräten bleibt die normale Liste. */
(()=>{
  const coarse=matchMedia("(pointer:coarse)").matches;
  const pop=document.createElement("div"); pop.className="selpop"; pop.hidden=true;
  pop.innerHTML=`<input class="selq" type="text" placeholder="Suchen …" autocomplete="off" spellcheck="false"><div class="sellist" role="listbox"></div>`;
  document.body.appendChild(pop);
  const q=pop.querySelector(".selq"), list=pop.querySelector(".sellist");
  let cur=null, items=[], act=0;
  const norm2=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/^[–\-\s]+/,"");
  const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function place(){ if(!cur) return; const r=cur.getBoundingClientRect(), vh=innerHeight;
    const w=Math.max(r.width,240), below=vh-r.bottom-8, up=r.top-8, h=Math.min(360,Math.max(below,up));
    pop.style.left=Math.min(Math.max(4,r.left),innerWidth-w-4)+"px"; pop.style.width=w+"px";
    list.style.maxHeight=(h-44)+"px";
    if(below>=Math.min(260,up)){ pop.style.top=(r.bottom+2)+"px"; pop.style.bottom=""; } else { pop.style.top=""; pop.style.bottom=(vh-r.top+2)+"px"; } }
  function filter(){
    const words=norm2(q.value).split(/\s+/).filter(Boolean), qq=norm2(q.value).trim();
    const all=[...cur.options].filter(o=>!o.hidden&&!o.disabled), isAdd=o=>/^\s*(\+|Eigene Eingabe|Eigener Wert)/.test(o.text), adds=all.filter(isAdd), opts=all.filter(o=>!isAdd(o));   /* „Eigene Eingabe…“ und „+ … hinzufügen/anlegen“ immer ganz unten und auch ohne Suchtreffer sichtbar */
    items=words.length?opts.filter(o=>{ const t=norm2(o.text); return words.every(w=>t.includes(w)); }):opts;
    /* alphabetisch (Zahlen der Größe nach), bei längeren Listen; Platzhalter wie „–“, „Standard“, „Kein …“ bleiben oben. Kurze Listen mit fester Reihenfolge (z. B. XS–XL, Fahrstil) bleiben unverändert */
    const sizeList=opts.every(o=>/^\s*([–\-]|\d*X{0,3}[SML]|X{1,3}L)\s*$/i.test(o.text));
    if(opts.length>=6&&!sizeList){ const top=o=>/^\s*([–\-]|standard\b|kein|keine|bitte|alle\b|nicht\b)/i.test(o.text); const head=items.filter(top), rest=items.filter(o=>!top(o));
      rest.sort((a,b)=>a.text.trim().localeCompare(b.text.trim(),"de",{numeric:true,sensitivity:"base"})); items=[...head,...rest]; }
    if(qq) items=items.slice().sort((a,b)=>(norm2(b.text).startsWith(qq)?1:0)-(norm2(a.text).startsWith(qq)?1:0));
    const hits=items.length; items=[...items,...adds];
    act=Math.max(0,words.length?0:items.findIndex(o=>o.value===cur.value));
    const row=(o,i)=>`<div class="selit${i===act?" act":""}${o.value===cur.value?" sel":""}" data-i="${i}" role="option">${esc(o.text)}</div>`;
    list.innerHTML=(hits?"":`<div class="selnone">kein Treffer</div>`)+items.map(row).join("");
    scrollAct(); }
  function scrollAct(){ const el=list.querySelector(".selit.act"); if(el) el.scrollIntoView({block:"nearest"}); }
  function setAct(i){ if(!items.length) return; act=(i+items.length)%items.length; list.querySelectorAll(".selit").forEach((d,k)=>d.classList.toggle("act",k===act)); scrollAct(); }
  function open(el,text=""){ if(cur) close(false); cur=el; pop.hidden=false; q.value=text; place(); filter(); q.focus(); if(text) q.setSelectionRange(text.length,text.length); }
  function close(apply,noFocus){ if(!cur) return; const el=cur, o=items[act]; cur=null; pop.hidden=true;
    const key=el.id, su=el.dataset.su; if(o&&o.value==="__eig") el._eigQ=q.value.trim();   /* getippten Suchtext in die eigene Eingabe übernehmen */
    if(apply&&o&&o.index!==el.selectedIndex){ el.selectedIndex=o.index;   /* nach Position wählen: auch Optionen mit gleichem Wert (z. B. „Größe“ neben „nicht verwenden“) */ el.dispatchEvent(new Event("input",{bubbles:true})); el.dispatchEvent(new Event("change",{bubbles:true})); }
    const findEl=()=>(key&&document.getElementById(key))||(su&&document.querySelector(`select[data-su="${su}"]`))||el;
    const back=findEl(), ae=document.activeElement; if(!noFocus&&back&&back.isConnected&&(!ae||ae===document.body||ae===q)) back.focus({preventScroll:true});
    return findEl; }
  q.addEventListener("input",filter);
  q.addEventListener("keydown",e=>{
    if(e.key==="ArrowDown"){ e.preventDefault(); setAct(act+1); }
    else if(e.key==="ArrowUp"){ e.preventDefault(); setAct(act-1); }
    else if(e.key==="PageDown"){ e.preventDefault(); setAct(Math.min(items.length-1,act+8)); }
    else if(e.key==="PageUp"){ e.preventDefault(); setAct(Math.max(0,act-8)); }
    else if(e.key==="Enter"){ e.preventDefault(); close(true); }
    else if(e.key==="Escape"){ e.preventDefault(); close(false); }
    else if(e.key==="Tab"){ e.preventDefault(); const findEl=close(true,true), shift=e.shiftKey;   /* direkt zum nächsten Feld, ohne die Markierung kurz zurück auf das alte Feld zu setzen */
      if(findEl) setTimeout(()=>{ const back=findEl(); const ev=new KeyboardEvent("keydown",{key:"Tab",shiftKey:shift,bubbles:true,cancelable:true});
        if(!back.isConnected||back.dispatchEvent(ev)) moveFocus(back,shift); },0); } });
  function moveFocus(from,back){   // normales Tab-Verhalten nachbilden (auch Auswahllisten und Knöpfe, wie in Safari ohne „Tab hebt alle Objekte hervor“ sonst nicht)
    const box=(from&&from.closest&&from.closest("dialog[open]"))||document;
    const f=[...box.querySelectorAll('input,select,textarea,button,a[href],[tabindex]')].filter(x=>x.tabIndex>=0&&!x.disabled&&x.type!=="hidden"&&x.getClientRects().length&&getComputedStyle(x).visibility!=="hidden"&&!x.closest(".selpop,[inert],[hidden]")
      &&!(x.type==="radio"&&x.name&&!x.checked&&box.querySelector(`input[type=radio][name="${CSS.escape(x.name)}"]:checked`)));
    const i=f.indexOf(from), n=i<0?(back?f[f.length-1]:f[0]):f[i+(back?-1:1)]; if(n){ n.focus(); if(n.select&&/^(text|search|number|email|tel|url|password)$/.test(n.type||"")) try{ n.select(); }catch(e){} return true; } return false; }
  /* Tab/Umschalt+Tab: selbst weiterschalten, damit Auswahllisten in allen Browsern erreichbar sind */
  document.addEventListener("keydown",e=>{ if(e.key!=="Tab"||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented||cur) return;
    const t=e.target; if(t&&t.closest&&t.closest(".selpop")) return; if(t&&t.tagName==="TEXTAREA"&&t.dataset&&t.dataset.tabIndent) return;
    if(moveFocus(t===document.body?null:t,e.shiftKey)) e.preventDefault(); });
  list.addEventListener("mousedown",e=>e.preventDefault());
  list.addEventListener("click",e=>{ const d=e.target.closest(".selit"); if(!d) return; act=+d.dataset.i; close(true); });
  list.addEventListener("mousemove",e=>{ const d=e.target.closest(".selit"); if(d&&+d.dataset.i!==act) setAct(+d.dataset.i); });
  document.addEventListener("mousedown",e=>{ const was=cur; if(cur&&!pop.contains(e.target)) close(false);
    const el=e.target; if(coarse||el.tagName!=="SELECT"||el.multiple||el.disabled||e.button!==0) return;
    if(was===el){ e.preventDefault(); return; }   /* erneuter Klick in die offene Auswahlleiste schließt die Liste */
    e.preventDefault(); el.focus({preventScroll:true}); open(el); },true);
  document.addEventListener("keydown",e=>{
    const el=e.target; if(el.tagName!=="SELECT"||el.multiple||e.ctrlKey||e.metaKey||e.altKey) return;
    if(e.key.length===1&&e.key!==" "){ e.preventDefault(); open(el,e.key); }
    else if(e.key===" "||e.key==="Enter"||e.key==="ArrowDown"||e.key==="ArrowUp"){ if(!coarse){ e.preventDefault(); open(el); } } },true);   /* mit Leertaste, Enter oder Pfeiltasten öffnen, dann mit Pfeilen wählen und Enter übernehmen */
  addEventListener("resize",()=>place()); document.addEventListener("scroll",e=>{ if(cur&&!pop.contains(e.target)) place(); },true);
})();

/* Diagnostik, Daten-Tab: „Datensicherung“ als aufklappbare Karte wie im Bikefitting (Konto bleibt ein einfacher Bereich) */
(()=>{ const mk=()=>{ const box=document.getElementById("wmLdData"); if(!box||box.querySelector(".wmAccLd")) return !!box;
  const h=[...box.querySelectorAll("h2,h3,h4")].find(x=>/^\s*Datensicherung/.test(x.textContent||"")); if(!h) return false;
  const d=document.createElement("details"); d.className="acc wmAccLd wmTight"; const s=document.createElement("summary");
  while(h.firstChild) s.appendChild(h.firstChild); d.appendChild(s); const body=document.createElement("div"); body.className="wmAccBody"; d.appendChild(body);
  let x=h.nextElementSibling; while(x&&!/^(H2|H3|H4)$/.test(x.tagName)&&!x.querySelector("h2,h3,h4")){ const nx=x.nextElementSibling; body.appendChild(x); x=nx; }
  h.replaceWith(d);
  /* Reihenfolge wie im Bikefitting: „Konto“ oben, darunter „Datensicherung“ */
  try{ const k=[...box.querySelectorAll("h2,h3,h4")].find(x=>/^\s*Konto/.test(x.textContent||""));
    if(k){ const top=el=>{ while(el&&el.parentNode!==box) el=el.parentNode; return el; }, dT=top(d), kT=top(k);
      if(kT&&dT&&kT!==dT){ box.insertBefore(kT,dT); }
      else { const nodes=[k]; let x=k.nextElementSibling; while(x&&!/^(H2|H3|H4|DETAILS)$/.test(x.tagName)&&!x.querySelector("h2,h3,h4,details")){ nodes.push(x); x=x.nextElementSibling; } nodes.forEach(n=>d.parentNode.insertBefore(n,d)); } } }catch(e){}
  return true; };
  const go=()=>{ if(mk()) return; const mo=new MutationObserver(()=>{ if(mk()) mo.disconnect(); }); mo.observe(document.body,{childList:true,subtree:true}); setTimeout(()=>mo.disconnect(),20000); };
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",go); else go(); })();

/* Beide Bereiche: Tab-Überschrift (bzw. erster Block) in jedem Tab im gleichen Abstand unter der Tab-Leiste (28 px).
   Gemessen wird nach jedem Tab-Wechsel; angepasst wird nur der obere Außenabstand des ersten Blocks. */
(()=>{ const GAP=28;
  const vis=e=>!!e&&e.getClientRects().length>0;
  const scroller=el=>{ let a=el.parentElement; while(a&&a!==document.body){ const s=getComputedStyle(a); if(/(auto|scroll)/.test(s.overflowY)&&a.scrollHeight>a.clientHeight+2) return a; a=a.parentElement; } return document.scrollingElement; };
  const firstBlock=()=>{ const fb=document.querySelector("aside>.tabs");
    if(fb&&vis(fb)){ const p=[...document.querySelectorAll("aside [id^=tab-]")].find(vis); if(!p) return null; const h=p.querySelector(".wmTabHead"); return {bar:fb,el:vis(h)?h:[...p.querySelectorAll("h2")].find(vis)}; }
    const lb=document.querySelector("#ldPanel .ldTabsRow"); if(lb&&vis(lb)){ const root=document.getElementById("ldPanel");
      const c=[...root.querySelectorAll("h2,section.ldAcc,details")].filter(e=>vis(e)&&!e.closest(".ldTabsRow,#wmMenu,.selpop")&&!(e.tagName==="H2"&&e.closest("details,section.ldAcc")));
      const below=c.filter(e=>e.getBoundingClientRect().top>=lb.getBoundingClientRect().bottom-1); return {bar:lb,el:below[0]}; }
    return null; };
  const fix=(k=0)=>{ const f=firstBlock(); if(!f||!f.el) return; const sc=scroller(f.el); if(sc&&sc.scrollTop>2) return;
    const gap=f.el.getBoundingClientRect().top-f.bar.getBoundingClientRect().bottom; if(Math.abs(gap-GAP)<1) return;
    const m=parseFloat(getComputedStyle(f.el).marginTop)||0; f.el.style.setProperty("margin-top",Math.max(-60,Math.round(m+GAP-gap))+"px","important");
    if(k<2) requestAnimationFrame(()=>fix(k+1)); };
  const later=()=>{ let n=0; const step=()=>{ fix(); if(++n<20) requestAnimationFrame(step); }; requestAnimationFrame(step); setTimeout(fix,400); };   /* vor jedem Bild prüfen (requestAnimationFrame), damit ein neu angezeigter Tab gleich richtig steht und nicht erst nach dem Zeichnen hüpft */
  document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest(".tab[data-tab],.ntab,.next button,.next a")) later(); },true);
  addEventListener("resize",later);
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",()=>{ setTimeout(fix,900); setTimeout(fix,2600); }); else { setTimeout(fix,900); setTimeout(fix,2600); } })();

/* (früherer Design-Abgleich über den Browserspeicher entfernt; einheitliche Bausteine stehen fest in wimove-design.css) */
try{ localStorage.removeItem("wm-design-tokens"); }catch(e){}

/* Bikefitting: Tab-Leiste immer mit Symbolen, auch bei breitem Fenster keine Beschriftung (Klasse wmIcoTabs bleibt fest gesetzt) */
(()=>{ let n=0; const go=()=>{ const t=document.querySelector("aside>.tabs"); if(!t){ if(++n<20) setTimeout(go,300); return; }
  const fix=()=>{ if(!t.classList.contains("wmIcoTabs")) t.classList.add("wmIcoTabs"); }; fix();
  new MutationObserver(fix).observe(t,{attributes:true,attributeFilter:["class"]}); addEventListener("resize",()=>setTimeout(fix,0)); };
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",go); else go(); })();

/* Diagnostik: doppelte Überschriften – heißt eine Überschrift im Inhalt genau wie die Tab-Überschrift, wird sie ausgeblendet (Klasse wmDupH) */
(()=>{ const norm=t=>(t||"").replace(/\s+/g," ").trim().toLowerCase();
  const own=h=>{ let s=""; h.childNodes.forEach(n=>{ if(n.nodeType===3) s+=n.nodeValue; else if(n.nodeType===1&&!n.matches(".infoBtn,.ib,.ldInfo,button,svg")) s+=n.textContent; }); return norm(s); };
  const run=()=>{ const p=document.getElementById("ldPanel"), hd=document.querySelector("#wmLdHead>h2"); if(!p||!hd) return; const t=norm(hd.textContent);
    p.querySelectorAll("h2,h3").forEach(h=>{ if(h===hd||h.id==="wmLdDataH"||h.closest("#wmLdHead,section.ldAcc>h2,summary")){ if(h.classList.contains("wmDupH")) h.classList.remove("wmDupH"); return; }   /* „Daten“ ist selbst die Tab-Überschrift */ if(h.closest("section.ldAcc")&&h.parentElement.matches("section.ldAcc")&&h===h.parentElement.firstElementChild) return;
      const dup=!!t&&own(h)===t; if(h.classList.contains("wmDupH")!==dup) h.classList.toggle("wmDupH",dup); }); };
  let q=0; const go=()=>{ const p=document.getElementById("ldPanel"); if(!p) return; run(); new MutationObserver(()=>{ clearTimeout(q); q=setTimeout(run,60); }).observe(p,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class"]}); };   /* auch wenn jemand die Klasse wieder entfernt */
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",go); else go(); })();

/* Schieberegler im Glas-Stil: Klasse .wmRng und Füllstand --wmP (die Schiene links vom Knopf ist blau).
   Auch wenn der Wert im Code gesetzt wird, folgt der Füllstand. Die Zeitleisten der Videoanalyse (.vTrk) behalten ihr eigenes Aussehen. */
(()=>{
  const P=HTMLInputElement.prototype, D=Object.getOwnPropertyDescriptor(P,"value"); if(!D||!D.set) return;
  const upd=r=>{ const a=+r.min||0, b=r.max===""?100:+r.max, v=+D.get.call(r), t=b>a?Math.max(0,Math.min(1,(v-a)/(b-a))):0, w=r.offsetWidth||0;   // Knopfmitte läuft nicht bis ganz an den Rand
    const p=w>30?((15+t*(w-30))/w*100).toFixed(2)+"%":(t*100).toFixed(2)+"%"; if(r.style.getPropertyValue("--wmP")!==p) r.style.setProperty("--wmP",p); };
  const ok=r=>r.type==="range"&&!r.closest(".vTrk")&&r.closest("aside,#ldPanel,#ldStage");
  const scan=n=>{ if(n.nodeType!==1) return; const L=n.matches("input[type=range]")?[n]:n.querySelectorAll("input[type=range]"); for(const r of L) if(ok(r)){ r.classList.add("wmRng"); upd(r); if(RO&&!r._wmRO){ r._wmRO=1; RO.observe(r); } } };
  const RO=window.ResizeObserver?new ResizeObserver(E=>{ for(const e of E) upd(e.target); }):null;
  Object.defineProperty(P,"value",{configurable:true,enumerable:D.enumerable,get(){ return D.get.call(this); },set(v){ D.set.call(this,v); if(this.type==="range"&&this.classList.contains("wmRng")) upd(this); }});
  document.addEventListener("input",e=>{ const r=e.target; if(r&&r.type==="range"&&r.classList.contains("wmRng")) upd(r); },true);
  const go=()=>{ const els=document.querySelectorAll("aside,#ldPanel,#ldStage"); els.forEach(el=>{ scan(el); new MutationObserver(M=>{ for(const m of M){ if(m.type==="attributes"){ if(m.target.type==="range"&&m.target.classList.contains("wmRng")) upd(m.target); } else m.addedNodes.forEach(scan); } }).observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:["min","max","value"]}); }); };
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go();
})();
/* Reportvorschau ohne Flackern (beide Apps): neue Seiten erst fertig laden, dann über die alten legen und die alten danach entfernen.
   Unveränderte Seiten bleiben stehen, die Scrollposition bleibt erhalten. */
window.WMPV={
 load:(urls,mk)=>Promise.all(urls.map(u=>{const im=mk(u);if(im.src!==u)im.src=u;im.style.aspectRatio='210/297';return(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>im)})),
 put(box,olds,ims,ref){if(box._pvFin)box._pvFin();if(getComputedStyle(box).position==='static')box.style.position='relative';
  const old=olds(),P=[];ims.forEach((im,i)=>{const o=old[i];if(!o){box.insertBefore(im,ref||null);return}if(o.src===im.src)return;
   const st={position:'absolute',left:o.offsetLeft+'px',top:o.offsetTop+'px',margin:'0'};for(const k in st)im.style.setProperty(k,st[k],'important');o.after(im);P.push([o,im])});
  old.slice(ims.length).forEach(o=>o.remove());
  if(!P.length)return;let t=0;const fin=()=>{clearTimeout(t);box._pvFin=null;P.forEach(([o,im])=>{o.remove();['position','left','top','margin'].forEach(k=>im.style.removeProperty(k))})};box._pvFin=fin;t=setTimeout(fin,160)}};
/* „Eigene Eingabe…“ in Auswahllisten (select[data-eig], beide Apps): der letzte Eintrag öffnet an derselben Stelle ein Textfeld.
   Enter oder Verlassen übernimmt den Text als gewählten Eintrag, Esc bricht ab. Gespeichert wird der Text wie jeder andere Wert. */
(function(){
 const V='__eig',isE=e=>e&&e.tagName==='SELECT'&&e.hasAttribute('data-eig');
 const ensure=(s,v)=>{if(v===''||v==null||[...s.options].some(o=>o.value===v))return;s.querySelectorAll('option[data-eigv]').forEach(o=>o.remove());
  const o=document.createElement('option');o.value=v;o.textContent=v;o.dataset.eigv='1';const l=[...s.options].find(x=>x.value===V);s.insertBefore(o,l||null)};
 const fire=s=>{s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))};
 const keep=e=>{if(isE(e.target)&&e.target.value!==V)e.target._eig=e.target.value};['pointerdown','focusin','keydown'].forEach(t=>document.addEventListener(t,keep,true));
 function open(s,txt){const pv=s._eig!==undefined&&[...s.options].some(o=>o.value===s._eig)?s._eig:((s.options[0]||{}).value||'');s.value=pv;const c=s.selectedOptions[0],eg=c&&c.dataset.eigv?c.value:'';
  const i=document.createElement('input');i.type='text';i.maxLength=120;i.className=(s.className+' bfi eigIn').trim();i.style.cssText=s.style.cssText;i.placeholder='Eigene Eingabe';i.setAttribute('aria-label',(s.getAttribute('aria-label')||'')+' eigene Eingabe');i.value=txt||eg;
  s.style.setProperty('display','none','important');s.after(i);i.focus();i.select();let done=0;
  const end=ok=>{if(done)return;done=1;const v=i.value.replace(/\s+/g,' ').trim(),had=document.activeElement===i;i.remove();s.style.removeProperty('display');let ch=false;
   if(ok&&v&&v!==pv){ensure(s,v);s.value=v;ch=true}else if(ok&&!v&&eg){s.querySelectorAll('option[data-eigv]').forEach(o=>o.remove());s.selectedIndex=0;ch=true}
   s._eig=s.value;if(had&&s.isConnected)s.focus({preventScroll:true});if(ch)fire(s)};
  ['input','change'].forEach(t=>i.addEventListener(t,e=>e.stopPropagation()));
  i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();end(true)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();end(false)}});i.addEventListener('blur',()=>end(true))}
 ['input','change'].forEach(t=>document.addEventListener(t,e=>{const s=e.target;if(!isE(s)||s.value!==V)return;e.stopImmediatePropagation();if(t==='change'){const x=s._eigQ||'';s._eigQ='';open(s,x)}},true));
 window.WM_EIG={ensure,opt:'<option value="'+V+'">+ Eigene Eingabe…</option>'};
})();
/* Schmales Eingabefenster (beide Apps, auch Handy): Klasse .wmNar am Seitenbereich, Stil am Ende von wimove-design.css */
(()=>{const go=()=>document.querySelectorAll('.app>aside,#ldPanel').forEach(a=>{if(a._wmNar)return;a._wmNar=1;const f=()=>{const n=a.offsetWidth>0&&a.offsetWidth<460;if(a.classList.contains('wmNar')!==n)a.classList.toggle('wmNar',n)};new ResizeObserver(f).observe(a);f()});
 const start=()=>{go();if(!document.querySelector('.app>aside,#ldPanel'))setTimeout(start,300)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();
