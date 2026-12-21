/* ==========================================================================
   wimove – gemeinsame Funktionen für Bikefitting und Leistungsdiagnostik.
   Wird von beiden Seiten am Ende des <body> geladen.
   Enthält: Glas-Logo der Startseiten, Menü-Position (Diagnostik), Sicherung
   „ein i-Knopf je Überschrift“, Auswahllisten mit Suchfeld.
   Gemeinsames Verhalten NUR hier ändern, nicht in den Seiten.
   ========================================================================== */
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
(function(){const go=()=>{return;   /* abgeschaltet: wird jetzt rein über CSS gelöst (wimove-design.css, „Bike Set Up (#setupTable .su)“); Block kann entfernt werden */
 const T=document.getElementById('tab-setup');if(!T)return;let busy=false;
 const isGrid=e=>{const d=getComputedStyle(e).display;return d==='grid'||d==='inline-grid'};
 const fix=()=>{if(busy)return;busy=true;try{
  const w=document.createTreeWalker(T,NodeFilter.SHOW_TEXT);let n,tn=null;while(n=w.nextNode()){if(/Alle\s+Radarten/i.test(n.nodeValue)){tn=n;break}}if(!tn)return;
  let ctrl=tn.parentElement;while(ctrl&&ctrl!==T&&!ctrl.querySelector('input[type=checkbox]'))ctrl=ctrl.parentElement;if(!ctrl||ctrl===T||ctrl.closest('.wmSuTgl'))return;
  const own=(e,re)=>re.test(e.textContent.replace(/\s+/g,' ').trim())&&![...e.children].some(c=>re.test(c.textContent.replace(/\s+/g,' ').trim()));
  /* Zeile mit dem Strich: das Element um „Fahrrad“ mit unterem Rand (sonst das nächste Element im Raster) */
  const fz=[...T.querySelectorAll('*')].find(e=>own(e,/^Fahrrad$/));let H=fz||ctrl;
  while(H.parentElement&&H.parentElement!==T&&!(parseFloat(getComputedStyle(H).borderBottomWidth)>0)&&!isGrid(H.parentElement))H=H.parentElement;
  if(ctrl.contains(H))return;
  const row=document.createElement('div');row.className='wmSuTgl';H.after(row);row.appendChild(ctrl);
  ctrl.style.setProperty('position','static','important');ctrl.style.setProperty('float','none','important');ctrl.style.setProperty('transform','none','important');
  /* Spaltenüberschriften: ganze Kopfzeile oder einzelne Zellen direkt unter die neue Zeile */
  const re=/^(Ist.{0,2}Zustand|Optimiert)$/i,hs=[...T.querySelectorAll('*')].filter(e=>!e.closest('.wmSuTgl')&&own(e,re));
  if(hs.length>=2){const P=H.parentElement;let hr=hs[0];while(hr.parentElement&&hr.parentElement!==P&&hr.parentElement!==T)hr=hr.parentElement;
   if(hr.parentElement===P&&hr.contains(hs[1])&&!hr.contains(H)&&!hr.contains(row)){row.after(hr);hr.classList.add('wmSuHd')}
   else{const p=hs[0].previousElementSibling,blank=p&&!p.textContent.trim()&&!p.querySelector('input,select,label')?p:null;let ref=row;[blank,hs[0],hs[1]].filter(Boolean).forEach(e=>{ref.after(e);ref=e;e.classList.add('wmSuHd')})}}
 }finally{busy=false}};
 fix();new MutationObserver(()=>requestAnimationFrame(fix)).observe(T,{childList:true,subtree:true});
 /* VORÜBERGEHEND: Diagnose des Aufbaus (wird nach dem Screenshot wieder entfernt) */
 setTimeout(()=>{try{const w=document.createTreeWalker(T,NodeFilter.SHOW_TEXT);let n,tn=null;while(n=w.nextNode()){if(/Radarten/i.test(n.nodeValue)){tn=n;break}}
  const d=document.createElement('pre');d.id='wmDiag';d.style.cssText='white-space:pre-wrap;font:11px/1.35 monospace;background:#fff;color:#000;border:2px solid #c00;padding:8px;margin:12px 0;max-height:none';
  let s='DIAGNOSE (vorübergehend)\n';if(!tn)s+='Text nicht gefunden';else{s+='Text: '+JSON.stringify(tn.nodeValue)+'\n';let e=tn.parentElement;while(e&&e!==T){const c=getComputedStyle(e);s+=e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().replace(/\s+/g,'.'):'')+' ['+c.display+','+c.position+',bb='+c.borderBottomWidth+']\n';e=e.parentElement}
   let p=tn.parentElement;for(let i=0;i<3&&p.parentElement&&p.parentElement!==T;i++)p=p.parentElement;s+='\nHTML:\n'+p.outerHTML.replace(/<option[^>]*>[^<]*<\/option>/g,'').slice(0,1600)}
  d.textContent=s;(document.getElementById('setupTable')||T).before(d)}catch(e){}},1500)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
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
(function(){const ICO={"befund":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4.5\" y=\"4.5\" width=\"15\" height=\"17\" rx=\"2\"/><path d=\"M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z\"/><path stroke=\"var(--icon-accent, #1673d1)\" d=\"M7.5 13.5h2.5l1.5-3 2 5.5 1.5-2.5h1.5\"/></svg>","laktat":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2c-.4 2.8-7 7.9-7 13.3a7 7 0 0 0 14 0C19 9.9 12.4 4.8 12 2z\"/><g transform=\"translate(12 15.4) scale(.76) translate(-12 -15.4)\"><path stroke-width=\"1.58\" d=\"M8 15.4 16.8 12.8\"/><path stroke=\"var(--icon-accent, #1673d1)\" stroke-width=\"1.97\" d=\"M8 18.2h3.2c2.3 0 3.6-1 4.3-3.2l.7-4\"/></g></svg>","A":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9.6 9.3V7.4c0-.9-.5-1.4-1.3-1.2C5.2 7 2.5 11.6 2.5 16.8c0 2.1.6 3.5 1.7 3.5.5 0 .9-.3 1.4-.8 1.2-1.1 2.6-1.9 4.1-2.6 1.1-.5 1.6-1.3 1.4-2.4l-.4-2.1\"/><path d=\"M14.4 9.3V7.4c0-.9.5-1.4 1.3-1.2 3.1.8 5.8 5.4 5.8 10.6 0 2.1-.6 3.5-1.7 3.5-.5 0-.9-.3-1.4-.8-1.2-1.1-2.6-1.9-4.1-2.6-1.1-.5-1.6-1.3-1.4-2.4l.4-2.1\"/><path stroke=\"var(--icon-accent, #1673d1)\" stroke-width=\"1.1\" d=\"M9.3 13.3 6.5 12.4M9.3 13.3 8.7 15.8M10.2 12.4 9.1 11.1M14.7 13.3l2.8-.9M14.7 13.3l.6 2.5M13.8 12.4l1.1-1.3\"/><path stroke-width=\"2.2\" d=\"M12 2.3v8.4M12 10.7 9.4 13.2M12 10.7l2.6 2.5\"/></svg>","grafik":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 3.5v17h17\"/><path stroke=\"var(--icon-accent, #1673d1)\" d=\"M7 15.5l3.5-4.5 3 2.5 5.5-7\"/><g fill=\"var(--icon-accent, #1673d1)\" stroke=\"none\"><circle cx=\"7\" cy=\"15.5\" r=\"1.3\"/><circle cx=\"10.5\" cy=\"11\" r=\"1.3\"/><circle cx=\"13.5\" cy=\"13.5\" r=\"1.3\"/><circle cx=\"19\" cy=\"6.5\" r=\"1.3\"/></g></svg>","R":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5z\"/><path d=\"M14 2.5v5h5\"/><g fill=\"var(--icon-accent, #1673d1)\" stroke=\"none\"><rect x=\"8\" y=\"14\" width=\"2\" height=\"4\" rx=\".4\"/><rect x=\"11\" y=\"11\" width=\"2\" height=\"7\" rx=\".4\"/><rect x=\"14\" y=\"13\" width=\"2\" height=\"5\" rx=\".4\"/></g></svg>","optionen":"<svg class=\"wmTabIco\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.5 4.5 5.5v6c0 4.6 3.2 8.3 7.5 10 4.3-1.7 7.5-5.4 7.5-10v-6z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/><path d=\"M8.3 16.2c.7-1.6 2.1-2.5 3.7-2.5s3 .9 3.7 2.5\"/></svg>"};
 const go=()=>{const f=document.querySelector('#ldPanel .ntab[data-nt]');if(!f)return setTimeout(go,500);const bar=f.parentElement;bar.classList.add('wmLdTabs');
  const put=()=>bar.querySelectorAll('.ntab[data-nt]').forEach(b=>{if(b.querySelector('.wmTabIco'))return;const s=ICO[b.dataset.nt];if(!s)return;const lab=document.createElement('span');lab.className='wmTabLab';[...b.childNodes].forEach(n=>lab.appendChild(n));b.insertAdjacentHTML('afterbegin',s);b.appendChild(lab);const t=lab.textContent.trim();if(!b.title)b.title=t;if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',t)});
  const wraps=()=>{const c=bar.cloneNode(true);c.classList.remove('wmIcoTabs');c.removeAttribute('role');c.style.cssText='position:absolute;visibility:hidden;pointer-events:none;left:-99999px;top:0;width:'+bar.getBoundingClientRect().width+'px';c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));bar.parentElement.appendChild(c);
   const v=[...c.querySelectorAll('.ntab')].filter(t=>t.offsetWidth>0);const r=v.length>1&&v.some(t=>Math.abs(t.offsetTop-v[0].offsetTop)>4);c.remove();return r};
  let raf=0;const check=()=>{put();if(!bar.classList.contains('wmIcoTabs'))bar.classList.add('wmIcoTabs')};const q=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(check)};   /* wie im Bikefitting: immer Symbole, Name als Tooltip */
  new ResizeObserver(q).observe(bar.parentElement||bar);addEventListener('resize',q);q();setTimeout(q,800)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(go,300));else setTimeout(go,300);})();
/* Admin-Einstellungen übertragen
   WM_LDX: alle Admin-Daten der Leistungsdiagnostik sammeln/zurückschreiben (Admin, Felder verwalten, Pakete, Spiro-/Report-Standard) – zentral (db) und im Browser.
   Im Bikefitting-Admin zusätzlich „Fitting und Diagnostik exportieren/importieren“ in einer gemeinsamen Datei. */
(function(){
 const LSK=k=>/^(wm-ldadmin|srs_std)$/.test(k)||/(paket|pkg|pk_|ldfeld|ldf_|felder)/i.test(k);
 const dbP=()=>window.claude&&claude.use?claude.use('db').catch(()=>null):Promise.resolve(null);
 window.WM_LDX={
  collect:async()=>{const ls={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(LSK(k))ls[k]=localStorage.getItem(k)}}catch(e){}
   const docs={},db=await dbP();if(db){for(const p of ['settings/ldadmin','settings/ldfelder']){try{const s=await db.doc(p).get();if(s&&s.exists)docs[p]=s.data()}catch(e){}}
    try{await new Promise(res=>{let un=null;const t=setTimeout(res,4000);un=db.collection('pakete').onSnapshot(q=>{(q.docs||[]).forEach(d=>{docs['pakete/'+d.id]=d.data()});clearTimeout(t);try{typeof un==='function'&&un()}catch(e){}res()},()=>{clearTimeout(t);res()})})}catch(e){}}
   return{app:'wimove-ld-all',v:1,at:Date.now(),ls,docs}},
  apply:async x=>{Object.entries((x&&x.ls)||{}).forEach(([k,v])=>{try{localStorage.setItem(k,v)}catch(e){}});const db=await dbP();let ok=0,bad=0;
   if(db)for(const[p,v]of Object.entries((x&&x.docs)||{})){try{await db.doc(p).set(v);ok++}catch(e){bad++}}return{ok,bad,central:!!db}}};
 /* Bikefitting-Admin: gemeinsamer Export/Import */
 const go=()=>{const box=document.getElementById('admXfer'),row=box&&box.querySelector('.row'),exp=document.getElementById('admExp');if(!box||!row||!exp||document.getElementById('wmAllExp'))return;
  const note=t=>{const n=document.getElementById('admXferNote');if(n)n.textContent=t};
  const w=document.createElement('div');w.className='row';w.style.marginTop='8px';w.innerHTML='<button class="btn ghost small" type="button" id="wmAllExp">Fitting und Diagnostik exportieren</button><button class="btn ghost small" type="button" id="wmAllImpB">Fitting und Diagnostik importieren</button><input type="file" id="wmAllImpF" accept=".json,application/json" hidden>';row.after(w);
  const ask=document.createElement('div');ask.className='row';ask.hidden=true;ask.style.marginTop='8px';ask.innerHTML='<span id="wmAllTxt" style="flex:1 1 100%"></span><button class="btn small" type="button" id="wmAllOk">Ja, beides ersetzen</button><button class="btn ghost small" type="button" id="wmAllNo">Abbrechen</button>';w.after(ask);
  const oc=HTMLAnchorElement.prototype.click;
  const dl=(name,text)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;document.body.appendChild(a);oc.call(a);setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)};
  const capFit=()=>new Promise((res,rej)=>{let done=false;const restore=()=>{HTMLAnchorElement.prototype.click=oc};
   HTMLAnchorElement.prototype.click=function(){if(!done&&this.download&&/^(blob|data):/.test(this.href)){done=true;restore();fetch(this.href).then(r=>r.text()).then(t=>res({name:this.download,text:t}),rej);return}return oc.apply(this,arguments)};
   try{exp.click()}catch(e){restore();return rej(e)}setTimeout(()=>{if(!done){restore();rej(new Error('Fitting-Export nicht erhalten'))}},6000)});
  document.getElementById('wmAllExp').onclick=async()=>{note('Exportiere …');try{const f=await capFit(),d=await WM_LDX.collect();const t=new Date(),p=n=>String(n).padStart(2,'0'),name=`wimove-admin-fitting-diagnostik-${t.getFullYear()}-${p(t.getMonth()+1)}-${p(t.getDate())}.json`;
   dl(name,JSON.stringify({app:'wimove-admin-all',v:1,at:Date.now(),fitting:f,diagnostik:d},null,1));note('Exportiert: '+name)}catch(e){note('Nicht exportiert ('+(e.message||e)+').')}};
  let pend=null;const fi=document.getElementById('wmAllImpF');document.getElementById('wmAllImpB').onclick=()=>{fi.value='';fi.click()};
  fi.onchange=()=>{const f=fi.files&&fi.files[0];if(!f)return;f.text().then(t=>{const j=JSON.parse(t);if(!j||j.app!=='wimove-admin-all'||!j.fitting)throw new Error('keine gemeinsame Datei von Fitting und Diagnostik');pend=j;
   document.getElementById('wmAllTxt').textContent=`„${f.name}“ importieren? Die Admin-Einstellungen von Fitting und Diagnostik werden ersetzt.`;ask.hidden=false}).catch(e=>note('Import nicht möglich ('+(e.message||e)+').'))};
  document.getElementById('wmAllNo').onclick=()=>{pend=null;ask.hidden=true};
  document.getElementById('wmAllOk').onclick=async()=>{if(!pend)return;const j=pend;pend=null;ask.hidden=true;note('Importiere …');
   try{const r=j.diagnostik?await WM_LDX.apply(j.diagnostik):null;const inp=document.getElementById('admImpFile');const dt=new DataTransfer();dt.items.add(new File([j.fitting.text],j.fitting.name||'fitting-admin.json',{type:'application/json'}));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
    setTimeout(()=>{const ok=document.getElementById('admImpOk');if(ok&&!ok.closest('[hidden]'))ok.click();setTimeout(()=>note('Fitting und Diagnostik importiert'+(r&&!r.central?' (Diagnostik nur in diesem Browser)':'')+'. Die Diagnostik übernimmt die Einstellungen beim nächsten Öffnen.'),400)},400)}catch(e){note('Import nicht möglich ('+(e.message||e)+').')}}};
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
    const opts=[...cur.options].filter(o=>!o.hidden&&!o.disabled);
    items=words.length?opts.filter(o=>{ const t=norm2(o.text); return words.every(w=>t.includes(w)); }):opts;
    if(qq) items=items.slice().sort((a,b)=>(norm2(b.text).startsWith(qq)?1:0)-(norm2(a.text).startsWith(qq)?1:0));
    act=Math.max(0,words.length?0:items.findIndex(o=>o.value===cur.value));
    list.innerHTML=items.length?items.map((o,i)=>`<div class="selit${i===act?" act":""}${o.value===cur.value?" sel":""}" data-i="${i}" role="option">${esc(o.text)}</div>`).join(""):`<div class="selnone">kein Treffer</div>`;
    scrollAct(); }
  function scrollAct(){ const el=list.querySelector(".selit.act"); if(el) el.scrollIntoView({block:"nearest"}); }
  function setAct(i){ if(!items.length) return; act=(i+items.length)%items.length; list.querySelectorAll(".selit").forEach((d,k)=>d.classList.toggle("act",k===act)); scrollAct(); }
  function open(el,text=""){ if(cur) close(false); cur=el; pop.hidden=false; q.value=text; place(); filter(); q.focus(); if(text) q.setSelectionRange(text.length,text.length); }
  function close(apply){ if(!cur) return; const el=cur, o=items[act]; cur=null; pop.hidden=true;
    const key=el.id, su=el.dataset.su;
    if(apply&&o&&o.value!==el.value){ el.value=o.value; el.dispatchEvent(new Event("input",{bubbles:true})); el.dispatchEvent(new Event("change",{bubbles:true})); }
    const findEl=()=>(key&&document.getElementById(key))||(su&&document.querySelector(`select[data-su="${su}"]`))||el;
    const back=findEl(), ae=document.activeElement; if(back&&back.isConnected&&(!ae||ae===document.body||ae===q)) back.focus({preventScroll:true});
    return findEl; }
  q.addEventListener("input",filter);
  q.addEventListener("keydown",e=>{
    if(e.key==="ArrowDown"){ e.preventDefault(); setAct(act+1); }
    else if(e.key==="ArrowUp"){ e.preventDefault(); setAct(act-1); }
    else if(e.key==="PageDown"){ e.preventDefault(); setAct(Math.min(items.length-1,act+8)); }
    else if(e.key==="PageUp"){ e.preventDefault(); setAct(Math.max(0,act-8)); }
    else if(e.key==="Enter"){ e.preventDefault(); close(true); }
    else if(e.key==="Escape"){ e.preventDefault(); close(false); }
    else if(e.key==="Tab"){ e.preventDefault(); const findEl=close(true), shift=e.shiftKey;
      if(findEl) setTimeout(()=>{ const back=findEl(); back.focus({preventScroll:true}); const ev=new KeyboardEvent("keydown",{key:"Tab",shiftKey:shift,bubbles:true,cancelable:true});
        if(!back.isConnected||back.dispatchEvent(ev)) moveFocus(back,shift); },0); } });
  function moveFocus(from,back){   // normales Tab-Verhalten nachbilden
    const f=[...document.querySelectorAll('input,select,textarea,button,[tabindex]')].filter(x=>x.tabIndex>=0&&!x.disabled&&x.offsetParent!==null&&!x.closest(".selpop"));
    const i=f.indexOf(from), n=f[i+(back?-1:1)]; if(n) n.focus(); }
  list.addEventListener("mousedown",e=>e.preventDefault());
  list.addEventListener("click",e=>{ const d=e.target.closest(".selit"); if(!d) return; act=+d.dataset.i; close(true); });
  list.addEventListener("mousemove",e=>{ const d=e.target.closest(".selit"); if(d&&+d.dataset.i!==act) setAct(+d.dataset.i); });
  document.addEventListener("mousedown",e=>{ if(cur&&!pop.contains(e.target)) close(false);
    const el=e.target; if(coarse||el.tagName!=="SELECT"||el.multiple||el.disabled||e.button!==0) return;
    e.preventDefault(); el.focus({preventScroll:true}); open(el); },true);
  document.addEventListener("keydown",e=>{
    const el=e.target; if(el.tagName!=="SELECT"||el.multiple||e.ctrlKey||e.metaKey||e.altKey) return;
    if(e.key.length===1&&e.key!==" "){ e.preventDefault(); open(el,e.key); }
    else if(e.key===" "||(e.key==="ArrowDown"&&e.altKey)){ if(!coarse){ e.preventDefault(); open(el); } } },true);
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
  const later=()=>{ setTimeout(fix,60); setTimeout(fix,400); };
  document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest(".tab[data-tab],.ntab,.next button,.next a")) later(); },true);
  addEventListener("resize",later);
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",()=>{ setTimeout(fix,900); setTimeout(fix,2600); }); else { setTimeout(fix,900); setTimeout(fix,2600); } })();

