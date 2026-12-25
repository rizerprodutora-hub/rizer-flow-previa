// Abertura de Marketing: os posts voam e montam o perfil; depois um post sai do celular e se abre em carrossel.
// Só transform e opacity em animação do navegador.
(function(){
var C=document.querySelector('.mk-cena');if(!C||!C.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return; // parado: o HTML já traz a cena pronta
var H=document.documentElement;H.classList.add('mk-js');
var $=function(s){return C.querySelector(s)},cel=$('.mk-cel'),rola=$('.mk-rola'),topo=$('.mk-topo'),voo=$('.mk-voo'),cs=[$('.mk-c1'),$('.mk-c2'),$('.mk-c3')],ce=[].slice.call(C.querySelectorAll('.mk-g i')),
ORD=[1,2,4,3,7,5],INI=3000,CIC=4600,A=[],on=true,teste=false,out='cubic-bezier(.16,1,.3,1)',io='cubic-bezier(.65,0,.25,1)',fim=['translateZ(90px) rotateY(9deg)','translateZ(10px) rotate(-8deg)','translateZ(20px) rotate(7deg)'];
function im(i,j){var g=new Image();g.alt='';g.decoding='async';g.src='/rizer-flow-previa/rizer/sv/s/p'+i+'-'+j+'.webp';return g}
// as páginas de cada carrossel ficam prontas em camadas dentro dos três cartões
var pg=ORD.map(function(p,o){return cs.map(function(c,j){var g=o?c.appendChild(im(p,j+1)):c.firstElementChild;g.style.cssText='position:absolute;inset:0;opacity:0';return g})});
var vo=ce.map(function(e,i){return voo.appendChild(im(i,1))});
function an(e,k,o){o.fill='both';var a=e.animate(k,o);A.push(a);if(!on)a.pause();return a}
function limpa(){A.forEach(function(a){a.cancel()});A=[]}
function desl(o){var L=ce[ORD[o]],v=rola.parentNode.clientHeight;return Math.max(0,Math.min(rola.offsetHeight-v,L.offsetTop+L.offsetHeight/2-v*.52))}
function abre(){limpa();var W=C.clientWidth;
 vo.forEach(function(g,i){var c=ce[i];g.style.cssText='display:block;left:'+c.offsetLeft+'px;top:'+c.offsetTop+'px;width:'+c.offsetWidth+'px;height:'+c.offsetHeight+'px';c.style.opacity=0;
  var col=i%3,lin=Math.floor(i/3),x=[-.62,-.45,-.27][col]*W+(lin%2?.05:-.02)*W,y=(lin-1.4)*.2*W;if(lin===3){an(g,[{opacity:0},{opacity:0}],{duration:10});an(c,[{opacity:0},{opacity:1}],{duration:400,delay:1900});return}
  an(g,[{transform:'translate3d('+x*1.25+'px,'+(y+.5*W)+'px,120px) rotate('+(col-1)*16+'deg) scale(1.9)',opacity:0,easing:out},{transform:'translate3d('+x+'px,'+y+'px,120px) rotate('+((i*5)%13-6)+'deg) scale(1.9)',opacity:1,offset:.5,easing:io},{transform:'none',opacity:1}],{duration:1900,delay:80+i*85});
  an(c,[{opacity:0},{opacity:1}],{duration:60,delay:1960+i*85});an(g,[{opacity:1},{opacity:0}],{duration:80,delay:2060+i*85,composite:'replace'}).effect.updateTiming({fill:'forwards'})});
 cs.forEach(function(c){an(c,[{opacity:0},{opacity:0}],{duration:10})});
 an(cel,[{transform:'translateY(9%) rotateY(-24deg) rotateX(8deg)',opacity:0},{opacity:1,offset:.4},{transform:'rotateY(-10deg) rotateX(2deg)',opacity:1}],{duration:1500,easing:out});
 an(C,[{opacity:1},{opacity:1}],{duration:INI}).onfinish=function(){if(!teste)ciclo(0,0)}}
function ciclo(o,de){limpa();vo.forEach(function(g){g.style.display='none'});ce.forEach(function(c){c.style.opacity=''});
 var para=desl(o),L=ce[ORD[o]],W=C.clientWidth;
 pg.forEach(function(P,k){P.forEach(function(g){g.style.opacity=k===o?1:0})});
 an(cel,[{transform:'rotateY(-10deg) rotateX(2deg)'},{transform:'rotateY(-13deg) rotateX(3deg) translateX(1.5%)'},{transform:'rotateY(-10deg) rotateX(2deg)'}],{duration:CIC,easing:'ease-in-out'});
 an(rola,[{transform:'translateY('+-de+'px)'},{transform:'translateY('+-para+'px)'}],{duration:700,easing:io});
 // de onde o post sai: a posição dele na grade dentro do celular
 var cx=cel.offsetLeft+L.offsetLeft+L.offsetWidth/2,cy=cel.offsetTop+L.offsetTop+L.offsetHeight/2-para,T=(CIC-900)/CIC;
 an(L.firstElementChild,[{opacity:1},{opacity:.18,offset:.2},{opacity:.18,offset:T+.1},{opacity:1}],{duration:CIC});
 cs.forEach(function(c,j){var dx=cx-c.offsetLeft-c.offsetWidth/2,dy=cy-c.offsetTop-c.offsetHeight/2,s=L.offsetWidth/c.offsetWidth,casa='translate3d('+dx+'px,'+dy+'px,30px) rotateY(-10deg) scale('+s+')',at=(j?1050+j*170:620)/CIC,d=[950,900,900][j]/CIC,solto=fim[j]+' translateY('+[-1.6,2.4,-2.2][j]+'%)';
  an(c,[{transform:casa,opacity:0,offset:0},{transform:casa,opacity:0,offset:at-.01},{transform:casa,opacity:j?0:1,offset:at,easing:out},{transform:fim[j],opacity:1,offset:at+d,easing:'ease-in-out'},{transform:solto,opacity:1,offset:T-(j?.03*j:0),easing:'cubic-bezier(.6,0,.8,.3)'},{transform:casa,opacity:j?0:1,offset:.985},{transform:casa,opacity:0,offset:1}],{duration:CIC})});
 an(C,[{opacity:1},{opacity:1}],{duration:CIC}).onfinish=function(){if(!teste)ciclo((o+1)%ORD.length,para)}}
window.__cena=function(t){teste=true;on=false;var ms=t*1000,o=-1;if(ms<INI)abre();else{ms-=INI;o=Math.floor(ms/CIC)%ORD.length;ciclo(o,o?desl(o-1):0);ms%=CIC}A.forEach(function(a){a.pause();a.currentTime=ms})};
Promise.all([].map.call(C.querySelectorAll('img'),function(g){return g.decode?g.decode().catch(function(){}):0}).slice(0,60)).then(function(){H.classList.add('mk-on');if(teste)return;abre();
 new IntersectionObserver(function(x){if(teste)return;on=x[0].isIntersecting;A.forEach(function(a){if(a.playState!=='finished')on?a.play():a.pause()})},{threshold:.05}).observe(C)});
var lw=innerWidth;addEventListener('resize',function(){if(innerWidth!==lw&&!teste){lw=innerWidth;ciclo(0,0)}});
})();
