/* Seis animações de logo. Cada uma recebe t (segundos) e desenha o quadro: dá para repetir, parar e trocar. */
(function(){
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),sai=x=>1-Math.pow(1-x,4),vai=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,mola=x=>x<=0?0:x>=1?1:1-Math.exp(-6.2*x)*Math.cos(10.5*x);
const escuro=(h,k)=>{h=h&&h.g?h.g[2]:h||'#888888';return'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('')};
const plana=c=>c&&c.g?c.g[1]:c;
let S;const medir=d=>{S=S||document.createElementNS('http://www.w3.org/2000/svg','path');S.setAttribute('d',d);return S.getTotalLength()};
const prep=A=>{if(A._m)return A._m;const U={};A.ps.forEach(p=>{(U[p.i]=U[p.i]||[]).push(p)});const us=Object.keys(U).map(k=>({k:+k,ps:U[k],b:VET.caixa(U[k])})).sort((a,b)=>a.k-b.k);
 const tr=A.ps.filter(p=>!p.som&&p.st<8||!p.st&&!p.som).map(p=>({p,sub:p.d.split(/(?=M)/).filter(Boolean).map(d=>({q:new Path2D(d),l:medir(d)}))}));return A._m={us,tr}};
const fundo=(c,W,H,cor)=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle=cor;c.fillRect(0,0,W,H)};
const FX={
traco:{d:2.9,f(c,A,P,W,H,g,t){const M=prep(A),n=M.tr.length;c.setTransform(...g);M.tr.forEach((x,k)=>{const a=k/Math.max(1,n)*1.0,q=vai(seg(t,a,a+1.25)),cheio=seg(t,a+1.0,a+1.55);if(q<=0)return;const co=plana(corDe(x.p,P));
  if(!x.p.st||cheio<1){c.globalAlpha=1-(x.p.st?0:cheio);c.strokeStyle=x.p.f==='b'?co:co;c.lineWidth=x.p.st&&x.p.st<8?x.p.st:1.6/ (g[0]>2?1.6:1);c.lineJoin=c.lineCap='round';x.sub.forEach(s=>{c.setLineDash([s.l*q,s.l]);c.stroke(s.q)});c.setLineDash([])}
  });A.ps.forEach(p=>{const k=M.tr.findIndex(x=>x.p===p),a=(k<0?.5:k/Math.max(1,n));const v=seg(t,a+1.0,a+1.55);if(v>0){c.globalAlpha=v;peca(c,p,P,A.box)}})}},
encaixe:{d:2.3,f(c,A,P,W,H,g,t){const M=prep(A),b=A.box,n=M.us.length;const pr={};M.us.forEach((u,k)=>{const s=u.k===0||n===1,a=s?0:.42+k*Math.min(.075,.7/n),q=seg(t,a,a+(s?1:.85));pr[u.k]={u,q,s}});
  A.ps.forEach(p=>{const{u,q,s}=pr[p.i];if(q<=0)return;const m=mola(q),cx=u.b[0]+u.b[2]/2,cy=u.b[1]+u.b[3]/2;c.setTransform(...g);c.globalAlpha=cl(q*6);if(s){c.translate(cx,cy);c.rotate((1-m)*-2.4);c.scale(Math.max(.001,m),Math.max(.001,m));c.translate(-cx,-cy)}else{const l=(p.i%2?1:-1);c.translate(cx,cy+(1-m)*b[3]*.55*l);c.rotate((1-m)*.5*l);c.scale(.6+.4*m,.6+.4*m);c.translate(-cx,-cy)}peca(c,p,P,b)})}},
impacto:{d:1.9,f(c,A,P,W,H,g,t){const h=.42,e=t<h?1+Math.pow(1-t/h,2)*5.5:1+Math.exp(-(t-h)*9)*-.09*Math.cos((t-h)*30),tm=t<h?0:Math.exp(-(t-h)*7),R=Math.min(W,H),sx=Math.sin(t*91)*tm*R*.022,sy=Math.cos(t*77)*tm*R*.022,ink=plana(P.p);
  if(t>=h){const q=sai(seg(t,h,h+.95));c.setTransform(1,0,0,1,W/2,H/2);[[1,.03],[.72,.012]].forEach(([r,w])=>{c.globalAlpha=(1-q)*.8;c.strokeStyle=ink;c.lineWidth=R*w*(1-q)+.01;c.beginPath();c.arc(0,0,R*(.2+q*.75*r),0,7);c.stroke()});
   for(let i=0;i<26;i++){const a=i*2.399,v=.45+((i*37)%50)/70,z=R*(.018+((i*13)%9)/420)*(1-q);c.save();c.globalAlpha=1-q;c.fillStyle=i%3?ink:plana(P.s);c.translate(Math.cos(a)*R*(.18+q*v*.62),Math.sin(a)*R*(.18+q*v*.62)+q*q*R*.09);c.rotate(a+q*5);c.beginPath();c.moveTo(-z,-z*.7);c.lineTo(z*1.3,0);c.lineTo(-z*.4,z);c.fill();c.restore()}}
  c.setTransform(1,0,0,1,W/2+sx,H/2+sy);c.rotate(t<h?(1-t/h)*-.14:0);c.scale(e,e);c.translate(-W/2,-H/2);c.transform(...g);c.globalAlpha=t<h?cl(t/h*1.6):1;A.ps.forEach(p=>peca(c,p,P,A.box));
  if(t>=h&&t<h+.12){c.setTransform(1,0,0,1,0,0);c.globalAlpha=(1-(t-h)/.12)*.75;c.fillStyle=LUM(P.bg)>.6?ink:'#ffffff';c.fillRect(0,0,W,H)}}},
giro:{d:3.1,f(c,A,P,W,H,g,t){const q=sai(seg(t,0,2.7)),a=(1-q)*-Math.PI*3.5,co=Math.cos(a),si=Math.sin(a),b=A.box,D=Math.max(b[2],b[3])*.085*(1-seg(t,2.2,2.9)*.0),n=16,e=.35+.65*sai(seg(t,0,.9)),fim=seg(t,2.35,2.95);
  const lado={...P,p:escuro(P.p,LUM(P.bg)<.2?.45:.62),s:escuro(P.s,.55),t:escuro(P.t,.55),b:escuro(P.b,.8)};if(LUM(plana(P.p))<.12){lado.p='#4a4c52'}
  const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2;for(let k=0;k<=n;k++){const z=(co>=0?-1+2*k/n:1-2*k/n)*D/2,ult=k===n;c.setTransform(g[0]*co*e,0,0,g[0]*e,W/2+z*si*g[0]*e,H/2);c.translate(-cx,-cy);c.globalAlpha=1;if(Math.abs(co)<.015&&ult)continue;const L=ult?P:lado;if(!ult&&fim>=1)continue;A.ps.forEach(p=>{if(!ult&&(p.f==='b'||p.som))return;peca(c,p.hex&&!ult?{...p,hex:escuro(p.hex,.55),_p:p._p}:p,L,b)});
   }
  }},
particulas:{d:2.9,f(c,A,P,W,H,g,t){const kq=W+'x'+H+P.bg;if(A._pk!==kq){const o=document.createElement('canvas'),s=300/Math.max(W,H);o.width=W*s;o.height=H*s;const x=o.getContext('2d',{willReadFrequently:true});x.setTransform(g[0]*s,0,0,g[3]*s,g[4]*s,g[5]*s);A.ps.forEach(p=>peca(x,p,P,A.box));const D=x.getImageData(0,0,o.width,o.height).data,l=[];for(let y=0;y<o.height;y+=2)for(let X=y%4/2;X<o.width;X+=2){const i=((y*o.width|0)+(X|0))*4;if(D[i+3]>120)l.push([(X+.5)/s,(y+.5)/s,`rgb(${D[i]},${D[i+1]},${D[i+2]})`])}
   const pl=Math.max(1,l.length/3400);A._pt=[];for(let i=0;i<l.length;i+=pl){const q=l[i|0],n=A._pt.length,r1=(n*.618)%1,r2=(n*.7549)%1,r3=(n*.5698)%1;A._pt.push([...q,r1,r2,r3])}A._pk=kq}
  const R=Math.max(W,H),fim=seg(t,2.05,2.5);c.setTransform(1,0,0,1,0,0);if(fim<1){const z=R/300*1.35;A._pt.forEach(([x,y,k,a,b,d])=>{const q=vai(seg(t,.1+a*.55,1.35+a*.75)),an=b*6.283+(1-q)*3.2,r=R*(.16+d*.52),sx=W/2+Math.cos(an)*r,sy=H/2+Math.sin(an)*r*.8,s=z*(.7+(1-q)*d*1.5);c.globalAlpha=cl(t*4)*(1-fim*fim);c.fillStyle=k;c.fillRect(sx+(x-sx)*q-s/2,sy+(y-sy)*q-s/2,s,s)})}
  if(fim>0){c.setTransform(...g);c.globalAlpha=fim;A.ps.forEach(p=>peca(c,p,P,A.box))}}},
brilho:{d:3.0,f(c,A,P,W,H,g,t){const o=FX._o=FX._o||document.createElement('canvas');if(o.width!==W||o.height!==H){o.width=W;o.height=H}const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.setTransform(...g);A.ps.forEach(p=>peca(x,p,P,A.box));
  const l=A.box[2]*g[0],x0=(W-l)/2,q=vai(seg(t,.15,1.75)),px=x0-l*.35+q*l*1.75;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';let k=x.createLinearGradient(px-l*.32,0,px,H*.12);k.addColorStop(0,'rgba(0,0,0,1)');k.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=k;x.fillRect(0,0,W,H);
  /* facho por cima da logo */x.globalCompositeOperation='source-atop';const f=(p,w,a)=>{const m=x.createLinearGradient(p-w,0,p+w,H*.14);m.addColorStop(0,'rgba(255,255,255,0)');m.addColorStop(.5,`rgba(255,255,255,${a})`);m.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=m;x.fillRect(0,0,W,H)};if(q<1)f(px-l*.12,l*.16,.95);const q2=seg(t,2.0,2.75);if(q2>0&&q2<1)f(x0-l*.2+vai(q2)*l*1.4,l*.07,.8);
  c.setTransform(1,0,0,1,0,0);const br=Math.sin(Math.PI*seg(t,.1,1.9));if(br>0){const a=c.createRadialGradient(px,H/2,0,px,H/2,l*.62);const cc=plana(P.p);c.globalAlpha=br*.42;a.addColorStop(0,cc);a.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=a;c.fillRect(0,0,W,H)}c.globalAlpha=1;c.drawImage(o,0,0)}}
};
/* toca(canvas, animação, arte, paleta) devolve {para} */
window.toca=(cv,id,A,P,{aoFim,parado}={})=>{const r=cv.getBoundingClientRect(),dp=Math.min(2,devicePixelRatio||1),W=Math.max(2,Math.round(r.width*dp)),H=Math.max(2,Math.round(r.height*dp));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const c=cv.getContext('2d'),F=FX[id],e=encaixe(A.box,W*.15,H*.2,W*.7,H*.6),g=[e[0],0,0,e[0],e[1],e[2]];let vivo=1,t0;
 const fim=()=>{fundo(c,W,H,P.bg);c.setTransform(...g);A.ps.forEach(p=>peca(c,p,P,A.box));c.setTransform(1,0,0,1,0,0);cv.dataset.estado='fim';aoFim&&aoFim()};
 if(parado){fim();return{para(){}}}cv.dataset.estado='tocando';
 const q=n=>{if(!vivo)return;t0=t0??n;const t=(n-t0)/1000;if(t>=F.d)return fim();fundo(c,W,H,P.bg);c.save();F.f(c,A,P,W,H,g,t);c.restore();c.globalAlpha=1;requestAnimationFrame(q)};requestAnimationFrame(q);return{para(){vivo=0}}};
window.quadro=(cv,id,A,P,t)=>{const W=cv.width,H=cv.height,c=cv.getContext('2d'),e=encaixe(A.box,W*.15,H*.2,W*.7,H*.6),g=[e[0],0,0,e[0],e[1],e[2]];fundo(c,W,H,P.bg);c.save();FX[id].f(c,A,P,W,H,g,t);c.restore()};
})();
