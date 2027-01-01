import re
s=open('../main.js').read()
i0=s.index("/* feine Stoff- und Hautstruktur");i1=s.index("let legs=[],J=null,HV=null;");i2=s.index("function build(){const r=buildRider(D);");i3=s.index("const at=(A,cd)=>")
A=s[i0:i1];B=s[i2:i3]
def R(t,a,b,n=1):
    assert t.count(a)==n,(t.count(a),a[:110]);return t.replace(a,b)
# --- Bausteine (Stoffe, Aufdrucke)
A=R(A,"const rider=new T.Group();S.add(rider);const bike=buildBike(D);S.add(bike.group);\nconst mk=(g,m,p=rider)=>","let rider=null;\nconst mk=(g,m,p=rider)=>")
i=A.index("const C={skin:");j=A.index("\n",i);A=A[:i]+A[j+1:]
A=re.sub(r"const pfB=.*?\n","const pfB=new T.MeshStandardMaterial({color:0xb9c0c6,roughness:.3,metalness:.9});\n",A)
A=R(A,"const logoTex=(d,color)=>{","const LT={},logoTex=d=>LT[d.length]||(LT[d.length]=logoTex0(d,'#ffffff')),logoTex0=(d,color)=>{")
# --- Aufbau
B=R(B,"function build(){const r=buildRider(D);HV=r.hipV;","function buildFig(D){const legs=[],k=D.k,FU=D.gs?Math.max(26,Math.min(36,D.fu||30)):22.5/k,X0=D.x0,ZL=99/k,r=buildRider(D);rider=new T.Group();const hd=new T.Group();")
B=R(B,"mk(geo(r.hair),mat.hair);mk(geo(r.helmet),mat.helmet);","mk(geo(r.hair),mat.hair,hd);mk(geo(r.helmet),mat.helmet,hd);")
B=R(B,"const hd=new T.Group();hd.position.set(","hd.position.set(")
B=R(B,"l=logoTex(d,'#ffffff')","l=logoTex(d)")
B=R(B,"const o=mk(g,new T.MeshStandardMaterial({map:l.t,transparent:true,roughness:.7,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}));","const o=mk(g,dcl(l.t,'jersey'));")
B=R(B,"lgW=logoTex(WMLOGO,'#0398d2'),lgM=logoTex(WMMARK,'#ffffff'),dm=t=>new T.MeshStandardMaterial({map:t,transparent:true,roughness:.7,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}),dmS=dm(lgW.t),dmH=dm(lgM.t);","lgW=logoTex(WMLOGO),lgM=logoTex(WMMARK),dmS=dcl(lgW.t,'sock'),dmH=dcl(lgM.t,'shorts');")
B=R(B,"G.position.z=99*s;","G.position.z=ZL*s;")
B=R(B,"mk(mirror(h),mat.skin);","mk(mirror(h),mat.skin);const h2=geo(r.hand2);mk(h2,mat.skin);mk(mirror(h2),mat.skin);")
n=B.count("192.3");B=B.replace("192.3","X0");print('X0',n)
B=R(B,"yb=12.6-FU","yb=(D.gs?13.4:12.6)/k-FU,chkP=p=>{for(let q=0;q<2;q++)p=p.flatMap((a,i)=>{const c=p[(i+1)%p.length];return[[a[0]*.75+c[0]*.25,a[1]*.75+c[1]*.25],[a[0]*.25+c[0]*.75,a[1]*.25+c[1]*.75]];});return p;}")
i=B.index("  /* Gelenkpunkte */");B=B[:i]+"""  /* Gelenkpunkte */
  const J=new T.Group();J.visible=false;rider.add(J);const jm=new T.MeshBasicMaterial({color:0xa8325f,depthTest:false,transparent:true}),lm=new T.MeshBasicMaterial({color:0xa8325f,depthTest:false,transparent:true,opacity:.75});J.pts=[0,1,2,3,4,5].map(()=>{const o=new T.Mesh(new T.SphereGeometry(11,20,14),jm);o.renderOrder=9;J.add(o);return o;});J.ln=[0,1,2,3,4].map(()=>{const o=new T.Mesh(new T.CylinderGeometry(3,3,1,8),lm);o.renderOrder=8;J.add(o);return o;});
  J.fix={sh:r.pts.sh,el:r.pts.el,wr:r.pts.wr};rider.scale.setScalar(k);const o=rider;rider=null;return{group:o,legs,J,HV:r.hipV,D,FU,X0,ZL};}
"""
B=R(B,"mk(geo(r.jersey),mat.jersey);","")
B=R(B,"{const g=geo(r.shorts),p=","let B=null;for(const[nz,mt,wf]of[[r.shorts,mat.shorts,r.shortsW],[r.jersey,mat.jersey,r.jerseyW]]){const g=geo(nz),sa=new Float32Array(g.attributes.position.count);g.setAttribute('saum',new T.BufferAttribute(sa,1));const nt=mt===mat.jersey?new Float32Array(sa.length*3):null;if(nt){g.setAttribute('naht',new T.BufferAttribute(nt,3));}const p=")
B=R(B,"const w=r.shortsW(p","if(nt){const v=r.naht(p.getX(i),p.getY(i),p.getZ(i));nt.set(v,i*3);}{const e=r.saum(p.getX(i),p.getY(i),p.getZ(i));sa[i]=mt===mat.jersey?Math.min(60,e):e>900||r.legLoc(0,p.getX(i),p.getY(i),Math.abs(p.getZ(i))-ZL)[0]>.2?-60:Math.min(60,e);}const w=wf(p")
B=R(B,"new T.SkinnedMesh(g,mat.shorts)","new T.SkinnedMesh(g,mt)")
B=R(B,"const B=[0,1,2].map(","B=B||[0,1,2].map(")
B=R(B,"flat([[18,-44,66*s],[27,-66,58.5*s],[45,-86,47*s],[57,-95,28*s],[61,-97,10*s],[61.5,-97,0]],5,hsM);","""{/* Kinnriemen: läuft vom Schloss gerade nach unten und liegt am Kieferwinkel und unter dem Kinnansatz an der Haut an */
        const c=[20,-34],d=[.2,-.98],pt=f=>{const cs=Math.cos(f),sn=Math.sin(f),at=q=>[c[0]+d[0]*q*sn,c[1]+d[1]*q*sn,q*cs];let q=95;while(q>25&&r.headF(...r.toWorld(...at(q)))>2.4)q-=.6;const p=at(q);return[p[0],p[1],p[2]*s];},P=[[18,-44,66*s]];for(let i=0;i<=9;i++)P.push(pt((.3+.7*i/9)*Math.PI/2));flat(P,5,hsM);}""")
