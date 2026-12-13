/* Jofeg store: shop, cart, product details, wiring planner and WhatsApp ordering. */
(function(J){
const C=J.config, P=J.PRODUCTS, CATS=J.CATEGORIES, esc=J.esc, art=J.art;
const $=s=>document.querySelector(s);
const money=v=>C.CURRENCY+Number(v).toLocaleString('en-GH',{minimumFractionDigits:2,maximumFractionDigits:2});
const byId=Object.fromEntries(P.map(p=>[p.id,p]));
const cat=id=>CATS.find(c=>c[0]==id)||['','',''];
const wa=text=>`https://wa.me/${C.WHATSAPP}?text=${encodeURIComponent(text)}`;
const okPhone=v=>{const d=v.replace(/\D/g,'');return d.length>=9&&d.length<=13};
const tel=n=>'tel:+233'+n.replace(/\s/g,'').replace(/^0/,'');
const icPhone='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3.5h3l1.5 4.5-2 1.2a11 11 0 0 0 7.3 7.3l1.2-2 4.5 1.5v3A2 2 0 0 1 18.5 21 16 16 0 0 1 3 5.5a2 2 0 0 1 2-2Z"/></svg>';
const icPin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const icAdd='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const icArrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const icClock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const icTok='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 3 2.5 5 5.5 5"/></svg>';

/* ---------- storage (this browser only) ---------- */
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('jofeg-'+k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem('jofeg-'+k,JSON.stringify(v))}catch(e){}}};
const has=id=>Object.prototype.hasOwnProperty.call(byId,id);
const MAXQ=999,cleanQ=v=>Math.min(MAXQ,Math.max(0,Math.floor(Number(v))||0));
const clip=(v,n)=>String(v||'').trim().slice(0,n);
let cart=store.get('cart',{});
if(!cart||typeof cart!='object'||Array.isArray(cart))cart={};
for(const k of Object.keys(cart)){const q=cleanQ(cart[k]);if(!has(k)||!q)delete cart[k];else cart[k]=q}
let who=store.get('who',{});if(!who||typeof who!='object'||Array.isArray(who))who={};

/* ---------- contact details from config ---------- */
const tiktok=`https://www.tiktok.com/@${C.TIKTOK}`;
$('#heroCalls').innerHTML=C.PHONES.map(n=>`<a href="${tel(n)}">${icPhone}${esc(n)}</a>`).join('');
$('#contactInfo').innerHTML=C.PHONES.map((n,i)=>`<a href="${tel(n)}">${icPhone}<span><b>${esc(n)}</b><small>${i?'Call':'Call or WhatsApp'}</small></span></a>`).join('')
  +(C.MAP_URL&&/^https:\/\//.test(C.MAP_URL)?`<a href="${esc(C.MAP_URL)}" target="_blank" rel="noopener">${icPin}<span><b>${esc(C.LOCATION)}</b><small>${C.LANDMARK?esc(C.LANDMARK)+', ':''}open in Maps</small></span></a>`
    :`<div>${icPin}<span><b>${esc(C.LOCATION)}</b><small>${C.LANDMARK?esc(C.LANDMARK)+', ':''}Ahafo Region, Ghana</small></span></div>`)
  +(C.HOURS?`<div>${icClock}<span><b>${esc(C.HOURS)}</b><small>Opening hours</small></span></div>`:'')
  +`<a href="${tiktok}" target="_blank" rel="noopener">${icTok}<span><b>@${esc(C.TIKTOK)}</b><small>TikTok</small></span></a>`;
