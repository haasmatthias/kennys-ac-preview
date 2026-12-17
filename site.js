const jobs=[["kitchen", "Ductless cooling", "A wall-mounted mini-split above the kitchen cabinets leaves the counter and floor clear."], ["outside", "Outdoor mini-split", "A slim cover follows the siding to protect the lines that connect the indoor and outdoor units."], ["ac", "Central air", "An outdoor condenser sits on a dedicated pad alongside the house."], ["ducts", "Custom ductwork", "Duct runs follow the layout of the rooms while the framing is still open."], ["indoor", "Indoor equipment", "A look at the indoor unit and its connections."]];

const get=id=>document.getElementById(id),menu=get('menu'),nav=get('nav'),dialog=document.querySelector('dialog');
function showNav(on){nav.classList.toggle('shown',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>showNav(!nav.classList.contains('shown'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))showNav(false)});
const panels=[...document.querySelectorAll('#services details')];
function change(i){let item=jobs[[2,4,3][i]];get('servicePic').src=document.querySelectorAll('.photo img')[[2,4,3][i]].src;get('servicePic').alt=item[1]}
function pick(i){panels.forEach((p,j)=>p.open=i===j);change(i)}
panels.forEach((p,i)=>p.ontoggle=()=>{if(p.open)change(i)});
let current=0;
function displayPhoto(i){
 current=(i+jobs.length)%jobs.length;
 const [,title,text]=jobs[current];
 get('full').src=document.querySelectorAll('.photo img')[current].src;
 get('full').alt=title;get('caption').textContent=(current+1)+' / '+jobs.length+' · '+title;get('note').textContent=text;
}
document.querySelectorAll('.photo').forEach((btn,i)=>btn.onclick=()=>{displayPhoto(i);dialog.showModal()});
get('close').onclick=()=>dialog.close();
get('previous').onclick=()=>displayPhoto(current-1);
get('next').onclick=()=>displayPhoto(current+1);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')showNav(false);
 if(dialog.open && e.key==='ArrowRight')displayPhoto(current+1);
 if(dialog.open && e.key==='ArrowLeft')displayPhoto(current-1);
});
