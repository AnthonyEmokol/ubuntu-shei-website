(function(){
const WA='256701171010';
const cats=[
['trees','Trees, seedlings & biodiversity','Indigenous trees, fruit trees, seedlings and restoration support.',[
['Muvule (Iroko) seedlings','A valued indigenous timber tree for long-term restoration and biodiversity planting.'],
['Musizi seedlings','A fast-growing native species for restoration and suitable agroforestry sites.'],
['Markhamia seedlings','A flowering indigenous tree suited to mixed planting and habitat support.'],
['Grevillea seedlings','A popular farm-boundary and agroforestry tree; site suitability matters.'],
['Fruit tree seedlings','Seasonal fruit varieties for household gardens and community orchards.'],
['Native tree seedling bundle','A curated mix of indigenous seedlings for restoration projects; exact species confirmed before dispatch.']]],
['cooking','Clean cooking & fuels','Cleaner cooking options and household fuel alternatives.',[
['LPG starter kit enquiry','Ask about cylinder sizes, regulators, hoses and safe installation options.'],
['LPG refill enquiry','Request a refill quote and confirm the available cylinder exchange arrangement.'],
['Improved biomass cookstove','Efficient stove options designed to use fuel more effectively.'],
['Institutional improved cookstove','Larger cooking solutions for schools, kitchens and community facilities.'],
['Biomass briquettes','Alternative solid fuel made from suitable biomass residues; ask about supply.'],
['Briquette stove','A stove designed for compatible briquette fuels and cleaner cooking practices.']]],
['solar','Solar & clean energy','Practical solar lighting, power and energy accessories.',[
['Solar lantern','Portable solar lighting for homes, study and outdoor use.'],
['Solar home lighting kit','A small household system for lights and device charging.'],
['Solar panel','Panel options for appropriately sized off-grid systems.'],
['Solar charge controller','Regulates charging between compatible solar panels and batteries.'],
['Solar battery','Energy storage options; sizing and compatibility must be confirmed.'],
['Solar security light','Outdoor lighting options for paths, compounds and shared spaces.']]],
['waste','Waste, recycling & circular economy','Products and practical support for waste reduction and responsible handling.',[
['Household waste sorting bins','Separate organic, recyclable and residual waste at source.'],
['Colour-coded institutional bins','Multi-stream bins for schools, offices and shared facilities.'],
['Home compost bin','Contain suitable organic waste for composting at home or in a garden.'],
['Reusable collection sacks','Durable sacks for sorting and temporary storage of dry recyclables.'],
['Community clean-up kit','Basic clean-up supplies for organised community activities.'],
['Waste audit & management plan','A service enquiry for site assessment, waste mapping and practical recommendations.']]],
['water','Clean water, sanitation & hygiene','Household water treatment, safe storage and hygiene essentials.',[
['Household water filter','Explore filtration options suited to the water source and household needs.'],
['Water storage container','Covered storage options to help protect treated drinking water.'],
['Water purification tablets enquiry','Ask about approved treatment options and correct use guidance.'],
['Handwashing station','Portable or fixed handwashing solutions for homes and institutions.'],
['Handwashing soap bundle','Everyday hand hygiene supplies for household or community use.'],
['Rainwater harvesting kit','Guttering and storage components for a suitable rainwater collection setup.']]],
['agriculture','Sustainable agriculture & soil health','Growing supplies and nature-positive practices for homes and farms.',[
['Organic compost','Soil improvement material for gardens and suitable crop production.'],
['Vermicompost enquiry','Nutrient-rich worm compost; availability and packaging confirmed on request.'],
['Kitchen garden starter kit','A starter selection of seeds and basic growing supplies.'],
['Cover crop & vegetable seed kit','Seasonal seed selection for household food gardens and soil-cover planting.'],
['Seedling nursery tray','Reusable propagation trays for raising seedlings.'],
['Soil and farm advisory visit','A service enquiry for sustainable soil, composting and farm practice guidance.']]],
['health','Community health & household wellbeing','Health education materials and practical household wellbeing supplies.',[
['Community health education pack','Printed learning materials for approved community awareness sessions.'],
['First-aid kit enquiry','Ask about suitable first-aid kit sizes for home, school or workplace.'],
['Mosquito net enquiry','Explore household protection options and available sizes.'],
['Reusable sanitary pad set','Reusable menstrual products; sizes, care and suitability confirmed on enquiry.'],
['Household hygiene bundle','A practical set of everyday cleaning and hygiene essentials.'],
['Community health outreach','A service enquiry for awareness sessions and community engagement.']]],
['home','Reusable & sustainable household goods','Everyday alternatives that reduce waste and support mindful consumption.',[
['Reusable shopping bags','Washable bags for shopping and daily carrying.'],
['Reusable food storage set','Reusable containers and covers for household food storage.'],
['Refillable water bottle','A reusable bottle for daily hydration.'],
['Reusable cleaning cloth set','Washable alternatives to disposable household wipes.'],
['Energy-saving LED bulbs','Efficient lighting options; confirm fitting and wattage before purchase.'],
['Eco-friendly cleaning products','Ask about available lower-impact household cleaning options.']]]
];
const photos={hands:'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85',
trees:['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85'],
cooking:['https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1000&q=85'],
solar:['https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=85'],
waste:['https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1604187351574-c75ca79f5807?auto=format&fit=crop&w=1000&q=85'],
water:['https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1000&q=85'],
agriculture:['https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85'],
health:['https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85'],
home:['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85']
};
const products=[];
const seenProductNames=new Set();
cats.forEach(function(c){c[3].forEach(function(p,i){
const key=p[0].normalize('NFKC').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
if(seenProductNames.has(key))return;
seenProductNames.add(key);
products.push({id:c[0]+'-'+i,cat:c[0],category:c[1],name:p[0],desc:p[1],images:photos[c[0]],service:i===5&&(c[0]==='waste'||c[0]==='agriculture'||c[0]==='health')});
});});
let cart={},selected='all',search='';
function qty(){return Object.values(cart).reduce((a,b)=>a+b,0);}
function card(p){return '<article class="market-card"><button type="button" class="market-open" data-open="'+p.id+'"><img loading="lazy" src="'+p.images[0]+'" alt="'+p.name+'"><span class="image-count">2 photos · View details</span></button><div class="market-card-body"><small>'+p.category+'</small><button type="button" class="product-title" data-open="'+p.id+'">'+p.name+'</button><p>'+p.desc+'</p><div class="quote-line">Price on request · Confirmed by our team</div><div class="market-card-actions"><div class="stepper"><button type="button" data-card-step="-1" data-id="'+p.id+'">−</button><output id="q-'+p.id+'">1</output><button type="button" data-card-step="1" data-id="'+p.id+'">+</button></div><button type="button" class="market-add" data-add="'+p.id+'">Add</button></div><button type="button" class="buy-now" data-buy="'+p.id+'">Buy now ↗</button></div></article>';}
function ecoShop(){return banner('eco-shop')+'<section class="section market-section"><div class="wrap"><div class="market-intro"><div><p class="kicker">Ubuntu SHEI Eco Market</p><h2>A living marketplace for a healthier planet.</h2><p>Explore trees, clean energy, waste solutions, water, sustainable farming and everyday eco-products. Open any item for full details and more photos.</p></div><div class="market-stats"><strong>'+products.length+'</strong><span>products · '+cats.length+' categories</span></div></div><div class="market-toolbar"><div class="market-tabs"><button class="active" data-category="all">All categories</button>'+cats.map(c=>'<button data-category="'+c[0]+'">'+c[1]+'</button>').join('')+'</div><input id="marketSearch" type="search" placeholder="Search products and services…" aria-label="Search products and services"></div><div id="marketGrid" class="market-grid"></div><div id="marketEmpty" class="empty-state" hidden>No products match this search.</div><section class="market-services"><div class="section-head"><p class="kicker">Beyond products</p><h2>Services that connect the whole ecosystem.</h2><p>Our team assesses each request and confirms whether Ubuntu SHEI or a qualified local partner can deliver it.</p></div><div class="service-grid"><article><b>🌳</b><h3>Tree planting & restoration</h3><p>Seedling enquiries, species selection, planting plans, aftercare and community greening.</p><a href="#/contact">Enquire →</a></article><article><b>♻</b><h3>Waste management</h3><p>Waste audits, sorting guidance, recycling pathways, composting and collection enquiries.</p><a href="#/waste">Request support →</a></article><article><b>☀</b><h3>Clean energy access</h3><p>Cleaner cooking, solar lighting and household energy product enquiries and referrals.</p><a href="#/contact">Discuss options →</a></article><article><b>💧</b><h3>Water, sanitation & hygiene</h3><p>Safe water awareness, household treatment enquiries, hygiene education and institutional support.</p><a href="#/contact">Discuss WASH →</a></article><article><b>🌱</b><h3>Sustainable agriculture</h3><p>Composting, soil health, kitchen gardens, nursery support and nature-positive practices.</p><a href="#/contact">Ask about farm support →</a></article><article><b>🤝</b><h3>Community education & outreach</h3><p>Environmental awareness, community health education, school engagement and volunteer activities.</p><a href="#/volunteer">Get involved →</a></article></div></section><div class="market-checkout" id="marketCheckout"><div class="checkout-heading"><div><p class="kicker">Your selection</p><h2>Basket & order request</h2></div><div class="basket-count" id="marketBasketCount">0 items</div></div><div id="marketCartLines" class="market-cart-lines"><p class="empty-cart">Your basket is empty.</p></div><div class="market-total"><span>Total quantity</span><strong id="marketTotalQty">0 items</strong></div><div class="market-total"><span>Price total</span><strong>Quote required</strong></div><p class="note">Quantities and item totals update instantly. Product prices, stock and delivery are confirmed by our team; no guessed prices are shown.</p><form id="marketOrderForm" class="market-order-form"><div class="field"><label for="marketCustomer">Your name *</label><input id="marketCustomer" name="name" required placeholder="Full name"></div><div class="field"><label for="marketPhone">Phone number *</label><input id="marketPhone" name="phone" type="tel" required placeholder="+256…"></div><div class="field"><label for="marketLocation">Delivery location *</label><input id="marketLocation" name="location" required placeholder="Area, town and landmark"></div><div class="field"><label for="marketNotes">Notes / specifications</label><textarea id="marketNotes" name="notes" placeholder="Species, size, capacity, waste type or service requirements"></textarea></div><button class="btn" type="submit">Send order request on WhatsApp ↗</button></form></div></div></section><div id="productDialog" class="product-dialog" aria-hidden="true"><div class="product-dialog-backdrop" data-close></div><section class="product-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="dialogProductName"><button class="dialog-close" type="button" data-close aria-label="Close">×</button><div id="productDialogContent"></div></section></div>';}
function paint(){const g=document.getElementById('marketGrid');if(!g)return;const list=products.filter(p=>(selected==='all'||p.cat===selected)&&(p.name+' '+p.desc+' '+p.category).toLowerCase().includes(search));g.innerHTML=list.map(card).join('');document.getElementById('marketEmpty').hidden=!!list.length;}
function paintCart(){const host=document.getElementById('marketCartLines');if(!host)return;const n=qty();document.getElementById('marketBasketCount').textContent=n+' item'+(n===1?'':'s');document.getElementById('marketTotalQty').textContent=n+' item'+(n===1?'':'s');host.innerHTML=Object.keys(cart).length?Object.keys(cart).map(id=>{const p=products.find(x=>x.id===id);return '<div class="market-cart-line"><span>'+p.name+'<small>Price confirmed by team</small></span><div class="stepper"><button type="button" data-cart-step="-1" data-id="'+id+'">−</button><output>'+cart[id]+'</output><button type="button" data-cart-step="1" data-id="'+id+'">+</button></div><button type="button" class="cart-remove" data-remove="'+id+'">Remove</button></div>';}).join(''):'<p class="empty-cart">Your basket is empty. Add a product to begin.</p>';}
function add(id,n){cart[id]=Math.min(99,(cart[id]||0)+n);paintCart();}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;document.getElementById('productDialogContent').innerHTML='<div class="detail-gallery"><img id="detailMainImage" src="'+p.images[0]+'" alt="'+p.name+'"><div><button class="detail-thumb active" data-photo="'+p.images[0]+'"><img src="'+p.images[0]+'" alt="Photo 1"></button><button class="detail-thumb" data-photo="'+p.images[1]+'"><img src="'+p.images[1]+'" alt="Photo 2"></button></div></div><div class="detail-copy"><small>'+p.category+'</small><h2 id="dialogProductName">'+p.name+'</h2><p>'+p.desc+'</p><p>Ubuntu SHEI can help confirm suitable specifications, supplier availability, quantities and delivery arrangements. Final pricing and product suitability are confirmed before an order is accepted.</p><div class="quote-line">Price on request · Confirmed by our team</div><h3>Before ordering</h3><ul><li>Confirm current availability and specifications</li><li>Confirm quantity, location and lead time</li><li>Confirm final quote and installation or aftercare requirements</li></ul><div class="detail-actions"><div class="stepper"><button type="button" data-detail-step="-1">−</button><output id="detailQty">1</output><button type="button" data-detail-step="1">+</button></div><button type="button" class="market-add" data-detail-add="'+id+'">Add to basket</button><button type="button" class="buy-now" data-detail-buy="'+id+'">Buy now ↗</button></div></div>';const d=document.getElementById('productDialog');d.classList.add('open');d.setAttribute('aria-hidden','false');document.body.classList.add('dialog-open');}
function closeProduct(){const d=document.getElementById('productDialog');if(d){d.classList.remove('open');d.setAttribute('aria-hidden','true');}document.body.classList.remove('dialog-open');}
function partnerships(){return banner('partnerships')+'<section class="section"><div class="wrap"><div class="split"><div class="split-copy"><p class="kicker">Collaboration network</p><h2>Better outcomes grow through shared expertise.</h2><p>Ubuntu SHEI welcomes dialogue with environmental organisations, clean-energy providers, water and sanitation specialists, research institutions, responsible businesses and community groups.</p><p>The organisations below are <strong>potential collaborators and sector references</strong>, not confirmed Ubuntu SHEI partners. Any partnership or joint activity will be published only after it is formally agreed.</p><a class="btn" href="#/contact">Propose a partnership</a></div><div class="split-media"><img src="'+photos.hands+'" alt="People collaborating on a community project"><div class="media-tag">CONNECT · LEARN · DELIVER</div></div></div><div class="section-head partner-heading"><p class="kicker">Uganda sustainability ecosystem</p><h2>Organisations to connect with</h2><p>Explore organisations active in related fields. Website identity marks link to their official sites.</p></div><div class="partner-grid">'+[
['Environmental Alert','Environment · sustainable agriculture · WASH','envalert.org','https://envalert.org/'],
['JESE','Landscape restoration · livelihoods · water','jese.org','https://www.jese.org/'],
['JEEP','Clean energy · environment education','jeepfolkecenter.org','https://jeepfolkecenter.org/'],
['IGES','Waste recovery · circular economy','iges.ug','https://iges.ug/'],
['Munansi Green Initiative','Urban greening · composting · clean energy','munansi.com','https://www.munansi.com/'],
['Make It Green Again Uganda','Forest restoration · biodiversity','migau.org','https://migau.org/'],
['YLEC Uganda','Youth · climate action · waste management','ylecug.org','https://ylecug.org/'],
['Live in Green','Clean energy · sustainable waste · agroecology','liveingreen.org','https://www.liveingreen.org/']
].map(x=>'<a href="'+x[3]+'" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain='+x[2]+'&sz=128" alt="'+x[0]+' logo"><b>'+x[0]+'</b><span>'+x[1]+'</span></a>').join('')+'</div><div class="partner-note"><strong>Transparency:</strong> These are independent organisations. Their appearance here does not imply sponsorship, endorsement, a formal partnership or permission to represent them as Ubuntu SHEI partners. This section will be updated as actual collaborations are agreed.</div></div></section>'+cta('Are you an organisation working in a related field?','Let’s explore a practical collaboration that benefits communities and the environment.','Start a partnership discussion');}
function initMarket(){if(!document.getElementById('marketGrid'))return;paint();paintCart();document.querySelectorAll('[data-category]').forEach(b=>b.onclick=()=>{selected=b.dataset.category;document.querySelectorAll('[data-category]').forEach(x=>x.classList.toggle('active',x===b));paint();});document.getElementById('marketSearch').oninput=e=>{search=e.target.value.toLowerCase().trim();paint();};document.getElementById('marketGrid').addEventListener('click',e=>{let b=e.target.closest('[data-open]');if(b){openProduct(b.dataset.open);return;}b=e.target.closest('[data-card-step]');if(b){const o=document.getElementById('q-'+b.dataset.id);o.textContent=Math.max(1,Math.min(99,+o.textContent + +b.dataset.cardStep));return;}b=e.target.closest('[data-add]');if(b){add(b.dataset.add,+document.getElementById('q-'+b.dataset.add).textContent);return;}b=e.target.closest('[data-buy]');if(b){const quantity=Number(document.getElementById('q-'+b.dataset.buy)?.textContent||1);add(b.dataset.buy,Math.max(1,Math.min(99,quantity)));document.getElementById('marketCheckout').scrollIntoView({behavior:'smooth'});}});const d=document.getElementById('productDialog');d.addEventListener('click',e=>{if(e.target.closest('[data-close]')){closeProduct();return;}let b=e.target.closest('[data-photo]');if(b){document.getElementById('detailMainImage').src=b.dataset.photo;d.querySelectorAll('.detail-thumb').forEach(x=>x.classList.toggle('active',x===b));return;}b=e.target.closest('[data-detail-step]');if(b){const o=document.getElementById('detailQty');o.textContent=Math.max(1,Math.min(99,+o.textContent + +b.dataset.detailStep));return;}b=e.target.closest('[data-detail-add]');if(b){add(b.dataset.detailAdd,+document.getElementById('detailQty').textContent);closeProduct();return;}b=e.target.closest('[data-detail-buy]');if(b){add(b.dataset.detailBuy,+document.getElementById('detailQty').textContent);closeProduct();document.getElementById('marketCheckout').scrollIntoView({behavior:'smooth'});}});document.getElementById('marketCartLines').addEventListener('click',e=>{let b=e.target.closest('[data-cart-step]');if(b){cart[b.dataset.id]=Math.max(0,(cart[b.dataset.id]||0)+ +b.dataset.cartStep);if(!cart[b.dataset.id])delete cart[b.dataset.id];paintCart();return;}b=e.target.closest('[data-remove]');if(b){delete cart[b.dataset.remove];paintCart();}});document.getElementById('marketOrderForm').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;if(!qty()){alert('Add at least one item first.');return;}const data=Object.fromEntries(new FormData(f));const lines=Object.keys(cart).map(id=>{const p=products.find(x=>x.id===id);return '- '+p.name+' × '+cart[id];});const msg=['UBUNTU SHEI ECO MARKET — ORDER / SERVICE REQUEST'].concat(lines,['','Customer details:'],Object.entries(data).map(x=>x[0]+': '+x[1]),['','Please confirm availability, specifications, final prices and delivery/service arrangements before payment.']).join('\n');window.location.assign('https://wa.me/'+WA+'?text='+encodeURIComponent(msg));});}
const originalInitForms=initForms;
initForms=function(){originalInitForms();initMarket();};
// The Eco Market is a section of the main Ubuntu SHEI website, not a separate page.
const mainHome=home;
home=function(){return mainHome()+ecoShop().replace(banner('eco-shop'),'').replace('<section class="section market-section">','<section id="eco-shop" class="section market-section">');};
pages.home=home;
pages['eco-shop']=home;
pages.partnerships=partnerships;
const originalRender=render;
render();
if(decodeURIComponent(location.hash.slice(1)).replace(/^\\/+/, '').split('?')[0]==='eco-shop'){
  document.getElementById('eco-shop')?.scrollIntoView({behavior:'smooth'});
}
window.addEventListener('hashchange',function(){
  if(decodeURIComponent(location.hash.slice(1)).replace(/^\\/+/, '').split('?')[0]==='eco-shop'){
    requestAnimationFrame(()=>document.getElementById('eco-shop')?.scrollIntoView({behavior:'smooth'}));
  }
});
document.addEventListener('keydown',function(event){if(event.key==='Escape')closeProduct();});
})();
