const sets={birthday:{name:'Персиковое настроение',price:'2 900 ₽'},kids:{name:'Динозаврик и друзья',price:'3 600 ₽'},love:{name:'Вместо тысячи слов',price:'3 200 ₽'},newyear:{name:'Хвойная сказка',price:'4 500 ₽'}};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function filter(category){let count=0;document.querySelectorAll('.product').forEach(p=>{p.hidden=category!=='all'&&p.dataset.category!==category;if(!p.hidden)count++});document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));document.querySelector('#filter-status').textContent=`Показано наборов: ${count}`}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)));
document.querySelectorAll('[data-filter-link]').forEach(a=>a.addEventListener('click',()=>filter(a.dataset.filterLink)));
document.querySelectorAll('[data-select]').forEach(b=>b.addEventListener('click',()=>{const item=sets[b.dataset.select];if(!item)return;const selected=document.querySelector('#selected-set');selected.textContent=`Выбран набор «${item.name}» — ${item.price}.`;document.querySelector('#contacts').scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'center'});selected.focus({preventScroll:true})}));
document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.mobile-menu').open=false}));
let scheduled=false;
function parallax(){scheduled=false;document.querySelectorAll('[data-depth]').forEach(el=>{if(reduce.matches){el.style.transform='none';return}const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const y=Math.max(-12,Math.min(12,(innerHeight/2-r.top)*Number(el.dataset.depth)));el.style.transform=`translateY(${y}px)`})}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(parallax)}},{passive:true});reduce.addEventListener('change',parallax);
