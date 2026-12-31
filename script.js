var b=document.querySelector('.burger'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded',false)}});
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var $=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var pr=document.createElement('div');pr.className='prog';document.body.appendChild(pr);
$('h1,h2').forEach(function(h){var n=0,d=document.createElement('div'),lines=h.innerHTML.split(/<br[^>]*>/).map(function(x){d.innerHTML=x;return d.textContent.trim()});h.setAttribute('aria-label',lines.join(' '));h.innerHTML=lines.map(function(l){return l.split(/\s+/).map(function(w){return '<span class="w" aria-hidden="true"><i style="--i:'+(n++)+'">'+w+'</i></span>'}).join(' ')}).join('<br>')});
function count(b){var s=b.textContent.trim();if(!/^\d+$/.test(s))return;var n=+s,p=s.length,t0=performance.now();(function f(t){var k=Math.min((t-t0)/1500,1);b.textContent=String(Math.round(n*(1-Math.pow(1-k,3)))).padStart(p,'0');if(k<1)requestAnimationFrame(f)})(t0)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);if(e.target.matches('.band .wrap>div'))count(e.target.querySelector('b'))})},{threshold:.15});
$('.card,.hs,.pt,.pov,.art,.lead,.acts,.aud,details,.btn.lime,.band .wrap>div,.orbit').forEach(function(el,i){el.classList.add('rv');el.style.setProperty('--d',((i%4)*.09)+'s');io.observe(el)});
$('h1,h2').forEach(function(h){io.observe(h)});
var art=$('.art')[0],sp=document.createElement('div');sp.className='spin';sp.innerHTML='<i class="r r1"><s></s></i><i class="r r2"><s></s></i><i class="r r3"><s></s></i>';art.insertBefore(sp,$('.core')[0]);
art.addEventListener('pointermove',function(e){var r=art.getBoundingClientRect();art.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));art.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});
var lg=$('.logos')[0];lg.innerHTML=lg.innerHTML+lg.innerHTML+lg.innerHTML;lg.classList.add('marq');
var pl=$('.pill');setInterval(function(){pl.forEach(function(p){var y=p.classList.toggle('y');p.textContent=y?'In review':'Submitted'})},2600);
var mb=$('.stats b')[0],mv=24680;setInterval(function(){mv+=1+Math.floor(Math.random()*7);mb.textContent=mv.toLocaleString('en-US')},1800);
$('.dark,.band').forEach(function(s){s.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect();s.style.setProperty('--gx',(e.clientX-r.left)+'px');s.style.setProperty('--gy',(e.clientY-r.top)+'px')})});
if(matchMedia('(hover:hover)').matches)$('.btn,.ghost').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
var wf=$('.wf')[0];function sc(){var h=document.documentElement;pr.style.transform='scaleX('+(scrollY/Math.max(1,h.scrollHeight-innerHeight)).toFixed(4)+')';var r=wf.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height));wf.style.setProperty('--p',p);$('.step').forEach(function(s,i){s.classList.toggle('on',p>i/3+.05)})}
function burst(c){var r=c.getBoundingClientRect(),cols=['#4C1CE0','#171916','#7A55F0'];for(var i=0;i<12;i++){var d=document.createElement('i');d.className='fx';d.style.left=(r.left+r.width/2)+'px';d.style.top=(r.top+30)+'px';d.style.background=cols[i%3];document.body.appendChild(d);var a=Math.PI*(1+i/11),v=70+Math.random()*90;d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*v+'px,'+(Math.sin(a)*v+60)+'px) scale(0)',opacity:0}],{duration:800+Math.random()*400,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=(function(n){return function(){n.remove()}})(d)}}
$('.cards.three .card').forEach(function(c,i){c.style.setProperty('--d',(i*.18)+'s');Array.prototype.forEach.call(c.querySelectorAll('.info>*'),function(e,k){e.style.setProperty('--k',k)});Array.prototype.forEach.call(c.querySelectorAll('li'),function(e,k){e.style.setProperty('--k',k)});
c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',((x-.5)*14).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*10).toFixed(2)+'deg');c.style.setProperty('--gx',(x*100).toFixed(1)+'%');c.style.setProperty('--gy',(y*100).toFixed(1)+'%')});
c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')});
c.addEventListener('animationend',function(e){if(e.target===c&&e.animationName==='deal')burst(c)})});
addEventListener('scroll',sc,{passive:true});sc();
})();

/* page-load curtain */
(function(){
var c=document.querySelector('.curtain');if(!c)return;
function go(){setTimeout(function(){c.classList.add('out');setTimeout(function(){c.classList.add('gone')},2000)},650)}
if(document.readyState==='complete')go();else addEventListener('load',go);
})();

/* smooth inertia scrolling (Lenis) + eased anchor jumps */
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.Lenis)return;
var l=new Lenis({lerp:.09,smoothWheel:true});
function raf(t){l.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
var id=a.getAttribute('href');if(id.length>1){var t=document.querySelector(id);if(t){e.preventDefault();l.scrollTo(t,{offset:-70,duration:1.4})}}})});
})();
