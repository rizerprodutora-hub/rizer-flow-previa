(function(){
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],D=DADOS,calmo=matchMedia('(prefers-reduced-motion:reduce)');
const ic=(d,w=2.2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={vai:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),volta:ic('<path d="M19 12H5M11 6l-6 6 6 6"/>'),ok:ic('<path d="M5 12.5l4.2 4.2L19 7"/>',2.8),lados:ic('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'),rep:ic('<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>'),som:ic('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),mudo:ic('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>'),
 wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7a11.4 11.4 0 0 1-4.4-3.9c-.3-.5-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* escolhas da pessoa */
const E={situacao:'',nome:'',estilo:'direto',olha:'',motion:'traco',pacote:'',nivel:'premium',soma:false,logo:null,escolheu:false};
const est=id=>D.estilos.find(e=>e.id===id);
const tons=e=>({cena:e.cena,q:k=>pal(e,k)});
/* a logo enviada vira uma "marca" com as cores dela */
const daPessoa=L=>{const cs=L.cores,l=cs.map(LUM),escuras=l.every(v=>v<.32),claras=l.every(v=>v>.8);const viva=cs.map(c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return[Math.max(...v)-Math.min(...v),c]}).sort((a,b)=>b[0]-a[0])[0],ac=viva[0]>50&&LUM(viva[1])<.86?viva[1]:'#0b0b0c',tinta=LUM(ac)>.55?'#0b0b0c':'#ffffff';
 const P=(bg,m)=>({bg,p:m||'#0b0b0c',s:m||'#0b0b0c',t:m||'#0b0b0c',b:bg,mono:m?1:0,claro:h=>cs.length>1&&LUM(h)>.9});const q=k=>k==='c'?(claras?P('#101113'):P('#ffffff')):k==='e'?(l.some(v=>v<.32)?P('#101113','#ffffff'):P('#101113')):P(ac,tinta);
 return{A:{principal:L.arte,simbolo:L.arte},t:{q,cena:{camisa:'c',bone:'m',estudio:'#c9ccd2',sacola:'c',parede:'#b9bcc2',placa:'c'}},mono:(i,b)=>({...P(b,i)})}};
const atual=()=>{if(E.olha==='minha'&&E.logo){const m=daPessoa(E.logo);return{...m,nome:'Minha logo',k:'minha'+E.logo.url}}const e=est(E.estilo);return{A:marca(e.id,E.nome),t:tons(e),mono:(i,b)=>mono(e.id,i,b),nome:e.nome,k:e.id+'|'+E.nome}};

/* comparador: arrasta, usa o teclado e dá zoom */
function comparador(el,{ras,arte,P,caixa,prop,foco,bgr}){el.style.setProperty('--p',prop);el.innerHTML=`<div class="qd" style="aspect-ratio:${prop}"><div class="cam vet" style="background:${P.bg}">${svg(arte,P)}</div><div class="cam ras" style="background:${bgr}"><img src="${ras}" alt="" draggable="false"></div><span class="et a">Antes</span><span class="et d">Depois</span><div class="fio"><span class="pega">${I.lados}</span></div><input type="range" min="0" max="100" value="50" step="1" aria-label="Arraste para comparar antes e depois"></div><div class="zm"><span>Zoom</span>${[1,6,20].map(z=>`<button data-z="${z}" aria-pressed="${z===1}">${z}x</button>`).join('')}</div>`;
 const s=$('.vet svg',el),im=$('.ras img',el),q=$('.qd',el),r=$('input',el);s.setAttribute('preserveAspectRatio','none');let z=1,an;im.style.transformOrigin=foco[0]*100+'% '+foco[1]*100+'%';
 const por=()=>{const w=caixa[2]/z,h=caixa[3]/z;s.setAttribute('viewBox',`${caixa[0]+foco[0]*(caixa[2]-w)} ${caixa[1]+foco[1]*(caixa[3]-h)} ${w} ${h}`);im.style.transform=`scale(${z})`};por();
 const x=v=>el.style.setProperty('--x',v+'%');r.oninput=()=>x(r.value);const mexe=e=>{const b=q.getBoundingClientRect();r.value=Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100));x(r.value)};let seg=0;r.onpointerdown=e=>{seg=1;mexe(e)};r.onpointermove=e=>{if(seg)mexe(e)};r.onpointerup=r.onpointercancel=()=>seg=0;
 $$('[data-z]',el).forEach(b=>b.onclick=()=>{$$('[data-z]',el).forEach(o=>o.setAttribute('aria-pressed',o===b));const a=z,f=+b.dataset.z,t0=performance.now();cancelAnimationFrame(an);if(calmo.matches){z=f;return por()}(function q(n){const t=Math.min(1,Math.max(0,(n-t0)/900)),k=1-Math.pow(1-t,3);z=a*Math.pow(f/a,k);por();if(t<1)an=requestAnimationFrame(q)})(t0)});
 /* mostra sozinho que dá para arrastar */if(!calmo.matches){const t0=performance.now();let toc=0;r.addEventListener('pointerdown',()=>toc=1,{once:true});r.addEventListener('keydown',()=>toc=1,{once:true});(function q(n){if(toc)return;const t=(n-t0)/1000-.7;if(t<0)return requestAnimationFrame(q);if(t>2.2){r.value=50;return x(50)}const v=50+Math.sin(t/2.2*Math.PI*2)*24;r.value=v;x(v);requestAnimationFrame(q)})(t0)}}
