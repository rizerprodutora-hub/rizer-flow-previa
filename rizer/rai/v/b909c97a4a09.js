(function(){
var S=window.SVGS,$=function(s){return document.querySelector(s)},zap=function(t){return 'https://wa.me/5571999016925?text='+encodeURIComponent(t)},seta='<span class="ar">'+S.seta+'</span>';
function botao(k,resp){var p=P[k],t=p.t==='lista'?'Entrar na lista':p.t==='gratis'?'Pegar os materiais':'Pedir proposta';
 if(p.t==='gratis')return '<a class="btn btn-main" data-c="'+p.c+'" target="_blank" rel="noopener" href="'+p.url+'"><span class="tx">'+t+'</span>'+seta+'</a>';
 if(p.loja)return '<a class="btn btn-main" data-c="'+p.c+'" href="/rizer-flow-previa/rizer/rai/'+k+'"><span class="tx">Ver e comprar</span>'+seta+'</a>';
 return '<button class="btn btn-main" data-c="'+p.c+'" data-form="'+k+'"><span class="tx">'+t+'</span>'+seta+'</button>'}
function trava(d){d.showModal();document.documentElement.style.overflow='hidden'}
document.querySelectorAll('dialog').forEach(function(d){d.addEventListener('close',function(){if(!$('dialog[open]'))document.documentElement.style.overflow=''});d.addEventListener('click',function(e){if(e.target===d)d.close()})});
function ficha(k){var p=P[k];$('.fbox').dataset.c=p.c;$('#fc').innerHTML='<img src="'+IMG[p.img]+'" alt=""><div class="fi"><h3 id="fn">'+p.nome+'</h3><p>'+p.porque+'</p><ul>'+p.pontos.map(function(x){return '<li>'+S.ok+'<span>'+x+'</span></li>'}).join('')+'</ul>'+(p.loja?'<p class="nota">'+p.loja+', pagamento único.</p>':p.t==='lista'?'<p class="nota">Entre na lista e eu te aviso quando abrir.</p>':'')+botao(k)+(p.t==='faz'&&p.url?'<a class="btn btn-ghost" target="_blank" rel="noopener" href="'+p.url+'"><span class="tx">Ver a página</span>'+seta+'</a>':'')+'</div>';trava($('#ficha'));$('.fbox').scrollTop=0}
/* agente */
var vez=0,est,resp,calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fala(t,cl){var d=document.createElement('div');d.className='m '+(cl||'');d.textContent=t;$('#agm').appendChild(d);desce();return d}
function desce(){var m=$('#agm');m.scrollTop=m.scrollHeight}
function pensa(f){var v=vez,d=fala('','dg');d.innerHTML='<i></i><i></i><i></i>';setTimeout(function(){d.remove();if(v===vez)f()},calmo?60:650)}
function pergunta(k){var q=Q[k];pensa(function(){fala(q.p);$('#ago').innerHTML='';q.r.forEach(function(r,i){var b=document.createElement('button');b.className='op';b.style.setProperty('--i',i);b.textContent=r[0];b.onclick=function(){escolhe(r)};$('#ago').appendChild(b)});desce()})}
function escolhe(r){$('#ago').innerHTML='';fala(r[0],'eu');resp.push(r[0]);if(r[1].da)est.da=r[1].da;if(r[1].mais)est.mais=r[1].mais;r[1].vai?pergunta(r[1].vai):fim()}
function fim(){var p=P[est.da],m=P[est.mais];pensa(function(){fala('Pronto. Pelo que você me contou, eu começaria por aqui:');
 $('#ago').innerHTML='<div class="res" data-c="'+p.c+'"><img src="'+IMG[p.img]+'" alt=""><div class="in"><h3>'+p.nome+'</h3><p>'+p.porque+'</p>'+botao(est.da)+'<button class="btn btn-ghost" data-p="'+est.mais+'"><span class="tx">Veja também: '+m.nome+'</span>'+seta+'</button></div></div>';desce();$('#ago').scrollTop=0})}
function comeca(){vez++;est={};resp=[];$('#agm').innerHTML='';$('#ago').innerHTML='';fala('Oi! Em poucos toques eu te mostro o melhor caminho para você.');pergunta('inicio')}
$('#re').onclick=comeca;
document.addEventListener('click',function(e){var x=e.target.closest('[data-x]');if(x)return x.closest('dialog').close();var w=e.target.closest('[data-form]');if(w){var v=$('#agente').open?resp:null;document.querySelectorAll('dialog[open]').forEach(function(d){d.close()});trava($('#form'));return FORM(w.dataset.form,v)}var a=e.target.closest('[data-agente]');if(a){trava($('#agente'));return comeca()}var p=e.target.closest('[data-p]');if(p)ficha(p.dataset.p)});
/* frases que digitam sozinhas nos botões */
document.querySelectorAll('[data-digita]').forEach(function(el,n){var L=el.dataset.digita.split('|'),i=0;if(calmo){el.textContent=L[L.length-1];return}
 function passo(){if(document.hidden)return setTimeout(passo,1500);el.innerHTML='<span class="pt"><i></i><i></i><i></i></span>';setTimeout(function(){var t=L[i++%L.length],c=0;(function d(){el.textContent=t.slice(0,++c);c<t.length?setTimeout(d,34):setTimeout(passo,2300)})()},750)}
 setTimeout(passo,500+n*1300)});
})();
