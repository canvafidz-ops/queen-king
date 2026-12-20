(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var hdr=d.querySelector('.hdr'),burger=d.querySelector('.burger'),nav=d.querySelector('.nav');
  function onScroll(){hdr.classList.toggle('solid',window.scrollY>40||nav.classList.contains('open'))}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  burger.addEventListener('click',function(){
    var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);
    burger.setAttribute('aria-label',o?'Tutup menu':'Buka menu');onScroll();
  });
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');onScroll()}});
  /* tab menu */
  var tabs=[].slice.call(d.querySelectorAll('.tab')),panels=[].slice.call(d.querySelectorAll('.panelm'));
  function show(id){
    tabs.forEach(function(t){var on=t.getAttribute('aria-controls')===id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
    panels.forEach(function(p){p.hidden=p.id!==id});
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(t.getAttribute('aria-controls'))});
    t.addEventListener('keydown',function(e){
      var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;
      if(n===null)return;n=(n+tabs.length)%tabs.length;tabs[n].focus();show(tabs[n].getAttribute('aria-controls'));
    });
  });
  /* reveal */
  var rv=[].slice.call(d.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}
})();
