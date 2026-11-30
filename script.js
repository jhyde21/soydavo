// SOYDAVO website concept: scroll animations for browsers without native support
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var native = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  if (reduce || native || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-anim');
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); }, {threshold:0.12, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.rv,.pg,.panel,.clip,.bar').forEach(function(el){ io.observe(el); });
  var out = document.querySelector('.hero-out'), img = document.querySelector('.hero-img'), ticking = false;
  function onScroll(){ var y = window.scrollY, p = Math.min(y/700,1);
    if(out){ out.style.opacity = 1-p; out.style.transform = 'translateY(' + (-80*p) + 'px) scale(' + (1-0.04*p) + ')'; }
    if(img){ img.style.transform = 'scale(' + (1+0.15*Math.min(y/900,1)) + ')'; } ticking = false; }
  window.addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(onScroll);} }, {passive:true});
})();
