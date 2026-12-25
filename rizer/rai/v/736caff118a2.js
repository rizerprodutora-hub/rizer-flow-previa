
(function(){
  var els = [].slice.call(document.querySelectorAll('.rv'));
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){ e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function(es){
    es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, {threshold:0.08, rootMargin:'0px 0px -4% 0px'});
  els.forEach(function(e){ io.observe(e); });
  setTimeout(function(){ els.forEach(function(e){ if(e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); }); }, 120);
})();
document.querySelectorAll('.card').forEach(function(c){
  function mv(e){ var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
  c.addEventListener('pointermove', mv); c.addEventListener('pointerdown', mv);
});


/* ===== grão de filme (mesmo método do site da Spectra) ===== */
(function(){
  var c=document.getElementById('grainCanvas'); if(!c) return;
  var ctx=c.getContext('2d'), w,h,img,b32, rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rs(){ var d=Math.min(devicePixelRatio||1,2); w=Math.ceil(innerWidth*d); h=Math.ceil(innerHeight*d); c.width=w; c.height=h; img=ctx.createImageData(w,h); b32=new Uint32Array(img.data.buffer); }
  function dr(){ for(var i=0;i<b32.length;i++){ var v=(Math.random()*255)|0, a=45+((Math.random()*40)|0); b32[i]=(a<<24)|(v<<16)|(v<<8)|v; } ctx.putImageData(img,0,0); }
  rs(); dr();
  if(rm){ addEventListener('resize',function(){rs();dr();}); return; }
  var t=setInterval(dr,70); addEventListener('resize',rs,{passive:true});
  document.addEventListener('visibilitychange',function(){ clearInterval(t); if(!document.hidden) t=setInterval(dr,70); });
})();

/* ===== fumaça laranja (WebGL) no fundo da hero + paralaxe ===== */
(function(){
  var hero=document.querySelector('.hero'), cv=document.getElementById('fx'), img=hero.querySelector('.ph');
  var fls=[].slice.call(hero.querySelectorAll('.fl')), h1=hero.querySelector('h1');
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tx=0,ty=0,cx=0,cy=0,active=false,mx=.5,my=.5,vis=true,uR,uT,uM,prog;
  hero.addEventListener('pointermove',function(e){ var r=hero.getBoundingClientRect(); tx=(e.clientX-r.left)/r.width*2-1; ty=(e.clientY-r.top)/r.height*2-1; active=true; });
  hero.addEventListener('pointerleave',function(){ active=false; tx=0; ty=0; });
  new IntersectionObserver(function(es){ vis=es[0].isIntersecting; },{threshold:0}).observe(hero);

  var gl=cv&&cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
  if(gl){
    var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var fs='precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;'+
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}'+
    'void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(uv-.5)*vec2(r.x/r.y,1.)*2.4;'+
    'vec2 d=uv-m;float md=length(d*vec2(r.x/r.y,1.));p+=d*exp(-md*3.5)*.9;'+
    'vec2 q=vec2(fbm(p+t*.07),fbm(p+vec2(5.2,1.3)-t*.05));'+
    'vec2 w=vec2(fbm(p+2.*q+vec2(1.7,9.2)+t*.09),fbm(p+2.*q+vec2(8.3,2.8)-t*.07));'+
    'float f=fbm(p+2.4*w);'+
    'vec3 c=mix(vec3(.13,.05,.03),vec3(.78,.32,.12),smoothstep(.15,.65,f));'+
    'c=mix(c,vec3(1.,.72,.45),smoothstep(.55,.95,f*f*1.6+w.x*.3));'+
    'c+=vec3(1.,.55,.25)*exp(-md*5.)*.38;'+
    'gl_FragColor=vec4(c,1.);}';
    var sh=function(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;};
    prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vs));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){ gl=null; }
    else{
      gl.useProgram(prog);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      var loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      uR=gl.getUniformLocation(prog,'r');uT=gl.getUniformLocation(prog,'t');uM=gl.getUniformLocation(prog,'m');
    }
  }
  if(!gl&&cv){ cv.style.display='none'; }
  function size(){ if(!gl) return; var s=Math.min(devicePixelRatio||1,1.5)*.6, W=Math.max(2,Math.round(hero.clientWidth*s)), H=Math.max(2,Math.round(hero.clientHeight*s)); if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H);} }
  size(); addEventListener('resize',size);
  var t0=performance.now(), tt=0;
  function frame(now){
    requestAnimationFrame(frame);
    if(!vis||document.hidden) return;
    var dt=Math.min(.05,(now-t0)/1000||.016); t0=now; if(!rm) tt+=dt;
    cx+=(tx-cx)*.07; cy+=(ty-cy)*.07;
        fls.forEach(function(f,i){ var k=(i%2?1:-1)*(10+i*4); f.style.setProperty('--fx',(cx*k)+'px'); f.style.setProperty('--fy',(cy*k*.8)+'px'); });
    var gx=active?(cx+1)/2:.5+Math.sin(tt*.35)*.28, gy=active?1-(cy+1)/2:.62+Math.cos(tt*.27)*.18;
    mx+=(gx-mx)*.08; my+=(gy-my)*.08;
    if(gl){ size(); gl.uniform2f(uR,cv.width,cv.height); gl.uniform1f(uT,tt); gl.uniform2f(uM,mx,my); gl.drawArrays(gl.TRIANGLES,0,3); }
  }
  requestAnimationFrame(frame);
})();


