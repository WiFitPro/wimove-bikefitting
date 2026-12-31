import re
def mk(p):
    st={'s':open(p).read()}
    def R(a,b,n=1):
        assert st['s'].count(a)==n,(p,st['s'].count(a),a[:100]);st['s']=st['s'].replace(a,b)
    return R,(lambda:open(p,'w').write(st['s'])),(lambda:st['s'])
R,W,_=mk('rider.js')
R("export function buildRider(D){\n  const h=D.h,","""/* D ist auf Normgröße umgerechnet (Körpergröße 1825 mm); D.k = tatsächliche Größe / Normgröße, Rad und Sattel haben echte Maße */
export function buildRider(D){
  const kS=D.k||1,ZL=99/kS,ZH=206/kS,fem=!!D.fem,GF=fem?.94:1;
  const h=D.h,""")
R("sh=H(D.sh,163), el=H(D.elbow,207), wr=[D.hand[0]-55,D.hand[1]+16.5,208]","sh=H(D.sh,fem?151:163), el=H(D.elbow,207+(ZH-206)*.6-(fem?5:0)), wr=[D.hand[0]-55,D.hand[1]+16.5,ZH+2], dX=HV[0]+184,dY=HV[1]-805.7")
for a in ["],h),\n    TB=scale(","],h),\n    TW=scale("]: R(a,a.replace("],h)","],h*GF)"))
R("[1.05,.034]],h);","[1.05,.034]].map(([t,v])=>[t,fem?v*(1-.09*sm(.25,.75,t)-.05*Math.exp(-(((t-.3)/.14)**2))):v]),h);")
t=_();seg=t[t.index("  const upA=limb("):t.index("  const delt=")];R(seg,seg.replace("],h)","],h*GF*(fem?.95:1))"))
t=_();seg=t[t.index("  const th2=limb("):t.index("  const bis=")];R(seg,seg.replace("],h)","],h*GF)").replace("sk=1.16*h","sk=1.16*h*GF"))
R("(n[0]-.3)*neck.L+n[1]*.22)-60*","(n[0]-.3)*neck.L+n[1]*.22-24-krG(neck(x,y,z))-220*sm(104,165,a))-60*")   # Kragenschnitt wirkt weit außen nicht (gestreckter Arm); Saum bleibt
R("const delt=ell([sh[0]-4,sh[1]+6,sh[2]+8],[56,54,46])","const delt=ell([sh[0]-4,sh[1]+6,sh[2]+8],fem?[49,47,40]:[56,54,46])")
R("const rump=(x,y,z)=>{const a=","const rump=(x0,y0,z)=>{const x=x0-dX,y=y0-dY,a=")
R("if(y<990&&y>800&&x<-60)d=smax(d,rump(x,y,z)-40*sm(870,820,y),24);","if(y-dY<1012&&y-dY>800&&x-dX<-60)d=smax(d,rump(x,y,z)-40*sm(870,820,y-dY),24);")
R("if(x<-60&&y<990)d=smax(d,rump(x,y,z)-1.6,24);","if(x-dX<-60&&y-dY<1012)d=smax(d,rump(x,y,z)-1.6,24);")
R("pec=cone([sh[0]+6,sh[1]-38,48],[sh[0]+8,sh[1]-20,128],42,40)","pec=fem?cone([sh[0]-14,sh[1]-30,60],[sh[0]-4,sh[1]-14,126],24,32):cone([sh[0]+6,sh[1]-38,48],[sh[0]+8,sh[1]-20,128],42,40)")
R("d=smin(d,pec(x,y,a),72);","d=smin(d,pec(x,y,a),72);if(fem)d=smin(d,bust(x,y,a),64);")
R("  const olec=sphere(","  const bust=(()=>{const t=torso.u,n=torso.n,c=add(add(hip,mul(t,torso.L*.7)),mul(n,64));const o=add(add(hip,mul(t,torso.L*.93)),mul(n,34)),e=ell([c[0],c[1],64],[60,60,54]),f=cone([o[0],o[1],70],[c[0]+n[0]*4,c[1]+n[1]*4,65],30,50);return(x,y,a)=>smin(e(x,y,a),f(x,y,a),30);})();/* Brust läuft von oben flach an, keine zweite Wölbung darüber */\n  const olec=sphere(")
R("const E=[300,1277,0],ph=-6.5*Math.PI/180","const hLg=Math.max(1,132/Math.hypot(D.head[0]-chest[0],D.head[1]-chest[1])),E=[chest[0]+(D.head[0]-chest[0])*hLg,chest[1]+(D.head[1]-chest[1])*hLg,0],ph=D.head[2]")
R("Z0=206,hd=D.hand","Z0=ZH,hd=D.hand")
R("out.jersey=mesh(jersey,[-330,690,-290],[370,1290,290],4.6","""const bx=(P,m)=>[[0,1].map(i=>Math.min(...P.map(p=>p[i]))-m),[0,1].map(i=>Math.max(...P.map(p=>p[i]))+m)],on=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],sE=on(sh,el,.82),zJ=Math.max(el[2],sh[2]+30)+83,bJ=bx([[hip[0]-70,hip[1]-46],[chest[0]+70,chest[1]+50],[sh[0]+84,sh[1]+40],[hip[0]+120,hip[1]+60],[sE[0]+8,sE[1]]],74);
  out.jersey=mesh(jersey,[...bJ[0],-zJ],[...bJ[1],zJ],4.6""")
R("mesh(armS,s>0?[240,670,140]:[240,670,-260],s>0?[580,960,260]:[580,960,-140],3.4,armCol)","mesh(armS,[...bA[0],s>0?zA[0]:-zA[1]],[...bA[1],s>0?zA[1]:-zA[0]],3.4,armCol)")
R("  for(const s of [1,-1]) out[s>0?'armR'","  const bA=bx([on(sh,el,.7),el,on(el,wr,.87)],50),zA=[Math.min(sh[2],el[2],wr[2])-50,Math.max(sh[2],el[2],wr[2])+52];\n  for(const s of [1,-1]) out[s>0?'armR'")
R("mesh(handS,[430,590,140],[720,840,268],1.8","mesh(handS,[Math.min(hd[0]-100,on(el,wr,.76)[0]-44),hd[1]-70,ZH-66],[hd[0]+82,Math.max(hd[1]+66,on(el,wr,.76)[1]+48),ZH+60],1.8")
R("mesh(headS,[150,1080,-95],[465,1412,95],2.4","mesh(headS,[Math.min(E[0]-140,chest[0]-80),Math.min(E[1]-150,chest[1]-90),-95],[E[0]+160,E[1]+132,95],2.4")
t=_();i=t.index("  const hairS=");seg=t[i:t.index("  /* ---------- Helm",i)]
new=seg.replace("const hairS=(x,y,z)=>{const q=L(x,y),X=q[0],Y=q[1],a=Math.abs(z);const d=hairQ(X,Y,z);","const tail=(()=>{const P=[[-70,22,0,17],[-92,20,0,21],[-112,4,0,27],[-124,-24,0,28],[-128,-58,2,23],[-120,-92,4,13],[-112,-112,5,4]],c=P.slice(1).map((p,i)=>cone(P[i],p,P[i][3],p[3]));return(X,Y,z)=>{let d=1e9;for(const q of c)d=smin(d,q(X,Y,z*.92),14);return d-1.3*Math.sin(z*.7+Y*.06)*Math.sin(X*.3-Y*.05);};})();\n  const hairS=(X,Y,z)=>{const a=Math.abs(z);const d=hairQ(X,Y,z);")
new=new.replace("return smax(Math.max(d,-er),cut,5);};","const r=smax(Math.max(d,-er),cut,5);return fem?Math.min(r,Math.max(tail(X,Y,z),X+66)):r;};")
new=new.replace("out.hair=mesh(hairS,[165,1200,-92],[450,1440,92],3.4,(x,y,z)=>{const q=L(x,y);","out.hair=mesh(hairS,[fem?-165:-90,fem?-124:-80,-92],[112,132,92],3.4,(x,y,z)=>{const q=[x,y];")
new=new.replace("return[k,k,k];});","return[k,k,k];},'haar'+fem);")
assert "'haar'+fem" in new and "tail(X,Y,z)" in new and "const q=[x,y]" in new;R(seg,new)
R("const helm=(x,y,z)=>{const q=L(x,y),X=q[0],Y=q[1],","const helm=(X,Y,z)=>{const ")
R("  const wc=M(20,95,0);\n","")
R("mesh(helm,[wc[0]-165,wc[1]-125,-99],[wc[0]+165,wc[1]+125,99],1.6,(x,y,z)=>{const q=L(x,y),X=q[0],Y=q[1],","mesh(helm,[-128,-8,-99],[168,178,99],1.6,(X,Y,z)=>{const ")
R("const k=(1-.7*sm(-1.5,-9.5,o))*(1-.6*sm(5,.6,h));return[k,k,k];});","const k=(1-.7*sm(-1.5,-9.5,o))*(1-.6*sm(5,.6,h));return[k,k,k];},'helm');")
R("out.legSkin=mesh(skinL,[-60,140,-82],[250,690,82],3.4,legCol);","const bL=bx([on(h0,K,.76),K,on(K,An,.68)],92);out.legSkin=mesh(skinL,[...bL[0],-82],[...bL[1],82],3.4,legCol);")
R("const SX=D.g.seat[0],SY=D.g.seat[1],satW=","const SX=D.seat[0],SY=D.seat[1],satW=")
R("const satS=(x,y,a)=>smax(smax(a-satW(x)+2,y-(SY-7),14),Math.max(x-SX-130,SX-112-x),10);","const satS=(x0,y0,a0)=>{const x=x0*kS,y=y0*kS,a=a0*kS;return smax(smax(a-satW(x)+2,y-(SY-7),14),Math.max(x-SX-130,SX-112-x),10)/kS;};")
t=_();R(t,t.replace("as-99","as-ZL").replace("a-99","a-ZL").replace("Math.abs(z)-99","Math.abs(z)-ZL").replace("shorts(x,y,z+99)","shorts(x,y,z+ZL)"))
R("mesh(shorts,[-330,470,-186],[210,1040,186],5.2","mesh(shorts,[Math.min(hip[0]-146,on(h0,K,.85)[0]-90),Math.min(hip[1]-150,on(h0,K,.85)[1]-100),-ZL-87],[Math.max(hip[0]+210,on(h0,K,.85)[0]+100),Math.max(hip[1]+234,on(h0,K,.85)[1]+100),ZL+87],5.2")
R("b*fS+192.3,-a*fS+b*fC-22.5]","b*fS+D.x0,-a*fS+b*fC-22.5/kS]")
R("[-34,-2,-62],[302,116,62],2.1","[-34,-2,-62],[F+32,116,62],2.1");R("[-36,-4,-64],[304,14,64],2.4,WHITE)","[-36,-4,-64],[F+34,14,64],2.4,WHITE,'sohle'+Math.round(F*2))")
R("k=1-.3*sm(yc(x)-5,yc(x)-.5,y);return[k,k*1.005,k*1.02];});","k=1-.3*sm(yc(x)-5,yc(x)-.5,y);return[k,k*1.005,k*1.02];},'schuh'+Math.round(F*2));")
R("cl=21*sm(862,752,y)","cl=10*sm(862,752,y)")   # Gesäßfalte dezenter
R("inT=(1-sm(top-.012,top+.008,t))*sm(.035,.075,t)","inT=(1-sm(top-.012,top+.008,t))*sm(.05,.235,t)")   # Taschen laufen nach unten flach aus, keine Beule über dem Saum
R("[880,-249.5],[900,-238],[960,-216]]","[880,-250],[900,-238],[920,-224.5],[940,-210],[960,-193],[985,-168],[1010,-141]]")   # Rücken läuft ohne Beule in das Gesäß
R("clamp(y,600,960)","clamp(y,600,1010)");R("-60*sm(885,960,y)","-60*sm(935,1012,y)")
R("return 5.5*inT*side*seam;","return 3.8*inT*side*seam;")
# --- glatter Übergang Trikot → Hose: Trikot läuft unten flach auf die Hosenoberfläche aus, ohne Bund, Wulst und Schatten
R("tr=c2>40?c2:smax(trunk(x,y,z)-1.6+(6+fr*110)*sm(.14+fr*.95,.24+fr*.62,tl[0]),c2,3);","tr=flach?trunk(x,y,z)-1.6:c2>40?c2:smax(trunk(x,y,z)-1.6+(6+fr*110)*sm(.14+fr*.95,.24+fr*.62,tl[0]),c2,3);")
R("const shorts=(x,y,z)=>{","const shorts=(x,y,z,flach)=>{")
R("smax(-g+cloth(x,y,z),c,15);};","smax(-g+cloth(x,y,z),c,15);};\n  const saum=(x,y,z)=>{const l=torso.loc(x,y,z);if(l[0]>.5||Math.abs(z)>200||x>hip[0]+345)return 1e3;return(l[0]-(.028+.055*sm(-118,-10,l[1])+.165*sm(-45,75,l[1])))*torso.L;};/* Höhe über dem Trikotsaum */\n  const jerseyG=(x,y,z)=>{const e=saum(x,y,z);if(e>165)return jersey(x,y,z);if(e<-34)return Math.max(-e-14,shorts(x,y,z,1)-3);const w=1-sm(0,160,e),b=cloth(x,y,z),h=b>60?b:shorts(x,y,z,1)-3;return Math.max(b+(h-b)*w-1.5*sm(31,25,e),-e-14,e<120?trunk(x,y,z)-30:-1e3);};/* Bund 28 mm, leicht aufgesetzt; 14 mm Zugabe, die Kante schneidet der Shader glatt ab */")
R("return smin(d,arm(x,y,z),30);};","return smin(d,arm(x,y,z),30);};")
t=_();i0=t.index("  out.jersey=mesh(jersey,");i1=t.index("  /* ---------- Arme (Haut)");blk=t[i0:i1];R(blk,"")
blk=blk.replace("out.jersey=mesh(jersey,","out.jersey=mesh(jerseyG,").replace("const e=-c;let k=1-.26*(1-sm(10,18,e));","const e=-c,am=l[0]>.5||a>200||x>hip[0]+345?1:0;let k=1-.26*(1-sm(10,18,e))*am;");assert "*am;" in blk
R("  out.shortsW=","  out.jerseyF=jerseyG;\n"+blk+"  out.shortsW=")
R("out.shortsF=(x,y,z)=>shorts(x,y,z+ZL);","out.shortsF=(x,y,z)=>shorts(x,y,z+ZL);out.saum=saum;out.jerseyW=(x,y,z)=>{const e=saum(x,y,z);return e>200?0:out.shortsW(x,y,z)*(1-sm(60,160,e));};")
# --- Konturen am Trikot: Körperform (Schulterblätter, Rückenrinne, Latissimus, Brust), Kragen, Nähte
R("  const cloth=(x,y,z)=>{const a=Math.abs(z);const b=smin(","""  const gs=(v,m,w)=>Math.exp(-(((v-m)/w)**2)),krG=q=>300*sm(-16,115,q)+3*Math.max(0,q-90);/* Kragenschnitt nur am Hals */
  const kontur=(x,y,z)=>{const a=Math.abs(z),l=torso.loc(x,y,z),t=l[0],o=l[1];if(t<.1||t>1.05)return 0;const nb=Math.max(1-sm(.08,.32,upA.loc(x,y,a)[0]),sm(12,60,upA(x,y,a)));const r=sm(6,-34,o),v=sm(6,40,o);let h=0;
    if(r>0){const m=a-(58+70*(.80-t));/* Schulterblatt: innen steile, außen weiche Kante */
      h+=r*(9*gs(t,.78,.095)*(m<0?gs(m,0,17):gs(m,0,40))-5.5*gs(a,0,14)*sm(.24,.4,t)*(1-sm(.86,.97,t))+3.4*gs(a,34,17)*sm(.24,.36,t)*(1-sm(.55,.72,t))+5*gs(a,112-60*(.62-t),24)*gs(t,.58,.13));}
    if(v>0)h+=v*(fem?0:1)*(5*gs(t,.76,.075)*gs(a,62,36)-3.6*gs(t,.645,.04)*gs(a,60,46)-1.6*gs(a,0,12)*sm(.4,.55,t)*(1-sm(.8,.9,t))+1.8*gs(t,.42,.12)*gs(a,0,60));
    return h*.75*nb*sm(.1,.2,t)*sm(1.05,.98,t);};
  const hals=(x,y,z)=>{const a=Math.abs(z);return smin(smin(neck(x,y,z),scm(x,y,a)-1.5,11),trap(x,y,a)+2,40);};/* Haut am Hals: daran liegt der Kragen an */
  /* Seitennaht und Kragenkante als Abstände, dazu die Höhe am Rumpf (0 = Taschenoberkante) */
  const krag=(x,y,z)=>{const n=neck.loc(x,y,z);return krG(neck(x,y,z))-((n[0]-.3)*neck.L+n[1]*.22);};
  out.naht=(x,y,z)=>{const a=Math.abs(z),l=torso.loc(x,y,z),s0=l[1]+4;return[s0,a>105?60:Math.min(60,krag(x,y,z)),(l[0]-.262)*torso.L];};
  const cloth=(x,y,z)=>{const a=Math.abs(z);const b=smin(""")