/* a mesma logo salva pequena e com muita compressão, como chega do WhatsApp */
function ruim(A,P,larg,q=.28,m=.12){const b=A.box,M=m*Math.max(b[2],b[3]),W=b[2]+2*M,H=b[3]+2*M,c=document.createElement('canvas');c.width=larg;c.height=Math.round(larg*H/W);const x=c.getContext('2d');x.fillStyle=P.bg;x.fillRect(0,0,c.width,c.height);pinta(x,A,P,M/W*c.width,M/H*c.height,b[2]/W*c.width,b[3]/H*c.height);return{url:c.toDataURL('image/jpeg',q),caixa:[b[0]-M,b[1]-M,W,H],prop:W/H}}
{const e=est('carimbo'),A=marca('carimbo').principal,P=pal(e,'m'),r=ruim(A,P,124);comparador($('#comp1'),{ras:r.url,arte:A,P,caixa:r.caixa,prop:r.prop,foco:[.392,.215],bgr:P.bg})}

/* passos */
const PASSOS=()=>['antes','situacao',...(E.situacao==='nao'?[]:['sua']),'nome','estilo','variacoes','aplicacoes','motion','valores','pedido'];
let tela='antes',toque;
const ROT={antes:()=>'Quero a minha assim',situacao:()=>'Escolha uma opção',sua:()=>E.logo?'Usar a minha logo':'Pular e ver o exemplo',nome:()=>E.nome?'Ver os estilos':'Ver com o exemplo',estilo:()=>E.escolheu?'Quero o '+est(E.estilo).nome:'Escolha um estilo',variacoes:()=>'Ver nos produtos',aplicacoes:()=>'Ver em movimento',motion:()=>'Ver os valores',valores:()=>E.pacote?'Pedir este':'Escolha um pacote',pedido:()=>''};
const TRAVA={situacao:()=>!E.situacao,estilo:()=>!E.escolheu,valores:()=>!E.pacote};
function rodape(){$('#ir span').textContent=ROT[tela]();$('#ir').disabled=!!(TRAVA[tela]&&TRAVA[tela]());$('#volta').hidden=tela==='antes'}
/* o fundo vivo pega as cores do estilo (ou da logo) escolhido; sem escolha usa o quente da marca de exemplo; estilo preto e branco fica prata */
function clima(){const viva=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return Math.max(...v)-Math.min(...v)},minha=E.olha==='minha'&&E.logo,e=est(E.estilo);let c=[];if(minha)c=E.logo.cores.slice();else if(E.escolheu)c=[e.m,e.e].flatMap(p=>Object.values(p));else c=['#c8401f','#e2862f'];c=[...new Set(c.filter(k=>/^#[0-9a-f]{6}$/i.test(k)&&viva(k)>60))];const f=document.querySelector('.fundo').style;['--v1','--v2'].forEach((n,i)=>c.length?f.setProperty(n,c[i]||c[0]):f.removeProperty(n))}
function mostra(id,foco=true){const P=PASSOS();if(!P.includes(id))id=P[0];if(toque){toque.para();toque=null}pausaSom();tela=id;document.body.dataset.tela=id;$$('.tela').forEach(t=>t.hidden=t.id!=='t-'+id);const n=P.indexOf(id)+1;$('.barra i').style.transform=`scaleX(${n/P.length})`;const b=$('.barra');b.setAttribute('aria-valuemax',P.length);b.setAttribute('aria-valuenow',n);$('#onde').textContent=n+' de '+P.length;scrollTo(0,0);ABRE[id]&&ABRE[id]();rodape();clima();if(foco){const h=$('#t-'+id+' h1,#t-'+id+' h2');h.tabIndex=-1;h.focus({preventScroll:true})}}
const vai=id=>{if(id===tela)return;history.pushState({id},'','#'+id);mostra(id)};
const prox=()=>{const P=PASSOS();vai(P[Math.min(P.length-1,P.indexOf(tela)+1)])};
$('#ir').onclick=prox;$('#ir i').innerHTML=I.vai;$('#volta').innerHTML=I.volta;$('#volta').onclick=()=>{const P=PASSOS();vai(P[Math.max(0,P.indexOf(tela)-1)])};
addEventListener('popstate',()=>mostra(location.hash.slice(1)||'antes'));

/* situação */
{const e=est('carimbo'),A=marca('carimbo'),r=ruim(A.principal,pal(e,'c'),46,.2,.04);const O=[['ruim','Tenho uma logo ruim','Embaçada, em foto ou print.',`<img src="${r.url}" alt="">`,pal(e,'c').bg],['boa','Tenho uma logo boa','Quero variações, produtos ou motion.',svg(A.principal,pal(e,'c')),pal(e,'c').bg],['nao','Ainda não tenho','Quero começar do zero.','<span>+</span>','']];
 $('#ops').innerHTML=O.map(o=>`<button class="op" data-o="${o[0]}" aria-pressed="false"><span class="mi${o[4]?'':' vz'}"${o[4]?` style="background:${o[4]}"`:''}>${o[3]}</span><span><b>${o[1]}</b><small>${o[2]}</small></span></button>`).join('');
 $$('.op').forEach(b=>b.onclick=()=>{E.situacao=b.dataset.o;if(E.situacao==='nao'){E.logo=null;E.olha='';limpaArq()}$$('.op').forEach(o=>o.setAttribute('aria-pressed',o===b));rodape();setTimeout(()=>{if(tela==='situacao')prox()},calmo.matches?0:260)})}

/* logo da pessoa */
function limpaArq(){$('#arq').value='';$('#res').hidden=true;$('#solta').hidden=false;$('#err').hidden=true}
async function recebe(f){$('#err').hidden=true;if(!f)return;const falha=m=>{$('#err').textContent=m;$('#err').hidden=false;$('#arq').value=''};if(!/^image\//.test(f.type))return falha('Esse arquivo não é uma imagem. Tente um print ou uma foto da logo.');if(f.size>25e6)return falha('Imagem muito grande. Tente uma com menos de 25 MB.');
 $('#solta b').textContent='Preparando a prévia…';await new Promise(r=>setTimeout(r,40));try{const L=await vetoriza(f);if(E.logo)URL.revokeObjectURL(E.logo.url);E.logo=L;E.olha='minha';$('#solta').hidden=true;$('#res').hidden=false;const m=daPessoa(L),P={...m.t.q('c')},k=VET.caixa([L.arte.ps[0]]);if(L.fundo!=='#ffffff')P.bg=L.fundo;
  comparador($('#comp2'),{ras:L.url,arte:L.arte,P,caixa:[0,0,L.vw,L.vh],prop:Math.max(.7,Math.min(2.4,L.w/L.h)),foco:[(k[0]+k[2]*.5)/L.vw,(k[1]+k[3]*.04)/L.vh],bgr:'#fff'});
  $('#resn').textContent=L.foto?'Essa imagem parece uma foto, então a prévia sai aproximada. A versão final é redesenhada à mão pela Rizer.':'Isto é só uma prévia automática. A versão final é redesenhada à mão pela Rizer.'}
 catch(e){falha(e.message==='vazia'?'Não achei a logo nessa imagem. Tente uma com fundo liso.':'Não consegui abrir essa imagem. Tente salvar em PNG ou JPG.')}$('#solta b').textContent='Escolher minha logo';rodape()}
$('#arq').onchange=e=>recebe(e.target.files[0]);$('#outra').onclick=()=>{limpaArq();E.logo=null;E.olha='';rodape();$('#arq').click()};
['dragover','dragleave','drop'].forEach(n=>$('#solta').addEventListener(n,e=>{e.preventDefault();$('#solta').classList.toggle('em',n==='dragover');if(n==='drop')recebe(e.dataTransfer.files[0])}));

/* nome */
let vn=0,rn;const pintaNome=()=>{const e=D.estilos[vn%D.estilos.length],P=pal(e,'m');$('#nomev').style.background=P.bg;$('#nomev').innerHTML=svg(marca(e.id,E.nome).principal,P)};
$('#nome').oninput=e=>{const v=e.target.value.replace(/\s+/g,' ').trim();E.nome=/[A-Za-zÀ-ú0-9]/.test(v)?v:'';pintaNome();rodape()};$('#nome').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();prox()}};

/* estilos */
function galeria(){$('#gal').innerHTML=D.estilos.map(e=>{const P=pal(e,'m');return`<button class="es" data-e="${e.id}" aria-pressed="${E.escolheu&&E.estilo===e.id}"><span class="am" style="background:${P.bg}">${svg(marca(e.id,E.nome).principal,P)}</span><span class="vv">${I.ok}</span><span class="le"><b>${e.nome}</b><small>${e.frase}</small></span></button>`}).join('');
 $$('.es').forEach(b=>b.onclick=()=>{E.estilo=b.dataset.e;E.escolheu=true;E.olha='';$$('.es').forEach(o=>o.setAttribute('aria-pressed',o===b));rodape()})}
function chips(){const m=E.logo?daPessoa(E.logo):null;const h=(m?`<button class="chip" data-c="minha" aria-pressed="${E.olha==='minha'}"><i style="background:${m.t.q('c').bg}">${svg(m.A.simbolo,m.t.q('c'))}</i>Minha logo</button>`:'')+D.estilos.map(e=>{const P=pal(e,'m');return`<button class="chip" data-c="${e.id}" aria-pressed="${E.olha!=='minha'&&E.estilo===e.id}"><i style="background:${P.bg}">${svg(marca(e.id,E.nome).simbolo,P)}</i>${e.nome}</button>`}).join('');
 const c=$('#t-'+tela+' [data-chips]');c.innerHTML=h;const cen=b=>c.scrollLeft=b.offsetLeft-c.offsetLeft-(c.clientWidth-b.offsetWidth)/2;cen($('[aria-pressed=true]',c));
 $$('.chip',c).forEach(b=>b.onclick=()=>{if(b.dataset.c==='minha')E.olha='minha';else{E.olha='';E.estilo=b.dataset.c;E.escolheu=true}$$('.chip',c).forEach(o=>o.setAttribute('aria-pressed',o===b));cen(b);clima();({variacoes,aplicacoes,motion:roda})[tela]()})}

function variacoes(){const a=atual(),V=[['Principal',a.A.principal,a.t.q('m')],['Símbolo',a.A.simbolo,a.t.q('m')],['Uma cor',a.A.principal,a.mono('#000000','#ffffff')],['Fundo claro',a.A.principal,a.t.q('c')],['Fundo escuro',a.A.principal,a.t.q('e')]];if(E.olha==='minha')V[0][2]=a.t.q('c'),V.splice(1,1,['Na cor da marca',a.A.principal,a.t.q('m')]),V.splice(3,1,['Uma cor, invertida',a.A.principal,a.mono('#ffffff','#000000')]);
 $('#vars').innerHTML=V.map(v=>`<figure class="va" style="background:${v[2].bg}">${svg(v[1],v[2])}<figcaption>${v[0]}</figcaption></figure>`).join('')}

/* aplicações: uma foto por vez, só quando aparece */
const FO=[['fachada','Fachada','1400/933',1],['camisa','Camiseta e boné','1/1'],['ig','Perfil do Instagram','1/1.12'],['cartao','Cartão','1300/846',1],['sacola','Embalagem','1/1'],['copo','Copo','1/1']];let vis,fila=Promise.resolve(),vez=0;
function aplicacoes(){const a=atual();if($('#apl').dataset.k===a.k)return;$('#apl').dataset.k=a.k;const v=++vez;if(vis)vis.disconnect();
 if(!$('#apl').children.length){$('#apl').innerHTML=FO.map(f=>`<figure class="ap${f[0]==='ig'?' ig':''}${f[3]?' g':''}" style="--r:${f[2]}" data-f="${f[0]}">${f[0]==='ig'?'<div class="cel"></div>':`<canvas role="img" aria-label="${f[1]} com a logo aplicada"></canvas>`}<figcaption>${f[1]}</figcaption></figure>`).join('')}
 insta(a);vis=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;vis.unobserve(e.target);const n=e.target.dataset.f;if(n==='ig')return;const cv=$('canvas',e.target);fila=fila.then(()=>v===vez?new Promise(r=>setTimeout(r,10)).then(()=>CENA[n](cv,a.A,a.t)):0).then(()=>{if(v===vez)mini(n,cv)}).catch(()=>{e.target.hidden=true})}),{rootMargin:'350px'});$$('.ap').forEach(f=>vis.observe(f))}
