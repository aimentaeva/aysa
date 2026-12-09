(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage=document.querySelector('.stage');
  if(!stage)return;
  const field=document.createElement('div');field.className='ambient-field';field.setAttribute('aria-hidden','true');
  const particles=[[12,29,14,.55],[86,31,26,.55],[17,77,10,.48],[77,69,17,.5],[8,59,5,.68],[92,75,9,.55],[31,14,6,.38],[66,12,5,.45],[49,84,10,.38],[89,16,5,.5],[24,53,7,.37],[73,43,4,.7],[5,18,4,.45],[95,48,6,.6],[38,90,4,.55],[58,70,5,.55]];
  particles.forEach(([x,y,size,opacity],i)=>{const el=document.createElement('i');el.style.cssText=`--x:${x}%;--y:${y}%;--size:${size}px;--opacity:${opacity};--duration:${5+i%5*1.3}s;--delay:${-i*.77}s`;field.append(el)});stage.append(field);
  if(reduced)return;
  const visuals=[...document.querySelectorAll('.visual')];
  let visible=new Set();const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target)}),{rootMargin:'120px'});visuals.forEach(el=>{observer.observe(el);el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty('--tilt-x',`${(0.5-y)*9}deg`);el.style.setProperty('--tilt-y',`${(x-.5)*12}deg`);el.style.setProperty('--spot-x',`${x*100}%`);el.style.setProperty('--spot-y',`${y*100}%`)});el.addEventListener('pointerleave',()=>{el.style.setProperty('--tilt-x','0deg');el.style.setProperty('--tilt-y','0deg');el.style.setProperty('--spot-x','40%');el.style.setProperty('--spot-y','75%')})});
  function animate(t){for(const el of visible){const i=visuals.indexOf(el);el.style.setProperty('--float',`${Math.sin(t*.0011+i*1.7)*5}px`)}requestAnimationFrame(animate)}requestAnimationFrame(animate);
})();
