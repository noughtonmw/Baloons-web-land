/* One observer; early hero guard, bounded letter timing, fail-open content. */
(()=>{
 const root=document.documentElement,boot=window.__heroBoot,motion=matchMedia('(prefers-reduced-motion: reduce)');
 const tracked=new Set(),heroElements=[];let observer;
 function release(){root.classList.remove('hero-boot');if(boot)clearTimeout(boot.timer)}
 function show(el,immediate=false){if(!el)return;if(immediate)el.classList.add('reveal-now');el.classList.remove('reveal-pending');tracked.delete(el);observer?.unobserve(el)}
 function failOpen(){root.classList.add('hero-fail-open');release();for(const el of [...tracked])show(el,true);observer?.disconnect()}
 if(motion.matches||!('IntersectionObserver' in window)){release();return}
 const animateHero=!!boot&&!boot.expired&&root.classList.contains('hero-boot'),mobile=matchMedia('(max-width:700px)').matches;
 function readable(node){return node.nodeType===3?node.textContent:node.tagName==='BR'?' ':node.getAttribute?.('aria-hidden')==='true'?' ':[...node.childNodes].map(readable).join('')}
 function heroStep(el){if(el.tagName==='H1')return 0;if(el.classList.contains('hero-subtitle'))return 250;if(el.classList.contains('hero-catalog'))return document.body.classList.contains('v13-a')&&matchMedia('(orientation:portrait)').matches?750:550;if(el.closest('.hero-benefits'))return document.body.classList.contains('v13-a')&&matchMedia('(orientation:portrait)').matches?450:800;if(el.closest('.promo-row'))return 1050;if(el.closest('.hero-quick'))return 1250;return 100}
 function delay(el){return Math.round(heroStep(el)*(mobile ? .84 : 1))}
 function showSection(){if(!location.hash)return;let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return}if(!target)return;show(target,true);target.querySelectorAll('[data-reveal]').forEach(el=>show(el,true));for(let p=target.parentElement;p;p=p.parentElement)if(p.hasAttribute('data-reveal'))show(p,true)}
 try{
  observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)show(entry.target)},{rootMargin:'0px 0px 140px 0px',threshold:.01});
  const textTargets=[...document.querySelectorAll('h1,h2,.hero-subtitle,.promo-row a,.hero-benefits li>span,.catalog-invitation,.hero-catalog')].filter(el=>!el.closest('dialog')&&el.textContent.trim().length<=180&&(!el.closest('.hero')||animateHero));
  for(const target of textTargets){const label=(target.getAttribute('data-reveal-label')||readable(target)).replace(/\s+/g,' ').trim(),hero=!!target.closest('.hero');let index=0;
   function split(parent){for(const node of [...parent.childNodes]){if(node.nodeType===3){const fragment=document.createDocumentFragment();for(const part of node.textContent.split(/(\s+)/)){if(!part)continue;if(/^\s+$/.test(part)){fragment.append(document.createTextNode(part));continue}const word=document.createElement('span');word.className='reveal-word';word.setAttribute('aria-hidden','true');for(const char of Array.from(part)){const letter=document.createElement('span');letter.className='reveal-char';letter.textContent=char;letter.style.setProperty('--char-delay',`${Math.min(index++*(hero?7:6),hero?(mobile?110:180):120)}ms`);word.append(letter)}fragment.append(word)}node.replaceWith(fragment)}else if(node.nodeType===1&&node.tagName!=='BR'&&node.getAttribute('aria-hidden')!=='true')split(node)}}
   split(target);if(['H1','H2','A','BUTTON'].includes(target.tagName))target.setAttribute('aria-label',label);else{const accessible=document.createElement('span');accessible.className='sr-only';accessible.textContent=label;target.append(accessible)}
   target.classList.add('reveal-heading');target.setAttribute('data-reveal','text');if(hero)target.style.setProperty('--step-delay',`${delay(target)}ms`);
  }
  const groups=[...document.querySelectorAll('.hero-quick a,.discount-badge,.hero-benefits svg,.hero-benefits img,.hero-catalog,.hero-art,.section-heading>p,.occasion,.filters,.product,.winter-copy>p,.winter-offer,.winter-copy>.button,.steps li,.questions details,.contacts-copy>p,.contact-order,.contacts-photo,.footer>div,.footer>p,.footer>a')].filter(el=>!el.closest('.hero')||animateHero);
  const sections=new Map();
  groups.forEach(el=>{const section=el.closest('section,footer'),index=sections.get(section)||0;sections.set(section,index+1);const hero=!!el.closest('.hero'),step=hero?delay(el):Math.min(index*65,260);el.classList.add('reveal-group');el.style.setProperty('--step-delay',`${step}ms`);el.setAttribute('data-reveal','group')});
  for(const el of new Set([...textTargets,...groups])){tracked.add(el);el.classList.add('reveal-pending');if(el.closest('.hero'))heroElements.push(el);else observer.observe(el)}
  if(animateHero)requestAnimationFrame(()=>requestAnimationFrame(()=>{const immediate=boot.expired||motion.matches;release();for(const el of heroElements)show(el,immediate)}));else release();
  showSection();addEventListener('hashchange',showSection);
  document.addEventListener('focusin',event=>{if(event.target.closest?.('.hero')){release();for(const el of heroElements)show(el,true)}for(let p=event.target;p;p=p.parentElement)if(p.hasAttribute?.('data-reveal'))show(p,true)});
  motion.addEventListener('change',()=>{if(motion.matches)failOpen()});
 }catch{failOpen()}
})();