/* optional facts: shown only once filled in config.js */
const hf=$('#heroFacts');if(C.HOURS){hf.innerHTML=`${icClock}<span>Open ${esc(C.HOURS)}</span>`}else hf.remove();
document.querySelectorAll('[data-cfg]').forEach(li=>{const v=C[li.dataset.cfg];if(v){li.querySelector('span').textContent=v;li.hidden=false}});
$('#heroWa').href=wa('Hello Jofeg Engineering, I would like to order some electrical items.');
$('#footContact').innerHTML=C.PHONES.map(n=>`<li><a href="${tel(n)}">${esc(n)}</a></li>`).join('')+`<li><a href="https://wa.me/${C.WHATSAPP}" target="_blank" rel="noopener">WhatsApp us</a></li><li>${esc(C.LOCATION)}</li><li><a href="${tiktok}" target="_blank" rel="noopener">TikTok @${esc(C.TIKTOK)}</a></li>`;
document.querySelectorAll('.ph1').forEach(e=>e.textContent=C.PHONES[0]);
$('#waFloat').href=wa('Hello Jofeg Engineering, I have a question.');
$('#yr').textContent=new Date().getFullYear();

/* ---------- shop ---------- */
const PHONE=matchMedia('(max-width:700px)').matches,PAGE=PHONE?8:24;
let filter='all',query='',sort='cat',limit=PAGE;
const controls=p=>{const q=cart[p.id]||0;return q
  ?`<div class="qty"><button type="button" data-dec="${p.id}" aria-label="Remove one ${esc(p.n)}">−</button><span>${q}</span><button type="button" data-inc="${p.id}" aria-label="Add one ${esc(p.n)}">+</button></div>`
  :`<button class="add" type="button" data-inc="${p.id}" aria-label="Add ${esc(p.n)} to cart">${icAdd}<span>Add to cart</span></button>`};
const card=p=>`<article class="p"><button class="art" type="button" data-open="${p.id}" aria-label="Details for ${esc(p.n)}">${art(p)}${filter=='all'?`<span class="cat">${esc(cat(p.c)[1])}</span>`:''}</button><div class="b"><h3><a href="#p-${p.id}" data-open="${p.id}">${esc(p.n)}</a></h3><p class="spec">${esc(p.s)}</p><div class="row"><span class="price">${money(p.p)}</span><span data-ctl="${p.id}">${controls(p)}</span></div></div></article>`;
function renderGrid(){
  const words=query.toLowerCase().replace(/mm2/g,'mm²').split(/\s+/).filter(Boolean).map(w=>w.length>3?w.replace(/(es|s)$/,''):w);
  const order=CATS.map(c=>c[0]);
  let list=P.filter(p=>(filter=='all'||p.c==filter)&&words.every(w=>(p.n+' '+p.s+' '+cat(p.c)[1]).toLowerCase().includes(w)));
  if(sort=='az')list.sort((a,b)=>a.n.localeCompare(b.n));
  else if(sort=='low')list.sort((a,b)=>a.p-b.p);
  else if(sort=='high')list.sort((a,b)=>b.p-a.p);
  else list.sort((a,b)=>order.indexOf(a.c)-order.indexOf(b.c));
  $('#count').textContent=`${list.length} ${list.length==1?'item':'items'}${filter!='all'?' in '+cat(filter)[1]:''}${query?` matching "${query}"`:''}`;
  $('#catDesc').textContent=filter=='all'?'Home wiring materials first, plus lighting, tools and everyday appliances. Tap any item for details.':cat(filter)[3];
  const shown=list.slice(0,limit),left=list.length-shown.length;
  $('#more').hidden=!left;$('#more').textContent=PHONE?`Show all ${list.length} items`:`Show ${Math.min(left,PAGE)} more (${left} left)`;
  $('#grid').innerHTML=list.length?shown.map(card).join('')
    :`<div class="empty full">No items match. Try another word, or <a href="#contact" data-req="Bulk materials quote">send us your list</a>: we can source most electrical items.</div>`;
}
function renderChips(){
  $('#chips').innerHTML=[['all','All items']].concat(CATS).map(c=>`<button type="button" data-cat="${c[0]}" aria-pressed="${filter==c[0]}">${esc(c[1])} <small>(${c[0]=='all'?P.length:P.filter(p=>p.c==c[0]).length})</small></button>`).join('');
}
$('#catTiles').innerHTML=CATS.map(c=>`<button type="button" data-cat="${c[0]}"><span class="ca">${art(P.find(x=>x.c==c[0]))}</span><span class="cn">${esc(c[1])}</span><small>${P.filter(p=>p.c==c[0]).length} items</small></button>`).join('');
$('#statProducts').textContent=P.length+'+';$('#aboutStock').textContent=`${P.length} items in ${CATS.length} categories, from cables and breakers to lighting and appliances`;
$('#footCats').innerHTML=CATS.map(c=>`<li><a href="#shop" data-cat="${c[0]}">${esc(c[1])}</a></li>`).join('');

