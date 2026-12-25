/* Desenha a marca em cada estilo, sempre em vetor. Peça = {d, f:papel da cor, st:espessura, i:unidade que se move junto} */
(function(){
const G=window.GLIFOS,R2=v=>Math.round(v*100)/100;
const parse=d=>{const r=[];d.replace(/([MLQCZ])([^MLQCZ]*)/g,(_,c,n)=>{r.push([c,(n.match(/-?\d*\.?\d+/g)||[]).map(Number)])});return r};
const tr=(d,f)=>parse(d).map(([c,n])=>{let o=c;for(let i=0;i<n.length;i+=2){const p=f(n[i],n[i+1]);o+=(i?' ':'')+R2(p[0])+' '+R2(p[1])}return o}).join('');
const mv=(dx,dy,s=1)=>(x,y)=>[x*s+dx,y*s+dy];
const roda=(cx,cy,g)=>{const a=g*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return(x,y)=>[cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]};
const caixa=ps=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;ps.forEach(p=>{const e=(p.st||0)/2;parse(p.d).forEach(([,n])=>{for(let i=0;i<n.length;i+=2){a=Math.min(a,n[i]-e);c=Math.max(c,n[i]+e);b=Math.min(b,n[i+1]-e);d=Math.max(d,n[i+1]+e)}})});return[a,b,c-a,d-b]};
const move=(ps,f,s=1)=>ps.map(p=>({...p,d:tr(p.d,f),st:p.st?p.st*s:0}));
/* formas básicas */
const K=.5523;
const circ=(x,y,r)=>`M${x} ${y-r}C${x+r*K} ${y-r} ${x+r} ${y-r*K} ${x+r} ${y}C${x+r} ${y+r*K} ${x+r*K} ${y+r} ${x} ${y+r}C${x-r*K} ${y+r} ${x-r} ${y+r*K} ${x-r} ${y}C${x-r} ${y-r*K} ${x-r*K} ${y-r} ${x} ${y-r}Z`;
const quad=(x,y,w,h,r=0)=>{const k=r*(1-K);return r?`M${x+r} ${y}L${x+w-r} ${y}C${x+w-k} ${y} ${x+w} ${y+k} ${x+w} ${y+r}L${x+w} ${y+h-r}C${x+w} ${y+h-k} ${x+w-k} ${y+h} ${x+w-r} ${y+h}L${x+r} ${y+h}C${x+k} ${y+h} ${x} ${y+h-k} ${x} ${y+h-r}L${x} ${y+r}C${x} ${y+k} ${x+k} ${y} ${x+r} ${y}Z`:`M${x} ${y}L${x+w} ${y}L${x+w} ${y+h}L${x} ${y+h}Z`};
const grao=(g=4,giro=28,e=1)=>{const f=(x,y)=>{const p=roda(50,50,giro)(50+(x-50)*e,50+(y-50)*e);return p};return[
 tr(`M${50-g} 2C${30-g} 30 ${70-g} 70 ${50-g} 98C31.2 98 16 76.5 16 50C16 23.5 31.2 2 ${50-g} 2Z`,f),
 tr(`M${50+g} 2C${30+g} 30 ${70+g} 70 ${50+g} 98C68.8 98 84 76.5 84 50C84 23.5 68.8 2 ${50+g} 2Z`,f)]};
/* curva vira polígono, para cortar em faixas */
const poli=d=>{const cs=[];let c,x=0,y=0;parse(d).forEach(([o,n])=>{if(o=='M'){c=[[n[0],n[1]]];cs.push(c);[x,y]=n}else if(o=='L'){c.push([n[0],n[1]]);[x,y]=n}else if(o!='Z'){const q=o=='Q',N=14;for(let i=1;i<=N;i++){const t=i/N,u=1-t;c.push(q?[u*u*x+2*u*t*n[0]+t*t*n[2],u*u*y+2*u*t*n[1]+t*t*n[3]]:[u*u*u*x+3*u*u*t*n[0]+3*u*t*t*n[2]+t*t*t*n[4],u*u*u*y+3*u*u*t*n[1]+3*u*t*t*n[3]+t*t*t*n[5]])}x=n[n.length-2];y=n[n.length-1]}});return cs};
const corta=(c,y,baixo)=>{const o=[],ok=p=>baixo?p[1]>=y:p[1]<=y;c.forEach((p,i)=>{const q=c[(i+1)%c.length];if(ok(p))o.push(p);if(ok(p)!=ok(q)){const t=(y-p[1])/(q[1]-p[1]);o.push([p[0]+(q[0]-p[0])*t,y])}});return o};
const faixas=(d,bs)=>{const cs=poli(d);return bs.map(([a,b])=>cs.map(c=>corta(corta(c,a,1),b,0)).filter(c=>c.length>2).map(c=>'M'+c.map(p=>R2(p[0])+' '+R2(p[1])).join('L')+'Z').join('')).filter(Boolean)};
/* texto em contorno, com ajuste de espaço entre pares */
function texto(f,s,tam,{esp=0,i0=1,papel='p'}={}){const F=G[f],e=tam/1000;let x=0,i=i0;const ps=[];[...s].forEach((c,n,a)=>{const g=F.g[c];if(!g)return;if(g[1])ps.push({d:tr(g[1],mv(x,0,e)),f:papel,i:i++,cx:x+g[0]*e/2});x+=(g[0]+(F.k[c+(a[n+1]||'')]||0))*e+esp*tam});return{ps,w:x-esp*tam,n:i}}
const limpa=(s,f)=>[...s.normalize('NFC')].filter(c=>G[f].g[c]).join('').replace(/\s+/g,' ').trim();
const linhas=(s,max)=>{if(s.length<=max||!s.includes(' '))return[s];const w=s.split(' ');let m=1,b=1e9;for(let i=1;i<w.length;i++){const d=Math.max(w.slice(0,i).join(' ').length,w.slice(i).join(' ').length);if(d<b){b=d;m=i}}return[w.slice(0,m).join(' '),w.slice(m).join(' ')]};
const bloco=(f,ls,tam,alt,o={})=>{let i=1;const T=ls.map(l=>{const t=texto(f,l,tam,{...o,i0:i});i=t.n;return t}),W=Math.max(...T.map(t=>t.w));let ps=[];T.forEach((t,n)=>{const dx=o.meio?(W-t.w)/2:0;ps=ps.concat(move(t.ps,mv(dx,n*alt*tam)).map((p,k)=>({...p,cx:t.ps[k].cx+dx,ln:n})))});return ps};
const letra=(f,c,x,y,h,papel)=>{const p=[{d:G[f].g[c][1],f:papel,i:0}],b=caixa(p),s=h/b[3];return move(p,mv(x-(b[0]+b[2]/2)*s,y-(b[1]+b[3]/2)*s,s))};
const junta=(sim,tx,lado,vao,alt)=>{const b=caixa(tx),a=caixa(sim);if(lado){const h=alt||b[3],s=h/a[3];return[...move(sim,mv(-a[0]*s,b[1]+b[3]/2-(a[1]+a[3]/2)*s,s),s),...move(tx,mv(a[2]*s+vao-b[0],0))]}const s=alt/a[3];return[...move(sim,mv(b[0]+b[2]/2-(a[0]+a[2]/2)*s,b[1]-vao-alt-a[1]*s,s),s),...tx]};
const ini=(s,f)=>{const c=[...s].find(c=>/[A-Za-zÀ-ú0-9]/.test(c))||'R';return G[f].g[c.toUpperCase()]?c.toUpperCase():c};

const EST={
 direto(n,ex){const f='direto',s=ex?grao(4.5).map(d=>({d,f:'p',i:0})):[{d:quad(2,2,96,96,24),f:'p',i:0},...letra(f,ini(n,f),50,50,54,'b')];
  const ls=linhas(limpa(n,f).toLowerCase(),8);return[s,junta(s,bloco(f,ls,100,.86,{esp:-.045}),1,16,ls.length>1?152:104)]},
 linha(n,ex){const f='linha',s=ex?[...grao(0).map(d=>({d,f:'',i:0}))].slice(0,0).concat([{d:tr('M50 4C68.8 4 84 24 84 50C84 76 68.8 96 50 96C31.2 96 16 76 16 50C16 24 31.2 4 50 4Z',roda(50,50,28)),f:'p',st:3.4,i:0},{d:tr('M50 4C30 32 70 68 50 96',roda(50,50,28)),f:'p',st:3.4,i:0}]):[{d:circ(50,50,46),f:'p',st:3,i:0},...letra(f,ini(n,f),50,50,40,'p')];
  return[s,junta(s,bloco(f,linhas(limpa(n,f).toLowerCase(),14),60,1.15,{esp:.12,meio:1}),0,34,88)]},
 carimbo(n,ex){const f='carimbo',N=limpa(n,f).toUpperCase(),s=ex?grao(3.6).map(d=>({d,f:'p',i:0})):letra(f,ini(n,f),50,50,86,'p');
  const cap=-caixa([{d:G[f].g.H[1]}])[1]/1000,r0=65.5,alt=20.5;let tam=alt/cap,esp=.09,t=texto(f,N,tam,{esp});const max=r0*Math.PI*1.42;if(t.w>max){t=texto(f,N,tam,{esp:.03});}const ap=Math.min(1,max/t.w),rb=r0+alt*(1-ap)/2;
  const arco=(t,k)=>t.ps.map(p=>{const a=(p.cx-t.w/2)*k/(r0+alt*.42),c=Math.cos(a),q=Math.sin(a);return{...p,f:'b',d:tr(p.d,(x,y)=>{const u=(x-p.cx)*k,r=rb-y*k;return[100+u*c+r*q,100+u*q-r*c]})}});
  let ps=[{d:circ(100,100,100),f:'p',i:0},{d:circ(100,100,94.5),f:'b',st:1.5,i:0},{d:circ(100,100,57),f:'b',i:0}];
  ps=ps.concat(arco(t,ap));const est=(a)=>{const x=100+Math.cos(a)*(r0+alt/2),y=100+Math.sin(a)*(r0+alt/2);return{d:circ(R2(x),R2(y),3.4),f:'b',i:0}};
  const meia=Math.min(Math.PI*.95,t.w*ap/2/(r0+alt*.42));
  if(ex&&meia<Math.PI*.62){const b=texto(f,'CAFÉ',tam,{esp:.09,i0:t.n});const q=b.ps.map(p=>{const a=(p.cx-b.w/2)/(r0+alt*.5);return{...p,f:'b',d:tr(p.d,(x,y)=>{const u=x-p.cx,r=r0+alt+y;return[100+r*Math.sin(a)+u*Math.cos(a),100+r*Math.cos(a)-u*Math.sin(a)]})}});ps=ps.concat(q,[est(Math.PI*.22+.12),est(Math.PI*.78-.12)])}
  else{const livre=Math.PI-meia;(livre>.9?[-.42,-.21,0,.21,.42]:livre>.4?[-.2,0,.2]:[0]).forEach(k=>ps.push(est(Math.PI/2+k)))}
  const b=caixa(s),k=80/b[3];return[[{d:circ(50,50,50),f:'p',i:0},{d:circ(50,50,45.5),f:'b',st:1.4,i:0},...move(s,(x,y)=>[50+(x-b[0]-b[2]/2)*62/b[3],50+(y-b[1]-b[3]/2)*62/b[3]]).map(p=>({...p,f:'b'}))],ps.concat(move(s,(x,y)=>[100+(x-b[0]-b[2]/2)*k,100+(y-b[1]-b[3]/2)*k]))]},
 pop(n,ex){const f='pop',ls=linhas(limpa(n,f).toUpperCase(),7);let tx=bloco(f,ls,100,.93,{esp:.02,meio:1});const j=[-5,4,-3,6,-4,3,-6,5];
  tx=tx.map((p,k)=>{const b=caixa([p]);return{...p,d:tr(tr(p.d,roda(b[0]+b[2]/2,b[1]+b[3]/2,j[k%8])),mv(0,(k%2?-3:3)))}});
  const con=(ps,w,dy)=>[...ps.map(p=>({...p,f:'s',st:w,d:tr(p.d,mv(0,dy))})),...ps.map(p=>({...p,f:'s',st:w})),...ps];
  const s0=ex?grao(6,24,.92).map(d=>({d,f:'p',i:0})):letra(f,ini(n,f),50,50,78,'p').map(p=>({...p,d:tr(p.d,roda(50,50,-6))}));
  const s=con(s0,15,7);return[s,ex?junta(s,con(tx,17,8),1,6,168):con(tx,17,8)]},
 premium(n,ex){const f='premium',N=limpa(n,f).toUpperCase();let s;if(ex){s=[];[1,.8,.6,.4,.2].forEach((e,k)=>{const h=(x,y)=>roda(50,50,28)(x,y);const lado=(sg)=>{const x0=50+sg*3,xb=50+sg*34;return `M${x0} 2C${x0-20} 30 ${x0+20} 70 ${x0} 98C${50+sg*(3+15.8*e)} ${98} ${50+sg*(3+31*e)} ${50+26.5} ${50+sg*(3+31*e)} 50C${50+sg*(3+31*e)} ${50-26.5} ${50+sg*(3+15.8*e)} 2 ${x0} 2Z`};s.push({d:tr(lado(-1),h),f:'p',st:1.5,i:0},{d:tr(lado(1),h),f:'p',st:1.5,i:0})})}
  else s=[{d:circ(50,50,48),f:'p',st:1.6,i:0},{d:circ(50,50,43),f:'p',st:.8,i:0},...letra(f,ini(n,f),50,50,36,'p')];
  const tx=bloco(f,linhas(N,13),44,1.5,{esp:.3,meio:1});return[s,junta(s,tx,0,38,112)]},
 veloz(n,ex){const f='veloz',N=limpa(n,f).toUpperCase(),inc=(x,y)=>[x-(y-50)*.2,y];const bs=[[0,38],[41,54],[57.5,67],[71,78],[82.5,88],[93,96.5]];
  const fatia=ps=>ps.flatMap(d=>faixas(d,bs)).map(d=>({d,f:'p',i:0}));const s=ex?fatia(grao(4.5,24).map(d=>tr(d,inc))):fatia(letra(f,ini(n,f),50,49,94,'p').map(p=>p.d));
  const ls=linhas(N,8);const tx=bloco(f,ls,82,.86,{esp:-.02});return[s,ex?junta(s,tx,1,16,132):tx]},
 letreiro(n,ex){const f='letreiro',N=limpa(n,f).replace(/(^|\s)(\S)/g,(m,a,b)=>a+b.toUpperCase()),ls=linhas(N,12);let tx=bloco(f,ls,120,.86,{meio:1});tx.forEach((p,k)=>{});const b=caixa(tx),x0=b[0]+b[2]*.06,x1=b[0]+b[2]*.98,y=ls.length>1?.86*120+34:30;
  const sw={d:`M${x0} ${y+6}C${x0+(x1-x0)*.3} ${y-9} ${x0+(x1-x0)*.7} ${y-8} ${x1} ${y-14}C${x0+(x1-x0)*.75} ${y+1} ${x0+(x1-x0)*.45} ${y+2} ${x0} ${y+6}Z`,f:'p',i:99};
  const som=(ps,k)=>{const o=[];for(let j=k;j>0;j--)ps.forEach(p=>o.push({...p,f:'s',som:1,d:tr(p.d,mv(-j*.95,j*.95))}));return o.concat(ps)};
  const g=roda(b[0]+b[2]/2,0,-7);tx=tx.concat(sw).map(p=>({...p,d:tr(p.d,g)}));
  const s0=ex?grao(4.5,20).map(d=>({d,f:'p',i:0})):letra(f,ini(n,f),50,50,96,'p');return[som(s0,8),ex?junta(som(s0,8),som(tx,7),0,-8,84):som(tx,7)]},
 mosaico(n,ex){const f='mosaico',ls=linhas(limpa(n,f).toLowerCase(),8);const v=46,o=54;
  const q=(x,y,cx,cy)=>{/* quarto de círculo com o canto reto em cx,cy */const sx=cx?-1:1,sy=cy?-1:1,X=x+cx*v,Y=y+cy*v;return`M${X} ${Y}L${X+sx*v} ${Y}C${X+sx*v} ${Y+sy*v*K} ${X+sx*v*K} ${Y+sy*v} ${X} ${Y+sy*v}Z`};
  const s=[ex?{d:q(0,0,1,1),f:'p',i:0}:{d:quad(0,0,v,v),f:'p',i:0},{d:circ(o+v/2,v/2,v/2),f:'s',i:0},{d:quad(0,o,v,v),f:'t',i:0},{d:q(o,o,0,0),f:'p',i:0}];if(!ex)s.push(...letra(f,ini(n,f),v/2,v/2,25,'b'));
  return[s,junta(s,bloco(f,ls,62,1.02,{esp:-.055}),1,18,ls.length>1?112:70)]}
};
const cache={};
window.marca=function(id,nome){const ex=!nome||nome===DADOS.exemplo,n=nome||DADOS.exemplo,k=id+'|'+n;if(cache[k])return cache[k];let r=EST[id](n,ex);const A=ps=>({ps,box:caixa(ps)});return cache[k]={simbolo:A(r[0]),principal:A(r[1]),id}};
/* cores: papel -> cor de verdade */
window.pal=(e,q)=>{const x=e[q];return{bg:x.bg,p:x.p,s:x.s||x.p,t:x.t||x.s||x.p,b:x.bg}};
window.mono=(id,ink,bg)=>id==='pop'?{bg,p:bg,s:ink,t:ink,b:bg,mono:1}:{bg,p:ink,s:ink,t:ink,b:bg,mono:1};
const cor=(p,P)=>p.hex?(P.mono?(P.claro&&P.claro(p.hex)?P.bg:P.p):p.hex):P[p.f];
window.corDe=cor;
let gid=0;
window.svg=(A,P,o={})=>{const b=A.box,m=(o.margem||0)*Math.max(b[2],b[3]),id='g'+(++gid);let defs='';const F=c=>{if(c&&c.g){defs=`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${b[0]}" y1="${b[1]}" x2="${b[0]+b[2]}" y2="${b[1]+b[3]}">${c.g.map((k,i)=>`<stop offset="${i/(c.g.length-1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;return`url(#${id})`}return c};
 const ps=A.ps.filter(p=>!(P.mono&&p.som)).map(p=>{const c=F(cor(p,P));return p.st?`<path d="${p.d}" fill="${p.f==='s'?c:'none'}" stroke="${c}" stroke-width="${R2(p.st)}" stroke-linejoin="round" stroke-linecap="round"/>`:`<path d="${p.d}" fill="${c}"${p.hex?' fill-rule="evenodd"':''}/>`}).join('');
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${[b[0]-m,b[1]-m,b[2]+2*m,b[3]+2*m].map(R2).join(' ')}" ${o.attr||'aria-hidden="true"'}>${defs&&`<defs>${defs}</defs>`}${ps}</svg>`};
window.peca=(c,p,P,b)=>{let k=cor(p,P);if(k&&k.g){const g=c.createLinearGradient(b[0],b[1],b[0]+b[2],b[1]+b[3]);k.g.forEach((q,i)=>g.addColorStop(i/(k.g.length-1),q));k=g}p._p=p._p||new Path2D(p.d);if(p.st){c.lineWidth=p.st;c.lineJoin=c.lineCap='round';c.strokeStyle=k;c.stroke(p._p);if(p.f==='s'){c.fillStyle=k;c.fill(p._p)}}else{c.fillStyle=k;c.fill(p._p,p.hex?'evenodd':'nonzero')}};
window.encaixe=(b,x,y,w,h)=>{const s=Math.min(w/b[2],h/b[3]);return[s,x+(w-b[2]*s)/2-b[0]*s,y+(h-b[3]*s)/2-b[1]*s]};
window.pinta=(c,A,P,x,y,w,h)=>{const[s,tx,ty]=encaixe(A.box,x,y,w,h);c.save();c.translate(tx,ty);c.scale(s,s);A.ps.forEach(p=>{if(!(P.mono&&p.som))peca(c,p,P,A.box)});c.restore()};
window.VET={parse,tr,caixa,R2};
})();
