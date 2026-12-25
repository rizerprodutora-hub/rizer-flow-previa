// Abertura de Google: a pessoa pesquisa, a empresa aparece no mapa, toca em Rota e depois em Ligar.
(function(){
var C=document.querySelector('.gm-cena');if(!C||!C.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return; // parado: o HTML já traz a cena pronta
var H=document.documentElement;H.classList.add('gm-js');
var $=function(s){return C.querySelector(s)},A=[],on=true,teste=false,INI=1500,CIC=10400,out='cubic-bezier(.16,1,.3,1)',io='cubic-bezier(.65,0,.25,1)',mola='cubic-bezier(.3,1.5,.5,1)',
mapa=$('.gm-mapa'),cel=$('.gm-cel'),busca=$('.gm-busca'),txt=$('.gm-busca p'),liga=$('.gm-liga'),card=$('.gm-card'),pino=$('.gm-pino span'),pt=$('.gm-pt'),somb=$('.gm-somb'),eu=$('.gm-eu'),rt=[].slice.call(C.querySelectorAll('.t')),al=[].slice.call(C.querySelectorAll('.gm-al')),
b=['.gm-b1','.gm-b2'].map(function(s){var e=document.createElement('span');e.className='gm-toque';$(s).appendChild(e);return[$(s),e]}),M='rotateX(56deg) rotateZ(-34deg)',F='translateZ(90px) rotateY(-9deg) rotateX(2deg)',frase=txt.textContent;
// letra por letra: cada uma aparece na sua vez
txt.textContent='';var letras=frase.split('').map(function(c){var e=document.createElement('span');e.textContent=c;txt.appendChild(e);return e});
function tr(e,D,L){var k=L.map(function(l){var o={offset:Math.min(1,l[0]/D)};for(var p in l[1])o[p]=l[1][p];if(l[2])o.easing=l[2];return o});if(k[0].offset)k.unshift(Object.assign({},k[0],{offset:0}));if(k[k.length-1].offset<1)k.push(Object.assign({},k[k.length-1],{offset:1}));var a=e.animate(k,{duration:D,fill:'both'});A.push(a);if(!on)a.pause();return a}
function limpa(){A.forEach(function(a){a.cancel()});A=[]}
function some(){[liga,card,pino,pt,somb].forEach(function(e){tr(e,INI,[[0,{opacity:0}]])});rt.forEach(function(e){tr(e,INI,[[0,{opacity:0}]])});letras.forEach(function(e){tr(e,INI,[[0,{opacity:0}]])})}
function abre(){limpa();some();
 tr(mapa,INI,[[0,{transform:'translateY(26%) rotateX(74deg) rotateZ(-70deg) scale(.7)',opacity:0},out],[400,{opacity:1}],[INI,{transform:M,opacity:1}]]);
 al.forEach(function(e,i){tr(e,INI,[[450+i*70,{transform:'translateZ(0)',opacity:0},out],[600+i*70,{opacity:1}],[1150+i*70,{transform:'translateZ('+[3,7,11,15,19][i]+'px)',opacity:1}]])});
 tr(eu,INI,[[900,{transform:'translateZ(4px) scale(0)'},mola],[1300,{transform:'translateZ(4px)'}]]);
 tr(cel,INI,[[250,{transform:F+' translateY(22%) rotateY(-26deg)',opacity:0},out],[600,{opacity:1}],[INI,{transform:F,opacity:1}]]);
 tr(busca,INI,[[750,{transform:'translateZ(130px) translateY(-60%) scale(.8)',opacity:0},out],[1000,{opacity:1}],[INI,{transform:'translateZ(130px)',opacity:1}]]);
 tr(C,INI,[[0,{opacity:1}]]).onfinish=function(){if(!teste)ciclo()}}
function toque(p,t){tr(p[1],CIC,[[t-420,{opacity:0,transform:'translate(26px,34px) scale(1.5)'},out],[t-60,{opacity:1,transform:'none'}],[t+60,{opacity:1,transform:'scale(.72)'},out],[t+420,{opacity:0,transform:'scale(1.7)'}]]);
 tr(p[0],CIC,[[t-40,{transform:'none'}],[t+60,{transform:'scale(.92)'},out],[t+380,{transform:'none'}]])}
function ciclo(){limpa();var S=9950; // S: hora de limpar a cena para recomeçar
 letras.forEach(function(e,i){tr(e,CIC,[[180+i*48,{opacity:0}],[181+i*48,{opacity:1}],[S,{opacity:1}],[S+250,{opacity:0}]])});
 tr(busca,CIC,[[1450,{transform:'translateZ(130px)',opacity:1}],[1540,{transform:'translateZ(130px) scale(.96)'},out],[1850,{transform:'translateZ(130px)',opacity:1}],[7150,{transform:'translateZ(130px)',opacity:1}],[7400,{transform:'translateZ(100px) scale(.92)',opacity:0}],[9500,{transform:'translateZ(100px) scale(.92)',opacity:0},out],[9900,{transform:'translateZ(130px)',opacity:1}]]);
 [pino,pt].forEach(function(e,q){var z=q?'translate(-50%,-100%) ':'',y=q?'-160%':'-120%';tr(e,CIC,[[1650,{transform:z+'translateY('+y+')',opacity:0},'cubic-bezier(.5,0,.9,.6)'],[1750,{opacity:1}],[2100,{transform:z+'translateY(0)',opacity:1},'ease-out'],[2260,{transform:z+'translateY(-13%)'},'ease-in'],[2420,{transform:z+'translateY(0)'}],[S,{transform:z+'translateY(0)',opacity:1}],[S+350,{transform:z+'translateY(-30%)',opacity:0}]])});
 tr(somb,CIC,[[2050,{transform:'translateZ(20px) scale(.2)',opacity:0},out],[2120,{opacity:1}],[2900,{transform:'translateZ(20px) scale(1.5)',opacity:.8},'ease-in-out'],[S,{transform:'translateZ(20px)',opacity:.8}],[S+300,{transform:'translateZ(20px)',opacity:0}]]);
 tr(card,CIC,[[2450,{transform:'translateZ(120px) translateY(46%) rotateX(-34deg)',opacity:0},out],[2700,{opacity:1}],[3400,{transform:'translateZ(120px)',opacity:1}],[S,{transform:'translateZ(120px)',opacity:1},'ease-in'],[S+350,{transform:'translateZ(120px) translateY(22%)',opacity:0}]]);
 toque(b[0],4350);toque(b[1],7050);
 rt.forEach(function(e){tr(e,CIC,[[4450,{strokeDashoffset:1.05,opacity:0}],[4500,{strokeDashoffset:1.05,opacity:1},io],[6100,{strokeDashoffset:0,opacity:1}],[S,{strokeDashoffset:0,opacity:1}],[S+300,{strokeDashoffset:0,opacity:0}]])});
 tr(mapa,CIC,[[0,{transform:M},'ease-in-out'],[4400,{transform:'rotateX(54deg) rotateZ(-31deg)'},'ease-in-out'],[CIC,{transform:M}]]);
 tr(cel,CIC,[[0,{transform:F},'ease-in-out'],[CIC/2,{transform:F+' rotateY(6deg)'},'ease-in-out'],[CIC,{transform:F}]]);
 tr(liga,CIC,[[7250,{transform:'translateZ(150px) translateY(-70%) scale(.9)',opacity:0},out],[7450,{opacity:1}],[8000,{transform:'translateZ(150px)',opacity:1}],[9350,{transform:'translateZ(150px)',opacity:1},'ease-in'],[9600,{transform:'translateZ(150px) translateY(-40%)',opacity:0}]]);
 var L=[];for(var i=0;i<3;i++){var t=7750+i*480;L.push([t,{transform:'none'}],[t+90,{transform:'rotate(-15deg)'}],[t+180,{transform:'rotate(15deg)'}],[t+270,{transform:'none'}])}tr($('.gm-liga i svg'),CIC,L);
 tr(C,CIC,[[0,{opacity:1}]]).onfinish=function(){if(!teste)ciclo()}}
window.__cena=function(t){teste=true;on=false;var ms=t*1000;if(ms<INI)abre();else{ms=(ms-INI)%CIC;ciclo()}A.forEach(function(a){a.pause();a.currentTime=ms})};
var im=$('.gm-card img');(im.decode?im.decode().catch(function(){}):Promise.resolve()).then(function(){H.classList.add('gm-on');if(teste)return;abre();
 new IntersectionObserver(function(x){if(teste)return;on=x[0].isIntersecting;A.forEach(function(a){if(a.playState!=='finished')on?a.play():a.pause()})},{threshold:.05}).observe(C)});
})();