/* ---------- cart ---------- */
const orderText=()=>{const ids=Object.keys(cart),t=ids.reduce((s,k)=>s+cart[k]*byId[k].p,0);
  return `Hello Jofeg Engineering, I would like to order:\n${ids.map(k=>`• ${cart[k]} × ${byId[k].n} [${k}] (${money(byId[k].p*cart[k])})`).join('\n')}\n\nWebsite total: ${money(t)} (Jofeg confirms the final price)\nName: ${clip($('#oName').value,80)||'-'}\nPhone: ${clip($('#oPhone').value,20)||'-'}\n${$('#oWhere').value}${$('#oLoc').value.trim()?' – '+clip($('#oLoc').value,120):''}`};
function renderCart(){
  const ids=Object.keys(cart);
  const n=ids.reduce((s,k)=>s+cart[k],0), total=ids.reduce((s,k)=>s+cart[k]*byId[k].p,0);
  document.querySelectorAll('.cartCount').forEach(e=>{e.textContent=n;e.classList.toggle('has',n>0)});$('#cartOpen').setAttribute('aria-label',`Open cart, ${n} ${n==1?'item':'items'}`);$('#total').textContent=money(total);$('#cartN').textContent=n?`(${n} ${n==1?'item':'items'})`:'';
  $('#items').innerHTML=ids.length?ids.map(k=>{const p=byId[k];return `<div class="ci"><button class="mini" type="button" data-open="${k}" aria-label="Details">${art(p)}</button><div><b>${esc(p.n)}</b><small>${money(p.p)} each</small><strong>${money(p.p*cart[k])}</strong></div><div class="qty"><button type="button" data-dec="${k}" aria-label="Remove one">−</button><span>${cart[k]}</span><button type="button" data-inc="${k}" aria-label="Add one">+</button></div></div>`}).join('')
    :`<div class="empty gap">Your cart is empty.<br><a href="#shop" data-close>Browse the shop</a> or <a href="#plan" data-close>plan a house wiring</a>.</div>`;
  const a=$('#orderWa');a.href=ids.length?wa(orderText()):'#shop';a.classList.toggle('off',!ids.length);
  store.set('cart',cart);
}
function setQty(id,q){if(!has(id))return;q=cleanQ(q);if(q>0)cart[id]=q;else delete cart[id];document.querySelectorAll(`[data-ctl="${id}"]`).forEach(el=>el.innerHTML=controls(byId[id]));renderCart()}
let tt;const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2000)};
let cartFrom=null;
const openCart=e=>{cartFrom=e&&e.currentTarget||null;document.body.classList.add('open');$('#drawer').setAttribute('aria-hidden','false');renderCart();$('#cartClose').focus()};
const closeCart=()=>{if(!document.body.classList.contains('open'))return;const inside=$('#drawer').contains(document.activeElement);document.body.classList.remove('open');$('#drawer').setAttribute('aria-hidden','true');if(inside)(cartFrom&&cartFrom.offsetParent?cartFrom:$('#cartOpen')).focus({preventScroll:true})};
$('#drawer').addEventListener('keydown',e=>{if(e.key!='Tab')return;const f=[...$('#drawer').querySelectorAll('button,a[href],input,select')].filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}});
['oName','oPhone','oLoc'].forEach(k=>{const el=$('#'+k);el.value=who[k]||'';el.addEventListener('input',()=>{who[k]=el.value;store.set('who',who);el.classList.remove('bad');$('#orderErr').hidden=true;renderCart()})});
$('#oWhere').addEventListener('change',()=>{$('#oLoc').placeholder=$('#oWhere').value=='Deliver to me'?'Town / landmark (needed)':'Town / landmark';renderCart()});
$('#cartOpen').onclick=openCart;document.querySelectorAll('[data-cart]').forEach(b=>b.onclick=openCart);$('#cartClose').onclick=$('#veil').onclick=closeCart;
$('#orderWa').addEventListener('click',e=>{
  if(!Object.keys(cart).length){e.preventDefault();closeCart();$('#shop').scrollIntoView();return}
  const miss=[['oName','your name'],['oPhone','a phone number']].filter(([k])=>!$('#'+k).value.trim());
  const badPhone=!miss.length&&!okPhone($('#oPhone').value);
  const needLoc=$('#oWhere').value!=='Pickup at Ahafo Kenyasi'&&!$('#oLoc').value.trim();
  ['oName','oPhone','oLoc'].forEach(k=>$('#'+k).classList.remove('bad'));
  if(miss.length||badPhone||needLoc){e.preventDefault();const err=$('#orderErr');err.hidden=false;
    if(miss.length){err.textContent=`Please add ${miss.map(m=>m[1]).join(' and ')} so we can confirm your order.`;miss.forEach(([k])=>$('#'+k).classList.add('bad'));$('#'+miss[0][0]).focus()}
    else if(badPhone){err.textContent='Please check the phone number (for example 024 123 4567).';$('#oPhone').classList.add('bad');$('#oPhone').focus()}
    else{err.textContent='Please add your delivery location.';$('#oLoc').classList.add('bad');$('#oLoc').focus()}
    return}
  $('#orderErr').hidden=true;
});
$('#copyOrder').onclick=async()=>{if(!Object.keys(cart).length)return toast('Your cart is empty');try{await navigator.clipboard.writeText(orderText());toast('Order copied. Paste it into SMS or WhatsApp.')}catch(e){toast('Copy is not allowed here. Use the WhatsApp button.')}};
let undo=null;
$('#clearCart').onclick=()=>{if(!Object.keys(cart).length)return;undo={...cart};cart={};document.querySelectorAll('[data-ctl]').forEach(el=>el.innerHTML=controls(byId[el.dataset.ctl]));renderCart();
  $('#items').insertAdjacentHTML('afterbegin','<p class="note gap">Cart emptied. <button class="link" type="button" id="undoClear">Undo</button></p>');
  $('#undoClear').onclick=()=>{cart=undo;undo=null;renderGrid();renderCart()}};

