// Abertura de Campanhas: os quadros chegam, os creators entram, e cada um grava três cortes que montam o vídeo.
// Só transform e opacity em animação do navegador.
(function(){
var C=document.querySelector('.cp-cena');if(!C||!C.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return; // parado: o HTML já traz a cena pronta
var H=document.documentElement;H.classList.add('cp-js');
var Q=[].map.call(C.querySelectorAll('.cp-q'),function(q){var a=function(s){return[].slice.call(q.querySelectorAll(s))};return{q:q,t:a('.cp-g i'),m:a('.cp-tr i'),tr:a('.cp-tr')[0],vf:a('.cp-vf')[0],rec:a('.cp-vf b')[0],u:a('.cp-tr u')[0],g:a('.cp-g')[0]}}),
INI=2300,CIC=6900,A=[],on=true,teste=false,out='cubic-bezier(.16,1,.3,1)',io='cubic-bezier(.65,0,.25,1)',
P=['translate3d(0,0,60px) rotateY(-5deg)','translate3d(84%,2%,-150px) rotateY(-24deg)','translate3d(-84%,2%,-150px) rotateY(24deg)'];
// trilha: [ms, propriedades, curva até o próximo]
function tr(e,D,L){var k=L.map(function(l){var o={offset:Math.min(1,l[0]/D)};for(var p in l[1])o[p]=l[1][p];if(l[2])o.easing=l[2];return o});if(k[0].offset)k.unshift(Object.assign({},k[0],{offset:0}));if(k[k.length-1].offset<1)k.push(Object.assign({},k[k.length-1],{offset:1}));var a=e.animate(k,{duration:D,fill:'both'});A.push(a);if(!on)a.pause();return a}
function limpa(){A.forEach(function(a){a.cancel()});A=[]}
function abre(){limpa();Q.forEach(function(s,i){var d=[0,170,320][i];
 tr(s.q,INI,[[d,{transform:P[i]+' translateY(38%) rotateX(38deg) scale(.86)',opacity:0},out],[d+350,{opacity:1}],[d+1250,{transform:P[i],opacity:1}]]);
 s.t.forEach(function(e,j){tr(e,INI,j?[[0,{opacity:0}]]:[[600+d,{transform:'translateY(70%)',opacity:0},out],[700+d,{opacity:1}],[1700+d,{transform:'none',opacity:1}]])});
 [s.tr,s.vf].forEach(function(e){tr(e,INI,[[0,{opacity:0}]])})});
 tr(C,INI,[[0,{opacity:1}]]).onfinish=function(){if(!teste)ciclo(0,true)}}
function ciclo(k,prim){limpa();Q.forEach(function(s,i){var r=(i-k+3)%3;
  // quem passa na frente troca no meio da virada
  tr(s.q,CIC,prim?[[0,{zIndex:3-r}]]:[[0,{zIndex:[2,1,3][r]},'steps(1,end)'],[330,{zIndex:[3,1,2][r]}]]);
  if(r)
  {[s.tr,s.vf].forEach(function(e){tr(e,CIC,!prim&&r===2?[[0,{opacity:1}],[260,{opacity:0}]]:[[0,{opacity:0}]])});
   s.t.forEach(function(e,j){tr(e,CIC,!prim&&r===2?[[0,{opacity:j===2?1:0}],[500,{opacity:j===2?1:0}],[700,{opacity:j?0:1}]]:[[0,{opacity:j?0:1}]])});
   tr(s.q,CIC,prim?[[0,{transform:P[r]}]]:r===2?[[0,{transform:P[0]},io],[950,{transform:P[2]}]]:[[0,{transform:P[2]},'ease-in'],[430,{transform:'translate3d(0,2%,-330px) rotateY(0deg)'},'ease-out'],[950,{transform:P[1]}]]);return}
  // no centro: três cortes, cada um vira um pedaço da linha do vídeo; depois a linha toca inteira
  tr(s.q,CIC,prim?[[0,{transform:P[0]},'ease-in-out'],[CIC*.55,{transform:P[0]+' rotateY(8deg)'},'ease-in-out'],[CIC,{transform:P[0]}]]:[[0,{transform:P[1]},io],[950,{transform:P[0]},'ease-in-out'],[CIC*.6,{transform:P[0]+' rotateY(8deg)'},'ease-in-out'],[CIC,{transform:P[0]}]]);
  tr(s.vf,CIC,[[500,{opacity:0}],[850,{opacity:1}]]);tr(s.rec,CIC,[[4950,{opacity:1}],[5050,{opacity:0}]]);
  tr(s.tr,CIC,[[450,{opacity:0,transform:'translateZ(46px) translateY(60%)'},out],[1150,{opacity:1,transform:'translateZ(46px)'}]]);
  var ini=[0,2150,3650],fim=[2150,3650,5150],rep=[5200,5700,6200,CIC];
  s.t.forEach(function(e,j){var L=[];
   if(j)L.push([0,{opacity:0,transform:'translateY(9%)'}],[ini[j]-1,{opacity:0,transform:'translateY(9%)'},out],[ini[j]+140,{opacity:1}],[ini[j]+650,{opacity:1,transform:'none'}]);else L.push([0,{opacity:1,transform:'none'}]);
   L.push([fim[j]-1,{opacity:1,transform:'none'}],[fim[j]+130,{opacity:0,transform:'none'}]);
   if(j<2)L.push([rep[j]-1,{opacity:0,transform:'none'}],[rep[j]+60,{opacity:1,transform:'none'}],[rep[j+1],{opacity:1,transform:'none'}],[rep[j+1]+60,{opacity:0,transform:'none'}]);
   else{L.push([rep[2]-1,{opacity:0,transform:'none'}],[rep[2]+60,{opacity:1,transform:'none'}])}
   tr(e,CIC,L)});
  s.m.forEach(function(e,j){var a=[1450,2850,4350][j],x=(1-j)*104;tr(e,CIC,[[a,{opacity:0,transform:'translate('+x+'%,-190%) scale(2.3)'},io],[a+160,{opacity:1}],[a+720,{opacity:1,transform:'none'}]])});
  tr(s.u,CIC,[[5080,{opacity:0,transform:'none'}],[5200,{opacity:1,transform:'none'},'linear'],[6700,{opacity:1,transform:'translateX(100%)'}],[6850,{opacity:0,transform:'translateX(100%)'}]])});
 tr(C,CIC,[[0,{opacity:1}]]).onfinish=function(){if(!teste)ciclo((k+1)%3)}}
window.__cena=function(t){teste=true;on=false;var ms=t*1000;if(ms<INI)abre();else{ms-=INI;var n=Math.floor(ms/CIC);ciclo(n%3,!n);ms%=CIC}A.forEach(function(a){a.pause();a.currentTime=ms})};
Promise.all([].map.call(C.querySelectorAll('img'),function(g){return g.decode?g.decode().catch(function(){}):0})).then(function(){H.classList.add('cp-on');if(teste)return;abre();
 new IntersectionObserver(function(x){if(teste)return;on=x[0].isIntersecting;A.forEach(function(a){if(a.playState!=='finished')on?a.play():a.pause()})},{threshold:.05}).observe(C)});
})();
