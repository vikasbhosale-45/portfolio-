(function(){
var KEY='portfolioData', D=JSON.parse(JSON.stringify(window.DATA));
try{Object.assign(D,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
D.certificates=D.certificates.map(function(c){return Object.assign({image:''},c)});
var page=document.body.dataset.page, $=function(s){return document.querySelector(s)};
function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function url(u){return /^\s*javascript:/i.test(u)?'#':e(u)}
function link(u,t,c){return '<a class="'+(c||'btn')+'" href="'+url(u)+'" target="_blank" rel="noopener">'+e(t)+'</a>'}
function head(t){return '<div class="head"><h2>'+t+'</h2><div class="bar"></div></div>'}
function sec(t,h){return '<section><div class="wrap">'+head(t)+h+'</div></section>'}
function cards(a,f){return '<div class="grid">'+a.map(function(x){return '<div class="card">'+f(x)+'</div>'}).join('')+'</div>'}
var pages=[['index','home','Home'],['about','about','About'],['journey','journey','Qualification'],['projects','projects','Projects'],['skills','skills','Certificates'],['contact','contact','Contact']];
$('nav').innerHTML='<div class="wrap"><a class="logo mono grad" href="index.html">'+e(D.name.split(' ')[0])+'</a><div class="links"><button type="button" id="theme"></button>'+pages.map(function(p){return '<a href="'+p[0]+'.html"'+(p[1]===page?' class="on"':'')+'>'+p[2]+'</a>'}).join('')+'</div></div>';
var root=document.documentElement, tb=$('#theme');
function isDark(){return root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function label(){tb.textContent=isDark()?'☀️ Light':'🌙 Dark'}
tb.onclick=function(){root.dataset.theme=isDark()?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(x){}label();dispatchEvent(new Event('resize'))};
label();
var ICONS={'html':'html5','css':'css3','javascript':'javascript','react':'react','react.js':'react','java':'java','c':'c','c#':'csharp','c++':'cplusplus','mongodb':'mongodb','express.js':'express','node.js':'nodejs','mysql':'mysql','material-ui':'materialui','bootstrap':'bootstrap','git/github':'git','git':'git','github':'github','tailwind css':'tailwindcss','microsoft sql':'microsoftsqlserver','python':'python','linkedin':'linkedin'};
function icon(n){var k=ICONS[n.toLowerCase().trim()];return '<span class="sym"><b>'+e(n.slice(0,2))+'</b>'+(k?'<img src="https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/'+k+'/'+k+'-original.svg" alt="" onload="this.previousSibling.remove()" onerror="this.remove()">':'')+'</span>'}
function social(s){var i=s.label.toLowerCase()==='instagram'?'<span>📷</span>':icon(s.label);return '<a class="btn soc" href="'+url(s.url)+'" target="_blank" rel="noopener">'+i+e(s.label)+'</a>'}
$('footer').innerHTML='<div>© '+new Date().getFullYear()+' '+e(D.name)+'</div><div>'+D.social.map(function(s){return link(s.url,s.label,'adm')}).join(' ')+'</div><a class="adm" href="admin.html">Admin</a>';

var views={
home:function(){return '<header class="hero"><div class="wrap split"><div class="stage"><div class="halo"></div><div class="ringl"></div><div class="ringl r2"></div><img class="photo" src="'+url(D.photo)+'" alt="Portrait of '+e(D.name)+'"></div><div class="info"><span class="pill mono"><b>●</b> '+e(D.status)+'</span><h1>Hi, I’m <span class="grad">'+e(D.name)+'</span></h1><div class="role mono">I’m a <span id="typed"></span>▍</div><p class="bio">'+e(D.bio)+'</p><div class="btns"><a class="btn fill" href="projects.html">View projects</a><a class="btn" href="contact.html">Get in touch</a></div><div class="stats">'+D.stats.map(function(s){return '<div class="stat"><b class="grad">'+e(s.value)+'</b><span>'+e(s.label)+'</span></div>'}).join('')+'</div><div class="btns socials">'+D.social.map(social).join('')+'</div></div></div></header>'},
about:function(){return sec('About me','<div class="cbox contact"><p>'+e(D.about)+'</p><p><br>🏅 '+e(D.achievement)+'</p><div class="btns">'+link(D.cv,'Download CV','btn fill')+'</div></div>')},
skills:function(){return sec('Skills &amp; Certificates','<div class="sc"><div class="sgrid">'+D.skills.map(function(g){return '<div class="card"><h3>'+e(g.title)+'</h3><div class="tiles">'+g.items.map(function(i){var n=i.split(':')[0];return '<div class="tile">'+icon(n)+'<span>'+e(n)+'</span></div>'}).join('')+'</div></div>'}).join('')+'</div><div class="certs">'+D.certificates.map(function(c){return '<div class="card cert">'+(c.image?'<img class="cimg" src="'+url(c.image)+'" alt="Certificate: '+e(c.title)+'" tabindex="0">':'<span>🏅</span>')+'<div><h3>'+e(c.title)+'</h3><p>'+e(c.text)+'</p>'+(c.link?link(c.link,'View certificate','adm'):'')+'</div></div>'}).join('')+'</div></div>')},
journey:function(){return sec('Qualification','<div class="tl">'+D.journey.map(function(j){return '<div class="ti done"><div class="tic">🎓</div><div><p class="mono">'+e(j.when)+'</p><h3>'+e(j.title)+'</h3><p>'+e(j.text)+'</p></div></div>'}).join('')+'</div>')},
projects:function(){return sec('Projects',cards(D.projects,function(p){return '<div class="pj">'+(p.image?'<img class="thumb" src="'+url(p.image)+'" alt="">':'')+'<div><h3>'+e(p.title)+'</h3><p>'+e(p.text)+'</p>'+(p.link?'<div class="btns">'+link(p.link,'View code')+'</div>':'')+'</div></div>'}))},
contact:function(){return sec('Contact','<div class="cbox contact"><p>✉ <a href="mailto:'+e(D.email)+'">'+e(D.email)+'</a><br>✆ <a href="tel:'+e(D.phone.replace(/\s/g,''))+'">'+e(D.phone)+'</a><br>📍 '+e(D.location)+'</p><div class="btns">'+D.social.map(function(s){return link(s.url,s.label)}).join('')+'</div><form class="form" action="https://api.web3forms.com/submit" method="POST"><br><input type="hidden" name="access_key" value="'+e(D.formKey)+'"><input name="name" placeholder="Your name" required><input name="email" type="email" placeholder="Your email" required><textarea name="message" rows="4" placeholder="Message" required></textarea><button class="btn fill">Send message</button></form></div>')}
};

/* ---------- admin ---------- */
var BLANK={certificates:{image:'',title:'',text:'',link:''},stats:{value:'',label:''},skills:{title:'',items:['']},journey:{when:'',title:'',text:''},projects:{title:'',image:'',text:'',link:''},social:{label:'',url:''},roles:'',items:''};
function el(tag,text,cls){var n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function btn(t,fn,cls){var b=el('button',t,cls||'btn');b.type='button';b.onclick=fn;return b}
function field(obj,k,box){
  var v=obj[k];
  if(Array.isArray(v)){
    var d=el(box.id==='ed'?'details':'fieldset'),list=el('div');
    d.appendChild(el(box.id==='ed'?'summary':'legend',k));d.appendChild(list);
    var draw=function(){list.innerHTML='';v.forEach(function(_,i){var f=el('fieldset');field(v,i,f);f.appendChild(btn('Delete',function(){v.splice(i,1);draw()}));list.appendChild(f)})};
    draw();d.appendChild(btn('Add new',function(){v.push(JSON.parse(JSON.stringify(BLANK[k])));draw()}));box.appendChild(d);
  }else if(typeof v==='object'){Object.keys(v).forEach(function(x){field(v,x,box)})}
  else{
    var l=el('label',typeof k==='number'?'':k),i=el(String(v).length>60?'textarea':'input');
    i.value=v;i.oninput=function(){obj[k]=i.value};l.appendChild(i);box.appendChild(l);
    if(k==='photo'||k==='image'){var up=el('input');up.type='file';up.accept='image/*';
      up.onchange=function(){var img=new Image();img.onload=function(){var s=Math.min(1,(k==='image'?1000:700)/img.width),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);obj[k]=i.value=c.toDataURL(k==='image'?'image/jpeg':'image/webp',.85);URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(up.files[0])};
      box.appendChild(up)}
  }
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D));alert('Saved. Open any page to see the change.')}catch(x){alert('Could not save: images are too large or storage is blocked.')}}
function logged(){return sessionStorage.getItem('admin')==='1'}
function admin(){
  var m=$('main');
  if(!logged()){
    m.innerHTML=sec('Admin login','<form class="form cbox" id="lg"><label>Username<input id="u" required></label><label>Password<input id="p" type="password" required></label><p id="err"></p><button class="btn fill">Log in</button></form>');
    $('#lg').onsubmit=function(ev){ev.preventDefault();if($('#u').value==='admin'&&$('#p').value==='12345'){sessionStorage.setItem('admin','1');admin()}else $('#err').textContent='Wrong username or password.'};
    return;
  }
  m.innerHTML=sec('Edit portfolio','<div class="form"><div id="ed"></div><div class="btns" id="act"></div></div>');
  var box=$('#ed');Object.keys(D).forEach(function(k){field(D,k,box)});
  var a=$('#act');
  a.appendChild(btn('Save changes',save,'btn fill'));
  a.appendChild(btn('Download data.js',function(){var x=el('a');x.href=URL.createObjectURL(new Blob(['window.DATA = '+JSON.stringify(D,null,1)+';\n'],{type:'text/javascript'}));x.download='data.js';x.click()}));
  a.appendChild(btn('Reset to original',function(){if(confirm('Discard all saved changes?')){localStorage.removeItem(KEY);location.reload()}}));
  a.appendChild(btn('Log out',function(){sessionStorage.removeItem('admin');admin()}));
}

document.addEventListener('click',function(ev){var t=ev.target;if(t.classList.contains('big'))t.remove();else if(t.classList.contains('cimg')){var v=el('img','','big');v.src=t.src;v.alt=t.alt;document.body.appendChild(v)}});
document.addEventListener('keydown',function(ev){if(ev.key==='Enter'&&ev.target.classList.contains('cimg'))ev.target.click();if(ev.key==='Escape'){var v=$('.big');if(v)v.remove()}});
if(page==='admin')admin();else $('main').innerHTML=views[page]();
var t=$('#typed');
if(t&&D.roles.length){var w=0,i=0,del=false;(function tick(){var s=D.roles[w%D.roles.length];t.textContent=s.slice(0,i);if(!del&&i>=s.length){del=true;return setTimeout(tick,1400)}if(del&&i<=0){del=false;w++}i+=del?-1:1;setTimeout(tick,del?40:75)})()}


  var cv=document.getElementById('net'),cx=cv.getContext('2d'),N=[],W,H,dpr=Math.min(window.devicePixelRatio||1,2);
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(90,W*H/14000));N=[];
    for(var k=0;k<n;k++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.6+.6})}
  function draw(){
    var rgb=getComputedStyle(document.documentElement).getPropertyValue('--node').trim()||'120,200,255';
    cx.clearRect(0,0,W,H);
    for(var a=0;a<N.length;a++){var p=N[a];
      if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
      cx.fillStyle='rgba('+rgb+',.7)';cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();
      for(var b=a+1;b<N.length;b++){var q=N[b],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;
        if(d<16900){cx.strokeStyle='rgba('+rgb+','+(.22*(1-d/16900))+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}
    if(!still)requestAnimationFrame(draw);
  }
  size();draw();
  addEventListener('resize',function(){size();if(still)draw()});
})();