/* ---------- product details ---------- */
let cur=null,lastFocus=null;
function openProduct(id,push){if(!has(id))return;
  const p=byId[id];if(!p)return;if($('#pd').hidden)lastFocus=document.activeElement;cur=p;
  $('#pdArt').innerHTML=art(p);$('#pdCat').textContent=cat(p.c)[1];$('#pdTitle').textContent=p.n;$('#pdSpec').textContent=p.s;
  $('#pdDesc').textContent=cat(p.c)[3];$('#pdPrice').textContent=money(p.p);$('#pdQty').value=cart[id]||1;
  $('#pdAdd').textContent=cart[id]?'Update cart':'Add to cart';
  $('#pdAsk').href=wa(`Hello Jofeg Engineering, I have a question about: ${p.n} (${p.s}).`);
  const rel=(J.RELATED[p.c]||[]).filter(r=>r!=id&&byId[r]).slice(0,4);
  $('#pdRel').innerHTML=rel.map(r=>{const q=byId[r];return `<button type="button" class="relc" data-open="${r}">${art(q)}<span>${esc(q.n)}</span><b>${money(q.p)}</b></button>`}).join('');
  $('#pd').hidden=false;document.body.classList.add('modal');$('#pdClose').focus();
  if(push&&location.hash!='#p-'+id)history.replaceState(null,'','#p-'+id);
}
function closeProduct(){$('#pd').hidden=true;document.body.classList.remove('modal');if(location.hash.startsWith('#p-'))history.replaceState(null,'','#shop');cur=null;if(lastFocus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true})}
$('#pd').addEventListener('keydown',e=>{if(e.key!='Tab')return;const f=[...$('#pd').querySelectorAll('button,a[href],input')].filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}});
$('#pdClose').onclick=closeProduct;
$('#pdShare').onclick=async()=>{if(!cur)return;const url=location.href.split('#')[0].split('?')[0]+'#p-'+cur.id,text=`${cur.n} at Jofeg Engineering`;
  if(navigator.share){try{await navigator.share({title:text,text,url})}catch(e){}return}
  try{await navigator.clipboard.writeText(url);toast('Link copied. Paste it to share.')}catch(e){window.open(wa(text+': '+url),'_blank','noopener')}};
