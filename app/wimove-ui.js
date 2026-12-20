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