R("if(b>40)return b-5;return b-5-4.5*","if(b>40)return b-5;const kr=a<105?krag(x,y,z):999;if(kr<130){const rv=sm(-45,25,torso.loc(x,y,z)[1]),w=sm(130-50*rv,0,kr)*sm(104,66,a),q=smin(hals(x,y,z),body(x,y,z)+7*(1-rv),8+26*rv*sm(6,60,kr))-1.8-2*rv*sm(6,60,kr);return(b-5-kontur(x,y,z))*(1-w)+q*w;}return b-5-kontur(x,y,z)-4.5*")
t=_();i=t.index("if(o>10&&t<.3){const top=.262;");j=t.index("return[k,k,k];",i);R(t[i:j],"if(o>10&&t<.27&&a<130)k-=.10*sm(.262,.255,t)*sm(.225,.262,t);k=Math.min(1.05,k*(1+clamp(kontur(x,y,z)*.021,-.13,.07)));\n    ")   # Linien zeichnet der Shader
# --- Athletische Muskelkonturen an Armen, Beinen, Gesäß und Hals; Gesäß umschließt den Sattel
R("  const delt=ell(","""  /* Muskelrelief: weiche Linien (Vertiefungen < 0, Muskelbäuche > 0) auf der abgewickelten Gliedmaße, Lage als [Längsanteil, Winkel in Grad: 0 vorn, 90 außen, 180 hinten] */
  const MF=fem?.6:.95,relief=(L,R0,T0)=>{const T=T0.map(([amp,w,P])=>{const c=P.reduce((s,p)=>s+p[1],0)/P.length;return{amp:amp*MF*(amp<0?.82:1),w:w*(amp<0?1.35:1.1),c,P:P.map(p=>[p[0]*L,p[1]*Math.PI/180*R0])};});
    return l=>{const X=l[0]*L,g0=Math.atan2(l[2],l[1])*180/Math.PI;let r=0,v=0;for(const q of T){let g=g0;while(g-q.c>180)g-=360;while(g-q.c<-180)g+=360;const Y=g*Math.PI/180*R0;let m=1e9;if(q.P.length===1)m=(X-q.P[0][0])**2+(Y-q.P[0][1])**2;else for(let i=1;i<q.P.length;i++){const a=q.P[i-1],b=q.P[i],dx=b[0]-a[0],dy=b[1]-a[1],k=clamp(((X-a[0])*dx+(Y-a[1])*dy)/(dx*dx+dy*dy),0,1);m=Math.min(m,(X-a[0]-dx*k)**2+(Y-a[1]-dy*k)**2);}
      if(m<9*q.w*q.w){const e=q.amp*Math.exp(-m/(q.w*q.w));if(e<0)v=Math.min(v,e);else r+=e;}}return r+v;};};/* Vertiefungen überlagern sich nicht zu Löchern */
  const rO=relief(upA.L,46,[[-3,12,[[.1,22],[.28,52],[.44,84]]],[-3,12,[[.1,168],[.28,128],[.44,92]]],[-2.8,9,[[.46,84],[.72,72],[.95,58]]],[-2.4,10,[[.4,-80],[.92,-62]]],[3.2,24,[[.55,0]]],[3.4,20,[[.34,138],[.55,130]]],[-2.4,13,[[.66,172],[.84,176]]],[2,16,[[.5,-140]]]]),
    rF=relief(foA.L,37,[[3.2,13,[[.03,62],[.2,48],[.34,34]]],[-2.6,10,[[.04,92],[.2,80],[.4,62],[.62,48]]],[2.2,12,[[.16,108],[.34,100]]],[-2.2,10,[[.08,134],[.3,126],[.6,112],[.8,104]]],[-1.8,10,[[.06,176],[.4,166],[.85,150]]],[2.4,16,[[.16,-60],[.32,-50]]],[-1.6,8,[[.2,-8],[.5,4],[.82,8]]]]);
  const armR=(x,y,a)=>{const u=upA.loc(x,y,a),f=foA.loc(x,y,a);return .75*rO(u)*sm(1.02,.9,u[0])+.45*rF(f)*sm(-.02,.07,f[0])*sm(.77,.62,f[0]);};
  const delt=ell(""")
R("d=smin(d,olec(x,y,a),26);return d;};","d=smin(d,olec(x,y,a),26);return d>26?d:d-armR(x,y,a)*sm(26,9,d);};")
R("return skinC(.35*e);};","const m=1+clamp(armR(x,y,Math.abs(z))*.03,-.11,.04);return skinC(.35*e).map(v=>v*m);};")
R("  const legF=(x,y,z)=>{let d=smin(th2(x,y,z),shk(x,y,z),18);","""  const rT=relief(th2.L,76,[[3.4,24,[[.32,0],[.7,0]]],[-3.6,11,[[.26,42],[.55,38],[.84,28]]],[-3.4,11,[[.46,-36],[.7,-34],[.86,-26]]],[4.2,30,[[.5,66]]],[3.6,20,[[.84,-46]]],[-4.2,12,[[.24,104],[.55,106],[.9,116]]],[3,20,[[.42,142],[.66,142]]],[-3,10,[[.5,180],[.92,180]]],[-2.8,14,[[.14,-46],[.5,-80],[.92,-112]]]]),
    rS=relief(shk.L,46,[[2,18,[[.1,34],[.3,30],[.5,24]]],[-2.6,7,[[.08,58],[.35,54],[.62,44]]],[-2.8,8,[[.12,94],[.4,98],[.68,104]]],[-4,9,[[.36,106],[.45,128],[.47,152],[.4,176]]],[-4.4,9,[[.41,184],[.52,208],[.52,232],[.42,256]]],[-3.8,8,[[.08,180],[.4,180]]],[3.6,20,[[.27,146]]],[4.2,22,[[.29,-146]]],[2,14,[[.58,122],[.62,-122]]]]);
  const legR=(x,y,z)=>{const t=th2.loc(x,y,z),q=shk.loc(x,y,z);return isTh(x,y,z)?rT(t)*sm(.99,.88,t[0])*sm(.02,.16,t[0]):rS(q)*sm(.02,.12,q[0]);};
  const legF=(x,y,z)=>{const d=legF0(x,y,z);return d>26?d:d-legR(x,y,z)*sm(26,9,d);};
  const legF0=(x,y,z)=>{let d=smin(th2(x,y,z),shk(x,y,z),18);""")
R("k=1-.04*Math.exp(-(((e-7)/6)**2));","k=(1-.04*Math.exp(-(((e-7)/6)**2)))*(1+clamp(legR(x,y,z)*.03,-.11,.04));")
# Gesäß: untere Gesäßfalte, volle Backen, Mulde am Rollhügel; Sattel drückt sich ein
R("  const shorts=(x,y,z,flach)=>{","""  const falte=table([[0,6],[15,2],[40,-6],[70,-15],[100,-16],[122,-15],[145,0],[165,36],[180,70]]);
  const poR=(x,y,z)=>{const a=Math.abs(z),X=x-hip[0],h=sm(-14,-64,X);let r=0;if(h>0&&y<hip[1]+140){const v=y-(SY/kS+falte(Math.min(a,180))),k=1-.55*sm(138,176,a);r+=h*k*(4*Math.exp(-(((v-34)/30)**2))*sm(4,40,a)-1.2*sm(60,95,a)*Math.exp(-(((v+6)/18)**2)));}
    r-=4.5*Math.exp(-(((X+26)/30)**2)-(((y-hip[1]-8)/36)**2))*sm(118,150,a);return r*(fem?.8:1);};
  const shorts=(x,y,z,flach)=>{""")
R("if(t<.5)d=smax(d,-satS(x,y,a),15);return d;};","if(d<40&&t<.4){d-=poR(x,y,z)*sm(38,14,d)*sm(.4,.3,t);d=smax(d,(SY/kS+falte(Math.min(a,180))-y)*.8-70*sm(58,112,a)-90*sm(SX-92,SX-40,x*kS),18);}if(t<.5)d=smax(d,-satS(x,y,a),9);return d;};")
R("smax(smax(a-satW(x)+2,y-(SY-7),14),Math.max(x-SX-130,SX-112-x),10)","smax(smax(a-satW(Math.max(x,SX-100))+9,y-(SY-10),16),x-SX-130,9)")
R("k-=.26*Math.exp(-(((l[1]-6)/5)**2));return[k,k,k];});","k-=.26*Math.exp(-(((l[1]-6)/5)**2));k*=1+clamp((poR(x,y,z)+(t>.1?legR(x,y,a-ZL):0))*.024,-.12,.05);return[k,k,k];});")
# Hals: Kopfnicker klarer
R("    if(X>60)d-=mouth(Y,a);","    d+=(fem?.5:1.1)*Math.exp(-(((X-74)/20)**2)-(((Y+50+(74-X)*.35)/11)**2))*sm(24,42,a);/* Wange */\n    if(X>60)d-=mouth(Y,a);")
R("for(const m of meta)p=smin(p,m(x,y,z),13);","for(const m of meta)p=smin(p,m(x,y,z),14);")   # Handrücken weich gespannt
R("n=smin(n,scm(x,y,a),16);","n=smin(n,scm(x,y,a)-1.5,11);")
t=_();n=t.count("(n[0]-.3)*neck.L");print('Kragen',n);R(t,t.replace("(n[0]-.3)*neck.L","(n[0]-KH)*neck.L").replace("  const armpit=","  const KH=fem?.1:.17;/* Kragenhöhe am Hals */\n  const armpit="))
R("  const headS=(x,y,z)=>","  out.headF=headF;\n  const headS=(x,y,z)=>")
# --- Haare: Strähnen statt Karomuster, Zopf mit Haargummi, der nach hinten fällt und auf dem Rücken aufliegt
t=_();i=t.index("  const tail=(()=>");j=t.index("  const hairS=",i);R(t[i:j],"""  const G2=(P,q)=>P.reduce((b,p,i)=>{if(!i)return b;const a=P[i-1],dx=p[0]-a[0],dy=p[1]-a[1],l=dx*dx+dy*dy,k=clamp(((q[0]-a[0])*dx+(q[1]-a[1])*dy)/l,0,1),X=a[0]+dx*k,Y=a[1]+dy*k,z=q[2],D=(q[0]-X)**2+(q[1]-Y)**2+z*z;return D<b.D?{D,s:(i-1+k)/(P.length-1),n:((q[0]-X)*-dy+(q[1]-Y)*dx)/Math.sqrt(l),z}:b;},{D:1e18});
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
""")
t=_();a="-1.2*Math.sin(z*.55+Y*.12)*Math.sin(X*.18+Y*.32)";assert t.count(a)==1;R(a,"-.8*straehn(X,Y,z)")
R("Math.min(r,Math.max(tail(X,Y,z),X+66))","Math.min(r,X>-60?1e3:zopf(X,Y,z).d)")
t=_();i=t.index("  out.hair=mesh(hairS,");j=t.index("\n",i);R(t[i:j],"""  const zb=fem?[Math.min(...zP.map(p=>p[0]))-26,Math.min(...zP.map(p=>p[1]))-26,Math.max(...zP.map(p=>p[1]))+26]:null;
  out.hair=mesh(hairS,[fem?Math.min(-90,zb[0]):-90,fem?Math.min(-80,zb[1]):-80,-92],[112,Math.max(132,fem?zb[2]:0),92],fem?2.3:2.6,(X,Y,z)=>{const q=fem&&X<-60?zopf(X,Y,z):null;const k=q&&q.d<hairQ(X,Y,z)?q.k:.88+.2*straehn(X,Y,z);return[k,k,k];},'haar'+fem);""")
