// Kleine SDF-Werkzeuge + Surface Nets
export const V=(x,y,z)=>[x,y,z], sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
 dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], len=a=>Math.hypot(a[0],a[1],a[2]), nrm=a=>{const l=len(a)||1;return mul(a,1/l);}, cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a,b)=>x<a?a:x>b?b:x, sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
export const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*h*k/6;}, smax=(a,b,k)=>-smin(-a,-b,k);
export const sphere=(c,r)=>(x,y,z)=>Math.hypot(x-c[0],y-c[1],z-c[2])-r;
export const ell=(c,r)=>(x,y,z)=>{const a=(x-c[0])/r[0],b=(y-c[1])/r[1],d=(z-c[2])/r[2],k0=Math.hypot(a,b,d),k1=Math.hypot(a/r[0],b/r[1],d/r[2]);return k1<1e-9?-Math.min(...r):k0*(k0-1)/k1;};
export const cone=(a,b,r1,r2)=>{const ba=sub(b,a),l=dot(ba,ba);return(x,y,z)=>{const px=x-a[0],py=y-a[1],pz=z-a[2],h=clamp((px*ba[0]+py*ba[1]+pz*ba[2])/l,0,1);return Math.hypot(px-ba[0]*h,py-ba[1]*h,pz-ba[2]*h)-(r1+(r2-r1)*h);};};
export function table(T){ // glatte Interpolation (Catmull-Rom) über [t,v]
  return t=>{const n=T.length;if(t<=T[0][0])return T[0][1];if(t>=T[n-1][0])return T[n-1][1];let i=0;while(t>T[i+1][0])i++;const a=T[Math.max(0,i-1)],b=T[i],c=T[i+1],d=T[Math.min(n-1,i+2)],h=c[0]-b[0],u=(t-b[0])/h,m1=(c[1]-a[1])/((c[0]-a[0])||1)*h,m2=(d[1]-b[1])/((d[0]-b[0])||1)*h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[1]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c[1]+(u3-u2)*m2;};}
/* Gliedmaß: Achse a→b, n0 = "vorn"; Tabellen vorn/hinten/Breite (mm) über t; pw = Superellipse */
export function limb(a,b,n0,F,B,W,pw=2){const ab=sub(b,a),L=len(ab),u=mul(ab,1/L);let n=sub(n0,mul(u,dot(n0,u)));n=nrm(n);const w=cross(u,n),tf=table(F),tb=table(B),tw=table(W),t0=F[0][0],t1=F[F.length-1][0];
  const N=256,LF=new Float32Array(N+1),LB=new Float32Array(N+1),LW=new Float32Array(N+1);for(let i=0;i<=N;i++){const t=t0+(t1-t0)*i/N;LF[i]=tf(t);LB[i]=tb(t);LW[i]=tw(t);}
  const f=(x,y,z)=>{const px=x-a[0],py=y-a[1],pz=z-a[2],s=(px*u[0]+py*u[1]+pz*u[2])/L,t=s<t0?t0:s>t1?t1:s,q=(t-t0)/(t1-t0)*N,i=Math.min(N-1,q|0),k=q-i,fr=LF[i]+(LF[i+1]-LF[i])*k,bk=LB[i]+(LB[i+1]-LB[i])*k,wi=LW[i]+(LW[i+1]-LW[i])*k;
    const ra=(fr+bk)/2,o=(px*n[0]+py*n[1]+pz*n[2])-(fr-bk)/2,zz=px*w[0]+py*w[1]+pz*w[2],e=(s-t)*L,re=Math.min(ra,wi);
    const A=Math.abs(o/ra),Bz=Math.abs(zz/wi),E=Math.abs(e/re);
    if(pw===2){const k0=Math.sqrt(A*A+Bz*Bz+E*E),k1=Math.sqrt((A/ra)**2+(Bz/wi)**2+(E/re)**2);return k1<1e-6?-re:k0*(k0-1)/k1;}
    const k0=Math.pow(Math.pow(A,pw)+Math.pow(Bz,pw)+Math.pow(E,pw),1/pw);return (k0-1)*Math.min(ra,wi)*(k0>1?1:1);};
  f.loc=(x,y,z)=>{const p=[x-a[0],y-a[1],z-a[2]];return[dot(p,u)/L,dot(p,n),dot(p,w)];};f.L=L;f.u=u;f.n=n;f.w=w;return f;}