$('#pd').addEventListener('click',e=>{if(e.target.id=='pd')closeProduct()});
const pq=()=>Math.max(1,cleanQ(parseInt($('#pdQty').value,10)));
$('#pdMinus').onclick=()=>$('#pdQty').value=Math.max(1,pq()-1);
$('#pdPlus').onclick=()=>$('#pdQty').value=pq()+1;
$('#pdAdd').onclick=()=>{setQty(cur.id,pq());toast(`${pq()} × ${cur.n} in your cart`);closeProduct()};

/* ---------- wiring planner ---------- */
const pf={bedrooms:'pBed',rooms:'pRoom',outside:'pOut',acs:'pAc'};
const saved=store.get('plan',null);if(saved)for(const k in pf)if(saved[k]!=null)$('#'+pf[k]).value=saved[k];
let plan=null,planOpen=false;
function renderPlan(){
  const v={};for(const k in pf){const el=$('#'+pf[k]);v[k]=Math.min(+el.max||50,Math.max(0,parseInt(el.value,10)||0));if(el.value!==''&&+el.value!==v[k])el.value=v[k]}
  store.set('plan',v);plan=J.estimate(v);
  const total=plan.items.reduce((s,[id,q])=>s+q*byId[id].p,0);
  $('#planSum').innerHTML=`<div><b>${plan.lights}</b>light points</div><div><b>${plan.sockets}</b>sockets</div><div><b>${plan.ways}</b>board ways</div>`;
  $('#planRows').innerHTML=plan.items.map(([id,q,why])=>`<tr><td><button class="link" type="button" data-open="${id}">${esc(byId[id].n)}</button></td><td>${esc(why)}</td><td class="n">${q}</td><td class="n">${money(q*byId[id].p)}</td></tr>`).join('');
  const PLAN_SHOW=8,hide=plan.items.length>PLAN_SHOW+2,mb=$('#planMore');
  $('#planTable').classList.toggle('short',hide&&!planOpen);
  mb.hidden=!hide;mb.setAttribute('aria-expanded',planOpen);mb.textContent=planOpen?'Show fewer items':`Show all ${plan.items.length} items`;
  $('#planTotal').textContent=money(total);
  $('#planWa').href=wa(`Hello Jofeg Engineering, please quote materials and labour for wiring a house:\n${v.bedrooms} bedrooms, ${v.rooms} other rooms, ${v.outside} outside lights, ${v.acs} AC units.\n\nPlanner list:\n${plan.items.map(([id,q])=>`• ${q} × ${byId[id].n}`).join('\n')}\n\nEstimated materials: ${money(total)}`);
}
$('#planForm').addEventListener('input',renderPlan);
$('#planMore').onclick=()=>{planOpen=!planOpen;renderPlan();if(!planOpen)$('#planTable').scrollIntoView({block:'nearest'})};
$('#planForm').addEventListener('submit',e=>e.preventDefault());
$('#planAdd').onclick=()=>{for(const [id,q] of plan.items)cart[id]=(cart[id]||0)+q;renderGrid();renderCart();toast(`${plan.items.length} planner items added to your cart`);openCart()};

