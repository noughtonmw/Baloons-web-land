/* Pure catalog state: known IDs, integer quantities, bounded local persistence. */
globalThis.YarCatalog=(()=>{
 const MAX_FAVORITES=10,MAX_QUANTITY=20,KEY='yarsharik.catalog.stage1.v1';
 const own=(sets,id)=>typeof id==='string'&&Object.prototype.hasOwnProperty.call(sets,id);
 function clean(raw,sets){const favorites=[...new Set(Array.isArray(raw?.favorites)?raw.favorites:[])].filter(id=>own(sets,id)).slice(0,MAX_FAVORITES),cart={};if(raw?.cart&&typeof raw.cart==='object'&&!Array.isArray(raw.cart))for(const[id,n]of Object.entries(raw.cart))if(own(sets,id)&&Number.isInteger(n)&&n>0)cart[id]=Math.min(n,MAX_QUANTITY);return{version:1,favorites,cart}}
 function load(storage,sets){try{const text=storage.getItem(KEY);if(!text)return{data:clean(null,sets),ok:true};const raw=JSON.parse(text);return{data:clean(raw?.version===1?raw:null,sets),ok:true}}catch{return{data:clean(null,sets),ok:false}}}
 function save(storage,data){try{storage.setItem(KEY,JSON.stringify(data));return true}catch{return false}}
 function favorite(data,id,sets){if(!own(sets,id))return false;const i=data.favorites.indexOf(id);if(i>=0)data.favorites.splice(i,1);else{if(data.favorites.length>=MAX_FAVORITES)return false;data.favorites.push(id)}return true}
 function quantity(data,id,n,sets){if(!own(sets,id)||!Number.isInteger(n)||n<0||n>MAX_QUANTITY)return false;if(n===0)delete data.cart[id];else data.cart[id]=n;return true}
 function totals(data,sets){return Object.entries(data.cart).reduce((a,[id,n])=>{if(own(sets,id)){a.quantity+=n;a.total+=sets[id].price*n}return a},{quantity:0,total:0})}
 function matches(item,s,favorites){return(s.occasion==='all'||item.occasions.includes(s.occasion))&&(s.color==='all'||item.colors.includes(s.color))&&(s.shape==='all'||item.shape===s.shape)&&(s.recipient==='all'||item.recipients.includes(s.recipient))&&(s.min===null||item.price>=s.min)&&(s.max===null||item.price<=s.max)&&(!s.favorites||favorites.includes(item.id))}
 function budget(from,to){const parse=v=>v.trim()===''?null:Number(v);const min=parse(from),max=parse(to);if([min,max].some(n=>n!==null&&(!Number.isInteger(n)||n<0||n>1000000)))return{ok:false,error:'Введите целую цену от 0 до 1 000 000 ₽.'};if(min!==null&&max!==null&&min>max)return{ok:false,error:'Цена «от» не должна быть больше цены «до».'};return{ok:true,min,max}}
 function request(data,sets,money){const rows=Object.entries(data.cart).filter(([id])=>own(sets,id));if(!rows.length)return'';return'Состав заявки:\n'+rows.map(([id,n],i)=>`${i+1}. «${sets[id].name}» — ${n} × ${money(sets[id].price)} = ${money(sets[id].price*n)}`).join('\n')+`\nИтого за наборы: ${money(totals(data,sets).total)}.\nДоставку и окончательные условия нужно согласовать. Состав никуда не отправлен.`}
 return{MAX_FAVORITES,MAX_QUANTITY,KEY,clean,load,save,favorite,quantity,totals,matches,budget,request};
})();
