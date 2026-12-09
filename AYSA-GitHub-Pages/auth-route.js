// The hosting service serves the main document reliably. Keep auth screens on
// its hash routes and isolate their design inside an embedded, local document.
(()=>{
const authRoutes=new Set(['login','register','role','onboarding','done','signedin','reset','resetdone']);
let frame=null,kind='';
function sync(){const route=location.hash.slice(1),next=authRoutes.has(route)?'auth':['creator','client'].includes(route)?route:'';if(next){
 if(frame&&kind!==next){frame.remove();frame=null;}if(!frame){kind=next;frame=document.createElement('iframe');frame.title=next==='auth'?'AYSA — Вход и регистрация':'AYSA — Личный кабинет';frame.id='aysa-auth-frame';frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;height:100dvh;border:0;z-index:2147483000;background:#e2e4f2;';frame.srcdoc=JSON.parse(document.getElementById(next==='auth'?'aysa-auth-source':'aysa-dashboard-source').textContent);document.body.append(frame);document.body.classList.add('auth-open');document.documentElement.style.overflow='hidden';document.querySelectorAll('body>main,body>nav').forEach(el=>el.inert=true);}
 }else if(frame){frame.remove();frame=null;document.body.classList.remove('auth-open');document.documentElement.style.overflow='';document.querySelectorAll('body>main,body>nav').forEach(el=>el.inert=false);const lang=localStorage.getItem('aysa-lang');if(['ru','kk','en'].includes(lang)&&document.documentElement.lang!==lang)document.querySelector(`.nav [data-lang="${lang}"]`)?.click();requestAnimationFrame(()=>{const target=document.getElementById(route||'home');if(target)target.scrollIntoView({block:'start'});else scrollTo(0,0)})}}
addEventListener('hashchange',sync);sync();
})();