/* ---------- services and request form ---------- */
const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
$('#sgrid').innerHTML=J.SERVICES.map(([t,img,list,d],i)=>`<article class="s reveal"><div class="sh"><div class="pic">${img?`<img src="${img}" alt="" loading="lazy" width="96" height="96">`:ic(d)}</div><div><span class="num">${String(i+1).padStart(2,'0')}</span><h3>${esc(t)}</h3></div></div><ul>${list.map(l=>`<li>${esc(l)}</li>`).join('')}</ul><a class="slink" href="#contact" data-req="${esc(t)}">Request this service ${icArrow}</a></article>`).join('');
$('#rSvc').innerHTML=J.SERVICES.map(s=>`<option>${esc(s[0])}</option>`).join('')+'<option>Bulk materials quote</option><option>Something else</option>';
const fieldErr=(id,msg)=>{const el=$('#'+id),er=$('#'+id+'Err');el.classList.toggle('bad',!!msg);msg?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid');er.textContent=msg||'';er.hidden=!msg};
['rName','rPhone'].forEach(id=>$('#'+id).addEventListener('input',()=>{fieldErr(id,'');if(!document.querySelector('#req .bad'))$('#reqErr').hidden=true}));
$('#req').addEventListener('submit',e=>{
  e.preventDefault();
  const name=clip($('#rName').value,80),phone=clip($('#rPhone').value,20),note=$('#reqNote'),sum=$('#reqErr');
  const errs=[];
  if(!name)errs.push(['rName','Please add your name.']);
  if(!phone)errs.push(['rPhone','Please add a phone number so we can reach you.']);
  else if(!okPhone(phone))errs.push(['rPhone','Please check the phone number, for example 024 123 4567.']);
  fieldErr('rName','');fieldErr('rPhone','');
  if(errs.length){
    errs.forEach(([id,m])=>fieldErr(id,m));
    sum.innerHTML=`<b>${errs.length==1?'One thing to fix':errs.length+' things to fix'} before sending:</b><ul>${errs.map(([id,m])=>`<li><a href="#${id}" data-fix="${id}">${esc(m)}</a></li>`).join('')}</ul>`;
    sum.hidden=false;sum.focus();return}
  sum.hidden=true;note.classList.remove('err');note.textContent='Opening WhatsApp with your request…';
  const a=document.createElement('a');a.href=wa(`Hello Jofeg Engineering, I need: ${$('#rSvc').value}\nName: ${name}\nPhone: ${phone}\nLocation: ${clip($('#rLoc').value,120)||'-'}\n\n${clip($('#rMsg').value,2000)}`);a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>{note.textContent=`If WhatsApp did not open, call us on ${C.PHONES.join(' or ')}.`},1500);
});
$('#reqErr').addEventListener('click',e=>{const a=e.target.closest('[data-fix]');if(a){e.preventDefault();$('#'+a.dataset.fix).focus()}});

/* ---------- mobile menu ---------- */
const menuBtn=$('#menuBtn'),nav=$('#mainNav');
const setMenu=o=>{nav.classList.toggle('show',o);menuBtn.setAttribute('aria-expanded',o)};
menuBtn.onclick=()=>setMenu(!nav.classList.contains('show'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('click',e=>{if(nav.classList.contains('show')&&!e.target.closest('.top'))setMenu(false)});
matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});

