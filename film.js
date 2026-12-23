/* Film welcome: short 3D scenes with Rumanah, played over the real page.
   Each film file holds the colour on its left half and a see-through mask on its right half. A small WebGL shader
   paints the cover (paper, glass, shutter, blanket...) in the user's theme colour and lets the page show wherever the mask is open.
   Which scene plays depends on the time of day; the scenes of one part of the day take turns.
   If anything is missing (no WebGL, Low Power Mode, no file) it steps aside and one picture of her stands in for it (index.html). */
(function(){
'use strict';
var STORE='luqma-film',
 // hold: wait here until the app is ready · open: the cover starts to open · end: she has left the screen
 // hi: the film at the full 1170 x 2536 of a phone with 3 pixels per point · src: a smaller one for phones that can't play that (not every scene has one)
 // m: how teal a pixel must be to take the theme colour, how soft that border is, and how much of the colour it takes
 // pale: how teal a pixel must be to take the full colour; paler ones (clear glass) only take a hint
 // ref: the light that becomes the theme colour (r2: in the large file) · dk: how much of that colour is left in dark mode · bg: the average of the first picture (part theme colour, part its own)
 // knock: the cover can bulge while the film loads · shake: it trembles while it waits
 SC={
  rip:    {src:'/w/rip-1.mp4',    hi:'/w/rip-2.mp4',still:'/w/rip-2.jpg',    hold:1.27,open:1.42,end:3.66,ref:.1495,r2:.1427,dk:.30,bg:[1,0,0,0],knock:1,shake:1},
  karak:  {src:'/w/karak-1.mp4',  hi:'/w/karak-2.mp4',still:'/w/karak-2.jpg',  hold:1.50,open:1.66,end:3.80,ref:.1791,r2:.1766,dk:.45,m:[.10,.24,.7],bg:[.149,.234,.243,.224]},
  blind:  {src:'/w/blind-1b.mp4', hi:'/w/blind-2b.mp4',still:'/w/blind-2b.jpg', hold:.92, open:1.06,end:6.28,ref:.1842,dk:.40,m:[.035,.1],bg:[.608,.059,.114,.093],shake:1},
  shutter:{src:'/w/shutter-1.mp4',hi:'/w/shutter-2.mp4',still:'/w/shutter-2.jpg',hold:.10, open:.23, end:3.80,ref:.1050,r2:.0971,dk:.42,bg:[.99,.001,.002,.002],knock:1,shake:1},
  biscuit:{src:'/w/biscuit-1b.mp4',hi:'/w/biscuit-2b.mp4',still:'/w/biscuit-2b.jpg',hold:.08,open:.16,end:5.42,ref:.1687,dk:.62,m:[.07,.16],bg:[.905,.031,.023,.010],knock:1},
  blanket:{src:'/w/blanket-1b.mp4',hi:'/w/blanket-2b.mp4',still:'/w/blanket-2.jpg',hold:0,   open:.06, end:3.93,ref:.0858,r2:.0873,dk:.45,m:[.03,.1],bg:[.758,.023,.045,.042],knock:1},
  moon:   {src:'/w/moon-1c.mp4',  hi:'/w/moon-2c.mp4',still:'/w/moon-2.jpg',  hold:1.80,open:2.0, end:3.76,ref:.1300,dk:.75,m:[.05,.16],bg:[.173,.034,.031,.022]},
  lantern:{src:'/w/lantern-1.mp4',hi:'/w/lantern-2.mp4',still:'/w/lantern-2.jpg',hold:1.60,open:1.86,end:3.83,ref:.1600,dk:.60,bg:[.006,.061,.042,.024]},
  punch:  {hi:'/w/punch-2.mp4',  still:'/w/punch-2.jpg',  hold:1.07,open:2.17,end:3.78,ref:.1600,dk:.60,m:[.03,.1],pale:.62,bg:[.170,.085,.065,.066]},
  splat:  {hi:'/w/splat-2.mp4',  still:'/w/splat-2.jpg',  hold:1.07,open:1.15,end:3.74,ref:.2441,dk:.45,bg:[.966,.011,.004,.005]},
  cannon: {hi:'/w/cannon-2.mp4', still:'/w/cannon-2.jpg', hold:1.10,open:1.62,end:3.66,ref:.2000,dk:.70,bg:[.003,.240,.127,.117]},
  drum:   {hi:'/w/drum-2.mp4',   still:'/w/drum-2.jpg',   hold:1.24,open:1.50,end:3.70,ref:.1600,dk:.70,m:[.03,.12,.86],bg:[.086,.057,.040,.033],shake:1}
 },
 // the parts of the day and their scenes
 SETS={rip:['rip'],morning:['karak','blind'],gym:['shutter','punch'],plain:['biscuit','splat','rip'],bed:['moon','blanket'],ramadan:['lantern','cannon','drum'],iftar:['cannon','lantern'],suhoor:['drum','lantern']},
 F=window.Film={on:null,off:false,scenes:SC,sets:SETS};
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){}return null}