/* ===== fundo total: fumaça laranja escura em WebGL ===== */
(function(){
  var cv=document.getElementById('bgfx'); if(!cv) return;
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'}); if(!gl){ cv.style.display='none'; return; }
  var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var fs='precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;'+
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
  'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}'+
  'void main(){vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;vec2 p=(uv-.5)*vec2(asp,1.)*2.2;'+
  'vec2 d=uv-m;float md=length(d*vec2(asp,1.));p+=d*exp(-md*3.2)*.8;'+
  'vec2 q=vec2(fbm(p+t*.05),fbm(p+vec2(5.2,1.3)-t*.04));'+
  'vec2 w=vec2(fbm(p+2.*q+vec2(1.7,9.2)+t*.06),fbm(p+2.*q+vec2(8.3,2.8)-t*.05));'+
  'float f=fbm(p+2.2*w);'+
  'vec3 bg=vec3(.035,.035,.04);'+
  'vec3 c=mix(bg,vec3(.12,.125,.14),smoothstep(.22,.6,f));'+
  'c=mix(c,vec3(.46,.48,.53),smoothstep(.52,.88,f*f*1.7+w.x*.28)*.8);'+
  'c+=vec3(.55,.57,.62)*exp(-md*4.)*.32;'+
  'c=mix(bg,c,.62*pow(smoothstep(-.35,1.,uv.y),1.5));'+
    'gl_FragColor=vec4(c,1.);}';
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
  var pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);
  if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){ cv.style.display='none'; return; }
  gl.useProgram(pg);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(pg,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  var uR=gl.getUniformLocation(pg,'r'),uT=gl.getUniformLocation(pg,'t'),uM=gl.getUniformLocation(pg,'m');
  function size(){ var s=.5, W=Math.max(2,Math.round(cv.clientWidth*s)), H=Math.max(2,Math.round(cv.clientHeight*s)); if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H);} }
  size(); addEventListener('resize',size);
  var tx=.5,ty=.5,mx=.5,my=.5,act=false,tt=0,t0=performance.now();
  addEventListener('pointermove',function(e){ tx=e.clientX/cv.clientWidth; ty=1-e.clientY/cv.clientHeight; act=true; });
  document.documentElement.addEventListener('pointerleave',function(){ act=false; });
  (function frame(now){
    requestAnimationFrame(frame);
    if(document.hidden) return;
    var dt=Math.min(.05,(now-t0)/1000||.016); t0=now; if(!rm) tt+=dt;
    var gx=act?tx:.5+Math.sin(tt*.25)*.3, gy=act?ty:.6+Math.cos(tt*.2)*.2;
    mx+=(gx-mx)*.06; my+=(gy-my)*.06;
    gl.uniform2f(uR,cv.width,cv.height); gl.uniform1f(uT,tt); gl.uniform2f(uM,mx,my); gl.drawArrays(gl.TRIANGLES,0,3);
  })(performance.now());
})();

/* ===== contador ===== */
(function(){
  var b=document.querySelector('[data-count]'); if(!b) return;
  var to=+b.dataset.count, fmt=new Intl.NumberFormat('pt-BR');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ b.textContent=fmt.format(to); return; }
  var s=null; setTimeout(function(){ requestAnimationFrame(function step(t){ if(s===null) s=t; var p=Math.min(1,(t-s)/1800), e=1-Math.pow(1-p,4); b.textContent=fmt.format(Math.round(to*e)); if(p<1) requestAnimationFrame(step); }); },900);
})();

/* ===== setas que trocam, ripple, botão magnético, cartões 3D ===== */
(function(){
  document.querySelectorAll('.ar,.go').forEach(function(el){ var s=el.querySelector('svg'); if(s) el.appendChild(s.cloneNode(true)); });
  document.querySelectorAll('.btn').forEach(function(b){
    b.addEventListener('pointerdown',function(e){ var r=b.getBoundingClientRect(), i=document.createElement('i'); i.className='rip'; i.style.left=(e.clientX-r.left)+'px'; i.style.top=(e.clientY-r.top)+'px'; b.appendChild(i); setTimeout(function(){i.remove();},750); });
  });
  if(!matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('.card').forEach(function(c){
    c.addEventListener('pointermove',function(e){ var r=c.getBoundingClientRect(), nx=(e.clientX-r.left)/r.width*2-1, ny=(e.clientY-r.top)/r.height*2-1, m=Math.min(1,Math.hypot(nx,ny));
      c.style.setProperty('--ax',(-ny).toFixed(3)); c.style.setProperty('--ay',nx.toFixed(3)); c.style.setProperty('--ang',(m*(c.classList.contains('tile')?5:4)).toFixed(2)+'deg'); });
    c.addEventListener('pointerleave',function(){ c.style.setProperty('--ang','0deg'); });
  });
})();

