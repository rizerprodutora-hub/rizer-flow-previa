// Cenas da página de Sites que andam com a rolagem. Mesmo motor da Identidade visual (/rizer-flow-previa/rizer/sv/marca.js).
(function(){
var P=document.querySelector('.st-p');if(!P)return;
var $=function(s){return P.querySelector(s)},$$=function(s){return[].slice.call(P.querySelectorAll(s))},rm=matchMedia('(prefers-reduced-motion: reduce)').matches,H=document.documentElement;
H.classList.add('sv-js');if(!rm)H.classList.add('sv-vivo');
var ob=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ob.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.sv-s').forEach(function(e){ob.observe(e)});
if(rm)return;
function cl(x){return x<0?0:x>1?1:x}function fx(p,a,b){return cl((p-a)/(b-a))}function io(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function ou(t){return 1-Math.pow(1-cl(t),4)}function mix(a,b,k){return a+(b-a)*k}
function T(e,x,y,z){e.style.transform='translate3d('+x+','+y+',0)'+(z||'')}
function diag(e,k){e.style.visibility=k>0?'visible':'hidden';if(k>0){var L=k*135;e.style.clipPath=k>=1?'none':'polygon(0 0,'+L+'% 0,'+(L-35)+'% 100%,0 100%)'}}
var lg=innerWidth>=860;
// p nas cenas abaixo é medido em telas roladas (0 = a cena prendeu). A cena seguinte entra cortando por cima da anterior, ainda presa.
function entra(e,p){diag(e,io(fx(p,0,.2)));if(p<=0)e.style.clipPath='inset(0 0 100% 0)'}
// texto que entra e sai
function vai(e,a,b){var o=a*(1-b);e.style.opacity=o;e.style.visibility=o>0?'visible':'hidden';e.style.transform='translateY('+(34*(1-ou(a))-34*b)+'px)'}
// 1. canais: a cor toma a tela, o celular troca de tela junto
var ca=$('.can'),wp=$$('.can .wp'),tx=$$('.can .tx'),cin=$('.can .in'),cf=$('.can .cf'),te=$$('.can .vt>div'),ic=$$('.can .ico'),gi=$$('.t-ig .ig-f i'),dg=$('.dig'),b1=$$('.can .bl'),ml=te[3].firstElementChild;
function can(p){var B=[.1,.58,1.06,1.54];
 var s=ou(fx(p,-.2,.12));cf.style.transform='translate3d(0,'+(lg?30*(1-s):mix(38,0,io(fx(p,.02,.16))))+'svh,0) rotate('+(lg?6*(1-s):0)+'deg)';
 vai(cin,1,fx(p,.05,.13));
 B.forEach(function(b,i){var k=io(fx(p,b,b+.17));diag(wp[i],k);var f=i<3?fx(p,B[i+1]-.01,B[i+1]+.06):0;vai(tx[i],fx(p,b+.07,b+.17),f);
  if(i){te[i].style.visibility=k>0?'visible':'hidden';T(te[i],0,(1-k)*100+'%')}});
 gi.forEach(function(e,i){var k=ou(fx(p,.02+i*.02,.14+i*.02));e.style.opacity=k;e.style.transform='scale('+(.5+.5*k)+')'});
 dg.textContent='malu alves'.slice(0,Math.ceil(10*fx(p,.62,.74)));var r=$('.t-gg .rs'),q=ou(fx(p,.73,.83));r.style.opacity=q;r.style.transform='translateY('+30*(1-q)+'px)';
 b1.forEach(function(e,i){var k=ou(fx(p,1.12+i*.07,1.2+i*.07));e.style.opacity=k;e.style.transform='translateY('+22*(1-k)+'px) scale('+(.9+.1*k)+')'});
 ic.forEach(function(e,i){var k=io(fx(p,1.6+i*.04,1.74+i*.04)),d=i===1?1:-1;e.style.opacity=k;e.style.transform='translate3d('+d*(1-k)*(lg?9:50)+'vw,'+(i-1)*(1-k)*16+'vh,0) rotate('+d*(1-k)*50+'deg)'});
 T(ml,0,-fx(p,1.68,2.15)*Math.max(0,ml.offsetHeight-te[3].offsetHeight)*.8+'px')}
// 2. o site se abre em camadas
var ex=$('.ex'),ee=[$('.e4'),$('.e2'),$('.e3'),$('.e1')],tk=$$('.tk li'),cb=$('.tras .cab'),cj=$('.e1 .vt img');
function tras(p){var a=io(fx(p,.3,.6))*(1-io(fx(p,2.36,2.58))),z=lg?88:70;
 vai(cb,1,fx(p,.45,.53));
 ex.style.transform='translateY('+(lg?0:9*a)+'%) rotateX('+50*a+'deg) rotateZ('+-34*a+'deg) scale('+(1-.2*a)+')';
 var q=fx(p,.5,2.9)*4,n=Math.min(3,Math.floor(q)),pos=[3,1.1,2.05,0];
 ee.forEach(function(e,i){var on=p>.5&&p<2.46?(i===n?1:0):.5,k=i<3?ou(fx(p,.34+i*.05,.54+i*.05)):1;e.style.transform='translateZ('+pos[i]*z*a+'px)'+(i<3?' scale('+(.7+.3*k)+')':'');var alvo=i===3?(on||p<.5?1:.7):k*(on?1:.6);e.style.opacity=alvo});
 tk.forEach(function(e,i){var u=q-i;vai(e,p<.5?0:fx(u,0,.13),i<3?fx(u,.91,1):0)});
 T(cj,0,-fx(p,2.4,2.9)*cj.parentNode.offsetHeight*.8+'px')}
// 3. do Google ao contato
var c3=$('.cam3'),g0=$('.g0'),g1=$('.g1'),cu=$('.cur'),zp=$('.zap'),ob5=$$('.obj li'),b5=$$('.cv .bl'),d2=$('.dig2'),ur=$('.cam3 .bw s'),cbb=$('.cvs .cab'),cpp=$('.cvs .cp'),r0=$('.g0 .rs'),c3u='';
function cvs(p){var k=ou(fx(p,0,.2));c3.style.transform='translateY('+16*(1-k)+'svh) rotateX(0) scale('+(.9+.1*k)+')';
 d2.textContent='malu alves'.slice(0,Math.ceil(10*fx(p,.16,.3)));var r=ou(fx(p,.3,.38));r0.style.opacity=r;r0.style.transform='translateY('+24*(1-r)+'px)';
 var a=io(fx(p,.36,.48)),w=io(fx(p,.5,.61));g1.style.clipPath=w>=1?'none':'inset('+66*(1-w)+'% '+19*(1-w)+'% '+12*(1-w)+'% '+19*(1-w)+'% round '+14*(1-w)+'px)';g1.style.visibility=w>0?'visible':'hidden';
 var b=io(fx(p,.62,.74)),W=g1.offsetWidth,h=g1.offsetHeight,c=Math.max(Math.sin(Math.PI*fx(p,.47,.52)),Math.sin(Math.PI*fx(p,.73,.78)));
 cu.style.transform='translate3d('+mix(mix(.92,.42,a),.2,b)*W+'px,'+mix(mix(1.05,lg?.7:.62,a),.342*W/h,b)*h+'px,0) scale('+(1-.3*c)+')';cu.style.opacity=1-fx(p,.8,.86);
 var u=w>.3?'malualves.site/marcas':'google.com';if(u!==c3u)ur.textContent=c3u=u;
 var z=ou(fx(p,.76,.88));zp.style.opacity=z>0?1:0;zp.style.transform='translate3d(0,'+(1-z)*60+'%,0) scale('+(.6+.4*z)+')';
 vai(cbb,1,fx(p,.7,.78));vai(cpp,fx(p,.77,.87),0);
 var q=fx(p,.88,1.73)*5,n=p<.88?-1:Math.min(4,Math.floor(q));ob5.forEach(function(e,i){e.classList.toggle('on',i===n);var k=ou(fx(p,.77+i*.02,.89+i*.02));e.style.transform='translateX('+(i%2?1:-1)*50*(1-k)+'px)'});
 b5.forEach(function(e,i){var v=i<=n;e.style.display=v?'block':'none';if(v){var k=ou((q-i)/.3);e.style.opacity=k;e.style.transform='translateY('+18*(1-k)+'px)'}})}
// 4. para quem é: cada público com um site no ar
var tr=$('.quem .trilho'),qm=$$('.qm'),qi=$$('.qm img');
function quem(p){var vw=innerWidth,w=qm[0].offsetWidth,g=qm[1].offsetLeft-qm[0].offsetLeft,q=fx(p,.3,1.68)*(qm.length-1),n=Math.floor(q),f=q-n,e=n+mix(f,io(f),.92);T(tr,(vw-w)/2-e*g+'px',0);
 qm.forEach(function(c,i){var d=Math.max(-1,Math.min(1,i-e));c.style.transform='scale('+(1-Math.abs(d)*.08)+') rotate('+d*1.6+'deg)';if(Math.abs(i-e)<1.2){var b=qi[i],v=b.parentNode.offsetHeight;T(b,0,-cl((e-i)*1.3+.04)*Math.min(b.offsetHeight-v,v*1.1)+'px')}})}
// 5. paredes de páginas
var fz=$$('.fz'),fi=fz.map(function(e){return[].slice.call(e.querySelectorAll('.wl>span'))}),ft=fz.map(function(e){return e.lastElementChild}),cc=$('.faz5 .cab');
function faz(p){vai(cc,1,fx(p,.42,.5));cc.firstElementChild.style.transform='scale('+(1.12-.12*ou(fx(p,0,.25)))+')';
 [.42,.92,1.42].forEach(function(b,i){var k=io(fx(p,b,b+.17)),fora=i<2&&p>[.42,.92,1.42][i+1]+.18;diag(fz[i],fora?0:k);if(fora||!k)return;var q=(p-b)/.6;
  fi[i].forEach(function(c,j){T(c,0,(j%2?-1:1)*mix(-13,13,q)+'%')});var t=ou(fx(p,b+.08,b+.18));ft[i].style.opacity=t;ft[i].style.transform='translateY('+60*(1-t)+'px)'})}
var CE=[['.can',can],['.tras',tras],['.cvs',cvs],['.quem',quem],['.faz5',faz]].map(function(c,i){var e=$(c[0]),t=e.firstElementChild;return{e:e,f:i?function(p){entra(t,p);c[1](p)}:c[1],t:t,v:null,on:false}}),raf=0;
// no computador cada passo dura um pouco mais (--ritmo no CSS)
function onde(c){return Math.max(-.5,Math.min(4,-c.e.getBoundingClientRect().top/c.t.offsetHeight/(lg?1.25:1)))}
function passo(){raf=0;var viva=false,P=CE.map(function(c){return c.on?onde(c):0});CE.forEach(function(c,i){if(!c.on)return;var p=P[i];if(c.v===null)c.v=p;var d=p-c.v;if(Math.abs(d)>.0002){c.v+=d*.24;viva=true}else c.v=p;c.f(c.v)});if(viva)pede()}
function pede(){if(!raf)raf=requestAnimationFrame(passo)}
var oc=new IntersectionObserver(function(x){x.forEach(function(e){CE.forEach(function(c){if(c.e===e.target){c.on=e.isIntersecting;if(!c.on)c.v=null}})});pede()},{rootMargin:'20% 0px'});CE.forEach(function(c){oc.observe(c.e)});
function med(){lg=innerWidth>=860;CE.forEach(function(c){c.f(c.v===null?onde(c):c.v)});pede()}
addEventListener('scroll',pede,{passive:true});var lw=innerWidth,lh=innerHeight;addEventListener('resize',function(){if(innerWidth!==lw||Math.abs(innerHeight-lh)>140){lw=innerWidth;lh=innerHeight;med()}else pede()});med();if(document.fonts)document.fonts.ready.then(med);
// imagens abertas antes de a cena chegar
var pf=new IntersectionObserver(function(x){x.forEach(function(e){if(!e.isIntersecting)return;pf.unobserve(e.target);[].forEach.call(e.target.querySelectorAll('img'),function(i){i.loading='eager';if(i.decode)i.decode().then(pede).catch(function(){})})})},{rootMargin:'250% 0px'});$$('.pn').forEach(function(e){pf.observe(e)});
var plS=$('.planos');new IntersectionObserver(function(x,o){if(x[0].isIntersecting){plS.classList.add('ab');o.disconnect()}},{rootMargin:'0px 0px -22% 0px'}).observe($('.plans-grid'));
})();