# --- Gesicht der Frau: Mund und Kinn weiter hinten, Nase kleiner, schmalerer Kiefer, kein Bartschatten
R("[34,111],[60,108]],-122,60),fW=","[34,111],[60,108]].map(([y,v])=>[y,fem?v-4.5*sm(-30,-62,y)-2.5*sm(-72,-98,y):v]),-122,60),fW=")
R("[30,69],[60,66]],-122,60)","[30,69],[60,66]].map(([y,v])=>[y,fem?v*(1-.045*sm(10,-40,y)-.17*sm(-35,-112,y)):v]),-122,60)")
R("smax(d,(-109+(95-X)*.5-Y)*.88,16)","smax(d,((fem?-111:-109)+(95-X)*.5-Y)*.88,16)")
R("[18,108],[30,103]],-46,30),nW=","[18,108],[30,103]].map(([y,v])=>[fem?y+1.5:y,v>109?109+(v-109)*(fem?.76:.85):v]),-46,30),nW=")
R("[12,3.4],[30,5]],-46,30),nS=","[12,3.4],[30,5]].map(([y,v])=>[y,v*(fem?.86:.92)]),-46,30),nS=")
R("al=ell([121.5,-34.5,11],[9.5,6.2,4.8]),ntr=ell([125.5,-42.5,6.2],[5.4,3.6,2.4])","al=fem?ell([116.5,-33.5,9.4],[8,5.4,4.2]):ell([118.8,-34,10.2],[8.8,5.8,4.5]),ntr=fem?ell([119.5,-40.8,5.4],[4.5,3.1,2.1]):ell([122.2,-41.8,5.8],[4.9,3.4,2.3])")
R("const st=sm(-20,-62,q[1])","const st=fem?0:sm(-20,-62,q[1])")
R("(-22-Y>0?(-22-Y)**2*.05:0)","(-20-Y>0?(-20-Y)**2*.02:0)")
R("Math.max(0,8-Y)*.12)*(Y<16?1:0),7);","Math.max(0,8-Y)*.12)*(Y<16?1:0),Y<-6?7+9*sm(-6,-26,Y):7);")   # Wange läuft unter der Brille flach weiter, keine Wulst
R("if(X>55&&Y>-60&&Y<62)","if(X>55&&Y>-78&&Y<62)")
# Mund der Frau schmaler, Lippen etwas voller
R("const mouth=(Y,a)=>{const y=Y-MY(a),","const mouth=(Y,a0)=>{const a=fem?a0*1.2:a0,y=(Y-MY(a))/(fem?1.12:1),")
R("const lipM=(Y,a)=>{const y=Y-MY(a),","const lipM=(Y,a0)=>{const a=fem?a0*1.2:a0,y=(Y-MY(a))/(fem?1.12:1),")
R("return 1.45*u*G1(y-4.2,3.4)+1.75*u*G1(y+5,4)","return (fem?1.9:1.45)*u*G1(y-4.2,3.4)+(fem?2.3:1.75)*u*G1(y+5,4)")
# --- Gesäß plastischer: zwei runde Backen mit weicher Mulde dazwischen, seitlich stärker gerundet
R("const glute=ell([hip[0]-24,hip[1]-12,62],[80,84,78])","const glute=ell([hip[0]-28,hip[1]-14,66],[fem?92:88,86,80])")
R("bk=5*sm(850,770,y)*Math.exp(-(((a-66)/36)**2))","bk=(fem?12:10)*sm(900,790,y)*(1-.7*sm(765,712,y))*Math.exp(-(((a-68)/43)**2))")
t=_();assert t.count("u=Math.min(a,150)/178")==1 and t.count("g=165/178*u/q")==1;R(t,t.replace("u=Math.min(a,150)/178","u=Math.min(a,150)/170").replace("g=165/178*u/q","g=165/170*u/q"))
R("-60*sm(935,1012,y)","-60*sm(935,1012,y)-110*sm(-128,-62,x)")   # Übergang zur Flanke weich ausblenden (sonst rauer Streifen an der Tasche)
R("return 3.8*inT*side*seam;","return 3.8*inT*side*seam*sm(10,46,o);")   # Tasche läuft seitlich weich aus
t=_();a="if(o>10&&t<.27&&a<130)k-=.10*";assert t.count(a)==1;R(a,"if(o>10&&t<.27&&a<130)k-=.10*sm(10,46,o)*sm(130,118,a)*")
# --- hinterer Oberschenkel voller, Gesäß unten runder (kein spitzer Übergang am Sattel)
R("[-.16,.012],[0,.034],[.14,.0465],[.3,.0452],[.48,.0418],[.66,.0352]","[-.16,.018],[0,.046],[.14,.0575],[.3,.0545],[.48,.0475],[.66,.0372]")
R("[[600,-262],[690,-262],[705,-267],[720,-276],[740,-285],[760,-290.5],[780,-291.5],[800,-288.5],[820,-282]","[[600,-205],[660,-228],[690,-243],[705,-252],[720,-261.5],[740,-273.5],[760,-282.5],[780,-287],[800,-286.5],[820,-281.5]")
# --- Hand: weichere Finger, keine Beule am Zeigefingergrundgelenk, Mulde am 5. Mittelhandknochen gefüllt
R("meta=fing.map((f,i)=>cone(W(...mcR[i]),W(...f[0]),12,f[4]*1.2))","meta=fing.map((f,i)=>{const e=W(...f[0]);if(i===0){e[0]-=4;e[1]-=2.6;e[2]-=1.6;}return cone(W(...mcR[i]),e,10.8,f[4]*[1.0,1.06,1.08,1.12][i]);})")
R("cone(W(-42,19,4),W(-14,12,14),13,11)]","cone(W(-42,19,4),W(-14,12,14),13,11),cone(W(-72,17,9),W(-35,-9.5,22),13.5,10.8),cone(W(-60,8,11),W(-40,-7,19),12.5,10.5)]")
R("ra=t=>r*(1.12-.12*sm(0,.3,t)-.15*sm(.35,1,t))","ra=t=>r*(1.12-.05*sm(0,.4,t)-.17*sm(.5,1,t))")
R("f=smin(f,g(x,y,z),3.6)","f=smin(f,g(x,y,z),5.5)")
R("let d=smin(p,f,10);","let d=smin(p,f,13);")
# --- Mittelhand flach auf dem Griff: Daumenballen, Daumenfalte und Übergänge schlanker
R("ell(W(-32,18,-11),[28,16,15])","ell(W(-33,14.5,-11),[28,12,14])")
R("ell(W(-46,11.5,13),[24,13,13])","ell(W(-46,9.5,13),[24,11.5,13])")
R("cone(W(-44,18,-11),W(-20,15,-27),12.5,11)","cone(W(-44,14.5,-11),W(-20,11.5,-26),11,10)")
R("cone(W(-20,15,-27),W(7,-1.5,-26.5),10.6,9.3)","cone(W(-20,11.5,-26),W(7,-1.5,-26.5),10,9.3)")
R("cone(W(-40,22,-4),W(-12,18,-3),12,13),cone(W(-8,12,-21),W(6,13,18),10.5,9.5),cone(W(-32,21,-16),W(-8,18,14),11.5,11)","cone(W(-40,18.5,-4),W(-12,13.5,-3),10.5,10.5),cone(W(-8,8.5,-21),W(6,10,18),9.5,9),cone(W(-32,16.5,-16),W(-8,13.5,14),10,10)")
R("cone(W(-78,31,-4),W(-34,18,-13),13.5,13)","cone(W(-82,30,-3),W(-34,14.5,-12),12.5,11.5)")
R("p=smin(p,q(x,y,z),14);return p","p=smin(p,q(x,y,z),10);return p") if _().count("p=smin(p,q(x,y,z),14);return p")==1 else None
R("d=smin(d,web(x,y,z),17)","d=smin(d,web(x,y,z),13)")
R("smin(w0,fillT(x,y,z),20),40)","smin(w0,fillT(x,y,z),18),42)")
R("mcR=[[-57,33,1],[-60,26,5],[-63,19,8],[-66,16.5,9]]","mcR=[[-62,31.5,1],[-63,25.5,5],[-65,19.5,8],[-67,16.5,9]]")
# --- Handrücken kürzer, Handgelenk schmal und oval mit Ellenköpfchen, Griffelfortsatz und Sehnen
R("[.62,.0151],[.82,.0127],[1,.0114]]","[.62,.0151],[.82,.0128],[.93,.0121],[1,.0118]]")
R("[.62,.0143],[.82,.0128],[1,.0122]]","[.62,.0143],[.82,.0129],[.93,.0124],[1,.0120]]")
R("[.62,.0156],[.82,.0122],[1,.0112]]","[.62,.0154],[.82,.0114],[.93,.0102],[1,.0100]]")
R("mcR=[[-62,31.5,1],[-63,25.5,5],[-65,19.5,8],[-67,16.5,9]]","mcR=[[-49,24,1],[-52,18,4],[-55,12,6],[-57,6.5,7]]")
R("cone(W(-72,17,9),W(-35,-9.5,22),13.5,10.8),cone(W(-60,8,11),W(-40,-7,19),12.5,10.5)","cone(W(-58,7,8),W(-35,-9.5,22),11.5,10.8),cone(W(-54,3,10),W(-40,-7,19),11,10.5)")
R("cone(W(-82,30,-3),W(-34,14.5,-12),12.5,11.5)","cone(W(-60,18,-3),W(-34,14.5,-12),11.5,11.5)")
R("  const wrist=foA;","""  const hU=foA.u,hN=(()=>{const n=[.6,.8,0];return nrm(sub(n,mul(hU,dot(n,hU))));})(),hP=(t,g,r)=>{const a=g*Math.PI/180;return add(add(add(el,mul(hU,t*foA.L)),mul(hN,Math.cos(a)*r)),[0,0,Math.sin(a)*r]);};
  const ulna=sphere(hP(.915,122,14.3),10.4),styl=cone(hP(.90,8,12.5),hP(.965,8,13.5),9.5,9.5);   // Ellenköpfchen außen, Griffelfortsatz der Speiche oben
  const wrist=(x,y,z)=>{const d=foA(x,y,z);return d>40?d:smin(smin(d,styl(x,y,z),9),ulna(x,y,z),12);};
  const seg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],k=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1);return[(x-a[0]-dx*k)**2+(y-a[1]-dy*k)**2,k];};
  const sO=fing.map((f,i)=>{const o=[10,4,-2,-8][i],p=add(hP(.78,90,0),mul(hN,o*.75)),q=add(hP(1.02,90,0),mul(hN,o)),e=W(...f[0]),N=9;return Array.from({length:N+1},(_,j)=>{const t=j/N,u=1-t;return add(add(mul(p,u*u),mul(q,2*u*t)),mul(e,t*t));});});
  const sD=[[hP(.90,48,21),W(-44,21,-9),W(-14,12,-27)]].map(P=>[cone(P[0],P[1],.1,.1),cone(P[1],P[2],.1,.1)]);
  /* Sehnen: Streckerzüge nur auf dem Handrücken, vom Handgelenk zu den Grundgelenken, Daumenstrecker oben */
  const sehne=(x,y,z)=>{let r=0;const dz=z-ZH;if(dz>4){let v=0;for(const P of sO)for(let i=1;i<P.length;i++){const a=seg(x,y,P[i-1],P[i]);if(a[0]<90){const t=(i-1+a[1])/(P.length-1);v=Math.max(v,.62*sm(.03,.3,t)*sm(1,.86,t)*Math.exp(-a[0]/(14+7*t)));}}r+=v*sm(4,12,dz);}
    for(const[a,b]of sD){const m=Math.max(0,Math.min(a(x,y,z),b(x,y,z)));r+=.75*Math.exp(-m*m/36);}return r;};""")
R("smin(w0,fillT(x,y,z),18),42);return d;};","smin(w0,fillT(x,y,z),14),24);return d>8||t<1?d:d-sehne(x,y,z)*sm(1,1.09,t);};")
# --- Finger einzeln: schlanker zwischen den Gelenken, eigene Spalten bis zur Schwimmhaut
R("ra=t=>r*(1.12-.05*sm(0,.4,t)-.17*sm(.5,1,t))","ra=t=>r*(1.04-.17*sm(.05,.27,t)+.05*Math.exp(-(((t-.47)/.09)**2))-.03*sm(.5,.7,t)+.03*Math.exp(-(((t-.78)/.07)**2))-.05*sm(.85,1,t))")
R("f=smin(f,g(x,y,z),5.5)","f=smin(f,g(x,y,z),1.4)")
R("let d=smin(p,f,13);","let d=smin(p,f,7.5);")
R("[[-22,-4,29.5],[-.5,-18.5,30.5],[10.5,-28,15],[11.5,-29,-1],8.7],[[-36,-12,27],[-17,-25,28.5],[-6.5,-34,15],[-5.5,-35,3],7.9]]","[[-22,-4,29.5],[-1.2,-19,30.5],[9.8,-28.5,15],[10.8,-29.5,-1],8.7],[[-36.5,-12.5,27],[-18.5,-26,28.5],[-8,-35,15],[-7,-36,3],8]]")
R("[hd[0]+82,Math.max(hd[1]+66,on(el,wr,.76)[1]+48),ZH+60],1.8","[hd[0]+82,Math.max(hd[1]+66,on(el,wr,.76)[1]+48),ZH+60],1.5")
# Nachbarfinger als eigenes Netz: saubere Spalten statt Zackenrand (Zeige- und Ringfinger im ersten, Mittel- und Kleinfinger im zweiten)
R("const handF=(x,y,z)=>{","const handF=(x,y,z,o=0)=>{")
R("let f=1e9;for(const g of fg)f=smin(f,g(x,y,z),1.4);","let f=Math.min(fg[o](x,y,z),fg[o+2](x,y,z));")
R("const handS=(x,y,z)=>Math.max(handF(x,y,z)","const handB=(x,y,z)=>{const f=Math.min(fg[1](x,y,z),fg[3](x,y,z));return f>16?f-13:Math.max(handF(x,y,z,1)+.9*sm(4,12,f),f-13);};\n  const handS=(x,y,z)=>Math.max(handF(x,y,z)")
t=_();i=t.index("  out.hand=mesh(");j=t.index("\n",i);l=t[i:j];k=l.index(",1.5,(x,y,z)=>")+5
R(l,"  const handC="+l[k:].rstrip()[:-2]+";\n"+l[:k]+"handC);")
t=_();i=t.index("  out.sole=mesh(");j=t.index("\n",i);R(t[i:j],t[i:j]+"\n  {const q=[1,3].flatMap(i=>fing[i].slice(0,4).map(p=>W(...p)));out.hand2=mesh(handB,[0,1,2].map(i=>Math.min(...q.map(p=>p[i]))-24),[0,1,2].map(i=>Math.max(...q.map(p=>p[i]))+24),1.5,handC);}")
# --- Zeigefingergrundgelenk flacher: Handrücken läuft ohne Kuppe in den Finger
R("[[10,12.5,26.5],[32,-3,29.5]","[[8,8.4,26],[32,-3.6,29.5]")
R("if(i===0){e[0]-=4;e[1]-=2.6;e[2]-=1.6;}","if(i===0){e[0]-=5;e[1]-=.6;e[2]-=1.2;}")
R("cone(W(-8,8.5,-21),W(6,10,18),9.5,9)","cone(W(-8,8.5,-21),W(1,6.6,17),9.5,8.6)")
R("cone(W(-32,16.5,-16),W(-8,13.5,14),10,10)","cone(W(-32,16.5,-16),W(-10,10.5,14),10,9.6)")
R("cone(W(-42,19,4),W(-14,12,14),13,11)","cone(W(-42,16.5,4),W(-15,9.5,14),12.5,10.5)")
# --- Ellenbogen schmal mit kleinem Olecranon statt runder Kugel
R("[.84,.0212],[1,.0185]]","[.84,.0208],[1,.0172]]");R("[.84,.0202],[1,.0188]]","[.84,.0198],[1,.0166]]");R("[.82,.0197],[1,.0195]]","[.82,.0190],[1,.0174]]")
R("scale([[-.04,.0175],[.08,.0182],[.22,.0194]","scale([[-.04,.0165],[.08,.0178],[.22,.0194]")
R("scale([[-.04,.0175],[.08,.0188],[.22,.0192]","scale([[-.04,.0150],[.08,.0168],[.22,.0184]")
R("scale([[-.04,.018],[.08,.0203],[.22,.0220]","scale([[-.04,.0165],[.08,.0186],[.22,.0212]")
R("olec=sphere([el[0]-1,el[1]-2,el[2]],24);","oR=nrm(add(nrm(sub(el,sh)),nrm(sub(el,wr)))),olec=cone(add(el,add(mul(oR,20),mul(nrm(sub(sh,el)),7))),add(el,add(mul(oR,17),mul(nrm(sub(wr,el)),30))),10.5,8);")
R("d=smin(upA(x,y,a),foA(x,y,a),34);d=smin(d,olec(x,y,a),26)","d=smin(upA(x,y,a),foA(x,y,a),20);d=smin(d,olec(x,y,a),15)")
# --- Knie schmaler: Kniescheibe kleiner, Gelenkköpfe enger zusammen
R("[.72,.0340],[.85,.0292],[.95,.0255],[1,.0245]]","[.72,.0332],[.85,.0272],[.95,.0226],[1,.0212]]")
R("scale([[0,.0225],[.08,.0232],[.2,.0258],[.32,.0268]","scale([[0,.0190],[.08,.0203],[.2,.0244],[.32,.0264]")
R("onK(27,1,0),patella=ori(pC,13.5,29,26)","onK(26,1,0),patella=ori(pC,12.5,25,20.5)")
R("add(pC,mul(tu,-17)),19,11)","add(pC,mul(tu,-17)),16,10)")
R("onT(.95,22,-21),30,17)","onT(.94,21,-18),28,14)");R("onT(.94,24,20),38,17)","onT(.93,23,17),36,14)")
R("[sphere(onK(10,-4,-19),23),sphere(onK(10,-4,19),22.5),sphere(onS(30,6,-17),21.5),sphere(onS(30,6,17),21)]","[sphere(onK(10,-4,-17),21),sphere(onK(10,-4,17),20.5),sphere(onS(30,6,-15.5),20),sphere(onS(30,6,15.5),19.5)]")
R("d=smin(d,q(x,y,z),20);d=smin(d,vmo(x,y,z),24);d=smin(d,vl(x,y,z),26)","d=smin(d,q(x,y,z),15);d=smin(d,vmo(x,y,z),22);d=smin(d,vl(x,y,z),24)")
R("ori(onK(54,2,-38),17,34,13),ori(onK(54,2,38),17,34,13)","ori(onK(53,2,-34),16,32,12),ori(onK(53,2,34),16,32,12)")
R("[.88,.0315],[.95,.0245],[1,.0200]]","[.88,.0305],[.95,.0226],[1,.0168]]")   # Knie seitlich gerundet, nur die Kniescheibe steht vor
R("scale([[0,.017],[.08,.0195],[.17,.0195]","scale([[0,.0142],[.08,.0180],[.17,.0190]")
R("[sphere(onK(10,-4,-17),21),sphere(onK(10,-4,17),20.5)","[sphere(onK(6,-4,-17),20),sphere(onK(6,-4,17),19.5)")
# --- Kinn: runder Vorsprung unter der Lippenfurche, Unterkiefer läuft erst flach und steigt dann zum Kieferwinkel an
R("d=smax(d,((fem?-111:-109)+(95-X)*.5-Y)*.88,16);","const kK=X<78?(X>28?(78-X)**2*.0036:9+(28-X)*.36):0;d-=(fem?3.4:-.6)*Math.exp(-(((Y+93)/11)**2)-((a/19)**2))*sm(70,92,X);d=smax(d,((fem?-111.5:-102.8)+(95-X)*.31+kK+2.2*(1-sm(8,26,a))*sm(86,66,X)-Y)*.92,13);")
# --- Oberschenkel außen in einem durchgehenden Bogen, Unterseite des Kinns quer gerundet statt eben
R("vl=cone(onT(.56,26,28),onT(.93,23,17),36,14)","vl=cone(onT(.46,24,20),onT(.93,23,17),32,14)")
R("[4.2,30,[[.5,66]]]","[2,34,[[.42,66]]]")
R("[.18,.0385],[.36,.0405],[.55,.0385],[.72,.0332]","[.18,.0392],[.36,.0400],[.55,.0370],[.72,.0320]")
R("+2.2*(1-sm(8,26,a))*sm(86,66,X)-Y)*.92,13);","-3.5+a*a*(.0085+.004*sm(80,50,X))-Y)*(.92-.10*sm(10,45,a)),17);")
# --- Oberschenkel vorn: ein flacher langer Bogen (Rectus femoris), keine dunkle Furche mehr
R("[[3.4,24,[[.32,0],[.7,0]]],[-3.6,11,[[.26,42],[.55,38],[.84,28]]],[-3.4,11,[[.46,-36],[.7,-34],[.86,-26]]]","[[1.4,30,[[.40,0],[.7,0]]],[-1.0,20,[[.50,42],[.66,36],[.86,28]]],[-1.4,18,[[.52,-36],[.7,-34],[.86,-26]]]")
R("[-4.2,12,[[.24,104],[.55,106],[.9,116]]]","[-1.6,22,[[.40,104],[.6,106],[.9,116]]]")
R("[0,.029],[.16,.0425],[.34,.0488],[.52,.0478],[.68,.0440]","[0,.0300],[.16,.0400],[.34,.0448],[.52,.0444],[.68,.0400]")
R("[.8,.0378],[.88,.0305]","[.8,.0350],[.88,.0301]")
R("if(t>.12&&t<HE-.12&&l[2]>0)k-=.26*Math.exp(-(((l[1]-6)/5)**2));","")   # keine Seitennaht auf der Hose
R("out.shortsW=(x,y,z)=>{const t=th2.loc(x,y,Math.abs(z)-ZL)[0],k=.24*sm(.08,.26,torso.loc(x,y,z)[0])*(1-sm(.4,.62,t));return sm(-.10+k,.30+k*1.1,t)*","out.shortsW=(x,y,z)=>{const l=th2.loc(x,y,Math.abs(z)-ZL),t=l[0],k=.34*sm(.08,.26,torso.loc(x,y,z)[0])*(1-sm(.4,.62,t))*sm(76,146,l[1]);return sm(-.12+k,.22+k*1.1,t)*")   # Hose bewegt sich an der Leiste weicher mit, keine Beule auf der Oberkante
R("return e>200?0:out.shortsW(x,y,z)*(1-sm(60,160,e));","if(e>200)return 0;const t=th2.loc(x,y,Math.abs(z)-ZL)[0],k=.24*sm(.08,.26,torso.loc(x,y,z)[0])*(1-sm(.4,.62,t));return sm(-.10+k,.30+k*1.1,t)*sm(0,14+56*(1-sm(.1,.34,t)),Math.abs(z))*(1-sm(60,160,e));")   # Trikotbund bewegt sich eigenständig
R("qten=cone(onT(.74,57,3)","qten=cone(onT(.72,47,3)")
R("  out.legF=legF;","  out.shortsD=(x,y,z)=>{const l=th2.loc(x,y,Math.abs(z)-ZL),t=l[0],k=.24*sm(.08,.26,torso.loc(x,y,z)[0])*(1-sm(.4,.62,t))*(.30+.70*sm(64,122,l[1]));return sm(-.12+k,.26+k*1.1,t)*sm(0,14+56*(1-sm(.1,.34,t)),Math.abs(z));};\n  out.legF=legF;")
# --- Oberschenkel muskulöser: langer Quadrizepsbogen, kräftigere Rückseite, weiche Trennung der Muskelzüge
R("[.16,.0400],[.34,.0448],[.52,.0444],[.68,.0400],[.8,.0350]","[.16,.0412],[.34,.0474],[.52,.0476],[.68,.0426],[.8,.0362]")
R("[.14,.0575],[.3,.0545],[.48,.0475],[.66,.0372]","[.14,.0580],[.3,.0562],[.48,.0506],[.66,.0400]")
R("[.18,.0392],[.36,.0400],[.55,.0370],[.72,.0320]","[.18,.0396],[.36,.0412],[.55,.0390],[.72,.0334]")
R("[[1.4,30,[[.40,0],[.7,0]]],[-1.0,20,[[.50,42],[.66,36],[.86,28]]],[-1.4,18,[[.52,-36],[.7,-34],[.86,-26]]],[2,34,[[.42,66]]]","[[2.4,26,[[.36,2],[.72,0]]],[-4.2,17,[[.34,46],[.60,38],[.86,28]]],[-3.8,16,[[.46,-38],[.7,-34],[.86,-26]]],[3.4,30,[[.40,76],[.62,68]]]")
R("[-1.6,22,[[.40,104],[.6,106],[.9,116]]]","[-4.2,19,[[.32,106],[.6,108],[.9,116]]]")
R("cone(W(-54,3,10),W(-40,-7,19),11,10.5)];","cone(W(-54,3,10),W(-40,-7,19),11,10.5),cone(W(-30,16.5,2),W(3,8.2,21),11.5,9.6),cone(W(-26,15.5,-6),W(-2,8.5,8),11,9.5)];")   # Mulde hinter dem Zeigefingergrundgelenk gefüllt
R("legR(x,y,a-ZL):0))*.024,-.12,.05)","legR(x,y,a-ZL)*1.9:0))*.024,-.15,.075)")   # Muskelzüge auf der Hose etwas deutlicher
# --- Brustkyphose als ein fließender Bogen vom Trikotbund bis zum Nacken, Schulterblätter länger und flacher
R("[.25,.0625],[.42,.064],[.6,.0645],[.74,.0635],[.86,.057],[.96,.045]","[.25,.0622],[.36,.0640],[.47,.0661],[.58,.0671],[.68,.0664],[.77,.0631],[.86,.0570],[.96,.0458]")
R("h+=r*(9*gs(t,.78,.095)*","h+=r*(5.5*gs(t,.72,.16)*")
R("  out.legF=legF;","  out.aermel={A:upA,e:sleeveEnd};\n  out.legF=legF;")
# --- Waden der Frau schlanker
R("scale([[0,.017],[.08,.0215],[.18,.0295],[.31,.0342],[.46,.0296],[.6,.0195]","scale([[0,.017],[.08,fem?.0208:.0215],[.18,fem?.0270:.0295],[.31,fem?.0302:.0342],[.46,fem?.0264:.0296],[.6,fem?.0186:.0195]")
R("[.2,.0244],[.32,.0264],[.46,.0235],[.6,.0178]","[.2,fem?.0230:.0244],[.32,fem?.0240:.0264],[.46,fem?.0217:.0235],[.6,fem?.0172:.0178]")
# ===== Gravel-/MTB-Schuh (D.gs): Stollensohle mit Gummirand, Aussparung für die Zweiloch-Platte =====
t=_();i=t.index("  out.sole=mesh(");j=t.index("\n",i);old=t[i:j]
R(old,"""  if(D.gs){const X0=D.x0,FU=Math.max(26,Math.min(36,D.fu||30)),LD=Math.max(9,Math.min(15,FU-15)),toeY=x=>x>.7*F?(x-.7*F)**2*.0011:0,rb=(x,y,z,c,h,r)=>{const a=Math.abs(x-c[0])-h[0]+r,b=Math.abs(y-c[1])-h[1]+r,e=Math.abs(z-c[2])-h[2]+r;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(e,0))+Math.min(Math.max(a,b,e),0)-r;};
    const hr=table([[-.1,11],[.1,10],[.3,5.5],[.5,6],[.66,9.5],[.84,12],[.96,17],[1.1,19]].map(([t,v])=>[t*F,v])),bo=table([[-.1,-6.5],[.16,-6.5],[.27,-1.5],[.45,-1.5],[.56,-8.5],[.84,-8.5],[.93,-6],[1.1,-5.5]].map(([t,v])=>[t*F,v]));
    /* Stollen: Länge von/bis (Anteil der Schuhlänge), seitlich von/bis in mm */
    const LG=[[.905,.965,5,25],[.80,.868,19,46],[.735,.775,25,52],[.565,.625,21,50],[.125,.185,7,40],[-.02,.075,5,40]].map(([a,b,z0,z1])=>[(a+b)/2*F,(b-a)/2*F,(z0+z1)/2,(z1-z0)/2]);
    const fp=(x,z)=>shoeO(x,9+toeY(x),z);
    const so=(x,y,z)=>{const yy=y-toeY(Math.min(x,1.02*F));let d=smax(shoeO(x,y,z,2.4),yy-hr(x),2.6);if(yy>12)return d;const f=fp(x,z);d=smin(d,smax(f+1.2,Math.max(yy-5,bo(x)-yy),2.6),2.5);const A=Math.abs(z+(x>.5*F?5:0)),tp=.16*(yy+4);
      for(const[c,h,zc,zh]of LG){if(Math.abs(x-c)>h+8)continue;d=smin(d,smax(f+2.2-tp*.6,rb(x,yy,A,[c,-LD/2,zc],[h+tp,LD/2,zh+tp],1.8),1.6),2.2);}
      return smax(d,-rb(x,yy,z+5,[X0,-16,0],[37,9.5,19.5],3),1.5);};
    out.sole=mesh(so,[-38,-LD-3,-66],[F+36,26,66],2,(x,y,z)=>{const yy=y-toeY(x),k=yy<-8.7?.83:yy<0?.88:.90;return[k*.975,k,k*1.02];},'stollen'+Math.round(F*2));}else """+old.strip())
