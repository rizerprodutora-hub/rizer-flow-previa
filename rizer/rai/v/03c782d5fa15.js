// Apresentação de marca desenhada quadro a quadro: traço, forma, volume, cor e uso. A mesma conta serve para a página e para o vídeo (marca-video.cjs).
window.MARCA=(function(){
var TR='M25.3042 69.1743V389.426L45.2307 429.692L67.3668 389.426V215.582V131.307L242.425 179.341L184.307 217.596L155.247 236.723L126.188 255.851L292.897 394.942L206.655 255.851L293.448 169.33L0 0Z',F=new Path2D(TR);
var PT=[[0,0],[293.4,169.3],[206.7,255.9],[292.9,394.9],[126.2,255.9],[242.4,179.3],[67.4,131.3],[67.4,389.4],[45.2,429.7],[25.3,389.4],[25.3,69.2]],SG=[],T=0;
PT.forEach(function(p,i){var q=PT[(i+1)%PT.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);SG.push([T,l,p,q]);T+=l});
var CO=[['preto','#0b0b0d','#eceef3'],['laranja','#e2571f','#190a07'],['verde','#0f3b2c','#c9f26a'],['vinho','#4a0f24','#ffbece'],['claro','#e9e5da','#17181d']],DUR=14,FASE=[0,3.5,4.9,6.5,10],NOME=['Traço','Forma','Volume','Cor','Uso'];
function cl(x){return x<0?0:x>1?1:x}function io(x){x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}function out(x){return 1-Math.pow(1-cl(x),4)}function mix(a,b,k){return a+(b-a)*k}
function ponto(d){for(var i=0;i<SG.length;i++){var s=SG[i];if(d<=s[0]+s[1]||i===SG.length-1){var k=cl((d-s[0])/s[1]);return[mix(s[2][0],s[3][0],k),mix(s[2][1],s[3][1],k),(s[3][0]-s[2][0])/s[1],(s[3][1]-s[2][1])/s[1]]}}}
function caneta(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,0);c.lineTo(5,15);c.lineTo(8.4,8.4);c.lineTo(15,5);c.closePath();c.fillStyle='#fff';c.strokeStyle='#0b0b0d';c.lineWidth=1.6;c.fill();c.stroke();c.restore()}
function metal(c){var g=c.createLinearGradient(27,0,221,443);[[0,'#D0D5E0'],[.195,'#F2F1F6'],[.585,'#D7D6DB'],[.78,'#9497A4'],[1,'#909197']].forEach(function(x){g.addColorStop(x[0],x[1])});return g}
function brilho(c,k){c.save();c.clip(F);var x=mix(-260,520,k),g=c.createLinearGradient(x,0,x+150,60);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-20,-20,340,470);c.restore()}
function lado(c,n){for(var i=n;i>0;i-=.6){c.save();c.translate(i,i*.42);c.fillStyle=i>n*.55?'#1f2024':'#4a4c53';c.fill(F);c.restore()}}
function desenha(cv,t,im,op){op=op||{};var c=cv.getContext('2d'),W=cv.width,H=cv.height,u=Math.min(W,H)/1000,b=op.texto?H*.05:0;t=((t%DUR)+DUR)%DUR;
 var s=Math.min(W*.5/293,H*.56/430),ox=(W-293.4*s)/2,oy=(H-429.7*s)/2-b;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#0b0b0d';c.fillRect(0,0,W,H);
 var ncor=-1,cor='#eceef3',po=0;
 if(t>=6.5){ncor=Math.min(4,Math.floor((t-6.5)/.8)+1);var pk=t>=10?null:cl((t-6.5-(ncor-1)*.8)/.5),ant=CO[ncor-1],at=CO[ncor];if(ncor===4&&t>=9.7)pk=1;
  if(t<10){c.fillStyle=ant[1];c.fillRect(0,0,W,H);var e=io(pk),L=(W+H*.5)*e;c.beginPath();c.moveTo(0,0);c.lineTo(L,0);c.lineTo(L-H*.5,H);c.lineTo(0,H);c.closePath();c.fillStyle=at[1];c.fill();cor=e>.5?at[2]:ant[2];po=Math.sin(Math.PI*cl(pk))*.07}}
 if(t<5.2){var g=out(t/.9)*(1-cl((t-4.3)/.8));c.strokeStyle='rgba(255,255,255,'+.055*g+')';c.lineWidth=1*u;var q=W/12;c.beginPath();for(var x=W/2%q;x<W;x+=q){c.moveTo(x,0);c.lineTo(x,H)}for(var y=H/2%q;y<H;y+=q){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();
  c.strokeStyle='rgba(255,255,255,'+.17*g+')';c.setLineDash([7*u,7*u]);c.beginPath();[0,25.3,67.4,293.4].forEach(function(v,i){var k=out((t-.2-i*.12)/.9),x=ox+v*s,m=H/2;c.moveTo(x,m-m*k);c.lineTo(x,m+m*k)});[0,131.3,255.9,429.7].forEach(function(v,i){var k=out((t-.35-i*.12)/.9),y=oy+v*s,m=W/2;c.moveTo(m-m*k,y);c.lineTo(m+m*k,y)});c.stroke();c.setLineDash([])}
 if(t>=10)return uso(c,W,H,t-10,im,u,op);
 c.save();c.translate(ox+146.7*s,oy+214.8*s);c.scale(s*(1+po),s*(1+po));c.translate(-146.7,-214.8);
 if(t>=6.5){var sai=1-cl((t-6.5)/.25);c.fillStyle=cor;c.fill(F);if(sai>0){c.globalAlpha=sai;lado(c,16*sai);c.fillStyle=metal(c);c.fill(F);c.globalAlpha=1}}
 else if(t>=4.9){var k=out((t-4.9)/.7);lado(c,16*k);c.fillStyle='#eceef3';c.fill(F);c.globalAlpha=k;c.fillStyle=metal(c);c.fill(F);c.globalAlpha=1;brilho(c,io((t-5.25)/1.05))}
 else{var p=io((t-.8)/2.5),f=io((t-3.5)/.95);if(f>0){c.save();c.beginPath();c.rect(-10,440-460*f,320,460*f+10);c.clip();c.fillStyle='#eceef3';c.fill(F);c.restore()}
  c.lineJoin='miter';c.lineWidth=2.6*u/s;c.strokeStyle='#fff';c.globalAlpha=1-cl((f-.7)/.3);if(p>0){c.setLineDash([T*p,T*2]);c.beginPath();PT.forEach(function(v,i){i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])});c.closePath();c.stroke();c.setLineDash([])}
  var z=11*u/s;SG.forEach(function(a){var v=cl((p*T-a[0]+8)/40);if(p>0&&v>0){var n=z*(1+.9*Math.sin(Math.PI*v));c.fillStyle='#0b0b0d';c.strokeStyle='#ff8248';c.lineWidth=2.4*u/s;c.fillRect(a[2][0]-n/2,a[2][1]-n/2,n,n);c.strokeRect(a[2][0]-n/2,a[2][1]-n/2,n,n)}});c.globalAlpha=1;
  if(p>0&&p<1){var h=ponto(p*T);c.strokeStyle='#ff8248';c.lineWidth=1.6*u/s;c.beginPath();c.moveTo(h[0]-h[2]*34,h[1]-h[3]*34);c.lineTo(h[0]+h[2]*34,h[1]+h[3]*34);c.stroke();c.fillStyle='#ff8248';[-34,34].forEach(function(d){c.beginPath();c.arc(h[0]+h[2]*d,h[1]+h[3]*d,4.5*u/s,0,7);c.fill()});caneta(c,h[0],h[1],2.1*u/s)}}
 c.restore();rotulo(c,W,H,t,u,op,t>=6.5?cor:'#eceef3')}