// which part of the day it is. Without a known gym hour, early evening mixes the gym scenes in with the daytime ones
F.part=function(d,h){
 h=h||{};var t=d.getHours()+d.getMinutes()/60;
 if(h.ramadan){var fj=h.fajr||5.5,mg=h.maghrib||18.5;return t<fj+.5||t>=23.5?'suhoor':t>=mg-1&&t<mg+2.5?'iftar':'ramadan'}
 if(t>=21.5||t<4)return'bed';
 if(h.gymFrom!=null&&t>=h.gymFrom&&t<h.gymTo)return'gym';
 if(t<11)return'morning';
 return h.gymFrom==null&&t>=17&&t<20?'evening':'plain'};
function list(part){
 if(part==='evening'){var a=SETS.gym,b=SETS.plain,o=[];for(var i=0;i<Math.max(a.length,b.length);i++){if(a[i])o.push(a[i]);if(b[i])o.push(b[i])}return o}
 return SETS[part]||[]}
// the next scene of this part of the day. One that is already on the phone goes first, so nobody waits for a download
F.next=function(part,any){
 var L=list(part).filter(F.can);if(!L.length)return null;
 var T=store('luqma.spTurn')||{},i=((T[part]==null?-1:T[part])+1)%L.length,n=null;
 for(var k=0;k<L.length&&!n;k++){var c=L[(i+k)%L.length];if((any||has(c))&&!(L.length>1&&c===T.last))n=c}
 n=n||(L.length>1&&L[i]===T.last?L[(i+1)%L.length]:L[i]);
 T[part]=L.indexOf(n);T.last=n;store('luqma.spTurn',T);return n};

F.can=function(n){
 if(!SC[n]||F.off||!window.WebGLRenderingContext||!window.fetch||!SC[n].src&&!F.big())return false;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||innerWidth/innerHeight>.8)return false;
 var v=document.createElement('video');return !!(v.canPlayType&&v.canPlayType('video/mp4; codecs="avc1.640033"'))};

// the large file, unless the screen is a simple one or this phone could not keep up with it in the last two weeks
F.big=function(){return(window.devicePixelRatio||1)>=1.8&&!(Date.now()-(store('luqma.lite')||0)<12096e5)};
F.file=function(n){var S=SC[n];return F.big()?S.hi:S.src||S.hi};
// the file is kept on the phone after the first time, so later opens start at once and work offline. It joins the list of scenes once it is really there
function film(u,n){
 var ok=function(b){if(!b||b.size<1e5||!/video|octet/.test(b.type))throw Error('film');return b},
  net=function(c){return fetch(u).then(function(r){if(!r.ok)throw Error('film '+r.status);var k=r.clone();return r.blob().then(ok).then(function(b){if(c)c.put(u,k).then(function(){got(n,u)}).catch(function(){});return b})})};
 if(!window.caches)return net();
 return caches.open(STORE).then(function(c){return c.match(u).then(function(r){return r?r.blob().then(ok).then(function(b){got(n,u);return b}).catch(function(){return net(c)}):net(c)})},function(){return net()})}