/* ---------- one click handler for the whole page ---------- */
document.addEventListener('click',e=>{
  const t=e.target;
  const inc=t.closest('[data-inc]'),dec=t.closest('[data-dec]'),c=t.closest('[data-cat]'),op=t.closest('[data-open]'),rq=t.closest('[data-req]'),st=t.closest('[data-step]');
  if(inc){const id=inc.dataset.inc;if(!has(id))return;const first=!cart[id];setQty(id,(cart[id]||0)+1);if(first)toast(`Added: ${byId[id].n}`)}
  else if(dec){const id=dec.dataset.dec;setQty(id,(cart[id]||0)-1)}
  else if(op){e.preventDefault();if(!$('#pd').hidden&&cur)closeProduct();openProduct(op.dataset.open,true)}
  else if(c){filter=c.dataset.cat;limit=PAGE;renderChips();renderGrid();if(!c.closest('#chips')){e.preventDefault();$('#shop').scrollIntoView()}}
  else if(st){const el=$('#'+st.dataset.step);el.value=Math.min(+el.max||50,Math.max(0,(parseInt(el.value,10)||0)+ +st.dataset.d));renderPlan()}
  if(rq){$('#rSvc').value=rq.dataset.req}
  if(t.closest('[data-close]'))closeCart();
});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){if(!$('#pd').hidden)closeProduct();else{closeCart();setMenu(false)}}});
$('#q').addEventListener('input',e=>{query=e.target.value.trim();limit=PAGE;renderGrid()});
$('#more').onclick=()=>{limit=PHONE?Infinity:limit+PAGE;renderGrid()};
$('#sort').addEventListener('change',e=>{sort=e.target.value;renderGrid()});
const route=()=>{const m=location.hash.match(/^#p-([\w-]+)$/);if(m&&has(m[1]))openProduct(m[1],false)};
window.addEventListener('hashchange',route);

/* ---------- hero search ---------- */
const goSearch=v=>{const q=$('#q');q.value=v;query=v.trim();filter='all';limit=PAGE;renderChips();renderGrid();$('#shop').scrollIntoView()};
$('#heroSearch').addEventListener('submit',e=>{e.preventDefault();goSearch($('#hq').value)});
document.querySelectorAll('[data-search]').forEach(b=>b.onclick=()=>{$('#hq').value=b.dataset.search;goSearch(b.dataset.search)});

/* ---------- header shadow, tab bar highlight, reveal on scroll ---------- */
document.addEventListener('focusin',e=>document.body.classList.toggle('typing',!!e.target.closest('input,textarea,select')));
document.addEventListener('focusout',()=>document.body.classList.remove('typing'));
const hdr=$('.top'),waF=$('#waFloat');const onScroll=()=>{hdr.classList.toggle('scrolled',scrollY>8);waF.classList.toggle('show',scrollY>innerHeight*.6)};addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver' in window){
  const tabs=[...document.querySelectorAll('.tabbar a,.nav a')];
  const so=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)tabs.forEach(t=>{const on=t.getAttribute('href')=='#'+en.target.id;t.classList.toggle('on',on);if(on)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current')})}),{rootMargin:'-45% 0px -50% 0px'});
  ['home','shop','plan','services','about','faq','contact'].forEach(id=>so.observe($('#'+id)));
  const busy=new Set(),fo=new IntersectionObserver(es=>{es.forEach(en=>en.isIntersecting?busy.add(en.target):busy.delete(en.target));document.body.classList.toggle('nofab',busy.size>0)},{rootMargin:'-20% 0px -20% 0px'});
  ['#grid','#plan','#contact','#about','#faq','.cta'].forEach(id=>fo.observe($(id)));
  document.documentElement.classList.add('rv');
  const ro=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');ro.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));
}

const qs=new URLSearchParams(location.search),qq=(qs.get('q')||'').trim().slice(0,80),qc=qs.get('cat');
if(qc&&CATS.some(c=>c[0]==qc))filter=qc;
if(qq){query=qq;$('#q').value=qq;$('#hq').value=qq}
renderChips();renderGrid();renderCart();renderPlan();route();
if((qq||qc)&&!location.hash.startsWith('#p-'))requestAnimationFrame(()=>$('#shop').scrollIntoView());
})(window.Jofeg);
