const jobs=[["kitchen", "Ductless cooling", "A wall-mounted mini-split above the kitchen cabinets leaves the counter and floor clear."], ["outside", "Outdoor mini-split", "A slim cover follows the siding to protect the lines that connect the indoor and outdoor units."], ["ac", "Central air", "An outdoor condenser sits on a dedicated pad alongside the house."], ["ducts", "Custom ductwork", "Duct runs follow the layout of the rooms while the framing is still open."], ["indoor", "Indoor equipment", "A look at the indoor unit and its connections."], ["rheem", "Equipment delivery", "A Rheem outdoor unit on the truck before installation. AI-edited illustration based on a truck photo."]];

const get=id=>document.getElementById(id),menu=get('menu'),nav=get('nav'),dialog=document.querySelector('dialog');
function showNav(on){nav.classList.toggle('shown',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'\u00D7':'\u2630';menu.setAttribute('aria-label',on?'Close menu':'Open menu')}
menu.onclick=()=>{
 const opening=!nav.classList.contains('shown');
 showNav(opening);
 if(opening)nav.querySelector('a').focus({preventScroll:true});
};
nav.addEventListener('focusout',e=>{
 if(e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget!==menu)showNav(false);
});
menu.addEventListener('blur',e=>{if(!nav.contains(e.relatedTarget))showNav(false)});
document.addEventListener('click',e=>{if(!menu.contains(e.target))showNav(false)});
const panels=[...document.querySelectorAll('#services details')];
function change(i){
 const info=panels[i].dataset;
 get('servicePic').src=info.photo;
 get('servicePic').alt=info.caption;
 get('serviceName').textContent=info.caption;
}
function pick(i){panels.forEach((p,j)=>p.open=i===j);change(i)}
panels.forEach((p,i)=>p.ontoggle=()=>{if(p.open)change(i)});
if(dialog){let current=0;
function displayPhoto(i){
 current=(i+jobs.length)%jobs.length;
 const [,title,text]=jobs[current];
 get('full').src=document.querySelectorAll('.photo img')[current].dataset.original;
 get('full').alt=title;get('caption').textContent=(current+1)+' / '+jobs.length+' \u00B7 '+title;get('note').textContent=text;
}
document.querySelectorAll('.photo').forEach((btn,i)=>btn.onclick=()=>{displayPhoto(i);dialog.showModal()});
get('close').onclick=()=>dialog.close();
get('previous').onclick=()=>displayPhoto(current-1);
get('next').onclick=()=>displayPhoto(current+1);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('shown')){showNav(false);menu.focus()};
 if(dialog.open && e.key==='ArrowRight')displayPhoto(current+1);
 if(dialog.open && e.key==='ArrowLeft')displayPhoto(current-1);
});

let start;
dialog.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
dialog.addEventListener('touchend',e=>{
 if(!start)return;
 const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.5)displayPhoto(current+(x<0?1:-1));
 start=null;
});
}
const sticky=get('callbar');
const directCalls=[...document.querySelectorAll('header a[href^="tel:"],#intro a[href^="tel:"],.channels a[href^="tel:"],footer a[href^="tel:"]')];
function checkScroll(){
 sticky.hidden=directCalls.some(link=>{
  const r=link.getBoundingClientRect();
  return r.top>=0 && r.bottom<=innerHeight && r.height>0;
 }) || innerHeight<300 || document.activeElement===get('town');
}
window.addEventListener('scroll',checkScroll,{passive:true});
window.addEventListener('resize',checkScroll);
document.addEventListener('focusin',checkScroll);
document.addEventListener('focusout',()=>requestAnimationFrame(checkScroll));
window.addEventListener('load',checkScroll);
checkScroll();

document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('shown')){showNav(false);menu.focus()}});
if(get('reason')){
 const reason=get('reason'),town=get('town'),words=get('words'),copy=get('copy');
 function refresh(){
  words.textContent='Hi Clyde, '+(town.value.trim()?'I’m in '+town.value.trim()+'. ':'')+reason.value+((reason.selectedIndex===3||reason.selectedIndex===5)?'. Could we schedule a free estimate?':'. When could we arrange a visit?');
  copy.textContent='Copy message';get('draft').href='mailto:cmann119@yahoo.com?subject='+encodeURIComponent((reason.selectedIndex===3||reason.selectedIndex===5)?'New unit estimate':'HVAC service request')+'&body='+encodeURIComponent(words.textContent);
 }
 document.querySelectorAll('[data-choice]').forEach(a=>a.onclick=()=>{reason.selectedIndex=Number(a.dataset.choice);refresh()});
 window.addEventListener('pageshow',refresh);reason.onchange=town.oninput=refresh;refresh();
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(words.textContent);copy.textContent='Copied ✓'}catch{window.getSelection().selectAllChildren(words);copy.textContent='Select Copy on your device'}};
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');observer.unobserve(e.target)}}));
 document.querySelectorAll('section h2,.photo').forEach(el=>observer.observe(el))
}

document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>pick(Number(a.dataset.pick))));
