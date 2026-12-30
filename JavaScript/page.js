// Shared page transitions and restrained cozy motion.
window.fadeTo=(url)=>{const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;if(reduced){window.location.assign(url);return}document.body.classList.remove('cozy-enter');document.body.classList.add('fadeout');window.setTimeout(()=>window.location.assign(url),400)};
const initCozyMotion=()=>{
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;document.body.classList.add('cozy-enter');
 const selector='.page,main,.card-container,.thank-card,.music-card,.hero,.letter-card,.charges,.evidence,.chapter-links,.charge,.evidence>.card,.illustration,.apology-art,.chapter-art';
 const items=[...document.querySelectorAll(selector)].filter(el=>!el.parentElement?.closest('[data-reveal]'));
 if(reduced||!('IntersectionObserver'in window))items.forEach(el=>el.classList.add('is-visible'));
 else{const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -28px 0px'});items.forEach(el=>{el.setAttribute('data-reveal','');observer.observe(el)})}
 document.querySelectorAll('.illustration img,.apology-art,.chapter-art,.hello-kitty-img,.top-img').forEach(el=>el.classList.add('cozy-bob'));
 const art=document.querySelector('.illustration');if(art)art.classList.add('cozy-tape');
 const heading=document.querySelector('h1');if(heading&&!heading.closest('button,a'))heading.classList.add('cozy-twinkle');
 if(!document.querySelector('.hero')&&!reduced){const stage=document.querySelector('main,.page,.outer-container')||document.body;[{g:'♡',t:'8%',l:'7%',d:'0s'},{g:'✦',t:'36%',r:'6%',d:'1.8s'},{g:'♡',t:'76%',l:'9%',d:'3.2s'}].forEach(a=>{const el=document.createElement('span');el.className='cozy-sprinkle';el.setAttribute('aria-hidden','true');el.textContent=a.g;el.style.top=a.t;if(a.l)el.style.left=a.l;if(a.r)el.style.right=a.r;el.style.setProperty('--delay',a.d);stage.appendChild(el)})}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initCozyMotion,{once:true});else initCozyMotion();
document.addEventListener('click',event=>{const link=event.target.closest('a[href]');if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.hasAttribute('download')||(link.target&&link.target.toLowerCase()!=='_self')||link.relList.contains('external'))return;const dest=new URL(link.href,location.href);if(dest.origin!==location.origin||!/\.html$/i.test(dest.pathname))return;event.preventDefault();window.fadeTo(dest.href)});
window.addEventListener('pageshow',()=>{document.body.classList.remove('fadeout');document.body.style.opacity=''});
