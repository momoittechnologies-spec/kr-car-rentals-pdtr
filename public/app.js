'use strict';
const get = id => document.getElementById(id);
const header = document.querySelector('.header');
const desktopToggle = get('rentals-toggle'), desktopMenu = get('rentals-menu');
function setDropdown(open) {
  desktopToggle?.setAttribute('aria-expanded', String(open));
  if (desktopMenu) desktopMenu.hidden = !open;
}
desktopToggle?.addEventListener('click', () => setDropdown(desktopMenu.hidden));
document.addEventListener('click', e => {
  if (desktopMenu && !desktopMenu.contains(e.target) && !desktopToggle.contains(e.target)) setDropdown(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && desktopMenu && !desktopMenu.hidden) {setDropdown(false); desktopToggle.focus();}
});
const sheet = get('mobile-menu'), openMenu = get('open-menu');
openMenu?.addEventListener('click', () => {
  if (sheet?.showModal) {sheet.showModal(); document.body.classList.add('menu-open'); openMenu.setAttribute('aria-expanded','true');}
});
get('close-menu')?.addEventListener('click', () => sheet.close());
sheet?.addEventListener('click', e => {
  if (e.target === sheet || e.target.closest('a')) sheet.close();
});
sheet?.addEventListener('close', () => {
  document.body.classList.remove('menu-open');
  openMenu?.setAttribute('aria-expanded','false');
});
const fleet = get('fleet-grid');
function scrollFleet(direction) {
  if (!fleet) return;
  const card = fleet.querySelector('.fleet-card');
  fleet.scrollBy({left:direction * ((card?.getBoundingClientRect().width || 300) + 12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
function fleetButtons() {
  if(!fleet) return;
  get('fleet-prev').disabled = fleet.scrollLeft < 4;
  get('fleet-next').disabled = fleet.scrollLeft + fleet.clientWidth >= fleet.scrollWidth - 4;
}
get('fleet-prev')?.addEventListener('click', () => scrollFleet(-1));
get('fleet-next')?.addEventListener('click', () => scrollFleet(1));
fleet?.addEventListener('scroll', fleetButtons,{passive:true});
addEventListener('resize', fleetButtons); fleetButtons();
const form = get('booking-form'), rental = get('rental'), pickup = get('pickup'), drop = get('drop'), dest = get('destination'), capacity = get('capacity');
function dateLimits() {
  if (!pickup || !drop) return;
  pickup.min = new Date(Date.now()+19800000).toISOString().slice(0,10);
  drop.min = pickup.value || pickup.min;
  if (drop.value && drop.value < drop.min) drop.value = '';
}
function updateCapacity(requested) {
  if (!capacity || !rental) return;
  const current = requested ?? capacity.value;
  const car = rental.value === 'Self-drive car' || rental.value === 'Car with driver';
  const tempo = rental.value === 'Tempo Traveller';
  const options = car ? [['','Not sure / ask KR'],['5-seater','5-seater'],['7-seater','7-seater']] :
    tempo ? [['12-seater','12-seater']] :
    rental.value === 'Mini bus' ? [['','KR will confirm seating']] : [['','Choose rental type first']];
  capacity.replaceChildren(...options.map(([value,label])=>new Option(label,value)));
  capacity.value = options.some(([value])=>value===current) ? current : options[0][0];
  // Seating becomes available only for a chosen rental with defined seat categories.
  capacity.disabled = !car && !tempo;
}
// Accept local Indian mobile numbers and explicit international country codes.
function normalizeMobile(value) {
  const clean = value.trim().replace(/[\s().-]/g,'');
  if (/^[6-9]\d{9}$/.test(clean)) return '+91'+clean;
  if (/^0[6-9]\d{9}$/.test(clean)) return '+91'+clean.slice(1);
  if (/^91[6-9]\d{9}$/.test(clean)) return '+'+clean;
  if (/^\+91[6-9]\d{9}$/.test(clean)) return clean;
  if (!clean.startsWith('+91') && /^\+[1-9]\d{7,14}$/.test(clean)) return clean;
  return '';
}
function preset(r,d,c) {
  if(r && rental && [...rental.options].some(option => option.value === r)) rental.value = r;
  if(d && dest) dest.value = d.slice(0,120);
  updateCapacity(c);
}
if(form) {
  const customerName = get('customer-name'), mobile = get('customer-mobile'), mobileError = get('mobile-error');
  function showMobileError(message) {
    mobile.setCustomValidity(message);
    if (message) mobile.setAttribute('aria-invalid','true');
    else mobile.removeAttribute('aria-invalid');
    mobileError.textContent = message;
    mobileError.hidden = !message;
  }
  function validateMobile() {
    const normalized = normalizeMobile(mobile.value);
    showMobileError(normalized ? '' : 'Enter a valid mobile number, including country code if outside India.');
    return normalized;
  }
  mobile.addEventListener('input',()=>showMobileError(''));
  mobile.addEventListener('blur',()=>{ if (mobile.value.trim()) validateMobile(); });
  const qs = new URLSearchParams(location.search);
  preset(qs.get('rental'),qs.get('destination'),qs.get('capacity'));
  rental.addEventListener('change',()=>updateCapacity());
  dateLimits();
  pickup.addEventListener('input',dateLimits);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    dateLimits();
    const phone = validateMobile();
    if(!form.reportValidity() || !rental.value || !phone)return;
    const name = customerName.value.trim().replace(/\s+/g,' ');
    const count = get('passengers').value;
    const dateFormat = new Intl.DateTimeFormat('en-IN', { day:'2-digit', month:'short', year:'numeric', timeZone:'UTC' });
    const displayDate = value => dateFormat.format(new Date(value+'T00:00:00Z'));
    // WhatsApp Web can corrupt supplementary-plane emoji in prefilled messages.
    // Use a single BMP text ornament and simple WhatsApp formatting for compatibility.
    const msg = [
      'Thank you for contacting *KR Car Rentals* in Proddatur, Kadapa.',
      '\u2726 *NEW BOOKING ENQUIRY*',
      ['*Customer details*',
       'Name: '+name,
       'Mobile: '+phone].join('\n'),
      ['*Rental details*',
       'Rental type: '+rental.value,
       'Vehicle seating: '+(capacity?.value || 'Please recommend a suitable vehicle'),
       count?'Passengers: '+count:''].filter(Boolean).join('\n'),
      ['*Journey details*',
       'Pickup location: '+get('place').value.trim(),
       'Destination: '+dest.value.trim(),
       'Pickup date: '+displayDate(pickup.value),
       'Return date: '+displayDate(drop.value)].join('\n'),
      '_Availability and final pricing will be confirmed by KR Car Rentals._',
      ['Contact: +91 *99126 88125*',
       'We are happy to help you.',
       'Thank you for choosing us!'].join('\n')
    ].join('\n\n');
    location.href='https://wa.me/919912688125?text='+encodeURIComponent(msg);
  });
  get('booking-submit').disabled = false;
  document.querySelectorAll('[data-rental],[data-destination],[data-capacity]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();
    preset(a.dataset.rental,a.dataset.destination,a.dataset.capacity || (a.dataset.rental ? '' : undefined));
    location.hash='booking';
    get('booking').scrollIntoView({block:'start'});
    rental.focus({preventScroll:true});
  }));
}


