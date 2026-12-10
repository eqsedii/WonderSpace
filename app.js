(function(){
var d=document,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* loader (logo video) */
var L=$('.loader'),LV=L&&$('video',L),busy=false;
function hold(fn){if(busy)return;busy=true;L.classList.add('on');try{LV.currentTime=0;var p=LV.play();p&&p.catch(function(){})}catch(e){}setTimeout(fn,1400)}
addEventListener('pageshow',function(e){busy=false;L&&L.classList.remove('on')});
d.addEventListener('click',function(e){
 var a=e.target.closest('a[href]');if(!a||a.hasAttribute('data-noload')||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 var h=a.getAttribute('href');if(!h||h.charAt(0)==='#')return;
 var u=new URL(a.href,location.href);
 if(u.origin===location.origin&&u.pathname===location.pathname&&!u.hash){e.preventDefault();scrollTo({top:0,behavior:'smooth'});return}
 e.preventDefault();
 var blank=a.target==='_blank';
 hold(function(){if(blank){var w=open(a.href,'_blank','noopener');busy=false;L.classList.remove('on');if(!w)location.href=a.href}else location.href=a.href});
});
/* nav */
var nav=$('.nav'),bar=$('.bar'),bg=$('.burger'),mn=$('.menu');
function onScroll(){var y=scrollY;nav.classList.toggle('solid',y>40);var h=d.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?y/h*100:0)+'%'}
addEventListener('scroll',onScroll,{passive:true});onScroll();
bg.addEventListener('click',function(){var o=mn.classList.toggle('open');bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':'';d.body.classList.toggle('mo',o)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open'))bg.click()});
$$('.menu a').forEach(function(a){a.addEventListener('click',function(){if(mn.classList.contains('open')){mn.classList.remove('open');bg.classList.remove('open');d.body.style.overflow='';d.body.classList.remove('mo')}})});
/* reveal + counters */
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);
 $$('[data-count]',x.target).concat(x.target.hasAttribute('data-count')?[x.target]:[]).forEach(count)}})},{threshold:.15});
$$('.rv,.steps').forEach(function(n){io.observe(n)});
function count(n){var t=+n.dataset.count,s=n.dataset.suffix||'',t0=null;if(reduce){n.textContent=t+s;return}
 (function f(ts){t0=t0||ts;var p=Math.min((ts-t0)/1600,1);n.textContent=Math.round(t*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(performance.now())}
/* hero: particles, glow, parallax */
var hero=$('.hero');
if(hero&&!reduce){
 var cv=$('canvas',hero),cx=cv.getContext('2d'),W,H,ps=[],vis=true;
 function size(){W=cv.width=hero.offsetWidth;H=cv.height=hero.offsetHeight;ps=[];for(var i=0;i<(W<700?28:60);i++)ps.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.6,v:Math.random()*.5+.15,a:Math.random()*.5+.2,s:Math.random()*6})}
 size();addEventListener('resize',size);
 new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
 (function tick(t){if(vis){cx.clearRect(0,0,W,H);ps.forEach(function(p){p.y-=p.v;p.x+=Math.sin(t/1500+p.s)*.3;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}cx.beginPath();cx.fillStyle='rgba(215,195,250,'+p.a+')';cx.arc(p.x,p.y,p.r,0,7);cx.fill()})}requestAnimationFrame(tick)})(0);
 var gl=$('.glow',hero),lb=$('.logo-box',hero);
 hero.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=hero.getBoundingClientRect();gl.style.opacity=1;gl.style.left=e.clientX-r.left+'px';gl.style.top=e.clientY-r.top+'px';
  var dx=(e.clientX/innerWidth-.5)*14,dy=(e.clientY/innerHeight-.5)*10;lb.style.translate=dx+'px '+dy+'px'});
 hero.addEventListener('pointerleave',function(){gl.style.opacity=0});
 var hv=$('video',hero);addEventListener('scroll',function(){if(scrollY<innerHeight)hv.style.transform='translateY('+scrollY*.25+'px) scale(1.1)'},{passive:true});
}
/* gallery */
var gs=$$('.g');
if(gs.length){
 $$('.filters button').forEach(function(b){b.addEventListener('click',function(){$$('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var f=b.dataset.f;gs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.dataset.c.split(' ').indexOf(f)<0)})})});
 var lbx=$('.lb'),li=$('img',lbx),cur=0,list=[];
 function show(i){list=gs.filter(function(g){return!g.classList.contains('hide')});cur=(i+list.length)%list.length;li.src=list[cur].dataset.full;li.alt=list[cur].dataset.t}
 gs.forEach(function(g){g.addEventListener('click',function(){list=gs.filter(function(x){return!x.classList.contains('hide')});lbx.classList.add('on');d.body.style.overflow='hidden';show(list.indexOf(g))})});
 function close(){lbx.classList.remove('on');d.body.style.overflow=''}
 $('.x',lbx).onclick=close;$('.pv',lbx).onclick=function(){show(cur-1)};$('.nx',lbx).onclick=function(){show(cur+1)};
 lbx.addEventListener('click',function(e){if(e.target===lbx)close()});
 addEventListener('keydown',function(e){if(!lbx.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
 var tx=0;lbx.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});lbx.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1))});
}
/* one film at a time (sound stays on) */
d.addEventListener('play',function(e){var t=e.target;if(!t||t.tagName!=='VIDEO'||!t.controls)return;$$('video[controls]').forEach(function(v){if(v!==t&&!v.paused)v.pause()})},true);
/* contact form -> WhatsApp */
var f=$('#enquiry');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=function(n){return f.elements[n].value.trim()};
 var t='Hello Wonderspace, my name is '+v('name')+'.\nService: '+v('service')+'\nPhone: '+v('phone')+'\nLocation: '+v('location')+'\n\n'+v('msg');
 var u='https://wa.me/254707685136?text='+encodeURIComponent(t);hold(function(){location.href=u})});
})();