// the list of films on the phone, by file. Only one size of a scene is kept. A film that was improved has a new file name, so phones fetch it again
function drop(u){var h=(store('luqma.films')||[]).filter(function(x){return x!==u});store('luqma.films',h);if(window.caches)caches.open(STORE).then(function(c){c.delete(u)}).catch(function(){});return h}
function got(n,u){var S=SC[n],big=u===S.hi,h=store('luqma.films')||[];if(!big&&F.big()&&h.indexOf(S.hi)>=0)return;
 h=S.src?drop(big?S.src:S.hi):h;if(h.indexOf(u)<0)store('luqma.films',h.concat(u))}
function kept(n){var h=store('luqma.films')||[],S=SC[n];return h.indexOf(S.hi)>=0?S.hi:h.indexOf(S.src)>=0?S.src:null}
// throw away films that no scene uses any more, and make the list match what is really there
function tidy(){return window.caches?caches.open(STORE).then(function(c){return c.keys().then(function(ks){
 var use={},h=[];Object.keys(SC).forEach(function(n){use[SC[n].hi]=1;if(SC[n].src)use[SC[n].src]=1});
 ks.forEach(function(r){var u=new URL(r.url).pathname;if(use[u])h.push(u);else c.delete(r)});store('luqma.films',h)})}).catch(function(){}):Promise.resolve()}
function has(n){return kept(n)===F.file(n)}
// the scenes that can play right now without a connection
F.kept=function(){return Object.keys(SC).filter(function(n){return F.can(n)&&kept(n)})};
F.warm=function(n){var u=F.file(n);return F.can(n)?film(u,n).catch(function(){}):Promise.resolve()};
// quietly put the next few scenes on the phone: the rest of this part of the day, then the parts that follow
F.stock=function(part,max){
 var o=/ram|ift|suh/.test(part)?['suhoor','ramadan','iftar','bed']:['morning','plain','evening','bed'],i=o.indexOf(part),L=list(part).slice();
 for(var k=1;k<4;k++)L=L.concat(list(o[(Math.max(0,i)+k)%4]));
 return tidy().then(function(){
  L=L.filter(function(n,j){return L.indexOf(n)===j&&F.can(n)&&!has(n)}).slice(0,max||3);
  return L.reduce(function(p,n){return p.then(function(){return document.hidden?0:F.warm(n)})},Promise.resolve())})};

function rgb(h){h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');return[0,2,4].map(function(i){return parseInt(h.slice(i,i+2),16)/255})}
function toLin(x){return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)}
function toS(x){x=Math.max(0,Math.min(1,x));return x<=.0031308?x*12.92:1.055*Math.pow(x,1/2.4)-.055}
// the cover's colour in light: the theme colour, and a calmer version of it in dark mode
function cover(hex,dark,S){return rgb(hex).map(function(x){return toLin(x)*(dark?S.dk:1)})}
F.base=function(n,hex,dark){var S=SC[n],b=S.bg;return'rgb('+cover(hex,dark,S).map(function(x,i){return Math.round(toS(x*b[0]+b[i+1])*255)}).join(',')+')'};

var VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',
 FS='precision highp float;varying vec2 v;uniform sampler2D T;uniform vec3 C;uniform float R,K,P,J,N;uniform vec4 B;uniform vec3 M;'+
 'vec3 L(vec3 x){return mix(x/12.92,pow((x+.055)/1.055,vec3(2.4)),step(.04045,x));}'+
 'vec3 S(vec3 x){return mix(x*12.92,1.055*pow(max(x,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,x));}'+
 'void main(){vec2 q=v*B.xy+B.zw;float g=0.;'+
 // a knock from behind: the paper bulges towards you
 'if(K>0.){vec2 d=(q-vec2(.5,.47))*vec2(.4615,1.);float h=exp(-dot(d,d)/.006);q-=(q-vec2(.5,.47))*h*K*.14;g=dot(-d,vec2(.6,.8))*h*K*7.;}'+
 'q.x=clamp(q.x+J,.0015,.9985);q.y=clamp(q.y,.001,.999);vec3 c;float a=1.;'+
 'if(P>.5){c=texture2D(T,vec2(q.x*.5,q.y)).rgb;a=clamp((texture2D(T,vec2(.5+q.x*.5,q.y)).g-.02)/.95,0.,1.);}else c=texture2D(T,q).rgb;'+
 'vec3 u=min(c/max(a,.05),vec3(1.));float x=max(u.g,u.b),s=(x-u.r)/(x+.02),m=clamp((s-M.x)/M.y,0.,1.)*clamp((x-.045)/.06,0.,1.)*M.z;'+
 'float k=dot(L(u),vec3(.2126,.7152,.0722))/R*(1.+g);float h=clamp(k-1.6,0.,4.)*.06;vec3 y=S(clamp(C*k+h,0.,1.));'+
 // clear glass only takes a hint of the colour: the paler the pixel was, the paler it stays
 'if(N>0.)y=mix(S(vec3(clamp(dot(C,vec3(.2126,.7152,.0722))*k+h,0.,1.))),y,clamp(s/N,0.,1.));'+
 'u=mix(u,y,m);u+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/200.;gl_FragColor=vec4(clamp(u,0.,1.)*a,a);}';