/* ===== Einheitliches Design: das Bikefitting ist die Vorlage =====
   Im Bikefitting werden die tatsächlich berechneten Stile der Bausteine gemessen (Überschriften, Karten, Knöpfe, Chips, Felder,
   Beschriftungen, Hinweise, i-Knopf, Symbole) und unter „wm-design-tokens“ gespeichert. Die Leistungsdiagnostik liest sie und
   setzt ihre entsprechenden Bausteine exakt gleich. So bleiben beide gleich, auch wenn sich das Bikefitting-Design ändert. */
(()=>{ const KEY="wm-design-tokens";
  const PROPS=["font-family","font-size","font-weight","font-style","line-height","letter-spacing","text-transform","color","background-color","background-image","border-top-width","border-top-style","border-top-color","border-top-left-radius","box-shadow","padding-top","padding-right","padding-bottom","padding-left","height","min-height","width","margin-bottom","gap","stroke-width"];
  const vis=e=>!!e&&e.getClientRects().length>0;
  const pick=(doc,sel)=>{ const all=[...doc.querySelectorAll(sel)]; return all.find(vis)||all[0]||null; };
  const read=(el,keep)=>{ if(!el) return null; const cs=getComputedStyle(el), o={_v:vis(el)}; for(const p of keep||PROPS){ const v=cs.getPropertyValue(p); if(v&&v!=="auto"&&v!=="normal"&&v!=="none"||p==="box-shadow"||p==="background-image") o[p]=v; }
    if(o._v){ o["height"]=el.getBoundingClientRect().height.toFixed(1)+"px"; } return o; };
  const SAMPLES={
    tabH:"aside .wmTabHead h2, aside h2.wmTabHead, aside [id^=tab-] h2",
    secH:"aside [id^=tab-] h3:not(details h3):not(summary h3)",
    card:"aside details.acc",
    sum:"aside details.acc>summary",
    btnP:"aside .btn:not(.ghost):not(.small):not(.chip)",
    btnG:"aside .btn.ghost:not(.small)",
    btnS:"aside .btn.small",
    chip:"aside .chip:not([aria-pressed=true])",
    input:"aside input.bfi:not([type=checkbox]):not([type=radio]):not([type=range]), aside .param input[type=number]",
    select:"aside select.bfi",
    label:"aside label.f, aside .param label.lbl",
    note:"aside p.note",
    info:"aside .infoBtn",
    ico:"aside .btn svg",
    root:"aside" };
  const collect=doc=>{ let old={}; try{ old=JSON.parse(localStorage.getItem(KEY)||"{}")||{}; }catch(e){}
    const out={...old,_at:Date.now()}; for(const [k,s] of Object.entries(SAMPLES)){ const o=read(pick(doc,s)); if(!o) continue; if(o._v||!old[k]||!old[k]._v) out[k]=o; }
    try{ localStorage.setItem(KEY,JSON.stringify(out)); }catch(e){} return out; };
  const isFit=()=>!!document.querySelector("aside>.tabs");
  const isLd=()=>!!document.getElementById("ldPanel");
  /* Bikefitting: messen (beim Laden und nach jedem Tab-Wechsel, damit sichtbare Muster gemessen werden) */
  const fitGo=()=>{ const run=()=>{ try{ collect(document); }catch(e){} }; setTimeout(run,2500); setTimeout(run,6000);
    document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest(".tab[data-tab],details.acc>summary")) setTimeout(run,400); },true); };
  /* Diagnostik: anwenden */
  const css=(o,keys,extra)=>{ if(!o) return ""; const r=[]; for(const k of keys){ if(o[k]!=null&&o[k]!=="") r.push(`${k}:${o[k]}!important`); } if(extra) r.push(extra); return r.join(";"); };
  const TYPO=["font-family","font-size","font-weight","font-style","line-height","letter-spacing","text-transform","color"];
  const BOX=["background-color","background-image","border-top-left-radius","box-shadow"];
  const PAD=["padding-top","padding-right","padding-bottom","padding-left"];
  const BRD=o=>o&&o["border-top-width"]?`border:${o["border-top-width"]} ${o["border-top-style"]||"solid"} ${o["border-top-color"]||"transparent"}!important`:"";
  const RAD=o=>o&&o["border-top-left-radius"]?`border-radius:${o["border-top-left-radius"]}!important`:"";
  const H=o=>o&&o.height&&o._v?`height:${o.height}!important;min-height:${o.height}!important`:"";
  const ldApply=()=>{ let T=null; try{ T=JSON.parse(localStorage.getItem(KEY)||"null"); }catch(e){} if(!T) return;
    const X="html:root body #ldPanel#ldPanel "; const R=[];
    const add=(sels,body)=>{ if(body) R.push(sels.split(",").map(s=>X+s.trim()).join(",")+"{"+body+"}"); };
    if(T.root) add("#dg, #wmLdData, #wmLdHead",css(T.root,["font-family"]));
    add("#wmLdHead>h2, #wmLdDataH",css(T.tabH,TYPO));
    add("#dg section:not(.ldAcc)>h2, #dg section:not(.ldAcc)>h3, #wmLdData>h3, #wmLdData div>h3",css(T.secH||T.tabH,TYPO));
    add("#dg section.ldAcc, #wmLdData details.wmAccLd, #wmLdRepSet>section, #wmLdRepSet>details, #side>details",[css(T.card,["background-color","background-image","box-shadow","padding-left","padding-right","margin-bottom"]),RAD(T.card),BRD(T.card)].filter(Boolean).join(";"));
    add("#dg section.ldAcc>:is(h2,h3,header,summary):first-child, details>summary, #wmLdRepSet>section>:is(h2,h3,header):first-child",css(T.sum,[...TYPO,"padding-top","padding-bottom"]));
    add(".go:not(.ghost), .next>button:not(.ldBack):not(.ghost), #ldGoEnd .pdfgo, button.wmPrim",[css(T.btnP,[...TYPO,...BOX,...PAD]),BRD(T.btnP),RAD(T.btnP),H(T.btnP)].filter(Boolean).join(";"));
    add(".ghost, .ldBack, .wmLdBack, .wmLdClr",[css(T.btnG||T.btnP,[...TYPO,...BOX,...PAD]),BRD(T.btnG),RAD(T.btnG||T.btnP),H(T.btnG||T.btnP)].filter(Boolean).join(";"));
    add("#wmPkRow button:not([aria-pressed=true]):not(.on):not(.sel), #dg .pk button:not([aria-pressed=true]):not(.on):not(.sel), #dg .pchips button:not([aria-pressed=true]):not(.on):not(.sel)",[css(T.chip,[...TYPO,...BOX,...PAD]),BRD(T.chip),RAD(T.chip),H(T.chip)].filter(Boolean).join(";"));
    add("#wmPkRow button, #dg .pk button, #dg .pchips button",[css(T.chip,["font-family","font-size","font-weight","line-height",...PAD]),RAD(T.chip),H(T.chip)].filter(Boolean).join(";"));
    add("input:is([type=text],[type=number],[type=date],[type=email],[type=tel],[type=search],:not([type])), textarea",[css(T.input,[...TYPO,"background-color","box-shadow",...PAD]),BRD(T.input),RAD(T.input),T.input&&T.input._v?`height:${T.input.height}!important`:""].filter(Boolean).join(";"));
    add("select",[css(T.select||T.input,[...TYPO,"background-color","box-shadow","padding-top","padding-bottom","padding-left"]),BRD(T.select||T.input),RAD(T.select||T.input),(T.select||T.input)&&(T.select||T.input)._v?`height:${(T.select||T.input).height}!important`:""].filter(Boolean).join(";"));
    add("textarea","height:auto!important;min-height:72px!important");
    add("#dg label:not(:has(input[type=checkbox])):not(:has(input[type=radio])), #dg .lbl, #wmLdData label",css(T.label,["font-family","font-size","font-weight","color","letter-spacing"]));
    add("p.note, .note, .hint, #wmLdData p",css(T.note,["font-family","font-size","font-weight","line-height","color"]));
    add(":is(.infoBtn,.ib,.info,.ldInfo)",[css(T.info,["font-family","font-size","font-weight","font-style","line-height","color","background-color","width","height","padding-top","padding-right","padding-bottom","padding-left"]),BRD(T.info),RAD(T.info),T.info&&T.info._v?`min-width:${T.info.height}!important;min-height:${T.info.height}!important`:""].filter(Boolean).join(";"));
    add(":is(button,a) svg:not(.wmTabIco):not(.ntab svg)",css(T.ico,["width","height","stroke-width"],"flex:none"));
    let st=document.getElementById("wmTokCss"); if(!st){ st=document.createElement("style"); st.id="wmTokCss"; } st.textContent="/* aus dem Bikefitting gemessen (wimove-ui.js) */\n"+R.join("\n"); document.body.appendChild(st); };
  /* abgeschaltet: die gemessenen Werte lagen im Browserspeicher und fehlten auf Geräten, auf denen das Bikefitting noch nicht geöffnet war.
     Die Angleichung steht jetzt fest in wimove-design.css („EINHEITLICHE BAUSTEINE“). */
  const go=()=>{ try{ localStorage.removeItem(KEY); }catch(e){} const st=document.getElementById("wmTokCss"); if(st) st.remove(); };
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",go); else go(); })();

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
