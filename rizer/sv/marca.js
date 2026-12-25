// Página de identidade visual: cenas que andam com a rolagem.
(function(){
var P=document.querySelector('.sv-p');if(!P)return;
var $=function(s){return P.querySelector(s)},$$=function(s){return[].slice.call(P.querySelectorAll(s))},rm=matchMedia('(prefers-reduced-motion: reduce)').matches,M=window.MARCA,H=document.documentElement;
H.classList.add('sv-js');if(!rm&&M)H.classList.add('sv-vivo');
var ob=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ob.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.sv-s').forEach(function(e){ob.observe(e)});
if(!M)return;
function cl(x){return x<0?0:x>1?1:x}function fx(p,a,b){return cl((p-a)/(b-a))}function io(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function mix(a,b,k){return a+(b-a)*k}
var js=$$('.jt canvas'),cv=$('.nasce canvas'),OP={texto:1,fonte:'Archivo'};
function tam(){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,innerWidth>900?1.5:2);cv.width=Math.max(2,Math.round(r.width*d));cv.height=Math.max(2,Math.round(r.height*d))}
// filme da marca: cada cena sai de dentro da anterior; roda sozinho enquanto está na tela
(function(){var sc=$('.filme'),q=function(x){return[].slice.call(sc.querySelectorAll(x))},P=['.f0','.f1','.f2','.f3','.f4'].map(function(x){return q(x)[0]}),D=P.map(function(p){return p.querySelector('div')}),tr=q('.ft path'),me=q('.ft img')[0],lb=q('.fp p'),pr=q('.f1 i')[0],Aa=q('strong')[0],em=q('em span'),al=q('u')[0],fo=q('.fo'),li=q('li'),bt=q('button')[0],T0=[0,3,5,7.8,10.6,15.4],DUR=18.2,t=0,u=0,on=false,par=false,id=0;
function back(x){x=cl(x);var c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
function out(x){return 1-Math.pow(1-cl(x),4)}
function rec(i,l,y,r,b,z){P[i].style.clipPath='inset('+y+'% '+(100-r)+'% '+(100-b)+'% '+l+'%)';D[i].style.transform='translate3d('+((l+r)/2-50)+'%,'+((y+b)/2-50)+'%,0) scale('+z+')'}
function vis(e,v){e.style.visibility=v?'visible':'hidden'}
function film(t){
// logo traçada e preenchida
tr.forEach(function(e,i){e.style.strokeDashoffset=1-io(fx(t,.1+i*.13,1.15+i*.13));e.style.opacity=1-fx(t,1.9,2.4)});
var m=io(fx(t,1.25,2.3));me.style.clipPath='inset(0 '+(100-m*100)+'% 0 0)';
// a logo recua e vira uma das quatro versões
var a=io(fx(t,3,3.8)),a1=io(fx(t,3.1,3.9)),a2=io(fx(t,3.25,4.05)),a3=io(fx(t,3.4,4.2)),b=io(fx(t,5,5.85)),W=[1,1,1];
if(t>5.8&&t<8.6)W=[0,1,2].map(function(i){var k=fx(t,5.85+i*.6,6.2+i*.6)*(1-(i<2?fx(t,6.45+i*.6,6.8+i*.6):0));return 1+1.1*io(k)});
var S=W[0]+W[1]+W[2],x1=100*W[0]/S,x2=100*(W[0]+W[1])/S,f=io(fx(t,7.8,8.5)),dz=1+.05*fx(t,3.8,5);
rec(0,0,0,mix(mix(100,50,a),x1,b),mix(mix(100,50,a),100,b),mix(1.06-.06*out(t/3),.5*dz,a));
rec(1,mix(mix(100,50,a1),x1,b),0,mix(100,x2,b),mix(50,100,b),.5*dz);
rec(2,mix(mix(50,x2,b),0,f),mix(mix(100,50,a2),0,b),100,100,.62*dz);
rec(3,0,50,50*a3,100,.5*dz);
vis(P[1],a1>0&&t<8.6);vis(P[2],a2>0&&t<11.4);vis(P[3],a3>0&&t<6);vis(P[0],t<8.6);
D.forEach(function(e,i){if(i<4)e.style.opacity=1-fx(t,5,5.4)});pr.style.opacity=b;
lb.forEach(function(e,i){var k=out(fx(t,5.55+i*.12,6.2+i*.12))*(1-fx(t,7.8,8.05));e.style.opacity=k;e.style.transform='translate3d('+(i?[0,x1,x2][i]:0)+'cqw,'+(1-k)*40+'px,0)'});
// o azul toma a tela e vira letra
var g=t-8.1;Aa.style.opacity=g>0?1:0;Aa.style.transform='translate3d('+mix(70,0,out(g/1.1))+'cqw,0,0) translate3d('+-g*1.6+'cqw,0,0)';Aa.style.fontWeight=Math.round(mix(300,800,io(fx(t,8.5,9.7))));
em.forEach(function(e,i){e.style.transform='translateY('+115*(1-out((g-.35-i*.13)/.7))+'%)'});al.style.opacity=fx(t,8.5,9);al.style.transform='translate3d('+-g*7+'cqw,0,0)';
// aplicações: a cor varre a tela e a peça entra
fo.forEach(function(e,i){var c=t-10.6-i*1.2,k=io(c/.55),v=c>0&&c<2.4&&t<16.2;vis(e,v);if(!v)return;var L=k*135;e.style.clipPath=k>=1?'none':i%2?'polygon(100% 0,'+(100-L)+'% 0,'+(135-L)+'% 100%,100% 100%)':'polygon(0 0,'+L+'% 0,'+(L-35)+'% 100%,0 100%)';
var z=back((c-.12)/.75),s=i%2?1:-1;e.children[1].style.transform='translate(-50%,-50%) translate3d('+s*(1-z)*34+'cqw,'+(1-z)*10+'cqh,0) rotate('+(s*14*(1-z)+s*c*1.6)+'deg) scale('+(.8+.2*z+c*.025)+')';
e.children[0].style.transform='translate3d('+(-s*mix(30,0,out(c/.8))-s*c*2)+'cqw,0,0)';if(!i)e.children[1].style.filter=c<.55?'brightness(.45)':c<.63?'brightness(1.1)':c<.72?'brightness(.55)':'none'});
// fecha com a logo inteira
var n=io(fx(t,15.4,16)),o=fx(t,17.7,18.15);vis(P[4],n>0);if(n>0){P[4].style.clipPath=n>=1?'none':'inset('+(50-50*n)+'% 0)';D[4].style.transform='scale('+(mix(1.5,1,out((t-15.4)/1.1))+.02*fx(t,16.4,18.2))+')';D[4].style.opacity=1-o}
li.forEach(function(e,i){e.style.setProperty('--k',fx(t,T0[i],T0[i+1]).toFixed(3));e.classList.toggle('on',t>=T0[i]&&(t<T0[i+1]||t>=15.4))})}
function roda(h){id=0;if(!on||par)return;if(u)t=(t+Math.min(.05,(h-u)/1000))%DUR;u=h;film(t);id=requestAnimationFrame(roda)}
function liga(){u=0;if(on&&!par&&!id)id=requestAnimationFrame(roda)}
window.__filme=function(x){par=true;t=x;film(x)};
if(rm){film(4.7);bt.hidden=true;li.forEach(function(e){e.style.setProperty('--k',1);e.classList.add('on')});return}
var pre=new IntersectionObserver(function(x){if(!x[0].isIntersecting)return;pre.disconnect();q('.fl img').forEach(function(e){e.loading='eager';if(e.decode)e.decode().catch(function(){})})},{rootMargin:'200% 0px'});pre.observe(sc);
film(0);bt.addEventListener('click',function(){par=!par;bt.setAttribute('aria-pressed',par);bt.setAttribute('aria-label',par?'Continuar animação':'Pausar animação');liga()});
new IntersectionObserver(function(x){on=x[0].isIntersecting;liga()},{threshold:.35}).observe(q('.fl')[0])})();
// a marca no ar: site sendo usado, Instagram sendo montado, slides, posts e capa trocando, sem parar enquanto está na tela
(function(){var sc=$('.mk'),q=function(x){return[].slice.call(sc.querySelectorAll(x))},ki=q('.kt img'),kc=q('.kc')[0],kq=q('.kt q')[0],url=q('.k-site s')[0],U='rizeroficial.com',ap=q('.k-ap>div>i'),po=q('.k-po>div>div')[0],fb=q('.k-fb>div>i'),fv=q('.k-fb>div>span')[0],ff=q('.ig-f')[0],fg=q('.ig-f>div')[0],ti=q('.ig-f i'),de=q('.ig-d i'),z=q('.ig-z')[0],he=q('.ig-h')[0],on=false,id=0,u=0,t=0;
function out(x){return 1-Math.pow(1-cl(x),4)}
function troca(l,t,d,f){var n=l.length,c=Math.floor(t/d),k=io(cl((t-c*d)/.8));l.forEach(function(e,i){f(e,i===c%n?(c?k:1):i===(c+n-1)%n&&c&&k<1?-k:2,i)})}
function vida(t){
// site: digita o endereço, clica e o formulário anda
var s=t%9,A=[54.7,79.3],B=[54.7,78.7],k1=io(fx(s,1.1,2.1)),k2=io(fx(s,3.5,4.2)),cx=mix(88,A[0],k1)+Math.sin(k2*Math.PI)*8,cy=mix(108,A[1],k1)-Math.sin(k2*Math.PI)*16,c1=fx(s,2.3,2.7),c2=fx(s,4.5,4.9),kk=c2>0?c2:c1;
url.textContent=U.slice(0,Math.ceil(U.length*fx(s,.1,1.1)));
[1,fx(s,2.5,2.9),fx(s,4.7,5.1)].forEach(function(o,i){ki[i].style.opacity=i?o*(1-fx(s,8.4,8.9)):1});
kc.style.transform='translate3d('+cx+'cqw,'+cy+'cqh,0) scale('+(1-.25*Math.sin(Math.PI*kk))+')';kc.style.opacity=1-fx(s,5.6,6);
kq.style.transform='translate3d('+A[0]+'cqw,'+A[1]+'cqh,0) scale('+kk*2.2+')';kq.style.opacity=kk>0&&kk<1?1-kk:0;
// apresentação: um slide empurra o outro
troca(ap,t,2.3,function(e,k){e.style.visibility=k===2?'hidden':'visible';if(k!==2)e.style.transform='translate3d('+(k<0?30*k:100*(1-k))+'%,0,0)';e.style.zIndex=k<0?1:2});
// posts: a fila corre
var c=Math.floor(t/1.5),w=c+io(cl((t-c*1.5)/.85));po.style.transform='translate3d('+-(w%5)*10+'%,0,0)';
// Facebook: a capa muda inteira
troca(fb,t+1.1,2.6,function(e,k){e.style.visibility=k===2?'hidden':'visible';e.style.zIndex=k<0?1:2;if(k!==2){var L=k*135;e.style.clipPath=k<0||k>=1?'none':'polygon(0 0,'+L+'% 0,'+(L-35)+'% 100%,0 100%)'}});
fv.style.transform='rotate('+Math.sin(t*1.2)*7+'deg) scale('+(1+.05*Math.sin(t*2.4))+')';
// Instagram: monta a grade, rola, abre um post, curte e volta
var g=t%12,fim=1-fx(g,11.4,11.9);ti.forEach(function(e,i){var r=Math.floor(i/3),a=.25+i*.12;if(r>2)a=1.6+(i-9)*.12;var k=out((g-a)/.6)*fim;e.style.opacity=k;e.style.transform='scale('+(.55+.45*k)+')'});
de.forEach(function(e,i){var k=Math.sin(Math.PI*cl((g-1.6-i*.18)/.6));e.style.transform='translateY('+-9*k+'px)'});
var H=Math.max(0,fg.offsetHeight-ff.clientHeight);fg.style.transform='translate3d(0,'+-H*(io(fx(g,2.6,4.6))-io(fx(g,9.4,10.8)))+'px,0)';
var o=io(fx(g,5.2,5.9))*(1-io(fx(g,8.5,9.1)));z.style.visibility=o>0?'visible':'hidden';z.style.clipPath='inset('+68*(1-o)+'% '+2*(1-o)+'% '+8*(1-o)+'% '+66*(1-o)+'%)';
var h=fx(g,6.5,7);he.style.opacity=h>0?1-fx(g,7.6,7.9):0;he.style.transform='translate(-50%,-50%) scale('+(h<.6?mix(.2,1.25,out(h/.6)):mix(1.25,1,(h-.6)/.4))+')'}
function roda(h){id=0;if(!on)return;if(u)t+=Math.min(.05,(h-u)/1000);u=h;vida(t);id=requestAnimationFrame(roda)}
window.__vida=function(x){on=false;t=x;vida(x)};
if(rm){vida(8);url.textContent=U;return}
vida(0);new IntersectionObserver(function(x){on=x[0].isIntersecting;u=0;if(on&&!id)id=requestAnimationFrame(roda)},{threshold:.08}).observe(sc)})();
// criar juntos: o nome que a pessoa escreve aparece nas peças
(function(){var cr=$('.cr'),inp=$('#cr-n'),bt=$('#cr-b'),b=$$('.cr-p b'),PAL=[['#0b0b0d','#eceef3','#eceef3','#0b0b0d'],['#0f3b2c','#c9f26a','#c9f26a','#0f3b2c'],['#002bff','#ffffff','#e9ebff','#002bff'],['#4a0f24','#ffbece','#ffbece','#4a0f24'],['#e2571f','#190a07','#f6e7da','#e2571f']],n=0,tm=0;
function nome(){var v=inp.value.replace(/[^\p{L}\p{N} .&'-]/gu,'').trim(),t=v||'Sua marca',i=t.charAt(0).toUpperCase();b.forEach(function(e,k){e.textContent=k===2||k===3?i:t});cr.style.setProperty('--z',Math.min(1,8/Math.max(6,t.length)).toFixed(3));bt.dataset.waContext='Identidade Visual'+(v?' para '+v:'')}
inp.addEventListener('input',nome);nome();
function pinta(){var p=PAL[n++%PAL.length];['--f','--t','--f2','--t2'].forEach(function(k,i){cr.style.setProperty(k,p[i])})}pinta();
if(!rm)new IntersectionObserver(function(x){clearInterval(tm);if(x[0].isIntersecting)tm=setInterval(pinta,2600)}).observe($('.cr-p'))})();
if(rm){tam();M.desenha(cv,5.9,{},{});js.forEach(function(c,i){M.jeito(c,i,2.6)});return}
// 1. slides de logo x branding
var tr=$('.trilho'),lx=$$('.lx');
function lxb(p){var vw=innerWidth,w=lx[0].offsetWidth,g=lx[1].offsetLeft-lx[0].offsetLeft,q=fx(p,.04,.96)*(lx.length-1),n=Math.floor(q),f=q-n,e=n+mix(f,io(f),.75),x=(vw-w)/2-e*g;tr.style.transform='translate3d('+x+'px,0,0)';
lx.forEach(function(c,i){var d=Math.max(-1,Math.min(1,i-e));c.style.transform='scale('+(1-Math.abs(d)*.09)+') rotate('+d*1.6+'deg)'})}
// 2. espaço em tela cheia
var bx=24;function borda(){var c=$('.per-t'),g=getComputedStyle(c);bx=c.offsetLeft+parseFloat(g.paddingLeft);$('.per-n').style.paddingLeft=bx+'px'}
var tela=$('.tela'),pt=$('.per-t'),pn=$('.per-n'),fio=$('.fio'),rt=$$('.rot span'),im=$$('.tela img');
function per(p){var lg=innerWidth>=860,a=io(fx(p,.03,.17))*(1-io(fx(p,.87,.98))),t=lg?34:38,b=lg?12:14,l=bx;
tela.style.clipPath='inset('+t*(1-a)+'svh '+l*(1-a)+'px '+b*(1-a)+'svh '+l*(1-a)+'px round '+22*(1-a)+'px)';
pt.style.opacity=pn.style.opacity=1-fx(a,0,.45);pt.style.transform='translateY('+-40*a+'px)';
var v1=io(fx(p,.24,.42)),tz=fx(p,.49,.55),v2=io(fx(p,.62,.8)),z='scale('+(1.12-.12*a)+')';
im.forEach(function(e){e.style.transform=z});im[1].style.clipPath='inset(0 '+100*(1-v1)+'% 0 0)';im[2].style.opacity=tz;im[3].style.clipPath='inset(0 '+100*(1-v2)+'% 0 0)';
var v=p<.52?v1:v2;fio.style.left=v*100+'%';fio.style.opacity=v>0&&v<1?1:0;
var s=p<.52?a*(1-fx(v1,.2,.45)):fx(p,.55,.59)*(1-fx(v2,.2,.45)),c=p<.52?fx(v1,.55,.85)*(1-fx(p,.48,.53)):fx(v2,.55,.85)*(p>.87?a:1);
rt[0].style.opacity=s;rt[1].style.opacity=c;rt[0].style.transform='translateY('+(-30*(p<.52?v1:v2))+'px)';rt[1].style.transform='translateY('+30*(1-fx(p<.52?v1:v2,.55,.85))+'px)'}
// 3. a marca nasce, troca de vida e vira muro
var vd=$$('.vd'),mu=$('.muro'),mt=$('.mt'),ms=$$('.mg span'),n1=$('.n1'),n2=$('.n2'),ta=-1,A=.27,B=.84,or=ms.map(function(e,i){return((i*37)%ms.length)/ms.length});
function nas(p){var t=mix(.55,6.4,fx(p,0,A-.02));if(p<A+.05&&Math.abs(t-ta)>.004){ta=t;M.desenha(cv,t,{},OP)}
n1.style.opacity=1-fx(p,A-.05,A-.02);
var q=fx(p,A,B)*vd.length,u=vd.length;
vd.forEach(function(e,i){var k=io(fx(q-i,0,.42)),v=k>0&&!(q-i>1.45&&i<u-1)&&p<.93;e.style.visibility=v?'visible':'hidden';if(v){var L=k*135;e.style.clipPath=k>=1?'none':'polygon(0 0,'+L+'% 0,'+(L-35)+'% 100%,0 100%)'}});
n2.style.opacity=fx(q,.3,.6)*(1-fx(p,B-.01,B+.01));n2.style.color=q>3.2&&q<4.2?'#3a1d15':'#fff';
var m=fx(p,B,.93);mu.style.visibility=m>0?'visible':'hidden';if(m>0){mu.style.background='rgba(11,11,13,'+fx(m,0,.35)+')';ms.forEach(function(e,i){var k=io(fx(m,or[i]*.6,or[i]*.6+.4));e.style.opacity=k;e.style.transform='scale('+(.4+.6*k)+')'});var z=fx(p,.915,.955);mt.style.opacity=z;mt.style.transform='translateY('+26*(1-z)+'px)'}}
// capas dos planos abrindo
var plS=$('.planos');
new IntersectionObserver(function(x,o){if(x[0].isIntersecting){plS.classList.add('ab');o.disconnect()}},{rootMargin:'0px 0px -22% 0px'}).observe($('.plans-grid'));
// 4. a cor vai junto: o conjunto troca conforme atravessa a tela
var me=$('.mes'),K=['preto','verde','vinho','laranja','claro'];
function cor(){var r=me.getBoundingClientRect(),k=cl((innerHeight*.72-r.top)/(innerHeight*.72+r.height*.35)),i=K[Math.min(4,Math.floor(k*5))];if(me.dataset.m!==i)me.dataset.m=i}
var CE=[['.lxb',lxb],['.per',per],['.nasce',nas]].map(function(c){return{e:$(c[0]),f:c[1],v:-1,on:false}}),raf=0;
function passo(){raf=0;var viva=false;CE.forEach(function(c){if(!c.on)return;var r=c.e.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight));if(c.v<0)c.v=p;var d=p-c.v;if(Math.abs(d)>.00004){c.v+=d*.28;viva=true}else c.v=p;c.f(c.v)});cor();if(viva)pede()}
function pede(){if(!raf)raf=requestAnimationFrame(passo)}
var oc=new IntersectionObserver(function(x){x.forEach(function(e){CE.forEach(function(c){if(c.e===e.target){c.on=e.isIntersecting;if(!c.on)c.v=-1}})});pede()},{rootMargin:'20% 0px'});CE.forEach(function(c){oc.observe(c.e)});
function med(){tam();borda();ta=-1;CE.forEach(function(c){c.f(c.v<0?0:c.v)});pede()}
addEventListener('scroll',pede,{passive:true});var lw=innerWidth,lh=innerHeight;addEventListener('resize',function(){if(innerWidth!==lw||Math.abs(innerHeight-lh)>140){lw=innerWidth;lh=innerHeight;med()}else pede()});med();if(document.fonts)document.fonts.ready.then(med);
// fotos abertas antes de a cena chegar, para nao engasgar
var pf=new IntersectionObserver(function(x){x.forEach(function(e){if(!e.isIntersecting)return;pf.unobserve(e.target);[].forEach.call(e.target.querySelectorAll('img'),function(i){i.loading='eager';if(i.decode)i.decode().catch(function(){})})})},{rootMargin:'250% 0px'});$$('.pn').forEach(function(e){pf.observe(e)});
// 5. o logo que se mexe
var vj=false,r2=0,z0=0;function an(n){if(!vj)return;z0=z0||n;js.forEach(function(c,i){M.jeito(c,i,(n-z0)/1000+i*.45)});r2=requestAnimationFrame(an)}
new IntersectionObserver(function(x){vj=x[0].isIntersecting;cancelAnimationFrame(r2);if(vj)r2=requestAnimationFrame(an)}).observe($('.jt'));
})();