# ================= Mountainbike: Fahrer =================
R("ZH=206/kS,","MT=!!D.mt,ZH=(MT?D.bw/2-66:206)/kS,")
R("207+(ZH-206)*.6-(fem?5:0)","MT?163+(ZH-163)*.62:207+(ZH-206)*.6-(fem?5:0)")
R("wr=[D.hand[0]-55,D.hand[1]+16.5,ZH+2]","wr=MT?[D.hand[0]-66,D.hand[1]+25,ZH-3]:[D.hand[0]-55,D.hand[1]+16.5,ZH+2]")
# Unterarm am flachen Lenker eingedreht: Handgelenk quer breiter als hoch
R("[.62,.0151],[.82,.0128],[.93,.0121],[1,.0118]]","[.62,.0151],...(MT?[[.82,.0116],[.93,.0106],[1,.0104]]:[[.82,.0128],[.93,.0121],[1,.0118]])]")
R("[.62,.0143],[.82,.0129],[.93,.0124],[1,.0120]]","[.62,.0143],...(MT?[[.82,.0114],[.93,.0104],[1,.0102]]:[[.82,.0129],[.93,.0124],[1,.0120]])]")
R("[.62,.0154],[.82,.0114],[.93,.0102],[1,.0100]]","[.62,.0154],...(MT?[[.82,.0138],[.93,.0140],[1,.0142]]:[[.82,.0114],[.93,.0102],[1,.0100]])]")
R("W=(x,y,z)=>{const k=x>34","W=(x,y,z)=>{if(MT)return[hd[0]+x-z*.14,hd[1]+y,Z0+z];const k=x>34")
R("  const fing=[ //","  const fing=MT?[ // Faust um den Griff, Handrücken oben: Zeigefinger innen, kleiner Finger außen\n    [[-6,30.5,-30],[32,10.5,-31.5],[26,-16,-31],[6,-27,-29.5],9.7],[[-4,31.5,-10.4],[34.5,10.5,-11],[27,-17,-11],[5,-28,-11],9.9],[[-7,30.5,9],[31.5,10,9],[25,-17,9],[4,-27,8.7],9.5],[[-12,27,27.2],[25,11,27.5],[22.5,-13,27.5],[5.5,-25,27],8.8]]:[ //")
R("const mcR=[[","const mcR=MT?[[-58,25,-15],[-60,26,-5],[-60,25.5,5],[-58,23.5,13]]:[[")
R("if(i===0){e[0]-=5","if(i===0&&!MT){e[0]-=5")
R("const pads=[","const pads=MT?[ell(W(-34,14,-19),[25,13,15]),ell(W(-37,13.5,15),[27,12.5,14]),cone(W(-46,18,-6),W(-11,20,-20),12,10.5),cone(W(-46,18,6),W(-11,20,8),12,10.5),cone(W(-46,16,13),W(-17,18,24),11,9)]:[")
R("const th=[","const th=MT?[cone(W(-44,14,-23),W(-23,2,-43),11.2,10.2),cone(W(-23,2,-43),W(0,-24,-46),10,9.3),cone(W(0,-24,-46),W(25,-29,-38),9.5,7.9)]:[")
R("(cone(W(-40,18.5,-4),W(-12,13.5,-3),10.5,10.5),cone(W(-8,8.5,-21),W(1,6.6,17),9.5,8.6),cone(W(-32,16.5,-16),W(-10,10.5,14),10,9.6))","(...(MT?[cone(W(-38,19,-20),W(-13,22,-31),10.5,9.6),cone(W(-26,7,-39),W(-12,20,-33),9.6,8.8),cone(W(-34,14,-28),W(-22,12,-36),10,9.6)]:[cone(W(-40,18.5,-4),W(-12,13.5,-3),10.5,10.5),cone(W(-8,8.5,-21),W(1,6.6,17),9.5,8.6),cone(W(-32,16.5,-16),W(-10,10.5,14),10,9.6)]))")
R("fillT=cone(W(-60,18,-3),W(-34,14.5,-12),11.5,11.5)","fillT=MT?cone(W(-64,20,-9),W(-40,15,-19),11,11.5):cone(W(-60,18,-3),W(-34,14.5,-12),11.5,11.5)")
R("ulna=sphere(hP(.915,122,14.3),10.4),styl=cone(hP(.90,8,12.5),hP(.965,8,13.5),9.5,9.5)","ulna=MT?sphere(hP(.915,58,14),9.6):sphere(hP(.915,122,14.3),10.4),styl=MT?cone(hP(.90,-78,14),hP(.965,-78,15),9,9):cone(hP(.90,8,12.5),hP(.965,8,13.5),9.5,9.5)")
R("const sO=fing.map((f,i)=>{const o=[10,4,-2,-8][i],","const sO=fing.map((f,i)=>{if(MT){const o=[-9,-3,3,9][i],p=add(hP(.80,0,8),[0,0,o*.7]),q=add(hP(1.02,0,8),[0,0,o]),e=W(...f[0]);return Array.from({length:10},(_,j)=>{const t=j/9,u=1-t;return add(add(mul(p,u*u),mul(q,2*u*t)),mul(e,t*t));});}const o=[10,4,-2,-8][i],")
R("const sD=[[","const sD=MT?[[hP(.90,-55,21),W(-46,23,-28),W(-25,9,-47)]].map(P=>[cone(P[0],P[1],.1,.1),cone(P[1],P[2],.1,.1)]):[[")
R("let r=0;const dz=z-ZH;if(dz>4){","let r=0;const dz=z-ZH;if(MT){const dy=y-hd[1];if(dy>22){let v=0;for(const P of sO)for(let i=1;i<P.length;i++){const a=seg(x,z,[P[i-1][0],P[i-1][2]],[P[i][0],P[i][2]]);if(a[0]<90){const t=(i-1+a[1])/(P.length-1);v=Math.max(v,.6*sm(.03,.3,t)*sm(1,.86,t)*Math.exp(-a[0]/(14+7*t)));}}r+=v*sm(24,33,dy);}}else if(dz>4){")
R("r=f[4],N=14,","r=f[4],N=MT?30:14,")
R("clamp(t+k*.034,0,1)","clamp(t+k*(MT?.042:.034),0,1)")
# Finger am Flatbar: kräftige Mittel- und Endgelenke, schlankere Glieder dazwischen, Schatten in den Zwischenräumen
R("ra=t=>r*(","ra=t=>MT?r*(1.01-(f===fing[3]?.03:.095)*Math.exp(-(((t-.27)/.13)**2))-.015*Math.exp(-(((t-.48)/.08)**2))-.07*Math.exp(-(((t-.63)/.08)**2))+.03*Math.exp(-(((t-.77)/.05)**2))-.05*sm(.84,1,t)):r*(")
R("Math.hypot(x-q[0],y-q[1],z-q[2])/12)**2)));return skinC(r);","Math.hypot(x-q[0],y-q[1],z-q[2])/12)**2)));if(MT){let a=1e9,b=1e9;for(const f of fg){const d=f(x,y,z);if(d<a){b=a;a=d;}else if(d<b)b=d;}const s=1-.34*sm(9,1.5,b)*sm(6,2,a);let g=0;/* Hautfalten über den Mittelgelenken */for(const f of fing){const j=W(...f[1]),p=W(...f[0]),n=nrm(sub(j,p)),v=sub([x,y,z],j),l=dot(v,n);if(Math.abs(v[2])<8&&Math.hypot(...v)<14&&v[0]+v[1]>4)for(const o of[-4.2,-1,2.2])g=Math.max(g,Math.exp(-(((l-o)/.75)**2))*sm(8,4,Math.abs(v[2])));}return skinC(r+.5*g).map(q=>q*s*(1-.07*g));}return skinC(r);")
R("[1.0,1.06,1.08,1.12][i]","(MT?[1.0,1.03,1.02,.98]:[1.0,1.06,1.08,1.12])[i]")
# Aufrechtere Haltung (MTB): die hintere Beckenkontur neigt sich mit dem Rumpf, sonst schneidet sie in den unteren Rücken ein
R("  const rump=(x0,y0,z)=>{const x=x0-dX,","  const aufr=Math.max(0,1.13-torso.u[0]/Math.max(.2,torso.u[1]));\n  const rump=(x0,y0,z)=>{const yv=Math.max(0,y0-dY-800),x=x0-dX+aufr*yv*yv/(yv+45),")
# Bremsgriffe 10 Grad nach innen gedreht: die Hand dreht mit (Drehpunkt = Griffansatz am Lenker)
R("return[hd[0]+x+3+6.5*k,hd[1]+y+2.4*k,Z0+z];};","const X=x+3+6.5*k+56.5/kS;return[hd[0]-56.5/kS+X*.9848+z*.1736,hd[1]+y+2.4*k,Z0+z*.9848-X*.1736];};")
R("207+(ZH-206)*.6-(fem?5:0)","219+(ZH-206)*.6-(fem?5:0)")
W()
R,W,_=mk('bike.js')
R("export function buildBike(D){const g=D.g,B=new T.Group(),spin={};\n  const frame=new T.MeshPhysicalMaterial({color:0x2b3035,","export function buildBike(D){const g={...D.g},B=new T.Group(),spin={},frames=[];g.sti=[g.grip[0]-56.5,g.grip[1]-25.2];/* Griff sitzt immer unter der Hand */\n  const frame=new T.MeshPhysicalMaterial({color:D.frame||0x2b3035,")
t=_();print('Rahmenkopien',t.count("frame.clone()"));R(t,t.replace("frame.clone()","fcl()"))
R("  const M=(geo,m,par=B)=>","  frames.push(frame);const fcl=()=>{const m=frame.clone();frames.push(m);return m;};\n  const M=(geo,m,par=B)=>")
R("ss=stay(g.ssTop,g.rAxle,[[0,5],[34,13],[111,33],[340,56],[468,66]]","sL=Math.hypot(g.ssTop[0]-g.rAxle[0],g.ssTop[1]-g.rAxle[1])/468,cL=Math.hypot(g.rAxle[0]-14,g.rAxle[1]-1)/421,ss=stay(g.ssTop,g.rAxle,[[0,5],[34,13],[111,33],[340*sL,56],[468*sL,66]]")
R("[[0,18],[106,34],[320,58],[422,66]]","[[0,18],[106*cL,34],[320*cL,58],[422*cL,66]]")
R("[108,60,-32],[492,618,32]","bF[0],bF[1]",2)
R("    const body=(x,y,z)=>{const h0=ht(x,y,z)","    const mxX=Math.max(g.htTop[0],g.htBot[0]),bF=[[108,Math.min(118*g.dtF[1]/g.dtF[0]-60,g.htBot[1]-40),-32],[mxX+38,g.htTop[1]+30,32]];\n    const body=(x,y,z)=>{const h0=ht(x,y,z)")
R("[-416,-36,-78],[140,566,78]","[g.rAxle[0]-16,Math.min(-36,g.rAxle[1]-20),-78],[140,Math.max(g.stTop[1]+24,g.ttRear[1]+(g.ttFront[1]-g.ttRear[1])*(140-g.ttRear[0])/(g.ttFront[0]-g.ttRear[0])+42),78]")
R("[300,540,-27],[440,622,27],1.3","[g.htTop[0]-104,g.htTop[1]-50,-27],[g.htTop[0]+36,g.htTop[1]+32,27],1.3")
R("[415,40,-68],[628,440,68],2.2,1)","[Math.min(g.htBot[0],g.fAxle[0])-40,g.fAxle[1]-32,-68],[Math.max(g.htBot[0],g.fAxle[0])+28,g.htBot[1]+20,68],2.2,1)")
R("S0=15.5,S1=44,c=g.barC;","S0=15.5+(D.spacer||0),S1=S0+Math.max(24,Math.min(D.stemH||28.5,46)),c=g.barC;")
R("tube([v(q(9.2)),v(q(15.2))],[22.3,19.2],blk);","for(let s=9.2;s<S0-1;){const e=Math.min(S0-.3,s+((S0-.3-s)>14?10:20));tube([v(q(s)),v(q(e-.35))],[22.3,19.2],blk);s=e;}")
R("ty.push([R-15+15*Math.cos(a),15*Math.sin(a)]);}","ty.push([R-tR+tR*Math.cos(a),tR*Math.sin(a)]);}")
R("const R=g.R,r=g.rimR;const ty=[];","const R=g.R,tR=Math.max(13.5,Math.min(26,(R-g.rimR)/2)),r=R-2*tR+1;const ty=[];")
R("return{group:B,spin,crank,cs,ped,setChain,mats:{frame}};}","return{group:B,spin,crank,cs,ped,setChain,frames};}")
t=_();u=t.replace("mesh(hoodF,[-12,-34,-23],[132,98,23],1.8,()=>[1,1,1])","mesh(hoodF,[-12,-34,-23],[132,98,23],1.8,()=>[1,1,1],'griff')").replace("[-35,-14,-36],[49,21,36],1.25,()=>[1,1,1])","[-35,-14,-36],[49,21,36],1.25,()=>[1,1,1],'pedal')").replace("[Math.max(...xs)+6,Math.max(...ys)+6,mx],h,()=>[1,1,1]);","[Math.max(...xs)+6,Math.max(...ys)+6,mx],h,()=>[1,1,1],'hebel'+w);");assert u.count("'griff'")==1 and u.count("'pedal'")==1 and u.count("'hebel'")==1;R(t,u)
# ===== Gravel (D.gv): nach der 2D-Zeichnung – schlanke runde Rohre, breite Reifen mit Profil, flache Felge, Einfachantrieb, Schaltwerk in Direktmontage =====
R("export function buildBike(D){const g={...D.g},","export function buildBike(D){const GV=!!D.gv,g={...D.g},")
R("tt=etu(g.ttFront,g.ttRear,[19,16],[15,13],12),dt=etu(g.dtF,bb,[23,18],[31,26],12);","tt=etu(g.ttFront,g.ttRear,GV?[15.5,15]:[19,16],GV?[13.2,12.6]:[15,13],12),dt=etu(g.dtF,bb,GV?[19,17.5]:[23,18],GV?[21,21]:[31,26],12);")
R("bb,[19,13],[27,17]),","bb,GV?[14.6,14.6]:[19,13],GV?[16.5,17]:[27,17]),")
R("t=>[18.3-.8*t,12.3-.7*t],blk2)","t=>GV?[16.2-.8*t,16.2-.8*t]:[18.3-.8*t,12.3-.7*t],blk2)")
R("lin([17,11],[16,11]),carb)","GV?13.6:lin([17,11],[16,11]),carb)")
R("boss(uD,nD,k,31-8*k/L)","boss(uD,nD,k,GV?21-2*k/L:31-8*k/L)");R("boss(su,nS,k,27-8*k/(Ls+9))","boss(su,nS,k,GV?16.5-1.9*k/(Ls+9):27-8*k/(Ls+9))")
# Lenker: Unterlenker leicht ausgestellt
R("z+2*s),v([st[0]+50,st[1]-58],z+5*s),v([st[0]+22,st[1]-104],z+9*s),v([st[0]-44,st[1]-124],z+12*s),v([st[0]-88,st[1]-122],z+12*s)]","z+2*s),v([st[0]+50,st[1]-58],z+(GV?9:5)*s),v([st[0]+22,st[1]-104],z+(GV?18:9)*s),v([st[0]-44,st[1]-124],z+(GV?26:12)*s),v([st[0]-88,st[1]-122],z+(GV?30:12)*s)]")
# Laufrad
R("const a=-Math.PI*.62+i/20*Math.PI*1.24;","const a=(-.5+i/20)*Math.PI*(GV?1.46:1.24);")
R("lat(ty,rub);\n    const dp=54;lat([[r+14,-9],[r+13,-12.5],[r-3,-13.5],[r-18,-14],[r-dp+10,-7],[r-dp,0],[r-dp+10,7],[r-18,14],[r-3,13.5],[r+13,12.5],[r+14,9]],rimM);",
"""lat(ty,rub);
    if(GV){/* Profil: feine Stollen, Mitte flach, Schultern kräftiger */const kn=(n,al,a,b,h,ver,sk)=>{const G=new T.BoxGeometry(h,a,b),o=new T.InstancedMesh(G,rub,n*(al?2:1)),q1=new T.Quaternion(),mx=new T.Matrix4(),X=new T.Vector3(),Y1=new T.Vector3(),Z1=new T.Vector3();let k=0;for(const sg of al?[1,-1]:[1])for(let i=0;i<n;i++){const t=(i+ver)/n*Math.PI*2,c1=Math.cos(t),s1=Math.sin(t),rr=R-tR+(tR+h*.25)*Math.cos(al),e=Math.cos(al);X.set(c1*e,s1*e,Math.sin(al)*sg);Y1.set(-s1,c1,0);Z1.crossVectors(X,Y1);mx.makeBasis(X,Y1,Z1);q1.setFromRotationMatrix(mx);if(sk)q1.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),sk*sg));o.setMatrixAt(k++,new T.Matrix4().compose(new T.Vector3(c1*rr,s1*rr,(tR+h*.25)*Math.sin(al)*sg),q1,new T.Vector3(1,1,1)));}o.frustumCulled=false;o.receiveShadow=true;W.add(o);};
      kn(300,0,4.6,5,1.5,0,.78);kn(300,.26,4.4,4.4,1.5,.5,.78);kn(300,.52,4.2,4.4,1.7,0,.5);kn(240,.80,5,5.2,2.6,.25,0);kn(240,1.05,4,5.4,2.2,.75,0);}
    const dp=GV?33:54;lat(GV?[[r+10,-11],[r+9,-15],[r-2,-15.6],[r-14,-14.5],[r-dp+6,-7.5],[r-dp,0],[r-dp+6,7.5],[r-14,14.5],[r-2,15.6],[r+9,15],[r+10,11]]:[[r+14,-9],[r+13,-12.5],[r-3,-13.5],[r-18,-14],[r-dp+10,-7],[r-dp,0],[r-dp+10,7],[r-18,14],[r-3,13.5],[r+13,12.5],[r+14,9]],rimM);""")
