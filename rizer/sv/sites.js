// Abertura de Sites: o site se monta peça por peça, rola na tela e dá lugar ao próximo.
// Tudo é transform e opacity em animação do navegador, para não depender do resto da página.
(function(){
var C=document.querySelector('.st-cena'),S=window.SITES_PECAS;if(!C||!S||!C.animate)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return; // o HTML já traz o primeiro site montado
var H=document.documentElement,url=C.querySelector('.st-barra span'),G=[].slice.call(document.querySelectorAll('.st-gira b')),DUR=7600,A=[],n=-1,on=false,tm=0,teste=false;
H.classList.add('sv-js');
function el(t,c,p){var e=document.createElement(t);if(c)e.className=c;p.appendChild(e);return e}
var T=['d','m'].map(function(k,q){var tela=C.querySelector(q?'.st-cel .st-tela':'.st-pc .st-tela'),fd=tela.querySelector('.st-fd'),pai=el('span','st-pcs',tela);fd.textContent='';
 return S.map(function(s,i){var b=el('span','st-s',fd),f=el('img','',b),l=el('img','st-l',b),pc=el('span','',pai);f.alt=l.alt='';f.decoding=l.decoding='async';f.src='/rizer-flow-previa/rizer/sv/s/'+s.n+'-'+k+'-f.webp';l.src='/rizer-flow-previa/rizer/sv/s/L-'+s.n+'-'+k+'.webp';b.style.visibility='hidden';pc.style.display='none';
  // de cima para baixo; no máximo 12 peças, as pequenas demais já entram com a página
  var r=s[k].slice().sort(function(a,b){return b[2]*b[3]-a[2]*a[3]}).slice(0,12).sort(function(a,b){return a[1]-b[1]||a[0]-b[0]});
  return{b:b,f:f,l:l,pc:pc,p:r.map(function(r,j){var e=el('i','',pc),x=r[0],y=r[1],w=r[2],h=r[3];e.style.cssText='left:'+x*100+'%;top:'+y*100+'%;width:'+w*100+'%;height:'+h*100+'%';
   var g=el('img','',e);g.alt='';g.decoding='async';g.src='/rizer-flow-previa/rizer/sv/s/'+s.n+'-'+k+'.webp';g.style.cssText='width:'+100/w+'%;height:'+100/h+'%;left:'+-x/w*100+'%;top:'+-y/h*100+'%';
   var c=x+w/2-.5;return{e:e,sx:Math.abs(c)<.08?(j%2?1:-1):c<0?-1:1,y:y+h/2-.5}})}})});
function an(e,k,o){o.fill='both';var a=e.animate(k,o);A.push(a);return a}
function monta(i){var ant=n===i?-1:n;n=i;A.forEach(function(a){a.cancel()});A=[];
 var W=C.clientWidth,out='cubic-bezier(.16,1,.3,1)';
 G.forEach(function(e,j){e.classList.toggle('foi',j===ant%G.length&&ant>=0);e.classList.toggle('dep',j!==i&&!(j===ant%G.length&&ant>=0))});
 T.forEach(function(L,q){L.forEach(function(s,j){var a=j===i,v=j===ant;s.b.style.visibility=a||v?'visible':'hidden';s.b.style.zIndex=a?2:1;s.pc.style.display=a?'':'none';s.l.style.transform=v?'translateY('+-s.fim+'px)':'';s.l.style.opacity=v?1:0});
  var s=L[i],vh=s.b.clientHeight,N=s.p.length,at=q*130;s.fim=Math.max(0,Math.min(s.l.offsetHeight-vh,vh*(q?1.55:1.15)));
  an(s.b,[{opacity:0},{opacity:1}],{duration:420,delay:at,easing:'ease-out'});
  s.p.forEach(function(p,j){var d=280+at+j*Math.min(85,900/N),far=(q?.2:.26)*W;
   an(p.e,[{transform:'translate3d('+p.sx*far+'px,'+(p.y*.5*W-.06*W)+'px,150px) rotateY('+-p.sx*32+'deg) rotateZ('+p.sx*6+'deg)',opacity:0},{opacity:1,offset:.3},{transform:'none',opacity:1}],{duration:1050,delay:d,easing:out})});
  an(s.l,[{opacity:0},{opacity:1}],{duration:200,delay:2350});an(s.pc,[{opacity:1},{opacity:0}],{duration:120,delay:2580});
  if(s.fim)an(s.l,[{transform:'translateY(0)'},{transform:'translateY('+-s.fim*.52+'px)',offset:.42},{transform:'translateY('+-s.fim*.52+'px)',offset:.55},{transform:'translateY('+-s.fim+'px)'}],{duration:3900,delay:3150+q*160,easing:'cubic-bezier(.45,0,.2,1)'})});
 var U=S[i].url;clearInterval(tm);var c=0;if(teste)url.textContent=U;else tm=setInterval(function(){url.textContent=U.slice(0,++c);if(c>=U.length)clearInterval(tm)},34);
 var f=an(C,[{opacity:1},{opacity:1}],{duration:DUR});f.onfinish=function(){if(!teste)monta((i+1)%S.length)};
 if(!on)A.forEach(function(a){a.pause()})}
window.__cena=function(t){teste=true;on=false;monta(Math.floor(t*1000/DUR)%S.length);A.forEach(function(a){a.pause();a.currentTime=t*1000%DUR})};
// só começa com as imagens do primeiro site prontas; as outras se preparam na sequência
function abre(i){return Promise.all(T.map(function(L){var s=L[i];return Promise.all([s.f,s.l].concat(s.p.length?[s.p[0].e.firstChild]:[]).map(function(e){return e.decode().catch(function(){})}))}))}
abre(0).then(function(){if(!teste)monta(0);H.classList.add('st-on');
 new IntersectionObserver(function(x){if(teste)return;on=x[0].isIntersecting;A.forEach(function(a){if(a.playState!=='finished')on?a.play():a.pause()})},{threshold:.05}).observe(C);
 return abre(1)}).then(function(){return abre(2)});
})();
