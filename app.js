const sets={birthday:{name:'Персиковое настроение',price:'2 900 ₽'},kids:{name:'Динозаврик и друзья',price:'3 600 ₽'},love:{name:'Вместо тысячи слов',price:'3 200 ₽'},newyear:{name:'Хвойная сказка',price:'4 500 ₽'}};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function filter(category){let count=0;document.querySelectorAll('.product').forEach(p=>{p.hidden=category!=='all'&&p.dataset.category!==category;if(!p.hidden)count++});document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));document.querySelector('#filter-status').textContent=`Показано наборов: ${count}`}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)));
document.querySelectorAll('[data-filter-link]').forEach(a=>a.addEventListener('click',()=>filter(a.dataset.filterLink)));
document.querySelectorAll('[data-select]').forEach(b=>b.addEventListener('click',()=>{const item=sets[b.dataset.select];if(!item)return;const selected=document.querySelector('#selected-set');selected.textContent=`Выбран набор «${item.name}» — ${item.price}.`;document.querySelector('#contacts').scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'center'});selected.focus({preventScroll:true})}));
document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.mobile-menu').open=false;const target=document.querySelector(a.getAttribute('href'));if(target)target.focus({preventScroll:true})}));
let scheduled=false;
const header=document.querySelector('.header'),mobileMenu=document.querySelector('.mobile-menu');
let lastScroll=window.scrollY,direction=0,travel=0;
function showHeader(){header?.classList.remove('header-hidden');travel=0}
function updateHeader(){const y=Math.max(0,window.scrollY),delta=y-lastScroll;lastScroll=y;
 if(!header)return;
 if(y<16||header.contains(document.activeElement)||mobileMenu?.open){showHeader();return}
 const next=Math.sign(delta);if(!next)return;if(next!==direction){direction=next;travel=0}travel+=Math.abs(delta);
 if(travel>=10){header.classList.toggle('header-hidden',direction>0&&y>header.offsetHeight+30);travel=0}
}
header?.addEventListener('focusin',showHeader);mobileMenu?.addEventListener('toggle',()=>{if(mobileMenu.open)showHeader()});
function parallax(){scheduled=false;updateHeader();document.querySelectorAll('[data-depth]').forEach(el=>{if(reduce.matches){el.style.transform='none';return}const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const y=Math.max(-12,Math.min(12,(innerHeight/2-r.top)*Number(el.dataset.depth)));el.style.transform=`translateY(${y}px)`})}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(parallax)}},{passive:true});reduce.addEventListener('change',parallax);
