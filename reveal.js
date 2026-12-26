/* One observer, one appearance per element. Content stays visible without JS. */
(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(motion.matches||!('IntersectionObserver' in window))return;
 const tracked=new Set();let observer;
 function show(el,immediate=false){if(!el)return;if(immediate)el.classList.add('reveal-now');el.classList.remove('reveal-pending');tracked.delete(el);observer?.unobserve(el)}
 function showSection(){if(!location.hash)return;let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return}if(!target)return;show(target,true);target.querySelectorAll('[data-reveal]').forEach(el=>show(el,true));for(let p=target.parentElement;p;p=p.parentElement)if(p.hasAttribute('data-reveal'))show(p,true)}
 function readable(node){return node.nodeType===3?node.textContent:node.tagName==='BR'?' ':[...node.childNodes].map(readable).join('')}
 try{
  observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)show(entry.target)},{rootMargin:'0px 0px 140px 0px',threshold:.01});
  const headings=[...document.querySelectorAll('h1,h2')].filter(el=>el.textContent.trim().length<=180);
  for(const heading of headings){const label=readable(heading).replace(/\s+/g,' ').trim();let index=0;
   function split(parent){for(const node of [...parent.childNodes]){if(node.nodeType===3){const fragment=document.createDocumentFragment();for(const part of node.textContent.split(/(\s+)/)){if(!part)continue;if(/^\s+$/.test(part)){fragment.append(document.createTextNode(part));continue}const word=document.createElement('span');word.className='reveal-word';word.setAttribute('aria-hidden','true');for(const char of Array.from(part)){const letter=document.createElement('span');letter.className='reveal-char';letter.textContent=char;letter.style.setProperty('--reveal-delay',`${Math.min(index++*7,150)}ms`);word.append(letter)}fragment.append(word)}node.replaceWith(fragment)}else if(node.nodeType===1&&node.tagName!=='BR')split(node)}}
   split(heading);heading.setAttribute('aria-label',label);heading.classList.add('reveal-heading');heading.setAttribute('data-reveal','heading');
  }
  const groups=[...document.querySelectorAll('.promo-row,.hero-benefits li,.catalog-invitation,.hero-catalog,.hero-art,.section-heading>p,.occasion,.filters,.product,.winter-copy>p,.winter-offer,.winter-copy>.button,.steps li,.questions details,.contacts-copy>p,.contact-order,.contacts-photo,.footer>div,.footer>p,.footer>a')];
  const sections=new Map();
  groups.forEach(el=>{const section=el.closest('section,footer'),index=sections.get(section)||0;sections.set(section,index+1);let delay=Math.min(index*65,260);
   if(el.closest('.hero-copy')){if(el.classList.contains('promo-row'))delay=680;else if(el.parentElement.classList.contains('hero-benefits'))delay=790+[...el.parentElement.children].indexOf(el)*110;else if(el.classList.contains('catalog-invitation'))delay=1120;else delay=1220}
   if(el.classList.contains('hero-art'))delay=80;
   el.classList.add('reveal-group');el.style.setProperty('--reveal-delay',`${delay}ms`);el.setAttribute('data-reveal','group');
  });
  for(const el of [...headings,...groups]){tracked.add(el);el.classList.add('reveal-pending');observer.observe(el)}
  showSection();addEventListener('hashchange',showSection);
  document.addEventListener('focusin',event=>{for(let p=event.target;p;p=p.parentElement)if(p.hasAttribute?.('data-reveal'))show(p,true)});
  motion.addEventListener('change',()=>{if(motion.matches){for(const el of [...tracked])show(el,true);observer.disconnect()}});
 }catch{for(const el of tracked)show(el,true);observer?.disconnect()}
})();
