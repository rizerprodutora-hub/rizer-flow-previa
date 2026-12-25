/* Fumaça da bio (WebGL), mesmo desenho e cores. Meia resolução e até 30 quadros por segundo.
   Com "reduzir movimento" ligado, desenha uma vez e para. */
(function(){
  var cv=document.getElementById('bgfx'); if(!cv) return;
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'}); if(!gl){ cv.style.display='none'; return; }
  var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var cinza='vec3 bg=vec3(.035,.035,.04);'+
  'vec3 c=mix(bg,vec3(.12,.125,.14),smoothstep(.22,.6,f));'+
  'c=mix(c,vec3(.46,.48,.53),smoothstep(.52,.88,f*f*1.7+w.x*.28)*.8);'+
  'c+=vec3(.55,.57,.62)*exp(-md*4.)*.32;'+
  'c=mix(bg,c,.62*pow(smoothstep(-.35,1.,uv.y),1.5));';
  // RizerTV: a mesma fumaça nas cores da entrada escolhida (sites-rizer/bio-rizertv)
  var tv=cinza.replace('vec3(.12,.125,.14)','vec3(.17,.035,.36)').replace('vec3(.46,.48,.53)','vec3(.55,.09,.92)').replace('vec3(.55,.57,.62)','vec3(.86,.16,.68)');
  var fs='precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;'+
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
  'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}'+
  'void main(){vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;vec2 p=(uv-.5)*vec2(asp,1.)*2.2;'+
  'vec2 d=uv-m;float md=length(d*vec2(asp,1.));p+=d*exp(-md*3.2)*.8;'+
  'vec2 q=vec2(fbm(p+t*.05),fbm(p+vec2(5.2,1.3)-t*.04));'+
  'vec2 w=vec2(fbm(p+2.*q+vec2(1.7,9.2)+t*.06),fbm(p+2.*q+vec2(8.3,2.8)-t*.05));'+
  'float f=fbm(p+2.2*w);'+
  (cv.dataset.cor==='tv'?tv:cinza)+
    'gl_FragColor=vec4(c,1.);}';
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
  var pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);
  if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){ cv.style.display='none'; return; }
  gl.useProgram(pg);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(pg,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  var uR=gl.getUniformLocation(pg,'r'),uT=gl.getUniformLocation(pg,'t'),uM=gl.getUniformLocation(pg,'m');
  var tx=.5,ty=.5,mx=.5,my=.6,act=false,tt=0,t0=0;
  function size(){ var W=Math.max(2,Math.round(cv.clientWidth*.5)),H=Math.max(2,Math.round(cv.clientHeight*.5)); if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H);} }
  function desenha(){ size(); gl.uniform2f(uR,cv.width,cv.height); gl.uniform1f(uT,tt); gl.uniform2f(uM,mx,my); gl.drawArrays(gl.TRIANGLES,0,3); }
  desenha(); addEventListener('resize',desenha);
  cv.addEventListener('webglcontextlost',function(){ cv.style.display='none'; });
  if(rm) return;
  addEventListener('pointermove',function(e){ tx=e.clientX/cv.clientWidth; ty=1-e.clientY/cv.clientHeight; act=e.pointerType==='mouse'; },{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){ act=false; });
  var vendo=true; if(window.IntersectionObserver) new IntersectionObserver(function(e){ vendo=e[0].isIntersecting; }).observe(cv); // fora da tela, descansa
  requestAnimationFrame(function frame(now){
    requestAnimationFrame(frame);
    if(!vendo||document.hidden||now-t0<32) return;
    var dt=Math.min(.05,(now-t0)/1000); t0=now; tt+=dt;
    var gx=act?tx:.5+Math.sin(tt*.25)*.3, gy=act?ty:.6+Math.cos(tt*.2)*.2;
    mx+=(gx-mx)*.11; my+=(gy-my)*.11;
    desenha();
  });
})();
