import {smin,smax,sphere,ell,cone,limb,mesh,sm,clamp,add,sub,mul,nrm,len,dot,cross,table} from './sdf.js';
const hex=c=>[1,3,5].map(i=>Math.pow(parseInt(c.slice(i,i+2),16)/255,2.2));
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const WHITE=()=>[1,1,1];
// Haut: Farbvariation als Faktor (Grundfarbe kommt vom Material)
const skinC=(k)=>[1+0.02*k,1-0.13*k,1-0.17*k];
const scale=(T,k)=>T.map(([t,v])=>[t,v*k]);
/* D ist auf Normgröße umgerechnet (Körpergröße 1825 mm); D.k = tatsächliche Größe / Normgröße, Rad und Sattel haben echte Maße */
export function buildRider(D){
  const kS=D.k||1,ZL=99/kS,MT=!!D.mt,ZH=(MT?D.bw/2-66:206)/kS,fem=!!D.fem,GF=fem?.94:1;
  const h=D.h, H=(p,z)=>[p[0],p[1],z], out={hipV:[D.hip[0]-2,D.hip[1]+48]};
  const HV=[D.hip[0]-2,D.hip[1]+48],hip=[HV[0],HV[1],0], chest=H(D.chest,0), sh=H(D.sh,fem?151:163), el=H(D.elbow,MT?163+(ZH-163)*.52:207+(ZH-206)*.6-(fem?5:0)), wr=MT?[D.hand[0]-66,D.hand[1]+25,ZH-3]:[D.hand[0]-55,D.hand[1]+16.5,ZH+2], dX=HV[0]+184,dY=HV[1]-805.7;
  const fwd=[0.707,-0.707,0];                                   // Bauchseite
  /* ---------- Rumpf ---------- */
  const TF=scale([[-0.13,.012],[-.04,.031],[.08,.040],[.2,.040],[.33,.042],[.5,.047],[.65,.054],[.76,.057],[.87,.049],[.96,.036],[1.05,.018]],h*GF),
    TB=scale([[-0.13,.020],[-.04,.040],[.04,.054],[.13,.0605],[.25,.0622],[.36,.0640],[.47,.0661],[.58,.0671],[.68,.0664],[.77,.0631],[.86,.0570],[.96,.0458],[1.05,.028]],h*GF),
    TW=scale([[-0.13,.040],[-.04,.068],[.05,.0815],[.15,.0835],[.28,.0772],[.42,.0765],[.56,.084],[.7,.0925],[.8,.0935],[.9,.084],[.98,.062],[1.05,.034]].map(([t,v])=>[t,fem?v*(1-.09*sm(.25,.75,t)-.05*Math.exp(-(((t-.3)/.14)**2))):v]),h);
  const torso=limb(hip,chest,fwd,TF,TB,TW,2.25);
  const glute=ell([hip[0]-28,hip[1]-14,66],[fem?92:88,86,80]);
  const hipS=ell([hip[0]+8,hip[1]+4,98],[70,82,60]);
  /* Bizeps (vorn) und Trizeps (hinten) stecken als weiche Wölbung in der Armkontur, keine aufgesetzten Teile */
  const upA=limb(sh,el,[1,.4,0],scale([[-.1,.022],[.05,.0262],[.2,.0264],[.36,.0274],[.52,.0277],[.68,.0254],[.84,.0208],[1,.0172]],h*GF*(fem?.95:1)),scale([[-.1,.022],[.05,.026],[.2,.0264],[.34,.0268],[.5,.0256],[.66,.0230],[.84,.0198],[1,.0166]],h*GF*(fem?.95:1)),scale([[-.1,.022],[.08,.0255],[.24,.0248],[.4,.0236],[.6,.0214],[.82,.0190],[1,.0174]],h*GF*(fem?.95:1)));
  const foA=limb(el,wr,[.6,.8,0],scale([[-.04,.0165],[.08,.0178],[.22,.0194],[.4,.0184],[.62,.0151],...(MT?[[.82,.0116],[.93,.0106],[1,.0104]]:[[.82,.0128],[.93,.0121],[1,.0118]])],h*GF*(fem?.95:1)),scale([[-.04,.0150],[.08,.0168],[.22,.0184],[.4,.0168],[.62,.0143],...(MT?[[.82,.0114],[.93,.0104],[1,.0102]]:[[.82,.0129],[.93,.0124],[1,.0120]])],h*GF*(fem?.95:1)),scale([[-.04,.0165],[.08,.0186],[.22,.0212],[.4,.0202],[.62,.0154],...(MT?[[.82,.0138],[.93,.0140],[1,.0142]]:[[.82,.0114],[.93,.0102],[1,.0100]])],h*GF*(fem?.95:1)));
  /* Muskelrelief: weiche Linien (Vertiefungen < 0, Muskelbäuche > 0) auf der abgewickelten Gliedmaße, Lage als [Längsanteil, Winkel in Grad: 0 vorn, 90 außen, 180 hinten] */
  const MF=fem?.6:.95,relief=(L,R0,T0)=>{const T=T0.map(([amp,w,P])=>{const c=P.reduce((s,p)=>s+p[1],0)/P.length;return{amp:amp*MF*(amp<0?.82:1),w:w*(amp<0?1.35:1.1),c,P:P.map(p=>[p[0]*L,p[1]*Math.PI/180*R0])};});
    return l=>{const X=l[0]*L,g0=Math.atan2(l[2],l[1])*180/Math.PI;let r=0,v=0;for(const q of T){let g=g0;while(g-q.c>180)g-=360;while(g-q.c<-180)g+=360;const Y=g*Math.PI/180*R0;let m=1e9;if(q.P.length===1)m=(X-q.P[0][0])**2+(Y-q.P[0][1])**2;else for(let i=1;i<q.P.length;i++){const a=q.P[i-1],b=q.P[i],dx=b[0]-a[0],dy=b[1]-a[1],k=clamp(((X-a[0])*dx+(Y-a[1])*dy)/(dx*dx+dy*dy),0,1);m=Math.min(m,(X-a[0]-dx*k)**2+(Y-a[1]-dy*k)**2);}
      if(m<9*q.w*q.w){const e=q.amp*Math.exp(-m/(q.w*q.w));if(e<0)v=Math.min(v,e);else r+=e;}}return r+v;};};/* Vertiefungen überlagern sich nicht zu Löchern */
  const rO=relief(upA.L,46,[[-3,12,[[.1,22],[.28,52],[.44,84]]],[-3,12,[[.1,168],[.28,128],[.44,92]]],[-2.8,9,[[.46,84],[.72,72],[.95,58]]],[-2.4,10,[[.4,-80],[.92,-62]]],[3.2,24,[[.55,0]]],[3.4,20,[[.34,138],[.55,130]]],[-2.4,13,[[.66,172],[.84,176]]],[2,16,[[.5,-140]]]]),
    rF=relief(foA.L,37,[[3.2,13,[[.03,62],[.2,48],[.34,34]]],[-2.6,10,[[.04,92],[.2,80],[.4,62],[.62,48]]],[2.2,12,[[.16,108],[.34,100]]],[-2.2,10,[[.08,134],[.3,126],[.6,112],[.8,104]]],[-1.8,10,[[.06,176],[.4,166],[.85,150]]],[2.4,16,[[.16,-60],[.32,-50]]],[-1.6,8,[[.2,-8],[.5,4],[.82,8]]]]);
  const armR=(x,y,a)=>{const u=upA.loc(x,y,a),f=foA.loc(x,y,a);return .75*rO(u)*sm(1.02,.9,u[0])+.45*rF(f)*sm(-.02,.07,f[0])*sm(.77,.62,f[0]);};
  const delt=ell([sh[0]-4,sh[1]+6,sh[2]+8],fem?[49,47,40]:[56,54,46]), trap=cone([chest[0]-22,chest[1]+6,34],[sh[0]-8,sh[1]+30,sh[2]-22],45,38),
    lat=cone([sh[0]-125,sh[1]-70,108],[sh[0]-28,sh[1]-14,142],48,46), pec=fem?cone([sh[0]-14,sh[1]-30,60],[sh[0]-4,sh[1]-14,126],24,32):cone([sh[0]+6,sh[1]-38,48],[sh[0]+8,sh[1]-20,128],42,40);
  const bust=(()=>{const t=torso.u,n=torso.n,c=add(add(hip,mul(t,torso.L*.7)),mul(n,64));const o=add(add(hip,mul(t,torso.L*.93)),mul(n,34)),e=ell([c[0],c[1],64],[60,60,54]),f=cone([o[0],o[1],70],[c[0]+n[0]*4,c[1]+n[1]*4,65],30,50);return(x,y,a)=>smin(e(x,y,a),f(x,y,a),30);})();/* Brust läuft von oben flach an, keine zweite Wölbung darüber */
  const oR=nrm(add(nrm(sub(el,sh)),nrm(sub(el,wr)))),olec=cone(add(el,add(mul(oR,20),mul(nrm(sub(sh,el)),7))),add(el,add(mul(oR,17),mul(nrm(sub(wr,el)),30))),10.5,8);   // Ellenbogen flach gerundet
  const arm=(x,y,z)=>{const a=Math.abs(z);let d=smin(upA(x,y,a),foA(x,y,a),20);d=smin(d,olec(x,y,a),15);return d>26?d:d-armR(x,y,a)*sm(26,9,d);};
  /* Gesäß: hinten eine einzige gleichmäßige Rundung (Ellipse im Querschnitt), gilt für Trikot und Hose */
  const rX=table([[600,-205],[660,-228],[690,-243],[705,-252],[720,-261.5],[740,-273.5],[760,-282.5],[780,-287],[800,-286.5],[820,-281.5],[840,-273.5],[860,-262.5],[880,-250],[900,-238],[920,-224.5],[940,-210],[960,-193],[985,-168],[1010,-141]]);
  const aufr=Math.max(0,1.13-torso.u[0]/Math.max(.2,torso.u[1]));
  const rump=(x0,y0,z)=>{const yv=Math.max(0,y0-dY-800),x=x0-dX+aufr*yv*yv/(yv+45),y=y0-dY,a=Math.abs(z),u=Math.min(a,150)/170,q=Math.sqrt(1-u*u),g=165/170*u/q,cl=10*sm(862,752,y),e0=Math.exp(-((a/29)**2)),bk=(fem?12:10)*sm(900,790,y)*(1-.7*sm(765,712,y))*Math.exp(-(((a-68)/43)**2));return(rX(clamp(y,600,1010))+165*(1-q)+cl*e0-bk+Math.max(0,a-150)*g-60*sm(935,1012,y)-110*sm(-128,-62,x)-x)/Math.hypot(1,g);};
  const trunk=(x,y,z)=>{const a=Math.abs(z);let d=torso(x,y,z);d=smin(d,glute(x,y,Math.sqrt(z*z+62*62)-20),70);d=smin(d,hipS(x,y,a),52);if(y-dY<1012&&y-dY>800&&x-dX<-60)d=smax(d,rump(x,y,z)-40*sm(870,820,y-dY),24);{const rx=x-hip[0],ry=y-hip[1];d+=.7*Math.exp(-((z/18)**2))*sm(-20,-75,rx*.85+ry*.5);}d=smin(d,trap(x,y,a),46);d=smin(d,lat(x,y,a),60);d=smin(d,pec(x,y,a),72);if(fem)d=smin(d,bust(x,y,a),64);
    const o=torso.loc(x,y,z);d+=.9*Math.exp(-((z/20)**2))*sm(.1,.3,o[0])*(1-sm(.85,1,o[0]))*(o[1]<0?1:0.35);  // Wirbelsäulenrinne, Brustmitte
    return d;};
  const body=(x,y,z)=>{const a=Math.abs(z);let d=trunk(x,y,z);d=smin(d,delt(x,y,a),42);return smin(d,arm(x,y,z),30);};
  const hLg=Math.max(1,132/Math.hypot(D.head[0]-chest[0],D.head[1]-chest[1])),E=[chest[0]+(D.head[0]-chest[0])*hLg,chest[1]+(D.head[1]-chest[1])*hLg,0],ph=D.head[2],cp=Math.cos(ph),sp=Math.sin(ph); out.head={E,ph};
  const L=(x,y)=>{const a=x-E[0],b=y-E[1];return[a*cp+b*sp,-a*sp+b*cp];}, M=(x,y,z)=>[E[0]+x*cp-y*sp,E[1]+x*sp+y*cp,z]; out.toWorld=M;
  const neckA=M(4,-52,0), neck=limb([chest[0]-8,chest[1]-6,0],neckA,[1,-.4,0],[[-.3,60],[0,57],[.4,50],[.8,48],[1.15,48]],[[-.3,66],[0,64],[.4,62],[.8,67],[1.15,74]],[[-.3,74],[0,68],[.4,60],[.8,58],[1.15,58]]);
  /* ---------- Trikot ---------- */
  const KH=fem?.1:.17;/* Kragenhöhe am Hals */
  const armpit=[sh[0]-40,sh[1]-62,150];
  const pocket=(x,y,z)=>{const l=torso.loc(x,y,z),t=l[0],o=-l[1];if(o<10)return 0;const a=Math.abs(z);
    const top=.262, inT=(1-sm(top-.012,top+.008,t))*sm(.05,.235,t), side=1-sm(122,130,a), seam=1-.6*Math.exp(-(((a-46)/3.5)**2));
    return 3.8*inT*side*seam*sm(10,46,o);};
  const inArm=(x,y,a)=>{const s=upA.loc(x,y,a);return s[0]>.35&&upA(x,y,a)<trunk(x,y,a)+6;};
  const gs=(v,m,w)=>Math.exp(-(((v-m)/w)**2)),krG=q=>300*sm(-16,115,q)+3*Math.max(0,q-90);/* Kragenschnitt nur am Hals */
  const kontur=(x,y,z)=>{const a=Math.abs(z),l=torso.loc(x,y,z),t=l[0],o=l[1];if(t<.1||t>1.05)return 0;const nb=Math.max(1-sm(.08,.32,upA.loc(x,y,a)[0]),sm(12,60,upA(x,y,a)));const r=sm(6,-34,o),v=sm(6,40,o);let h=0;
    if(r>0){const m=a-(58+70*(.80-t));/* Schulterblatt: innen steile, außen weiche Kante */
      h+=r*(5.5*gs(t,.72,.16)*(m<0?gs(m,0,17):gs(m,0,40))-5.5*gs(a,0,14)*sm(.24,.4,t)*(1-sm(.86,.97,t))+3.4*gs(a,34,17)*sm(.24,.36,t)*(1-sm(.55,.72,t))+5*gs(a,112-60*(.62-t),24)*gs(t,.58,.13));}
    if(v>0)h+=v*(fem?0:1)*(5*gs(t,.76,.075)*gs(a,62,36)-3.6*gs(t,.645,.04)*gs(a,60,46)-1.6*gs(a,0,12)*sm(.4,.55,t)*(1-sm(.8,.9,t))+1.8*gs(t,.42,.12)*gs(a,0,60));
    return h*.75*nb*sm(.1,.2,t)*sm(1.05,.98,t);};
  const hals=(x,y,z)=>{const a=Math.abs(z);return smin(smin(neck(x,y,z),scm(x,y,a)-1.5,11),trap(x,y,a)+2,40);};/* Haut am Hals: daran liegt der Kragen an */
  /* Seitennaht und Kragenkante als Abstände, dazu die Höhe am Rumpf (0 = Taschenoberkante) */
  const krag=(x,y,z)=>{const n=neck.loc(x,y,z);return krG(neck(x,y,z))-((n[0]-KH)*neck.L+n[1]*.22);};
  out.naht=(x,y,z)=>{const a=Math.abs(z),l=torso.loc(x,y,z),s0=l[1]+4;return[s0,a>105?60:Math.min(60,krag(x,y,z)),(l[0]-.262)*torso.L];};
  const cloth=(x,y,z)=>{const a=Math.abs(z);const b=smin(body(x,y,z),neck(x,y,z),34);if(b>40)return b-5;const kr=a<105?krag(x,y,z):999;if(kr<130){const rv=sm(-45,25,torso.loc(x,y,z)[1]),w=sm(130-50*rv,0,kr)*sm(104,66,a),q=smin(hals(x,y,z),body(x,y,z)+7*(1-rv),8+26*rv*sm(6,60,kr))-1.8-2*rv*sm(6,60,kr);return(b-5-kontur(x,y,z))*(1-w)+q*w;}return b-5-kontur(x,y,z)-4.5*(1-sm(.12,.3,torso.loc(x,y,z)[0]))-pocket(x,y,z);};
  const sleeveEnd=.79, bandS=s=>s>sleeveEnd-.085?-1.6:0;
  const jerCut=(x,y,z)=>{const a=Math.abs(z);if(inArm(x,y,a)||foA(x,y,a)<30&&a>150&&x>el[0]-60)return (upA.loc(x,y,a)[0]-sleeveEnd)*upA.L;
    const l=torso.loc(x,y,z),t=l[0],o=l[1];const n=neck.loc(x,y,z);return Math.max((.028+.055*sm(-118,-10,o)+.165*sm(-45,75,o)-t)*torso.L,(n[0]-KH)*neck.L+n[1]*.22-24-krG(neck(x,y,z))-220*sm(104,165,a))-60*sm(.05,.3,upA.loc(x,y,a)[0])*sm(25,0,upA(x,y,a));};
  const jersey=(x,y,z)=>{const c=jerCut(x,y,z);if(c>60)return c;const g=c>-17?-1.6*sm(-17,-9,c):0;return smax(-g+cloth(x,y,z),c,15);};
  const saum=(x,y,z)=>{const l=torso.loc(x,y,z);if(l[0]>.5||Math.abs(z)>200||x>hip[0]+345)return 1e3;return(l[0]-(.028+.055*sm(-118,-10,l[1])+.165*sm(-45,75,l[1])))*torso.L;};/* Höhe über dem Trikotsaum */
  const jerseyG=(x,y,z)=>{const e=saum(x,y,z);if(e>165)return jersey(x,y,z);if(e<-34)return Math.max(-e-14,shorts(x,y,z,1)-3);const w=1-sm(0,160,e),b=cloth(x,y,z),h=b>60?b:shorts(x,y,z,1)-3;return Math.max(b+(h-b)*w-1.5*sm(31,25,e),-e-14,e<120?trunk(x,y,z)-30:-1e3);};/* Bund 28 mm, leicht aufgesetzt; 14 mm Zugabe, die Kante schneidet der Shader glatt ab */
  out.jerseyF=jersey;out.torso=torso;out.hip=hip;
  const bx=(P,m)=>[[0,1].map(i=>Math.min(...P.map(p=>p[i]))-m),[0,1].map(i=>Math.max(...P.map(p=>p[i]))+m)],on=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],sE=on(sh,el,.82),zJ=Math.max(el[2],sh[2]+30)+83,bJ=bx([[hip[0]-70,hip[1]-46],[chest[0]+70,chest[1]+50],[sh[0]+84,sh[1]+40],[hip[0]+120,hip[1]+60],[sE[0]+8,sE[1]]],74);
  /* ---------- Arme (Haut) ---------- */
  const armS=(x,y,z)=>Math.max(arm(x,y,z)+.6*sm(.815,.86,foA.loc(x,y,Math.abs(z))[0]),(foA.loc(x,y,Math.abs(z))[0]-.87)*foA.L,(.7-upA.loc(x,y,Math.abs(z))[0])*upA.L);
  const armCol=(x,y,z)=>{const e=Math.exp(-((Math.hypot(x-el[0]+12,y-el[1]+12,Math.abs(z)-el[2])/34)**2));const m=1+clamp(armR(x,y,Math.abs(z))*.03,-.11,.04);return skinC(.35*e).map(v=>v*m);};
  const bA=bx([on(sh,el,.7),el,on(el,wr,.87)],50),zA=[Math.min(sh[2],el[2],wr[2])-50,Math.max(sh[2],el[2],wr[2])+52];
  for(const s of [1,-1]) out[s>0?'armR':'armL']=mesh(armS,[...bA[0],s>0?zA[0]:-zA[1]],[...bA[1],s>0?zA[1]:-zA[0]],3.4,armCol);
  /* ---------- Hand am Bremsgriff ---------- */
  const Z0=ZH,hd=D.hand, W=(x,y,z)=>{if(MT)return[hd[0]+x-z*.14,hd[1]+y,Z0+z];const k=x>34?0:x>12?(34-x)/22:1;const X=x+3+6.5*k+56.5/kS;return[hd[0]-56.5/kS+X*.9848+z*.1736,hd[1]+y+2.4*k,Z0+z*.9848-X*.1736];};/* Handfläche liegt ganz vorn in der Mulde am Höcker, Fingerspitzen behalten Abstand zum Hebel */
  const fing=MT?[ // Faust um den Griff, Handrücken oben: Zeigefinger innen, kleiner Finger außen
    [[-6,30.5,-30],[32,10.5,-31.5],[26,-16,-31],[6,-27,-29.5],9.7],[[-4,31.5,-10.4],[34.5,10.5,-11],[27,-17,-11],[5,-28,-11],9.9],[[-7,30.5,9],[31.5,10,9],[25,-17,9],[4,-27,8.7],9.5],[[-12,27,27.2],[25,11,27.5],[22.5,-13,27.5],[5.5,-25,27],8.8]]:[ // Grundgelenk, Mittelgelenk, Endgelenk, Spitze (wie in der 2D-Zeichnung: alle vier Finger um den Griff)
    // Handrücken und Finger laufen in der Verlängerung des Unterarms (Handgelenk gerade, keine Ulnarduktion), erst am Griff biegen sie darunter
    [[8,8.4,26],[32,-3.6,29.5],[42.5,-11.5,15],[43,-13.5,0],8.8],[[-6,4.5,29.5],[16.5,-11.5,31],[27,-21.5,16],[28,-22.5,0],9],[[-22,-4,29.5],[-1.2,-19,30.5],[9.8,-28.5,15],[10.8,-29.5,-1],8.7],[[-36.5,-12.5,27],[-18.5,-26,28.5],[-8,-35,15],[-7,-36,3],8]];
  const mcR=MT?[[-58,25,-15],[-60,26,-5],[-60,25.5,5],[-58,23.5,13]]:[[-49,24,1],[-52,18,4],[-55,12,6],[-57,6.5,7]];
  const fg=fing.map(f=>{const p=f.slice(0,4).map(q=>W(...q)),r=f[4],N=MT?30:14,ds=p.map((q,i)=>i?len(sub(q,p[i-1])):0),L=ds.reduce((a,b)=>a+b),S=[];
    const raw=t=>{let d=t*L,i=1;while(i<3&&d>ds[i])d-=ds[i++];return mix(p[i-1],p[i],Math.min(1,d/ds[i]));},pt=t=>{let c=[0,0,0],w=0;for(let k=-3;k<=3;k++){const u=clamp(t+k*(MT?.042:.034),0,1),g=Math.exp(-k*k/5);c=add(c,mul(raw(u),g));w+=g;}return mul(c,1/w);},ra=t=>MT?r*(1.01-(f===fing[3]?.03:.095)*Math.exp(-(((t-.27)/.13)**2))-.015*Math.exp(-(((t-.48)/.08)**2))-.07*Math.exp(-(((t-.63)/.08)**2))+.03*Math.exp(-(((t-.77)/.05)**2))-.05*sm(.84,1,t)):r*(1.04-.17*sm(.05,.27,t)+.05*Math.exp(-(((t-.47)/.09)**2))-.03*sm(.5,.7,t)+.03*Math.exp(-(((t-.78)/.07)**2))-.05*sm(.85,1,t));
    for(let i=0;i<N;i++)S.push(cone(pt(i/N),pt((i+1)/N),ra(i/N),ra((i+1)/N)));
    return(x,y,z)=>{let d=1e9;for(const q of S)d=Math.min(d,q(x,y,z));return d;};});
  const meta=fing.map((f,i)=>{const e=W(...f[0]);if(i===0&&!MT){e[0]-=5;e[1]-=.6;e[2]-=1.2;}return cone(W(...mcR[i]),e,10.8,f[4]*(MT?[1.0,1.03,1.02,.98]:[1.0,1.06,1.08,1.12])[i]);});
  const pads=MT?[ell(W(-34,14,-19),[25,13,15]),ell(W(-37,13.5,15),[27,12.5,14]),cone(W(-46,18,-6),W(-11,20,-20),12,10.5),cone(W(-46,18,6),W(-11,20,8),12,10.5),cone(W(-46,16,13),W(-17,18,24),11,9)]:[ell(W(-33,14.5,-11),[28,12,14]),ell(W(-46,9.5,13),[24,11.5,13]),cone(W(-42,16.5,4),W(-15,9.5,14),12.5,10.5),cone(W(-58,7,8),W(-35,-9.5,22),11.5,10.8),cone(W(-54,3,10),W(-40,-7,19),11,10.5),cone(W(-30,16.5,2),W(3,8.2,21),11.5,9.6),cone(W(-26,15.5,-6),W(-2,8.5,8),11,9.5)];
  const th=MT?[cone(W(-44,14,-23),W(-23,2,-43),11.2,10.2),cone(W(-23,2,-43),W(0,-24,-46),10,9.3),cone(W(0,-24,-46),W(25,-29,-38),9.5,7.9)]:[cone(W(-44,14.5,-11),W(-20,11.5,-26),11,10),cone(W(-20,11.5,-26),W(7,-1.5,-26.5),10,9.3),cone(W(7,-1.5,-26.5),W(32,-15,-21.5),9.6,7.8)],web=((a,b,c)=>(x,y,z)=>smin(smin(a(x,y,z),b(x,y,z),12),c(x,y,z),12))(...(MT?[cone(W(-38,19,-20),W(-13,22,-31),10.5,9.6),cone(W(-26,7,-39),W(-12,20,-33),9.6,8.8),cone(W(-34,14,-28),W(-22,12,-36),10,9.6)]:[cone(W(-40,18.5,-4),W(-12,13.5,-3),10.5,10.5),cone(W(-8,8.5,-21),W(1,6.6,17),9.5,8.6),cone(W(-32,16.5,-16),W(-10,10.5,14),10,9.6)]))   /* erste Zwischenfingerfalte: weich gespannt statt eingebuchtet */;
  const fillT=MT?cone(W(-64,20,-9),W(-40,15,-19),11,11.5):cone(W(-60,18,-3),W(-34,14.5,-12),11.5,11.5);   // Handgelenk läuft ohne Delle in den Daumenballen
  const hU=foA.u,hN=(()=>{const n=[.6,.8,0];return nrm(sub(n,mul(hU,dot(n,hU))));})(),hP=(t,g,r)=>{const a=g*Math.PI/180;return add(add(add(el,mul(hU,t*foA.L)),mul(hN,Math.cos(a)*r)),[0,0,Math.sin(a)*r]);};
  const ulna=MT?sphere(hP(.915,58,14),9.6):sphere(hP(.915,122,14.3),10.4),styl=MT?cone(hP(.90,-78,14),hP(.965,-78,15),9,9):cone(hP(.90,8,12.5),hP(.965,8,13.5),9.5,9.5);   // Ellenköpfchen außen, Griffelfortsatz der Speiche oben
  const wrist=(x,y,z)=>{const d=foA(x,y,z);return d>40?d:smin(smin(d,styl(x,y,z),9),ulna(x,y,z),12);};
  const seg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],k=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1);return[(x-a[0]-dx*k)**2+(y-a[1]-dy*k)**2,k];};
  const sO=fing.map((f,i)=>{if(MT){const o=[-9,-3,3,9][i],p=add(hP(.80,0,8),[0,0,o*.7]),q=add(hP(1.02,0,8),[0,0,o]),e=W(...f[0]);return Array.from({length:10},(_,j)=>{const t=j/9,u=1-t;return add(add(mul(p,u*u),mul(q,2*u*t)),mul(e,t*t));});}const o=[10,4,-2,-8][i],p=add(hP(.78,90,0),mul(hN,o*.75)),q=add(hP(1.02,90,0),mul(hN,o)),e=W(...f[0]),N=9;return Array.from({length:N+1},(_,j)=>{const t=j/N,u=1-t;return add(add(mul(p,u*u),mul(q,2*u*t)),mul(e,t*t));});});
  const sD=MT?[[hP(.90,-55,21),W(-46,23,-28),W(-25,9,-47)]].map(P=>[cone(P[0],P[1],.1,.1),cone(P[1],P[2],.1,.1)]):[[hP(.90,48,21),W(-44,21,-9),W(-14,12,-27)]].map(P=>[cone(P[0],P[1],.1,.1),cone(P[1],P[2],.1,.1)]);
  /* Sehnen: Streckerzüge nur auf dem Handrücken, vom Handgelenk zu den Grundgelenken, Daumenstrecker oben */
  const sehne=(x,y,z)=>{let r=0;const dz=z-ZH;if(MT){const dy=y-hd[1];if(dy>22){let v=0;for(const P of sO)for(let i=1;i<P.length;i++){const a=seg(x,z,[P[i-1][0],P[i-1][2]],[P[i][0],P[i][2]]);if(a[0]<90){const t=(i-1+a[1])/(P.length-1);v=Math.max(v,.6*sm(.03,.3,t)*sm(1,.86,t)*Math.exp(-a[0]/(14+7*t)));}}r+=v*sm(24,33,dy);}}else if(dz>4){let v=0;for(const P of sO)for(let i=1;i<P.length;i++){const a=seg(x,y,P[i-1],P[i]);if(a[0]<90){const t=(i-1+a[1])/(P.length-1);v=Math.max(v,.62*sm(.03,.3,t)*sm(1,.86,t)*Math.exp(-a[0]/(14+7*t)));}}r+=v*sm(4,12,dz);}
    for(const[a,b]of sD){const m=Math.max(0,Math.min(a(x,y,z),b(x,y,z)));r+=.75*Math.exp(-m*m/36);}return r;};
  const handF=(x,y,z,o=0)=>{const t=foA.loc(x,y,z)[0],w0=wrist(x,y,z);if(t<.74)return w0;let p=1e9;for(const m of meta)p=smin(p,m(x,y,z),14);for(const q of pads)p=smin(p,q(x,y,z),14);
    let f=Math.min(fg[o](x,y,z),fg[o+2](x,y,z));let tt=smin(smin(th[0](x,y,z),th[1](x,y,z),7),th[2](x,y,z),6);let d=smin(p,f,7.5);d=smin(d,web(x,y,z),13);d=smin(d,tt,9);d=smin(d,smin(w0,fillT(x,y,z),14),24);return d>8||t<1?d:d-sehne(x,y,z)*sm(1,1.09,t);};
  const handB=(x,y,z)=>{const f=Math.min(fg[1](x,y,z),fg[3](x,y,z));return f>16?f-13:Math.max(handF(x,y,z,1)+.9*sm(4,12,f),f-13);};
  const handS=(x,y,z)=>Math.max(handF(x,y,z)+.6*(1-sm(.765,.80,foA.loc(x,y,z)[0])),(.76-foA.loc(x,y,z)[0])*foA.L);
  const tips=fing.map(f=>W(...f[3])),kn=fing.map(f=>W(...f[1])),k0=fing.map(f=>W(...f[0]));
  const handC=(x,y,z)=>{let r=0;for(const q of kn)r=Math.max(r,.28*Math.exp(-((Math.hypot(x-q[0],y-q[1],z-q[2])/14)**2)));for(const q of k0)r=Math.max(r,.25*Math.exp(-((Math.hypot(x-q[0],y-q[1],z-q[2])/15)**2)));for(const q of tips)r=Math.max(r,.4*Math.exp(-((Math.hypot(x-q[0],y-q[1],z-q[2])/12)**2)));if(MT){let a=1e9,b=1e9;for(const f of fg){const d=f(x,y,z);if(d<a){b=a;a=d;}else if(d<b)b=d;}const s=1-.34*sm(9,1.5,b)*sm(6,2,a);let g=0;/* Hautfalten über den Mittelgelenken */for(const f of fing){const j=W(...f[1]),p=W(...f[0]),n=nrm(sub(j,p)),v=sub([x,y,z],j),l=dot(v,n);if(Math.abs(v[2])<8&&Math.hypot(...v)<14&&v[0]+v[1]>4)for(const o of[-4.2,-1,2.2])g=Math.max(g,Math.exp(-(((l-o)/.75)**2))*sm(8,4,Math.abs(v[2])));}return skinC(r+.5*g).map(q=>q*s*(1-.07*g));}return skinC(r);};
  out.hand=mesh(handS,[Math.min(hd[0]-100,on(el,wr,.76)[0]-44),hd[1]-70,ZH-66],[hd[0]+82,Math.max(hd[1]+66,on(el,wr,.76)[1]+48),ZH+60],1.5,handC);
  /* ---------- Kopf ---------- */
  /* Gesicht aus Profil- und Breitenlinie statt aus einzelnen Kugeln: vorn die Profillinie ohne Nase, seitlich die halbe Breite je Höhe */
  const lt=(T0,x0,x1,n=240)=>{const f=table(T0),A=new Float32Array(n+1);for(let i=0;i<=n;i++)A[i]=f(x0+(x1-x0)*i/n);return x=>{const q=clamp((x-x0)/(x1-x0),0,1)*n,i=Math.min(n-1,q|0),k=q-i;return A[i]+(A[i+1]-A[i])*k;};};
  const cr=ell([28,44,0],[96,80,74]),chk=ell([76,-10,41],[27,20,21]),brow=cone([110,33,0],[99,33,38],11,11),eye=ell([112,8,31],[13,10,14]),fore=ell([72,42,0],[56,48,60]);
  const fX=lt([[-122,76],[-112,88],[-106,95.5],[-99,101],[-92,104],[-85,105.3],[-78,106],[-71,108],[-64,109.8],[-56,110.8],[-48,110.4],[-40,110.8],[-25,111],[-5,109],[15,107],[34,111],[60,108]].map(([y,v])=>[y,fem?v-4.5*sm(-30,-62,y)-2.5*sm(-72,-98,y):v]),-122,60),fW=lt([[-122,27],[-110,35],[-98,42.5],[-84,49.5],[-66,56],[-45,60.5],[-20,65],[5,68],[30,69],[60,66]].map(([y,v])=>[y,fem?v*(1-.045*sm(10,-40,y)-.17*sm(-35,-112,y)):v]),-122,60);
  const G0=(X,Y,a)=>{const u=X>32?(X-32)/(fX(Y)-32):(32-X)/52,w=a/fW(Y);return Math.pow(Math.pow(u,2.25)+Math.pow(w,2.25),1/2.25)-1;};
  const mask=(X,Y,a)=>{const f=G0(X,Y,a);if(f>1.2)return f*34;const e=1,gx=(G0(X+e,Y,a)-G0(X-e,Y,a))/2,gy=(G0(X,Y+e,a)-G0(X,Y-e,a))/2,ga=(G0(X,Y,a+e)-G0(X,Y,Math.abs(a-e)))/2;let d=f/Math.max(.009,Math.hypot(gx,gy,ga));
    const kK=X<78?(X>28?(78-X)**2*.0036:9+(28-X)*.36):0;d-=(fem?3.4:-.6)*Math.exp(-(((Y+93)/11)**2)-((a/19)**2))*sm(70,92,X);d=smax(d,((fem?-111.5:-102.8)+(95-X)*.31+kK-3.5+a*a*(.0085+.004*sm(80,50,X))-Y)*(.92-.10*sm(10,45,a)),17);return smax(d,Y-50,10);};   // Unterkieferkante vom Kinn zum Kieferwinkel
  const nR=lt([[-46,110],[-41,126],[-37.5,136],[-33,139],[-28,139.6],[-22,137],[-12,130.5],[0,122.5],[10,114.5],[18,108],[30,103]].map(([y,v])=>[fem?y+1.5:y,v>109?109+(v-109)*(fem?.76:.85):v]),-46,30),nW=lt([[-46,8],[-36,7],[-28,6],[-18,4.2],[-5,3],[12,3.4],[30,5]].map(([y,v])=>[y,v*(fem?.86:.92)]),-46,30),nS=lt([[-46,.5],[-34,.46],[-20,.42],[0,.4],[15,.5],[30,.7]],-46,30);
  const nose=(X,Y,a)=>{if(X<84||Y>44||Y<-60||a>40)return 40;const xr=nR(Y),b=(a-nW(Y)-Math.max(-6,xr-X)*nS(Y))*.91;let d=smax(b,(X-xr)*.82,8);d=smax(d,(-38.5-(138-X)*.12-Y)*.95,6);return Math.max(d,Y-24);};
  const al=fem?ell([116.5,-33.5,9.4],[8,5.4,4.2]):ell([118.8,-34,10.2],[8.8,5.8,4.5]),ntr=fem?ell([119.5,-40.8,5.4],[4.5,3.1,2.1]):ell([122.2,-41.8,5.8],[4.9,3.4,2.3]);
  const earR=ell([-5,-6,62],[12,26,13]);const earA=ell([-2,2,75],[17,30,9]),earB=ell([4,5,86],[10,20,9]),lobe=sphere([4,-24,73],8);
  const scm=cone(M(0,-42,58),[chest[0]+34,chest[1]-6,18],10,12), adam=sphere(M(66,-128,0),12);
  const G1=(v,w)=>Math.exp(-((v/w)**2)), MY=a=>-63+3.6*sm(8,27,a)+1.6*G1(a-7,6)*.4;   // Mundlinie, Winkel leicht nach oben
  const mouth=(Y,a0)=>{const a=fem?a0*1.2:a0,y=(Y-MY(a))/(fem?1.12:1),e=1-sm(15,27,a),u=1-sm(12,25,a);   // Lippen flach auf der Gesichtsform, keine vorgewölbten Körper
    return (fem?1.9:1.45)*u*G1(y-4.2,3.4)+(fem?2.3:1.75)*u*G1(y+5,4)-2.5*(1-sm(22,28,a))*G1(y,1.5)-1.0*G1(a,4)*G1(y-12,5)-2.4*(1-sm(8,30,a))*G1(y+15.5,6)-1.0*G1(a-29,4)*G1(y,5);};
  const lipM=(Y,a0)=>{const a=fem?a0*1.2:a0,y=(Y-MY(a))/(fem?1.12:1),w=1-sm(17,26,a);return w*(y>0?1-sm(4.6+1.4*G1(a-7,6),7.4+1.4*G1(a-7,6),y+a*.09):1-sm(6.4,9.6,-y+a*.12));};
  const face=(X,Y,a)=>{let d=smin(cr(X,Y,a),fore(X,Y,a),22);d=smin(d,mask(X,Y,a),26);d=smin(d,chk(X,Y,a),26);d=smin(d,brow(X,Y,a),16);d=smax(d,-eye(X,Y,a),14);
    d+=(fem?.5:1.1)*Math.exp(-(((X-74)/20)**2)-(((Y+50+(74-X)*.35)/11)**2))*sm(24,42,a);/* Wange */
    if(X>60)d-=mouth(Y,a);const n=smin(nose(X,Y,a),al(X,Y,a),5);d=smin(d,n,9);d=smax(d,-ntr(X,Y,a),2.5);
    if(X>55&&Y>-78&&Y<62){const u=(X-43.5+(34-Y)*.1)/78,w=a/72,k0=Math.hypot(u,w);   // Haut bleibt hinter der Brillenscheibe
      d=smax(d,k0*(k0-1)/Math.hypot(u/78,w/72)-(-20-Y>0?(-20-Y)**2*.02:0)-.9*Math.max(0,Y-33)-1.6*Math.max(0,17-a+Math.max(0,8-Y)*.12)*(Y<16?1:0),Y<-6?7+9*sm(-6,-26,Y):7);}
    let e=earA(X,Y,a);e=smax(e,-earB(X,Y,a),5);e=smin(e,lobe(X,Y,a),6);d=smin(d,earR(X,Y,a),14);return smin(d,e,8);};
  const headF=(x,y,z)=>{const a=Math.abs(z),q=L(x,y);let n=neck(x,y,z);n=smin(n,scm(x,y,a)-1.5,11);n=smin(n,trap(x,y,a)+2,40);return smin(face(q[0],q[1],a),n,24);};
  out.headF=headF;
  const headS=(x,y,z)=>Math.max(headF(x,y,z),(.96-torso.loc(x,y,z)[0])*torso.L);
  const lip=hex('#c98078'),one=[1,1,1];
  out.skinHead=mesh(headS,[Math.min(E[0]-140,chest[0]-80),Math.min(E[1]-150,chest[1]-90),-95],[E[0]+160,E[1]+132,95],2.4,(x,y,z)=>{const q=L(x,y),a=Math.abs(z);let r=.45*Math.exp(-((Math.hypot(q[0]-92,q[1]+20,a-40)/26)**2))+.5*Math.exp(-((Math.hypot(q[0]-137,q[1]+33,a)/12)**2))+.45*Math.exp(-((Math.hypot(q[0],q[1],a-80)/24)**2));
    let c=skinC(r);const k=q[0]>70?lipM(q[1],a):0;c=mix(c,[.90,.66,.64],k*.7);c=mix(c,[.55,.33,.32],q[0]>70?.75*G1(q[1]-MY(a),1.6)*(1-sm(22,27,a)):0);
    const st=fem?0:sm(-20,-62,q[1])*sm(30,60,q[0])*(1-k);c=mix(c,[.86,.83,.82],st*.45);return c;});   // leichter Bartschatten
  const hairQ=(X,Y,z)=>{const a=Math.abs(z);let d=cr(X,Y,a)-5+3.5*sm(55,75,Y)-.8*straehn(X,Y,z);return smin(d,ell([-44,-2,0],[30,40,50])(X,Y,a)-1,14);};out.hairQ=hairQ;
  const G2=(P,q)=>P.reduce((b,p,i)=>{if(!i)return b;const a=P[i-1],dx=p[0]-a[0],dy=p[1]-a[1],l=dx*dx+dy*dy,k=clamp(((q[0]-a[0])*dx+(q[1]-a[1])*dy)/l,0,1),X=a[0]+dx*k,Y=a[1]+dy*k,z=q[2],D=(q[0]-X)**2+(q[1]-Y)**2+z*z;return D<b.D?{D,s:(i-1+k)/(P.length-1),n:((q[0]-X)*-dy+(q[1]-Y)*dx)/Math.sqrt(l),z}:b;},{D:1e18});
  /* Mittellinie: vom Haargummi weg, fällt mit der Schwerkraft, wird vom Rücken abgestützt */
  const zR=table([[0,9.5],[.04,9],[.1,15],[.22,21.5],[.4,23.5],[.6,21],[.78,15.5],[.92,8.5],[1,3]]),zP=fem?(()=>{const N=24,st=7.6,P=[];let p=M(-80,25,0),v=M(-100,31,0);v=[v[0]-p[0],v[1]-p[1]];let l=Math.hypot(...v);v=[v[0]/l,v[1]/l];
    for(let i=0;i<=N;i++){P.push([p[0],p[1]]);const g=.20;v=[v[0]*(1-g),v[1]*(1-g)-g*1.05];l=Math.hypot(...v);v=[v[0]/l,v[1]/l];let q=[p[0]+v[0]*st,p[1]+v[1]*st];const r=zR((i+1)/N)*.86+11;
      for(let k=0;k<6;k++){const f=trunk(q[0],q[1],0);if(f>=r)break;const e=1,gx=trunk(q[0]+e,q[1],0)-f,gy=trunk(q[0],q[1]+e,0)-f,gl=Math.hypot(gx,gy)||1;q=[q[0]+gx/gl*(r-f)*.8,q[1]+gy/gl*(r-f)*.8];}
      l=Math.hypot(q[0]-p[0],q[1]-p[1]);v=[(q[0]-p[0])/l,(q[1]-p[1])/l];p=[p[0]+v[0]*st,p[1]+v[1]*st];}
    for(let k=0;k<14;k++)for(let i=1;i<N;i++){const c=.5;P[i]=[P[i][0]*(1-c)+(P[i-1][0]+P[i+1][0])*c/2,P[i][1]*(1-c)+(P[i-1][1]+P[i+1][1])*c/2];}
    return P.map(q=>L(q[0],q[1]));})():null;
  const zopf=(X,Y,z)=>{const g=G2(zP,[X,Y,z*.9]),r=zR(g.s),d=Math.sqrt(g.D);if(d>r+12)return{d:d-r-4,k:1,s:g.s};const w=Math.atan2(g.z,g.n),f=.62*Math.cos(9*w+2.2*Math.sin(g.s*5+1))+.38*Math.cos(16*w-3.1*g.s*3+.7),a=sm(.05,.16,g.s)*(1.2+.5*sm(.75,1,g.s));return{d:d-r-a*f,k:g.s<.045&&g.s>.0?.16:.86+.24*f*sm(.05,.14,g.s)-.10*sm(.8,1,g.s),s:g.s};};
  /* Kopfhaar: beim Zopf nach hinten gekämmt, sonst nach unten fallend */
  const straehn=(X,Y,z)=>{const w=fem?Math.atan2(z,Y-6+.12*(X+84)):Math.atan2(z,X+14)*1.4,l=fem?X*.02:Y*.03;return .6*Math.cos(23*w+1.6*Math.sin(l*2))+.4*Math.cos(41*w-2.3*l);};
  const hairS=(X,Y,z)=>{const a=Math.abs(z);const d=hairQ(X,Y,z);
    const cut=Math.max(-38+ (X+40)*-.05-Y, X-(Y>12?46+(Y-12)*.4+Math.max(0,Y-42)*1.8:20-(12-Y)*.95), -9), er=earA(X,Y,a)-6;const r=smax(Math.max(d,-er),cut,5);return fem?Math.min(r,X>-60?1e3:zopf(X,Y,z).d):r;};
  const zb=fem?[Math.min(...zP.map(p=>p[0]))-26,Math.min(...zP.map(p=>p[1]))-26,Math.max(...zP.map(p=>p[1]))+26]:null;
  out.hair=mesh(hairS,[fem?Math.min(-90,zb[0]):-90,fem?Math.min(-80,zb[1]):-80,-92],[112,Math.max(132,fem?zb[2]:0),92],fem?2.3:2.6,(X,Y,z)=>{const q=fem&&X<-60?zopf(X,Y,z):null;const k=q&&q.d<hairQ(X,Y,z)?q.k:.88+.2*straehn(X,Y,z);return[k,k,k];},'haar'+fem);
  /* ---------- Helm ---------- */
  /* Aufbau nach den vier Vorlagenfotos (Rippen, Querstege, Durchbrüche, Heckfenster mit Y-Strebe), Umrisse in Bildkoordinaten der Seitenansicht; ohne Schriftzug */
  const mX=p=>153-(p-30)*.40,mY=p=>152-(p-20)*.34,lut=(T0,x0,x1,n=360)=>{const f=table(T0),A=new Float32Array(n+1);for(let i=0;i<=n;i++)A[i]=f(x0+(x1-x0)*i/n);return x=>{const q=clamp((x-x0)/(x1-x0),0,1)*n,i=Math.min(n-1,q|0),k=q-i;return A[i]+(A[i+1]-A[i])*k;};};
  const xl=mX(676),xh=mX(26),tb=P=>P.map(([p,q])=>[mX(p),q]).reverse(),YC=mY(300);
  const hT=lut(tb([[26,.5],[30,mY(284)-YC],[36,mY(255)-YC],[50,mY(212)-YC],[75,mY(163)-YC],[100,mY(129)-YC],[150,mY(88)-YC],[200,mY(61)-YC],[250,mY(43)-YC],[300,mY(31)-YC],[350,mY(24)-YC],[400,mY(21)-YC],[450,mY(23)-YC],[500,mY(32)-YC],[560,mY(52)-YC],[597,mY(74)-YC],[625,mY(130)-YC],[648,mY(200)-YC],[666,mY(255)-YC],[676,.5]]),xl,xh);
  const wT=lut(tb([[26,3],[31,24],[42,44],[65,60],[110,74],[170,84],[250,91],[350,95],[450,95],[540,89],[600,76],[640,57],[663,32],[676,3]]),xl,xh);
  const bT=lut(tb([[26,mY(318)],[42,mY(328)],[58,mY(343)],[80,mY(351)],[120,mY(351)],[150,mY(358)],[200,mY(368)],[250,mY(364)],[300,mY(350)],[350,mY(331)],[395,mY(330)],[430,mY(345)],[480,mY(365)],[540,mY(371)],[600,mY(356)],[640,mY(330)],[663,mY(292)],[676,mY(280)]]),xl,xh);
  const F0=(X,Y,a)=>Math.hypot(Math.max(0,Y-YC)/hT(X),a/(wT(X)*(1-.05*sm(0,30,YC-Y))))-1;
  const ho=(X,Y,a)=>{if(X>xh||X<xl){const c=X>xh?xh:xl;return Math.hypot(X-c,Math.max(0,Math.hypot(Math.max(0,Y-YC),a)-6))+.5;}const f=F0(X,Y,a),e=1.5,gx=(F0(X+e,Y,a)-F0(X-e,Y,a))/(2*e),gy=(F0(X,Y+e,a)-F0(X,Y-e,a))/(2*e),ga=(F0(X,Y,a+e)-F0(X,Y,Math.abs(a-e)))/(2*e);return f/Math.max(.0098,Math.hypot(gx,gy,ga));};
  const hi=ell([25,44,0],[102,85,78]);
  const poly=P=>(x,y)=>{let d=1e9,s=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j],ex=b[0]-a[0],ey=b[1]-a[1],wx=x-a[0],wy=y-a[1],t=clamp((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1);d=Math.min(d,Math.hypot(wx-ex*t,wy-ey*t));if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])s=!s;}return s?-d:d;};
  const svp=P=>poly(P.map(q=>[mX(q[0]),mY(q[1])]));   // Vieleck aus der Seitenansicht
  const r2o=[[64,282],[78,240],[92,207],[112,178],[150,140],[185,115],[250,82],[300,68],[340,59]],r2u=[[78,288],[90,262],[115,230],[160,187],[200,150],[250,118],[300,100],[350,89],[400,85],[438,96]],r3o=[[440,122],[400,125],[350,133],[300,147],[250,167],[200,196],[150,232],[115,265],[96,290]],r3u=[[142,295],[165,266],[200,238],[250,205],[300,183],[350,168],[400,157],[450,150],[512,147]],r4o=[[592,190],[560,192],[500,200],[450,211],[400,228],[350,248],[300,273],[250,295],[200,309],[160,306]];
  const cut=(P,lo,hi)=>{const f=svp(P),a=mX(lo),b=mX(hi);return(x,y)=>Math.max(f(x,y),x-a,b-x);};
  const chA=[...r2o,[340,-40],[20,-40],[20,282]],chB=[...r2u,...r3o],chC=[...r3u,...r4o];
  const un=(...f)=>(x,y)=>{let d=1e9;for(const g of f)d=Math.min(d,g(x,y));return d;},wo=(f,...h)=>(x,y)=>{let d=f(x,y);for(const g of h)d=Math.max(d,-g(x,y));return d;};
  const slat=(p,q,w)=>{const a=[mX(p),mY(q)];return(x,y)=>Math.abs(y-a[1]+(x-a[0])*.02)-w;};
  const grid=f=>{const n=150,m=80,x0=-112,y0=20,sx=2,sy=1.8,G=new Float32Array((n+1)*(m+1));for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)G[j*(n+1)+i]=f(x0+i*sx,y0+j*sy);return(x,y)=>{const u=clamp((x-x0)/sx,0,n-.001),v=clamp((y-y0)/sy,0,m-.001),i=u|0,j=v|0,k=u-i,l=v-j,q=j*(n+1)+i;return(G[q]*(1-k)+G[q+1]*k)*(1-l)+(G[q+n+1]*(1-k)+G[q+n+2]*k)*l;};};
  const pC1=svp([[270,212],[362,177],[436,214],[356,248]]),pC2=svp([[424,187],[488,150],[548,192],[466,211]]);
  const A1=grid(cut(chA,30,338)),A2=grid(un(cut(chA,58,110),cut(chA,172,246)));
  const S1=grid(un(svp(chB),svp(chC))),S2=grid(un(wo(cut(chB,60,440),cut(chB,163,268)),wo(svp(chC),pC1,pC2),svp([[452,266],[500,247],[600,209],[613,251],[560,275],[536,279],[500,298]]),svp([[564,330],[580,315],[620,292],[668,272],[672,290],[640,318],[600,334],[575,336]])));
  const S3=grid(un(wo(cut(chB,72,165),slat(140,228,2.1),slat(110,260,2.1)),cut(chB,284,392),svp([[218,280],[238,250],[302,226],[352,247],[300,272],[250,295],[226,292]]),svp([[394,196],[425,188],[464,211],[432,219]]),svp([[484,258],[524,250],[548,274],[512,284]]),svp([[590,322],[632,298],[640,306],[612,326]])));
  const S4=grid(svp([[10,293],[104,292],[92,306],[62,315],[10,320]]));
  const wnd=poly([[-1,mY(92)],[44,mY(94)],[54,mY(150)],[57,mY(196)],[47,mY(213)],[-1,mY(214)]].map(p=>p)),leg=(a,Y)=>{const A=[0,mY(146)],Bq=[58,mY(208)],ex=Bq[0]-A[0],ey=Bq[1]-A[1],t=clamp(((a-A[0])*ex+(Y-A[1])*ey)/(ex*ex+ey*ey),0,1);return Math.min(Math.hypot(a-ex*t,Y-A[1]-ey*t)-5.2,Math.max(a-5.5-3*sm(30,0,Y>A[1]?Y-A[1]:0),A[1]-Y));};
  const vent=(X,Y,a,o)=>{const dp=Math.max(0,-o-9);let v=Math.max(A1(X,Y),(11+9*sm(mX(45),mX(120),X))-a,-(o+8));v=Math.min(v,Math.max(A2(X,Y)-dp*.55,mY(246)-Y,(14+9*sm(mX(45),mX(120),X))-a,-(o+48)));
    if(a>24){v=Math.min(v,Math.max(S1(X,Y),-(o+5)),Math.max(S2(X,Y),-(o+12)),Math.max(S3(X,Y),-(o+(X>mX(170)?46:27))));}
    v=Math.min(v,smax(Math.max(Math.abs(Y-56.5+.0016*a*a)-3,mX(112)-X),Math.max(a-45,-(o+10)),3));
    v=Math.min(v,Math.max(Math.hypot(a,Math.max(0,X-mX(66),mX(300)-X))-7.5,-(o+3.6)));   // Mulde zwischen den mittleren Rippen
    const px=(153-X)/.40+30,py=(152-Y)/.34+20;v=Math.min(v,Math.max(smax(wnd(a,Y),-leg(a,Y),3),(548+(py-98)*.62-px)*.33-dp*1.6,-(o+60)));v=Math.min(v,Math.max(Math.hypot(Math.max(0,a-14),Math.max(0,X-mX(362),mX(520)-X))-8,-(o+1.6)));return v;};
  const lipB=(X,Y)=>5.5*sm(mX(505),mX(585),X)*sm(mY(97),mY(88),Y)*sm(mX(640),mX(612),X);   // Abrisskante über dem Heckfenster
  const rim=(X,Y)=>(bT(X)-Y)*.88;
  const helm=(X,Y,z)=>{const a=Math.abs(z),o=ho(X,Y,a)-lipB(X,Y);let d=smax(o,-hi(X,Y,a),5);d=smax(d,rim(X,Y),9);if(d>21)return d;return smax(d,-vent(X,Y,a,o),6);};
  out.helmet=mesh(helm,[-128,-8,-99],[168,178,99],1.6,(X,Y,z)=>{const a=Math.abs(z),o=ho(X,Y,a),h=hi(X,Y,a);const k=(1-.7*sm(-1.5,-9.5,o))*(1-.6*sm(5,.6,h));return[k,k,k];},'helm');
  /* ---------- Bein (Pose bei 90° als Bindepose) ---------- */
  const l0=D.legs[18],K=[l0[0],l0[1],0],An=[l0[2],l0[3],0],h0=[HV[0],HV[1],0]; out.bind={hip:h0,knee:K,ank:An};
  const th2=limb(h0,K,[.6,.8,0],scale([[-.16,.010],[0,.0300],[.16,.0412],[.34,.0474],[.52,.0476],[.68,.0426],[.8,.0362],[.88,.0301],[.95,.0226],[1,.0168]],h*GF),scale([[-.16,.018],[0,.046],[.14,.0580],[.3,.0562],[.48,.0506],[.66,.0400],[.8,.0282],[.92,.0232],[1,.0222]],h*GF),scale([[-.16,.008],[0,.028],[.18,.0396],[.36,.0412],[.55,.0390],[.72,.0334],[.85,.0272],[.95,.0226],[1,.0212]],h*GF));
  const sk=1.16*h*GF,shk=limb(K,An,[1,-.1,0],scale([[0,.0142],[.08,.0180],[.17,.0190],[.3,.018],[.5,.0158],[.7,.0132],[.88,.0112],[1.05,.0095]],sk),scale([[0,.017],[.08,fem?.0208:.0215],[.18,fem?.0270:.0295],[.31,fem?.0302:.0342],[.46,fem?.0264:.0296],[.6,fem?.0186:.0195],[.72,.0142],[.86,.0125],[1.05,.0115]],sk),scale([[0,.0190],[.08,.0203],[.2,fem?.0230:.0244],[.32,fem?.0240:.0264],[.46,fem?.0217:.0235],[.6,fem?.0172:.0178],[.75,.0138],[.88,.0130],[1.05,.0098]],sk));
  const bis=nrm(sub(mul(sub(K,h0),1/len(sub(K,h0))),mul(sub(An,K),1/len(sub(An,K))))), pat=add(K,mul(bis,23)), tu=nrm(sub(K,h0)),su=nrm(sub(An,K)),tn=th2.n;
  /* Knie: Kniescheibe mit Sehnen, Femur- und Schienbeinköpfe, seitliche Gruben; Quadrizeps mit Vastus medialis (Tropfen) und lateralis bis an die Kniescheibe */
  const kT=[-bis[1],bis[0],0],onT=(t,n,z)=>add(add(h0,mul(tu,th2.L*t)),add(mul(tn,n),[0,0,z])),onS=(s,n,z)=>add(add(K,mul(su,s)),add(mul(shk.n,n),[0,0,z])),onK=(f,u,z)=>add(K,add(add(mul(bis,f),mul(kT,u)),[0,0,z]));
  const ori=(c,rf,ru,rz)=>(x,y,z)=>{const q=[x-c[0],y-c[1],z-c[2]],a=dot(q,bis)/rf,b=dot(q,kT)/ru,w=q[2]/rz,k0=Math.hypot(a,b,w),k1=Math.hypot(a/rf,b/ru,w/rz);return k1<1e-6?-rf:k0*(k0-1)/k1;};
  const pC=onK(26,1,0),patella=ori(pC,12.5,25,20.5),tub=sphere(onS(60,21,0),11),lig=cone(add(pC,mul(su,16)),onS(58,21,0),10,9),qten=cone(onT(.72,47,3),add(pC,mul(tu,-17)),16,10);
  const vmo=cone(onT(.68,27,-28),onT(.94,21,-18),28,14),vl=cone(onT(.46,24,20),onT(.93,23,17),32,14);
  const cond=[sphere(onK(6,-4,-17),20),sphere(onK(6,-4,17),19.5),sphere(onS(30,6,-15.5),20),sphere(onS(30,6,15.5),19.5)];
  const pits=[ori(onK(53,2,-34),16,32,12),ori(onK(53,2,34),16,32,12)],
    gm=ell(add(add(K,mul(su,122)),add(mul(shk.n,-34),[0,0,-19])),[30,68,27]),gl=ell(add(add(K,mul(su,112)),add(mul(shk.n,-32),[0,0,19])),[28,60,25]),malM=sphere(add(An,[2,4,-29]),11),malL=sphere(add(An,[-4,-3,29]),11);
  const rT=relief(th2.L,76,[[2.4,26,[[.36,2],[.72,0]]],[-4.2,17,[[.34,46],[.60,38],[.86,28]]],[-3.8,16,[[.46,-38],[.7,-34],[.86,-26]]],[3.4,30,[[.40,76],[.62,68]]],[3.6,20,[[.84,-46]]],[-4.2,19,[[.32,106],[.6,108],[.9,116]]],[3,20,[[.42,142],[.66,142]]],[-3,10,[[.5,180],[.92,180]]],[-2.8,14,[[.14,-46],[.5,-80],[.92,-112]]]]),
    rS=relief(shk.L,46,[[2,18,[[.1,34],[.3,30],[.5,24]]],[-2.6,7,[[.08,58],[.35,54],[.62,44]]],[-2.8,8,[[.12,94],[.4,98],[.68,104]]],[-4,9,[[.36,106],[.45,128],[.47,152],[.4,176]]],[-4.4,9,[[.41,184],[.52,208],[.52,232],[.42,256]]],[-3.8,8,[[.08,180],[.4,180]]],[3.6,20,[[.27,146]]],[4.2,22,[[.29,-146]]],[2,14,[[.58,122],[.62,-122]]]]);
  const legR=(x,y,z)=>{const t=th2.loc(x,y,z),q=shk.loc(x,y,z);return isTh(x,y,z)?rT(t)*sm(.99,.88,t[0])*sm(.02,.16,t[0]):rS(q)*sm(.02,.12,q[0]);};
  const legF=(x,y,z)=>{const d=legF0(x,y,z);return d>26?d:d-legR(x,y,z)*sm(26,9,d);};
  const legF0=(x,y,z)=>{let d=smin(th2(x,y,z),shk(x,y,z),18);for(const q of cond)d=smin(d,q(x,y,z),15);d=smin(d,vmo(x,y,z),22);d=smin(d,vl(x,y,z),24);d=smin(d,qten(x,y,z),20);for(const q of pits)d=smax(d,-q(x,y,z),15);d=smin(d,lig(x,y,z),16);d=smin(d,tub(x,y,z),18);d=smin(d,patella(x,y,z),13);d=smin(d,gm(x,y,z),18);d=smin(d,gl(x,y,z),18);d=smin(d,malM(x,y,z),12);d=smin(d,malL(x,y,z),12);
    return d;};
  const tT=(x,y,z)=>th2.loc(x,y,z)[0], sT=(x,y,z)=>shk.loc(x,y,z)[0];
  const isTh=(x,y,z)=>dot([x-K[0],y-K[1],0],nrm(add(tu,su)))<0, HE=.755+40/th2.L, SK=.6;
  out.kneeAxis=nrm(add(tu,su));
  const skinL=(x,y,z)=>{const c=isTh(x,y,z)?(HE-.05-tT(x,y,z))*th2.L:(sT(x,y,z)-SK-.05)*393;return Math.max(legF(x,y,z),c);};
  const legCol=(x,y,z)=>{const e=patella(x,y,z),c=skinC(.4*Math.exp(-((Math.hypot(x-pat[0],y-pat[1],z)/34)**2))),k=(1-.04*Math.exp(-(((e-7)/6)**2)))*(1+clamp(legR(x,y,z)*.03,-.11,.04));return c.map(v=>v*k);};
  const bl=[-290,60,-100],bh=[260,860,100];
  const bL=bx([on(h0,K,.76),K,on(K,An,.68)],92);out.legSkin=mesh(skinL,[...bL[0],-82],[...bL[1],82],3.4,legCol);
  const SX=D.seat[0],SY=D.seat[1],satW=x=>{const t=(x-SX+116)/246;return t<.12?50+t*166:t<.35?70-(t-.12)*35:t<.6?62-(t-.35)*164:21-(t-.6)*20;};
  const satS=(x0,y0,a0)=>{const x=x0*kS,y=y0*kS,a=a0*kS;return smax(smax(a-satW(Math.max(x,SX-100))+9,y-(SY-10),16),x-SX-130,9)/kS;};
  const falte=table([[0,6],[15,2],[40,-6],[70,-15],[100,-16],[122,-15],[145,0],[165,36],[180,70]]);
  const poR=(x,y,z)=>{const a=Math.abs(z),X=x-hip[0],h=sm(-14,-64,X);let r=0;if(h>0&&y<hip[1]+140){const v=y-(SY/kS+falte(Math.min(a,180))),k=1-.55*sm(138,176,a);r+=h*k*(4*Math.exp(-(((v-34)/30)**2))*sm(4,40,a)-1.2*sm(60,95,a)*Math.exp(-(((v+6)/18)**2)));}
    r-=4.5*Math.exp(-(((X+26)/30)**2)-(((y-hip[1]-8)/36)**2))*sm(118,150,a);return r*(fem?.8:1);};
  const shorts=(x,y,z,flach)=>{const a=Math.abs(z),l=th2.loc(x,y,a-ZL),t=l[0],c1=(t-HE)*th2.L,tl=torso.loc(x,y,z),fr=.11*sm(-45,75,tl[1]),c2=(tl[0]-.3-fr)*torso.L;
    const as=a+(Math.sqrt(a*a+40*40)-7.5-a)*(1-sm(.12,.34,t))*(1-sm(70,125,a));/* hinten weich über die Mitte gespannt, keine Kerbe */
    const leg=c1>40?c1:smax(legF(x,y,as-ZL)-2.6-1.1*sm(HE-.092,HE-.062,t),c1,12);const tr=flach?trunk(x,y,z)-1.6:c2>40?c2:smax(trunk(x,y,z)-1.6+(6+fr*110)*sm(.14+fr*.95,.24+fr*.62,tl[0]),c2,3);
    let d=smin(tr,leg,62);if(x-dX<-60&&y-dY<1012)d=smax(d,rump(x,y,z)-1.6,24);if(d<40&&t<.4){d-=poR(x,y,z)*sm(38,14,d)*sm(.4,.3,t);d=smax(d,(SY/kS+falte(Math.min(a,180))-y)*.8-70*sm(58,112,a)-90*sm(SX-92,SX-40,x*kS),18);}if(t<.5)d=smax(d,-satS(x,y,a),9);return d;};
  out.shorts=mesh(shorts,[Math.min(hip[0]-146,on(h0,K,.85)[0]-90),Math.min(hip[1]-150,on(h0,K,.85)[1]-100),-ZL-87],[Math.max(hip[0]+210,on(h0,K,.85)[0]+100),Math.max(hip[1]+234,on(h0,K,.85)[1]+100),ZL+87],5.2,(x,y,z)=>{const a=Math.abs(z),l=th2.loc(x,y,a-ZL),t=l[0];let k=1-.3*sm(HE-.09,HE-.066,t);k*=1+clamp((poR(x,y,z)+(t>.1?legR(x,y,a-ZL)*1.9:0))*.024,-.15,.075);return[k,k,k];});
  out.jerseyF=jerseyG;
  out.jersey=mesh(jerseyG,[...bJ[0],-zJ],[...bJ[1],zJ],4.6,(x,y,z)=>{const c=jerCut(x,y,z);const a=Math.abs(z),l=torso.loc(x,y,z);const e=-c,am=l[0]>.5||a>200||x>hip[0]+345?1:0;let k=1-.26*(1-sm(10,18,e))*am; // Bünde
    const t=l[0],o=-l[1];if(o>10&&t<.27&&a<130)k-=.10*sm(10,46,o)*sm(130,118,a)*sm(.262,.255,t)*sm(.225,.262,t);k=Math.min(1.05,k*(1+clamp(kontur(x,y,z)*.021,-.13,.07)));
    return[k,k,k];});
  out.shortsW=(x,y,z)=>{const l=th2.loc(x,y,Math.abs(z)-ZL),t=l[0],k=.34*sm(.08,.26,torso.loc(x,y,z)[0])*(1-sm(.4,.62,t))*sm(76,146,l[1]);return sm(-.12+k,.22+k*1.1,t)*sm(0,14+56*(1-sm(.1,.34,t)),Math.abs(z));};out.shortsF=(x,y,z)=>shorts(x,y,z+ZL);out.saum=saum;out.jerseyW=(x,y,z)=>{const e=saum(x,y,z);if(e>200)return 0;const t=th2.loc(x,y,Math.abs(z)-ZL)[0],k=.24*sm(.08,.26,torso.loc(x,y,z)[0])*(1-sm(.4,.62,t));return sm(-.10+k,.30+k*1.1,t)*sm(0,14+56*(1-sm(.1,.34,t)),Math.abs(z))*(1-sm(60,160,e));};
  out.shortsD=(x,y,z)=>{const l=th2.loc(x,y,Math.abs(z)-ZL),t=l[0],k=.24*sm(.08,.26,torso.loc(x,y,z)[0])*(1-sm(.4,.62,t))*(.30+.70*sm(64,122,l[1]));return sm(-.12+k,.26+k*1.1,t)*sm(0,14+56*(1-sm(.1,.34,t)),Math.abs(z));};
  out.aermel={A:upA,e:sleeveEnd};
  out.legF=legF;out.legLoc=(k,x,y,z)=>(k?shk:th2).loc(x,y,z);
  /* Knöchel und Fersenansatz im Schuhkoordinatensystem: füllt die Schaftöffnung und geht weich in den Unterschenkel über */
  const fC=Math.cos(l0[4]),fS=Math.sin(l0[4]),footL=(x,y)=>{const a=x-l0[5],b=y-l0[6];return[a*fC+b*fS+D.x0,-a*fS+b*fC-22.5/kS];};out.footL=footL;
  const aC=table([[50,48],[70,49],[84,49.5],[98,52.5],[114,56],[132,58],[150,58]]),aL=table([[50,45],[70,46],[84,44],[98,37],[114,31],[132,26],[150,21]]),aW=table([[50,26],[70,26],[88,26.5],[104,26],[122,22.5],[150,19]]);
  const ankR=(X,Y0,z)=>{const Y=clamp(Y0,50,150),rx=aL(Y),rz=aW(Y),u=(X-aC(Y))/rx,w=z/rz,k0=Math.hypot(u,w),k1=Math.hypot(u/rx,w/rz);return k1<1e-6?-rz:k0*(k0-1)/k1;},ankl=(x,y,z)=>{const q=footL(x,y);return Math.max(ankR(q[0],q[1],z),52-q[1],q[1]-140);};
  const sock=(x,y,z)=>smin(sockS(x,y,z),ankl(x,y,z),16);
  const sockS=(x,y,z)=>{const s=sT(x,y,z),c=(SK-s)*393;if(c>40)return c;return smax(shk(x,y,z)-.8,c,11)-2.6-.35*Math.sin(shk.loc(x,y,z)[2]*1.1)*(s<SK+.09?1:0)-1.1*Math.exp(-(((s-.93)/.05)**2))*Math.sin(s*120);};
  out.sock=mesh((x,y,z)=>smin(sock(x,y,z),1e3,1),[l0[2]-75,l0[3]-55,-60],[l0[2]+75,330,60],3,(x,y,z)=>{const s=sT(x,y,z);const k=s>SK+.085&&s<SK+.1?.75:1;return[k,k,k];});
  out.sockF=sock;
  /* ---------- Schuh: lokal, x = Fußrichtung ab Ferse, y = hoch ab Sohle, z = außen ---------- */
  const F=D.F, up=table([[-.07,40],[-.045,74],[0,88],[.1,86],[.25,84],[.36,91],[.44,88],[.54,75],[.64,63.5],[.78,53],[.92,45],[1,36],[1.035,29]].map(([t,v])=>[t*F,v])),wd=table([[-.07,14],[-.03,27],[.06,33],[.25,32],[.42,36],[.56,43],[.7,48.5],[.82,46.5],[.92,38.5],[.98,29.5],[1.035,20]].map(([t,v])=>[t*F,v]));
  const heel=table([[-6,-11],[8,-15],[28,-17.5],[48,-13],[66,-6],[80,2],[92,10]]),xs=.12*F;   // Ferse: eine durchgehende Rundung, kein abgesetztes Ende
  const shoeO=(x,y,z,g=0)=>{const xx=clamp(x,xs,1.035*F),t=up(xx)+g,w=wd(Math.min(xx,.86*F))+g,cz=-6*sm(.5*F,F,xx),toe=xx>.7*F?(xx-.7*F)**2*.0011:0,cy=(t+toe)/2,ry=(t-toe)/2,e=x<xs?(xs-x)/(xs-heel(y)+g):0,te=Math.max(0,x-.86*F)/(.17*F+g);const tap=1-.2*sm(24,85,y)*(1-sm(.5*F,.75*F,xx));const A=Math.abs((y-cy)/ry),B=Math.abs((z-cz)/(w*tap)),q=2.5;const k=Math.pow(A**q+(te?Math.hypot(B,te):B)**q+Math.abs(e)**q,1/q);return(k-1)*Math.min(ry,w);};
  /* Schaftkante: hinten hoch, unter dem Knöchel tief, vorn an der Zunge wieder hoch */
  const yc=table([[-.08,95],[.02,95],[.08,90],[.15,83],[.21,81],[.27,86],[.33,98],[.38,106],[.44,112],[1.1,130]].map(([t,v])=>[t*F,v]));
  const thr=t=>[table([[.655,0],[.69,14],[.73,21],[.78,19],[.86,3]])(t),table([[.655,-3],[.69,5],[.73,10],[.78,11],[.86,1]])(t)],inThr=(x,z)=>{const t=x/F;if(t<.657||t>.858)return 9;const[a,b]=thr(t);return Math.max(z-a,b-z);};   // Einsatz unter der Schnürung
  const shoe=(x,y,z)=>{let d=shoeO(x,y,z);if(x<.6*F)d=smin(d,ankR(x,y,z)-3.6+5*sm(80,58,y)+30*sm(62,34,y),26);/* Schaft liegt rundum am Knöchel an */d=smax(d,y-yc(x),3);if(y>38)d+=1.1*sm(1.5,-1.5,inThr(x,z));return d;};
  out.shoe=mesh((x,y,z)=>Math.max(shoe(x,y,z),3.2-y),[-34,-2,-62],[F+32,116,62],2.1,(x,y,z)=>{let k=1;const th=y>38?sm(.8,-.8,inThr(x,z)):0;if(th>0)return[1-.52*th,1-.46*th,1-.36*th];if(x<.45*F)k=1-.3*sm(yc(x)-5,yc(x)-.5,y);return[k,k*1.005,k*1.02];},'schuh'+Math.round(F*2));
  if(D.gs){const X0=D.x0,FU=Math.max(26,Math.min(36,D.fu||30)),LD=Math.max(9,Math.min(15,FU-15)),toeY=x=>x>.7*F?(x-.7*F)**2*.0011:0,rb=(x,y,z,c,h,r)=>{const a=Math.abs(x-c[0])-h[0]+r,b=Math.abs(y-c[1])-h[1]+r,e=Math.abs(z-c[2])-h[2]+r;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(e,0))+Math.min(Math.max(a,b,e),0)-r;};
    const hr=table([[-.1,11],[.1,10],[.3,5.5],[.5,6],[.66,9.5],[.84,12],[.96,17],[1.1,19]].map(([t,v])=>[t*F,v])),bo=table([[-.1,-6.5],[.16,-6.5],[.27,-1.5],[.45,-1.5],[.56,-8.5],[.84,-8.5],[.93,-6],[1.1,-5.5]].map(([t,v])=>[t*F,v]));
    /* Stollen: Länge von/bis (Anteil der Schuhlänge), seitlich von/bis in mm */
    const LG=[[.905,.965,5,25],[.80,.868,19,46],[.735,.775,25,52],[.565,.625,21,50],[.125,.185,7,40],[-.02,.075,5,40]].map(([a,b,z0,z1])=>[(a+b)/2*F,(b-a)/2*F,(z0+z1)/2,(z1-z0)/2]);
    const fp=(x,z)=>shoeO(x,9+toeY(x),z);
    const so=(x,y,z)=>{const yy=y-toeY(Math.min(x,1.02*F));let d=smax(shoeO(x,y,z,2.4),yy-hr(x),2.6);if(yy>12)return d;const f=fp(x,z);d=smin(d,smax(f+1.2,Math.max(yy-5,bo(x)-yy),2.6),2.5);const A=Math.abs(z+(x>.5*F?5:0)),tp=.16*(yy+4);
      for(const[c,h,zc,zh]of LG){if(Math.abs(x-c)>h+8)continue;d=smin(d,smax(f+2.2-tp*.6,rb(x,yy,A,[c,-LD/2,zc],[h+tp,LD/2,zh+tp],1.8),1.6),2.2);}
      return smax(d,-rb(x,yy,z+5,[X0,-16,0],[37,9.5,19.5],3),1.5);};
    out.sole=mesh(so,[-38,-LD-3,-66],[F+36,26,66],2,(x,y,z)=>{const yy=y-toeY(x),k=yy<-8.7?.83:yy<0?.88:.90;return[k*.975,k,k*1.02];},'stollen'+Math.round(F*2));}else out.sole=mesh((x,y,z)=>smax(shoeO(x,y,z,.9),y-(4.6+4*sm(.24*F,.17*F,x)),2),[-36,-4,-64],[F+34,14,64],2.4,WHITE,'sohle'+Math.round(F*2));
  {const q=[1,3].flatMap(i=>fing[i].slice(0,4).map(p=>W(...p)));out.hand2=mesh(handB,[0,1,2].map(i=>Math.min(...q.map(p=>p[i]))-24),[0,1,2].map(i=>Math.max(...q.map(p=>p[i]))+24),1.5,handC);}
  out.soleY=(x,z)=>{for(let y=-6;y<16;y+=.25)if(shoeO(x,y,z,.9)<0)return y;return 6;};
  out.shoeTop=(x,z)=>{for(let y=112;y>4;y-=.5)if(shoe(x,y,z)<0){let a=y,b=y+.5;for(let i=0;i<5;i++){const m=(a+b)/2;if(shoe(x,m,z)<0)a=m;else b=m;}return a;}return null;};
  out.shoeN=(x,y,z)=>{const e=1.6,n=[shoe(x+e,y,z)-shoe(x-e,y,z),shoe(x,y+e,z)-shoe(x,y-e,z),shoe(x,y,z+e)-shoe(x,y,z-e)],l=Math.hypot(...n)||1;return n.map(v=>v/l);};
  out.shoeSurf=(x,y,s)=>{for(let z=62;z>0;z-=.5)if(shoe(x,y,s*z)<0){let a=z,b=z+.5;for(let i=0;i<5;i++){const m=(a+b)/2;if(shoe(x,y,s*m)<0)a=m;else b=m;}return s*a;}return s*30;};
  out.limb={th2,shk};out.pts={sh,el,wr,chest,hip};
  return out;
}
const out_s=1;