const slug=()=>(E.nome||D.exemplo).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'')||'suamarca';
function insta(a){const p=a.t.q('m'),c=a.t.q('c'),e=a.t.q('e'),q=(P,A)=>`<div style="background:${P.bg}">${svg(A,P)}</div>`,v=n=>`<canvas data-m="${n}" width="200" height="250" style="background:${p.bg}"></canvas>`;$('.ig').style.background=a.t.cena.estudio;
 $('.cel').innerHTML=`<div class="st"><span>9:41</span><svg viewBox="0 0 46 12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="4.5" y="4.5" width="3" height="7.5" rx="1"/><rect x="9" y="2" width="3" height="10" rx="1"/><rect x="13.5" y="0" width="3" height="12" rx="1"/><rect x="23.6" y=".6" width="19" height="10.8" rx="3" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="25.4" y="2.4" width="13" height="7.2" rx="1.6"/><rect x="43.8" y="4" width="1.8" height="4" rx=".9"/></svg></div><div class="us">${I.volta}<span>${slug()}</span></div><div class="pf"><div class="avt"><div style="background:${p.bg}">${svg(a.A.simbolo,p)}</div></div><div><b>${esc(E.nome||D.exemplo)}</b><small>${E.nome?'Simulação do perfil':'Marca de exemplo'}</small></div></div><div class="bt"><span>Seguir</span><span>Mensagem</span></div><div class="gr">${v('camisa')}${q(p,a.A.principal)}${v('copo')}${q(c,a.A.simbolo)}${v('sacola')}${q(e,a.A.principal)}</div>`}