// Show the brand entrance briefly on each new page, without blocking slow connections.
const finishLoading=()=>document.documentElement.classList.remove('js-loading');
setTimeout(finishLoading, Math.max(0, 560-performance.now()));
addEventListener('pageshow',e=>{if(e.persisted)finishLoading();});
const desktopNav=document.querySelector('.desktop-nav');
const liquid=desktopNav?.querySelector('.nav-liquid');
const navItems=desktopNav?[...desktopNav.querySelectorAll('[data-nav]')]:[];
const dock=document.querySelector('.app-nav');
const dockIndicator=dock?.querySelector('.dock-indicator');
const dockItems=dock?[...dock.querySelectorAll('[data-nav]')]:[];
function moveDock(key){
  if(!dock||!dockIndicator)return;
  const item=dockItems.find(link=>link.dataset.nav===key);
  // The central booking action has its own raised highlight. Reviews, FAQs and actions are not dock tabs.
  if(!item||key==='booking'){
    dock.classList.remove('dock-ready');
    return;
  }
  const dockRect=dock.getBoundingClientRect(), rect=item.getBoundingClientRect();
  if(!dockRect.width||!rect.width){dock.classList.remove('dock-ready');return;}
  const gap=2;
  dockIndicator.style.transform='translate3d('+(rect.left-dockRect.left-dock.clientLeft+gap)+'px,'+(rect.top-dockRect.top-dock.clientTop+gap)+'px,0)';
  dockIndicator.style.width=Math.max(0,rect.width-gap*2)+'px';
  dockIndicator.style.height=Math.max(0,rect.height-gap*2)+'px';
  dock.classList.add('dock-ready');
}
let dockIntent=null, dockTimer;
function setDockActive(key){
  const actual=dockItems.some(item=>item.dataset.nav===key)?key:
    document.body.dataset.page==='home'?'home':null;
  dockItems.forEach(item=>{
    if(item.dataset.nav===actual)item.setAttribute('aria-current','location');
    else item.removeAttribute('aria-current');
  });
  moveDock(actual);
}
function syncDock(key){setDockActive(dockIntent||key);}
function clearDockIntent(){
  dockIntent=null;
  clearTimeout(dockTimer);
  setDockActive(currentSection);
}
dockItems.forEach(item=>item.addEventListener('click',()=>{
  // On the homepage, keep the destination selected during the native anchor scroll.
  if(document.body.dataset.page!=='home'||!item.getAttribute('href')?.startsWith('#'))return;
  dockIntent=item.dataset.nav;
  clearTimeout(dockTimer);
  setDockActive(dockIntent);
  dockTimer=setTimeout(clearDockIntent,850);
}));
addEventListener('touchmove',()=>{if(dockIntent)clearDockIntent();},{passive:true});
addEventListener('wheel',()=>{if(dockIntent)clearDockIntent();},{passive:true});
let currentSection='home', previewItem=null;
function moveLiquid(item){
  if(!desktopNav||!liquid||!item)return;
  const navRect=desktopNav.getBoundingClientRect(), itemRect=item.getBoundingClientRect();
  if(!navRect.width||!itemRect.width){liquid.classList.remove('ready');return;}
  const left=itemRect.left-navRect.left-desktopNav.clientLeft;
  const top=itemRect.top-navRect.top-desktopNav.clientTop;
  liquid.style.transform='translate3d('+left+'px,'+top+'px,0)';
  liquid.style.width=itemRect.width+'px';
  liquid.style.height=itemRect.height+'px';
  liquid.classList.add('ready');
}
function activeItem(){
  const key=currentSection==='booking'?'fleet':currentSection;
  return navItems.find(item=>item.dataset.nav===key)||navItems[0];
}
function highlight(key){
  currentSection=key;
  document.querySelectorAll('[data-nav]').forEach(a=>{
    if(a.dataset.nav===key)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  desktopToggle?.classList.toggle('active',key==='fleet'||key==='booking');
  if(!previewItem)moveLiquid(activeItem());
  syncDock(key);
}
function navByLocation(){
  const hash=location.hash.slice(1);
  const page=document.body.dataset.page;
  highlight(page==='service'?'fleet':page==='contact'?'contact':page==='routes'?'trips':(['fleet','booking','trips','reviews','faq','contact'].includes(hash)?hash:'home'));
}
let navTick=false;
function navByScroll(){
  if(document.body.dataset.page!=='home'||navTick)return;
  navTick=true;
  requestAnimationFrame(()=>{
    navTick=false;
    const marker=(header?.getBoundingClientRect().bottom||0)+Math.min(160,innerHeight*.22);
    let key='home';
    for(const id of ['fleet','booking','trips','reviews','faq','contact']){
      const section=get(id);
      if(section && section.getBoundingClientRect().top<=marker)key=id;
    }
    highlight(key);
  });
}
navItems.forEach(item=>{
  const target=item===desktopToggle?item.parentElement:item;
  target?.addEventListener('pointerenter',()=>{previewItem=item;moveLiquid(item);});
  target?.addEventListener('focusin',()=>{previewItem=item;moveLiquid(item);});
});
function restoreLiquid(){previewItem=null;moveLiquid(activeItem());}
desktopNav?.addEventListener('pointerleave',restoreLiquid);
desktopNav?.addEventListener('focusout',e=>{if(!desktopNav.contains(e.relatedTarget))restoreLiquid();});
addEventListener('hashchange',()=>{navByLocation();navByScroll();});
addEventListener('scroll',navByScroll,{passive:true});
addEventListener('resize',()=>{
  if(innerWidth>1050&&sheet?.open)sheet.close();
  moveLiquid(previewItem||activeItem());
  syncDock(currentSection);
  navByScroll();
});
if(document.fonts?.ready)document.fonts.ready.then(()=>{moveLiquid(previewItem||activeItem());syncDock(currentSection);});
navByLocation();navByScroll();
