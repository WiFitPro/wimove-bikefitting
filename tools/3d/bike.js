import * as T from 'three';import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {smin,smax,cone,ell,mesh,sm} from './sdf.js';
const v=(p,z=0)=>new T.Vector3(p[0],p[1],z);
export function buildBike(D){const GV=!!D.gv,MT=!!D.mt,g={...D.g},B=new T.Group(),spin={},frames=[];g.sti=[g.grip[0]-56.5,g.grip[1]-25.2];/* Griff sitzt immer unter der Hand */
  const frame=new T.MeshPhysicalMaterial({color:D.frame||0x2b3035,roughness:.5,metalness:.3,clearcoat:.35,clearcoatRoughness:.35}),cs1=new T.MeshStandardMaterial({color:0xaab1b7,roughness:.34,metalness:.95}),cs2=new T.MeshStandardMaterial({color:0x6f777e,roughness:.4,metalness:.95}),rimM=new T.MeshPhysicalMaterial({color:0x2a2f34,roughness:.45,metalness:.25,clearcoat:.4,side:T.DoubleSide}),chr=new T.MeshStandardMaterial({color:0xd5dade,roughness:.2,metalness:.95}),sil=new T.MeshStandardMaterial({color:0xc4cacf,roughness:.32,metalness:.9}),yel=new T.MeshStandardMaterial({color:0xd9a21b,roughness:.55}),led=new T.MeshBasicMaterial({color:0x35d07f}),blk=new T.MeshPhysicalMaterial({color:0x111417,roughness:.55,metalness:.1}),rub=new T.MeshStandardMaterial({color:0x15171a,roughness:.88,side:T.DoubleSide}),
    alu=new T.MeshStandardMaterial({color:0x8d959c,roughness:.36,metalness:.95}),dk=new T.MeshStandardMaterial({color:0x2b3036,roughness:.35,metalness:.8}),tape=new T.MeshStandardMaterial({color:0x1a1d21,roughness:.8}),carb=new T.MeshPhysicalMaterial({color:0x16191d,roughness:.42,metalness:.2,clearcoat:.5,side:T.DoubleSide});
  const cb=new T.MeshPhysicalMaterial({color:0x1d2024,roughness:.36,metalness:.25,clearcoat:.55,clearcoatRoughness:.22}),blk2=new T.MeshPhysicalMaterial({color:0x24282c,roughness:.42,metalness:.35,clearcoat:.3}),satin=new T.MeshStandardMaterial({color:0xccd1d5,roughness:.26,metalness:.92}),champ=new T.MeshStandardMaterial({color:0xc2c3bd,roughness:.33,metalness:.92}),champ2=new T.MeshStandardMaterial({color:0x8f918d,roughness:.4,metalness:.92});
  frames.push(frame);const fcl=()=>{const m=frame.clone();frames.push(m);return m;};
  const M=(geo,m,par=B)=>{const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;par.add(o);return o;};
  /* Rohr mit ovalem Querschnitt entlang Punkten; ry = in Radebene, rz = seitlich, je Ende */
  const tube=(pts,r,m=frame,par=B,seg=40,flat=false)=>{const c=pts.length>2?new T.CatmullRomCurve3(pts,false,'centripetal'):new T.LineCurve3(pts[0],pts[1]);const N=pts.length>2||seg===60?seg:10,K=36,P=[],I=[],Z=new T.Vector3(0,0,1);
    for(let i=0;i<=N;i++){const t=i/N,p=c.getPoint(t),d=c.getTangent(t).normalize();let n=new T.Vector3().crossVectors(flat?new T.Vector3(0,1,0):Z,d);if(n.lengthSq()<1e-4)n.set(1,0,0);n.normalize();const w=new T.Vector3().crossVectors(d,n);const f=typeof r==='function'?r(t):r,ry=Array.isArray(f)?f[0]:f,rz=Array.isArray(f)?f[1]:f;for(let k=0;k<K;k++){const a=k/K*Math.PI*2;P.push(p.x+n.x*Math.cos(a)*ry+w.x*Math.sin(a)*rz,p.y+n.y*Math.cos(a)*ry+w.y*Math.sin(a)*rz,p.z+n.z*Math.cos(a)*ry+w.z*Math.sin(a)*rz);}}
    for(let i=0;i<N;i++)for(let k=0;k<K;k++){const a=i*K+k,b=i*K+(k+1)%K;I.push(a,b,a+K,b,b+K,a+K);}
    const s=P.length/3;for(const[i,fl]of[[0,1],[N,0]]){const p=c.getPoint(i/N);P.push(p.x,p.y,p.z);const cc=P.length/3-1;for(let k=0;k<K;k++){const a=i*K+k,b=i*K+(k+1)%K;fl?I.push(cc,b,a):I.push(cc,a,b);}}
    const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);G.computeVertexNormals();return M(G,m,par);};
  const lin=(a,b)=>t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t], bb=[0,0];
  /* Rahmenvorderteil und Gabel als je ein Körper mit verrundeten Übergängen; Steuerrohr und Gabelkopf haben an der Trennfuge denselben Querschnitt */
  const hu=(()=>{const a=g.htTop,b=g.htBot,l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l];})(),hs=(x,y)=>(x-g.htBot[0])*hu[0]+(y-g.htBot[1])*hu[1],ho=(x,y)=>-(x-g.htBot[0])*hu[1]+(y-g.htBot[1])*hu[0];
  /* Fully wie in 2D: Oberrohr setzt tiefer am Sitzrohr an, Sitzstreben laufen daran vorbei zum Dämpfer */
  const mt=MT?(()=>{const L=Math.hypot(...g.stTop),u=[g.stTop[0]/L,g.stTop[1]/L],fr=[u[1],-u[0]],tR=[g.ttRear[0]-u[0]*80,g.ttRear[1]-u[1]*80],q=tR[0]*u[0]+tR[1]*u[1],Ser=[u[0]*(q-48)+fr[0]*26,u[1]*(q-48)+fr[1]*26],l=Math.hypot(g.ttFront[0]-tR[0],g.ttFront[1]-tR[1]),tu=[(g.ttFront[0]-tR[0])/l,(g.ttFront[1]-tR[1])/l],nU=[-tu[1],tu[0]],
      k=250-((Ser[0]-tR[0])*tu[0]+(Ser[1]-tR[1])*tu[1]),Sf=[Ser[0]+tu[0]*k,Ser[1]+tu[1]*k],Q=[tR[0]+tu[0]*264-nU[0]*7,tR[1]+tu[1]*264-nU[1]*7],Mp=[u[0]*58-fr[0]*20,u[1]*58-fr[1]*20];g.ttRear=tR;g.ssTop=Ser;
    /* Federgabel: Beine von der Krone zur Achse, leicht nach vorn versetzt */
    const Lg=(g.fAxle[0]-g.htBot[0])*hu[0]+(g.fAxle[1]-g.htBot[1])*hu[1],T0=[g.htBot[0]+hu[0]*14,g.htBot[1]+hu[1]*14],T1=[g.fAxle[0]-hu[0]*(Lg-14),g.fAxle[1]-hu[1]*(Lg-14)],Tp=[T0[0]+(T1[0]-T0[0])*.45,T0[1]+(T1[1]-T0[1])*.45],Ll=Math.hypot(g.fAxle[0]-Tp[0],g.fAxle[1]-Tp[1]),lu=[(g.fAxle[0]-Tp[0])/Ll,(g.fAxle[1]-Tp[1])/Ll];
    return{u,fr,tu,nU,Ser,Sf,Q,Mp,Tp,Ll,lu,lf:[-lu[1],lu[0]],lp:(s,o=0)=>[Tp[0]+lu[0]*s-lu[1]*o,Tp[1]+lu[1]*s+lu[0]*o]};})():null;
  const net=(f,lo,hi,h,m,key,par=B)=>{const q=mesh(f,lo,hi,h,()=>[1,1,1],key),G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(q.pos,3));G.setAttribute('normal',new T.BufferAttribute(q.nor,3));G.setIndex(new T.BufferAttribute(q.idx,1));return m?M(G,m,par):G;};
  g.dtF=[g.htBot[0]-hu[0]*53,g.htBot[1]-hu[1]*53];
  const el2=(o,z,ry,rz)=>{const u=o/ry,w=z/rz,k0=Math.hypot(u,w),k1=Math.hypot(u/ry,w/rz);return k1<1e-6?-Math.min(ry,rz):k0*(k0-1)/k1;};
  const etu=(a,b,r0,r1,cap=0)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L];return(x,y,z)=>{const s=(x-a[0])*d[0]+(y-a[1])*d[1],o=-(x-a[0])*d[1]+(y-a[1])*d[0],t=Math.max(0,Math.min(1,s/L));const ry=r0[0]+(r1[0]-r0[0])*t,rz=r0[1]+(r1[1]-r0[1])*t;if(cap&&s<0){const h=Math.hypot(o,s*ry/cap);return el2(h,z,ry,rz);}return Math.max(el2(o,z,ry,rz),-s,s-L);};};
  /* exakt runde Bohrung: Material im Zylinder wird ausgeblendet, Wand und Boden kommen als eigenes Netz dazu, oben genau auf der Oberfläche endend */
  let rearMat=null;
  const drill=(mat,f,list,r)=>{const V=a=>new T.Vector3(...a),U=list.map(a=>V(a[0])),W=list.map(a=>V(a[1]).normalize()),N=list.length;
    mat.onBeforeCompile=s=>{s.uniforms.bO={value:U};s.uniforms.bD={value:W};s.vertexShader='varying vec3 vBo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvBo=position;');
      s.fragmentShader=`varying vec3 vBo;uniform vec3 bO[${N}];uniform vec3 bD[${N}];\n`+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>\nfor(int i=0;i<${N};i++){vec3 q=vBo-bO[i];float h=dot(q,bD[i]);if(h>0.&&length(q-h*bD[i])<${r.toFixed(2)})discard;}`);};mat.customProgramCacheKey=()=>'bohr'+N+'_'+r;mat.needsUpdate=true;
    const wm=mat.clone();wm.clippingPlanes=[];wm.side=T.DoubleSide;
    U.forEach((o,k)=>{const w=W[k],a=new T.Vector3(0,0,1);if(Math.abs(w.z)>.9)a.set(1,0,0);a.cross(w).normalize();const c=new T.Vector3().crossVectors(w,a),n=72,P=[],Nn=[],I=[];
      for(let i=0;i<=n;i++){const t=i/n*Math.PI*2,e=a.clone().multiplyScalar(Math.cos(t)).addScaledVector(c,Math.sin(t)),p=o.clone().addScaledVector(e,r);let lo=0,hi=16;for(let j=0;j<22;j++){const m=(lo+hi)/2,q=p.clone().addScaledVector(w,m);if(f(q.x,q.y,q.z)<0)lo=m;else hi=m;}
        const q=p.clone().addScaledVector(w,lo);P.push(p.x,p.y,p.z,q.x,q.y,q.z);Nn.push(-e.x,-e.y,-e.z,-e.x,-e.y,-e.z);if(i<n){const v0=i*2;I.push(v0,v0+1,v0+2,v0+2,v0+1,v0+3);}}
      const z0=P.length/3;P.push(o.x,o.y,o.z);Nn.push(w.x,w.y,w.z);for(let i=0;i<=n;i++){P.push(P[i*6],P[i*6+1],P[i*6+2]);Nn.push(w.x,w.y,w.z);if(i<n)I.push(z0,z0+1+i,z0+2+i);}
      const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));G.setIndex(I);M(G,wm);});};
  const solid=(f,lo,hi,h,sd)=>{const m=mesh(f,lo,hi,h,()=>[1,1,1]),G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(m.pos,3));G.setAttribute('normal',new T.BufferAttribute(m.nor,3));G.setIndex(new T.BufferAttribute(m.idx,1));const mt=fcl(),pl=new T.Plane(new T.Vector3(hu[0]*sd,hu[1]*sd,0),0);pl.constant=-(g.htBot[0]*hu[0]+g.htBot[1]*hu[1])*sd-.8;/* exakter Schnitt an der Fuge */const w=[-hu[1],hu[0]];mt.clippingPlanes=sd>0?[pl]:[pl,new T.Plane(new T.Vector3(-w[0],-w[1],0),g.htBot[0]*w[0]+g.htBot[1]*w[1]-36)];mt.clipIntersection=true;mt.side=T.DoubleSide;mt.shadowSide=T.FrontSide;return M(G,mt);};
  /* Hinterbau: gleiche Bauart, Streben als ovale Rohre entlang ihrer Mittellinie */
  const stay=(a,b,Zt,r0,r1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],zc=s=>{if(s<=0)return Zt[0][1];for(let i=1;i<Zt.length;i++)if(s<=Zt[i][0]){const p=Zt[Math.max(0,i-2)],q=Zt[i-1],r=Zt[i],w=Zt[Math.min(Zt.length-1,i+1)],h=r[0]-q[0],u=(s-q[0])/h,m0=(r[1]-p[1])/(r[0]-p[0])*h,m1=(w[1]-q[1])/(w[0]-q[0])*h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*q[1]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*r[1]+(u3-u2)*m1;}return Zt[Zt.length-1][1];};
    return(x,y,A)=>{const s0=(x-a[0])*d[0]+(y-a[1])*d[1],o=-(x-a[0])*d[1]+(y-a[1])*d[0],s=Math.max(0,Math.min(L,s0)),t=s/L,e=s0-s;return el2(Math.hypot(o,e),A-zc(s),r0[0]+(r1[0]-r0[0])*t,r0[1]+(r1[1]-r0[1])*t);};};
  const su=(()=>{const a=g.stTop,l=Math.hypot(...a);return[a[0]/l,a[1]/l];})(),stS=(x,y)=>(x-g.stTop[0])*su[0]+(y-g.stTop[1])*su[1],stO=(x,y)=>(x-g.stTop[0])*su[1]-(y-g.stTop[1])*su[0];
  {const htL=Math.hypot(g.htTop[0]-g.htBot[0],g.htTop[1]-g.htBot[1])+9,ht=(x,y,z)=>{const s=hs(x,y)+htL-9,t=Math.max(0,Math.min(1,s/htL)),k=.12*Math.max(0,-s);return Math.max(el2(ho(x,y),z,24+4.5*t-k,20+3*t-k),s-htL);},tt=etu(g.ttFront,g.ttRear,GV?[15.5,15]:[19,16],GV?[13.2,12.6]:[15,13],12),dt=etu(g.dtF,bb,MT?[21,19.5]:GV?[19,17.5]:[23,18],MT?[23,23]:GV?[21,21]:[31,26],12);
    const Lh=Math.hypot(g.htTop[0]-g.htBot[0],g.htTop[1]-g.htBot[1]),st=etu([g.stTop[0]+su[0]*9,g.stTop[1]+su[1]*9],bb,GV?[14.6,14.6]:[19,13],GV?[16.5,17]:[27,17]),
      sL=Math.hypot(g.ssTop[0]-g.rAxle[0],g.ssTop[1]-g.rAxle[1])/468,cL=Math.hypot(g.rAxle[0]-14,g.rAxle[1]-1)/421,ss=stay(g.ssTop,g.rAxle,[[0,5],[34,13],[111,33],[340*sL,56],[468*sL,66]],[11,6.5],[8,6]),cs=stay([14,1],g.rAxle,[[0,18],[106*cL,34],[320*cL,58],[422*cL,66]],[15,9],[10,7]);
    const mxX=Math.max(g.htTop[0],g.htBot[0]),bF=[[108,Math.min(118*g.dtF[1]/g.dtF[0]-60,g.htBot[1]-40),-32],[mxX+38,g.htTop[1]+30,32]];
    const body=(x,y,z)=>{const h0=ht(x,y,z),q0=smin(smin(h0,tt(x,y,z),24),dt(x,y,z),30),s=hs(x,y),o=ho(x,y),mx=sm(-27,-7,o)*sm(12,0,s),q=q0+(h0-q0)*mx;/* von vorn nur das Steuerrohr selbst, Rohranschlüsse liegen dahinter */return q;};
    const lugC=MT?cone([...mt.Q,0],[...mt.Sf,0],22,11):null,lug=(x,y,z)=>{const A=Math.abs(z);return smax(smax(lugC(x,y,0),A-14,5),-Math.max(Math.hypot(x-mt.Sf[0],y-mt.Sf[1])-20,A-9.4),2);};
    const front=(x,y,z)=>{const s=hs(x,y),o=ho(x,y);return Math.max(MT?smin(body(x,y,z),lug(x,y,z),18):body(x,y,z),s-(o>-31?7:-1.2+Math.max(0,-o-35)*.5+Math.max(0,-o-52)*.6),-(s+Lh)-14-Math.max(0,-o-30)*.35);};/* Grenze steigt mit dem Oberrohr mit */
    /* Trennebene zwischen Rahmen und Steuersatzkappe: beide sind derselbe Körper, die Kappe führt die Rahmenform fort */
    const pf=[g.htTop[0]-hu[1]*24+hu[0]*4.5,g.htTop[1]+hu[0]*24+hu[1]*4.5],pn=(()=>{const a=-hu[0]-hu[1]*.2,c=-hu[1]+hu[0]*.2,l=Math.hypot(a,c);return[a/l,c/l];})(),pc=pf[0]*pn[0]+pf[1]*pn[1];
    const rear=(x,y,z)=>{const A=Math.abs(z);let q=st(x,y,z);const o=stO(x,y),h=stS(x,y);   /* Gehäuse der Sattelklemme hinten am Sitzrohr */
      if(!MT)q=smin(q,el2(Math.hypot(o+7,Math.max(Math.abs(h+18)-10,0)*.6),z,14.2,12.2),10);q=smin(q,tt(x,y,z),30);q=smin(q,Math.max(Math.hypot(x,y)-24,A-40),12);q=smin(q,dt(x,y,z),22);if(MT)q=smin(q,smax(Math.hypot(x-mt.Mp[0],y-mt.Mp[1])-15,A-24.5,3),12);else q=smin(q,smin(ss(x,y,A),cs(x,y,A),9),20);return q;};
    {/* unten mit exakter Fuge zur Gabel, oben mit exakter Fuge zur Kappe; beide Teile überlappen im Steuerrohr */const F=(x,y,z)=>Math.max(front(x,y,z)+.6*(1-sm(119,128,x)),118-x),sp=-Lh+62;solid((x,y,z)=>Math.max(F(x,y,z)+.7*sm(0,7,sp-hs(x,y)),sp-13-hs(x,y)),bF[0],bF[1],2.4,-1);
      const o=solid((x,y,z)=>Math.max(F(x,y,z)+.7*sm(0,7,hs(x,y)-sp),hs(x,y)-sp-13),bF[0],bF[1],2.4,-1);o.material.clipIntersection=false;o.material.clippingPlanes=[new T.Plane(new T.Vector3(-pn[0],-pn[1],0),pc-.35)];}
    {const o=solid((x,y,z)=>Math.max(rear(x,y,z),x-134),[MT?Math.min(-66,g.stTop[0]-40):g.rAxle[0]-16,Math.min(-36,g.rAxle[1]-20),MT?-46:-78],[140,Math.max(g.stTop[1]+24,g.ttRear[1]+(g.ttFront[1]-g.ttRear[1])*(140-g.ttRear[0])/(g.ttFront[0]-g.ttRear[0])+42),78],2.4,-1);rearMat=o.material;o.material.clipIntersection=false;o.material.clippingPlanes=[new T.Plane(new T.Vector3(-su[0],-su[1],0),g.stTop[0]*su[0]+g.stTop[1]*su[1]),new T.Plane(new T.Vector3(-1,0,0),131)];
      /* Deckfläche am oberen Sitzrohrende, passend zum Querschnitt */
      const V=[],I=[],n=96,at=(r,a)=>{const q=r*Math.cos(a);return[g.stTop[0]-su[0]*.4+su[1]*q,g.stTop[1]-su[1]*.4-su[0]*q,r*Math.sin(a)];};V.push(...at(0,0));for(let i=0;i<n;i++){const a=i/n*Math.PI*2;let r=8;while(r<34&&rear(...at(r,a))<0)r+=.4;V.push(...at(r-.2,a));I.push(0,1+(i+1)%n,1+i);}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(V,3));G.setIndex(I);G.computeVertexNormals();const fm=fcl();fm.side=T.DoubleSide;M(G,fm);}
    /* Klemmschraube hinten, Dichtring um die Stütze */
    if(MT){const P=(h,o,z=0)=>v([g.stTop[0]+su[0]*h+su[1]*o,g.stTop[1]+su[1]*h-su[0]*o],z);tube([P(-10,0),P(2,0)],17.2,dk);tube([P(1.8,0),P(3,0)],t=>16.6-1.4*t,blk);for(const s of[1,-1])tube([P(-4,-19,s*1.2),P(-4,-19,s*9)],5.4,dk);tube([P(-4,-19,-10),P(-4,-19,10)],2.8,sil);
    }else{drill(rearMat,rear,[[[g.stTop[0]-su[0]*17-su[1]*14.6,g.stTop[1]-su[1]*17+su[0]*14.6,0],[-su[1],su[0],0]]],4.8);const P=(h,o)=>[g.stTop[0]+su[0]*h+su[1]*o,g.stTop[1]+su[1]*h-su[0]*o];tube([v([...P(-17,-12)]),v([...P(-17,-18.6)])],3.7,alu);tube([v([...P(-17,-17)]),v([...P(-17,-18.8)])],2,blk);tube([v([...P(-2,0)]),v([...P(1.6,0)])],t=>GV?[16.2-.8*t,16.2-.8*t]:[18.3-.8*t,12.3-.7*t],blk2);}
    /* Steuersatzkappe in Rahmenform, dazu eine schmale dunkle Fuge */
    for(const[ins,mat,cut]of[[0,blk2,.35],[1.1,blk,-3]]){const m=mesh((x,y,z)=>smax(body(x,y,z)+ins,-(hs(x,y)+Lh)-8.6+ins,2),[g.htTop[0]-104,g.htTop[1]-50,-27],[g.htTop[0]+36,g.htTop[1]+32,27],1.3,()=>[1,1,1]),G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(m.pos,3));G.setAttribute('normal',new T.BufferAttribute(m.nor,3));G.setIndex(new T.BufferAttribute(m.idx,1));
      const mt=mat.clone();mt.clippingPlanes=[new T.Plane(new T.Vector3(pn[0],pn[1],0),-pc-cut)];M(G,mt);}
    tube([v([g.htBot[0]-hu[0]*1,g.htBot[1]-hu[1]*1]),v([g.htBot[0]+hu[0]*1,g.htBot[1]+hu[1]*1])],[28,22.4],blk);
    const c=g.htBot,a=g.fAxle,L=Math.hypot(a[0]-c[0],a[1]-c[1]),d=[(a[0]-c[0])/L,(a[1]-c[1])/L],ZT=[[0,9],[.03,17],[.065,28],[.11,36.5],[.16,41.5],[.24,45],[.5,50],[.8,54],[1.1,55.5]],zc=t=>{let i=0;while(i<ZT.length-2&&t>ZT[i+1][0])i++;const p=ZT[Math.max(0,i-1)],q=ZT[i],r=ZT[i+1],w=ZT[Math.min(ZT.length-1,i+2)],h=r[0]-q[0],u=Math.max(0,Math.min(1,(t-q[0])/h)),m0=(r[1]-p[1])/(r[0]-p[0])*h,m1=(w[1]-q[1])/(w[0]-q[0])*h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*q[1]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*r[1]+(u3-u2)*m1;};
    if(MT){const Z=64,sM=mt.Ll*.4,LL=mt.Ll,nk=cone([...g.htBot,0],[...mt.lp(4),0],24,22),so=(x,y)=>[(x-mt.Tp[0])*mt.lu[0]+(y-mt.Tp[1])*mt.lu[1],-(x-mt.Tp[0])*mt.lu[1]+(y-mt.Tp[1])*mt.lu[0]],sA=LL-g.R-17,AR=new T.CatmullRomCurve3([[Z,sM+16],[Z-2,sM-22],[Z-11,sM-52],[Z-29,sA+8],[0,sA],[-20,sA+3]].map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal').getSpacedPoints(26),ar=AR.slice(1).map((b,i)=>cone([AR[i].x,AR[i].y,0],[b.x,b.y,0],9.6,9.6));
      net((x,y,z)=>{const[s,o]=so(x,y),A=Math.abs(z);
        /* Krone: zwei Klemmaugen, dazwischen eine Brücke mit weicher Einschnürung, Hals zum Steuerrohr */
        const eye=smax(Math.hypot(o,A-Z)-22.5,Math.abs(s-7)-19,5),br=smax(smax(Math.abs(o)-(21-3*sm(14,46,A)),Math.abs(s-5)-(18-2.5*sm(14,46,A)),8),A-Z,2);let k=smin(smin(eye,br,12),nk(x,y,z),20);k=Math.max(k,.4-hs(x,y));
        /* Tauchrohre mit Brücke über dem Reifen */
        const t=Math.max(0,Math.min(1,(s-sM)/(LL-sM))),r=21.6-3.4*sm(0,.95,t);let l=smax(Math.hypot(o,A-Z)-r,Math.max(sM-s,s-LL-13),4);l=smin(l,smax(Math.hypot(s-LL,o)-19,Math.abs(A-Z)-17,4),10);let a=1e9;for(const f of ar)a=Math.min(a,f(A,s,(o-7)*.62));l=smin(l,a,9);return Math.min(k,l);},
        [Math.min(g.htBot[0],g.fAxle[0])-46,g.fAxle[1]-30,-90],[Math.max(g.htBot[0],g.fAxle[0])+34,g.htBot[1]+24,90],2.2,cb);
      for(const s of[1,-1]){tube([v(mt.lp(10),Z*s),v(mt.lp(sM+30),Z*s)],17,satin);tube([v(mt.lp(sM-5),Z*s),v(mt.lp(sM+4),Z*s)],t=>19.6+1.4*sm(0,.5,t),blk);
        tube([v(mt.lp(-14),Z*s),v(mt.lp(-9),Z*s)],15.5,blk2);tube([v(mt.lp(-17),Z*s),v(mt.lp(-13),Z*s)],s>0?11:9,s>0?alu:blk);}
    }else solid((x,y,z)=>{const s=(x-c[0])*d[0]+(y-c[1])*d[1],o=-(x-c[0])*d[1]+(y-c[1])*d[0],t=Math.max(-.03,Math.min(1.02,s/L)),A=Math.abs(z);
      const leg=Math.max(el2(o,A-zc(t),23+4*sm(0,45,s)-14.5*t,11.2-4.7*t),s-L*1.02,-s-6),w=sm(2,30,s),cr=smax(el2(o,z,24.6+2*w,20.5+10*w),Math.max(s-25,-s-14),10);
      return Math.max(smin(leg,cr,20),-6-hs(x,y));},[Math.min(g.htBot[0],g.fAxle[0])-40,g.fAxle[1]-32,-68],[Math.max(g.htBot[0],g.fAxle[0])+28,g.htBot[1]+20,68],2.2,1);}
  const cyl=(r,h,m,x,y,z,par=B,r2=r)=>{const o=M(new T.CylinderGeometry(r2,r,h,40),m,par);o.rotation.x=Math.PI/2;o.position.set(x,y,z);return o;};
  cyl(20,81.5,blk2,0,0,0);
  if(MT){const a=g.stTop,b=[a[0]+(g.postTop[0]-a[0])*(g.seat[1]-54-a[1])/(g.postTop[1]-a[1]),g.seat[1]-54],L=Math.hypot(b[0]-a[0],b[1]-a[1]),p=k=>v([a[0]+(b[0]-a[0])*k/L,a[1]+(b[1]-a[1])*k/L]),h=Math.min(55,Math.max(20,L*.35));
    tube([p(-10),p(h)],13.6,cb);tube([p(h-7),p(h+5)],t=>15.4-1.6*sm(.55,1,t),blk);tube([p(h),p(L)],11.4,satin);tube([p(L-16),p(L)],t=>11.8+2.4*sm(0,.7,t),blk2);
  }else tube([v([g.stTop[0]+3,g.stTop[1]-12]),v([g.stTop[0]+(g.postTop[0]-g.stTop[0])*(g.seat[1]-54-g.stTop[1])/(g.postTop[1]-g.stTop[1]),g.seat[1]-54])],GV?13.6:lin([17,11],[16,11]),carb);
  /* Profilteil in Radebene, Mitte bei z */
  const ex=(p,d,m,z,par=B,bv=1.6,smooth=true,holes=[])=>{const v2=a=>a.map(q=>new T.Vector2(q[0],q[1]));const s=smooth?new T.Shape(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(q[0],q[1],0)),true,'centripetal').getPoints(p.length*8).slice(0,-1).map(q=>new T.Vector2(q.x,q.y))):new T.Shape(v2(p));for(const h of holes){const c=new T.Path();if(Array.isArray(h[0]))c.setFromPoints(new T.CatmullRomCurve3(h.map(q=>new T.Vector3(q[0],q[1],0)),true,'centripetal',.5).getPoints(h.length*6).slice(0,-1).map(q=>new T.Vector2(q.x,q.y)));else c.absarc(h[0],h[1],h[2],0,Math.PI*2,true);s.holes.push(c);}const o=M(new T.ExtrudeGeometry(s,{depth:Math.max(.1,d-2*bv),bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:bv>5?10:3,curveSegments:18}),m,par);o.position.z=z-d/2+bv;return o;};
  const off=(p,o,k=1,r=0)=>p.map(q=>[o[0]+(q[0]*Math.cos(r)-q[1]*Math.sin(r))*k,o[1]+(q[0]*Math.sin(r)+q[1]*Math.cos(r))*k]);
  const bolt=(x,y,z,r=4,par=B)=>{cyl(r,2.4,sil,x,y,z,par);cyl(r*.5,2.8,blk,x,y,z,par);};
  /* Sattel */
  {const S=g.seat,LS=246,ip=(A,x)=>{if(x<=A[0][0])return A[0][1];for(let i=1;i<A.length;i++)if(x<=A[i][0]){const p=A[i-1],q=A[i];let k=(x-p[0])/(q[0]-p[0]);return p[1]+(q[1]-p[1])*k;}return A[A.length-1][1];},gl=(A,x,b)=>(ip(A,x-b)+2*ip(A,x-b/2)+3*ip(A,x)+2*ip(A,x+b/2)+ip(A,x+b))/9;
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
    /* Streben laufen vorn und hinten bis in die Sattelschale, dort je eine Aufnahme */
    for(const s of[1,-1]){tube([v([S[0]-101,S[1]-21],27*s),v([S[0]-89,S[1]-35],25*s),v([S[0]-62,S[1]-50],22*s),v([S[0]+22,S[1]-50],20*s),v([S[0]+78,S[1]-39],12*s),v([S[0]+108,S[1]-18],6*s)],3.5,alu);
      tube([v([S[0]-103,S[1]-20],27.5*s),v([S[0]-91,S[1]-33],25.5*s)],[7,6],blk2);}
    /* Klemmkopf der Sattelstütze: Wiege unten, Platte oben, zwei Schrauben */
    {const cx=g.stTop[0]+(g.postTop[0]-g.stTop[0])*(S[1]-54-g.stTop[1])/(g.postTop[1]-g.stTop[1]),y=S[1]-50;ex([[cx-19,y-5],[cx-14,y-11],[cx+14,y-11],[cx+19,y-5],[cx+18,y-.6],[cx-18,y-.6]],52,blk2,0,B,1.4);ex([[cx-17,y+.8],[cx+17,y+.8],[cx+14,y+6],[cx-14,y+6]],50,blk2,0,B,1.2);
      for(const o of[-12,12]){tube([v([cx+o,y-14],0),v([cx+o,y+8],0)],2.4,alu);tube([v([cx+o,y-15],0),v([cx+o,y-11],0)],4,alu);}}
    tube([v([S[0]+88,S[1]-31],0),v([S[0]+110,S[1]-17],0)],t=>[7.5,13-2*t],blk2);}
  /* Vorbau, Lenker, Griffe */
  const wing=z=>{const e=sm(150,176,Math.abs(z));return[20.4-4*e,10.4+2.4*e];};
  {const a=g.htTop,b=g.steererTop,l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],p=[u[1],-u[0]],q=(s,o=0)=>[a[0]+u[0]*s+p[0]*o,a[1]+u[1]*s+p[1]*o],S0=15.5+(D.spacer||0),S1=S0+Math.max(24,Math.min(D.stemH||28.5,46)),c=g.barC;
    for(let s=9.2;s<S0-1;){const e=Math.min(S0-.3,s+((S0-.3-s)>14?10:20));tube([v(q(s)),v(q(e-.35))],[22.3,19.2],blk);s=e;}tube([v(q(0)),v(q(S0+4))],[20.5,18],blk);
    /* Cockpit aus einem Stück (Vorlagenfotos): Vorbau läuft weich in den flachen Oberlenker, ohne Schriftzug */
    const A=q((S0+S1)/2),E=[c[0]-4,c[1]],L=Math.hypot(E[0]-A[0],E[1]-A[1]),d=[(E[0]-A[0])/L,(E[1]-A[1])/L],n=[-d[1],d[0]],H0=(S1-S0)/2;
    const stem=(x,y,z)=>{const s=(x-A[0])*d[0]+(y-A[1])*d[1],o=(x-A[0])*n[0]+(y-A[1])*n[1],t=Math.max(0,Math.min(1,s/L)),hh=H0+((MT?16:9.2)-H0)*sm(0,1,t),hw=18.6+3.6*sm(.25,1,t),r=7.5,zz=s<0?Math.hypot(s*.86,z):Math.abs(z),a=Math.abs(o)-hh+r,b=Math.max(zz-hw,s-L)+r;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-r;};
    const bar=(x,y,z)=>{const w=wing(z),u=(x-(c[0]-2))/w[0],k=(y-c[1])/w[1],k0=Math.hypot(u,k),k1=Math.hypot(u/w[0],k/w[1]);return Math.max(k1<1e-6?-w[1]:k0*(k0-1)/k1,Math.abs(z)-172);};
    const f=(x,y,z)=>{if(MT){let k=smin(stem(x,y,z),smax(Math.hypot(x-c[0],y-c[1])-20.6,Math.abs(z)-21,3),9);return smax(k,-Math.max(Math.abs((x-c[0])*d[0]+(y-c[1])*d[1])-.8,17-Math.hypot(x-c[0],y-c[1])),.5);}let k=smin(stem(x,y,z),bar(x,y,z),44);return k;};
    const m=mesh(f,[A[0]-26,Math.min(A[1],c[1])-30,MT?-26:-178],[c[0]+28,Math.max(A[1],c[1])+(MT?30:26),MT?26:178],MT?1.5:2.4,()=>[1,1,1]),G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(m.pos,3));G.setAttribute('normal',new T.BufferAttribute(m.nor,3));G.setIndex(new T.BufferAttribute(m.idx,1));const ckM=new T.MeshPhysicalMaterial({color:0x26292c,roughness:.52,metalness:.3,clearcoat:.2,clearcoatRoughness:.5});M(G,ckM);
    drill(ckM,f,[-6.3,6.3].flatMap(o=>[1,-1].map(k=>[[A[0]-d[0]*11.5+n[0]*o,A[1]-d[1]*11.5+n[1]*o,8*k],[0,0,k]])),4.6);
    const cap=M(new T.CylinderGeometry(12.6,13,1.6,48),blk2),tp=[A[0]+n[0]*(H0+.5),A[1]+n[1]*(H0+.5)];cap.position.set(...tp,0);cap.scale.x=1.18;cap.rotation.z=Math.atan2(n[1],n[0])-Math.PI/2;for(const[r2,hh,mt]of[[4.6,2.6,dk],[2,2.9,rub]]){const o=M(new T.CylinderGeometry(r2,r2,hh,24),mt);o.position.copy(cap.position);o.rotation.copy(cap.rotation);}
    /* Klemmung hinten: gerader Schlitz und zwei quer liegende Schrauben, Köpfe rechts, Muttern links */
    ckM.side=T.DoubleSide;ckM.clipIntersection=true;ckM.clippingPlanes=[new T.Plane(new T.Vector3(0,0,1),-.8),new T.Plane(new T.Vector3(0,0,-1),-.8),new T.Plane(new T.Vector3(d[0],d[1],0),-(A[0]*d[0]+A[1]*d[1])+12)];
    tube([v([A[0]-d[0]*12-n[0]*(H0-2),A[1]-d[1]*12-n[1]*(H0-2)]),v([A[0]-d[0]*12+n[0]*(H0-2),A[1]-d[1]*12+n[1]*(H0-2)])],[4,5],rub);
    for(const o of[-6.3,6.3]){const p=[A[0]-d[0]*11.5+n[0]*o,A[1]-d[1]*11.5+n[1]*o];cyl(3.6,23,sil,p[0],p[1],0);cyl(1.9,23.4,rub,p[0],p[1],0);}}
  /* Flaschenhalter-Aufnahmen: je zwei Gewinde im Abstand von 64 mm, oben auf dem Unterrohr und vorn am Sitzrohr */
  {const d=g.dtF,L=Math.hypot(...d),nD=[-d[1]/L,d[0]/L],uD=[d[0]/L,d[1]/L],Ls=Math.hypot(...g.stTop),nS=[su[1],-su[0]],boss=(u,n,k,r)=>{const P=h=>v([u[0]*k+n[0]*(r+h),u[1]*k+n[1]*(r+h)]);tube([P(-3),P(.9)],6.2,blk2);tube([P(-2),P(2.4)],4.6,sil);tube([P(1),P(2.6)],2.3,rub);};
    for(const k of[232,296])boss(uD,nD,k,GV?21-2*k/L:31-8*k/L);if(!MT)for(const k of[222,286])boss(su,nS,k,GV?16.5-1.9*k/(Ls+9):27-8*k/(Ls+9));}
  if(MT){/* ---- Flatbar mit Rise und Backsweep, Schraubgriffe, Scheibenbremshebel, Schalt- und Stützenhebel ---- */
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
  }else{const bc=g.barC,st=g.sti;    /* Lenkerband: beginnt auf dem flachen Oberlenker und geht im weiten Bogen in den Griffbereich */
  for(const s of[1,-1]){tube([v([bc[0]-2,bc[1]],143*s),v([bc[0]-2,bc[1]],149*s)],t=>{const w=wing(143+6*t);return[w[0]+.9,w[1]+.9];},rub);
    tube([v([bc[0]-2,bc[1]],147*s),v([bc[0]-2,bc[1]],160*s),v([bc[0]+0,bc[1]],174*s),v([bc[0]+7,bc[1]],189*s),v([bc[0]+20,bc[1]-1],200*s),v([bc[0]+37,bc[1]-2],204.5*s),v([st[0]-4,st[1]+2],205*s)],t=>{const q=(t*4.6)%1,e=sm(.02,.55,t),k=.9+1.1*q-(q>.92?(q-.92)*13:0);return[20.6+(15-20.6)*e+k-1*e,10.6+(15-10.6)*e+k-1*e];},tape,B,150,true);}
  /* Griffe: Umrisse aus den Vorlagenfotos (Seitenansicht), 17° gedreht montiert, ohne Schriftzug */
  const hr=17*Math.PI/180,hq=p=>{const u=(p[0]-145)*.152,w=(925-p[1])*.152*(p[1]>925&&p[0]<740&&p[1]<1200?.9:1);return[u*Math.cos(hr)-w*Math.sin(hr),12.5+u*Math.sin(hr)+w*Math.cos(hr)];};
  const crv=(p,k=6)=>new T.CatmullRomCurve3(p.map(q=>new T.Vector3(q[0],q[1],0)),true,'centripetal').getPoints(p.length*k).slice(0,-1).map(q=>[q.x,q.y]);
  const HP=crv([[145,935],[300,921],[450,915],[570,906],[632,884],[676,826],[722,760],[770,740],[838,729],[900,776],[962,846],[972,880],[938,884],[840,985],[745,1086],[700,1125],[560,1155],[430,1184],[350,1190],[290,1160],[180,1020],[148,968]].map(hq),4);
  const sdG=HP=>(x,y)=>{let d=1e9,ins=false;for(let i=0,j=HP.length-1;i<HP.length;j=i++){const a=HP[i],b=HP[j],ex0=b[0]-a[0],ey=b[1]-a[1],wx=x-a[0],wy=y-a[1],t=Math.max(0,Math.min(1,(wx*ex0+wy*ey)/(ex0*ex0+ey*ey)));d=Math.min(d,Math.hypot(wx-ex0*t,wy-ey*t));if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])ins=!ins;}return ins?-d:d;},sdP=sdG(HP);
  const hoodF=(x,y,z)=>{const d=sdP(x,y),k=sm(66,96,x),r=15.5-5*k,w=17.6-1.2*sm(20,60,x)*(1-k)-.6*k,a=d+r,b=Math.abs(z)-w+r;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-r;};
  const HG=(()=>{const m=mesh(hoodF,[-12,-34,-23],[132,98,23],1.8,()=>[1,1,1],'griff'),G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(m.pos,3));G.setAttribute('normal',new T.BufferAttribute(m.nor,3));G.setIndex(new T.BufferAttribute(m.idx,1));return G;})();
  /* feine Rillen: schmale Bänder auf der Gummioberfläche */
  const HL=(()=>{const P=[],I=[],zs=(x,y)=>{let z=22;while(z>0&&hoodF(x,y,z)>0)z-=.5;return z<=0?null:z+.32;};
    const line=(a,b)=>{const A=hq(a),Bq=hq(b),d=[Bq[0]-A[0],Bq[1]-A[1]],l=Math.hypot(...d),n=[-d[1]/l*.42,d[0]/l*.42],N=12;for(const sg of[1,-1]){let pr=-1;for(let i=0;i<=N;i++){const x=A[0]+d[0]*i/N,y=A[1]+d[1]*i/N,e=i===N?.15:1,z1=zs(x+n[0]*e,y+n[1]*e),z2=zs(x-n[0]*e,y-n[1]*e);if(z1===null||z2===null){pr=-1;continue;}const id=P.length/3;P.push(x+n[0]*e,y+n[1]*e,z1*sg,x-n[0]*e,y-n[1]*e,z2*sg);if(pr>=0)I.push(pr,pr+1,id,pr+1,id+1,id);pr=id;}}};
    const S0=[[218,931],[262,929],[306,927],[350,925],[394,923],[438,921],[482,919],[524,916],[562,911],[594,903],[618,893],[636,880],[650,864],[664,848],[678,832]],E0=[[288,990],[342,992],[395,995],[438,998],[482,1001],[530,1004],[576,1009],[616,1014],[658,1019],[704,1020],[735,1010],[752,994],[770,976],[788,956],[834,911]];S0.forEach((a,i)=>line(a,E0[i]));
    for(let i=0;i<8;i++)line([372+i*32,1121-i*2],[418+i*32,1177-i*6]);
    const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);G.computeVertexNormals();return G;})();
  /* Bremshebel, Schaltwippe und Seitenplatte als rundum gerundete Körper: Querschnitt ohne Fasen, Ecken weich, Hebel nach außen gestellt */
  const chk=(p,k)=>{for(let q=0;q<k;q++)p=p.flatMap((a,i)=>{const c=p[(i+1)%p.length];return[[a[0]*.75+c[0]*.25,a[1]*.75+c[1]*.25],[a[0]*.25+c[0]*.75,a[1]*.25+c[1]*.75]];});return p;};
  const lvG=(H,w,r,bent,h,gr)=>{const sd=sdG(H),y0=hq([940,900])[1],xs=H.map(p=>p[0]),ys=H.map(p=>p[1]),mx=bent?26:w+3;
    const f=(x,y,z)=>{const t=bent?Math.max(0,(y0-y)/145):0,q=1-.32*Math.max(0,t-.35),zz=bent?(z-(1.5+7.15*t*t+6*t))/q:z,d=sd(x,y)-gr,a=d+r,c=Math.abs(zz)-w+r;return(Math.hypot(Math.max(a,0),Math.max(c,0))+Math.min(Math.max(a,c),0)-r);};
    const m=mesh(f,[Math.min(...xs)-6,Math.min(...ys)-6,bent?-w-3:-mx],[Math.max(...xs)+6,Math.max(...ys)+6,mx],h,()=>[1,1,1],'hebel'+w);
    return[1,-1].map(s=>{const G=new T.BufferGeometry(),P=m.pos.slice(),N=m.nor.slice(),I=m.idx.slice();if(s<0){for(let i=2;i<P.length;i+=3){P[i]*=-1;N[i]*=-1;}for(let i=0;i<I.length;i+=3){const q=I[i];I[i]=I[i+1];I[i+1]=q;}}G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setIndex(new T.BufferAttribute(I,1));return G;});};
  const LV=[[lvG(crv([[925,898],[947,896],[960,935],[969,990],[957,1060],[948,1180],[936,1260],[907,1390],[872,1495],[832,1588],[812,1655],[818,1720],[840,1768],[838,1797],[816,1812],[782,1762],[745,1680],[742,1635],[766,1555],[802,1445],[842,1335],[870,1272],[883,1235],[882,1198],[866,1145],[838,1072],[884,1040],[912,960]].map(hq),3),9,7.8,true,.95,2.6),'cb'],
    [lvG(chk([[866,1282],[806,1328],[714,1380],[696,1422],[664,1578],[672,1602],[714,1640],[732,1638],[790,1470],[840,1338]].map(hq),2),4.6,3.2,true,.95,1.6),'blk2'],
    [lvG(chk([[738,1092],[840,985],[925,893],[934,900],[928,935],[890,1040],[850,1058],[770,1088]].map(hq),2),15.6,4.5,false,1.2,2),'blk2']];
  const lnM=new T.MeshStandardMaterial({color:0x050607,roughness:.95,side:T.DoubleSide}),lvM=new T.MeshPhysicalMaterial({color:0x1b1e21,roughness:.38,metalness:.25,clearcoat:.55,clearcoatRoughness:.25}),hoodM=new T.MeshPhysicalMaterial({color:0x202327,roughness:.78,sheen:.25,sheenRoughness:.6,sheenColor:new T.Color(0x8a929a)});
  for(const s of[1,-1]){const z=205*s,Hp=new T.Group(),Hg=new T.Group();Hp.position.set(st[0],0,z);Hp.rotation.y=s*Math.PI/18;Hg.position.set(-st[0],0,-z);Hp.add(Hg);B.add(Hp);tube([v([bc[0]+36,bc[1]-2],204.4*s),v([st[0]-6,st[1]+2],z),v([st[0]+36,st[1]-16],z-5*s),v([st[0]+50,st[1]-58],z+(GV?1:-2)*s),v([st[0]+22,st[1]-104],z+(GV?18:9)*s),v([st[0]-44,st[1]-124],z+(GV?26:12)*s),v([st[0]-88,st[1]-122],z+(GV?30:12)*s)],t=>{const q=(t<1/6?t*6:1+(t-1/6)*27)%1;return 14.9+1.25*q-(q>.93?(q-.93)*14:0);},tape,B,330);
    const at=p=>{const q=hq(p);return[st[0]+q[0],st[1]+q[1]];};
    for(const[gg,m]of[[HG,hoodM],[HL,lnM]]){const o=M(gg,m,Hg);o.position.set(st[0],st[1],z);}
    /* Seitenplatte unter der Gummikante */
    for(const[gg,m]of LV){const o=M(gg[s>0?0:1],m==='cb'?lvM:blk2,Hg);o.position.set(st[0],st[1],z);}ex([[745,1086],[815,1062],[832,1080],[830,1092],[755,1095]].map(at),16,blk,z,Hg,1.5,false);
    /* Taste innen am Höcker */
    {const c=at([846,806]);ex([[-3.4,-2.6],[2.8,-3.4],[3.6,2.8],[-2.6,3.6]].map(q=>[c[0]+q[0],c[1]+q[1]]),2.2,hoodM,z-16.9*s,Hg,.7,true);}
    /* Carbonhebel: Seitenprofil der Vorlage, nach außen gestellt, zur Spitze schmaler */
    const bend=o=>{const a=o.geometry.attributes.position,y0=at([940,900])[1],zc=z-o.position.z;for(let i=0;i<a.count;i++){const t=Math.max(0,(y0-a.getY(i))/145);a.setZ(i,zc+(a.getZ(i)-zc)*(1-.32*Math.max(0,t-.35))+s*(1.5+13*t*t*.55+6*t));}o.geometry.computeVertexNormals();return o;};
    for(let i=0;i<11;i++){const y=1412+i*17,a=[704-i*3.6,y],b=[Math.min(820-i*7.5,a[0]+84),y+52-i*1.2];if(b[1]>1628)continue;bend(tube([v(at(a),z+4.55*s),v(at(b),z+4.55*s)],[.55,.55],blk,Hg));}
    cyl(1.3,1,led,...at([775,1400]),z-.6*s,Hg);}
  }
  /* Laufräder */
  const wheel=(c,ro=80)=>{const dR=ro-80;const W=new T.Group();W.position.set(c[0],c[1],0);B.add(W);const lat=(pts,m)=>{const o=M(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),110),m,W);o.rotation.x=Math.PI/2;return o;};
    const R=g.R,tR=Math.max(13.5,Math.min(MT?29.5:26,(R-g.rimR)/2)),r=R-2*tR+1;const ty=[];for(let i=0;i<=20;i++){const a=(-.5+i/20)*Math.PI*(GV?1.46:1.24);ty.push([R-tR+tR*Math.cos(a),tR*Math.sin(a)]);}lat(ty,rub);
    if(GV){/* Profil: feine Stollen, Mitte flach, Schultern kräftiger */const kn=(n,al,a,b,h,ver,sk)=>{const G=new T.BoxGeometry(h,a,b),o=new T.InstancedMesh(G,rub,n*(al?2:1)),q1=new T.Quaternion(),mx=new T.Matrix4(),X=new T.Vector3(),Y1=new T.Vector3(),Z1=new T.Vector3();let k=0;for(const sg of al?[1,-1]:[1])for(let i=0;i<n;i++){const t=(i+ver)/n*Math.PI*2,c1=Math.cos(t),s1=Math.sin(t),rr=R-tR+(tR+h*.25)*Math.cos(al),e=Math.cos(al);X.set(c1*e,s1*e,Math.sin(al)*sg);Y1.set(-s1,c1,0);Z1.crossVectors(X,Y1);mx.makeBasis(X,Y1,Z1);q1.setFromRotationMatrix(mx);if(sk)q1.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),sk*sg));o.setMatrixAt(k++,new T.Matrix4().compose(new T.Vector3(c1*rr,s1*rr,(tR+h*.25)*Math.sin(al)*sg),q1,new T.Vector3(1,1,1)));}o.frustumCulled=false;o.receiveShadow=true;W.add(o);};
      if(MT){kn(92,0,13,7.6,4.2,0,0);kn(92,.24,12,8.4,4,.5,.12);kn(92,.52,11,9,3.8,.02,-.2);kn(92,.86,13,9.5,5,.5,0);kn(92,1.1,8,7,3.6,0,0);}else{kn(300,0,4.6,5,1.5,0,.78);kn(300,.26,4.4,4.4,1.5,.5,.78);kn(300,.52,4.2,4.4,1.7,0,.5);kn(240,.80,5,5.2,2.6,.25,0);kn(240,1.05,4,5.4,2.2,.75,0);}}
    const dp=MT?30:GV?33:54;lat(MT?[[r+10,-14],[r+9,-18.4],[r-2,-19],[r-11,-17.5],[r-dp+5,-8],[r-dp,0],[r-dp+5,8],[r-11,17.5],[r-2,19],[r+9,18.4],[r+10,14]]:GV?[[r+10,-11],[r+9,-15],[r-2,-15.6],[r-14,-14.5],[r-dp+6,-7.5],[r-dp,0],[r-dp+6,7.5],[r-14,14.5],[r-2,15.6],[r+9,15],[r+10,11]]:[[r+14,-9],[r+13,-12.5],[r-3,-13.5],[r-18,-14],[r-dp+10,-7],[r-dp,0],[r-dp+10,7],[r-18,14],[r-3,13.5],[r+13,12.5],[r+14,9]],rimM);
    const sp=new T.CylinderGeometry(.9,.9,1,6),n=24,im=new T.InstancedMesh(sp,alu,n),q=new T.Quaternion(),Y=new T.Vector3(0,1,0);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,sd=i%2?1:-1,b=a+(i%4<2?.42:-.42),p1=new T.Vector3(Math.cos(b)*20,Math.sin(b)*20,sd*26),p2=new T.Vector3(Math.cos(a)*(r-dp+2),Math.sin(a)*(r-dp+2),0),d=p2.clone().sub(p1),l=d.length();q.setFromUnitVectors(Y,d.normalize());im.setMatrixAt(i,new T.Matrix4().compose(p1.add(p2).multiplyScalar(.5),q,new T.Vector3(1,l,1)));}im.castShadow=true;W.add(im);
    {const ng=new T.CylinderGeometry(1.9,1.9,11,8),ni=new T.InstancedMesh(ng,blk,n);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;q.setFromUnitVectors(Y,new T.Vector3(Math.cos(a),Math.sin(a),0));ni.setMatrixAt(i,new T.Matrix4().compose(new T.Vector3(Math.cos(a)*(r-dp-5),Math.sin(a)*(r-dp-5),0),q,new T.Vector3(1,1,1)));}W.add(ni);const a=2.2;tube([new T.Vector3(Math.cos(a)*(r-dp+4),Math.sin(a)*(r-dp+4),0),new T.Vector3(Math.cos(a)*(r-dp-26),Math.sin(a)*(r-dp-26),0)],2.6,blk,W);}
    cyl(17,58,dk,0,0,0,W);cyl(24,5,dk,0,0,26,W);cyl(24,5,dk,0,0,-26,W);cyl(8,118,alu,0,0,0,W);
    const ds=new T.Shape();ds.absarc(0,0,80+dR,0,Math.PI*2);const hl=new T.Path();hl.absarc(0,0,64+dR,0,Math.PI*2);ds.holes.push(hl);for(let i=0;i<48;i++){const a=i/48*Math.PI*2+(i%3)*.03,R1=[76,72,68][i%3]+dR,c=new T.Path();c.absarc(Math.cos(a)*R1,Math.sin(a)*R1,1.9,0,Math.PI*2,true);ds.holes.push(c);}const dg=M(new T.ExtrudeGeometry(ds,{depth:2,bevelEnabled:false,curveSegments:36}),sil,W);dg.position.z=-40;for(let i=0;i<6;i++){const a=i/6*Math.PI*2;tube([new T.Vector3(Math.cos(a)*20,Math.sin(a)*20,-39),new T.Vector3(Math.cos(a+.35)*(66+dR),Math.sin(a+.35)*(66+dR),-39)],t=>[9-3*t,1.6],blk,W);}
    return W;};
  spin.f=wheel(g.fAxle,MT?100:80);spin.r=wheel(g.rAxle,MT?90:80);
  /* Antrieb rechts (z>0) */
  const gear=(R,n,d,m,ri,par,z)=>{const s=new T.Shape();for(let i=0;i<n*4;i++){const a=i/(n*4)*Math.PI*2,r=[R-3,R+1.5,R+1.5,R-3][i%4];i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(r,0);}const h=new T.Path();h.absarc(0,0,ri,0,Math.PI*2);s.holes.push(h);const o=M(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:30}),m,par);o.position.z=z;return o;};
  const crank=new T.Group();B.add(crank);const C=D.crank;
  const rT=n=>12.7/(2*Math.sin(Math.PI/n)),deg=Math.PI/180,pol=(r,a)=>[r*Math.cos(a*deg),r*Math.sin(a*deg)],neg=p=>p.map(q=>[-q[0],-q[1]]).slice();
  /* Zahnrad mit echten Zahnlücken */
  const cog=(n,d,m,ri,par,z,holes=[])=>{const R=rT(n),s=new T.Shape();for(let i=0;i<n;i++)for(const[a,r]of[[-.5,R-3.2],[-.27,R-2.2],[-.12,R+3.1],[.12,R+3.1],[.27,R-2.2]]){const t=(i+a)/n*Math.PI*2,x=Math.cos(t)*r,y=Math.sin(t)*r;(i||a>-.5)?s.lineTo(x,y):s.moveTo(x,y);}const h=new T.Path();h.absarc(0,0,ri,0,Math.PI*2,true);s.holes.push(h);for(const q of holes){const c=new T.Path();c.absellipse(q[0],q[1],q[2],q[3],0,Math.PI*2,true,q[4]||0);s.holes.push(c);}const o=M(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:26}),m,par);o.position.z=z;return o;};
  /* ---- Kurbelgarnitur: Kettenblatt aus einem Stück, Silberstege paarweise, Spider mit Kurbelarm verschmolzen ---- */
  const ZR=MT?34:GV?40:50;cog(ZR,2.4,satin,MT?58:GV?70:86,crank,44.6);if(!GV)cog(37,2.4,blk2,56,crank,38);
  {const sec=(a0,a1,b0,b1,r0,r1,n=4)=>{const p=[];for(let i=0;i<=n;i++)p.push(pol(r0,a0+(a1-a0)*i/n));for(let i=n;i>=0;i--)p.push(pol(r1,b0+(b1-b0)*i/n));return p;};
    if(GV){/* geschwungene Schlitze und Silberstege wie in 2D */const F=(r,a)=>pol(r,a-26*(r-48)/24),sl=(a0,a1,r0,r1,b0=a0,b1=a1)=>{const p=[];for(let i=0;i<=5;i++)p.push(F(r0+(r1-r0)*i/5,a0+(b0-a0)*i/5));for(let i=0;i<=3;i++)p.push(F(r1,b0+(b1-b0)*i/3));for(let i=5;i>=0;i--)p.push(F(r0+(r1-r0)*i/5,a1+(b1-a1)*i/5));return p;};
      const ho=[],rg=[];for(let q=0;q<4;q++)for(const[o,w0,w1]of[[14,9,14],[38,8,14],[62,8,13]])ho.push(sl(q*90+o,q*90+o+w0,MT?48.4:50,MT?58:69,q*90+o-2,q*90+o-2+w1));for(let i=0;i<90;i++)rg.push(pol(MT?62.6:74.5,i*4));ex(rg,4.2,blk2,48.2,crank,.8,false,[[0,0,44],...ho]);
      for(let q=0;q<4;q++)ex(sl(q*90-9,q*90+3,46,MT?60.8:72.5,q*90-3,q*90+6),2.4,satin,50.8,crank,.7,false);{const o=M(new T.TorusGeometry(MT?62.2:74,.8,8,90),satin,crank);o.position.z=50;}}else{
    const H=[sec(108,116,106,112,55,66),sec(92,103,92,103,55,79),sec(80,88,72,88,57,79),sec(196,206,198,208,57,79),sec(210,217,212,220,57,79),sec(153,160,150,158,62,79)],all=[...H,...H.map(neg)];
    const ring=[];for(let i=0;i<72;i++)ring.push(pol(94,i*5));ex(ring,4.2,blk2,48.2,crank,.8,false,[[0,0,44],...all]);
    /* Silberstege */
    const bar=(a,b,w)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),n=[-d[1]/l*w,d[0]/l*w];return[[a[0]+n[0],a[1]+n[1]],[b[0]+n[0]*1.25,b[1]+n[1]*1.25],[b[0]-n[0]*1.25,b[1]-n[1]*1.25],[a[0]-n[0],a[1]-n[1]]].reverse();};
    for(const f of[1,-1]){const q=(x,y)=>[x*f,y*f];for(const[a,b,w]of[[q(-41,84),q(-32,41),2.6],[q(-63,67),q(-54,24),2.1],[q(50,79),q(6,47),2.9],[q(68,64),q(32,41),2.1]])ex(bar(a,b,w),2.6,satin,50.6,crank,.7,false);
      const p=[];for(let i=0;i<=22;i++)p.push(pol(97,(f>0?133:313)+i*4));for(let i=22;i>=0;i--)p.push(pol(i%22?87.5:92,(f>0?133:313)+i*4));ex(p,2.4,satin,50.2,crank,.6,false);
      const r2=[];for(let i=0;i<=22;i++)r2.push(pol(96.5,(f>0?46:226)+i*4));for(let i=22;i>=0;i--)r2.push(pol(95,(f>0?46:226)+i*4));ex(r2,1.6,satin,50.2,crank,.3,false);
      for(const a of[128,40])cyl(2.6,2,dk,...pol(88,a+(f>0?0:180)),51.3,crank);}}}
  {const pts=[[.1,10],[20,10],[38,8.6],[44.5,6],[47,2],[47,-6]].map(p=>new T.Vector2(p[0],p[1])),o=M(new T.LatheGeometry(pts.reverse(),72),blk2,crank);o.material.side=T.DoubleSide;o.rotation.x=Math.PI/2;o.position.z=49;cyl(1.4,1,led,-20,28,59,crank);for(const a of[0,1])tube(Array.from({length:19},(_,i)=>{const t=(a*180+22+i*7.6)*deg;return new T.Vector3(Math.cos(t)*41,Math.sin(t)*41,57.2);}),[.8,.8],blk,crank,36);}
  /* Arme: hohl gebauter Carbonarm mit breitem Ansatz, Gegenstück läuft in den Spider */
  for(const sg of[1,-1]){const m=p=>{const q=p.map(a=>[a[0]*sg,a[1]]);return sg<0?q.reverse():q;},z=66*sg;const e=[];for(let i=0;i<=12;i++){const t=(-90+i*15)*deg;e.push([C+Math.cos(t)*14.8,Math.sin(t)*14.8]);}
    /* rundes Auge um die Achse, weich in den Arm auslaufend */const eye=[];for(let i=0;i<=96;i++){const t=(76+i*208/96)*deg;eye.push([Math.cos(t)*24,Math.sin(t)*24]);}
    ex(m([...eye,[18,-21.3],[32,-19.4],[60,-17.5],...e,[60,17.5],[32,19.4],[18,21.3]]),13.5,cb,z,crank,4.6,false);
    if(sg>0){const o=M(new T.LatheGeometry([[31,-3],[30.4,1],[27,3.4],[.1,3.6]].map(p=>new T.Vector2(...p)),64),blk2,crank);o.rotation.x=Math.PI/2;o.position.z=57.6;}
    ex(m([[26,3.2],[C-34,2],[C-28,5.2],[26,6.6]]),1.6,satin,z+6.6*sg,crank,.4,false);ex(m([[24,-14.5],[C-14,-11.5],[C-16,-10],[24,-12.6]]),1.2,dk,z+6.4*sg,crank,.3,false);
    {const o=M(new T.TorusGeometry(18.6,1.3,12,64),dk,crank);o.position.z=z+5.6*sg;}cyl(18,4,cb,0,0,z+5.4*sg,crank);cyl(13.5,2,blk,0,0,z+7.6*sg,crank);{const o=M(new T.TorusGeometry(13.6,.8,10,48),satin,crank);o.position.z=z+8.2*sg;}cyl(5.2,2.4,rub,0,0,z+8*sg,crank);
    {const o=M(new T.TorusGeometry(8.2,2,12,40),satin,crank);o.position.set(C*sg,0,z+6.4*sg);}cyl(7,2,blk,C*sg,0,z+6.2*sg,crank);}
  cyl(14.5,112,dk,0,0,0,crank);
  /* ---- Kassette: gefräst, große Ritzel mit Langlöchern ---- */
  const cs=new T.Group();cs.position.set(g.rAxle[0],g.rAxle[1],0);B.add(cs);const TC=MT?[10,12,14,16,18,21,24,28,32,38,44,52]:GV?[10,11,12,13,15,17,19,21,24,28,32,38,46]:[10,11,12,13,15,17,19,21,24,28,32,36],Zc=i=>56.5-i*(MT?2.95:GV?2.75:3);
  if(GV){const cA=new T.MeshStandardMaterial({color:0x9aa0a5,roughness:.4,metalness:.85}),cB=new T.MeshStandardMaterial({color:0x6d7379,roughness:.42,metalness:.85}),cD=new T.MeshPhysicalMaterial({color:0x202327,roughness:.45,metalness:.35,clearcoat:.25});
    const rund=p=>{for(let q=0;q<2;q++)p=p.flatMap((a,i)=>{const c=p[(i+1)%p.length];return[[a[0]*.82+c[0]*.18,a[1]*.82+c[1]*.18],[a[0]*.18+c[0]*.82,a[1]*.18+c[1]*.82]];});return p;};
    TC.forEach((n,i0)=>{const R=rT(n),rn=i0?rT(TC[i0-1]):0,z=Zc(i0),i=MT&&i0?i0+1:i0;
      if(i>=10){const K=[0,0,0,0,0,0,0,0,0,0,18,20,24][i],ra1=R-6.6,ri1=rn-7,H=[],pt=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],w=Math.PI/K,o1=ra1-3.4,i1=ri1+3.2;
        cog(n,1.8,cA,ra1-.6,cs,z);
        if(o1-i1>4)for(let q=0;q<K;q++){const a=(q+.5)*2*w+i*.13,e=2.1,f=q%2?[.93,.34]:[.34,.93],hw=(k,r)=>w*k-e/r*.5;H.push(rund([pt(o1,a-hw(f[0],o1)),pt(o1,a),pt(o1,a+hw(f[0],o1)),pt(i1,a+hw(f[1],i1)),pt(i1,a),pt(i1,a-hw(f[1],i1))]));}
        const O=[];for(let q=0;q<96;q++)O.push(pt(ra1,q/96*Math.PI*2));ex(O,2.6,cD,z+.7,cs,.5,false,[[0,0,ri1],...H]);
        const nv=K/2;for(let q=0;q<nv;q++){const c=pt(ra1-1.5,(q*2+(i%2?1:0)+.02)*2*w+w+i*.13-w);cyl(1.25,.9,cA,c[0],c[1],z+2.3,cs);}
      }else{const h=[],k=[0,0,0,0,0,8,9,10,12,14][i];for(let q=0;q<k;q++){const a=q/k*Math.PI*2+i*.21;h.push([Math.cos(a)*(R-7.6),Math.sin(a)*(R-7.6),2,R*Math.PI/k*.5,a]);}
        cog(n,1.7,i%2?cB:cA,Math.max(15,i?rn-(i>5?5.4:3):15),cs,z,h);if(i>0&&i<10){const o=M(new T.TorusGeometry(Math.max(17,rn-4),.9,8,60),cD,cs);o.position.z=z+1.9;}}});
    {const o=M(new T.CylinderGeometry(17,17,3.4,48,1,true),blk2,cs);o.material=blk2.clone();o.material.side=T.DoubleSide;o.rotation.x=Math.PI/2;o.position.z=59.4;const q=M(new T.TorusGeometry(16.4,1.1,10,56),blk2,cs);q.position.z=61;for(let k=0;k<16;k++){const a=k/16*Math.PI*2,b=M(new T.BoxGeometry(2.4,2.6,2.6),blk2,cs);b.position.set(Math.cos(a)*14.7,Math.sin(a)*14.7,59.6);b.rotation.z=a;}}
  }else TC.forEach((n,i)=>{const R=rT(n),h=[];if(i>=7){const k=[0,0,0,0,0,0,0,9,10,12,14,16][i];for(let q=0;q<k;q++){const a=q/k*Math.PI*2+i*.21;h.push([Math.cos(a)*(R-8.4),Math.sin(a)*(R-8.4),2.3,R*Math.PI/k*.52,a]);}}cog(n,1.7,i%2?champ:champ2,Math.max(15,i?rT(TC[i-1])-(i>6?6:3):15),cs,Zc(i),h);});
  if(!GV)cyl(16.5,3,blk,0,0,59,cs);if(!GV){const o=M(new T.TorusGeometry(14.5,1.6,10,40),blk2,cs);o.position.z=60.5;}cyl(9.5,3,rub,0,0,60,cs);
  /* ---- Kette: einzelne Glieder, laufen mit ---- */
  const ra=g.rAxle,GI=MT?5:GV?9:7,Zd=Zc(GI)+.85,jo=GV?[ra[0]+23.3,ra[1]-103.8]:[ra[0]+29,ra[1]-91],lo=GV?[ra[0]+19.8,ra[1]-180.8]:[ra[0]-19,ra[1]-150],NJ=GV?13:11,NU=GV?15:13,rj=rT(NJ),rl=rT(NU);
  const path=[];{const K=[{c:[0,0],r:rT(ZR),s:1},{c:lo,r:rl,s:1},{c:jo,r:rj,s:-1},{c:ra,r:rT(TC[GI]),s:1}];
    const tg=K.map((a,i)=>{const b=K[(i+1)%4],D2=[b.c[0]-a.c[0],b.c[1]-a.c[1]],L=Math.hypot(...D2),th=Math.atan2(D2[1],D2[0])-Math.asin((a.s*a.r-b.s*b.r)/L);return[-Math.sin(th),Math.cos(th)];});
    K.forEach((k,i)=>{const n0=tg[(i+3)%4],n1=tg[i];let a0=Math.atan2(n0[1]*k.s,n0[0]*k.s),a1=Math.atan2(n1[1]*k.s,n1[0]*k.s);if(k.s>0)while(a1>a0)a1-=Math.PI*2;else while(a1<a0)a1+=Math.PI*2;const N=i?18:44;for(let q=0;q<=N;q++){const a=a0+(a1-a0)*q/N;path.push([k.c[0]+Math.cos(a)*k.r,k.c[1]+Math.sin(a)*k.r]);}});}
  let len=0;const cum=[0];for(let i=0;i<path.length;i++){const a=path[i],b=path[(i+1)%path.length];len+=Math.hypot(b[0]-a[0],b[1]-a[1]);cum.push(len);}
  const NL=Math.round(len/25.4)*2,pit=len/NL,chain=(()=>{const lk=(h,f)=>{const sh=new T.Shape();sh.absarc(0,0,h,Math.PI*.5,Math.PI*1.5);sh.quadraticCurveTo(pit/2,-h*f,pit,-h);sh.absarc(pit,0,h,-Math.PI*.5,Math.PI*.5);sh.quadraticCurveTo(pit/2,h*f,0,h);const c=new T.Path();c.absellipse(pit/2,0,2.5,1.1,0,Math.PI*2,true);sh.holes.push(c);return new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false,curveSegments:6});},gO=lk(4.1,.75),gI=lk(3.9,.5);
    const mk=(gg,m,z)=>{const o=new T.InstancedMesh(gg,m,NL/2);o.castShadow=true;o.frustumCulled=false;o.userData.z=z;B.add(o);return o;};const pin=new T.InstancedMesh(new T.CylinderGeometry(1.8,1.8,7.4,10).rotateX(Math.PI/2),dk,NL);pin.frustumCulled=false;B.add(pin);return{o:[mk(gO,satin,48.6),mk(gO,satin,42.6)],i:[mk(gI,chr,47.4),mk(gI,chr,43.8)],pin};})();
  const atS=s=>{s=((s%len)+len)%len;let lo2=0,hi=path.length;while(hi-lo2>1){const m=(lo2+hi)>>1;cum[m]<=s?lo2=m:hi=m;}const a=path[lo2],b=path[(lo2+1)%path.length],k=(s-cum[lo2])/(cum[lo2+1]-cum[lo2]||1);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];};
  const zAt=x=>{const e=Zd-45.6,x0=ra[0]+60;return x>-60?0:x<x0?e:e*(x+60)/(x0+60);};
  const m4=new T.Matrix4(),qz=new T.Quaternion(),ax=new T.Vector3(0,0,1),one=new T.Vector3(1,1,1);
  const setChain=o=>{for(let i=0;i<NL;i++){const a=atS(i*pit+o),b=atS((i+1)*pit+o),z=zAt(a[0]);qz.setFromAxisAngle(ax,Math.atan2(b[1]-a[1],b[0]-a[0]));for(const k of i%2?chain.i:chain.o){m4.compose(new T.Vector3(a[0],a[1],k.userData.z+z-.5),qz,one);k.setMatrixAt(i>>1,m4);}m4.compose(new T.Vector3(a[0],a[1],45.6+z),qz,one);chain.pin.setMatrixAt(i,m4);}for(const k of[...chain.o,...chain.i,chain.pin])k.instanceMatrix.needsUpdate=true;};setChain(0);
  /* ---- Schaltwerk nach den Vorlagenfotos: Silberarm, Akku hinten, Parallelogramm, großer unterer Umlenker ---- */
  {const Zp=Zd;if(GV){/* Direktmontage auf der Achse, Umrisse aus der 2D-Zeichnung (Bildpunkte, Achse bei 310/202) */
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
  }else{const P=(...a)=>a.map(q=>[ra[0]+q[0],ra[1]+q[1]]),p1=(x,y)=>[ra[0]+x,ra[1]+y];
    ex(P([-18,-5],[-9.5,-9],[-8,-16],[-12,-23],[-26,-29],[-33,-37],[-38,-57],[-38,-70],[-47,-70],[-49,-56],[-44,-36],[-41,-24],[-28,-10]),10,satin,65,B,2.6);
    cyl(9.4,5,satin,...p1(-18,-15),70);cyl(6.6,2,blk,...p1(-18,-15),72.6);cyl(3,2.4,sil,...p1(-18,-15),72.8);ex(P([-24,-20],[-15,-26],[-30,-34],[-35,-44],[-39,-44],[-36,-28]),2,blk2,70.2,B,.6,false);
    ex(P([-80,-37],[-74,-32],[-55,-26.5],[-45,-32],[-48,-56],[-53,-72],[-77,-72],[-80,-66]),23,blk2,60,B,4,false);ex(P([-76,-42],[-62,-37],[-60,-66],[-75,-67]),2,blk,71.6,B,.6,false);tube([v(p1(-52,-30),71.8),v(p1(-57,-70),71.8)],[.8,.8],blk);
    for(const y of[-73,-80,-87]){const o=M(new T.CylinderGeometry(3.8,3.8,5.6,20),sil);o.position.set(...p1(-46,y),63);}
    ex(P([-46,-58],[-30,-62],[-14,-58],[2,-50],[8,-60],[2,-72],[-20,-76],[-44,-74]),13,blk,55,B,2.5);
    ex(P([-39,-55],[-28,-54],[-12,-57],[0,-64],[9.5,-75],[7,-80],[1,-79],[-8,-69],[-20,-63.5],[-38,-62.5]),6,satin,67,B,2);
    ex(P([-40,-73],[-20,-76],[4,-85],[7,-92],[1,-93],[-20,-85],[-40,-82]),6,blk2,66,B,1.8);for(const q of[[-37,-59],[6,-77],[-37,-77],[3,-89]])bolt(...p1(...q),70.2,3.2);
    ex(P([-21,-82],[6,-87],[9,-114],[-17,-114],[-21,-106]),20,blk2,53,B,3,false);
    ex(P([1,-49],[14,-50],[28,-61],[40,-80],[43,-93],[36,-108],[22,-106],[10,-101],[5,-84],[4,-66]),20,cb,58,B,4.6);cyl(1.5,1,led,...p1(29,-70),68.6);tube([v(p1(16,-58),68.4),v(p1(30,-80),68.6),v(p1(33,-100),68.2)],[.7,.7],dk);
    /* Käfig */
    for(const z of[Zp+8,Zp-8])ex(P([21,-101],[34,-101],[40,-104],[37,-113],[7,-164],[-7,-181],[-23,-182.5],[-65,-151],[-66,-146],[-61,-143],[-36,-143],[-24,-145],[-14,-142],[-6,-135],[4,-121]),3.2,cb,z,B,1.2,true,[[[-52,-152.5],[-27,-154],[-19,-161],[-8,-156],[-5,-160],[-12,-173],[-20,-175]].map(q=>[ra[0]+q[0],ra[1]+q[1]])]);
    cyl(6,4,dk,...p1(27,-110),Zp+11);cyl(3,4.6,sil,...p1(27,-110),Zp+11.2);bolt(...lo,Zp+11,4);
    }/* Umlenkrollen */
    for(const[c,n,rr]of[[jo,NJ,rj],[lo,NU,rl]]){const w=new T.Group();w.position.set(c[0],c[1],0);B.add(w);const h=[];for(let q=0;q<5;q++){const a=q/5*Math.PI*2;h.push([Math.cos(a)*(rr*.56),Math.sin(a)*(rr*.56),rr*.15,rr*.25,a+.5]);}cog(n,2.6,blk,4,w,Zp-1.3,h);if(n===NU){const o=M(new T.TorusGeometry(rr*.76,1.3,8,48),satin,w);o.position.z=Zp+1.4;for(let q=0;q<5;q++){const a=q/5*Math.PI*2+.63;tube([new T.Vector3(Math.cos(a)*6,Math.sin(a)*6,Zp+1.4),new T.Vector3(Math.cos(a+.35)*rr*.76,Math.sin(a+.35)*rr*.76,Zp+1.4)],[1.5,1],satin,w);}}cyl(6.5,8,dk,0,0,Zp,w);}}
  /* ---- Umwerfer: Akku-Motorblock, Gelenk, kantiger Käfig mit Silberfläche ---- */
  if(!GV){ex([[-70,172],[-62,178],[-45,187],[-18,187],[-4,172],[3,161],[-2,150],[-34,148],[-38,140],[-67,139],[-70,146]],27,blk2,36,B,4,false);ex([[-45,186],[-30,182],[-36,150],[-44,142],[-46,160]],2,blk,49.8,B,.6,false);ex([[-24,182],[-16,184],[-3,165],[-12,158],[-27,166]],2,cb,49.8,B,.7,false);cyl(1.5,1,led,-28,158,50.4);
    ex([[-35,157],[6,158],[8,150],[-3,130],[-31,130]],16,blk,44,B,2.4,false,[[-10,146,4.5]]);bolt(-29,152,52.4,3.4);bolt(2,153,52.4,3.4);for(const x of[-28,-7]){const o=M(new T.CylinderGeometry(3.2,3.2,8,18),sil);o.position.set(x,133,51);}
    ex([[-31,130],[-2,130],[-2,125],[-31,125]],20,blk2,46,B,1.5,false);
    const cg=[[-31,127],[7,127],[9,122],[8,110],[-7,107.5],[-35,103.5],[-81,72],[-87,75],[-46,113]];ex(cg,3,cb,55,B,1,false);ex(cg.map(q=>[q[0],q[1]-(q[1]<80?0:0)]),2.6,blk2,39.6,B,.8,false);
    ex([[-38,126.5],[-23,126.5],[-36,111],[-46,111.5]],1.8,satin,57,B,.5,false);ex([[-15,122],[4,122],[3,113],[-9,111]],1.4,blk,56.8,B,.4,false);
    ex([[-84,75],[-79,73],[-79,76]],17,blk2,47,B,.6,false);}
  const calM=new T.MeshStandardMaterial({color:0xc9ced2,roughness:.27,metalness:.92}),calD=new T.MeshStandardMaterial({color:0x8b9298,roughness:.35,metalness:.95}),padM=new T.MeshStandardMaterial({color:0x2a2d30,roughness:.8,metalness:.3});
  /* Flat-Mount-Sattel nach Vorlagenfoto: dreieckiges, durchbrochenes Gerüst, runder Kolbendeckel, zwei Schraubdome; ohne Schriftzug */
  const copM=new T.MeshStandardMaterial({color:0x8d6248,roughness:.55,metalness:.55});
  const cal=(c,to,o0,front)=>{const l=Math.hypot(to[0]-c[0],to[1]-c[1]),S=[(to[0]-c[0])/l,(to[1]-c[1])/l],Z=-40,K=.185,q=(px,py)=>{const t=61+(1745-py)*K,o=o0+(px-300)*K;return[c[0]+S[0]*t-S[1]*o,c[1]+S[1]*t+S[0]*o];},m=a=>a.map(p=>q(...p));
    const rod=(a,b,za,zb,r,mt,r2=r,n=32)=>{const A=v(q(...a),za),Bv=v(q(...b),zb),d=Bv.clone().sub(A),o=M(new T.CylinderGeometry(r2,r,d.length(),n),mt);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;};
    const OUT=[[330,1612],[348,1584],[410,1582],[437,1592],[520,1668],[602,1746],[632,1812],[624,1832],[592,1834],[560,1822],[480,1838],[402,1852],[380,1858],[352,1856],[338,1832],[352,1812],[358,1788],[350,1735],[345,1685],[336,1660]];
    const W=[[[372,1630],[412,1610],[424,1622],[410,1664],[384,1686],[374,1690]],[[432,1616],[482,1664],[466,1680],[436,1668],[424,1662]],[[512,1698],[566,1744],[524,1734]],[[528,1748],[586,1758],[576,1790],[530,1797]]];
    /* zwei Hälften mit Fenstern */
    ex(m(OUT),11,calM,Z-12,B,2.4,false,W.map(m));ex(m(OUT),9.5,calM,Z+11.6,B,2.4,false,W.map(m));
    /* geschlossene Enden: oben beim Leitungsanschluss, vorn die Keilspitze */
    ex(m([[334,1612],[350,1588],[408,1586],[428,1596],[404,1612],[368,1628]]),25,calM,Z,B,2,false);ex(m([[588,1742],[604,1752],[630,1812],[622,1829],[594,1831],[580,1812],[590,1776]]),27,calM,Z,B,2.6,false);
    ex(m([[352,1816],[400,1812],[402,1846],[354,1852]]),14,calM,Z-9,B,2,false);
    /* Kolbendeckel */
    for(const[z0,d]of[[Z-16,-1],[Z+15.4,1]]){const C=[440,1745];rod(C,C,z0+5*-d,z0+2.4*d,13.6,calM,13.6,48);rod(C,C,z0+2.4*d,z0+4.4*d,13.6,calM,12,48);rod(C,C,z0+4.4*d,z0+4.7*d,11.6,sil,11.4,48);
      const b=[493,1678];rod(b,b,z0-1*d,z0+3.4*d,3.7,sil);rod(b,b,z0+3.3*d,z0+3.7*d,2,blk);for(const w of[[388,1650],[552,1772]])rod(w,w,z0-3*d,z0+0*d,3.4,blk);}
    /* Schraubdome zum Rahmen */
    for(const y of[1645,1840]){rod([300,y],[348,y],Z-13,Z-13,5.4,calM);rod([346,y],[372,y],Z-13,Z-13,5.4,calM,3.6);rod([299,y],[300.5,y],Z-13,Z-13,3.2,blk);}
    if(front)ex(m([[283,1560],[299,1560],[299,1925],[283,1925]]),14,calD,Z-13,B,1.6,false);
    /* Beläge kupferfarben, Feder und Haltestift in der Öffnung */
    for(const d of[-1,1]){ex(m([[392,1700],[486,1690],[505,1720],[498,1800],[398,1806]]),2.6,copM,Z+d*3.6,B,.4,false);ex(m([[392,1690],[470,1650],[500,1672],[510,1718],[490,1800],[396,1808]]),1.8,padM,Z+d*6,B,.3,false);for(let k=0;k<4;k++)ex(m([[462+k*11,1676+k*9],[470+k*11,1672+k*9],[476+k*11,1690+k*9],[468+k*11,1694+k*9]]),3,copM,Z+d*4,B,.3,false);}
    rod([493,1678],[493,1678],Z-12,Z+12,1.5,sil);
    /* Leitungsanschluss und Entlüftung */
    rod([372,1592],[340,1552],Z-9,Z-9,5.2,calM,4.8);rod([344,1557],[333,1543],Z-9,Z-9,3.4,blk);{const h=(a,o)=>{const t=a;return v([c[0]+S[0]*t-S[1]*o,c[1]+S[1]*t+S[0]*o],Z-10);};tube([v(q(335,1546),Z-9),h(112,o0+4),h(128,o0-1),h(150,o0-8)],2.6,blk,B,24);}
    rod([606,1800],[640,1806],Z+9,Z+9,3.4,calD);};
  if(MT){const cal4=(ax,w,ro,vorn)=>{const rr=[Math.cos(w),Math.sin(w)],tt=rr[0]>0?[-rr[1],rr[0]]:[rr[1],-rr[0]],Z=-40,q=(x,y)=>[ax[0]+rr[0]*(ro+x)+tt[0]*y,ax[1]+rr[1]*(ro+x)+tt[1]*y],rd=p=>{let a=p.map(k=>q(...k));for(let i=0;i<2;i++)a=a.flatMap((b,j)=>{const c=a[(j+1)%a.length];return[[b[0]*.78+c[0]*.22,b[1]*.78+c[1]*.22],[b[0]*.22+c[0]*.78,b[1]*.22+c[1]*.78]];});return a;};
      const bD=[[-23,-27],[-16,-39],[4,-40],[18,-35],[27,-22],[29,-11],[29,12],[27,24],[18,36],[4,41],[-16,40],[-23,28]];
      for(const d of[1,-1]){ex(rd(bD),12,calM,Z+d*11.4,B,2.6,false);for(const[x,y,r]of[[3,-21,11],[3,20,12.5]]){const c=q(x,y);cyl(r+1.4,2.6,calD,...c,Z+d*17.8);cyl(r,4.4,calM,...c,Z+d*18.4);cyl(r*.72,5,sil,...c,Z+d*18.6);cyl(r*.36,5.6,blk,...c,Z+d*18.6);}
        ex(rd([[-10,-14],[24,-14],[24,14],[-10,14]]),3,padM,Z+d*4,B,.4,false);ex(rd([[-10,-13],[22,-13],[22,13],[-10,13]]),2,copM,Z+d*2.2,B,.2,false);}
      for(const y of[-33,34])ex(rd([[-14,y-6],[14,y-6],[14,y+6],[-14,y+6]]),22,calM,Z,B,2,false);
      ex(rd([[22,-9],[36,-8],[39,-3],[39,4],[36,9],[22,10]]),7,alu,Z,B,1,false);for(const y of[-24,26]){const c=q(20,y);cyl(3,30,sil,...c,Z);cyl(1.6,30.6,blk,...c,Z);}
      /* Adapter und Leitungsanschluss */
      ex(rd([[-34,-47],[-14,-46],[-12,-30],[-18,-8],[-18,10],[-12,30],[-14,48],[-34,47],[-30,20],[-30,-18]]),12,calD,Z-15,B,1.6,false);for(const y of[-41,43]){const c=q(-20,y);cyl(5,4,sil,...c,Z-21.4);cyl(2.4,4.6,blk,...c,Z-21.4);}
      {const c=q(6,40);cyl(6.2,7,calD,...c,Z-15);cyl(4,8.6,sil,...c,Z-15);if(vorn)tube([v(c,Z-16),v(q(6,62),Z-19),v(mt.lp(mt.Ll*.74,-24),-66)],2.6,blk,B,30);else tube([v(c,Z-16),v(q(18,66),Z-16),v([ax[0]+(mt.Ser[0]-ax[0])*.52,ax[1]+(mt.Ser[1]-ax[1])*.52-7],-54)],2.6,blk,B,30);}};
    cal4(g.fAxle,Math.atan2(-mt.lu[1],-mt.lu[0])+.62,100,true);cal4(g.rAxle,Math.atan2(mt.Ser[1]-g.rAxle[1],mt.Ser[0]-g.rAxle[0])*.5+Math.atan2(mt.Mp[1]-g.rAxle[1],mt.Mp[0]-g.rAxle[0])*.5-.02,90,false);
  }else{cal(g.fAxle,g.htBot,15.5,true);cal(g.rAxle,[-90,18],10.5,false);}
  for(const c of[g.fAxle,g.rAxle])for(const s of[1,-1]){const zA=MT&&c===g.fAxle?80:62;if(zA===62)cyl(11,5,frame,c[0],c[1],62*s);else cyl(9,4,alu,c[0],c[1],82.4*s);cyl(5,zA===62?7:4,blk,c[0],c[1],(zA===62?62.5:83.2)*s);}
  /* Pedale */
  /* Klickpedal nach Art der Shimano-Rennradpedale: breite Trittfläche mit Edelstahlplatte, schmale Nase mit Haken vorn, gefederte Klaue hinten; ohne Schriftzug */
  const pl0=(T0,x)=>{if(x<=T0[0][0])return T0[0][1];for(let i=1;i<T0.length;i++)if(x<=T0[i][0]){const a=T0[i-1],b=T0[i],u=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*u;}return T0[T0.length-1][1];},pw=(T0,x,k=5)=>(pl0(T0,x-k)+2*pl0(T0,x-k/2)+2*pl0(T0,x)+2*pl0(T0,x+k/2)+pl0(T0,x+k))/8;
  const pedG=GV?null:(()=>{const Wd=[[-31,17],[-22,21],[-13,31],[8,32],[18,28],[31,18],[41,13],[45,10]],Tp=[[-31,3],[-21,6],[-15,12.5],[37.6,12.5],[39,17.4],[45,16.4]],Bt=[[-31,-4],[-16,-8],[0,-9.5],[12,-7],[28,0],[45,8]];
    const f=(x,y,z)=>{const A=Math.abs(z),e=1.9,a=A-pw(Wd,x)+e,b=Math.max(y-pw(Tp,x,1.6),pw(Bt,x,8)-y)+e,c=Math.max(x-45,-31-x)+e;let d=Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(c,0))+Math.min(Math.max(a,b,c),0)-e;
      d=smin(d,Math.max(Math.hypot(x,y)-9.8,A-32),4);
      const w1=Math.max(13-x,x-32,A-(15.5-(x-13)*.42)),w2=Math.max(-24-x,x+13,A-13),pk=Math.max(Math.hypot((x-2)/1.6,y+13)-7,A-24);/* Durchbrüche und Aussparung unten */
      d=smax(d,-w1,3);d=smax(d,-w2,3);return smax(d,-pk,3);};
    const m=mesh(f,[-35,-14,-36],[49,21,36],1.25,()=>[1,1,1],'pedal'),G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(m.pos,3));G.setAttribute('normal',new T.BufferAttribute(m.nor,3));G.setIndex(new T.BufferAttribute(m.idx,1));return G;})();
  if(GV){const rb=(x,y,z,h,r)=>{const a=Math.abs(x)-h[0]+r,b=Math.abs(y)-h[1]+r,c=Math.abs(z)-h[2]+r;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(c,0))+Math.min(Math.max(a,b,c),0)-r;};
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
    if(MT){const{Ser,Sf,Mp,tu}=mt,a=g.rAxle,L1=Math.hypot(Ser[0]-a[0],Ser[1]-a[1]),L2=Math.hypot(Mp[0]-a[0],Mp[1]-a[1]),e1=L1-g.R,ss=stay(Ser,a,[[0,23.5],[34,24],[Math.max(60,e1-6),36],[e1+40,43],[L1*.62,52],[L1,66]],[9,5.6],[8,6.5]),cS=stay(Mp,a,[[0,32],[18,33.5],[66,42],[150,49.5],[L2*.7,57],[L2,66]],[14,6.6],[10.5,7]),sB=[Ser[0]+(a[0]-Ser[0])*70/L1,Ser[1]+(a[1]-Ser[1])*70/L1];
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
  const ped=[1,-1].map(s=>{const p=new T.Group();B.add(p);M(pedG,cb,p);
    {const o=M(new T.BoxGeometry(15,1,60),satin,p);o.position.set(-1,12.2,0);for(const z of[-24,24]){const b=M(new T.CylinderGeometry(2.4,2.4,1.4,20),alu,p);b.position.set(-1,12.1,z);}}
    /* Klaue mit Feder und Einstellschraube */
    ex([[-22,-3],[-29,-6],[-38,-3],[-43,5],[-43.5,14],[-41,18.2],[-36.5,18.4],[-35.4,16],[-37.4,13],[-35.6,8.6],[-29,6.4],[-21,5]],33,champ2,0,p,1.4);cyl(4.6,29,blk2,-26,0,0,p);cyl(2,37,satin,-26,0,0,p);
    {const o=M(new T.CylinderGeometry(3.2,3.2,3,20),satin,p);o.rotation.z=Math.PI/2;o.position.set(-42.4,2.6,0);const h=M(new T.CylinderGeometry(1.5,1.5,3.4,6),blk,p);h.rotation.z=Math.PI/2;h.position.set(-42.6,2.6,0);}
    /* Achse zur Kurbel, Verschlussring, Endkappe */
    cyl(5.4,18,satin,0,0,-39*s,p);cyl(8.6,4,blk2,0,0,-33.6*s,p);cyl(7.4,2.4,satin,0,0,-44.6*s,p);cyl(6.6,1.2,blk2,0,0,32.2*s,p);return p;});
  return{group:B,spin,crank,cs,ped,setChain,frames};}
