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
const form = get('booking-form'), rental = get('rental'), pickup = get('pickup'), drop = get('drop'), dest = get('destination');
function dateLimits() {
  if (!pickup || !drop) return;
  pickup.min = new Date(Date.now()+19800000).toISOString().slice(0,10);
  drop.min = pickup.value || pickup.min;
  if (drop.value && drop.value < drop.min) drop.value = '';
}
function preset(r,d) {
  if(r && rental && [...rental.options].some(option => option.value === r)) rental.value = r;
  if(d && dest) dest.value = d.slice(0,120);
}
if(form) {
  const qs = new URLSearchParams(location.search);
  preset(qs.get('rental'),qs.get('destination'));
  dateLimits();
  pickup.addEventListener('input',dateLimits);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    dateLimits();
    if(!form.reportValidity())return;
    const count = get('passengers').value;
    const msg = [
      'Hello KR Car Rentals! Please share availability and a quote.',
      'Rental: '+rental.value,
      'Pickup: '+get('place').value.trim(),
      'Destination: '+dest.value.trim(),
      'Pickup date: '+pickup.value,
      'Return date: '+drop.value,
      count?'Passengers: '+count:'',
      'Please confirm the vehicle and total charges.'
    ].filter(Boolean).join('\n');
    location.href='https://wa.me/919912688125?text='+encodeURIComponent(msg);
  });
  document.querySelectorAll('[data-rental],[data-destination]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();
    preset(a.dataset.rental,a.dataset.destination);
    location.hash='booking';
    get('booking').scrollIntoView({block:'start'});
    rental.focus({preventScroll:true});
  }));
}
get('year').textContent = new Date().getFullYear();

// Show the brand entrance briefly on each new page, without blocking slow connections.
const finishLoading=()=>document.documentElement.classList.remove('js-loading');
setTimeout(finishLoading, Math.max(0, 560-performance.now()));
addEventListener('pageshow',e=>{if(e.persisted)finishLoading();});
const desktopNav=document.querySelector('.desktop-nav');
const liquid=desktopNav?.querySelector('.nav-liquid');
const navItems=desktopNav?[...desktopNav.querySelectorAll('[data-nav]')]:[];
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
}
function navByLocation(){
  const hash=location.hash.slice(1);
  const page=document.body.dataset.page;
  highlight(page==='service'?'fleet':page==='contact'?'contact':(['fleet','booking','trips','reviews','faq','contact'].includes(hash)?hash:'home'));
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
  navByScroll();
});
if(document.fonts?.ready)document.fonts.ready.then(()=>moveLiquid(previewItem||activeItem()));
navByLocation();navByScroll();
