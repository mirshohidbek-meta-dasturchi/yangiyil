const K='home trees toys sale about contact h1 sub buyNow view add details inStock out cart total confirm empty remove search all cheap dear new default priceNote noSale aboutText name phone address note ok err added large medium small premium gold silver red green blue multi size sum cm'.split(' ');
const T={
uz:'Bosh sahifa|Archalar|Archa o‘yinchoqlari|Aksiyalar|Biz haqimizda|Aloqa|Yangi yil mo‘jizasi sizning uyingizda boshlanadi!|Eng chiroyli archalar va bayramona bezaklar bizda!|Xarid qilish|Mahsulotlarni ko‘rish|Savatchaga qo‘shish|Batafsil|Mavjud|Mavjud emas|Savatcha|Jami|Buyurtmani tasdiqlash|Savatcha bo‘sh|O‘chirish|Mahsulot qidirish|Barcha mahsulotlar|Eng arzon|Eng qimmat|Yangi mahsulotlar|Saralash|Narxlar dastlabki. Yakuniy narx operator bilan tasdiqlanadi.|Hozircha aksiyalar yo‘q.|YANGIYIL — sun’iy archalar va bayram bezaklari do‘koni.|Ism va familiya|Telefon raqami|Yetkazib berish manzili|Qo‘shimcha izoh|Buyurtmangiz muvaffaqiyatli qabul qilindi! Tez orada siz bilan bog‘lanamiz.|Buyurtma yuborilmadi. Qayta urinib ko‘ring.|Savatchaga qo‘shildi|Katta archalar|O‘rta archalar|Kichik archalar|Premium archalar|Oltin o‘yinchoqlar|Kumush o‘yinchoqlar|Qizil o‘yinchoqlar|Yashil o‘yinchoqlar|Ko‘k o‘yinchoqlar|Turli rangli bezaklar|O‘lcham|so‘m|sm',
ru:'Главная|Ёлки|Ёлочные игрушки|Акции|О нас|Контакты|Новогоднее чудо начинается в вашем доме!|Самые красивые ёлки и праздничные украшения у нас!|Купить|Смотреть товары|В корзину|Подробнее|В наличии|Нет в наличии|Корзина|Итого|Подтвердить заказ|Корзина пуста|Удалить|Поиск товаров|Все товары|Сначала дешёвые|Сначала дорогие|Новинки|Сортировка|Цены предварительные. Итоговую цену подтвердит оператор.|Сейчас акций нет.|YANGIYIL — магазин искусственных ёлок и украшений.|Имя и фамилия|Номер телефона|Адрес доставки|Комментарий|Ваш заказ принят! Мы скоро свяжемся с вами.|Заказ не отправлен. Попробуйте ещё раз.|Добавлено в корзину|Большие ёлки|Средние ёлки|Маленькие ёлки|Премиум ёлки|Золотые игрушки|Серебряные игрушки|Красные игрушки|Зелёные игрушки|Синие игрушки|Разноцветные украшения|Размер|сум|см',
en:'Home|Trees|Ornaments|Offers|About|Contact|The New Year magic starts in your home!|The most beautiful trees and festive decorations!|Shop now|View products|Add to cart|Details|In stock|Out of stock|Cart|Total|Confirm order|Your cart is empty|Remove|Search products|All products|Cheapest first|Most expensive first|New arrivals|Sort|Prices are preliminary. An operator confirms the final price.|No offers right now.|YANGIYIL is a shop for artificial trees and decorations.|Full name|Phone number|Delivery address|Comment|Your order has been received! We will contact you soon.|The order was not sent. Please try again.|Added to cart|Large trees|Medium trees|Small trees|Premium trees|Gold ornaments|Silver ornaments|Red ornaments|Green ornaments|Blue ornaments|Colorful decorations|Size|UZS|cm'};
for(const l in T)T[l]=Object.fromEntries(T[l].split('|').map((v,i)=>[K[i],v]));
const $=s=>document.querySelector(s),get=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}},set=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}};
let D,lang=get('lang','uz'),cart=get('cart',[]),orderId,busy=false;
const t=k=>T[lang][k],P=id=>D.products.find(p=>p.id==id),price=(p,s)=>Math.round(p.price*D.sizes[p.type][s]/1000)*1000,money=n=>n.toLocaleString('ru-RU')+' '+t('sum');
const opts=(p,s)=>Object.keys(D.sizes[p.type]).map(v=>`<option value="${v}" ${v==s?'selected':''}>${v} ${t('cm')}</option>`).join('');
const card=p=>{const s=Object.keys(D.sizes[p.type])[0];return `<article data-id="${p.id}"><img src="${p.image}" alt="${p.name[lang]}" loading="lazy" data-a="info"><h3>${p.name[lang]}</h3><p>${p.desc[lang]}</p><small>${t(p.stock?'inStock':'out')}</small><label>${t('size')} <select class="size">${opts(p,s)}</select></label><div class="qty"><button data-a="dec">−</button><output>1</output><button data-a="inc">+</button></div><b class="price">${money(price(p,s))}</b><button class="btn ghost" data-a="add" ${p.stock?'':'disabled'}>${t('add')}</button><button class="btn" data-a="buy" ${p.stock?'':'disabled'}>${t('buyNow')}</button><button data-a="info">${t('details')}</button></article>`};
function grid(){const q=$('#q').value.toLowerCase(),c=$('#cat').value,s=$('#sort').value;
let a=D.products.filter(p=>p.name[lang].toLowerCase().includes(q)&&(!c||p.cat==c||p.type==c)&&(s!='new'||p.isNew));
if(s=='cheap'||s=='dear')a.sort((x,y)=>(x.price-y.price)*(s=='cheap'?1:-1));
$('#grid').innerHTML=a.map(card).join('')||'—'}
function drawCart(){set('cart',cart);let sum=0;
$('#items').innerHTML=cart.map((x,i)=>{const p=P(x.id),v=price(p,x.size)*x.qty;sum+=v;return `<div class="row" data-i="${i}"><img src="${p.image}" alt=""><span>${p.name[lang]}</span><select class="csize">${opts(p,x.size)}</select><button data-a="cdec">−</button>${x.qty}<button data-a="cinc">+</button><b>${money(v)}</b><button data-a="del">${t('remove')}</button></div>`}).join('')||t('empty');
$('#total').textContent=t('total')+': '+money(sum);$('#count').textContent=cart.reduce((n,x)=>n+x.qty,0);$('#order button').disabled=busy||!cart.length}
function render(){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
for(const n of ['name','phone','address','note'])$(`[name=${n}]`).placeholder=t(n);$('#q').placeholder=t('search');
const c=$('#cat').value,s=$('#sort').value,cs=K.slice(K.indexOf('large'),K.indexOf('size'));
$('#cat').innerHTML=`<option value="">${t('all')}</option><option value="tree">${t('trees')}</option><option value="toy">${t('toys')}</option>`+cs.map(k=>`<option value="${k}">${t(k)}</option>`).join('');$('#cat').value=c;
$('#sort').innerHTML=['default','cheap','dear','new'].map(k=>`<option value="${k}">${t(k)}</option>`).join('');$('#sort').value=s||'default';
$('#cats').innerHTML=cs.map(k=>`<a href="#shop" data-f="${k}">${t(k)}</a> `).join('');$('#msg').textContent='';$('#tiles').innerHTML=cs.map(k=>`<a href="#shop" data-f="${k}"><img src="${D.products.find(p=>p.cat==k).image}" alt=""><span>${t(k)}</span></a>`).join('');grid();drawCart()}
function add(id,size,qty){const x=cart.find(x=>x.id==id&&x.size==size);x?x.qty=Math.min(99,x.qty+qty):cart.push({id,size,qty});orderId=null;drawCart()}
document.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){$('#cat').value=f.dataset.f;grid()}
if(e.target.closest('nav a'))$('nav').classList.remove('open');
if(e.target.matches('.x'))e.target.closest('dialog').close();
const b=e.target.closest('[data-a]');if(!b||busy)return;const a=b.dataset.a,el=b.closest('article'),r=b.closest('.row');
if(el){const p=P(el.dataset.id),o=el.querySelector('output'),s=el.querySelector('.size').value;
if(a=='inc'||a=='dec'){o.value=Math.max(1,Math.min(99,+o.value+(a=='inc'?1:-1)));el.querySelector('.price').textContent=money(price(p,s)*o.value)}
if(a=='add'||a=='buy'){add(p.id,s,+o.value);if(a=='buy')$('#cart').showModal();else{b.textContent=t('added')+' ✓';setTimeout(()=>b.textContent=t('add'),1200)}}
if(a=='info'){$('#info').innerHTML=`<button class="x">✕</button><h2>${p.name[lang]}</h2><img src="${p.image}" alt=""><p>${p.desc[lang]}</p><p>${t(p.cat)}. ${t('size')}: ${Object.keys(D.sizes[p.type]).join(', ')} ${t('cm')}. ${t(p.stock?'inStock':'out')}.</p><p>${t('priceNote')}</p>`;$('#info').showModal()}}
if(r){const i=+r.dataset.i,x=cart[i];if(a=='del')cart.splice(i,1);else x.qty=Math.max(1,Math.min(99,x.qty+(a=='cinc'?1:-1)));orderId=null;drawCart()}});
document.addEventListener('change',e=>{const el=e.target.closest('article'),r=e.target.closest('.row');
if(el&&e.target.matches('.size'))el.querySelector('.price').textContent=money(price(P(el.dataset.id),e.target.value)*el.querySelector('output').value);
if(r){cart[r.dataset.i].size=e.target.value;orderId=null;drawCart()}});
$('#order').onsubmit=async e=>{e.preventDefault();if(busy||!cart.length)return;busy=true;drawCart();$('#msg').textContent='…';
orderId||=Date.now().toString(36)+Math.random().toString(36).slice(2);
try{const r=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(e.target)),orderId,items:cart})});
if(!r.ok||!(await r.json()).ok)throw 0;cart=[];orderId=null;e.target.reset();$('#msg').textContent=t('ok')}catch{$('#msg').textContent=t('err')}
busy=false;drawCart()};
$('#cartBtn').onclick=()=>{$('#msg').textContent='';$('#cart').showModal()};
$('#burger').onclick=()=>$('nav').classList.toggle('open');
$('#find').onclick=()=>{$('#shop').scrollIntoView();$('#q').focus({preventScroll:true})};
$('#theme').onclick=()=>set('dark',document.documentElement.classList.toggle('dark'));
$('#lang').onchange=e=>{set('lang',lang=e.target.value);render()};
$('#q').oninput=$('#cat').onchange=$('#sort').onchange=()=>grid();
document.documentElement.classList.toggle('dark',get('dark',false));
for(let i=0;i<25;i++){const s=document.createElement('i');s.textContent='❄';s.style.cssText=`left:${Math.random()*98}%;font-size:${8+Math.random()*10}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;$('#snow').append(s)}
(d=>{D=d;if(!T[lang])lang='uz';$('#lang').value=lang;cart=cart.filter(x=>P(x.id)&&D.sizes[P(x.id).type][x.size]);
const c=d.contacts;$('#links').innerHTML=[c.phone&&`<a href="tel:${c.phone}">${c.phone}</a>`,c.telegram&&`<a href="${c.telegram}">Telegram</a>`,c.instagram&&`<a href="${c.instagram}">Instagram</a>`].filter(Boolean).join('')||'—';render()})(CATALOG);
