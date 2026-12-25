/* Aplica a marca em FOTO de verdade: máscara + cor + logo em perspectiva + luz original da foto. Tudo no navegador. */
(function(){
const img=s=>new Promise((o,n)=>{const i=new Image;i.onload=()=>o(i);i.onerror=n;i.src=s}),mem={};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lum=h=>{const[r,g,b]=rgb(h);return(r*.3+g*.59+b*.11)/255};
const dados=(im,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);return x.getImageData(0,0,w,h).data};
const nq=(q,x0,y0,s)=>q.map((v,i)=>(v-(i%2?y0:x0))/s);
/* L = plano da luz, B = brilho, k = escala da luz */
const CENAS={
 cartao:{w:1300,h:846,n:6,base:1,L:4,B:5,k:1.12},
 fachada:{w:1400,h:933,n:2,base:1,L:1,k:1.3},
 camisa:{w:1100,h:1100,n:6,base:1,L:4,B:5,k:1.08},
 sacola:{w:1000,h:1000,n:3,L:2,k:1.3},
 copo:{w:1000,h:1000,n:3,L:2,k:1.3}
};
async function abre(n){if(mem[n])return mem[n];const C=CENAS[n];return mem[n]=(async()=>{const[b,p]=await Promise.all([C.base?img(`img/${n}.webp`):null,img(`img/${n}-p.webp`)]);const P=dados(p,C.w,C.h*C.n),q=C.w*C.h,pl=[];for(let i=0;i<C.n;i++){const a=new Uint8Array(q);for(let j=0;j<q;j++)a[j]=P[(i*q+j)*4];pl.push(a)}return{b:b&&dados(b,C.w,C.h),pl}})()}
/* homografia do quadrado unitário para q, invertida */
function inv(q){const[x0,y0,x1,y1,x2,y2,x3,y3]=q,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,h=(dx1*dy3-dx3*dy1)/D,a=x1-x0+g*x1,b=x3-x0+h*x3,c=x0,d=y1-y0+g*y1,e=y3-y0+h*y3,f=y0;return[e-f*h,c*h-b,b*f-c*e,f*g-d,a-c*g,c*d-a*f,d*h-e*g,b*g-a*h,a*e-b*d]}
/* superfícies: [plano da máscara, cor] · artes: {q, m, pinta(ctx,w,h), curva} */
async function monta(cv,n,sup,artes){const C=CENAS[n],D=await abre(n),W=C.w,H=C.h,N=W*H,o=new ImageData(W,H),d=o.data;const f=new Float32Array(N*3),peso=new Float32Array(N);
 if(D.b)for(let i=0;i<N;i++){f[i*3]=D.b[i*4];f[i*3+1]=D.b[i*4+1];f[i*3+2]=D.b[i*4+2]}
 sup.forEach(([m,h])=>{const c=rgb(h),M=m<0?null:D.pl[m];for(let i=0;i<N;i++){const a=M?M[i]/255:1;if(a>.004){f[i*3]+=(c[0]-f[i*3])*a;f[i*3+1]+=(c[1]-f[i*3+1])*a;f[i*3+2]+=(c[2]-f[i*3+2])*a;if(a>peso[i])peso[i]=a}}});
 artes.forEach(A=>{const q=A.q.map((v,i)=>v*(i%2?H:W)),I=inv(q),aw=Math.round(Math.max(Math.hypot(q[2]-q[0],q[3]-q[1]),Math.hypot(q[4]-q[6],q[5]-q[7]))*1.25*(A.curva?Math.PI/2:1)),ah=Math.round(Math.max(Math.hypot(q[6]-q[0],q[7]-q[1]),Math.hypot(q[4]-q[2],q[5]-q[3]))*1.25);
  const c=document.createElement('canvas');c.width=aw;c.height=ah;const x=c.getContext('2d',{willReadFrequently:true});A.pinta(x,aw,ah);const T=x.getImageData(0,0,aw,ah).data,M=D.pl[A.m];
  const xs=[q[0],q[2],q[4],q[6]],ys=[q[1],q[3],q[5],q[7]],X0=Math.max(0,Math.floor(Math.min(...xs))),X1=Math.min(W-1,Math.ceil(Math.max(...xs))),Y0=Math.max(0,Math.floor(Math.min(...ys))),Y1=Math.min(H-1,Math.ceil(Math.max(...ys)+(A.curva||0)*H));
  for(let y=Y0;y<=Y1;y++)for(let X=X0;X<=X1;X++){const z=I[6]*X+I[7]*y+I[8];let u=(I[0]*X+I[1]*y+I[2])/z,v=(I[3]*X+I[4]*y+I[5])/z;if(A.curva){const s=u*2-1;if(s<=-1||s>=1)continue;u=.5+Math.asin(s)/Math.PI;v-=A.curva*H/(q[7]-q[1])*Math.sqrt(1-s*s)}
   u=u*aw-.5;v=v*ah-.5;if(u<0||v<0||u>=aw-1||v>=ah-1)continue;const a=u|0,b=v|0,fx=u-a,fy=v-b,p=(b*aw+a)*4,w0=(1-fx)*(1-fy),w1=fx*(1-fy),w2=(1-fx)*fy,w3=fx*fy,r=p+aw*4;
   const a0=T[p+3]*w0,a1=T[p+7]*w1,a2=T[r+3]*w2,a3=T[r+7]*w3,al=a0+a1+a2+a3;if(al<1)continue;const k=al/255*(M?M[y*W+X]/255:1),j=(y*W+X)*3;for(let e=0;e<3;e++){const c=(T[p+e]*a0+T[p+4+e]*a1+T[r+e]*a2+T[r+4+e]*a3)/al;f[j+e]+=(c-f[j+e])*k}}});
 const L=D.pl[C.L],B=C.B!=null?D.pl[C.B]:null;for(let i=0;i<N;i++){const p=peso[i],l=1+(L[i]/255*C.k-1)*p,b=B?B[i]*p*.8:0;for(let e=0;e<3;e++){let v=f[i*3+e]*l;v+=b*(1-v/255);d[i*4+e]=v}d[i*4+3]=255}
 cv.width=W;cv.height=H;cv.getContext('2d').putImageData(o,0,0);cv.classList.add('ok')}
const Q={
 cf:nq([91,879,446,748,551,896,194,1029],0,560,1).map((v,i)=>v/(i%2?976:1500)),cv:nq([227,1076,587,943,699,1096,335,1238],0,560,1).map((v,i)=>v/(i%2?976:1500)),bl:nq([367,1260,722,1124,882,1342,520,1484],0,560,1).map((v,i)=>v/(i%2?976:1500)),mp:nq([497,720,1914,211,2436,767,948,1348],0,560,1).map((v,i)=>v/(i%2?976:1500)),
 fa:[162,146,1416,143,1415,379,162,380].map((v,i)=>v/(i%2?1024:1536)),
 pe:nq([1470,1519,2428,1442,2428,2426,1470,2503],380,380,3120),bo:nq([1330,585,1650,595,1600,830,1290,818],380,380,3120),
 sa:[146,150,484,150,488,560,143,560].map(v=>v/622),co:[178,284,452,284,441,382,190,382].map(v=>v/622)
};
/* K = {c,e,m: {P, A}}  A = {principal, simbolo} */
window.CENA={
 cartao:(cv,A,E)=>{const a=E.q('m'),b=E.q('c'),e=E.q('e');return monta(cv,'cartao',[[0,e.bg],[1,a.bg],[2,b.bg],[3,b.bg]],[
  {q:Q.cf,m:1,pinta:(c,w,h)=>pinta(c,A.principal,a,w*.16,h*.2,w*.68,h*.6)},{q:Q.cv,m:2,pinta:(c,w,h)=>pinta(c,A.simbolo,b,w*.3,h*.18,w*.4,h*.64)},{q:Q.bl,m:3,pinta:(c,w,h)=>pinta(c,A.principal,b,w*.1,h*.12,w*.36,h*.3)},{q:Q.mp,m:0,pinta:(c,w,h)=>pinta(c,A.principal,e,w*.07,h*.2,w*.36,h*.6)}])},
 fachada:(cv,A,E)=>{const p=E.q(E.cena.placa||'m');return monta(cv,'fachada',[[0,p.bg]],[{q:Q.fa,m:0,pinta:(c,w,h)=>{c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=h*.02;c.shadowOffsetX=h*.012;c.shadowOffsetY=h*.022;const t=document.createElement('canvas');t.width=w;t.height=h;pinta(t.getContext('2d'),A.principal,p,w*.12,h*.1,w*.76,h*.8);c.drawImage(t,0,0)}}])},
 camisa:(cv,A,E)=>{const p=E.q(E.cena.camisa||'m'),b=E.q(E.cena.bone||'m');return monta(cv,'camisa',[[3,E.cena.parede||'#b9bcc2'],[0,p.bg],[1,p.bg],[2,b.bg]],[{q:Q.pe,m:0,pinta:(c,w,h)=>pinta(c,A.principal,p,w*.1,h*.12,w*.8,h*.56)},{q:Q.bo,m:2,pinta:(c,w,h)=>pinta(c,A.simbolo,b,w*.2,h*.1,w*.6,h*.8)}])},
 sacola:(cv,A,E)=>{const p=E.q(E.cena.sacola||'m');return monta(cv,'sacola',[[-1,E.cena.estudio||'#c9ccd2'],[0,p.bg]],[{q:Q.sa,m:0,pinta:(c,w,h)=>pinta(c,A.principal,p,w*.14,h*.2,w*.72,h*.55)}])},
 copo:(cv,A,E)=>{const a=E.q('m'),b=E.q('c');const cinta=lum(a.bg)>.85&&lum(b.bg)>.85?E.q('e'):a;return monta(cv,'copo',[[-1,E.cena.estudio||'#c9ccd2'],[0,'#fbfaf7'],[1,cinta.bg]],[{q:Q.co,m:1,curva:.012,pinta:(c,w,h)=>pinta(c,A.simbolo,cinta,w*.3,h*.13,w*.4,h*.74)}])}
};
window.LUM=lum;
})();