B=R(B,"[4,35.5,8,78,3.8],[-10,34,7.4,77,3.6],[-22,27.5,6.8,75.4,3.4],[-30,20,5.4,74,3],[-32,17.6,3,73.6,2.4]]","[5,21,5.4,70.5,3],[-6,17,5,69.5,2.8],[-13,9,4.6,69,2.6],[-15,0,3,68.6,2.2]]")   # Bügel verschwindet zwischen Kopf und Ohrmuschel
B=R(B,"flat([[-34,44,74*s],[-20,8,77*s],[2,-28,73*s],[18,-44,66*s]],5,hsM);","{const za=(X,Y,m)=>{let z=100;while(z>m&&Math.min(r.headF(...r.toWorld(X,Y,z)),r.hairQ(X,Y,z))>2.6)z-=.5;return z*s;};flat([[-41,44,72*s],[-38,24,za(-38,24,66)],[-34,4,za(-34,4,60)],[-26,-13,za(-26,-13,56)],[-14,-27,za(-14,-27,56)],[2,-38,za(2,-38,60)],[18,-44,66*s]],5,hsM);}")   # hinterer Riemen mit Abstand zum Bügelende
B=R(B,"[46,24,11.5,76.6,4.2],[34,26.8,14,77.4,4.4],[20,32,9,78,4],","[46,23.4,11,76.4,4.2],[34,25.6,10.4,78,4],[24,25.6,8.6,78.4,3.9],[16.5,24.6,7.2,77,3.6],[11,23,6.2,73,3.2],")
# Bügel läuft vom Scharnier fast waagerecht zum Ohr
B=R(B,"[[90.5,11,15,66.5,4],[84,13.4,13.5,71.3,5],[79,14.8,12,73.2,4.6]]","[[90.5,13,15,66.5,4],[84,14.4,13.5,71.3,5],[79,15.1,12,73.2,4.6]]")
B=R(B,"[[78.4,15,12,73.4,4.4],[46,23.4,11,76.4,4.2],[34,25.6,10.4,78,4],[24,25.6,8.6,78.4,3.9],[16.5,24.6,7.2,77,3.6],[11,23,6.2,73,3.2],[5,21,5.4,70.5,3],[-6,17,5,69.5,2.8],[-13,9,4.6,69,2.6],[-15,0,3,68.6,2.2]]","[[78.4,15.2,12,73.4,4.4],[46,15.6,11,76.4,4.2],[34,15.6,10.4,78,4],[24,15.4,8.6,78.4,3.9],[16.5,15,7.2,77,3.6],[11,14.4,6.2,73,3.2],[5,13.2,5.4,70.5,3],[-6,9.5,5,69.5,2.8],[-13,2.5,4.6,69,2.6],[-15,-6,3,68.6,2.2]]")
B=R(B,"[[73,16.1,7.2,75.9,.9],[48,23.4,7,78.7,.9]]","[[73,15.5,7.2,75.9,.9],[48,15.6,7,78.7,.9]]")
B=R(B,"16.1+7.3*k","15.5+.1*k")
# Scharnier liegt auf der Rahmenfläche und folgt deren Rundung: endet vorn auf dem Rahmen (nicht im Glas), oben ohne Lücke
B=R(B,"loft([[90.5,13,15,66.5,4],[84,14.4,13.5,71.3,5],[79,15.1,12,73.2,4.6]],s,frM);","""{const RA=OL.slice(3,10),pyY=Y=>40+(34-Y)/.095,kante=Y=>{const q=pyY(Y);for(let i=1;i<RA.length;i++)if(q<=RA[i][1]){const a=RA[i-1],b=RA[i];return a[0]+(b[0]-a[0])*(q-a[1])/(b[1]-a[1]);}return 603;},n=12,P=[],V=[];
      for(let i=0;i<=n;i++){const f=i/n,e=f*f*(3-2*f),y=13.2+1.9*e,h=12.4-.4*e;V.push([[.5,-1.4],[.34,1.9+2*e],[-.34,1.9+2*e],[-.5,-1.4]].map(([c,r])=>{const Y=y+c*h,x0=kante(Y)-25,p=surf(x0+(624-x0)*f,pyY(Y),r);return[p[0],p[1],p[2]*s];}));}
      const qd=(a,b,c,d)=>P.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<n;i++)for(let k=0;k<4;k++)qd(V[i][k],V[i][(k+1)%4],V[i+1][(k+1)%4],V[i+1][k]);qd(...V[0]);qd(...V[n]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();mk(g,frM,hd);}""")