/* Haken: im Hintergrundprozess werden Netze gerechnet und in Aufrufreihenfolge gesammelt, in der Anzeige daraus entnommen */
export const hook={fn:null};
export function mesh(sdf,lo,hi,h,color,key){return hook.fn?hook.fn(sdf,lo,hi,h,color,key):mesh0(sdf,lo,hi,h,color);}
export function mesh0(sdf,lo,hi,h,color){const nx=Math.ceil((hi[0]-lo[0])/h)+1,ny=Math.ceil((hi[1]-lo[1])/h)+1,nz=Math.ceil((hi[2]-lo[2])/h)+1,G=new Float32Array(nx*ny*nz),BS=6,rad=BS*h*0.9;
  for(let k=0;k<nz;k+=BS)for(let j=0;j<ny;j+=BS)for(let i=0;i<nx;i+=BS){const c=sdf(lo[0]+(i+BS/2)*h,lo[1]+(j+BS/2)*h,lo[2]+(k+BS/2)*h),far=Math.abs(c)>rad*1.9;
    for(let kk=k;kk<Math.min(nz,k+BS);kk++)for(let jj=j;jj<Math.min(ny,j+BS);jj++){let q=i+nx*(jj+ny*kk);for(let ii=i;ii<Math.min(nx,i+BS);ii++,q++)G[q]=far?c:sdf(lo[0]+ii*h,lo[1]+jj*h,lo[2]+kk*h);}}
  const id=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[],sx=1,sy=nx,sz=nx*ny,C=[0,sx,sy,sx+sy,sz,sx+sz,sy+sz,sx+sy+sz],E=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const q=i+nx*(j+ny*k);let m=0;for(let c=0;c<8;c++)if(G[q+C[c]]<0)m|=1<<c;if(m===0||m===255)continue;let x=0,y=0,z=0,n=0;
    for(const[a,b]of E){const A=(m>>a)&1,Bb=(m>>b)&1;if(A===Bb)continue;const va=G[q+C[a]],vb=G[q+C[b]],t=va/(va-vb);x+=(a&1)+(((b&1)-(a&1))*t);y+=((a>>1)&1)+((((b>>1)&1)-((a>>1)&1))*t);z+=((a>>2)&1)+((((b>>2)&1)-((a>>2)&1))*t);n++;}
    id[q]=P.length/3;P.push(lo[0]+(i+x/n)*h,lo[1]+(j+y/n)*h,lo[2]+(k+z/n)*h);}
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const q=i+nx*(j+ny*k),s=G[q]<0;const F=(a,b,c,d,fl)=>{a=id[a];b=id[b];c=id[c];d=id[d];if(a<0||b<0||c<0||d<0)return;fl?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c);};
    if(s!==(G[q+sx]<0))F(q-sy-sz,q-sz,q,q-sy,s);if(s!==(G[q+sy]<0))F(q-sx-sz,q-sx,q,q-sz,s);if(s!==(G[q+sz]<0))F(q-sx-sy,q-sy,q,q-sx,s);}
  const pos=new Float32Array(P),nor=new Float32Array(P.length),col=new Float32Array(P.length),e=h*0.6;
  for(let v=0;v<pos.length;v+=3){let x=pos[v],y=pos[v+1],z=pos[v+2];const g=()=>{const a=sdf(x+e,y,z)-sdf(x-e,y,z),b=sdf(x,y+e,z)-sdf(x,y-e,z),c=sdf(x,y,z+e)-sdf(x,y,z-e),l=Math.hypot(a,b,c)||1;return[a/l,b/l,c/l,l/(2*e)];};
    let n=g();const d=clamp(sdf(x,y,z)/Math.max(n[3],0.3),-h*0.5,h*0.5);x-=n[0]*d;y-=n[1]*d;z-=n[2]*d;pos[v]=x;pos[v+1]=y;pos[v+2]=z;n=g();nor[v]=n[0];nor[v+1]=n[1];nor[v+2]=n[2];const c=color(x,y,z,n);col[v]=c[0];col[v+1]=c[1];col[v+2]=c[2];}
  return{pos,nor,col,idx:new Uint32Array(I)};}