# Kettenblatt
R("  cog(50,2.4,satin,86,crank,44.6);cog(37,2.4,blk2,56,crank,38);\n  {const sec=","  const ZR=GV?40:50;cog(ZR,2.4,satin,GV?70:86,crank,44.6);if(!GV)cog(37,2.4,blk2,56,crank,38);\n  {const sec=")
t=_();i=t.index("    const H=[sec(108,116");j=t.index("  {const pts=[[.1,10],[20,10]",i);b=t[i:j]
assert b.count(",crank")==5,b.count(",crank")
k=b.index("    const H=[");b2="    if(GV){/* geschwungene Schlitze und Silberstege wie in 2D */const F=(r,a)=>pol(r,a-26*(r-48)/24),sl=(a0,a1,r0,r1,b0=a0,b1=a1)=>{const p=[];for(let i=0;i<=5;i++)p.push(F(r0+(r1-r0)*i/5,a0+(b0-a0)*i/5));for(let i=0;i<=3;i++)p.push(F(r1,b0+(b1-b0)*i/3));for(let i=5;i>=0;i--)p.push(F(r0+(r1-r0)*i/5,a1+(b1-a1)*i/5));return p;};\n      const ho=[],rg=[];for(let q=0;q<4;q++)for(const[o,w0,w1]of[[14,9,14],[38,8,14],[62,8,13]])ho.push(sl(q*90+o,q*90+o+w0,50,69,q*90+o-2,q*90+o-2+w1));for(let i=0;i<90;i++)rg.push(pol(74.5,i*4));ex(rg,4.2,blk2,48.2,crank,.8,false,[[0,0,44],...ho]);\n      for(let q=0;q<4;q++)ex(sl(q*90-9,q*90+3,46,72.5,q*90-3,q*90+6),2.4,satin,50.8,crank,.7,false);{const o=M(new T.TorusGeometry(74,.8,8,90),satin,crank);o.position.z=50;}}else{\n"+b[k:]
i=b2.rindex("}}");b2=b2[:i]+"}}}"+b2[i+2:]
R(b,b2)
# Kassette, Kette
R("TC=[10,11,12,13,15,17,19,21,24,28,32,36]","TC=GV?[10,11,12,13,15,17,19,21,24,28,32,38,46]:[10,11,12,13,15,17,19,21,24,28,32,36]")
R("GI=7,Zd=Zc(GI)+.85,jo=[ra[0]+29,ra[1]-91],lo=[ra[0]-19,ra[1]-150]","GI=GV?9:7,Zd=Zc(GI)+.85,jo=GV?[ra[0]+23.3,ra[1]-103.8]:[ra[0]+29,ra[1]-91],lo=GV?[ra[0]+19.8,ra[1]-180.8]:[ra[0]-19,ra[1]-150],NJ=GV?13:11,NU=GV?15:13")
R("rj=rT(11),rl=rT(13);","rj=rT(NJ),rl=rT(NU);")
R("[[jo,11,rj],[lo,13,rl]]","[[jo,NJ,rj],[lo,NU,rl]]")
R("if(n===13){","if(n===NU){")
R("{c:[0,0],r:rT(50),s:1}","{c:[0,0],r:rT(ZR),s:1}")
# Schaltwerk
R("  {const P=(...a)=>a.map(q=>[ra[0]+q[0],ra[1]+q[1]]),p1=(x,y)=>[ra[0]+x,ra[1]+y];","""  {const Zp=Zd;if(GV){/* Direktmontage auf der Achse, Umrisse aus der 2D-Zeichnung (Bildpunkte, Achse bei 310/202) */
    /* Maße in mm ab Achse; Aufbau: Halter auf der Achse, Akku hinten, Parallelogramm aus Außen- und Innenlenker, Gelenkkopf mit Dämpfer, Carbonkäfig */
    const exN=(...a)=>{const o=ex(...a);o.geometry=toCreasedNormals(o.geometry,.62);return o;},p1=(x,y)=>[ra[0]+x,ra[1]+y],P=(...a)=>a.map(p=>p1(...p)),S2=(p,k=2)=>chk2(p,k),chk2=(p,k)=>{for(let q=0;q<k;q++)p=p.flatMap((a,i)=>{const c=p[(i+1)%p.length];return[[a[0]*.8+c[0]*.2,a[1]*.8+c[1]*.2],[a[0]*.2+c[0]*.8,a[1]*.2+c[1]*.8]];});return p;},
      arcP=(r,a0,a1,n=18)=>Array.from({length:n+1},(_,i)=>pol(r,a0+(a1-a0)*i/n)),A=[19,-50],Bq=[13,-85],Cq=[71,-67],Dq=[65,-95],E=[63,-111];
    const pin=(p,z0,z1,r,m=dk)=>cyl(r,z1-z0,m,...p1(...p),(z0+z1)/2),hexB=(p,z,r)=>{cyl(r,2.6,sil,...p1(...p),z);const o=M(new T.CylinderGeometry(r*.52,r*.52,3,6),rub);o.rotation.x=Math.PI/2;o.position.set(...p1(...p),z);};
    /* Halter: helle Außenplatte mit dunkler Einlage, dahinter der Lagerblock */
    exN(P(...arcP(15,192,-14,26),[12.6,-22],[11,-36],[13.5,-52],[11.5,-68],[8,-81],[4,-84],[-4,-84],[-9,-80],[-13.5,-66],[-15.5,-46],[-14.6,-22]),7,satin,75.5,B,1.8,false);
    exN(P(...arcP(11.4,188,-8,22),[8.8,-20],[5.6,-31],[3,-33],[-5,-33],[-8,-30],[-10.6,-18]),1.6,blk2,79.3,B,.6,false);
    cyl(10,3,blk2,...p1(0,0),80.6);{const o=M(new T.TorusGeometry(8.9,.7,12,56),satin,B);o.position.set(...p1(0,0),82);const h=M(new T.CylinderGeometry(4.2,4.2,2.2,6),rub);h.rotation.x=Math.PI/2;h.position.set(...p1(0,0),81.4);}
    exN(S2(P([-14,-26],[11,-26],[17,-40],[27,-44],[29,-56],[23,-76],[22,-90],[10,-94],[-6,-92],[-14,-84])),21,cb,61.5,B,4,false);
    /* Akku mit Taste, Leuchte und Verschlussbügel */
    exN(S2(P([-15,-28],[-30,-25],[-44,-33],[-52,-50],[-54,-73],[-40,-83],[-15,-89]),2),23,blk2,64.5,B,4.6,false);exN(S2(P([-17,-23],[-30,-20.5],[-45,-29],[-50,-40],[-45,-41],[-40,-34],[-29,-28],[-17,-30]),1),19,satin,64.5,B,2,false);
    exN(S2(P([-44,-51],[-35,-49],[-34,-57],[-43,-59]),2),1.8,blk,76,B,.6,false);cyl(1.7,1.4,led,...p1(-23,-57),76.2);tube([v(p1(-51,-65),76.1),v(p1(-34,-68),76.2),v(p1(-17,-71),76.1)],[.6,.6],rub);
    /* Parallelogramm */
    exN(S2(P([13,-44],[24,-42],[46,-49],[70,-56],[80,-63],[79,-74],[68,-77],[54,-71],[44,-75],[30,-60],[14,-57]),2),7.5,satin,71,B,2,false,[S2(P([34,-53.5],[57,-61],[56,-65.5],[45,-67],[35,-58.5]),2)]);
    exN(S2(P([7,-79],[19,-79],[48,-85.5],[67,-88],[73,-95],[66,-102],[48,-97.5],[18,-92],[7,-91]),2),7.5,satin,69,B,2,false);
    exN(S2(P([14,-43],[26,-42],[70,-57],[80,-66],[74,-77],[62,-75],[24,-60],[13,-57]),2),7,blk2,49,B,2,false);exN(S2(P([8,-79],[20,-79],[68,-88],[73,-95],[66,-102],[18,-92],[7,-90]),2),6.5,blk2,50,B,2,false);
    for(const p of[A,Bq,Cq,Dq])pin(p,46,p===Bq||p===Dq?73:75,3.6);hexB(A,75.6,4);hexB(Bq,73.6,3.6);hexB(Cq,75.6,4);hexB(Dq,73.6,3.6);
    /* Gelenkkopf: runder Körper, innen das Dämpfergehäuse */
    exN(S2(P([61,-58],[74,-54],[90,-58],[101,-72],[101,-88],[90,-102],[76,-119],[60,-121],[52,-111],[57,-96],[63,-80]),2),23,cb,54.5,B,5,false);
    {const c=p1(82,-79);for(const[r,h,z,m]of[[21,16,37,blk2],[21.6,2,44.6,satin],[17.5,2,28.4,dk]])cyl(r,h,m,...c,z);}
    tube([v(p1(76,-62),66.2),v(p1(91,-74),66.4),v(p1(88,-93),66.4),v(p1(74,-109),66.2)],[.6,.6],rub);
    pin(E,Zp-10,69,7.4,blk2);{const o=M(new T.TorusGeometry(6.4,1,12,44),satin);o.position.set(...p1(...E),69);}hexB(E,69.4,4);
    /* Käfig: zwei Carbonplatten mit Aussparung, Halter der oberen Rolle, Führungsbogen um die untere */
    const lq=[lo[0]-ra[0],lo[1]-ra[1]],jq=[jo[0]-ra[0],jo[1]-ra[1]],gu=[];for(let i=0;i<=34;i++){const a=(-168+i*6)*deg;gu.push([lq[0]+Math.cos(a)*43.5,lq[1]+Math.sin(a)*43.5]);}for(let i=34;i>=0;i--){const a=(-168+i*6)*deg;gu.push([lq[0]+Math.cos(a)*36.5,lq[1]+Math.sin(a)*36.5]);}
    for(const z of[Zp+9.4,Zp-9.4]){exN(S2(P([53,-103],[66,-99],[76,-108],[73,-124],[45,-170],[34,-189],[22,-194],[10,-189],[7,-178],[14,-168],[30,-154],[48,-120]),2),3.4,cb,z,B,1.2,false,[S2(P([58,-122],[64,-123],[63,-129],[41,-165],[35,-167],[33,-162]),2)]);
      exN(S2(P([50,-101],[60,-112],[52,-124],[36,-115],[24,-115.5],[13,-110],[13,-99],[24,-93.5],[36,-97]),2),3,cb,z,B,1,false);exN(P(...gu),3.2,cb,z,B,1.1,false);
      exN(P([-23.5,-190],[-17,-197],[14,-186],[13,-176]),2.8,cb,z,B,.9,false);exN(P([37,-218],[44,-213],[28,-184],[18,-187]),2.8,cb,z,B,.9,false);}
    for(const a of[-165,-95,24])pin([lq[0]+Math.cos(a*deg)*40,lq[1]+Math.sin(a*deg)*40],Zp-9,Zp+9,2.6);
    for(const q of[jq,lq]){pin(q,Zp-11.4,Zp+11.6,5.6);hexB(q,Zp+12.2,q===lq?4.4:3.6);}
  }else{const P=(...a)=>a.map(q=>[ra[0]+q[0],ra[1]+q[1]]),p1=(x,y)=>[ra[0]+x,ra[1]+y];""")