const mini=(n,cv)=>{const m=$(`[data-m=${n}]`);if(!m)return;const h=cv.height*(n==='camisa'?.72:1),w=h*.8,x=(cv.width-w)*(n==='camisa'?.5:.5),y=n==='camisa'?cv.height*.12:0;m.getContext('2d').drawImage(cv,x,y,w,h,0,0,200,250)};

/* motion */
const SOM={};let ligado=false,tocando;const pausaSom=()=>{if(tocando){tocando.pause();tocando=null}};
function tocaSom(id){pausaSom();if(!ligado)return;const a=SOM[id]=SOM[id]||new Audio('som/'+id+'.mp3');a.currentTime=0;tocando=a;const at={impacto:380,brilho:900,encaixe:120}[id]||0;setTimeout(()=>{if(tocando===a)a.play().catch(()=>{})},at)}
function roda(parado){const a=atual(),P=a.t.q(E.motion==='brilho'?'e':E.olha==='minha'?'c':'m');if(toque)toque.para();$('#mfrase').textContent=D.motion.find(m=>m.id===E.motion).frase;toque=toca($('#cine'),E.motion,a.A.principal,P,{parado:parado===true});if(parado!==true)tocaSom(E.motion);else pausaSom()}
$('#anims').innerHTML=D.motion.map(m=>`<button data-a="${m.id}" aria-pressed="${m.id===E.motion}">${m.nome}</button>`).join('');$$('#anims button').forEach(b=>b.onclick=()=>{E.motion=b.dataset.a;$$('#anims button').forEach(o=>o.setAttribute('aria-pressed',o===b));roda()});
$('#rep').innerHTML=I.rep+'Repetir';$('#rep').onclick=()=>roda();const pSom=()=>{$('#som').innerHTML=(ligado?I.som+'Com som':I.mudo+'Sem som');$('#som').setAttribute('aria-pressed',ligado)};pSom();$('#som').onclick=()=>{ligado=!ligado;pSom();ligado?roda():pausaSom()};
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(tela==='motion')roda(true)},200)});