function uso(c,W,H,t,im,u,op){var fu=['#17181c','#2b1108','#0a1f18','#240811','#cfcac0'],seq=[4,2,3,1,0],i=Math.min(4,Math.floor(t/.8)),a=seq[i],an=seq[Math.max(0,i-1)],k=i?cl((t-i*.8)/.3):1,I=im&&im[CO[a][0]],J=im&&im[CO[an][0]];
 c.fillStyle=CO[4][1];c.fillRect(0,0,W,H);c.globalAlpha=out(t/.5);c.fillStyle=fu[an];c.fillRect(0,0,W,H);c.globalAlpha=k*out(t/.5);c.fillStyle=fu[a];c.fillRect(0,0,W,H);c.globalAlpha=1;
 var hw=1200,hh=779,w=Math.min(W*.94,H*.74*hw/hh)*(1+.05*t/4),h=w*hh/hw,x=(W-w)/2,y=(H-h)/2-(op.texto?H*.05:0)+mix(H*.5,0,out(t/.75));
 var g=c.createRadialGradient(W/2,y+h*.98,0,W/2,y+h*.98,w*.55);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.save();c.translate(0,(y+h*.98)*.9);c.scale(1,.1);c.fillStyle=g;c.fillRect(0,-H*6,W,H*20);c.restore();
 if(J&&J.width&&k<1)c.drawImage(J,x,y,w,h);if(I&&I.width){c.globalAlpha=k;c.drawImage(I,x,y,w,h);c.globalAlpha=1}rotulo(c,W,H,t+10,u,op,a===4?'#17181d':'#eceef3')}