R("    const Zp=Zd;for(const z of[Zp+8,Zp-8])","    for(const z of[Zp+8,Zp-8])")
R("    /* Umlenkrollen */","    }/* Umlenkrollen */")
# kein Umwerfer
R("  /* ---- Umwerfer: Akku-Motorblock, Gelenk, kantiger Käfig mit Silberfläche ---- */\n  {ex(","  /* ---- Umwerfer: Akku-Motorblock, Gelenk, kantiger Käfig mit Silberfläche ---- */\n  if(!GV){ex(")
R("import * as T from 'three';","import * as T from 'three';import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';")
# Zweiseitiges Klickpedal für Stollenschuhe
R("  const ped=[1,-1].map(s=>{const p=new T.Group();B.add(p);M(pedG,cb,p);","""  if(GV){const rb=(x,y,z,h,r)=>{const a=Math.abs(x)-h[0]+r,b=Math.abs(y)-h[1]+r,c=Math.abs(z)-h[2]+r;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(c,0))+Math.min(Math.max(a,b,c),0)-r;};
    /* Körper: Achslager mit schmalem Rahmen, seitlich offen */
    const f=(x,y,z)=>{const A=Math.abs(z);let d=Math.max(Math.hypot(x,y)-9.4+1.6*sm(18,30,A),A-33);d=smin(d,rb(x,y,z,[26,6.4,17],4),5);const wing=smax(rb(x,y,z,[37,4.6,33],4),-rb(x,y,z,[30,12,26.5],7),2);return smin(d,wing,3.5);};
    const m=mesh(f,[-41,-13,-37],[41,13,37],1.25,()=>[1,1,1],'klick'),G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(m.pos,3));G.setAttribute('normal',new T.BufferAttribute(m.nor,3));G.setIndex(new T.BufferAttribute(m.idx,1));
    const pd=[1,-1].map(s=>{const p=new T.Group();B.add(p);M(G,cb,p);
      for(const q of[1,-1]){const t=a=>a.map(c=>[c[0]*q,c[1]*q]);
        /* vorderer Haken, hintere Federklaue, Feder, Einstellschraube – oben und unten gleich */
        ex(t([[13,4],[24,4.6],[32,7.4],[34.5,11.6],[31,14],[24.6,13.8],[23.4,11.4],[20,8.6],[13,8]]),30,champ2,0,p,1.3);
        ex(t([[-13,3.6],[-24,3.8],[-34,6.6],[-37.4,11.4],[-33.6,16],[-27,16.4],[-25.4,13.6],[-28,11],[-24,8.4],[-13,7.6]]),27,satin,0,p,1.3);
        cyl(4,25,dk,-22*q,1.4*q,0,p);const o=M(new T.CylinderGeometry(2.7,2.7,3,18),dk,p);o.rotation.z=Math.PI/2;o.position.set(-37.6*q,7.4*q,0);}
      cyl(5.4,16,satin,0,0,-38*s,p);cyl(8.2,3.4,blk2,0,0,-34.4*s,p);cyl(7.4,2.4,satin,0,0,-44.6*s,p);cyl(6,1.4,blk2,0,0,33.4*s,p);return p;});
    return{group:B,spin,crank,cs,ped:pd,setChain,frames};}
  const ped=[1,-1].map(s=>{const p=new T.Group();B.add(p);M(pedG,cb,p);""")
R("  const pedG=(()=>{","  const pedG=GV?null:(()=>{")
# Gravel-Kassette (13 Ritzel): die drei größten mit dunklem Fachwerkträger und hellem Zahnkranz, mittlere durchbrochen, offener Abschlussring
R("Zc=i=>56.5-i*3;","Zc=i=>56.5-i*(GV?2.75:3);")
R("  TC.forEach((n,i)=>{const R=rT(n),h=[];if(i>=7)","""  if(GV){const cA=new T.MeshStandardMaterial({color:0x9aa0a5,roughness:.4,metalness:.85}),cB=new T.MeshStandardMaterial({color:0x6d7379,roughness:.42,metalness:.85}),cD=new T.MeshPhysicalMaterial({color:0x202327,roughness:.45,metalness:.35,clearcoat:.25});
    const rund=p=>{for(let q=0;q<2;q++)p=p.flatMap((a,i)=>{const c=p[(i+1)%p.length];return[[a[0]*.82+c[0]*.18,a[1]*.82+c[1]*.18],[a[0]*.18+c[0]*.82,a[1]*.18+c[1]*.82]];});return p;};
    TC.forEach((n,i)=>{const R=rT(n),rn=i?rT(TC[i-1]):0,z=Zc(i);
      if(i>=10){const K=[0,0,0,0,0,0,0,0,0,0,18,20,24][i],ra1=R-6.6,ri1=rn-7,H=[],pt=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],w=Math.PI/K,o1=ra1-3.4,i1=ri1+3.2;
        cog(n,1.8,cA,ra1-.6,cs,z);
        if(o1-i1>4)for(let q=0;q<K;q++){const a=(q+.5)*2*w+i*.13,e=2.1,f=q%2?[.93,.34]:[.34,.93],hw=(k,r)=>w*k-e/r*.5;H.push(rund([pt(o1,a-hw(f[0],o1)),pt(o1,a),pt(o1,a+hw(f[0],o1)),pt(i1,a+hw(f[1],i1)),pt(i1,a),pt(i1,a-hw(f[1],i1))]));}
        const O=[];for(let q=0;q<96;q++)O.push(pt(ra1,q/96*Math.PI*2));ex(O,2.6,cD,z+.7,cs,.5,false,[[0,0,ri1],...H]);
        const nv=K/2;for(let q=0;q<nv;q++){const c=pt(ra1-1.5,(q*2+(i%2?1:0)+.02)*2*w+w+i*.13-w);cyl(1.25,.9,cA,c[0],c[1],z+2.3,cs);}
      }else{const h=[],k=[0,0,0,0,0,8,9,10,12,14][i];for(let q=0;q<k;q++){const a=q/k*Math.PI*2+i*.21;h.push([Math.cos(a)*(R-7.6),Math.sin(a)*(R-7.6),2,R*Math.PI/k*.5,a]);}
        cog(n,1.7,i%2?cB:cA,Math.max(15,i?rn-(i>5?5.4:3):15),cs,z,h);if(i>0&&i<10){const o=M(new T.TorusGeometry(Math.max(17,rn-4),.9,8,60),cD,cs);o.position.z=z+1.9;}}});
    {const o=M(new T.CylinderGeometry(17,17,3.4,48,1,true),blk2,cs);o.material=blk2.clone();o.material.side=T.DoubleSide;o.rotation.x=Math.PI/2;o.position.z=59.4;const q=M(new T.TorusGeometry(16.4,1.1,10,56),blk2,cs);q.position.z=61;for(let k=0;k<16;k++){const a=k/16*Math.PI*2,b=M(new T.BoxGeometry(2.4,2.6,2.6),blk2,cs);b.position.set(Math.cos(a)*14.7,Math.sin(a)*14.7,59.6);b.rotation.z=a;}}
  }else TC.forEach((n,i)=>{const R=rT(n),h=[];if(i>=7)""")
R("  cyl(16.5,3,blk,0,0,59,cs);{const o=","  if(!GV)cyl(16.5,3,blk,0,0,59,cs);if(!GV){const o=")
# ================= Mountainbike: Rad (Fully, Federgabel, Vario-Stütze, Flatbar) =================
R("const GV=!!D.gv,g={...D.g},","const GV=!!D.gv,MT=!!D.mt,g={...D.g},")
R("  g.dtF=[g.htBot[0]-hu[0]*53","""  /* Fully wie in 2D: Oberrohr setzt tiefer am Sitzrohr an, Sitzstreben laufen daran vorbei zum Dämpfer */
  const mt=MT?(()=>{const L=Math.hypot(...g.stTop),u=[g.stTop[0]/L,g.stTop[1]/L],fr=[u[1],-u[0]],tR=[g.ttRear[0]-u[0]*80,g.ttRear[1]-u[1]*80],q=tR[0]*u[0]+tR[1]*u[1],Ser=[u[0]*(q-48)+fr[0]*26,u[1]*(q-48)+fr[1]*26],l=Math.hypot(g.ttFront[0]-tR[0],g.ttFront[1]-tR[1]),tu=[(g.ttFront[0]-tR[0])/l,(g.ttFront[1]-tR[1])/l],nU=[-tu[1],tu[0]],
      k=250-((Ser[0]-tR[0])*tu[0]+(Ser[1]-tR[1])*tu[1]),Sf=[Ser[0]+tu[0]*k,Ser[1]+tu[1]*k],Q=[tR[0]+tu[0]*264-nU[0]*7,tR[1]+tu[1]*264-nU[1]*7],Mp=[u[0]*58-fr[0]*20,u[1]*58-fr[1]*20];g.ttRear=tR;g.ssTop=Ser;
    /* Federgabel: Beine von der Krone zur Achse, leicht nach vorn versetzt */
    const Lg=(g.fAxle[0]-g.htBot[0])*hu[0]+(g.fAxle[1]-g.htBot[1])*hu[1],T0=[g.htBot[0]+hu[0]*14,g.htBot[1]+hu[1]*14],T1=[g.fAxle[0]-hu[0]*(Lg-14),g.fAxle[1]-hu[1]*(Lg-14)],Tp=[T0[0]+(T1[0]-T0[0])*.45,T0[1]+(T1[1]-T0[1])*.45],Ll=Math.hypot(g.fAxle[0]-Tp[0],g.fAxle[1]-Tp[1]),lu=[(g.fAxle[0]-Tp[0])/Ll,(g.fAxle[1]-Tp[1])/Ll];
    return{u,fr,tu,nU,Ser,Sf,Q,Mp,Tp,Ll,lu,lf:[-lu[1],lu[0]],lp:(s,o=0)=>[Tp[0]+lu[0]*s-lu[1]*o,Tp[1]+lu[1]*s+lu[0]*o]};})():null;
  const net=(f,lo,hi,h,m,key,par=B)=>{const q=mesh(f,lo,hi,h,()=>[1,1,1],key),G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(q.pos,3));G.setAttribute('normal',new T.BufferAttribute(q.nor,3));G.setIndex(new T.BufferAttribute(q.idx,1));return m?M(G,m,par):G;};
  g.dtF=[g.htBot[0]-hu[0]*53""")
R("dt=etu(g.dtF,bb,GV?[19,17.5]:[23,18],GV?[21,21]:[31,26],12)","dt=etu(g.dtF,bb,MT?[21,19.5]:GV?[19,17.5]:[23,18],MT?[23,23]:GV?[21,21]:[31,26],12)")
# Dämpferaufnahme unter dem Oberrohr
R("    const front=(x,y,z)=>{const s=hs(x,y),o=ho(x,y);return Math.max(body(x,y,z),","""    const lugC=MT?cone([...mt.Q,0],[...mt.Sf,0],22,11):null,lug=(x,y,z)=>{const A=Math.abs(z);return smax(smax(lugC(x,y,0),A-14,5),-Math.max(Math.hypot(x-mt.Sf[0],y-mt.Sf[1])-20,A-9.4),2);};
    const front=(x,y,z)=>{const s=hs(x,y),o=ho(x,y);return Math.max(MT?smin(body(x,y,z),lug(x,y,z),18):body(x,y,z),""")
R("q=smin(q,smin(ss(x,y,A),cs(x,y,A),9),20);return q;","if(MT)q=smin(q,smax(Math.hypot(x-mt.Mp[0],y-mt.Mp[1])-15,A-24.5,3),12);else q=smin(q,smin(ss(x,y,A),cs(x,y,A),9),20);return q;")
R("[g.rAxle[0]-16,Math.min(-36,g.rAxle[1]-20),-78]","[MT?Math.min(-66,g.stTop[0]-40):g.rAxle[0]-16,Math.min(-36,g.rAxle[1]-20),MT?-46:-78]")
R("q=smin(q,el2(Math.hypot(o+7,","if(!MT)q=smin(q,el2(Math.hypot(o+7,")
R("    {drill(rearMat,rear,","""    if(MT){const P=(h,o,z=0)=>v([g.stTop[0]+su[0]*h+su[1]*o,g.stTop[1]+su[1]*h-su[0]*o],z);tube([P(-10,0),P(2,0)],17.2,dk);tube([P(1.8,0),P(3,0)],t=>16.6-1.4*t,blk);for(const s of[1,-1])tube([P(-4,-19,s*1.2),P(-4,-19,s*9)],5.4,dk);tube([P(-4,-19,-10),P(-4,-19,10)],2.8,sil);
    }else{drill(rearMat,rear,""")
# Federgabel statt starrer Gabel
R("    solid((x,y,z)=>{const s=(x-c[0])*d[0]+(y-c[1])*d[1],o=","""    if(MT){const Z=64,sM=mt.Ll*.4,LL=mt.Ll,nk=cone([...g.htBot,0],[...mt.lp(4),0],24,22),so=(x,y)=>[(x-mt.Tp[0])*mt.lu[0]+(y-mt.Tp[1])*mt.lu[1],-(x-mt.Tp[0])*mt.lu[1]+(y-mt.Tp[1])*mt.lu[0]],sA=LL-g.R-17,AR=new T.CatmullRomCurve3([[Z,sM+16],[Z-2,sM-22],[Z-11,sM-52],[Z-29,sA+8],[0,sA],[-20,sA+3]].map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal').getSpacedPoints(26),ar=AR.slice(1).map((b,i)=>cone([AR[i].x,AR[i].y,0],[b.x,b.y,0],9.6,9.6));
      net((x,y,z)=>{const[s,o]=so(x,y),A=Math.abs(z);
        /* Krone: zwei Klemmaugen, dazwischen eine Brücke mit weicher Einschnürung, Hals zum Steuerrohr */
        const eye=smax(Math.hypot(o,A-Z)-22.5,Math.abs(s-7)-19,5),br=smax(smax(Math.abs(o)-(21-3*sm(14,46,A)),Math.abs(s-5)-(18-2.5*sm(14,46,A)),8),A-Z,2);let k=smin(smin(eye,br,12),nk(x,y,z),20);k=Math.max(k,.4-hs(x,y));
        /* Tauchrohre mit Brücke über dem Reifen */
        const t=Math.max(0,Math.min(1,(s-sM)/(LL-sM))),r=21.6-3.4*sm(0,.95,t);let l=smax(Math.hypot(o,A-Z)-r,Math.max(sM-s,s-LL-13),4);l=smin(l,smax(Math.hypot(s-LL,o)-19,Math.abs(A-Z)-17,4),10);let a=1e9;for(const f of ar)a=Math.min(a,f(A,s,(o-7)*.62));l=smin(l,a,9);return Math.min(k,l);},
        [Math.min(g.htBot[0],g.fAxle[0])-46,g.fAxle[1]-30,-90],[Math.max(g.htBot[0],g.fAxle[0])+34,g.htBot[1]+24,90],2.2,cb);
      for(const s of[1,-1]){tube([v(mt.lp(10),Z*s),v(mt.lp(sM+30),Z*s)],17,satin);tube([v(mt.lp(sM-5),Z*s),v(mt.lp(sM+4),Z*s)],t=>19.6+1.4*sm(0,.5,t),blk);
        tube([v(mt.lp(-14),Z*s),v(mt.lp(-9),Z*s)],15.5,blk2);tube([v(mt.lp(-17),Z*s),v(mt.lp(-13),Z*s)],s>0?11:9,s>0?alu:blk);}
    }else solid((x,y,z)=>{const s=(x-c[0])*d[0]+(y-c[1])*d[1],o=""")
# Vario-Stütze
R("  tube([v([g.stTop[0]+3,g.stTop[1]-12])","""  if(MT){const a=g.stTop,b=[a[0]+(g.postTop[0]-a[0])*(g.seat[1]-54-a[1])/(g.postTop[1]-a[1]),g.seat[1]-54],L=Math.hypot(b[0]-a[0],b[1]-a[1]),p=k=>v([a[0]+(b[0]-a[0])*k/L,a[1]+(b[1]-a[1])*k/L]),h=Math.min(55,Math.max(20,L*.35));
    tube([p(-10),p(h)],13.6,cb);tube([p(h-7),p(h+5)],t=>15.4-1.6*sm(.55,1,t),blk);tube([p(h),p(L)],11.4,satin);tube([p(L-16),p(L)],t=>11.8+2.4*sm(0,.7,t),blk2);
  }else tube([v([g.stTop[0]+3,g.stTop[1]-12])""")