/* valores */
const niv=()=>D.pacotes.find(p=>p.id==='identidade').niveis.find(n=>n.id===E.nivel);
const temMotion=()=>E.pacote==='motion'||(E.pacote==='identidade'&&niv().motion);
function valores(){$('#pacs').innerHTML=D.pacotes.map(p=>{const n=p.niveis?niv():p,on=E.pacote===p.id;return`<div class="pc" role="radio" tabindex="0" data-p="${p.id}" aria-checked="${on}"><span class="vv">${I.ok}</span><h3>${p.nome}</h3><p>${p.para}</p>${p.niveis?`<div class="niv" role="group" aria-label="Nível">${p.niveis.map(k=>`<button data-n="${k.id}" aria-pressed="${k.id===E.nivel}">${k.nome}</button>`).join('')}</div>`:''}<div class="val${n.preco?'':' cb'}">${n.preco||'A combinar'}</div><div class="sb">${n.preco?[n.nota,n.prazo].filter(Boolean).join('<br>'):'Você recebe o valor no WhatsApp'}</div><ul>${n.itens.map(i=>`<li>${I.ok}<span>${i}</span></li>`).join('')}</ul></div>`}).join('');
 $$('.pc').forEach(c=>{const f=()=>{E.pacote=c.dataset.p;valores();$(`.pc[data-p=${E.pacote}]`).focus({preventScroll:true})};c.onclick=e=>{const n=e.target.closest('[data-n]');if(n){E.nivel=n.dataset.n;E.pacote='identidade';valores();$(`[data-n=${E.nivel}]`).focus({preventScroll:true});return}f()};c.onkeydown=e=>{if(e.target===c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();f()}}});
 $('#somav').textContent=(m=>m?'+ '+m:'Valor a combinar')(D.pacotes.find(p=>p.id==='motion').preco);$('#soma').hidden=!E.pacote||temMotion();$('#soma').setAttribute('aria-checked',E.soma);rodape()}