# Kein Schlagschatten von Rumpf und Armen auf der Hose: die Kante sah aus wie eine Beule
B=R(B,"const o=new T.SkinnedMesh(g,mt);o.castShadow=o.receiveShadow=true;","const o=new T.SkinnedMesh(g,mt);o.castShadow=true;o.receiveShadow=mt!==mat.shorts;")
# Hose: Bein anheben = fünf Drehstufen um das Hüftgelenk (nichts sackt ein), Bein strecken = eigener weicherer Verlauf (Knochen 11/12, Gewicht minus Becken)
B=R(B,"si[i*4]=0;si[i*4+1]=p.getZ(i)>0?1:2;sw[i*4]=1-w;sw[i*4+1]=w;","{const u=w*5,j=Math.min(4,Math.floor(u)),e=p.getZ(i)>0?0:5;si[i*4]=j?e+j:0;si[i*4+1]=e+j+1;sw[i*4]=1-(u-j);sw[i*4+1]=u-j;const v=mt===mat.shorts?r.shortsD(p.getX(i),p.getY(i),p.getZ(i)):w;si[i*4+2]=e?12:11;sw[i*4+2]=v;si[i*4+3]=0;sw[i*4+3]=-v;}")
B=R(B,"B=B||[0,1,2].map(","B=B||[0,1,2,3,4,5,6,7,8,9,10,11,12].map(")
B=R(B,"legs[0].hB=B[1];legs[1].hB=B[2];","legs[0].hB=[...B.slice(1,6),B[11]];legs[1].hB=[...B.slice(6,11),B[12]];")
# Brust: Zeichen über Schriftzug, Ärmelbund: Schriftzug rundum außen
B=R(B,"put(WMMARK,34,.195);put(WMLOGO,66,.135);","""put(WMMARK,34,.195);put(WMLOGO,66,.135);
    const netz=(d,nu,nv,W,pt)=>{const l=logoTex(d),H=W*l.ar,P=[],U=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const at=pt((i/nu-.5)*W,(j/nv-.5)*H);let lo=12,hi=at.max;for(let c=0;c<24;c++){const m=(lo+hi)/2;r.jerseyF(...at(m))<0?lo=m:hi=m;}P.push(...at(lo+.9));U.push(i/nu,j/nv);}
      for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();mk(g,dcl(l.t,'jersey')).castShadow=false;};
    const brust=(d,W,tc)=>netz(d,60,14,W,(s,v)=>{const q=t.L*tc+v,f=o=>[r.hip[0]+t.u[0]*q+t.n[0]*o,r.hip[1]+t.u[1]*q+t.n[1]*o,-s];f.max=230;return f;});{const h=D.fem?0:.038;brust(WMMARK,54,.852+h);brust(WMLOGO,134,.775+h);}
    const{A,e}=r.aermel,sh=r.pts.sh;for(const S of[1,-1])netz(WMLOGO,40,8,50,(s,v)=>{const q=e*A.L-14.5-v,w=s/46+.12,f=o=>[0,1,2].map(i=>(sh[i]+A.u[i]*q+A.n[i]*Math.sin(w)*o*S+(i===2?Math.cos(w)*o:0))*(i===2?S:1));f.max=90;return f;});""")
