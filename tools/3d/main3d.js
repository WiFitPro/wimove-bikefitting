import * as T from 'three';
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
/* feine Stoff- und Hautstruktur über die Position (kein UV nötig) */
const fine=(m,kind)=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vOP;
float hsh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hsh(i),hsh(i+vec3(1,0,0)),f.x),mix(hsh(i+vec3(0,1,0)),hsh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hsh(i+vec3(0,0,1)),hsh(i+vec3(1,0,1)),f.x),mix(hsh(i+vec3(0,1,1)),hsh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
  .replace('#include <color_fragment>','#include <color_fragment>\n'+(kind==='skin'?'float nn=ns(vOP*.09)*.6+ns(vOP*.35)*.4;diffuseColor.rgb*=mix(vec3(.95,.92,.91),vec3(1.05,1.06,1.06),nn);':'float nn=ns(vOP*.05);diffuseColor.rgb*=.96+.08*nn;'))
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(kind==='skin'?'{float a=ns(vOP*.9);vec3 dp=vec3(dFdx(a),dFdy(a),0.);normal=normalize(normal-dp*.10);}':'{float a=sin(vOP.x*1.9+vOP.z*1.1)*sin(vOP.y*1.9-vOP.z*.9);float fd=clamp(1.2-fwidth(vOP.y)*1.1,0.,1.);normal=normalize(normal-vec3(dFdx(a),dFdy(a),0.)*.05*fd);}'));};return m;};
const col=c=>new T.Color(c), mat={skin:fine(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.52,sheen:.35,sheenRoughness:.5,sheenColor:col('#ffb59a'),specularIntensity:.55}),'skin'),
  jersey:fine(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.74,sheen:.22,sheenRoughness:.45,side:T.DoubleSide}),'cloth'),shorts:fine(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.6,sheen:.5,sheenRoughness:.4,side:T.DoubleSide}),'cloth'),
  sock:fine(new T.MeshStandardMaterial({vertexColors:true,roughness:.9,color:0xf4f5f6}),'cloth'),shoe:new T.MeshPhysicalMaterial({vertexColors:true,roughness:.32,clearcoat:.5,clearcoatRoughness:.25,color:0xf3f4f3}),sole:new T.MeshPhysicalMaterial({color:0x16191c,roughness:.35,clearcoat:.6}),
  helmet:new T.MeshPhysicalMaterial({vertexColors:true,roughness:.28,clearcoat:.9,clearcoatRoughness:.12,color:0xf3f5f7}),liner:new T.MeshStandardMaterial({color:0x202428,roughness:.85}),hair:new T.MeshStandardMaterial({vertexColors:true,roughness:.62}),
  lens:new T.MeshPhysicalMaterial({color:0x0b0d10,roughness:.06,metalness:.3,clearcoat:1,side:T.DoubleSide}),strap:new T.MeshStandardMaterial({color:0x15181b,roughness:.8}),dial:new T.MeshStandardMaterial({color:0xc9d0d6,roughness:.3,metalness:.8})};
const geo=m=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(m.pos,3));g.setAttribute('normal',new T.BufferAttribute(m.nor,3));g.setAttribute('color',new T.BufferAttribute(m.col,3));g.setIndex(new T.BufferAttribute(m.idx,1));return g;};
let rider=null;
const mk=(g,m,p=rider)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
const mirror=g=>{const c=g.clone();for(const k of['position','normal']){const a=c.attributes[k];for(let i=0;i<a.count;i++)a.setZ(i,-a.getZ(i));}const ix=c.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t;}return c;};
/* wimove-Zeichen als Aufdruck: Raster auf die Oberfläche gelegt */
const LT={},logoTex=d=>LT[d.length]||(LT[d.length]=logoTex0(d,'#ffffff')),logoTex0=(d,color)=>{const n=d.match(/-?\d+(\.\d+)?/g).map(Number);let a=1e9,b=1e9,c=-1e9,e=-1e9;for(let i=0;i<n.length-1;i+=2){a=Math.min(a,n[i]);c=Math.max(c,n[i]);b=Math.min(b,n[i+1]);e=Math.max(e,n[i+1]);}const w=c-a,h=e-b,k=1024/w,cv=document.createElement('canvas');cv.width=1024;cv.height=Math.ceil(h*k);const g=cv.getContext('2d');g.scale(k,k);g.translate(-a,-b);g.fillStyle=color;g.fill(new Path2D(d),'evenodd');const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{t,ar:h/w};};
const decal=(f,o,u,n,len0,ar,flip)=>{const nu=36,nv=10,P=[],U=[],I=[],W=len0,H=len0*ar;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=(i/nu-.5)*W,q=(j/nv-.5)*H,x=o[0]+u[0]*p+n[0]*q,y=o[1]+u[1]*p+n[1]*q;let z=95;while(z>0&&f(x,y,z)>0)z-=1;let lo=z,hi=z+1;for(let k=0;k<8;k++){const m=(lo+hi)/2;f(x,y,m)>0?hi=m:lo=m;}P.push(x,y,lo+.9);U.push(i/nu,flip?1-j/nv:j/nv);}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g;};
const pfB=new T.MeshStandardMaterial({color:0xb9c0c6,roughness:.3,metalness:.9});