$('#soma').onclick=()=>{E.soma=!E.soma;$('#soma').setAttribute('aria-checked',E.soma)};

/* animação somada a outro pacote: usa o preço de "Só o motion" */
const reais=t=>+t.replace(/\D/g,''),somaAnim=v=>{const m=D.pacotes.find(p=>p.id==='motion').preco;return m?` + ${m} da animação = R$ ${(reais(v)+reais(m)).toLocaleString('pt-BR')}`:' + animação a combinar'};

/* pedido */
function pedido(){const p=D.pacotes.find(x=>x.id===E.pacote),e=est(E.estilo),m=D.motion.find(x=>x.id===E.motion),comM=temMotion()||(p&&E.soma),n=p&&p.niveis?niv():p;const pac=p?p.nome+(p.niveis?' '+n.nome:''):'Ainda não escolhi',val=n?(n.preco||'A combinar'):'A combinar';
 const sit={ruim:'Tenho uma logo ruim',boa:'Tenho uma logo boa',nao:'Ainda não tenho logo'}[E.situacao]||'Não informado';const minha=E.olha==='minha'&&E.logo,at=atual(),a={A:at.A,P:at.t.q(minha?'c':'m')};
 const L=[['Hoje',sit,'situacao'],['Marca',E.nome||'Não informado','nome'],['Estilo',minha?'Manter a minha logo':E.escolheu?e.nome:'Ainda não escolhi',minha?'aplicacoes':'estilo'],['Animação',comM?m.nome:'Sem animação',comM?'motion':'valores'],['Pacote',pac,'valores'],['Valor',val+(E.soma&&!temMotion()&&n&&n.preco?somaAnim(n.preco):''),'']];
 $('#resumo').innerHTML=`<div class="cap" style="background:${a.P.bg}">${svg(a.A.principal,a.P)}</div><dl>${L.map(l=>`<div><dt>${l[0]}</dt><dd>${esc(l[1])}</dd>${l[2]?`<button data-v="${l[2]}" aria-label="Trocar ${l[0].toLowerCase()}">Trocar</button>`:'<span></span>'}</div>`).join('')}</dl>`;$$('[data-v]').forEach(b=>b.onclick=()=>vai(b.dataset.v));
 const t=['Olá! Vi a demonstração de identidade visual da Rizer e quero fazer a minha.','',...L.map(l=>`*${l[0]}:* ${l[1]}`),'',E.situacao==='nao'?'Podemos começar?':'Vou mandar a minha logo aqui na conversa.'].join('\n');$('#zap').href=`https://wa.me/${D.whatsapp}?text=${encodeURIComponent(t)}`;$('#zap').innerHTML=`<i>${I.wa}</i><span>Mandar no WhatsApp</span>`}
$('#denovo').onclick=()=>{history.replaceState(null,'',location.pathname);location.reload()};

const ABRE={nome(){clearInterval(rn);vn=0;pintaNome();if(!calmo.matches)rn=setInterval(()=>{if(tela!=='nome')return clearInterval(rn);vn++;pintaNome()},1900)},estilo:galeria,variacoes(){chips();variacoes()},aplicacoes(){chips();aplicacoes()},motion(){chips();roda(calmo.matches)},valores,pedido};
window.IDV={E,vai,atual};
/* recarregou no meio: volta ao começo, porque as escolhas não ficam guardadas */
history.replaceState({id:'antes'},'',location.pathname+location.search);mostra('antes',false);
})();