# Gravel-/MTB-Schuh: Sohle in Schuhfarbe, Zweiloch-Platte statt Rennradplatte
B=R(B,"mk(X(og),mat.sole,foot);","mk(X(og),D.gs?mat.shoe:mat.sole,foot);")
B=R(B,"      clt(-34,37,yb,clM);","""      if(D.gs){const S=new T.Shape(chkP([[-26,11],[-17,16.5],[-4,17],[8,13.5],[22,15],[27,9],[27,-9],[22,-15],[8,-13.5],[-4,-17],[-17,-16.5],[-26,-11]]).map(q=>new T.Vector2(...q))),h=-2-yb,g=new T.ExtrudeGeometry(S,{depth:Math.max(2,h-1.6),bevelEnabled:true,bevelSize:.8,bevelThickness:.8,bevelSegments:2}),o=new T.Mesh(g,clM);o.rotation.x=Math.PI/2;o.position.set(X0,-2-.8,-5*s);o.castShadow=true;foot.add(o);}else{
      clt(-34,37,yb,clM);""")
B=R(B,"foot.add(b);foot.add(h);}}","foot.add(b);foot.add(h);}}}")
assert "hipV" in B
head=r"""import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {WMLOGO,WMMARK} from './logo.js';import {hook,mesh0} from './sdf.js';import {buildRider} from './rider.js';import {buildBike} from './bike.js';
/* wimove 3D-Ansicht: Fahrer und Rad aus den Werten der App. Läuft zugleich als Hintergrundprozess (ohne document), der die Netze rechnet. */
const LEER=()=>({pos:new Float32Array(0),nor:new Float32Array(0),col:new Float32Array(0),idx:new Uint32Array(0)});
/* Netze der gewünschten Aufrufe rechnen; was: 'f' = Fahrer, 'r' = Rad */
const rechne=(was,D,q,will,fertig)=>{let n=0;hook.fn=(f,lo,hi,h,col,key)=>{const i=n++;if(!will(was+i,key))return LEER();const m=mesh0(f,lo,hi,h*q,col);fertig(was+i,m,key);return m;};try{was==='f'?buildRider(D):buildBike(D);}finally{hook.fn=null;}};
if(typeof document==='undefined'){
  self.onmessage=e=>{const{id,jobs,q}=e.data;try{for(const{was,D,liste}of jobs){const L=new Set(liste);rechne(was,D,q,i=>L.has(i),(i,m,key)=>self.postMessage({id,i,m}));}self.postMessage({id,ende:1});}catch(x){self.postMessage({id,fehler:String(x&&x.message||x)});}};
}else window.WM3D=(()=>{
"""
mid=r"""
const DC={jersey:[],sock:[],shorts:[]},dcl=(t,k)=>{const m=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.7,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});m.color.copy(aufdruck(k));DC[k].push(m);return m;};
const F={skin:'#cf9471',jersey:'#0398d2',shorts:'#4b5057',helmet:'#f3f5f7',hair:'#4a2d1c',sock:'#f4f5f6',shoe:'#f3f4f3',frame:'#2b3035'};
const hell=c=>{const n=parseInt(c.slice(1),16);return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255)>=150;},aufdruck=k=>new T.Color(hell(F[k])?'#0398d2':'#ffffff');
const farben=c=>{for(const k in F)if(c&&/^#[0-9a-f]{6}$/i.test(c[k]||''))F[k]=c[k];for(const k of['skin','jersey','shorts','helmet','hair','sock','shoe'])mat[k].color.set(F[k]);mat.jersey.sheenColor.set(F.jersey).lerp(col('#ffffff'),.5);mat.shorts.sheenColor.set('#8a96a3');for(const k in DC)DC[k].forEach(m=>m.color.copy(aufdruck(k)));if(rad)rad.frames.forEach(m=>m.color.set(F.frame));};
let rad=null,fig=null;
"""
tail=r"""
const at=(A,cd)=>{const f=((cd%360)+360)%360/5,i=Math.floor(f),k=f-i,a=A[i%72],b=A[(i+1)%72];return a.map((v,j)=>v+(b[j]-v)*k);};
let cd=90,cdRad=null,winkel=false;
function pose(){
  if(fig){const{legs,HV:h,FU,X0,ZL,J,D}=fig,q=[at(D.legs,cd),at(D.far,cd)];
    legs.forEach((l,i)=>{const p=q[i],tA=Math.atan2(p[1]-h[1],p[0]-h[0]),sA=Math.atan2(p[3]-p[1],p[2]-p[0]);l.bT.rotation.z=tA-l.T0;l.bT.position.set(p[0]-l.L*Math.cos(tA),p[1]-l.L*Math.sin(tA),0);{const rz=l.bT.rotation.z;l.hB.forEach((q,j)=>{const f=j===5?(rz<0?1:0):(rz>0?(j+1)/5:0);q.rotation.z=rz*f;q.position.set(h[0]+(l.bT.position.x-h[0])*f,h[1]+(l.bT.position.y-h[1])*f,0);});}l.bS.rotation.z=(sA-l.S0)-(tA-l.T0);
      const f=p[4],c=Math.cos(f),s=Math.sin(f);l.foot.position.set(p[5]-s*FU-c*X0,p[6]+c*FU-s*X0,0);l.foot.rotation.z=f;l.bF.position.copy(l.foot.position);l.bF.rotation.z=f;});
    J.visible=winkel;
    if(winkel){const p=q[0],P=[J.fix.wr,J.fix.el,J.fix.sh,[...D.hip,ZL],[p[7],p[8],ZL],[p[2],p[3],ZL]].map(v=>new T.Vector3(...v));P.forEach((v,i)=>J.pts[i].position.copy(v));for(let i=0;i<5;i++){const a=P[i],d=P[i+1].clone().sub(a),o=J.ln[i];o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,d.length(),1);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());}}}
  if(rad){const C=letzt.R.crank,a=cd*Math.PI/180;[1,-1].forEach((s,i)=>{const w=fig?at(i?fig.D.far:fig.D.legs,cd)[4]:0;rad.ped[i].position.set(Math.sin(a)*C*s,Math.cos(a)*C*s,s*103);rad.ped[i].rotation.z=w;});
    rad.crank.rotation.z=Math.PI/2-a;rad.setChain(a*102);
    if(cdRad!==null){let d=cd-cdRad;d-=360*Math.round(d/360);const w=d*Math.PI/180*2.6;for(const g of[rad.spin.f,rad.spin.r,rad.cs])g.rotation.z-=w;}cdRad=cd;}
}
/* ---------- Anzeige ---------- */
let R=null,rim,fill,S,cam,O,cv,gm,key,box,sagen=()=>{},dirty=0,an=false,laeuft=false,fly=null,sicht='schraeg',M0=null;
function init(ziel,meld){box=ziel;sagen=meld||sagen;cv=document.createElement('canvas');cv.className='v3c';cv.setAttribute('aria-label','3D-Ansicht von Fahrer und Rad, mit Maus oder Finger drehbar');box.prepend(cv);
  R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.localClippingEnabled=true;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02;
  S=new T.Scene();cam=new T.PerspectiveCamera(26,1,50,20000);const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.45;
  key=new T.DirectionalLight(0xfff4e6,2.2);key.position.set(700,2600,1900);key.target.position.set(100,450,0);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-1150,right:1150,top:1250,bottom:-1150,near:500,far:5000});key.shadow.bias=-.0006;key.shadow.normalBias=3;key.shadow.radius=5;S.add(key,key.target);
  rim=new T.DirectionalLight(0xbfe4ff,1.5);rim.position.set(-1800,1500,-1700);S.add(rim);fill=new T.DirectionalLight(0xffffff,.5);fill.position.set(1500,700,1500);S.add(fill);
  gm=new T.Mesh(new T.PlaneGeometry(9000,9000),new T.ShadowMaterial({opacity:.24}));gm.rotation.x=-Math.PI/2;gm.receiveShadow=true;S.add(gm);
  O=new OrbitControls(cam,cv);O.enableDamping=true;O.minDistance=400;O.maxDistance=8000;O.maxPolarAngle=1.62;O.addEventListener('change',()=>dirty=2);O.addEventListener('start',()=>{fly=null;sicht='';box.dispatchEvent(new CustomEvent('v3sicht',{detail:''}));});
  new ResizeObserver(()=>groesse()).observe(box);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();sagen('Die 3D-Ansicht wurde vom Gerät unterbrochen. Bitte zu 2D und zurück wechseln.');});}
const VW={seite:[0,0,1],schraeg:[.72,.26,.82],vorne:[1,.1,.0001],hinten:[-1,.14,.0001],oben:[.0001,1,.12]};
const abst=()=>Math.max(M0.w/Math.max(.2,cam.aspect),M0.h)/2/Math.tan(cam.fov/2*Math.PI/180)*1.04;
const ansicht=(k,jetzt)=>{if(!VW[k]||!M0||!R)return;sicht=k;box.dispatchEvent(new CustomEvent('v3sicht',{detail:k}));const t=new T.Vector3(M0.x,M0.y,0),p=t.clone().add(new T.Vector3(...VW[k]).normalize().multiplyScalar(abst()*({schraeg:1.1,vorne:1.22,hinten:1.22}[k]||1)));if(jetzt||matchMedia('(prefers-reduced-motion: reduce)').matches){cam.position.copy(p);O.target.copy(t);O.update();dirty=2;return;}fly={p0:cam.position.clone(),t0:O.target.clone(),p1:p,t1:t,t:0};};
const groesse=()=>{if(!R||!an)return;const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(sicht)ansicht(sicht,true);O.update();licht();R.render(S,cam);schilder();dirty=2;};/* sofort neu zeichnen: die Größenänderung leert die Zeichenfläche */
let last=0;function loop(t){if(!an){laeuft=false;return;}requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;
  if(fly){fly.t=Math.min(1,fly.t+dt/.7);const e=1-Math.pow(1-fly.t,3),a=new T.Spherical().setFromVector3(fly.p0.clone().sub(fly.t0)),b=new T.Spherical().setFromVector3(fly.p1.clone().sub(fly.t1));let d=b.theta-a.theta;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;O.target.lerpVectors(fly.t0,fly.t1,e);cam.position.setFromSpherical(new T.Spherical(a.radius+(b.radius-a.radius)*e,a.phi+(b.phi-a.phi)*e,a.theta+d*e)).add(O.target);if(fly.t>=1)fly=null;dirty=2;}
  O.update();if(dirty>0){dirty--;licht();R.render(S,cam);schilder();}}
/* Licht wandert mit der Blickrichtung: kommt immer von vorn links oben, der Schatten fällt immer nach hinten */
const licht=()=>{const w=Math.atan2(cam.position.x-O.target.x,cam.position.z-O.target.z),c=Math.cos(w),s=Math.sin(w),mx=M0?M0.x:100,um=(l,x,y,z)=>l.position.set(mx+x*c+z*s,y,z*c-x*s);um(key,-420,2600,1950);key.target.position.set(mx,450,0);um(rim,-1800,1500,-1700);um(fill,1500,700,1500);};
/* Winkelwerte als Schilder an den Gelenken */
let wT=[],wE=[];const schilder=()=>{if(!wE.length)wE=[1,2,3,4,5].map(()=>{const e=document.createElement('span');e.className='v3w';box.append(e);return e;});const v=new T.Vector3(),w=box.clientWidth,h=box.clientHeight;wE.forEach((e,i)=>{const o=winkel&&fig&&wT[i];e.hidden=!o;if(!o)return;if(e.textContent!==o)e.textContent=o;fig.J.pts[i+1].getWorldPosition(v).project(cam);const px=(v.x+1)/2*w,py=(1-v.y)/2*h;if(v.z>1||px<0||px>w-46||py<8||py>h-10){e.hidden=true;return;}/* nur im Bild zeigen */e.style.transform=`translate(${((v.x+1)/2*w+12).toFixed(1)}px,${((1-v.y)/2*h-10).toFixed(1)}px)`;});};
/* ---------- Rechnen im Hintergrund ---------- */
const fest={},KOST={f0:1,f1:1,f2:15,f3:29,f4:1,f5:28,f6:5,f7:16,f8:22,f9:1,f10:3,f11:1,f12:5,r0:2,r1:1,r2:10,r3:1,r4:1,r5:2,r6:1,r7:5,r8:9,r9:2,r10:1,r11:1,r12:8},FESTK=['f4','f5','f10','f11','r7','r8','r9','r10','r11'];
let W=[],wUrl=null,wOk=typeof Worker!=='undefined',lauf=0,fKey='',rKey='',letzt={},soll=null,timer=0,feinF='',feinR='';
const start=async()=>{const n=Math.max(2,Math.min(4,(navigator.hardwareConcurrency||2)-1));const quelle=WM3D_URL;const neu=u=>{const l=[];for(let i=0;i<n;i++)l.push(new Worker(u));return l;};
  const probe=l=>new Promise(ok=>{const t=setTimeout(()=>ok(false),6000);l[0].onerror=()=>{clearTimeout(t);ok(false);};l[0].onmessage=()=>{clearTimeout(t);ok(true);};l[0].postMessage({id:-1,jobs:[],q:1});});
  if(wUrl){W=neu(wUrl);return;}
  for(const mach of[async()=>quelle,async()=>URL.createObjectURL(new Blob([await(await fetch(quelle)).text()],{type:'text/javascript'}))]){try{const u=await mach(),l=neu(u);if(await probe(l)){wUrl=u;W=l;return;}l.forEach(w=>w.terminate());}catch(e){}}wOk=false;};
const stopp=()=>{W.forEach(w=>w.terminate());W=[];};
/* Netze für einen Auftrag besorgen; liefert {f0:…,r0:…} */
const netze=async(auf,q,id)=>{const erg={},festName={},will=[];
  for(const k in KOST){const a=auf.find(j=>j.was===k[0]);if(!a)continue;if(FESTK.includes(k)&&fest[k+a.fest]){erg[k]=fest[k+a.fest];continue;}will.push(k);festName[k]=k+a.fest;}
  const nimm=(i,m)=>{erg[i]=m;if(FESTK.includes(i)&&q<=1)fest[festName[i]]=m;};
  if(wOk&&!W.length)await start();if(id!==lauf)return null;
  if(wOk){const last=W.map(()=>0),L=W.map(()=>[]);will.sort((a,b)=>KOST[b]-KOST[a]).forEach(k=>{let i=last.indexOf(Math.min(...last));L[i].push(k);last[i]+=KOST[k];});
    await Promise.all(W.map((w,i)=>new Promise((ok,nein)=>{if(!L[i].length)return ok();w.onerror=e=>nein(Error(e.message||'Hintergrundprozess'));w.onmessage=e=>{const d=e.data;if(d.id!==id)return;if(d.fehler)nein(Error(d.fehler));else if(d.ende)ok();else nimm(d.i,d.m);};w.abbr=ok;w.postMessage({id,q,jobs:auf.map(a=>({was:a.was,D:a.D,liste:L[i].filter(k=>k[0]===a.was)})).filter(j=>j.liste.length)});})));}
  else for(const k of will){await new Promise(r=>setTimeout(r,12));if(id!==lauf)return null;const a=auf.find(j=>j.was===k[0]);rechne(a.was,a.D,Math.max(q,1.35),i=>i===k,(i,m)=>nimm(i,m));}
  return id===lauf?erg:null;};
const weg=g=>{if(!g)return;S.remove(g);const F0=new Set(Object.values(fest).map(m=>m.pos));g.traverse(o=>{if(o.geometry&&!(o.geometry.attributes.position&&F0.has(o.geometry.attributes.position.array)))o.geometry.dispose();if(o.isInstancedMesh)o.dispose();});};
/* Farben erst zusammen mit der passenden Figur wechseln, damit nicht die alte Figur schon umgefärbt wird */
let farbW=null;const farbeJetzt=()=>{if(farbW){const c=farbW;farbW=null;farben(c);}};
const einbau=(was,D,erg)=>{let n=0;if(was==='f')farbeJetzt();hook.fn=()=>erg[was+(n++)]||LEER();try{
  if(was==='f'){for(const k in DC)DC[k]=[];const a=fig;fig=null;const b=buildFig(D);if(a)weg(a.group);fig=b;S.add(b.group);}
  else{const b=buildBike(D);if(rad)weg(rad.group);rad=b;cdRad=null;S.add(b.group);farben();}}finally{hook.fn=null;}};
const fertigeF=new Map();/* zuletzt gebaute Figuren, z. B. für den Wechsel Mann/Frau */
async function baue(){const id=++lauf,D=soll;if(!D||!an)return;const kf=D.F?JSON.stringify(D.F):'',kr=JSON.stringify(D.R),auf=[];letzt={R:D.R};
  M0=D.M;gm.position.y=D.M.boden;if(!D.F&&fig){weg(fig.group);fig=null;fKey=feinF='';}
  const stufe=async q=>{const j=[];if(D.F&&(q>1?fKey!==kf:feinF!==kf))j.push({was:'f',D:D.F,fest:'|'+!!D.F.fem+Math.round(D.F.F*2)+(D.F.gs?'g'+Math.round(D.F.fu*2):'')+(D.F.fem?JSON.stringify([D.F.head,D.F.chest,D.F.hip]):'')});if(q>1?rKey!==kr:feinR!==kr)j.push({was:'r',D:D.R,fest:D.R.mt?'m':D.R.gv?'g':''});if(!j.length)return true;
    const vor=j.length===1&&j[0].was==='f'&&fertigeF.get(kf),e=vor||await netze(j,q,id);if(!e||id!==lauf)return false;if(q<=1&&e.f0){fertigeF.delete(kf);fertigeF.set(kf,Object.fromEntries(Object.entries(e).filter(([k])=>k[0]==='f')));if(fertigeF.size>3)fertigeF.delete(fertigeF.keys().next().value);}for(const a of j){einbau(a.was,a.D,e);if(a.was==='f'){fKey=kf;if(q<=1)feinF=kf;}else{rKey=kr;if(q<=1)feinR=kr;}}pose();dirty=3;return true;};
  try{const erst=!rad;if(feinF!==kf||feinR!==kr)sagen(erst?'3D-Ansicht wird aufgebaut …':'3D-Ansicht wird angepasst …');
    if(!(D.F&&fertigeF.has(kf)&&rKey===kr)&&!(await stufe(2.3)))return;if(erst){groesse();ansicht(sicht||'schraeg',true);}else if(sicht)ansicht(sicht,true);sagen('3D-Ansicht wird verfeinert …');if(!(await stufe(1)))return;sagen('');}
  catch(e){if(id!==lauf)return;console.error('3D',e);if(wOk&&W.length){stopp();wOk=false;baue();return;}sagen('Die 3D-Ansicht konnte nicht erzeugt werden.');}}
let WM3D_URL='wimove-3d.js';
return{
  /* D = {F: Fahrer oder null, R: Rad, M: Bildmitte} */
  zeige(ziel,url,meld){if(url)WM3D_URL=url;if(!R)init(ziel,meld);an=true;groesse();if(!laeuft){laeuft=true;requestAnimationFrame(loop);}},
  aus(){an=false;lauf++;clearTimeout(timer);if(feinF!==fKey||feinR!==rKey)stopp();},
  daten(D,sofort){soll=D;clearTimeout(timer);const los=()=>{if(W.length&&(W.some(w=>w.abbr)))stopp();baue();};const g=(D.F?JSON.stringify(D.F):'')===feinF&&JSON.stringify(D.R)===feinR&&rad;if(g){if(lauf)lauf++;farbeJetzt();dirty=2;sagen('');return;}timer=setTimeout(los,sofort||!rad||(D.F&&fertigeF.has(JSON.stringify(D.F)))?0:320);},
  kurbel(v){cd=v;pose();dirty=2;},farben(c){farbW=c;if(!fig||!soll||!soll.F||JSON.stringify(soll.F)===fKey){farbeJetzt();dirty=2;}},winkel(v,t){winkel=v;wT=t||[];if(fig&&!v)schilder();pose();dirty=2;},ansicht,
  get bereit(){return!!rad&&feinR===rKey&&feinF===fKey;},get aktiv(){return an;},bild(){licht();R.render(S,cam);return cv.toDataURL('image/png');},_:()=>({T,S,cam,O,R,fig,rad,wOk,W})};
})();
"""
mid+="""
/* Trikotsaum: glatt geschnittene Kante mit feiner Saumlinie, darunter ein schmaler Schatten auf der Hose */
const NAHT=`{float az=abs(vOP.z),k=1.;
#define LI(d,w) (1.-smoothstep((w)*.5,(w)*.5+1.1,abs(d)))
k-=.34*(1.-smoothstep(1.2,2.6,vSaum))+.17*(1.-smoothstep(26.,28.,vSaum))+.22*LI(vSaum-28.,1.3)+.24*LI(vNaht.x,1.1)*(1.-smoothstep(225.,250.,vNaht.z))+.18*(1.-smoothstep(1.,2.4,vNaht.y))+step(12.,vNaht.x)*.5*(1.-smoothstep(1.,1.9,az));
if(vNaht.x<-12.&&vNaht.z<3.)k-=step(az,128.5)*(.44*LI(vNaht.z,1.4)+.12*(1.-smoothstep(0.,9.,-vNaht.z))*step(vNaht.z,0.))+step(vNaht.z,0.)*.22*(LI(az-46.,1.)+LI(az-127.,1.));
diffuseColor.rgb*=max(k,.25);}`;
for(const[m,schnitt,ton]of[[mat.jersey,'if(vSaum<0.||vNaht.y<0.)discard;',NAHT],[mat.shorts,'','']]){const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{o.call(m,s,r);const nj=m===mat.jersey;s.vertexShader='attribute float saum;varying float vSaum;'+(nj?'attribute vec3 naht;varying vec3 vNaht;':'')+'\\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvSaum=saum;'+(nj?'vNaht=naht;':''));s.fragmentShader='varying float vSaum;'+(nj?'varying vec3 vNaht;':'')+'\\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\\n'+schnitt).replace('#include <color_fragment>','#include <color_fragment>\\n'+ton);};m.customProgramCacheKey=()=>'saum'+ton;}
"""
open('main3d.js','w').write(head+A+mid+B+tail)
