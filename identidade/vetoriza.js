/* Prévia de vetorização no aparelho da pessoa. Nada é enviado: o arquivo só é lido pelo navegador. */
window.vetoriza=async arq=>{
 const url=URL.createObjectURL(arq),im=await new Promise((o,n)=>{const i=new Image;i.onload=()=>o(i);i.onerror=()=>n(new Error('imagem'));i.src=url});
 let iw=im.naturalWidth||600,ih=im.naturalHeight||600;const T=380,s=T/Math.max(iw,ih),w=Math.max(8,Math.round(iw*s)),h=Math.max(8,Math.round(ih*s)),N=w*h;
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,0,0,w,h);const D=x.getImageData(0,0,w,h).data;
 let trans=0;for(let i=0;i<N;i++)if(D[i*4+3]<40)trans++;const temA=trans>N*.03;
 /* cor do fundo = mediana da borda */
 const bd=[];for(let X=0;X<w;X++)bd.push(X,(h-1)*w+X);for(let y=0;y<h;y++)bd.push(y*w,y*w+w-1);const med=k=>{const v=bd.map(i=>D[i*4+k]).sort((a,b)=>a-b);return v[v.length>>1]},bg=[med(0),med(1),med(2)];
 let irreg=0;bd.forEach(i=>{if(Math.hypot(D[i*4]-bg[0],D[i*4+1]-bg[1],D[i*4+2]-bg[2])>60)irreg++});
 const al=new Float32Array(N);let area=0;for(let i=0;i<N;i++){const a=temA?D[i*4+3]/255:Math.max(0,Math.min(1,(Math.hypot(D[i*4]-bg[0],D[i*4+1]-bg[1],D[i*4+2]-bg[2])-26)/46));al[i]=a;if(a>.5)area++}
 if(area<N*.002)throw new Error('vazia');
 /* cores principais */
 const am=[],pas=Math.max(1,Math.floor(area/5000));let q=0;for(let i=0;i<N;i++)if(al[i]>.92&&q++%pas===0)am.push([D[i*4],D[i*4+1],D[i*4+2]]);if(!am.length)throw new Error('vazia');
 const d2=(a,b)=>(a[0]-b[0])**2*.6+(a[1]-b[1])**2+(a[2]-b[2])**2*.5;let C=[am[am.length>>1]];while(C.length<6){let m=0,p;am.forEach(a=>{const d=Math.min(...C.map(k=>d2(a,k)));if(d>m){m=d;p=a}});if(m<1500)break;C.push(p)}
 let cont;for(let r=0;r<10;r++){const S=C.map(()=>[0,0,0,0]);am.forEach(a=>{let b=0,m=1e9;C.forEach((k,j)=>{const d=d2(a,k);if(d<m){m=d;b=j}});S[b][0]+=a[0];S[b][1]+=a[1];S[b][2]+=a[2];S[b][3]++});C=S.map((v,j)=>v[3]?[v[0]/v[3],v[1]/v[3],v[2]/v[3]]:C[j]);cont=S.map(v=>v[3])}
 let L=C.map((k,j)=>({k,n:cont[j]})).filter(v=>v.n>am.length*.02).sort((a,b)=>b.n-a.n);for(let i=0;i<L.length;i++)for(let j=L.length-1;j>i;j--)if(d2(L[i].k,L[j].k)<2600)L.splice(j,1);L=L.slice(0,5);
 /* tira cores falsas: mistura de duas outras cores que só aparece em faixa fina, na beirada */
 {const perto=i=>{let b=0,m=1e9;const a=[D[i*4],D[i*4+1],D[i*4+2]];L.forEach((v,j)=>{const d=d2(a,v.k);if(d<m){m=d;b=j}});return b},mapa=new Int8Array(N).fill(-1);for(let i=0;i<N;i++)if(al[i]>.5)mapa[i]=perto(i);
 const tot=L.map(()=>0),mi=L.map(()=>0);for(let y=3;y<h-3;y++)for(let X=3;X<w-3;X++){const i=y*w+X,k=mapa[i];if(k<0)continue;tot[k]++;if(mapa[i-3]===k&&mapa[i+3]===k&&mapa[i-3*w]===k&&mapa[i+3*w]===k)mi[k]++}
 const mist=(p,a,b)=>{const u=b.map((v,k)=>v-a[k]),q=u[0]**2+u[1]**2+u[2]**2||1,t=p.reduce((s,v,k)=>s+(v-a[k])*u[k],0)/q;return t>.06&&t<.94&&Math.hypot(...p.map((v,k)=>v-a[k]-u[k]*t))<34};
 const bom=L.filter((v,j)=>{if(mi[j]>tot[j]*.12)return true;const o=L.filter((z,k)=>k!==j&&z.n>v.n).map(z=>z.k);if(!temA)o.push(bg);return!o.some((a,i)=>o.some((b,k)=>k>i&&mist(v.k,a,b)))});if(bom.length)L=bom}
 let ruido=0;am.forEach(a=>{if(Math.min(...L.map(v=>d2(a,v.k)))>1500)ruido++});const foto=(irreg>bd.length*.35&&!temA)||ruido>am.length*.3;
 const rot=new Int8Array(N).fill(-1);for(let i=0;i<N;i++)if(al[i]>.12){let b=0,m=1e9;const a=[D[i*4],D[i*4+1],D[i*4+2]];/* na beirada a cor vem misturada com o fundo: desfaz a mistura */const t=temA?1:Math.max(.25,al[i]);const u=a.map((v,k)=>temA?v:Math.max(0,Math.min(255,bg[k]+(v-bg[k])/t)));L.forEach((v,j)=>{const d=d2(u,v.k);if(d<m){m=d;b=j}});rot[i]=b}
 const g=f=>{const k=[.06,.24,.4,.24,.06],o=new Float32Array(N),r=new Float32Array(N);for(let y=0;y<h;y++)for(let X=0;X<w;X++){let v=0;for(let j=-2;j<=2;j++){const z=X+j;if(z>=0&&z<w)v+=f[y*w+z]*k[j+2]}o[y*w+X]=v}for(let y=0;y<h;y++)for(let X=0;X<w;X++){let v=0;for(let j=-2;j<=2;j++){const z=y+j;if(z>=0&&z<h)v+=o[z*w+X]*k[j+2]}r[y*w+X]=v}return r};
 /* contorno por quadrados marchantes */
 const cont2=(F,lim)=>{const V=(X,y)=>X<0||y<0||X>=w||y>=h?0:F[y*w+X],E=new Map,li=(a,b)=>(lim-a)/(b-a);
  for(let y=-1;y<h;y++)for(let X=-1;X<w;X++){const a=V(X,y),b=V(X+1,y),d=V(X+1,y+1),e=V(X,y+1);const k=(a>=lim)*8+(b>=lim)*4+(d>=lim)*2+(e>=lim)*1;if(!k||k===15)continue;const t=['h'+X+','+y,X+li(a,b),y],r=['v'+(X+1)+','+y,X+1,y+li(b,d)],bx=['h'+X+','+(y+1),X+li(e,d),y+1],l=['v'+X+','+y,X,y+li(a,e)];const S={1:[[bx,l]],2:[[r,bx]],3:[[r,l]],4:[[t,r]],5:[[t,l],[bx,r]],6:[[t,bx]],7:[[t,l]],8:[[l,t]],9:[[bx,t]],10:[[l,bx],[r,t]],11:[[r,t]],12:[[l,r]],13:[[bx,r]],14:[[l,bx]]}[k];S.forEach(([p,q])=>E.set(p[0],{p:[p[1],p[2]],n:q[0]}))}
  const R=[];while(E.size){let[k,v]=E.entries().next().value;const z=[];while(v){E.delete(k);z.push(v.p);k=v.n;v=E.get(k)}if(z.length>5)R.push(z)}return R};
 const ar=z=>{let a=0;z.forEach((p,i)=>{const r=z[(i+1)%z.length];a+=p[0]*r[1]-r[0]*p[1]});return a/2};
 const rdp=(z,e)=>{const m=new Uint8Array(z.length);m[0]=m[z.length-1]=1;const st=[[0,z.length-1]];while(st.length){const[a,b]=st.pop();let k=-1,mx=e;const[x0,y0]=z[a],dx=z[b][0]-x0,dy=z[b][1]-y0,l=Math.hypot(dx,dy);for(let i=a+1;i<b;i++){const d=l<1e-6?Math.hypot(z[i][0]-x0,z[i][1]-y0):Math.abs((z[i][0]-x0)*dy-(z[i][1]-y0)*dx)/l;if(d>mx){mx=d;k=i}}if(k>0){m[k]=1;st.push([a,k],[k,b])}}return z.filter((_,i)=>m[i])};
 const f1=v=>Math.round(v*100)/100;
 const curva=z=>{/* começa no ponto mais distante do centro, para a emenda cair numa quina */let cx=0,cy=0;z.forEach(p=>{cx+=p[0]/z.length;cy+=p[1]/z.length});let b=0,m=0;z.forEach((p,i)=>{const d=Math.hypot(p[0]-cx,p[1]-cy);if(d>m){m=d;b=i}});z=z.slice(b).concat(z.slice(0,b));z.push(z[0]);const p=rdp(z,.42).slice(0,-1),n=p.length;if(n<3)return'';
  const q=p.map((v,i)=>{const a=p[(i+n-1)%n],d=p[(i+1)%n],u=[v[0]-a[0],v[1]-a[1]],r=[d[0]-v[0],d[1]-v[1]];return(u[0]*r[0]+u[1]*r[1])/(Math.hypot(...u)*Math.hypot(...r)||1)<.62});
  let o=`M${f1(p[0][0])} ${f1(p[0][1])}`;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],v=p[i],d=p[(i+1)%n],e=p[(i+2)%n],l=Math.hypot(d[0]-v[0],d[1]-v[1]),tg=(k,r,s,qn)=>{if(qn)return[0,0];const D=Math.hypot(s[0]-r[0],s[1]-r[1])||1;return[(s[0]-r[0])/D*l*.34,(s[1]-r[1])/D*l*.34]},t1=tg(v,a,d,q[i]),t2=tg(d,v,e,q[(i+1)%n]);o+=q[i]&&q[(i+1)%n]?`L${f1(d[0])} ${f1(d[1])}`:`C${f1(v[0]+t1[0])} ${f1(v[1]+t1[1])} ${f1(d[0]-t2[0])} ${f1(d[1]-t2[1])} ${f1(d[0])} ${f1(d[1])}`}return o+'Z'};
 const ps=[];let un=0;const den=(p,z)=>{let r=false;for(let i=0,j=z.length-1;i<z.length;j=i++){if(z[i][1]>p[1]!==z[j][1]>p[1]&&p[0]<(z[j][0]-z[i][0])*(p[1]-z[i][1])/(z[j][1]-z[i][1])+z[i][0])r=!r}return r};
 const hx=k=>'#'+k.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
 L.forEach((v,j)=>{const F=new Float32Array(N);for(let i=0;i<N;i++)if(rot[i]===j)F[i]=al[i];const Z=cont2(g(F),L.length>1?.44:.5).map(z=>({z,a:ar(z)})).filter(o=>Math.abs(o.a)>5);if(!Z.length)return;const mai=Z.reduce((a,b)=>Math.abs(b.a)>Math.abs(a.a)?b:a),sg=Math.sign(mai.a),fora=Z.filter(o=>Math.sign(o.a)===sg).map(o=>({...o,f:[]}));Z.filter(o=>Math.sign(o.a)!==sg).forEach(o=>{const c=fora.filter(b=>den(o.z[0],b.z)).sort((a,b)=>Math.abs(a.a)-Math.abs(b.a))[0];c&&c.f.push(o)});
  fora.forEach(o=>{const d=[o,...o.f].map(k=>curva(k.z)).join('');if(d)ps.push({d,hex:hx(v.k),f:'p',a:Math.abs(o.a)})})});
 if(!ps.length)throw new Error('vazia');
 ps.sort((a,b)=>b.a-a.a);ps.slice().sort((a,b)=>VET.caixa([a])[0]-VET.caixa([b])[0]).forEach(p=>p.i=1+un++);
 const box=VET.caixa(ps),cores=L.map(v=>hx(v.k));
 return{url,w:iw,h:ih,vw:w,vh:h,arte:{ps,box},cores,foto,fundo:temA?'#ffffff':hx(bg)}};