const DC={jersey:[],sock:[],shorts:[]},dcl=(t,k)=>{const m=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.7,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});m.color.copy(aufdruck(k));DC[k].push(m);return m;};
const F={skin:'#cf9471',jersey:'#0398d2',shorts:'#4b5057',helmet:'#f3f5f7',hair:'#4a2d1c',sock:'#f4f5f6',shoe:'#f3f4f3',frame:'#2b3035'};
const hell=c=>{const n=parseInt(c.slice(1),16);return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255)>=150;},aufdruck=k=>new T.Color(hell(F[k])?'#0398d2':'#ffffff');
const farben=c=>{for(const k in F)if(c&&/^#[0-9a-f]{6}$/i.test(c[k]||''))F[k]=c[k];for(const k of['skin','jersey','shorts','helmet','hair','sock','shoe'])mat[k].color.set(F[k]);mat.jersey.sheenColor.set(F.jersey).lerp(col('#ffffff'),.5);mat.shorts.sheenColor.set('#8a96a3');for(const k in DC)DC[k].forEach(m=>m.color.copy(aufdruck(k)));if(rad)rad.frames.forEach(m=>m.color.set(F.frame));};
let rad=null,fig=null;

/* Trikotsaum: glatt geschnittene Kante mit feiner Saumlinie, darunter ein schmaler Schatten auf der Hose */
const NAHT=`{float az=abs(vOP.z),k=1.;
#define LI(d,w) (1.-smoothstep((w)*.5,(w)*.5+1.1,abs(d)))
k-=.34*(1.-smoothstep(1.2,2.6,vSaum))+.17*(1.-smoothstep(26.,28.,vSaum))+.22*LI(vSaum-28.,1.3)+.24*LI(vNaht.x,1.1)*(1.-smoothstep(225.,250.,vNaht.z))+.18*(1.-smoothstep(1.,2.4,vNaht.y))+step(12.,vNaht.x)*.5*(1.-smoothstep(1.,1.9,az));
if(vNaht.x<-12.&&vNaht.z<3.)k-=step(az,128.5)*(.44*LI(vNaht.z,1.4)+.12*(1.-smoothstep(0.,9.,-vNaht.z))*step(vNaht.z,0.))+step(vNaht.z,0.)*.22*(LI(az-46.,1.)+LI(az-127.,1.));
diffuseColor.rgb*=max(k,.25);}`;
for(const[m,schnitt,ton]of[[mat.jersey,'if(vSaum<0.||vNaht.y<0.)discard;',NAHT],[mat.shorts,'','']]){const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{o.call(m,s,r);const nj=m===mat.jersey;s.vertexShader='attribute float saum;varying float vSaum;'+(nj?'attribute vec3 naht;varying vec3 vNaht;':'')+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSaum=saum;'+(nj?'vNaht=naht;':''));s.fragmentShader='varying float vSaum;'+(nj?'varying vec3 vNaht;':'')+'\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+schnitt).replace('#include <color_fragment>','#include <color_fragment>\n'+ton);};m.customProgramCacheKey=()=>'saum'+ton;}
function buildFig(D){const legs=[],k=D.k,FU=D.gs?Math.max(26,Math.min(36,D.fu||30)):22.5/k,X0=D.x0,ZL=99/k,r=buildRider(D);rider=new T.Group();const hd=new T.Group();
  mk(geo(r.armR),mat.skin);mk(geo(r.armL),mat.skin);const h=geo(r.hand);mk(h,mat.skin);mk(mirror(h),mat.skin);const h2=geo(r.hand2);mk(h2,mat.skin);mk(mirror(h2),mat.skin);mk(geo(r.skinHead),mat.skin);mk(geo(r.hair),mat.hair,hd);mk(geo(r.helmet),mat.helmet,hd);
  /* wimove-Zeichen und Schriftzug auf der mittleren Rückentasche */
  {const t=r.torso,put=(d,W,tc)=>{const l=logoTex(d),nu=40,nv=14,P=[],U=[],I=[],H=W*l.ar;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const z=(i/nu-.5)*W,q=t.L*tc+(j/nv-.5)*H,at=o=>[r.hip[0]+t.u[0]*q-t.n[0]*o,r.hip[1]+t.u[1]*q-t.n[1]*o,z];let lo=20,hi=220;for(let k=0;k<24;k++){const c=(lo+hi)/2;r.jerseyF(...at(c))<0?lo=c:hi=c;}P.push(...at(lo+.9));U.push(i/nu,j/nv);}
      for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
      const o=mk(g,dcl(l.t,'jersey'));o.castShadow=false;};
    put(WMMARK,34,.195);put(WMLOGO,66,.135);
    const netz=(d,nu,nv,W,pt)=>{const l=logoTex(d),H=W*l.ar,P=[],U=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const at=pt((i/nu-.5)*W,(j/nv-.5)*H);let lo=12,hi=at.max;for(let c=0;c<24;c++){const m=(lo+hi)/2;r.jerseyF(...at(m))<0?lo=m:hi=m;}P.push(...at(lo+.9));U.push(i/nu,j/nv);}
      for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();mk(g,dcl(l.t,'jersey')).castShadow=false;};
    const brust=(d,W,tc)=>netz(d,60,14,W,(s,v)=>{const q=t.L*tc+v,f=o=>[r.hip[0]+t.u[0]*q+t.n[0]*o,r.hip[1]+t.u[1]*q+t.n[1]*o,-s];f.max=230;return f;});{const h=D.fem?0:.038;brust(WMMARK,54,.852+h);brust(WMLOGO,134,.775+h);}
    const{A,e}=r.aermel,sh=r.pts.sh;for(const S of[1,-1])netz(WMLOGO,40,8,50,(s,v)=>{const q=e*A.L-14.5-v,w=s/46+.12,f=o=>[0,1,2].map(i=>(sh[i]+A.u[i]*q+A.n[i]*Math.sin(w)*o*S+(i===2?Math.cos(w)*o:0))*(i===2?S:1));f.max=90;return f;});}
  /* Brille, Riemen */
  hd.position.set(r.head.E[0],r.head.E[1],0);hd.rotation.z=r.head.ph;rider.add(hd);
  /* Sonnenbrille nach den drei Vorlagenfotos: hohe Einscheibe im Vollrahmen, orange verspiegelt, kantige Bügel; ohne Logo und Schriftzug */
  {const OL=[[0,40],[200,52],[330,80],[430,112],[510,155],[560,225],[592,300],[603,380],[605,480],[603,570],[588,607],[530,622],[400,633],[320,634],[240,628],[188,610],[155,565],[112,465],[70,370],[50,325],[32,311],[0,309]];
    const surf=(px,py,r)=>{const z=px*.1144,y=34-(py-40)*.095,t=Math.asin(Math.max(-.97,Math.min(.97,z/78)));return[43.5+(84+r)*Math.cos(t)-(34-y)*.1,y,(78+r)*Math.sin(t)];};
    const frM=new T.MeshPhysicalMaterial({color:0x0d0f11,roughness:.22,clearcoat:.8,clearcoatRoughness:.15,side:T.DoubleSide}),rbM=new T.MeshStandardMaterial({color:0x1b1e21,roughness:.75});
    /* Scheibe */
    const ip=(L,x)=>{for(let i=1;i<L.length;i++)if(x<=L[i][0]){const a=L[i-1],b=L[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]||1);}return L[L.length-1][1];},UP=OL.slice(0,8),LO=OL.slice(9).reverse();
    {const P=[],I=[],C=[],nu=240,nv=20,mx=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t),st=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const px=(i/nu*2-1)*596,q=Math.abs(px),a=ip(UP,q)+6,b=ip(LO,q)-6,py=a+(b-a)*j/nv;P.push(...surf(px,py,-.6));let c=mx([.90,.40,.17],[.93,.57,.2],st(250,520,q));c=mx(c,[.94,.76,.3],st(480,596,q));const bar=(1-st(27,38,q))*(1-st(250,285,py));c=mx(c,[.55,.12,.07],bar*.7);C.push(...c.map(v=>Math.pow(v,2.2)));}
      for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;I.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
      mk(g,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.13,metalness:.12,clearcoat:1,clearcoatRoughness:.04,side:T.DoubleSide}),hd);}
    /* Rahmen: umlaufendes Profil */
    {const full=[...OL,...OL.slice(1,-1).reverse().map(p=>[-p[0],p[1]])],cv=new T.CatmullRomCurve3(full.map(p=>new T.Vector3(p[0],p[1],0)),true,'centripetal'),N=360,Q=cv.getSpacedPoints(N).slice(0,N),P=[],I=[],S=[[0,.2],[.12,1.2],[.5,1.6],[.88,1.2],[1,.2],[1,-2.6],[.8,-3.2],[.2,-3.2],[0,-2.6]],K=S.length;
      for(let i=0;i<N;i++){const p=Q[i],a=Q[(i+N-2)%N],b=Q[(i+2)%N],l=Math.hypot(b.x-a.x,b.y-a.y),n=[-(b.y-a.y)/l,(b.x-a.x)/l],q=Math.abs(p.x),sq=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);},lo=sq(280,420,p.y),cut=(1-sq(150,300,q))*lo,w=(31-10*lo)+9*Math.max(cut,p.y>300&&q<60?1:0)+17*sq(480,600,q)*(.55+.45*lo);for(const[u,r]of S)P.push(...surf(p.x+n[0]*u*w,p.y+n[1]*u*w,r));}
      for(let i=0;i<N;i++)for(let k=0;k<K;k++){const a=i*K+k,b=i*K+(k+1)%K,c=((i+1)%N)*K+k,d=((i+1)%N)*K+(k+1)%K;I.push(a,b,c,b,d,c);}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();mk(g,frM,hd);}
    /* Bügel: kantig mit Knick, geriffeltes Einlegefeld */
    const loft=(St,s,mt)=>{const V=St.map(([x,y,h,z,t])=>[[x,y+h*.5,z-t*.5],[x,y+h*.34,z+t*.5],[x,y-h*.34,z+t*.5],[x,y-h*.5,z-t*.5]].map(p=>[p[0],p[1],p[2]*s])),P=[],qd=(a,b,c,d)=>P.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<V.length-1;i++)for(let k=0;k<4;k++)qd(V[i][k],V[i][(k+1)%4],V[i+1][(k+1)%4],V[i+1][k]);qd(...V[0]);qd(...V[V.length-1]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();return mk(g,mt,hd);};
    for(const s of[1,-1]){{const RA=OL.slice(3,10),pyY=Y=>40+(34-Y)/.095,kante=Y=>{const q=pyY(Y);for(let i=1;i<RA.length;i++)if(q<=RA[i][1]){const a=RA[i-1],b=RA[i];return a[0]+(b[0]-a[0])*(q-a[1])/(b[1]-a[1]);}return 603;},n=12,P=[],V=[];
      for(let i=0;i<=n;i++){const f=i/n,e=f*f*(3-2*f),y=13.2+1.9*e,h=12.4-.4*e;V.push([[.5,-1.4],[.34,1.9+2*e],[-.34,1.9+2*e],[-.5,-1.4]].map(([c,r])=>{const Y=y+c*h,x0=kante(Y)-25,p=surf(x0+(624-x0)*f,pyY(Y),r);return[p[0],p[1],p[2]*s];}));}
      const qd=(a,b,c,d)=>P.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<n;i++)for(let k=0;k<4;k++)qd(V[i][k],V[i][(k+1)%4],V[i+1][(k+1)%4],V[i+1][k]);qd(...V[0]);qd(...V[n]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();mk(g,frM,hd);}loft([[78.4,15.2,12,73.4,4.4],[46,15.6,11,76.4,4.2],[34,15.6,10.4,78,4],[24,15.4,8.6,78.4,3.9],[16.5,15,7.2,77,3.6],[11,14.4,6.2,73,3.2],[5,13.2,5.4,70.5,3],[-6,9.5,5,69.5,2.8],[-13,2.5,4.6,69,2.6],[-15,-6,3,68.6,2.2]],s,frM);
      loft([[73,15.5,7.2,75.9,.9],[48,15.6,7,78.7,.9]],s,rbM);for(let i=0;i<14;i++){const x=72-i*1.78,k=(73-x)/25;const o=new T.Mesh(new T.BoxGeometry(.6,4.6,.5),frM);o.position.set(x,15.5+.1*k,(76.4+2.8*k)*s);o.rotation.z=-.28;hd.add(o);}}
    /* Nasenauflagen */
    const hsM=new T.MeshStandardMaterial({color:0x9da2a6,roughness:.85}),hrM=new T.MeshPhysicalMaterial({color:0xdfe3e6,roughness:.45});
    const tb=(pts,rr,m)=>{const g2=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),50,rr,8);return mk(g2,m,hd);};
    for(const s of[1,-1])tb([[120.5,4,6*s],[119,-2,8.2*s],[118,-9,10.8*s],[117,-15,13*s]],2,rbM);
    for(const s of[1,-1]){
      const flat=(pts,w,mt=mat.strap)=>{const o=tb(pts,1,mt);const p=o.geometry.attributes.position,n=o.geometry.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*w,p.getY(i)+n.getY(i)*w*.5,p.getZ(i)+n.getZ(i)*.4);};
      flat([[58,46,74*s],[46,12,73*s],[29,-24,71*s],[18,-44,66*s]],5,hsM);{const za=(X,Y,m)=>{let z=100;while(z>m&&Math.min(r.headF(...r.toWorld(X,Y,z)),r.hairQ(X,Y,z))>2.6)z-=.5;return z*s;};flat([[-41,44,72*s],[-38,24,za(-38,24,66)],[-34,4,za(-34,4,60)],[-26,-13,za(-26,-13,56)],[-14,-27,za(-14,-27,56)],[2,-38,za(2,-38,60)],[18,-44,66*s]],5,hsM);}{/* Kinnriemen: läuft vom Schloss gerade nach unten und liegt am Kieferwinkel und unter dem Kinnansatz an der Haut an */
        const c=[20,-34],d=[.2,-.98],pt=f=>{const cs=Math.cos(f),sn=Math.sin(f),at=q=>[c[0]+d[0]*q*sn,c[1]+d[1]*q*sn,q*cs];let q=95;while(q>25&&r.headF(...r.toWorld(...at(q)))>2.4)q-=.6;const p=at(q);return[p[0],p[1],p[2]*s];},P=[[18,-44,66*s]];for(let i=0;i<=9;i++)P.push(pt((.3+.7*i/9)*Math.PI/2));flat(P,5,hsM);}
      {const o=new T.Mesh(new T.BoxGeometry(13,9,5),hsM);o.position.set(18,-46,66.5*s);o.rotation.z=-1;hd.add(o);}}
    /* Kopfring mit Drehrad */
    {const P=[];for(let i=0;i<=24;i++){const t=(i/24*2-1)*1.75,c=Math.cos(t);P.push([16-97*c,9+30*Math.pow(1-Math.max(0,c),1.6),Math.sin(t)*75]);}const o=tb(P,1,hrM),p=o.geometry.attributes.position,n=o.geometry.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*.8,p.getY(i)+n.getY(i)*4.5,p.getZ(i)+n.getZ(i)*.8);
      const sh=new T.Shape();for(let i=0;i<56;i++){const r=i%2?10.6:11.8,t=i/56*Math.PI*2;sh[i?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r);}const w=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:5,bevelEnabled:false}),hrM);w.rotation.y=-Math.PI/2;w.position.set(-80,8,0);hd.add(w);const c=new T.Mesh(new T.CylinderGeometry(8,8.6,2,32),hsM);c.rotation.z=Math.PI/2;c.position.set(-86,8,0);hd.add(c);
      /* zwei Riemen vom Kopfring nach oben in den Helm, direkt auf dem Hinterkopf geführt */
      const auf=(y,z)=>{let lo=-20,hi=-140;for(let i=0;i<22;i++){const q=(lo+hi)/2;if(r.hairQ(q,y,z)<0)lo=q;else hi=q;}return lo;};
      for(const s of[1,-1]){const pts=[];for(let i=0;i<=8;i++){const t=i/8,y=9+47*t,z=(19+19*t)*s;pts.push([auf(y,z)-1.6,y,z]);}const o=tb(pts,1,hrM),p=o.geometry.attributes.position,n=o.geometry.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*.3,p.getY(i)+n.getY(i)*1.8,p.getZ(i)+n.getZ(i)*1.8);}}}
  /* Beine */
  const clM=new T.MeshStandardMaterial({color:0x17191c,roughness:.6,side:T.DoubleSide}),clY=new T.MeshStandardMaterial({color:0xd9a21b,roughness:.55,side:T.DoubleSide});
  const pfM=new T.MeshStandardMaterial({color:0x9aa3aa,roughness:.8});
  const lgW=logoTex(WMLOGO),lgM=logoTex(WMMARK),dmS=dcl(lgW.t,'sock'),dmH=dcl(lgM.t,'shorts');
  const sg=geo(r.legSkin),kg=geo(r.sock),fg=geo(r.shoe),og=geo(r.sole),b=r.bind,A=r.kneeAxis;
  const wts=(g,all)=>{const p=g.attributes.position,n=p.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){const d=(p.getX(i)-b.knee[0])*A[0]+(p.getY(i)-b.knee[1])*A[1];let w=all??(()=>{const t=Math.min(1,Math.max(0,d/104+.5));return t*t*(3-2*t);})();si[i*4]=0;si[i*4+1]=1;sw[i*4]=1-w;sw[i*4+1]=w;}g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));};
  const T0=Math.atan2(b.knee[1]-b.hip[1],b.knee[0]-b.hip[0]),S0=Math.atan2(b.ank[1]-b.knee[1],b.ank[0]-b.knee[0]);
  for(const s of[1,-1]){const G=new T.Group();G.position.z=ZL*s;rider.add(G);const bT=new T.Bone(),bS=new T.Bone();bT.position.set(b.hip[0],b.hip[1],0);bS.position.set(b.knee[0]-b.hip[0],b.knee[1]-b.hip[1],0);bT.add(bS);G.add(bT);const bF=new T.Bone(),l90=D.legs[18];bF.rotation.z=l90[4];bF.position.set(l90[5]-Math.sin(l90[4])*FU-Math.cos(l90[4])*X0,l90[6]+Math.cos(l90[4])*FU-Math.sin(l90[4])*X0,0);G.add(bF);
    const X=g=>s>0?g:mirror(g),ms=[];const TH=r.limb.th2,SH=r.limb.shk,neg=v=>[-v[0],-v[1],0],atL=(L,a,t,o)=>[a[0]+L.u[0]*L.L*t+L.n[0]*o,a[1]+L.u[1]*L.L*t+L.n[1]*o];
    const dS=decal(r.sockF,atL(SH,b.knee,.775,0),neg(SH.u),neg(SH.n),82,lgW.ar,s<0),dH=decal(r.shortsF,atL(TH,b.hip,.743,14),TH.n,TH.u,40,lgM.ar,s<0);
    for(const[g0,m,w]of[[sg,mat.skin],[kg,mat.sock,1],[dS,dmS,1],[dH,dmH,0]]){const g=X(g0);wts(g,w);if(m===mat.sock){const p=g.attributes.position,I=g.attributes.skinIndex,Wt=g.attributes.skinWeight;for(let i=0;i<p.count;i++){const t=Math.min(1,Math.max(0,(r.footL(p.getX(i),p.getY(i))[1]-92)/58)),k=1-t*t*(3-2*t);I.setZ(i,2);Wt.setXYZ(i,0,1-k,k);}}const o=new T.SkinnedMesh(g,m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;G.add(o);ms.push(o);}
    G.updateMatrixWorld(true);const sk=new T.Skeleton([bT,bS,bF]);ms.forEach(o=>o.bind(sk,o.matrixWorld));
    const foot=new T.Group();G.add(foot);mk(X(fg),mat.shoe,foot);mk(X(og),D.gs?mat.shoe:mat.sole,foot);
    /* Schuh nach den Vorlagenfotos: zwei Drehräder außen, Zugseile mit Umlenkern, Schnalle, Wabenperforation, Fersennaht; ohne Schriftzug */
    {const F=D.F,wM=new T.MeshPhysicalMaterial({color:0xe6eaed,roughness:.4,clearcoat:.4}),dM=new T.MeshPhysicalMaterial({color:0xe3ebf3,roughness:.38,clearcoat:.4}),cM=new T.MeshStandardMaterial({color:0xc3ced8,roughness:.6}),nM=new T.MeshStandardMaterial({color:0xaab4bc,roughness:.8}),hM=new T.MeshStandardMaterial({color:0x79838b,roughness:.9}),W=(p,n,h)=>new T.Vector3(p[0]+n[0]*h,p[1]+n[1]*h,(p[2]+n[2]*h)*s);
      const top=(t,z)=>{const x=t*F,y=r.shoeTop(x,z);return[x,y,z];},side=(x,y,q)=>[x,y,r.shoeSurf(x,y,q)];
      const line=(pts,rr,m,lift)=>{const V=pts.map(p=>W(p,r.shoeN(...p),lift));const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(V,false,'centripetal'),V.length*4,rr,8),m);o.castShadow=true;foot.add(o);};
      const between=(a,b,n=9)=>{const o=[];for(let i=0;i<=n;i++){const t=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n;const p=top(t,z);if(p[1]!=null)o.push(p);}return o;};
      const cord=P=>{for(let i=1;i<P.length;i++){const q=between(P[i-1],P[i]);if(q.length<2)continue;const A=q[0],B=q[q.length-1],nq=q.map((p,k)=>{const u=k/(q.length-1);return[p[0],Math.max(p[1],A[1]+(B[1]-A[1])*u),p[2]];});line(nq,.8,cM,1.3);}};
      const basis=(o,n)=>{const N=new T.Vector3(n[0],n[1],n[2]*s).normalize();o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),N);};
      const dial=p=>{const n=r.shoeN(...p),g=new T.Group();g.position.copy(W(p,n,-1));basis(g,n);foot.add(g);const add=(geo,y,m)=>{const o=new T.Mesh(geo,m);o.position.y=y;o.castShadow=o.receiveShadow=true;g.add(o);return o;};
        add(new T.CylinderGeometry(14.6,16.4,3.4,40),1.4,wM);const sh=new T.Shape(),k=44;for(let i=0;i<k*2;i++){const a=i/k*Math.PI,q=i%2?12.5:13.2;sh[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}
        const e=add(new T.ExtrudeGeometry(sh,{depth:5.4,bevelEnabled:false}),3.2,dM);e.rotation.x=-Math.PI/2;add(new T.CylinderGeometry(12.1,13.1,1.3,48),9.1,dM);add(new T.CylinderGeometry(11,12.1,.7,48),10.1,dM);};
      const pf=top(.643,30.5),pr=side(.372*F,59,1);dial(pf);dial(pr);
      cord([[.655,22],[.736,7],[.752,8]]);cord([[.752,8],[.764,22.5]]);cord([[.764,22.5],[.785,22]]);cord([[.785,22],[.788,-1]]);cord([[.655,20],[.706,-3]]);
      cord([[.42,27],[.505,28],[.565,12.5]]);cord([[.565,12.5],[.602,11.5]]);cord([[.602,11.5],[.545,30]]);cord([[.42,26],[.452,18]]);
      /* Umlenker */
      for(const[t,z,a]of[[.745,7.5,0],[.775,23,0],[.788,-2.5,1],[.706,-5,1],[.585,10.5,0],[.507,29,1],[.545,31,1]]){const p=top(t,z);if(p[1]==null)continue;const n=r.shoeN(...p),o=new T.Mesh(new T.CapsuleGeometry(1.7,a?2.4:6.5,4,10),wM),N=new T.Vector3(n[0],n[1],n[2]*s).normalize(),X1=new T.Vector3(1,0,0).addScaledVector(N,-N.x).normalize();o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),X1);o.position.copy(W(p,n,.9));o.castShadow=true;foot.add(o);}
      /* Schnalle */
      {const p=top(.482,18),n=r.shoeN(...p),rr=(w,h,q,S)=>{S.moveTo(-w+q,-h);S.lineTo(w-q,-h);S.quadraticCurveTo(w,-h,w,-h+q);S.lineTo(w,h-q);S.quadraticCurveTo(w,h,w-q,h);S.lineTo(-w+q,h);S.quadraticCurveTo(-w,h,-w,h-q);S.lineTo(-w,-h+q);S.quadraticCurveTo(-w,-h,-w+q,-h);return S;};const S=rr(11,5.4,2.6,new T.Shape());S.holes.push(rr(7.4,1.9,1.8,new T.Path()));
        const o=new T.Mesh(new T.ExtrudeGeometry(S,{depth:1.3,bevelEnabled:true,bevelSize:.5,bevelThickness:.5,bevelSegments:2}),dM),N=new T.Vector3(n[0],n[1],n[2]*s).normalize(),X1=new T.Vector3(1,0,0).addScaledVector(N,-N.x).normalize(),Y1=new T.Vector3().crossVectors(N,X1);o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X1,Y1,N));o.position.copy(W(p,n,.6));o.castShadow=true;foot.add(o);}
      /* Überlappung des Schafts, Fersennaht */
      line([[.655,-3],[.632,-9],[.606,-17],[.580,-25],[.556,-32]].map(q=>top(...q)).filter(p=>p[1]!=null),.45,nM,.1);
      for(const q of[1,-1])line([[2,46],[14,41],[26,31],[36,20],[45,9]].map(p=>side(p[0],p[1],q)),.42,nM,.1);
      /* Perforation: gestrichelte Waben seitlich, Punkte im Bogen über den Zehen */
      const seg=[],dot=[],lo=t=>t<.5?22-90*(t-.4):13+34*Math.max(0,t-.66),hi=t=>t<.55?46-40*(t-.4):40-46*(t-.55),R0=5,dx=R0*1.5,dy=R0*Math.sqrt(3);
      for(const q of[1,-1])for(let i=0;i<30;i++)for(let j=0;j<12;j++){const cx=.40*F+i*dx,cy=6+j*dy+(i%2)*dy/2;for(const a of[30,90,150]){const mx=cx+Math.cos(a*Math.PI/180)*dy/2,my=cy+Math.sin(a*Math.PI/180)*dy/2;for(const w of[-1.25,1.25]){const b=(a+90)*Math.PI/180,x=mx+Math.cos(b)*w,y=my+Math.sin(b)*w,t=x/F;if(t<(q>0?.40:.46)||t>.86||y<lo(t)||y>hi(t))continue;if([pf,pr].some(p=>Math.hypot(x-p[0],y-p[1])<19&&q>0))continue;const l=.8*(1-.5*Math.max(0,(t-.7)/.16));seg.push([side(x-Math.cos(b)*l,y-Math.sin(b)*l,q),side(x+Math.cos(b)*l,y+Math.sin(b)*l,q)]);}}}
      const im=new T.InstancedMesh(new T.BoxGeometry(1,.55,.3),hM,seg.length);seg.forEach(([a,b],i)=>{const n=r.shoeN(...a),A=W(a,n,.12),Bq=W(b,n,.12),X1=Bq.clone().sub(A),l=X1.length();X1.normalize();const N=new T.Vector3(n[0],n[1],n[2]*s);N.addScaledVector(X1,-N.dot(X1)).normalize();const Y1=new T.Vector3().crossVectors(N,X1);im.setMatrixAt(i,new T.Matrix4().makeBasis(X1.clone().multiplyScalar(l),Y1,N).setPosition(A.add(Bq).multiplyScalar(.5)));});foot.add(im);
      for(let k=0;k<4;k++)for(let i=-9;i<=9;i++){const z=(i+(k%2)*.5)*3.5,t=.915-k*.016-(z*z)*.000088,p=top(t,z);if(p[1]!=null&&p[1]>16)dot.push(p);}
      const i2=new T.InstancedMesh(new T.SphereGeometry(.62,8,6),hM,dot.length);dot.forEach((p,i)=>i2.setMatrixAt(i,new T.Matrix4().setPosition(W(p,r.shoeN(...p),-.15))));foot.add(i2);}
    /* Schuhplatte: Oberseite folgt der Sohle, Unterseite liegt auf dem Pedal */
    /* Form der gelben Dreipunkt-Rennradplatte: schmale Nase, breite Schultern, dunkler Körper mit gelben Auftrittflächen */
    {const CW=[[-34,17],[-30,19],[-25,27],[-17,32],[2,32.5],[12,29],[22,20],[31,13],[37,11]],cw=x=>{if(x<=CW[0][0])return CW[0][1];for(let i=1;i<CW.length;i++)if(x<=CW[i][0]){const a=CW[i-1],b=CW[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return 11;},yb=(D.gs?13.4:12.6)/k-FU,chkP=p=>{for(let q=0;q<2;q++)p=p.flatMap((a,i)=>{const c=p[(i+1)%p.length];return[[a[0]*.75+c[0]*.25,a[1]*.75+c[1]*.25],[a[0]*.25+c[0]*.75,a[1]*.25+c[1]*.75]];});return p;};
      const clt=(x0,x1,y0,m,g=0,lo=null,sg=1,hh=0)=>{const N=26,K=12,P=[],I=[];for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,e=Math.min(1,Math.sqrt(Math.min(i,N-i)/N*7+.35)),w=cw(x)*(g?1:.97+.03*e)+g;for(let k=0;k<=K;k++){const z=lo===null?(k/K*2-1)*w:sg*(Math.min(lo,w-1)+(w-Math.min(lo,w-1))*k/K),top=r.soleY(X0+x,z)+.8;P.push(X0+x,hh?Math.min(top,y0+hh):top,z,X0+x,y0,z);}}
        const id=(i,k,b)=>(i*(K+1)+k)*2+b,fl=lo!==null&&sg<0,qd=(a,b,c,d)=>fl?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d);
        for(let i=0;i<N;i++){for(let k=0;k<K;k++){qd(id(i,k,0),id(i,k+1,0),id(i+1,k+1,0),id(i+1,k,0));qd(id(i,k,1),id(i+1,k,1),id(i+1,k+1,1),id(i,k+1,1));}qd(id(i,0,0),id(i+1,0,0),id(i+1,0,1),id(i,0,1));qd(id(i,K,0),id(i,K,1),id(i+1,K,1),id(i+1,K,0));}for(let k=0;k<K;k++){qd(id(0,k,0),id(0,k,1),id(0,k+1,1),id(0,k+1,0));qd(id(N,k,0),id(N,k+1,0),id(N,k+1,1),id(N,k,1));}
        const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(P,3));g0.setIndex(I);const g2=g0.toNonIndexed();g2.computeVertexNormals();mk(g2,m,foot);};
      if(D.gs){const S=new T.Shape(chkP([[-26,11],[-17,16.5],[-4,17],[8,13.5],[22,15],[27,9],[27,-9],[22,-15],[8,-13.5],[-4,-17],[-17,-16.5],[-26,-11]]).map(q=>new T.Vector2(...q))),h=-2-yb,g=new T.ExtrudeGeometry(S,{depth:Math.max(2,h-1.6),bevelEnabled:true,bevelSize:.8,bevelThickness:.8,bevelSegments:2}),o=new T.Mesh(g,clM);o.rotation.x=Math.PI/2;o.position.set(X0,-2-.8,-5*s);o.castShadow=true;foot.add(o);}else{
      clt(-34,37,yb,clM);for(const q of[1,-1]){clt(2,31,yb-.1,clY,.9,14,q,8.4);clt(-33,-9,yb-.1,clY,.9,16,q,8.4);}
      for(const[x,z]of[[24,0],[-17,13],[-17,-13]]){const b=new T.Mesh(new T.CylinderGeometry(4.4,4.4,1.4,24),pfB),h=new T.Mesh(new T.CylinderGeometry(2,2,1.6,6),clM);b.position.set(X0+x,yb,z);h.position.set(X0+x,yb-.1,z);foot.add(b);foot.add(h);}}}
    legs.push({bT,bS,bF,foot,T0,S0,s,L:Math.hypot(b.knee[0]-b.hip[0],b.knee[1]-b.hip[1])});}
  /* Hose: ein Netz, Becken fest, Schenkel folgen weich */
  let B=null;for(const[nz,mt,wf]of[[r.shorts,mat.shorts,r.shortsW],[r.jersey,mat.jersey,r.jerseyW]]){const g=geo(nz),sa=new Float32Array(g.attributes.position.count);g.setAttribute('saum',new T.BufferAttribute(sa,1));const nt=mt===mat.jersey?new Float32Array(sa.length*3):null;if(nt){g.setAttribute('naht',new T.BufferAttribute(nt,3));}const p=g.attributes.position,n=p.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){if(nt){const v=r.naht(p.getX(i),p.getY(i),p.getZ(i));nt.set(v,i*3);}{const e=r.saum(p.getX(i),p.getY(i),p.getZ(i));sa[i]=mt===mat.jersey?Math.min(60,e):e>900||r.legLoc(0,p.getX(i),p.getY(i),Math.abs(p.getZ(i))-ZL)[0]>.2?-60:Math.min(60,e);}const w=wf(p.getX(i),p.getY(i),p.getZ(i));{const u=w*5,j=Math.min(4,Math.floor(u)),e=p.getZ(i)>0?0:5;si[i*4]=j?e+j:0;si[i*4+1]=e+j+1;sw[i*4]=1-(u-j);sw[i*4+1]=u-j;const v=mt===mat.shorts?r.shortsD(p.getX(i),p.getY(i),p.getZ(i)):w;si[i*4+2]=e?12:11;sw[i*4+2]=v;si[i*4+3]=0;sw[i*4+3]=-v;}}g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));
    const o=new T.SkinnedMesh(g,mt);o.castShadow=true;o.receiveShadow=mt!==mat.shorts;o.frustumCulled=false;B=B||[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>{const q=new T.Bone();if(i)q.position.set(b.hip[0],b.hip[1],0);rider.add(q);return q;});rider.add(o);rider.updateMatrixWorld(true);o.bind(new T.Skeleton(B),o.matrixWorld);legs[0].hB=[...B.slice(1,6),B[11]];legs[1].hB=[...B.slice(6,11),B[12]];}
  /* Gelenkpunkte */
  const J=new T.Group();J.visible=false;rider.add(J);const jm=new T.MeshBasicMaterial({color:0xa8325f,depthTest:false,transparent:true}),lm=new T.MeshBasicMaterial({color:0xa8325f,depthTest:false,transparent:true,opacity:.75});J.pts=[0,1,2,3,4,5].map(()=>{const o=new T.Mesh(new T.SphereGeometry(11,20,14),jm);o.renderOrder=9;J.add(o);return o;});J.ln=[0,1,2,3,4].map(()=>{const o=new T.Mesh(new T.CylinderGeometry(3,3,1,8),lm);o.renderOrder=8;J.add(o);return o;});
  J.fix={sh:r.pts.sh,el:r.pts.el,wr:r.pts.wr};rider.scale.setScalar(k);const o=rider;rider=null;return{group:o,legs,J,HV:r.hipV,D,FU,X0,ZL};}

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