# Vorbau mit runder Lenkerklemmung
R("hh=H0+(9.2-H0)*sm(0,1,t)","hh=H0+((MT?16:9.2)-H0)*sm(0,1,t)")
R("let k=smin(stem(x,y,z),bar(x,y,z),44);return k;","if(MT){let k=smin(stem(x,y,z),smax(Math.hypot(x-c[0],y-c[1])-20.6,Math.abs(z)-21,3),9);return smax(k,-Math.max(Math.abs((x-c[0])*d[0]+(y-c[1])*d[1])-.8,17-Math.hypot(x-c[0],y-c[1])),.5);}let k=smin(stem(x,y,z),bar(x,y,z),44);return k;")
R("[A[0]-26,A[1]-30,-178],[c[0]+28,c[1]+26,178],2.4,","[A[0]-26,Math.min(A[1],c[1])-30,MT?-26:-178],[c[0]+28,Math.max(A[1],c[1])+(MT?30:26),MT?26:178],MT?1.5:2.4,")
R("  const bc=g.barC,st=g.sti;","""  if(MT){/* ---- Flatbar mit Rise und Backsweep, Schraubgriffe, Scheibenbremshebel, Schalt- und Stützenhebel ---- */
    const bc=g.barC,G0=g.grip,he=D.bw/2,zh=he-66,gx=z=>G0[0]-.14*(z-zh),gM=new T.MeshStandardMaterial({color:0x1d2024,roughness:.92}),z0=he-131;
    for(const o of[-9,9])for(const y of[13.5,-13.5]){const p=[bc[0]+15.6,bc[1]+y];tube([v([p[0]-3,p[1]],o*1.35),v([p[0]+2.6,p[1]],o*1.35)],3.5,dk);tube([v([p[0],p[1]],o*1.35),v([p[0]+3,p[1]],o*1.35)],1.8,rub);}
    for(const s of[1,-1]){const P=(x,y,z)=>v([x,y],z*s);
      tube([P(bc[0],bc[1],0),P(bc[0],bc[1],22),P(bc[0],bc[1]+1,44),P(bc[0]+(gx(80)-bc[0])*.5,bc[1]+(G0[1]-bc[1])*.5,78),P(gx(116),G0[1]-1,116),P(gx(150),G0[1],150),P(gx(z0),G0[1],z0),P(gx(he-3),G0[1],he-3)],t=>15.9-4.8*sm(.14,.42,t),carb,B,90,true);
      /* Griff: feine Rippen, innen und außen ein Klemmring */
      tube([P(gx(z0+8),G0[1],z0+8),P(gx((z0+he)/2),G0[1],(z0+he)/2),P(gx(he-8),G0[1],he-8)],t=>{const q=(t*30)%1;return 15.4+.9*Math.sin(Math.PI*t)+(q<.62?.8:0);},gM,B,300,true);
      for(const[a,b]of[[z0,z0+9],[he-9,he]])tube([P(gx(a),G0[1],a),P(gx(b),G0[1],b)],16.8,dk,B,2,true);tube([P(gx(he),G0[1],he),P(gx(he+2.5),G0[1],he+2.5)],t=>15-5*t,blk,B,2,true);
      for(const z of[z0+4.5,he-4.5])tube([P(gx(z)+10,G0[1]-14,z),P(gx(z)+11.4,G0[1]-16,z)],2.6,sil);}
    /* Bremsgriff: Klemmschelle, Geberzylinder, Zweifingerhebel (örtlich gebaut: Lenkerachse = z, nach außen positiv) */
    const cz=z0-13,BG=net((x,y,z)=>{const r=Math.hypot(x,y);let d=smax(r-15.6,Math.abs(z)-7,2.5);d=smin(d,smax(cone([10,0,0],[24,1,-6],8,8)(x,y,z),11.6-r,1),5);d=smin(d,cone([25,2,-50],[27,2,2],8.6,10)(x,y,z),6);d=smin(d,smax(Math.hypot(x-36,z-1)-8.4,Math.abs(y+1)-8.6,2.4),7);d=smin(d,smax(Math.hypot(x-25,y-2)-6,Math.abs(z+54)-6,1.5),2);return smax(d,11.2-r,.5);},[-18,-18,-64],[48,18,18],1.3,null,'mtbgriff'),
      hb=new T.CatmullRomCurve3([[36,-1,1],[42,-1,15],[46.5,-1.5,33],[48.5,-2,52],[52,-2,70],[56.5,-2,78]].map(p=>new T.Vector3(...p)),false,'centripetal').getSpacedPoints(22),hr1=t=>4.8-1.6*sm(0,.3,t)+.5*sm(.75,1,t),hc=hb.slice(1).map((b,i)=>cone([hb[i].x,hb[i].y*.5,hb[i].z],[b.x,b.y*.5,b.z],hr1(i/22),hr1((i+1)/22))),
      HB=net((x,y,z)=>{let d=1e9;for(const f of hc)d=Math.min(d,f(x,y*.5,z));return smax(d,Math.abs(y+1.5)-6.4,1.5);},[28,-11,-8],[64,9,84],1.1,null,'mtbhebel'),
      SH=net((x,y,z)=>{const rb=(a,b,c,r)=>{const p=Math.abs(x-a[0])-b[0]+r,q=Math.abs(y-a[1])-b[1]+r,w=Math.abs(z-a[2])-b[2]+r;return Math.hypot(Math.max(p,0),Math.max(q,0),Math.max(w,0))+Math.min(Math.max(p,q,w),0)-r;};let d=rb([4,-23,-24],[17,8,15],6);d=smin(d,cone([4,-14,-10],[2,-12,2],6,5)(x,y,z),5);const p1=smax(cone([-10,-31,-14],[-24,-33,4],7,6)(x,(y+31)*2-31,z),-1e9,1),p2=cone([8,-33,-16],[-4,-37,8],6.5,6)(x,(y+35)*2-35,z);return Math.min(d,p1,p2);},[-36,-46,-44],[26,-4,16],1.3,null,'mtbschalter'),
      DH=net((x,y,z)=>{let d=smax(Math.hypot(x+1,y+17)-8,Math.abs(z+12)-6,2);d=smin(d,cone([-1,-20,-12],[-13,-25,2],5.5,5)(x,y,z),4);return smin(d,cone([-15,-26,6],[-13,-26,24],6.4,6)(x,(y+26)*1.9-26,z),3);},[-30,-36,-24],[14,-4,34],1.3,null,'mtbstuetze'),
      spg=G=>{const C=G.clone();for(const k of['position','normal']){const a=C.attributes[k];for(let i=0;i<a.count;i++)a.setZ(i,-a.getZ(i));}const I=C.index.array;for(let i=0;i<I.length;i+=3){const q=I[i];I[i]=I[i+1];I[i+1]=q;}return C;};
    for(const s of[1,-1]){const W=new T.Group();W.position.set(gx(cz),G0[1],cz*s);W.rotation.z=-.62;B.add(W);const q=G=>s>0?G:spg(G);M(q(BG),blk2,W);M(q(HB),satin,W);cyl(4.4,19,sil,36,-1,1*s,W).rotation.x=0;
      for(const o of[-4,4]){const b=M(new T.CylinderGeometry(2.4,2.4,3,16),sil,W);b.position.set(-14.6,o*0+5*Math.sign(o),0);b.rotation.z=Math.PI/2;}
      const U=new T.Group();U.position.set(gx(cz-26),G0[1],(cz-20)*s);B.add(U);M(q(s>0?SH:DH),s>0?blk2:cb,U);tube([v([0,0],-4),v([0,0],4)],14.2,blk2,U,2,true);
      /* Leitungen: links nach vorn unten zur Gabel, rechts und Stützenzug in den Rahmen */
      const ca=Math.cos(-.62),sa=Math.sin(-.62),l=[gx(cz)+25*ca-2*sa,G0[1]+25*sa+2*ca],zl=(cz-60)*s;
      if(s<0)tube([v(l,zl),v([l[0]+16,l[1]-2],zl+46),v([bc[0]+62,bc[1]-34],-92),v([bc[0]+46,bc[1]-104],-58),v(mt.lp(70,-26),-54),v(mt.lp(mt.Ll*.4+30,-25),-66),v(mt.lp(mt.Ll*.74,-24),-66)],2.6,blk,B,70);
      else tube([v(l,zl),v([l[0]+15,l[1]-3],zl-46),v([bc[0]+48,bc[1]-24],84),v([bc[0]+20,bc[1]-66],44),v([g.htTop[0]-hu[1]*4+hu[0]*42,g.htTop[1]+hu[0]*4+hu[1]*42],21)],2.6,blk,B,60);
      if(s<0)tube([v([gx(cz-40),G0[1]-20],-(cz-46)),v([bc[0]+26,bc[1]-20],-(cz-104)),v([bc[0]+34,bc[1]-52],-62),v([g.htTop[0]-hu[1]*4+hu[0]*42,g.htTop[1]+hu[0]*4+hu[1]*42],-21)],2.1,blk,B,60);}
  }else{const bc=g.barC,st=g.sti;""")
R("  /* Laufräder */\n","  }\n  /* Laufräder */\n")
# Trinkflaschenhalter am Sitzrohr entfallen beim Fully (Dämpfer)
R("for(const k of[222,286])boss(","if(!MT)for(const k of[222,286])boss(")
# Laufräder: breiter Reifen mit groben Stollen, flache breite Felge, größere Scheiben
R("const wheel=c=>{","const wheel=(c,ro=80)=>{const dR=ro-80;")
R("Math.max(13.5,Math.min(26,(R-g.rimR)/2))","Math.max(13.5,Math.min(MT?29.5:26,(R-g.rimR)/2))")
R("      kn(300,0,4.6,5,1.5,0,.78);","      if(MT){kn(92,0,13,7.6,4.2,0,0);kn(92,.24,12,8.4,4,.5,.12);kn(92,.52,11,9,3.8,.02,-.2);kn(92,.86,13,9.5,5,.5,0);kn(92,1.1,8,7,3.6,0,0);}else{kn(300,0,4.6,5,1.5,0,.78);")
R("kn(240,1.05,4,5.4,2.2,.75,0);}","kn(240,1.05,4,5.4,2.2,.75,0);}}")
R("const dp=GV?33:54;lat(GV?","const dp=MT?30:GV?33:54;lat(MT?[[r+10,-14],[r+9,-18.4],[r-2,-19],[r-11,-17.5],[r-dp+5,-8],[r-dp,0],[r-dp+5,8],[r-11,17.5],[r-2,19],[r+9,18.4],[r+10,14]]:GV?")
R("ds.absarc(0,0,80,0,Math.PI*2);const hl=new T.Path();hl.absarc(0,0,64,","ds.absarc(0,0,80+dR,0,Math.PI*2);const hl=new T.Path();hl.absarc(0,0,64+dR,")
R("R1=[76,72,68][i%3]","R1=[76,72,68][i%3]+dR")
R("new T.Vector3(Math.cos(a+.35)*66,Math.sin(a+.35)*66,-39)","new T.Vector3(Math.cos(a+.35)*(66+dR),Math.sin(a+.35)*(66+dR),-39)")
R("spin.f=wheel(g.fAxle);spin.r=wheel(g.rAxle);","spin.f=wheel(g.fAxle,MT?100:80);spin.r=wheel(g.rAxle,MT?90:80);")
# Kettenblatt 34, Kassette 12-fach 10-52, Kette auf einem mittleren Ritzel
R("const ZR=GV?40:50;cog(ZR,2.4,satin,GV?70:86,crank,44.6);","const ZR=MT?34:GV?40:50;cog(ZR,2.4,satin,MT?58:GV?70:86,crank,44.6);")
R("ho.push(sl(q*90+o,q*90+o+w0,50,69,q*90+o-2,q*90+o-2+w1));for(let i=0;i<90;i++)rg.push(pol(74.5,i*4));","ho.push(sl(q*90+o,q*90+o+w0,MT?48.4:50,MT?58:69,q*90+o-2,q*90+o-2+w1));for(let i=0;i<90;i++)rg.push(pol(MT?62.6:74.5,i*4));")
R("sl(q*90-9,q*90+3,46,72.5,q*90-3,q*90+6)","sl(q*90-9,q*90+3,46,MT?60.8:72.5,q*90-3,q*90+6)")
R("new T.TorusGeometry(74,.8,8,90)","new T.TorusGeometry(MT?62.2:74,.8,8,90)")
R("TC=GV?[10,11,12,13,15,17,19,21,24,28,32,38,46]","TC=MT?[10,12,14,16,18,21,24,28,32,38,44,52]:GV?[10,11,12,13,15,17,19,21,24,28,32,38,46]")
R("Zc=i=>56.5-i*(GV?2.75:3)","Zc=i=>56.5-i*(MT?2.95:GV?2.75:3)")
R("    TC.forEach((n,i)=>{const R=rT(n),rn=i?rT(TC[i-1]):0,z=Zc(i);","    TC.forEach((n,i0)=>{const R=rT(n),rn=i0?rT(TC[i0-1]):0,z=Zc(i0),i=MT&&i0?i0+1:i0;")
R("GI=GV?9:7","GI=MT?5:GV?9:7")
# Bremssättel mit vier Kolben
R("  cal(g.fAxle,g.htBot,15.5,true);cal(g.rAxle,[-90,18],10.5,false);","""  if(MT){const cal4=(ax,w,ro,vorn)=>{const rr=[Math.cos(w),Math.sin(w)],tt=rr[0]>0?[-rr[1],rr[0]]:[rr[1],-rr[0]],Z=-40,q=(x,y)=>[ax[0]+rr[0]*(ro+x)+tt[0]*y,ax[1]+rr[1]*(ro+x)+tt[1]*y],rd=p=>{let a=p.map(k=>q(...k));for(let i=0;i<2;i++)a=a.flatMap((b,j)=>{const c=a[(j+1)%a.length];return[[b[0]*.78+c[0]*.22,b[1]*.78+c[1]*.22],[b[0]*.22+c[0]*.78,b[1]*.22+c[1]*.78]];});return a;};
      const bD=[[-23,-27],[-16,-39],[4,-40],[18,-35],[27,-22],[29,-11],[29,12],[27,24],[18,36],[4,41],[-16,40],[-23,28]];
      for(const d of[1,-1]){ex(rd(bD),12,calM,Z+d*11.4,B,2.6,false);for(const[x,y,r]of[[3,-21,11],[3,20,12.5]]){const c=q(x,y);cyl(r+1.4,2.6,calD,...c,Z+d*17.8);cyl(r,4.4,calM,...c,Z+d*18.4);cyl(r*.72,5,sil,...c,Z+d*18.6);cyl(r*.36,5.6,blk,...c,Z+d*18.6);}
        ex(rd([[-10,-14],[24,-14],[24,14],[-10,14]]),3,padM,Z+d*4,B,.4,false);ex(rd([[-10,-13],[22,-13],[22,13],[-10,13]]),2,copM,Z+d*2.2,B,.2,false);}
      for(const y of[-33,34])ex(rd([[-14,y-6],[14,y-6],[14,y+6],[-14,y+6]]),22,calM,Z,B,2,false);
      ex(rd([[22,-9],[36,-8],[39,-3],[39,4],[36,9],[22,10]]),7,alu,Z,B,1,false);for(const y of[-24,26]){const c=q(20,y);cyl(3,30,sil,...c,Z);cyl(1.6,30.6,blk,...c,Z);}
      /* Adapter und Leitungsanschluss */
      ex(rd([[-34,-47],[-14,-46],[-12,-30],[-18,-8],[-18,10],[-12,30],[-14,48],[-34,47],[-30,20],[-30,-18]]),12,calD,Z-15,B,1.6,false);for(const y of[-41,43]){const c=q(-20,y);cyl(5,4,sil,...c,Z-21.4);cyl(2.4,4.6,blk,...c,Z-21.4);}
      {const c=q(6,40);cyl(6.2,7,calD,...c,Z-15);cyl(4,8.6,sil,...c,Z-15);if(vorn)tube([v(c,Z-16),v(q(6,62),Z-19),v(mt.lp(mt.Ll*.74,-24),-66)],2.6,blk,B,30);else tube([v(c,Z-16),v(q(18,66),Z-16),v([ax[0]+(mt.Ser[0]-ax[0])*.52,ax[1]+(mt.Ser[1]-ax[1])*.52-7],-54)],2.6,blk,B,30);}};
    cal4(g.fAxle,Math.atan2(-mt.lu[1],-mt.lu[0])+.62,100,true);cal4(g.rAxle,Math.atan2(mt.Ser[1]-g.rAxle[1],mt.Ser[0]-g.rAxle[0])*.5+Math.atan2(mt.Mp[1]-g.rAxle[1],mt.Mp[0]-g.rAxle[0])*.5-.02,90,false);
  }else{cal(g.fAxle,g.htBot,15.5,true);cal(g.rAxle,[-90,18],10.5,false);}""")
