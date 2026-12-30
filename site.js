// 92 Logics redesign concept: theme switcher, mobile menu, particles, scroll reveal
(function(){
  var THEMES=[['neon','2050 Neon'],['light','Executive Light'],['nordic','Nordic Minimal'],['warm','Warm Pro']];
  var KEY='92logics-demo-theme';
  var DEF=document.documentElement.getAttribute('data-default-theme')||'neon';
  function valid(t){return THEMES.some(function(x){return x[0]===t})}
  function current(){
    var q=null;try{q=new URLSearchParams(location.search).get('theme')}catch(e){}
    if(valid(q))return q;
    var s=null;try{s=localStorage.getItem(KEY)}catch(e){}
    if(valid(s))return s;
    return valid(DEF)?DEF:'neon';
  }
  function apply(t,save){
    document.documentElement.setAttribute('data-theme',t);
    if(save){try{localStorage.setItem(KEY,t)}catch(e){}}
    document.querySelectorAll('.theme-switch [data-theme]').forEach(function(b){
      var on=b.dataset.theme===t;b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1;
    });
  }
  function buildSwitch(){
    var host=document.getElementById('theme-slot');if(!host)return;
    var g=document.createElement('div');g.className='theme-switch';g.setAttribute('role','radiogroup');g.setAttribute('aria-label','Colour theme');
    g.innerHTML='<span class="ts-label" aria-hidden="true">Theme</span>'+THEMES.map(function(x){return '<button type="button" role="radio" data-theme="'+x[0]+'" aria-checked="false" aria-label="'+x[1]+'" title="'+x[1]+'"><span class="sw sw-'+x[0]+'" aria-hidden="true"></span></button>'}).join('');
    host.appendChild(g);
    var btns=[].slice.call(g.querySelectorAll('button'));
    btns.forEach(function(b,i){
      b.addEventListener('click',function(){apply(b.dataset.theme,true)});
      b.addEventListener('keydown',function(e){
        var d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:(e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0);
        if(!d)return;e.preventDefault();var n=btns[(i+d+btns.length)%btns.length];n.focus();apply(n.dataset.theme,true);
      });
    });
  }
  buildSwitch();
  apply(current(),false);

  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false')});
    nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus()}});
  }

  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=document.querySelectorAll('.reveal');
  if(reduce||!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
  }

  // particle network (decorative)
  var c=document.getElementById('fx');
  if(c&&c.getContext&&!reduce){
    var ctx=c.getContext('2d'),w,h,pts=[];
    function size(){var dpr=Math.min(window.devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*dpr;c.height=h*dpr;c.style.width=w+'px';c.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
      var n=Math.min(60,Math.round(w*h/28000));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25})}
    function frame(){
      var acc=getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#22d3ee';
      ctx.clearRect(0,0,w,h);
      pts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1});
      for(var i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){var dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.hypot(dx,dy);
        if(d<130){ctx.globalAlpha=(1-d/130)*.35;ctx.strokeStyle=acc;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke()}}
      ctx.globalAlpha=.6;ctx.fillStyle=acc;pts.forEach(function(p){ctx.beginPath();ctx.arc(p.x,p.y,1.4,0,Math.PI*2);ctx.fill()});
      ctx.globalAlpha=1;requestAnimationFrame(frame);
    }
    size();addEventListener('resize',size);frame();
  }
})();