function program(gl){
 var p=gl.createProgram();
 [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);gl.attachShader(p,h)});
 gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null}

/* o: sp (the layer), color, dark, sound, and what to do when: prep (app is ready, put the page underneath), reveal (the cover opens),
   done (she has left, or it was skipped: early is true), fail (never started: play something else) */
F.start=function(n,o){
 var S=SC[n],sp=o.sp,cv=document.createElement('canvas'),d=Math.min(window.devicePixelRatio||1,3),gl=null;
 cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';
 try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'})}catch(e){}
 var p=gl&&program(gl);if(!p)return false;
 gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');var al=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])});
 var U=function(k){return gl.getUniformLocation(p,k)},uK=U('K'),uP=U('P'),uJ=U('J'),uR=U('R'),C=cover(o.color,o.dark,S),fa=720/1560,sa=cv.width/cv.height;
 gl.uniform3f(U('C'),C[0],C[1],C[2]);var mk=S.m||[.16,.3];gl.uniform3f(U('M'),mk[0],mk[1],mk[2]||1);gl.uniform1f(U('N'),S.pale||0);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);
 if(sa<fa)gl.uniform4f(U('B'),sa/fa,1,(1-sa/fa)/2,0);else gl.uniform4f(U('B'),1,fa/sa,0,(1-fa/sa)*.5);

 var t0=performance.now(),ready=false,prepped=0,playing=false,held=0,open=false,over=false,video=false,skip=false,raf=0,url=null,cb=null,last=-1,lastMove=t0,have=false,gone=false,file=F.file(n),fresh=true,upAt=0,fr=0,frT=0,prev=0,UA=navigator.userActivation,loud=!!o.sound&&(!UA||UA.hasBeenActive),im=new Image(),vd=document.createElement('video');
 // iPhone only lets a page make a sound after a touch: with one (replayed from the settings) she has her own sound, without one she plays silently
 vd.muted=!loud;vd.playsInline=true;vd.setAttribute('playsinline','');vd.preload='auto';vd.disableRemotePlayback=true;
 if(loud){try{if(navigator.audioSession)navigator.audioSession.type=o.silent?'playback':'ambient'}catch(e){}try{vd.load()}catch(e){}}
 vd.style.cssText='position:absolute;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';
 sp.innerHTML='';sp.appendChild(vd);sp.appendChild(cv);

 function put(x){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,x);have=true}
 function paint(k,j){gl.uniform1f(uR,video&&file===S.src?S.ref:S.r2||S.ref);gl.uniform1f(uK,k);gl.uniform1f(uJ,j);gl.uniform1f(uP,video?1:0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 function stop(){over=true;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',seen);try{vd.pause()}catch(e){}
  setTimeout(function(){vd.removeAttribute('src');try{vd.load()}catch(e){}if(url)URL.revokeObjectURL(url);var x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()},900)}
 // fewer than 24 pictures a second with the large file, twice in a row: use the small ones for a while
 function finish(early){if(over)return;if(file===S.hi&&frT>1500){var q=frT/fr>42?(store('luqma.slow')||0)+1:0;if(q>1){store('luqma.lite',Date.now());q=0}store('luqma.slow',q)}stop();F.on=null;if(!prepped)o.prep();if(!open){open=true;o.reveal()}o.done(early,cb||function(){})}
 function fail(why){if(over)return;stop();F.on=null;F.why=String(why||'');o.fail(ready?cb||function(){}:null)}
 function seen(){prev=0;if(!document.hidden&&!over&&playing&&!held&&vd.paused)vd.play().catch(function(){});lastMove=performance.now()}
 document.addEventListener('visibilitychange',seen);

 // knock, knock: what you see while the film is still loading
 function knock(s){s-=.35;if(s<0)return 0;s%=1.7;var f=function(a){var x=(s-a)/.17;return x>0&&x<1?Math.sin(Math.PI*Math.pow(x,.6)):0};return Math.max(f(0),f(.24)*.85)}

 function frame(now){
  if(over)return;raf=requestAnimationFrame(frame);
  var t=vd.currentTime||0,k=0,j=0;
  if(open&&!held&&prev){fr++;frT+=now-prev}prev=now;
  if(playing&&vd.readyState>=2&&t!==last&&(fresh||!video||now-upAt>30)){last=t;lastMove=upAt=now;fresh=false;try{put(vd);video=true}catch(e){return fail(e)}}
  if(ready&&!prepped){prepped=now;o.prep()}
  if(skip&&ready&&now-prepped>60)return finish(true);
  if(!video)k=S.knock?knock((now-t0)/1000):0;
  else{
   // it waits here until the page behind the cover is ready
   if(!held&&!open&&t>=S.hold&&!(prepped&&now-prepped>90)){held=now;vd.pause();if(t>S.hold+.07)try{vd.currentTime=S.hold}catch(e){}}
   if(held){j=S.shake?Math.sin(now/21)*.0011:0;lastMove=now;if(prepped&&now-prepped>90&&now-held>60){held=0;vd.play().catch(function(e){finish(true)})}}
   if(!open&&!held&&prepped&&t>=S.open-.06){open=true;o.reveal()}
   if(vd.ended||t>=S.end)return finish(false)}
  if(have)paint(k,j);
  // never get stuck
  if(ready&&!video&&(gone||now-t0>6500))return finish(true);
  if(video&&!held&&now-lastMove>1600)return finish(true);
  if(now-t0>20000)return finish(true)}

 im.onload=function(){if(!video&&!over)try{put(im);paint(0,0)}catch(e){}};im.src=S.still;
 vd.addEventListener('playing',function(){if(!playing){playing=true;lastMove=performance.now()}});
 if(vd.requestVideoFrameCallback)(function next(){vd.requestVideoFrameCallback(function(){fresh=true;if(!over)next()})})();
 // the large file did not work on this phone: remember it and go on with the small one
 function lesser(e){if(over)return;if(file!==S.hi||playing)return fail(e&&e.name);store('luqma.lite',Date.now());drop(S.hi);if(!S.src)return fail('file');swap(S.src)}
 function swap(u){file=u;if(url)URL.revokeObjectURL(url);url=null;load()}
 vd.addEventListener('error',function(){if(!playing&&vd.getAttribute('src'))lesser(vd.error)});
 function load(){var mine=file,k=kept(n);
  // a slow connection, and the other size is already here: play that one now and keep the better one for next time
  if(k&&k!==mine)setTimeout(function(){if(!over&&!url&&file===mine)swap(k)},3200);
  film(mine,n).then(function(b){if(over||url||file!==mine)return;
  url=URL.createObjectURL(b);vd.src=url;var my=url;
  (function go(){var g=vd.play();if(g&&g.catch)g.catch(function(e){if(playing||over||url!==my)return;if(e&&e.name==='NotAllowedError'){if(!vd.muted){vd.muted=true;return go()}return fail(e.name)}if(e&&e.name!=='AbortError')lesser(e)})})()
 }).catch(function(e){if(over||url||file!==mine)return;F.miss=String(e);if(k&&k!==mine)return swap(k);if(mine===S.hi&&!/Failed|Load|network|connection/i.test(F.miss))return lesser(e);if(performance.now()-t0<2500)fail('file');else gone=true})}
 load();
 raf=requestAnimationFrame(frame);
 F.on={name:n,video:vd,skip:function(){skip=true}};
 F.ready=function(f){if(ready)return;ready=true;cb=f||null};
 return true};
F.ready=function(){};
})();