R("for(const s of[1,-1]){cyl(11,5,frame,c[0],c[1],62*s);cyl(6,7,blk,c[0],c[1],62.5*s);}","for(const s of[1,-1]){const zA=MT&&c===g.fAxle?80:62;if(zA===62)cyl(11,5,frame,c[0],c[1],62*s);else cyl(9,4,alu,c[0],c[1],82.4*s);cyl(5,zA===62?7:4,blk,c[0],c[1],(zA===62?62.5:83.2)*s);}")
# Hinterbau mit Dämpfer (letztes Netz)
R("    return{group:B,spin,crank,cs,ped:pd,setChain,frames};}\n  const ped","""    if(MT){const{Ser,Sf,Mp,tu}=mt,a=g.rAxle,L1=Math.hypot(Ser[0]-a[0],Ser[1]-a[1]),L2=Math.hypot(Mp[0]-a[0],Mp[1]-a[1]),e1=L1-g.R,ss=stay(Ser,a,[[0,23.5],[34,24],[Math.max(60,e1-6),36],[e1+40,43],[L1*.62,52],[L1,66]],[9,5.6],[8,6.5]),cS=stay(Mp,a,[[0,32],[18,33.5],[66,42],[150,49.5],[L2*.7,57],[L2,66]],[14,6.6],[10.5,7]),sB=[Ser[0]+(a[0]-Ser[0])*70/L1,Ser[1]+(a[1]-Ser[1])*70/L1];
      net((x,y,z)=>{const A=Math.abs(z);let q=smin(ss(x,y,A),cS(x,y,A),10);q=smin(q,smax(Math.hypot(x-sB[0],y-sB[1])-7,A-32,2),9);q=smin(q,smax(Math.hypot(x-Ser[0],y-Ser[1])-12.5,Math.abs(A-22.5)-6,2.5),5);q=smin(q,smax(Math.hypot(x-Mp[0],y-Mp[1])-15.5,Math.abs(A-32)-6.4,2.5),6);return smin(q,smax(Math.hypot(x-a[0],y-a[1])-17,Math.abs(A-66)-6.5,2.5),12);},
        [a[0]-20,Math.min(a[1],Mp[1])-22,-76],[Math.max(Ser[0],Mp[0])+16,Ser[1]+18,76],2.2,fcl());
      
      /* Drehpunkte: Schrauben in dunklem Metall mit hellem Innensechskant */
      for(const[p,w]of[[Ser,30],[Sf,15.4],[Mp,39.4]]){cyl(5,w*2-2,dk,...p,0);for(const s of[1,-1]){cyl(8.6,2.6,dk,...p,w*s);cyl(6.4,3.4,blk,...p,w*s);cyl(3.4,3.8,dk,...p,w*s);}}
      /* Luftdämpfer nach den Vorlagenfotos: bronzefarbener Schaft und Luftkammer, dunkles Band und Feld, schwarzer Kopf mit Reglern; ohne Schriftzug */
      const W=new T.Group(),L=Math.hypot(Sf[0]-Ser[0],Sf[1]-Ser[1]),q=L/533,la=(p,m)=>M(new T.LatheGeometry(p.map(a=>new T.Vector2(Math.max(.01,a[1]*q),a[0]*q)),56),m,W);W.position.set(Ser[0],Ser[1],0);W.rotation.z=Math.atan2(tu[1],tu[0])-Math.PI/2;B.add(W);
      const brz=new T.MeshPhysicalMaterial({color:0x8d6433,roughness:.32,metalness:.72,clearcoat:.5,clearcoatRoughness:.2,side:T.DoubleSide}),brz2=new T.MeshPhysicalMaterial({color:0x9a713c,roughness:.27,metalness:.78,clearcoat:.6,side:T.DoubleSide}),fld=new T.MeshPhysicalMaterial({color:0x17191c,roughness:.38,clearcoat:.5,side:T.DoubleSide}),kpf=new T.MeshPhysicalMaterial({color:0x1b1e21,roughness:.46,metalness:.3,clearcoat:.35,side:T.DoubleSide}),blau=new T.MeshPhysicalMaterial({color:0x1769c4,roughness:.3,metalness:.6,clearcoat:.5}),rot=new T.MeshPhysicalMaterial({color:0xc01f2e,roughness:.34,metalness:.5,clearcoat:.4}),sk=p=>p.map(a=>[a[0]*q,a[1]*q]);
      /* unteres Auge und Schaft */
      ex(sk([[-28,0],[-20,-20],[0,-28],[20,-20],[28,0],[28,30],[28,44],[-28,44],[-28,30]].reverse()),17,brz2,0,W,2);cyl(8.8,17.6,dk,0,0,0,W);
      la([[36,0],[37,34],[40,37],[182,37],[182,0]],brz2);for(const[y,r]of[[137,37.6],[174,39]]){const o=M(new T.TorusGeometry(r*q,(y>150?3.4:2.3)*q,10,56),rub,W);o.rotation.x=Math.PI/2;o.position.y=y*q;}
      /* Luftkammer */
      la([[178,36],[178,48],[180,50],[208,50],[212,52],[215,58],[218,60],[244,60],[248,59],[256,56.6],[262,56.4],[402,56.4],[409,58],[417,62],[428,63]],brz);
      la([[215.5,58.9],[218,61],[242,61],[244.5,59.8]],fld);la([[311,56.6],[312,57.2],[396,57.2],[397,56.6]],fld);
      /* zwei schmale helle Linien als eigene Grafik, eine kleine Prägung */
      for(const y of[320,388]){const o=M(new T.TorusGeometry(57.1*q,.9*q,6,64),champ2,W);o.rotation.x=Math.PI/2;o.position.y=y*q;}
      /* Kopf: runder Deckel, läuft zum Auge aus */
      la([[425,60],[426,64.5],[430,66],[462,66],[470,63],[478,54],[484,40],[487,0]],kpf);
      ex(sk([[-58,466],[58,466],[50,484],[38,498],[31,514],[29,533],[20,553],[0,561],[-20,553],[-29,533],[-31,514],[-38,498],[-50,484]]),17.6,kpf,0,W,3);cyl(8.6,18.4,dk,0,L,0,W);
      /* Regler auf der Unterseite: Ventilkappe, blauer Hebel, roter Drehknopf */
      {const rh=(x0,x1,y,z,r,m,r2=r)=>{const o=M(new T.CylinderGeometry(r*q,r2*q,(x1-x0)*q,30),m,W);o.rotation.z=Math.PI/2;o.position.set((x0+x1)/2*q,y*q,z);return o;};
        rh(20,62,482,13,10,kpf);rh(40,68,482,13,11.5,rub);for(let i=0;i<14;i++){const a=i/14*Math.PI*2,o=M(new T.BoxGeometry(24*q,1.6*q,1.6*q),kpf,W);o.position.set(55*q,(482+Math.cos(a)*11.5)*q,13+Math.sin(a)*11.5*q);o.rotation.x=a;}
        rh(24,74,502,0,17,kpf);rh(72,76,502,0,21,blau);rh(76,82,502,0,14,blau);rh(82,86,502,0,21,blau);rh(86,99,502,0,25,rot);rh(99,101,502,0,18,blk);
        for(let i=0;i<26;i++){const a=i/26*Math.PI*2,o=M(new T.BoxGeometry(12*q,2.4*q,2*q),rot,W);o.position.set(92.5*q,(502+Math.cos(a)*25)*q,Math.sin(a)*25*q);o.rotation.x=a;}
        const h=M(new T.BoxGeometry(9*q,13*q,48*q),blau,W);h.position.set(79*q,502*q,-34*q);const h2=M(new T.CapsuleGeometry(6.4*q,12*q,6,14),blau,W);h2.position.set(79*q,502*q,-58*q);}
    }
    return{group:B,spin,crank,cs,ped:pd,setChain,frames};}
  const ped""")
# Bremsgriffe 10 Grad nach innen
R("  for(const s of[1,-1]){const z=205*s;tube([","  for(const s of[1,-1]){const z=205*s,Hp=new T.Group(),Hg=new T.Group();Hp.position.set(st[0],0,z);Hp.rotation.y=s*Math.PI/18;Hg.position.set(-st[0],0,-z);Hp.add(Hg);B.add(Hp);tube([")
R("v([st[0]+36,st[1]-16],z+2*s),v([st[0]+50,st[1]-58],z+(GV?9:5)*s)","v([st[0]+36,st[1]-16],z-5*s),v([st[0]+50,st[1]-58],z+(GV?1:-2)*s)")
R("[HL,lnM]]){const o=M(gg,m);","[HL,lnM]]){const o=M(gg,m,Hg);")
R("const o=M(gg[s>0?0:1],m==='cb'?lvM:blk2);","const o=M(gg[s>0?0:1],m==='cb'?lvM:blk2,Hg);")
R("[755,1095]].map(at),16,blk,z,B,1.5,false)","[755,1095]].map(at),16,blk,z,Hg,1.5,false)")
R("2.2,hoodM,z-16.9*s,B,.7,true)","2.2,hoodM,z-16.9*s,Hg,.7,true)")
R("[.55,.55],blk));}","[.55,.55],blk,Hg));}")
R("cyl(1.3,1,led,...at([775,1400]),z-.6*s);}","cyl(1.3,1,led,...at([775,1400]),z-.6*s,Hg);}")
# Sattel nach den Vorlagenfotos: Kurzsattel mit Wabenkanal, Wabenfeld hinten und Lochmuster
t=_();i=t.index("  {const S=g.seat,P=[],I=[],N=72,K=40;");e=t.index("    /* Streben laufen vorn und hinten bis",i)
R(t[i:e],"""  {const S=g.seat,LS=246,ip=(A,x)=>{if(x<=A[0][0])return A[0][1];for(let i=1;i<A.length;i++)if(x<=A[i][0]){const p=A[i-1],q=A[i];let k=(x-p[0])/(q[0]-p[0]);return p[1]+(q[1]-p[1])*k;}return A[A.length-1][1];},gl=(A,x,b)=>(ip(A,x-b)+2*ip(A,x-b/2)+3*ip(A,x)+2*ip(A,x+b/2)+ip(A,x+b))/9;
    /* x = mm ab Hinterkante; halbe Breite, Höhe der Mittellinie, Tiefe der Flanke */
    const WB=[[0,33],[2,39.5],[5,44],[17,55],[27,61.5],[46,69],[66,72.8],[85,70.5],[105,59.5],[124,46.5],[144,36.5],[163,30.2],[183,25.4],[203,22.4],[222,20.4],[238,18.6],[243,16.4],[245,14],[246,12.4]],YM=[[0,1],[6,1.9],[20,2.2],[60,-3],[100,-7],[150,-8],[200,-7.4],[232,-8],[246,-9.4]],TF=[[0,15],[10,17],[35,25],[70,26],[110,19],[150,15],[200,13],[236,12.5],[246,12]],
      bk=(x,m)=>Math.max(.3,Math.min(m,x*.6,(246-x)*.6)),wB=x=>gl(WB,x,bk(x,9)),yM=x=>gl(YM,x,bk(x,12)),tF=x=>gl(TF,x,bk(x,14)),
      /* Ausschnitte: Kanal vorn, Dreieck hinten */
      KA=[[72,0],[73,7.5],[85,14.5],[99,17.6],[125,16.4],[163,12.2],[193,8.6],[202,7.2],[203,0]],DR=[[20,0],[21,25],[25,29],[29,27.6],[57,10.4],[61,8.6],[62,0]],inn=(A,x,z)=>Math.min(ip(A,x)-Math.abs(z),x-A[0][0],A[A.length-1][0]-x),tief=(x,z)=>Math.max(inn(KA,x,z),inn(DR,x,z)),
      crown=(x,z)=>{const q=Math.min(1,Math.abs(z)/wB(x));const e=x<15?(15-x)/15:x>232?(x-232)/14:0;return S[1]+yM(x)-tF(x)*(1-Math.sqrt(Math.max(0,1-Math.pow(q,2.7)))*Math.sqrt(Math.max(0,1-Math.pow(Math.min(1,e),2.6))));},top=(x,z)=>{const d=tief(x,z);return crown(x,z)+.7*sm(-7,-2,d)*sm(3,0,d)-7*sm(-.4,2.4,d);},X0=S[0]-116;
    const N=300,K=132,P=[],C=[],I=[];for(let i=0;i<=N;i++){const f=i/N,x=LS*(.35*f+.65*(.5-.5*Math.cos(Math.PI*f))),w=wB(x);for(let k=0;k<=K;k++){const a=(k/K-.5)*Math.PI,q=.72*Math.sin(a)+.28*(2*k/K-1),z=w*q,d=tief(x,z);P.push(X0+x,top(x,z),z);const c=1-.86*sm(.2,2.2,d);C.push(c,c,c);}}
    for(let i=0;i<N;i++)for(let k=0;k<K;k++){const a=i*(K+1)+k,b=a+1,c=a+K+1;I.push(a,b,c,b,c+1,c);}
    const mkG=(P,I,C)=>{const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));if(C)G.setAttribute('color',new T.Float32BufferAttribute(C,3));G.setIndex(I);G.computeVertexNormals();return G;};
    const pol=new T.MeshPhysicalMaterial({color:0x1c1f22,vertexColors:true,roughness:.74,sheen:.35,sheenRoughness:.55,sheenColor:new T.Color(0x8d949a),side:T.DoubleSide}),dun=new T.MeshStandardMaterial({color:0x050607,roughness:.95}),git=new T.MeshPhysicalMaterial({color:0x2a2e32,roughness:.5,clearcoat:.2}),sha=new T.MeshPhysicalMaterial({color:0x101214,roughness:.38,clearcoat:.4,side:T.DoubleSide});M(mkG(P,I,C),pol);
    /* Schale darunter: schmale Lippe, Unterseite nach oben gewölbt */
    {const P=[],I=[],n=90,K2=36;for(let i=0;i<=n;i++){const f=i/n,x=LS*(.5-.5*Math.cos(Math.PI*f)),w=wB(x),y0=S[1]+yM(x)-tF(x);for(let k=0;k<=K2;k++){const q=2*k/K2-1,a=Math.abs(q),z=q*(w-.3),r=k===0||k===K2||i===0||i===n;P.push(X0+x,r?y0+1:y0-2.6+(tF(x)-6)*Math.sqrt(Math.max(0,1-Math.pow(a,3)))*sm(1,.8,a)*sm(0,16,x)*sm(246,230,x),r?z:z*.995);}}
      for(let i=0;i<n;i++)for(let k=0;k<K2;k++){const a=i*(K2+1)+k,b=a+1,c=a+K2+1;I.push(a,c,b,b,c,c+1);}M(mkG(P,I),sha);}
    const nrm=(x,z)=>{const e=.8;return new T.Vector3(-(crown(x+e,z)-crown(x-e,z))/(2*e),1,-(crown(x,z+e)-crown(x,z-e))/(2*e)).normalize();},Yv=new T.Vector3(0,1,0),inst=(geo,m,L)=>{const o=new T.InstancedMesh(geo,m,L.length);L.forEach((q,i)=>o.setMatrixAt(i,q));o.frustumCulled=false;o.receiveShadow=true;B.add(o);},mat=(x,z,h,sk=1)=>{const n=nrm(x,z);return new T.Matrix4().compose(new T.Vector3(X0+x+n.x*h,crown(x,z)+n.y*h,z+n.z*h),new T.Quaternion().setFromUnitVectors(Yv,n),new T.Vector3(sk,1,sk));};
    /* Wabengitter in beiden Ausschnitten */
    {const p=5.9,sh=new T.Shape(),ho=new T.Path();for(let i=0;i<6;i++){const a=i*Math.PI/3,c=Math.sin(a),s=Math.cos(a),R1=p/Math.sqrt(3)+.12,R2=R1-1.05;i?sh.lineTo(c*R1,s*R1):sh.moveTo(c*R1,s*R1);i?ho.lineTo(c*R2,s*R2):ho.moveTo(c*R2,s*R2);}sh.holes.push(ho);const G=new T.ExtrudeGeometry(sh,{depth:2.6,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,-2.6,0),L=[];
      for(let j=-7;j<=7;j++)for(let i=0;i<40;i++){const x=16+i*p+(j&1?p/2:0),z=j*p*.866;if(tief(x,z)>-1.2)L.push(mat(x,z,-1.7));}inst(G,git,L);}
    /* Lochmuster: hinten weit, zur Nase hin enger; Rand um die Ausschnitte bleibt glatt */
    {const L=[],Mu=[],G=new T.CircleGeometry(1,12).rotateX(-Math.PI/2);let x=8,r=0;while(x<236){const pt=8-3.8*sm(110,215,x),w=wB(x);for(let j=-12;j<=12;j++){const z=(j+(r&1?.5:0))*pt*(x<66?1:.92),a=Math.abs(z);if(a>w*.93-3.2)continue;const d=tief(x,z);if(d>-4.6)continue;if(x>205&&a>w-6)continue;const q=(1.12-.42*sm(110,215,x))*(1-.45*sm(.55,.95,a/w));L.push(mat(x,z,.12,q));Mu.push(mat(x,z,.07,q*1.75));}x+=pt*.55;r++;}
      inst(G,new T.MeshStandardMaterial({color:0x16181a,roughness:.9,transparent:true,opacity:.55,depthWrite:false}),Mu);inst(G,dun,L);}
""")
W();print('ok')
