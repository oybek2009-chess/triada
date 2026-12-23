// Interactive tools for the TRIADA catalog. Persist product codes, never array positions.
const uiStrings = `Obraz tuzish|Собрать образ|Build a look
Kargo|Карго|Shipping
Kargo haqida|Условия доставки|Shipping details
10 kun|10 дней|10 days
Har 100 g uchun 12 500 so‘mdan|От 12 500 сум за 100 г|From 12,500 UZS per 100 g
Yetkazish muddati|Срок доставки|Delivery time
Kargo tarifi|Тариф карго|Shipping rate
Kargo alohida to‘lanadi. Yakuniy narx jo‘natma tortilgandan keyin aniq bo‘ladi.|Карго оплачивается отдельно. Точную стоимость сообщим после взвешивания посылки.|Shipping is charged separately. We’ll confirm the cost once the parcel is weighed.
Kargosiz jami|Итого без карго|Subtotal before shipping
Kargoni hisobga olmaganda|Без карго|Before shipping
Kargo narxi va yetkazish muddatini ham aniqlashtirib bering.|Подскажите также стоимость карго по весу и срок доставки.|Please confirm the shipping cost by weight and the delivery time as well.
Assalomu alaykum! Kargo tarifi va yetkazish muddati haqida bilmoqchiman.|Здравствуйте! Подскажите, пожалуйста, тариф карго и срок доставки.|Hello! Could you tell me the shipping rate and delivery time?
Kargo haqida so‘rash|Спросить о доставке|Ask about shipping
Chegirma hali ham amal qiladimi?|Подскажите, действует ли ещё скидка?|Is the discount still available?
Chegirmalar|Скидки|Sale
Chegirma|Скидка|Sale
Chegirma namunasi|Пример скидки|Discount preview
Namuna|Пример|Example
Chizilgan narx misol uchun hisoblangan. Savatdagi narx o‘zgarmaydi.|Зачёркнутая цена рассчитана для примера. Цена в корзине не меняется.|The crossed-out price is illustrative. The cart price stays the same.
Kanalda chegirma bilan|Со скидкой в канале|Listed on sale in the channel
Postni ochish|Открыть пост|View post
Uchta mahsulot, bitta obraz|Три вещи, один образ|Three pieces, one look
Solishtirish|Сравнить|Compare
Tanlash|Выбрать|Select
Tanlangan|Выбрано|Selected
Solishtirishdan olib tashlash|Убрать из сравнения|Remove from comparison
Uchtagacha mahsulot tanlang|Выберите до трёх товаров|Select up to three items
Katalogdagi tarozi belgisini bosib, ikki yoki uchta mahsulotni tanlang.|Нажмите на значок весов у двух или трёх товаров в каталоге.|Tap the scale icon on two or three catalog items.
Yana bittasini tanlang|Выберите ещё один товар|Choose one more item
Avval bitta mahsulotni olib tashlang|Сначала уберите один товар|Remove an item first
Narx farqi|Разница в цене|Price difference
Eng arzon|Самый доступный|Lowest price
Bir xil narx|Одинаковая цена|Same price
Barchasini savatga|Всё в корзину|Add all to cart
Ulashish|Поделиться|Share
Havolani nusxalash|Скопировать ссылку|Copy link
Havola nusxalandi|Ссылка скопирована|Link copied
Nusxalash uchun matnni belgilang|Выделите текст для копирования|Select text to copy
Ustki kiyim|Верх|Top
Pastki kiyim|Низ|Bottom
Aralashtirish|Перемешать|Shuffle
Byudjet|Бюджет|Budget
Cheklanmagan|Без лимита|No limit
Eng kam summa|Минимальная сумма|Minimum total
Byudjetdan ortiq|Сверх бюджета|Over budget
Qoldiq|Остаток|Remaining
Solishtirishga qo‘shildi|Добавлено к сравнению|Added to comparison
Solishtirishdan olib tashlandi|Убрано из сравнения|Removed from comparison
Mahkamlash|Закрепить|Lock
Bo‘shatish|Открепить|Unlock
Obrazga qo‘shish|В образ|Style this
Bittasini mahkamlang, qolganini almashtiring.|Закрепите понравившиеся вещи и меняйте остальные.|Lock the pieces you like and shuffle the rest.
Obrazni saqlash|Сохранить образ|Save look
Saqlangan obrazlar|Мои образы|Saved looks
Saqlangan|Сохранено|Saved
Jami|Итого|Total
Natijalarni ko‘rish|Все результаты|All results
Qidiruv tarixi|Недавние запросы|Recent searches
Natija yo‘q|Ничего не найдено|No matches
Barcha toifalar|Все категории|All categories
Oldingi oynaga|Назад|Back
O‘lcham|Размер|Size
O‘lchamni yozing|Укажите размер|Enter size
Izoh|Комментарий|Note
Masalan, rang|Например, цвет|For example, color
Miqdor|Количество|Quantity
Kamaytirish|Уменьшить|Decrease
Ko‘paytirish|Увеличить|Increase
Tahrirlash|Изменить|Edit
Saqlash|Сохранить|Save changes
Boshqa o‘lcham|Другой размер|Another size
Bekor qilish|Отменить|Undo
Savatdan olib tashlandi|Товар удалён из корзины|Removed from cart
Yana tanlash|Добавить ещё|Pick more
Surat|Фото|Photo
Obraz|Образ|Look
Havola ishlamayapti|Ссылка недействительна|Link unavailable
Xabar uzun. Nusxalab, Telegram chatiga joylang.|Длинное сообщение. Скопируйте его и вставьте в чат Telegram.|Long message. Copy it and paste it in Telegram.
Qidirish uchun yozing|Начните вводить запрос|Start typing to search`
for(const line of uiStrings.split('\n')){
 const fields=line.split('|')
 translations[fields[0]]=fields
}
const $=selector=>document.querySelector(selector)
const artwork={
 truck:'<path d="M2 17V5h12v12H8m6-9h4l4 5v4h-2m-6 0h2M2 17h2m10-4h8"/><circle cx="6" cy="17" r="2.3"/><circle cx="18" cy="17" r="2.3"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 tag:'<path d="m2 12 10-10h9v9L11 21Z"/><circle cx="16.5" cy="6.5" r="1.2"/>',
 compare:'<path d="M12 3v17M5 6h14M3 20h18M5 6l-4 8a5 5 0 0 0 8 0L5 6ZM19 6l-4 8a5 5 0 0 0 8 0l-4-8Z"/>',
 share:'<path d="M12 15V2m-5 5 5-5 5 5M4 11v10h16V11"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
 shuffle:'<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 4-3h3m-3-3 3 3-3 3"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 unlock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0m-4 8v2"/>',
 look:'<path d="M9 5a3 3 0 1 1 4 3q-1 .5-1 2L2 17v2h20v-2l-10-7"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/>',
 heart:'<path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/>',
 bag:'<path d="M4 8h16l1 13H3ZM8 8V6a4 4 0 1 1 8 0v2"/>',
 prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',
 cross:'<path d="m5 5 14 14M5 19 19 5"/>',check:'<path d="m4 12 5 5L20 6"/>'
}
const icon=name=>`<svg class="uiIcon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${artwork[name]}</svg>`
function readLocal(key, fallback){
 try{return JSON.parse(localStorage.getItem('triada:'+key))??fallback}catch{return fallback}
}
function writeLocal(key,data){
 try{localStorage.setItem('triada:'+key,JSON.stringify(data))}catch{}
}
const isItem=i=>Number.isInteger(i)&&i>=0&&i<items.length
const byCode=new Map(items.map((_,i)=>[code(i),i]))
const getIndex=key=>byCode.get(key)
const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const abbreviate=(s,n)=>Array.from(String(s)).slice(0,n).join('')
const photoAt=(i,n)=>album(i)[n]||cover(i)
function flash(label){
 const message=modal.open?modal.querySelector('.dialogMessage')||modal.appendChild(document.createElement('div')):$('#notification')
 if(modal.open)message.className='dialogMessage'
 message.setAttribute('role','status')
 message.textContent=tr(label)
 message.hidden=false
 clearTimeout(message.timer)
 message.timer=setTimeout(()=>message.hidden=true,2300)
}
function iconButton(symbol,label,action,cls='',attrs=''){
 return `<button class="toolButton ${cls}" title="${tr(label)}" aria-label="${tr(label)}" onclick="${action}" ${attrs}>${icon(symbol)}</button>`
}
function headingBack(fn){
 if(!fn)return
 const el=document.createElement('button')
 el.className='panelBack';el.innerHTML=icon('prev');el.setAttribute('aria-label',tr('Oldingi oynaga'))
 el.onclick=fn
 modal.querySelector('.row').prepend(el)
}
function openCatalog(){
 if(modal.open)modal.close()
 $('#catalog').scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'})
}
function quickSearch(){
 if(modal.open)modal.close()
 $('#catalog').scrollIntoView()
 search.focus({preventScroll:true})
}
const telegramChat='https://t.me/Ya_ne_kaneki'
// Standalone discounts from @tripppa. Exclude holiday, one-day and bundle offers.
const salePosts=new Set(['4183','4185','4182','4198','3860','3554','3442','3326','3249','3054','2067','1332','1240','1027','529'])
const postId=i=>items[i][2].split('-')[0]
const onSale=i=>salePosts.has(postId(i))
const sampleItem=i=>/худи|hoodie|hudi/i.test(items[i][0])
let previewRate=new URLSearchParams(location.search).get('preview')==='sale'?30:0
let saleOnly=!!previewRate||location.hash==='#sale'
function saleBadge(i){
 if(Date.now()-arrivalDates.get(postId(i))*1000<7*86400000)return '<span class="saleMark">NEW</span>'
 if(previewRate&&sampleItem(i))return `<span class="saleMark">${tr('Namuna')} −${previewRate}%</span>`
 return onSale(i)?`<span class="saleMark">${icon('tag')}${tr('Chegirma')}</span>`:''
}
function examplePrice(i){
 if(!previewRate||!sampleItem(i))return ''
 return `<s class="examplePrice" title="${tr('Chegirma namunasi')}">${money(items[i][1]*100/(100-previewRate))}</s>`
}
function promotionInfo(i){
 if(previewRate&&sampleItem(i))return `<p class="exampleHint">${tr('Chizilgan narx misol uchun hisoblangan. Savatdagi narx o‘zgarmaydi.')}</p>`
 if(!onSale(i))return ''
 return `<a class="postLink" href="https://t.me/tripppa/${postId(i)}" target="_blank" rel="noopener noreferrer">${tr('Kanalda chegirma bilan')} · ${tr('Postni ochish')}${icon('next')}</a>`
}
function renderPromotion(){
 const lab=$('#promoLab')
 lab.hidden=!previewRate
 if(previewRate)lab.innerHTML=`<div><b>${tr('Chegirma namunasi')} / HOODIE</b><p>${tr('Chizilgan narx misol uchun hisoblangan. Savatdagi narx o‘zgarmaydi.')}</p></div>
 <div>${[20,30].map(n=>`<button aria-pressed="${n===previewRate}" onclick="previewRate=${n};render(true)">−${n}%</button>`).join('')}
 ${iconButton('cross','Yopish','leavePreview()')}</div>`
}
function leavePreview(){
 previewRate=0
 window.history.replaceState(null,'',location.pathname+'#catalog')
 category(0);slide(0)
}
function salesCatalog(){
 saleOnly=true
 f=0;search.value=low.value=high.value='';sort.selectedIndex=0
 render();openCatalog()
}
function clearSale(){
 saleOnly=false
 if(location.hash==='#sale')window.history.replaceState(null,'',location.pathname+location.search+'#catalog')
}
function pickCategory(n){
 f=n
 if(!n)clearSale()
 render()
}
function toggleSale(){
 if(saleOnly)clearSale();else saleOnly=true
 render()
}
const cargoInfo='Kargo alohida to‘lanadi. Yakuniy narx jo‘natma tortilgandan keyin aniq bo‘ladi.'
const rateText='Har 100 g uchun 12 500 so‘mdan'
function cargoLabel(){
 return `${icon('truck')}<span><b>${tr('Kargo')} · ${tr('10 kun')}</b><span>${tr(rateText)}</span></span>`
}
function shippingDetails(){
 return `<details class="cargoDetails"><summary>${cargoLabel()}${icon('down')}</summary>
 <p>${tr(cargoInfo)}</p></details>`
}
function openCargo(){
 const question=tr('Assalomu alaykum! Kargo tarifi va yetkazish muddati haqida bilmoqchiman.')
 show('Kargo haqida',`<div class="cargoTerms"><div>${icon('truck')}${tr('Yetkazish muddati')}<b>${tr('10 kun')}</b></div>
 <div>${icon('tag')}${tr('Kargo tarifi')}<b>${tr(rateText)}</b></div></div>
 <p>${tr(cargoInfo)}</p><a class="cta" href="${telegramChat}?text=${encodeURIComponent(question)}" target="_blank" rel="noopener noreferrer">${tr('Kargo haqida so‘rash')} →</a>`)
}
const compareDock=$('#compareDock'),mobileBar=$('#mobileBar')
function refreshTools(){
 $('#cargoLink').innerHTML=cargoLabel()+icon('next')
 $('#compareLink').innerHTML=icon('compare')+tr('Solishtirish')+(compared.length?' ('+compared.length+')':'')
 $('#lookPics').innerHTML=look.map(i=>`<img src="${cover(i)}" alt="">`).join('')
 count.textContent=basket.reduce((a,v)=>a+v.qty,0)
 mobileBar.innerHTML=[['search','Qidirish','quickSearch()'],['look','Obraz','openLook()'],['compare','Solishtirish','openComparison()',compared.length],['heart','Sevimlilar','favorites()',saved.size],['bag','Savat','cart()',Number(count.textContent)]].map(([symbol,label,action,n])=>`<button onclick="${action}">${icon(symbol)}<span>${tr(label)}</span>${n?'<b>'+n+'</b>':''}</button>`).join('')
 compareDock.hidden=compared.length===0
 document.body.classList.toggle('hasCompare',!!compared.length)
 if(compared.length)compareDock.innerHTML=`<div class="dockImages">${compared.map(i=>`<button title="${tr('Solishtirishdan olib tashlash')}" aria-label="${tr('Solishtirishdan olib tashlash')} ${code(i)}" onclick="toggleCompare(${i})"><img src="${cover(i)}" alt=""><b>×</b></button>`).join('')}</div><button class="dockAction" onclick="openComparison()">${tr('Solishtirish')} · ${compared.length}/3 →</button>${iconButton('cross','Tozalash','resetComparison()')}`
}
new IntersectionObserver(([entry])=>{mobileBar.hidden=entry.isIntersecting},{threshold:0}).observe($('header'))
const searchBox=$('.query'),suggestions=$('#suggestions')
const alphabet=Object.fromEntries(Array.from('абвгдеёжзийклмнопрстуфхцчшщъыьэюяқғўҳ').map((c,i)=>[c,'a b v g d e yo j z i y k l m n o p r s t u f x ts ch sh sh _ i _ e yu ya q g o h'.split(' ')[i]]))
function normalize(value){
 return value.toLowerCase().replace(/[а-яёқғўҳ]/g,c=>alphabet[c]).replace(/['’‘ʻʼ]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
}
const keywords=['','longsliv longsleeve long sleeve','hoodie hudi худи свитер sweater','jacket coat kurtka palto jaket','t shirt futbolka tee','shoes sneakers krossovka krossovki кроссовки poyabzal','pants jinsi брюки shim','accessory aksessuar','shirt dress koylak','','shorts шорты shorti']
const aka=[['nike','найк','nayk'],['adidas','адидас'],['chrome hearts','хром хартс','xrom harts'],['air force','форсы'],['jeans','джинсы','jinsi'],['sunglasses','очки','kozoynak'],['watch','часы','soat'],['shorts','шорты','shortik'],['bags','сумка','сумки','sumka'],['кепка','кепки','cap','kepka'],['puma','пума'],['gucci','гуччи'],['new balance','нью баланс']].map(x=>x.map(normalize))
const lookup=items.map(([name,price,id,c],i)=>{
 const primary=normalize(name)
 const aliases=aka.filter(group=>group.some(word=>primary.includes(word))).flat()
 const full=[primary,...aliases,normalize(keywords[c]),...translations[cats[c]].map(normalize),onSale(i)?'sale discount chegirma skidka skidki':''].join(' ')
 return {primary,full,short:full.replaceAll(' ',''),sku:code(i).toLowerCase().replace('-','')}
})
function findItems(){
 const q=normalize(search.value),parts=q.split(' '),flat=parts.join('')
 if(!q&&search.value.trim())return []
 const sku=/^(?:tr)?(\d{1,4})$/.exec(flat)
 const hits=[]
 const dir=[0,1,-1][sort.selectedIndex]
 items.forEach(([,p,,c],i)=>{
  if(saleOnly&&!(previewRate?sampleItem(i):onSale(i)))return
  if(f&&f!==c||p*1000<Number(low.value)||p*1000>Number(high.value||Infinity))return
  const rec=lookup[i]
  let rank=0
  if(q){
   if(sku&&originalCodes[i]===Number(sku[1]))rank=5
   else if(rec.primary.startsWith(q))rank=4
   else if(rec.primary.includes(q))rank=3
   else if(rec.short.includes(flat)||rec.sku.startsWith(flat))rank=2
   else if(!parts.every(t=>rec.full.includes(t)))return
  }
  hits.push({i,rank,p})
 })
 return hits.sort((a,b)=>dir*(a.p-b.p)||b.rank-a.rank||(arrivalDates.get(postId(b.i))||0)-(arrivalDates.get(postId(a.i))||0)||a.i-b.i).map(hit=>hit.i)
}
let recentSearch=readLocal('queries',[]),matches=[],highlight=-1
if(!Array.isArray(recentSearch))recentSearch=[]
recentSearch=recentSearch.filter(q=>typeof q==='string').slice(0,5)
function remember(){
 const term=search.value.trim()
 if(!term||!matches.length)return
 recentSearch=[term,...recentSearch.filter(x=>x!==term)].slice(0,5)
 writeLocal('queries',recentSearch)
}
function closeSuggestions(){
 suggestions.hidden=true;highlight=-1
 search.removeAttribute('aria-activedescendant');search.setAttribute('aria-expanded','false')
}
function suggest(){
 closeSuggestions()
 if(document.activeElement!==search)return
 const q=search.value.trim()
 if(!q&&!recentSearch.length)return
 const buttons=q?matches.slice(0,4).map(i=>`<button tabindex="-1" onclick="search.blur();remember();detail(${i})"><img src="${cover(i)}" alt=""><span>${items[i][0]}<br><small>${code(i)}</small></span><b>${money(items[i][1])}</b></button>`).join(''):recentSearch.map((term,k)=>`<button tabindex="-1" onclick="useSearch(${k})">${icon('search')}${safe(term)}</button>`).join('')
 suggestions.innerHTML=buttons+(q?`<button tabindex="-1" onclick="finishSearch()">${matches.length?tr('Natijalarni ko‘rish')+' ('+matches.length+') ↓':tr('Natija yo‘q')}</button>`:`<button tabindex="-1" onclick="recentSearch=[];writeLocal('queries',[]);closeSuggestions()">${tr('Qidiruv tarixi')} · ${tr('Tozalash')}</button>`)
 Array.from(suggestions.children).forEach((el,k)=>{el.setAttribute('role','option');el.id='match-'+k})
 suggestions.hidden=false;search.setAttribute('aria-expanded','true')
}
function useSearch(k){search.value=recentSearch[k];render();finishSearch()}
function finishSearch(){remember();closeSuggestions();search.blur();$('#catalog').scrollIntoView()}
search.addEventListener('input',()=>{render();suggest()})
search.addEventListener('focus',suggest)
search.addEventListener('click',suggest)
search.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!suggestions.hidden){e.preventDefault();closeSuggestions()}
 if(e.key==='Enter'){
  e.preventDefault()
  if(highlight>=0&&!suggestions.hidden)suggestions.children[highlight].click()
  else finishSearch()
 }
 if(!suggestions.hidden&&['ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault()
  const rows=Array.from(suggestions.children)
  highlight=highlight===-1?(e.key==='ArrowUp'?rows.length-1:0):(highlight+(e.key==='ArrowUp'?-1:1)+rows.length)%rows.length
  rows.forEach((el,k)=>el.setAttribute('aria-selected',highlight===k))
  search.setAttribute('aria-activedescendant',rows[highlight].id)
  rows[highlight].scrollIntoView({block:'nearest'})
 }
})
document.addEventListener('pointerdown',e=>{if(!searchBox.contains(e.target))closeSuggestions()})
document.addEventListener('focusin',e=>{if(!searchBox.contains(e.target))closeSuggestions()})
document.addEventListener('keydown',e=>{
 if(!modal.open&&e.key==='/'&&!e.metaKey&&!e.altKey&&!e.ctrlKey&&!e.target.matches('input,textarea,select')){e.preventDefault();quickSearch()}
})
function category(n){
 clearSale()
 low.value=high.value=search.value='';f=n;sort.selectedIndex=0
 render();filters.scrollLeft=0;closeSuggestions()
}
function render(keep=false){
 if(!keep)limit=24
 const categoryButtons=cats.map((x,i)=>{
  const active=i===f&&(i!==0||!saleOnly)
  return `<button class="chip ${active?'active':''}" aria-pressed="${active}" onclick="pickCategory(${i})">${tr(x)}</button>`
 })
 categoryButtons.splice(1,0,`<button id="saleFilter" aria-pressed="${saleOnly}" class="chip ${saleOnly?'active':''}" onclick="toggleSale()">${icon('tag')}${tr(previewRate?'Chegirma namunasi':'Chegirmalar')}</button>`)
 filters.innerHTML=categoryButtons.join('')
 renderPromotion()
 rangeButton.classList.toggle('on',!!(low.value||high.value))
 matches=findItems()
 $('#amount').textContent=matches.length
 progress.hidden=!matches.length
 progress.innerHTML=Math.min(limit,matches.length)+' / '+matches.length+'<div><i style="width:'+Math.min(100,100*limit/(matches.length||1))+'%"></i></div>'
 more.hidden=matches.length<=limit;$('#clear').hidden=matches.length>0
 grid.innerHTML=matches.slice(0,limit).map(i=>`<div class="product">
  <button onclick="search.blur();remember();detail(${i})">
   <span class="frame" data-post="${postId(i)}"><img loading="lazy" decoding="async" src="${cover(i)}" alt="">${saleBadge(i)}${album(i).length>1?'<span class="photoCount">'+album(i).length+'</span>':''}</span>
   <span class="meta">${tr(cats[items[i][3]])}<span>${code(i)}</span></span>
   <h3>${items[i][0]}</h3><span class="cost">${examplePrice(i)}${money(items[i][1])}</span>
  </button>
  ${compareButton(i)}
  <button class="fav ${saved.has(i)?'on':''}" aria-label="${tr('Sevimlilar')} · ${items[i][0]}" aria-pressed="${saved.has(i)}" onclick="toggleLike(${i},this)">${icon('heart')}</button>
  <button class="add" aria-label="${tr('Savatga qo‘shish')} · ${items[i][0]}" onclick="addItem(${i})">+</button>
 </div>`).join('')
}
function publicURL(hash){
 const base=new URL(location.href)
 base.search='';base.hash=hash
 return base.href
}
async function shareURL(hash){
 const url=publicURL(hash)
 if(navigator.share){
  try{await navigator.share({title:'TRIADA',url});return}
  catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(url);flash('Havola nusxalandi')}
 catch{window.prompt(tr('Havolani nusxalash'),url)}
}
function followLink(){
 const [type,payload,frame]=location.hash.slice(1).split('/')
 if(type==='sale'){if(previewRate)previewRate=0;salesCatalog();return}
 if(type==='cargo'){openCargo();return}
 if(!['item','look','compare'].includes(type))return
 const ids=(payload||'').split(',').map(getIndex)
 if(!ids.every(isItem)){flash('Havola ishlamayapti');return}
 if(type==='item'&&ids.length===1){
  const i=ids[0]
  detail(i,album(i)[Number(frame)]&&Number.isInteger(+frame)?+frame:0)
 }else if(type==='look'&&isLook(ids)){
  look=ids;locks.clear();openLook()
 }else if(type==='compare'&&ids.length>=2&&ids.length<=3&&new Set(ids).size===ids.length){
  compared=ids;refreshTools();render(true);openComparison()
 }else flash('Havola ishlamayapti')
}
window.addEventListener('hashchange',followLink)
modal.addEventListener('close',()=>{
 if(!modal.open&&/^#(?:(item|look|compare)\/|cargo$)/.test(location.hash))window.history.replaceState(null,'',location.pathname+location.search)
})
let compared=readLocal('compare',[])
compared=Array.isArray(compared)?[...new Set(compared.map(getIndex).filter(isItem))].slice(0,3):[]
function compareButton(i){
 const yes=compared.includes(i),label=tr(yes?'Solishtirishdan olib tashlash':'Solishtirish')
 return `<button class="scaleBtn" data-compare="${i}" title="${label}" aria-label="${label} · ${code(i)}" aria-pressed="${yes}" onclick="toggleCompare(${i})">${icon('compare')}</button>`
}
function storeComparison(){
 writeLocal('compare',compared.map(code));refreshTools()
 document.querySelectorAll('[data-compare]').forEach(el=>{
  const i=Number(el.dataset.compare),yes=compared.includes(i)
  el.setAttribute('aria-pressed',yes)
  el.title=tr(yes?'Solishtirishdan olib tashlash':'Solishtirish')
  el.setAttribute('aria-label',el.title+' · '+code(i))
 })
}
function toggleCompare(i){
 if(compared.includes(i))compared=compared.filter(x=>x!==i)
 else if(compared.length===3){flash('Avval bitta mahsulotni olib tashlang');return}
 else compared.push(i)
 storeComparison()
 if(modal.open&&modal.classList.contains('comparison'))openComparison()
 else if(modal.open)flash(compared.includes(i)?'Solishtirishga qo‘shildi':'Solishtirishdan olib tashlandi')
}
function resetComparison(){compared=[];storeComparison();if(modal.open)modal.close()}
function openComparison(){
 const lowest=Math.min(...compared.map(i=>items[i][1]))
 const equal=compared.every(i=>items[i][1]===lowest)
 const columns=compared.map(i=>{
  const delta=items[i][1]-lowest
  return `<div class="choice">
   <div class="choiceHead">${code(i)}${iconButton('cross','Olib tashlash','toggleCompare('+i+')')}</div>
   <button class="choicePhoto" onclick="detail(${i},0,openComparison)"><img src="${cover(i)}" alt="${items[i][0]}"></button>
   <div class="choiceInfo"><span>${tr(cats[items[i][3]])}</span><b>${items[i][0]}</b></div>
   <strong>${money(items[i][1])}</strong>
   ${compared.length>1?`<p>${equal?tr('Bir xil narx'):delta?'+'+money(delta):tr('Eng arzon')}</p>`:''}
   <button class="outlineAct" onclick="detail(${i},0,openComparison)">${tr('Ko‘rib chiqish')} →</button>
  </div>`
 }).join('')
 show(tr('Solishtirish')+' · '+compared.length+'/3',`
  ${!compared.length?'<p>'+tr('Katalogdagi tarozi belgisini bosib, ikki yoki uchta mahsulotni tanlang.')+'</p>':''}
  <div class="choiceGrid" style="--slots:${Math.max(2,compared.length)}">${columns}
  ${compared.length===1?`<button class="placeholder" onclick="openCatalog()"><strong>+</strong>${tr('Yana bittasini tanlang')}</button>`:''}</div>
  <div class="actionRow">
   <button class="cta" onclick="openCatalog()">${tr(compared.length===2?'Yana tanlash':'Katalogga o‘tish')} →</button>
   ${compared.length>=2?iconButton('share','Ulashish',"shareURL('compare/'+compared.map(code).join(','))"):''}
   ${compared.length?iconButton('cross','Tozalash','resetComparison()'):''}
  </div>`)
 modal.classList.add('comparison')
}
function slotFor(i){
 const [name,,,c]=items[i]||[]
 if(/^Джинсовка/i.test(name))return 0
 if(/^Штаны/i.test(name))return 1
 return [1,2,3,4,8].includes(c)?0:[6,10].includes(c)?1:c===5?2:-1
}
const rails=[0,1,2].map(k=>items.map((_,i)=>i).filter(i=>slotFor(i)===k))
const slots=['Ustki kiyim','Pastki kiyim','Poyabzal']
const locks=new Set()
function isLook(ids){return Array.isArray(ids)&&ids.length===3&&ids.every((i,k)=>isItem(i)&&slotFor(i)===k)}
function loadLook(raw){return Array.isArray(raw)?raw.map(getIndex):[]}
let look=loadLook(readLocal('look',[]))
if(!isLook(look))look=[1,17,71]
let looks=readLocal('looks',[])
looks=Array.isArray(looks)?looks.map(loadLook).filter(isLook):[]
const sameLook=(a,b)=>a.every((n,k)=>n===b[k])
function toggleSavedLook(){
 if(looks.some(row=>sameLook(row,look)))looks=looks.filter(row=>!sameLook(row,look))
 else looks.unshift([...look])
 writeLocal('looks',looks.map(row=>row.map(code)))
 openLook()
}
let spendingLimit=''
const priceUZS=i=>Math.round(items[i][1]*1000)
const railMin=rails.map(pool=>Math.min(...pool.map(priceUZS)))
const minimums=()=>look.map((i,k)=>locks.has(k)?priceUZS(i):railMin[k])
const sumValues=values=>values.reduce((a,b)=>a+b,0)
function budgetStatus(){
 const field=$('#lookLimit'),output=$('#limitInfo')
 spendingLimit=field.value.replace(/\D/g,'').slice(0,10)
 field.value=spendingLimit?Number(spendingLimit).toLocaleString('en-US').replaceAll(',',' '):''
 const min=sumValues(minimums()),left=Number(spendingLimit)-sumValues(look.map(priceUZS))
 const impossible=spendingLimit!==''&&Number(spendingLimit)<min
 output.textContent=!spendingLimit?tr('Bittasini mahkamlang, qolganini almashtiring.'):
  impossible?tr('Eng kam summa')+' · '+money(min/1000):
  tr(left<0?'Byudjetdan ortiq':'Qoldiq')+' · '+money(Math.abs(left)/1000)
 output.classList.toggle('over',!!spendingLimit&&left<0)
 $('.shuffle').disabled=locks.size===3||impossible
}
function shuffleLook(){
 // Reserve the cheapest feasible option in each remaining slot before picking.
 const floors=minimums()
 let spare=(spendingLimit===''?Infinity:Number(spendingLimit))-sumValues(floors)
 if(spare<0||locks.size===3)return
 const free=[0,1,2].filter(k=>!locks.has(k))
 while(free.length){
  const [k]=free.splice(Math.floor(Math.random()*free.length),1)
  const options=rails[k].filter(i=>i!==look[k]&&priceUZS(i)<=spare+floors[k])
  if(options.length)look[k]=options[Math.floor(Math.random()*options.length)]
  spare-=priceUZS(look[k])-floors[k]
 }
 openLook()
}
function switchSlot(k,dir){
 const pool=rails[k]
 look[k]=pool[(pool.indexOf(look[k])+dir+pool.length)%pool.length]
 openLook(k)
}
function styleItem(i){
 const k=slotFor(i)
 look[k]=i;locks.clear();locks.add(k)
 openLook()
}
function openLook(changed=-1){
 writeLocal('look',look.map(code));refreshTools()
 const total=look.reduce((sum,i)=>sum+items[i][1],0),pinned=looks.some(row=>sameLook(row,look))
 const cards=look.map((i,k)=>`<div class="choice ${changed===k?'swapped':''}">
 <div class="choiceHead"><span>0${k+1} / ${tr(slots[k])}</span>${iconButton(locks.has(k)?'lock':'unlock',locks.has(k)?'Bo‘shatish':'Mahkamlash',`locks.has(${k})?locks.delete(${k}):locks.add(${k});openLook()`,'slotLock','aria-pressed="'+locks.has(k)+'"')}</div>
 <button class="choicePhoto" onclick="detail(${i},0,openLook)"><img src="${cover(i)}" alt="${items[i][0]}"></button>
 <div class="choiceInfo"><b>${items[i][0]}</b><strong>${money(items[i][1])}</strong></div>
 <div class="slotSwitch">${iconButton('prev','Oldingi','switchSlot('+k+',-1)')}<span>${code(i)}</span>${iconButton('next','Keyingi','switchSlot('+k+',1)')}</div>
 </div>`).join('')
 show('TRIADA / STUDIO',`<form class="lookIntro" onsubmit="event.preventDefault();shuffleLook()">
 <label for="lookLimit">${tr('Byudjet')} · UZS</label>
 <input inputmode="numeric" id="lookLimit" type="text" placeholder="${tr('Cheklanmagan')}" autocomplete="off" value="${spendingLimit}" oninput="budgetStatus()">
 <button class="shuffle" type="submit">${icon('shuffle')}${tr('Aralashtirish')}</button>
 <output id="limitInfo" for="lookLimit"></output></form>
 <div class="choiceGrid studioGrid">${cards}</div>
 <div class="lookBottom"><div>${tr('Kargosiz jami')}<b>${money(total)}</b></div>
 ${iconButton('heart',pinned?'Saqlangan':'Obrazni saqlash','toggleSavedLook()','saveLook','aria-pressed="'+pinned+'"')}
 ${iconButton('share','Ulashish',"shareURL('look/'+look.map(code).join(','))")}
 <button class="cta" onclick="addLook()">${tr('Barchasini savatga')} +</button></div>
 ${looks.length?`<div class="lookArchive"><b>${tr('Saqlangan obrazlar')}</b><div>${looks.map((row,k)=>`<button aria-label="${tr('Obraz')} ${k+1}" onclick="look=[...looks[${k}]];locks.clear();openLook()">${row.map(n=>'<img src="'+cover(n)+'" alt="">').join('')}</button>`).join('')}</div></div>`:''}`)
 modal.classList.add('studio')
 budgetStatus()
}
// Each line keeps its own photo and size. Older carts stored quantities by catalog index.
function restoreBasket(){
 const savedLines=readLocal('lines-v2',null)
 if(Array.isArray(savedLines))return savedLines.filter(x=>x&&isItem(getIndex(x.id))&&Number.isSafeInteger(x.qty)&&x.qty>0).map(x=>({
  id:x.id,qty:x.qty,size:abbreviate(x.size||'',20),note:abbreviate(x.note||'',60),
  frame:Number.isInteger(x.frame)&&album(getIndex(x.id))[x.frame]?x.frame:0
 }))
 try{
  const notes=JSON.parse(localStorage.triadaSizes||'{}'),old=JSON.parse(localStorage.triada||'{}')
  return Object.entries(old).filter(([i,q])=>isItem(+i)&&Number.isSafeInteger(q)&&q>0).map(([i,q])=>({id:code(i),qty:q,size:'',note:abbreviate(notes[code(i)]||'',60),frame:0}))
 }catch{return []}
}
let basket=restoreBasket(),removed=null,returnPanel=null
function persistBasket(){
 writeLocal('lines-v2',basket)
 refreshTools()
}
function addLine(i,size='',note='',frame=0){
 const id=code(i)
 const existing=basket.find(line=>line.id===id&&line.frame===frame&&line.note===note&&line.size===size)
 if(existing)existing.qty++
 else basket.push({id,qty:1,size,note,frame})
}
function addItem(i,fromProduct=false){
 if(fromProduct)addLine(i,$('#wishSize').value.trim(),$('#wishNote').value.trim(),Number(modal.dataset.frame))
 else addLine(i)
 removed=null;persistBasket();cart()
}
function addLook(){
 look.forEach(i=>addLine(i));removed=null;persistBasket();cart()
}
function quantity(index,delta){
 const row=basket[index]
 row.qty+=delta
 if(row.qty<=0){
  removed={row:{...row,qty:1},index}
  basket.splice(index,1)
 }
 persistBasket();cart(true)
}
function undoLine(){
 if(removed){basket.splice(removed.index,0,removed.row);removed=null;persistBasket();cart(true)}
}
function editLine(index,field,value){
 basket[index][field]=abbreviate(value,field==='size'?20:60)
 writeLocal('lines-v2',basket);updateDraft()
}
function buildDraft(){
 const greeting=tr('Assalomu alaykum! Quyidagi mahsulotlarning narxi va mavjudligini bilmoqchiman.')
 const rows=basket.map(({id,size,note,qty,frame})=>{
  const i=getIndex(id)
  return [id+' · '+items[i][0]+' × '+qty+' · '+money(items[i][1]*qty),
   size.trim()&&tr('O‘lcham')+' · '+size.trim(),note.trim()&&tr('Izoh')+' · '+note.trim(),
   album(i).length>1&&tr('Surat')+' · '+(frame+1)+'/'+album(i).length,
   'https://t.me/tripppa/'+postId(i)].filter(Boolean).join('\n')
 })
 const discount=basket.some(row=>onSale(getIndex(row.id)))?tr('Chegirma hali ham amal qiladimi?'):''
 return [greeting,...rows,discount,tr('Kargo narxi va yetkazish muddatini ham aniqlashtirib bering.')].filter(Boolean).join('\n\n')
}
function updateDraft(){
 const draft=buildDraft(),link=telegramChat,encoded=encodeURIComponent(draft.toWellFormed?.()??draft)
 const tooLong=encoded.length>3900
 $('.previewText pre').textContent=draft
 $('.previewText button').textContent=tr('Nusxalash')
 $('#longDraft').hidden=!tooLong
 if(tooLong)$('.previewText').open=true
 $('#telegramLink').href=tooLong?link:link+'?text='+encoded
}
async function copyText(btn){
 const el=$('.previewText pre')
 try{await navigator.clipboard.writeText(el.textContent);btn.textContent=tr('Nusxalandi ✓')}
 catch{const range=document.createRange();range.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(range);flash('Nusxalash uchun matnni belgilang')}
}
function cart(preserve=false){
 const scroll=preserve?modal.scrollTop:0,preview=preserve&&$('.previewText')?.open
 const total=basket.reduce((sum,row)=>sum+items[getIndex(row.id)][1]*row.qty,0)
 const rows=basket.map(({id,size,note,qty,frame},j)=>{
  const i=getIndex(id)
  return `<div class="basketRow">
   <button class="basketImg" onclick="detail(${i},${frame},cart)"><img class="mini" src="${photoAt(i,frame)}" alt="${items[i][0]}"></button>
   <div class="basketInfo"><span>${id} ${album(i).length>1?' / '+tr('Surat')+' '+(frame+1):''}</span>
   <b>${items[i][0]}</b><strong>${money(items[i][1]*qty)}</strong></div>
   <div class="stepper"><button class="qty" aria-label="${tr('Kamaytirish')}" onclick="quantity(${j},-1)">−</button>${qty}<button class="qty" aria-label="${tr('Ko‘paytirish')}" onclick="quantity(${j},1)">+</button></div>
   <div class="lineFields"><input type="text" autocomplete="off" aria-label="${tr('O‘lcham')} ${id}" placeholder="${tr('O‘lcham')}" maxlength="20" value="${safe(size)}" oninput="editLine(${j},'size',this.value)">
   <input type="text" autocomplete="off" aria-label="${tr('Izoh')} ${id}" maxlength="60" placeholder="${tr('Izoh')}" value="${safe(note)}" oninput="editLine(${j},'note',this.value)"></div>
   <button class="splitLine" onclick="detail(${i},${frame},cart)">+ ${tr('Boshqa o‘lcham')}</button>
  </div>`
 }).join('')
 const undo=removed?`<div class="undo">${tr('Savatdan olib tashlandi')}<button onclick="undoLine()">${tr('Bekor qilish')}</button></div>`:''
 show('Savat',undo+(basket.length?rows+`
  <div class="cartSummary"><h3>${tr('Kargosiz jami')} <span>${money(total)}</span></h3></div>
  ${shippingDetails()}
  <details class="previewText" ${preview?'open':''}><summary>Xabarni ko‘rish</summary><pre></pre><button onclick="copyText(this)">Nusxalash</button></details>
  <p id="longDraft" hidden>Xabar uzun. Nusxalab, Telegram chatiga joylang.</p>
  <p>Telegramda @Ya_ne_kaneki bilan chat ochiladi. Xabarni tekshirib, «Yuborish»ni bosing.</p>
  <a class="cta" id="telegramLink" target="_blank" rel="noopener noreferrer">Telegramda yozish →</a>
  <button class="continue" onclick="modal.close()">Xaridni davom ettirish</button>`:
  '<p>Savat hozircha bo‘sh.</p><button class="cta" onclick="openCatalog()">Katalogga o‘tish</button>'))
 modal.classList.add('cartPanel')
 if(basket.length)updateDraft()
 modal.scrollTop=scroll
}
function detail(i,frame=0,back=null){
 if(!isItem(i))return
 returnPanel=back
 if(!document.documentElement.classList.contains('noHistory')){
  seen=[i,...seen.filter(n=>n!==i)].slice(0,8);historyView()
 }
 show(items[i][0],`<div class="spread"><button class="zoom" aria-label="Rasmni kattalashtirish" onclick="this.classList.toggle('big');this.firstChild.style.transformOrigin=event.detail?event.offsetX+'px '+event.offsetY+'px':'center'"><img src="${cover(i)}" alt="${items[i][0]}"></button>
 <div><div class="sku">${code(i)} / ${tr(cats[items[i][3]])}</div>
 <h3 class="offerPrice">${money(items[i][1])}${examplePrice(i)}${saleBadge(i)}</h3>${promotionInfo(i)}
 <div class="sizing"><label>O‘lcham<input id="wishSize" maxlength="20" placeholder="Ixtiyoriy"></label>
 <label>Izoh<input id="wishNote" maxlength="60" placeholder="Masalan, rang"></label></div>
 ${shippingDetails()}
 <div class="actionRow"><button class="cta" onclick="addItem(${i},true)">Savatga qo‘shish +</button><button class="sq ${saved.has(i)?'on':''}" aria-label="Sevimlilar" aria-pressed="${saved.has(i)}" onclick="toggleLike(${i},this);render(true)">${icon('heart')}</button></div>
 <div class="productTools">
 ${slotFor(i)>=0?`<button onclick="styleItem(${i})">${icon('look')}${tr('Obrazga qo‘shish')}</button>`:''}
 <button data-compare="${i}" aria-pressed="${compared.includes(i)}" onclick="toggleCompare(${i})">${icon('compare')}${tr('Solishtirish')}</button>
 <button onclick="shareURL('item/${code(i)}/'+modal.dataset.frame)">${icon('share')}${tr('Ulashish')}</button></div>
 <div class="related"><b>O‘xshash mahsulotlar</b><div>${related(i)}</div></div></div></div>`)
 modal.classList.add('productView');headingBack(back);mountGallery(i,frame);modal.scrollTop=0
}
addEventListener('storage',event=>{
 if(event.key==='triada:lines-v2'){
  basket=restoreBasket();refreshTools()
  if(modal.open&&modal.classList.contains('cartPanel'))cart(true)
 }
})
