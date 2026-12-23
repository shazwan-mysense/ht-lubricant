/* HT Lubricant: header, reveals, slider, accordion, parallax, video, form */
(function(){
var d=document,$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))},nav=d.querySelector('.nav'),dark=nav.hasAttribute('data-over');
/* header colour after 60px */
function onS(){if(dark)nav.classList.toggle('over',window.scrollY<=60&&!nav.classList.contains('mo'))}
/* parallax: wide photos drift from +40 to -40 */
var px=$('[data-px]').map(function(e){return{e:e,b:e.parentNode,y:null}}),run=false,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function goal(o){var r=o.b.getBoundingClientRect(),h=innerHeight,t=(h-r.top)/(h+r.height);return 40-80*Math.max(0,Math.min(1,t))}
function tick(){var more=false,g=px.map(goal);px.forEach(function(o,i){if(o.y===null)o.y=g[i];o.y+=(g[i]-o.y)*.12;if(Math.abs(g[i]-o.y)>.1)more=true;o.e.style.transform='translate3d(0,'+o.y.toFixed(2)+'px,0)'});if(more)requestAnimationFrame(tick);else run=false}
function kick(){if(px.length&&!still&&!run){run=true;requestAnimationFrame(tick)}}
addEventListener('scroll',function(){onS();kick()},{passive:true});addEventListener('resize',function(){kick();sizeMenu()});
/* reveals */
var rs=$('[data-r]');if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.05,rootMargin:'0px 0px -5% 0px'});rs.forEach(function(e){io.observe(e)})}else rs.forEach(function(e){e.classList.add('on')});
/* products dropdown: hover, focus, touch */
$('.dd').forEach(function(x){var a=x.querySelector('a'),t;function o(v){clearTimeout(t);x.classList.toggle('open',v);a.setAttribute('aria-expanded',v)}
x.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')o(true)});x.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')t=setTimeout(function(){o(false)},120)});
var tp='';a.addEventListener('pointerdown',function(e){tp=e.pointerType});a.addEventListener('click',function(e){if(tp&&tp!=='mouse'&&!x.classList.contains('open')){e.preventDefault();o(true)}});
x.addEventListener('focusin',function(){if(!tp||tp==='mouse')o(true)});x.addEventListener('focusout',function(e){if(!x.contains(e.relatedTarget))o(false)});x.addEventListener('keydown',function(e){if(e.key==='Escape'){o(false);a.focus()}});d.addEventListener('pointerdown',function(e){if(!x.contains(e.target))o(false)})});
/* phone menu */
var bg=d.querySelector('.brg'),mob=d.querySelector('.mob');function sizeMenu(){nav.style.setProperty('--mh',(56+mob.scrollHeight)+'px')}
function menu(v){sizeMenu();nav.classList.toggle('mo',v);bg.setAttribute('aria-expanded',v);bg.setAttribute('aria-label',v?'Close menu':'Open menu');onS()}
bg.addEventListener('click',function(){menu(!nav.classList.contains('mo'))});d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('mo')){menu(false);bg.focus()}});d.addEventListener('pointerdown',function(e){if(nav.classList.contains('mo')&&!nav.contains(e.target))menu(false)});matchMedia('(min-width:992px)').addEventListener('change',function(){menu(false)});
/* accordion: one open at a time per list */
$('.qa button').forEach(function(b){b.addEventListener('click',function(){var q=b.parentNode,on=!q.classList.contains('open');$('.qa.open',q.closest('[data-acc]')).forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});q.classList.toggle('open',on);b.setAttribute('aria-expanded',on)})});
/* slider */
$('[data-sl]').forEach(function(s){var v=s.querySelector('.vp'),t=s.querySelector('.trk'),c=$('.fc',t),b=$('.ctl button',s),i=0;
function per(){return innerWidth>991?2:1}function max(){return Math.ceil(c.length/per())-1}
function go(n){i=Math.max(0,Math.min(max(),n));t.style.transform='translateX('+(-i*(v.clientWidth+20))+'px)';b[0].disabled=i===0;b[1].disabled=i===max();c.forEach(function(x,k){x.toggleAttribute('inert',Math.floor(k/per())!==i)})}
b[0].addEventListener('click',function(){go(i-1)});b[1].addEventListener('click',function(){go(i+1)});addEventListener('resize',function(){go(i)});
var x0=null,y0;v.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY});addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.clientY-y0))go(i+(dx<0?1:-1));x0=null});addEventListener('pointercancel',function(){x0=null});go(0)});
/* videos: play only while seen */
var vo='IntersectionObserver'in window&&new IntersectionObserver(function(es){es.forEach(function(x){var v=x.target;if(x.isIntersecting&&!v.dataset.off&&!still){if(!v.src&&v.dataset.src)v.src=v.dataset.src;var p=v.play();if(p)p.catch(function(){})}else v.pause()})},{rootMargin:'100px'});
$('video').forEach(function(v){v.muted=true;if(vo)vo.observe(v)});
$('.pb').forEach(function(b){var v=b.closest('section').querySelector('video');if(still)b.classList.add('off');b.addEventListener('click',function(){if(v.paused){delete v.dataset.off;if(!v.src)v.src=v.dataset.src;v.play()}else{v.dataset.off=1;v.pause()}var off=!!v.dataset.off;b.classList.toggle('off',off);b.setAttribute('aria-label',off?'Play video':'Pause video')})});
/* form: preview only, nothing is sent */
$('form.fm').forEach(function(f){var m=f.querySelector('.msg p');function say(t){m.textContent=t;f.classList.add('say')}
f.addEventListener('input',function(e){e.target.classList.remove('bad')});
f.addEventListener('submit',function(e){e.preventDefault();var bad=$('[required]',f).filter(function(x){var no=!x.value.trim()||!x.checkValidity();x.classList.toggle('bad',no);return no});if(bad.length){say('Please fill in the marked fields so we can reply to you.');bad[0].focus();return}
f.classList.remove('say');f.classList.add('load');f.querySelector('.btn').disabled=true;setTimeout(function(){f.classList.remove('load');f.querySelector('.btn').disabled=false;say('This is a design preview, so nothing was sent. Please call 07-335 3663 for now.')},1200)})});
onS();kick();
})();
