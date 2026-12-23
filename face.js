/* Rumanah's live face. Each sheet in /w holds the small pictures of a few expressions; they are played here on a canvas.
   Until the sheet has arrived the still picture under the canvas is shown.
   new Face(canvas,'home', 'chat' or 'hi': the last one is all of her, waving): play(name) shows an expression once, loop(name) until the next order, rest() blinks now and then. */
(function(){
'use strict';
var P=1000/24,sheets={},SETS={ // "from-to:time", the time in 1/24 second for each picture
 home:{src:'/w/rm-home-1.webp',w:192,h:215,c:13,a:{
  idle:'0:1',blink:'1-5:1',look:'6:3 7-9:2 10-11:4 12:3 13-19:1 20:2 21-23:4 24:1 25:2 26-28:1 29-30:2',laugh:'31-61:2',
  wink:'62-66:1 67-71:3 70-67:3 66-62:1',wow:'1-2:1 72-77:1 78-81:4 82-86:1 4-5:1 87:1',dizzy:'1-2:1 88-104:2 4-5:1 87:1',
  yawn:'1-2:1 105-131:2',yum:'1-2:1 120-123:1 122-120:1 121-123:1 122-121:1 120-131:2'}},
 hi:{src:'/w/rm-hi-1.webp',w:264,h:276,c:6,a:{idle:'0:1',wave:'1-10:1 0:1 1-10:1 0:1 1-10:1 0:1'}},
 chat:{src:'/w/rm-chat-1.webp',w:264,h:295,c:11,a:{
  idle:'0:1',blink:'1-5:1',thinkIn:'6-14:2',think:'15:2 16-21:6 22:4 23:2 24-28:1 29-32:2 33-39:6 40:4',thinkOut:'41-50:2',
  talk:'51-58:1 57-52:1',sorryIn:'59-76:2',sorry:'77-90:1 91:6 92-94:1',sorryOut:'95-98:2 57:2 55:2 53:2 51:2 99-101:2'}}};
function table(t){var o=[];t.split(' ').forEach(function(p){var r=p.split(':'),k=+r[1],e=r[0].split('-'),a=+e[0],b=e[1]===undefined?a:+e[1],d=b<a?-1:1;for(var i=a;;i+=d){o.push([i,k*P]);if(i===b)break}});return o}
Object.keys(SETS).forEach(function(s){var a=SETS[s].a;Object.keys(a).forEach(function(n){a[n]=table(a[n])})});
function calm(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
function sheet(k){return sheets[k]||(sheets[k]=new Promise(function(ok,no){
 var i=new Image();i.onload=function(){(i.decode?i.decode().catch(function(){}):Promise.resolve()).then(function(){ok(i)})};
 i.onerror=function(){delete sheets[k];no(Error('face'))};i.src=SETS[k].src}))}

function Face(cv,set){this.cv=cv;this.set=set;this.S=SETS[set];cv.width=this.S.w;cv.height=this.S.h;this.x=cv.getContext('2d');this.im=null;this.at=-1;this.now='';this.busy=false;this.wait=0;this.raf=0;this.idle=null}
Face.sets=SETS;Face.fetch=sheet;
Face.prototype={
 load:function(){var f=this;return f.ld||(f.ld=sheet(f.set).then(function(i){f.im=i;f.draw(0);f.cv.classList.add('on');if(!f.now)f.rest();return f},function(e){f.ld=null;throw e}))},
 seen:function(){return !document.hidden&&this.cv.isConnected&&this.cv.getClientRects().length>0},
 // k: how far the new picture has come in over the old one, when one expression is cut short by the next
 draw:function(i,old,k){var S=this.S,x=this.x,im=this.im,g=function(n){x.drawImage(im,n%S.c*S.w,(n/S.c|0)*S.h,S.w,S.h,0,0,S.w,S.h)};
  x.clearRect(0,0,S.w,S.h);if(old>=0&&k<1){g(old);x.globalAlpha=k}g(i);x.globalAlpha=1;this.at=i},
 go:function(n,loop,then){var f=this,a=f.S.a[n];if(!a)return f;
  if(!f.im){var t=performance.now();f.now=n;f.load().then(function(){if(f.now===n&&performance.now()-t<900)f.go(n,loop,then);else if(f.now===n){f.rest();if(then)then()}},function(){});return f}
  clearTimeout(f.wait);if(calm()&&!loop){f.now=n;f.busy=false;f.wait=setTimeout(function(){f.rest();if(then)then()},900);return f}
  f.old=f.busy&&f.at!==a[0][0]?f.at:-1;f.t0=f.t=performance.now();f.now=n;f.A=a;f.L=loop;f.then=then||null;f.i=0;f.busy=true;f.last=-1;cancelAnimationFrame(f.raf);
  (function tick(){var now=performance.now(),A=f.A;f.raf=requestAnimationFrame(tick);
   while(now-f.t>=A[f.i][1]){f.t+=A[f.i][1];if(++f.i>=A.length){if(f.L){f.i=0;if(now-f.t>400)f.t=now;if(!f.cv.isConnected){cancelAnimationFrame(f.raf);f.busy=false;f.now='';return}}else{cancelAnimationFrame(f.raf);var d=f.then;f.rest();if(d)d();return}}}
   var k=f.old>=0?(now-f.t0)/130:1;if(f.last!==f.i||k<1||f.old>=0){f.draw(A[f.i][0],f.old,k);f.last=f.i;if(k>=1)f.old=-1}})();return f},
 play:function(n,then){return this.go(n,false,then)},
 loop:function(n){return this.go(n,true)},
 rest:function(){var f=this;clearTimeout(f.wait);cancelAnimationFrame(f.raf);f.now='rest';f.busy=false;if(f.im&&f.at!==0)f.draw(0);if(calm())return f;
  f.wait=setTimeout(function(){if(f.temp&&!f.cv.isConnected)return f.stop();if(!f.seen())return f.rest();var n=f.idle&&f.idle()||'blink';f.play(n,n==='blink'&&Math.random()<.2?function(){f.play('blink')}:null)},1700+Math.random()*3300);return f},
 stop:function(){clearTimeout(this.wait);cancelAnimationFrame(this.raf);this.now='';this.busy=false;return this}};
window.Face=Face})();
