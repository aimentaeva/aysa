(()=>{
 const $=id=>document.getElementById(id),stage=$('stage'),story=document.querySelector('.story'),canvas=$('moon'),ctx=canvas.getContext('2d'),hero=$('hero'),problem=$('problem'),fracture=$('fracture'),brand=$('brand'),caption=$('caption'),nav=$('nav');
 const layer=document.createElement('div');layer.className='pearl-visual';layer.setAttribute('aria-hidden','true');layer.innerHTML='<img class="pearl-globe" src="globe.png" alt="" fetchpriority="high"><div class="pearl-region"><img src="region.svg" alt=""></div><div class="pearl-country"><img src="kazakhstan.svg" alt=""></div><div class="pearl-veil"></div><div class="pearl-core"></div>';stage.insertBefore(layer,canvas);
 const globe=layer.querySelector('.pearl-globe'),region=layer.querySelector('.pearl-region'),regionImg=region.querySelector('img'),country=layer.querySelector('.pearl-country'),veil=layer.querySelector('.pearl-veil'),core=layer.querySelector('.pearl-core');
 const locationLabel=document.createElement('div');locationLabel.className='pearl-location';locationLabel.innerHTML='<i></i><span></span><small>48° N / 68° E</small>';stage.append(locationLabel);const locText=locationLabel.querySelector('span');
 const word=brand.querySelector('.wordmark'),solid=word.querySelector('svg'),trace=solid.cloneNode(true);trace.classList.add('pearl-trace');trace.removeAttribute('aria-labelledby');trace.setAttribute('aria-hidden','true');trace.querySelectorAll('defs,title').forEach(x=>x.remove());const paths=[...trace.querySelectorAll('path')];paths.forEach(x=>{x.setAttribute('pathLength','1');x.removeAttribute('fill');x.removeAttribute('stroke');});word.append(trace);const shine=document.createElement('div');shine.className='pearl-shine';word.append(shine);
 const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,ease=(a,b,p)=>{let x=clamp((p-a)/(b-a));return x*x*x*(x*(6*x-15)+10)},reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Reflections live inside the true vector outlines; the navigation logo stays unchanged.
 const svgNS='http://www.w3.org/2000/svg',metalPaths=[...solid.querySelectorAll('path')],metalDefs=solid.querySelector('defs');
 function metalGradient(id,stops){const g=document.createElementNS(svgNS,'linearGradient');g.id=id;g.setAttribute('gradientUnits','userSpaceOnUse');g.setAttribute('spreadMethod','pad');stops.forEach(([offset,color])=>{const s=document.createElementNS(svgNS,'stop');s.setAttribute('offset',offset);s.setAttribute('stop-color',color);g.append(s)});metalDefs.append(g);return g;}
 const silver=metalGradient('aysa-final-silver',[[0,'#617599'],[.19,'#91a4c5'],[.38,'#d2dcef'],[.49,'#f8fbff'],[.54,'#b9c8e5'],[.72,'#7488ae'],[1,'#617599']]);
 const graphite=metalGradient('aysa-final-graphite',[[0,'#202a3c'],[.22,'#283549'],[.39,'#526585'],[.49,'#91a6cf'],[.54,'#c4d1eb'],[.59,'#667b9f'],[.73,'#35455e'],[1,'#202a3c']]);
 metalPaths.forEach((path,i)=>{if(i!==4)path.setAttribute('fill',`url(#${i===0?silver.id:graphite.id})`)});
 function reflectLogo(v,now){const cycle=reduced?.48:(now%9200)/9200,drift=.5-.5*Math.cos(cycle*Math.PI*2),reveal=ease(.76,.92,v),position=mix(255+1080*ease(.76,.92,v),220+1100*drift,reveal);for(const [g,center,width] of [[silver,365+100*Math.sin(cycle*Math.PI*2),350],[graphite,position,465]]){g.setAttribute('x1',center-width*.5);g.setAttribute('y1','378');g.setAttribute('x2',center+width*.5);g.setAttribute('y2','602');}const shimmer=graphite.children[3];shimmer.setAttribute('stop-color',`hsl(${225+14*Math.sin(cycle*Math.PI*2)},35%,68%)`);}
 let w=0,h=0,size=0,mapSize=0,p=0,target=0,raf=0,last=0;const rnd=i=>{let a=Math.sin(i*127.1+311.7)*43758.5453;return a-Math.floor(a)};const particles=Array.from({length:220},(_,i)=>({x:(rnd(i+1)-.5)*.62,y:(rnd(i+220)-.5)*.36,a:rnd(i+440)*Math.PI*2,r:rnd(i+660),delay:rnd(i+880)*.08}));
 // Sample the actual AYSA vector outlines, so the light particles assemble the real mark.
 const logoPoints=Array.from(solid.querySelectorAll('path')).flatMap((path,i)=>{const length=path.getTotalLength(),n=Math.max(18,Math.round(length/7));return Array.from({length:n},(_,j)=>{const q=path.getPointAtLength(length*j/n);return [(q.x-230)/1066,(q.y-378)/224,i]})});
 const orbitGems=Array.from({length:25},(_,i)=>({phase:rnd(800+i)*Math.PI*2,ring:i%3,s:3+Math.pow(rnd(900+i),2)*14,spin:rnd(1000+i)*Math.PI,depth:rnd(1100+i)}));
 // Slowly drifting pearl-light washes behind every final-scene object.
 function aurora(v,now){const opacity=ease(.65,.92,v);if(opacity<.002)return;const t=reduced?0:now*Math.PI*2/19000;ctx.save();ctx.globalAlpha=opacity;ctx.scale(w,h);
  const wash=(x,y,r,hue,sat,light,alpha)=>{const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`hsla(${hue},${sat}%,${light}%,${alpha})`);g.addColorStop(.48,`hsla(${hue},${sat}%,${light}%,${alpha*.62})`);g.addColorStop(1,`hsla(${hue},${sat}%,${light}%,0)`);ctx.fillStyle=g;ctx.fillRect(0,0,1,1)};
  wash(.23+.19*Math.cos(t),.28+.17*Math.sin(t),.76,218+13*Math.sin(t),65,76,.74);
  wash(.77+.13*Math.sin(t+.9),.27+.19*Math.cos(t+.9),.77,258+15*Math.cos(t),55,80,.76);
  wash(.48+.24*Math.sin(t+2),.92-.12*Math.cos(t),.79,226+25*Math.sin(t+1.2),53,72,.64);
  wash(.5+.11*Math.cos(t+1),.46+.10*Math.sin(t+1),.53,228,48,98,.83);
  ctx.restore();}
 function finale(v,now){
  const a=ease(.665,.90,v);if(a<.002)return;const t=reduced?0:now*.00017,cx=w/2,cy=h*.515,rx=Math.min(w*.445,h*.78),ry=Math.min(h*.24,w*.20),rings=[[-.31,1,1], [.29,.95,.82],[-.07,.82,1.22]];
  const point=(angle,k)=>{const [tilt,sx,sy]=rings[k],x=Math.cos(angle)*rx*sx,y=Math.sin(angle)*ry*sy;return [cx+x*Math.cos(tilt)-y*Math.sin(tilt),cy+x*Math.sin(tilt)+y*Math.cos(tilt)]};
  const radial=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.min(w*.48,h*.65));radial.addColorStop(0,'rgba(255,255,255,.68)');radial.addColorStop(.45,'rgba(227,235,255,.38)');radial.addColorStop(.72,'rgba(167,183,230,.15)');radial.addColorStop(1,'rgba(177,184,226,0)');ctx.save();ctx.globalAlpha=a;ctx.fillStyle=radial;ctx.fillRect(0,0,w,h);
  // Translucent, beveled elliptical ribbons: dark underside, spectral body and a white edge.
  rings.forEach(([tilt,sx,sy],k)=>{ctx.save();ctx.translate(cx,cy);ctx.rotate(tilt);const r1=rx*sx,r2=ry*sy,thick=Math.max(4,Math.min(15,h*.013))*(k===2?.46:1);const g=ctx.createLinearGradient(-r1,-r2,r1,r2);g.addColorStop(0,'#f8fbff80');g.addColorStop(.22,'#98addbba');g.addColorStop(.46,'#ffffffed');g.addColorStop(.65,'#b9a8d6a8');g.addColorStop(.84,'#f3edffef');g.addColorStop(1,'#8fa7d890');const ellipse=(x,y)=>{ctx.beginPath();ctx.ellipse(0,y,r1+x,r2+x,0,0,Math.PI*2)};ellipse(0,thick*.3);ctx.lineWidth=thick+3;ctx.strokeStyle='#7f91c32c';ctx.shadowColor='#657aba55';ctx.shadowBlur=18;ctx.stroke();ctx.shadowBlur=0;ellipse(0,0);ctx.lineWidth=thick;ctx.strokeStyle=g;ctx.stroke();ellipse(-thick*.35,-thick*.17);ctx.lineWidth=1.2;ctx.strokeStyle='#ffffffdd';ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,r1,r2,0,t+k*2,t+k*2+.55);ctx.lineWidth=thick*.6;ctx.strokeStyle='#ffffffec';ctx.shadowColor='#fff';ctx.shadowBlur=16;ctx.stroke();ctx.restore()});
  // Floating crystal fragments stay in orbit, with a quieter central area.
  for(const gem of orbitGems){const angle=gem.phase+t*(gem.ring%2?-.6:.6),[x,y]=point(angle,gem.ring),s=gem.s*(.6+.55*Math.sin(angle)*.5+.3);ctx.save();ctx.translate(x,y);ctx.rotate(gem.spin+t*.8);ctx.globalAlpha=a*(.35+.55*gem.depth);const g=ctx.createLinearGradient(-s,-s,s,s);g.addColorStop(0,'#ffffff');g.addColorStop(.43,'#dfe6fa');g.addColorStop(.5,'#9caed6');g.addColorStop(1,'#c5b5e0');ctx.beginPath();ctx.moveTo(0,-s*1.4);ctx.lineTo(s,0);ctx.lineTo(0,s*1.4);ctx.lineTo(-s,0);ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#ffffffd9';ctx.lineWidth=1;ctx.stroke();ctx.beginPath();ctx.moveTo(0,-s*1.4);ctx.lineTo(0,s*1.4);ctx.stroke();ctx.restore()}
  // Fine stardust converges on the sampled paths as the wordmark is revealed.
  const assembly=ease(.665,.87,v),vanish=1-ease(.845,.955,v);if(vanish>.002){const box=solid.getBoundingClientRect(),stageBox=stage.getBoundingClientRect();for(let i=0;i<logoPoints.length;i+=2){const [u,q]=logoPoints[i],j=i%particles.length,s=particles[j],f=ease(s.delay,.91+s.delay,assembly),angle=s.a+t*.5,fromX=cx+Math.cos(angle)*rx*(.68+s.r*.65),fromY=cy+Math.sin(angle)*ry*1.6,tx=box.left-stageBox.left+u*box.width,ty=box.top-stageBox.top+q*box.height,x=mix(fromX,tx,f),y=mix(fromY,ty,f);ctx.globalAlpha=ease(.66,.73,v)*vanish*(.4+s.r*.6);ctx.fillStyle=i%5===0?'#667fc5':'#fff';ctx.beginPath();ctx.arc(x,y,1+s.r*1.7,0,Math.PI*2);ctx.fill();}}
  ctx.restore();
 }
 function update(){target=clamp((scrollY-story.offsetTop)/Math.max(1,story.offsetHeight-stage.offsetHeight));$('progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';if(!raf){last=performance.now();raf=requestAnimationFrame(tick);}}
 function resize(){w=stage.clientWidth;h=stage.clientHeight;size=Math.max(w<760?w*1.46:w*.91,h*.94);mapSize=w<760?w*1.54:Math.max(w,h*1600/950);layer.style.setProperty('--globe-size',size+'px');layer.style.setProperty('--map-size',mapSize+'px');const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw(p);update();}
 const film=document.createElement('video');
 film.muted=true;film.playsInline=true;film.preload='auto';
 film.style.cssText='position:absolute;left:50%;top:50%;transform-origin:50% 54%;mask-image:radial-gradient(ellipse 50% 50%,black 66%,transparent 100%);pointer-events:none';
 layer.append(film);
 let wanted=1.3,requested=-1,ready=false;
 function seekFilm(){
 if(film.readyState>=1&&!film.seeking&&Math.abs(requested-wanted)>.018)film.currentTime=requested=wanted;
 }
 film.onloadedmetadata=seekFilm;
 film.onseeked=()=>{ready=true;seekFilm();if(!raf)raf=requestAnimationFrame(tick)};
 film.src='flow.mp4';
 function draw(v,now=performance.now()){
 stage.style.setProperty('--chapter-blend',ease(.9,1,v));
 // Keep the globe and the classic pearl on the same circular silhouette.
 // The camera retreats first, then the existing surface melts into the pearl.
 const enter=ease(.06,.24,v),shrink=ease(.275,.46,v),morph=ease(.32,.48,v),baseScale=Math.exp(Math.log(w<760?1.65:1.86)*enter),finalY=h*.535,finalR=Math.min(w*.40,h*.40),finalScale=finalR*(315/320)/(.338*size),sc=mix(baseScale,finalScale,shrink),cy=mix(mix(h*.80,h*.52,enter),finalY-.051*size*sc,shrink),cx=w/2-.008*size*sc*(1-shrink),actualY=cy+.051*size*sc;
 fracture.style.top=finalY+'px';
 // A gentle resting motion fades out before the scroll-controlled camera takes over.
 const idle=reduced?0:1-ease(.025,.14,v),phase=now*Math.PI*2/13000,driftX=idle*Math.min(19,w*.013)*Math.sin(phase),driftY=idle*Math.min(12,h*.014)*Math.cos(phase),tilt=idle*2.8*Math.sin(phase+.55),breath=1+idle*.013*Math.sin(phase-.65);
 globe.style.transform=`translate(${-size*.508+.008*size*sc*shrink+driftX}px,${cy-h/2-size*.399+driftY}px) rotate(${-2*Math.sin(Math.PI*enter)*(1-shrink)+tilt}deg) scale(${sc*breath})`;
 globe.style.filter=`drop-shadow(0 0 30px #9aaedf88) brightness(${1+idle*.035*Math.sin(phase+1.1)})`;
 globe.style.opacity=1-ease(.415,.48,v);veil.style.opacity=0;region.style.opacity=0;country.style.opacity=0;core.style.opacity=0;
 const a=1-ease(.025,.15,v),b=ease(.12,.2,v)*(1-ease(.27,.335,v)),c=ease(.395,.47,v)*(1-ease(.59,.665,v)),d=ease(.65,.77,v);hero.style.opacity=a;hero.style.visibility=a<.015?'hidden':'visible';hero.style.transform=`translate(-50%,${-38*(1-a)}px)`;problem.style.opacity=b;problem.style.transform=`translate(-50%,calc(-50% + ${14*(1-b)}px))`;fracture.style.opacity=c;brand.style.opacity=d;caption.style.opacity=1-ease(.03,.15,v);locationLabel.style.opacity=0;
 const travel=ease(.012,.25,v)*(1-shrink);
 wanted=1.3+2.54*travel;
 seekFilm();
 const fh=mix(Math.max(h*.93,Math.min(w*.68,h*1.23)),finalR*3.08,shrink);
 film.style.height=fh+'px';
 film.style.transform='translate(-50%, -54%) translateY('+(mix(mix(h*.32,h*.08,enter),finalY-h/2,shrink)+driftY)+'px) scale('+breath+')';
 film.style.opacity=ready?(1-morph)*(1-.46*b):0;
 if(ready)globe.style.opacity=0;
 const unfold=ease(.67,.88,v),fill=ease(.76,.91,v),copy=ease(.85,.98,v);word.style.transform=`scale(${mix(.78,1,unfold)}) scaleX(${mix(.72,1,unfold)})`;paths.forEach((x,i)=>{let t=ease(.665+i*.014,.84+i*.014,v);x.style.strokeDashoffset=1-t;x.style.opacity=.25+.75*t;});trace.style.opacity=1-fill;solid.style.opacity=fill;shine.style.opacity=0;if(v>.74)reflectLogo(v,now);brand.querySelectorAll('p').forEach(el=>el.style.opacity=copy);brand.querySelector('.reveal-orbits').style.opacity=0;
 ctx.clearRect(0,0,w,h);if(idle>.001){const r=.338*size*sc*breath,gx=cx+driftX,gy=actualY+driftY;ctx.save();ctx.globalAlpha=idle*.22;ctx.beginPath();ctx.arc(gx,gy,r*.97,0,Math.PI*2);ctx.clip();const lx=gx+r*.58*Math.sin(phase),ly=gy-r*.64,light=ctx.createRadialGradient(lx,ly,0,lx,ly,r*.77);light.addColorStop(0,'#ffffffdf');light.addColorStop(.45,'#dce9ff70');light.addColorStop(1,'#ffffff00');ctx.fillStyle=light;ctx.fillRect(gx-r,gy-r,r*2,r*2);ctx.restore();}aurora(v,now);if(v>.32&&typeof window.aysaClassicPearl==='function'){const burst=ease(.605,.81,v),settle=ease(.76,1,v);window.aysaClassicPearl(ctx,w,h,now,morph,burst,settle,{x:cx,y:actualY,r:.338*size*sc/(315/320)});}finale(v,now);}
 function tick(now){const dt=Math.min(60,now-last);last=now;p=reduced?target:mix(p,target,1-Math.exp(-dt/100));if(Math.abs(p-target)<.0003)p=target;draw(p,now);const active=!reduced&&(p<.14||p>.32)&&story.getBoundingClientRect().bottom>0&&!document.hidden;raf=p===target&&!active?0:requestAnimationFrame(tick);}
 addEventListener('resize',resize);addEventListener('scroll',update,{passive:true});resize();
 // Keep the existing page interactions and section entrances.
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(x=>io.observe(x));document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.job').forEach(j=>j.hidden=b.dataset.filter!=='all'&&j.dataset.type!==b.dataset.filter)});const dialog=document.querySelector('dialog');document.querySelectorAll('[data-join]').forEach(b=>b.onclick=()=>location.href='#register');if(dialog){dialog.querySelector('.close').onclick=()=>dialog.close();dialog.querySelector('form').onsubmit=e=>{e.preventDefault();dialog.querySelector('.notice').hidden=false;};}
})();