function rotulo(c,W,H,t,u,op,cor){if(!op.texto)return;var i=0;FASE.forEach(function(f,j){if(t>=f)i=j});var k=out((t-FASE[i])/.5),z=92*u;c.save();c.beginPath();c.rect(0,H*.86-z*1.05,W,z*1.35);c.clip();c.font='700 '+z+'px '+op.fonte;c.textAlign='center';c.fillStyle=cor;try{c.letterSpacing=-.05*z+'px'}catch(e){}c.fillText(NOME[i],W/2,H*.86+z*1.3*(1-k));c.restore()}
// quatro jeitos de o logo entrar em cena
function jeito(cv,n,t){var c=cv.getContext('2d'),W=cv.width,H=cv.height,s=Math.min(W*.56/293,H*.62/430);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.translate(W/2,H/2);c.scale(s,s);t=t%3.6;var sai=1-cl((t-3.2)/.35);c.globalAlpha=sai;
 if(n===0){c.translate(-146.7,-214.8);var p=io(t/1.7);c.strokeStyle='#fff';c.lineWidth=5;c.setLineDash([T*p,T*2]);c.stroke(F);c.setLineDash([]);c.globalAlpha=sai*cl((t-1.5)/.5);c.fillStyle='#eceef3';c.fill(F)}
 if(n===1){c.translate(-146.7,-214.8);[[[-20,-20,87.4,470],0,-420],[[67.37,-20,250,237.6],420,-40],[[67.37,217.6,250,220],320,360]].forEach(function(q,i){var k=out((t-i*.16)/.85),r=q[0];c.save();c.translate(q[1]*(1-k),q[2]*(1-k));c.globalAlpha=sai*cl(k*1.6);c.beginPath();c.rect(r[0],r[1],r[2],r[3]);c.clip();c.fillStyle='#eceef3';c.fill(F);c.restore()})}
 if(n===2){var a=t<1.1?mix(-Math.PI*.5,.42,io(t/1.1)):.42*Math.cos((t-1.1)*2.1)*Math.exp(-(t-1.1)*.7),x=Math.cos(a),e=Math.sin(a)*22;for(var i=0;i<=12;i++){c.save();c.translate(e*(i/12-1),0);c.scale(Math.abs(x)<.02?.02:x,1);c.translate(-146.7,-214.8);c.fillStyle=i===12?metal(c):'#4a4c53';c.fill(F);c.restore()}}
 if(n===3){c.translate(-146.7,-214.8);var l=t<.12?0:t<.2?.8:t<.34?.1:t<.42?1:t<.55?.25:1;c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=2.5;c.stroke(F);c.globalAlpha=sai*l;c.shadowColor='rgba(255,130,72,.95)';c.shadowBlur=46*s*l;c.fillStyle='#fff3ec';c.fill(F);c.shadowBlur=0;brilho(c,io((t-1)/1.1))}
 c.globalAlpha=1}
return{desenha:desenha,jeito:jeito,FASE:FASE,NOME:NOME,DUR:DUR,CO:CO}})();
