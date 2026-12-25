const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
// dil: secim butun sayfalarda hatirlanir
const dil=$('#dil'),hat={al(){try{return localStorage.dil}catch{}},yaz(v){try{localStorage.dil=v}catch{}}};$$('[data-en]').forEach(e=>e.dataset.tr=e.textContent);
function dilSec(en){document.documentElement.lang=en?'en':'tr';$$('[data-en]').forEach(e=>e.textContent=en?e.dataset.en:e.dataset.tr);dil.textContent=en?'TR':'EN';dil.setAttribute('aria-label',en?'Türkçeye geç':'Switch to English')}
dil.onclick=()=>{const en=document.documentElement.lang==='tr';dilSec(en);hat.yaz(en?'en':'tr')};if(hat.al()==='en')dilSec(true);
// buyutec: tekerlek, iki parmak, surukleme, cift tik, klavye
if($('.buyutec')){
const bu=$('.buyutec'),masa=$('.masa'),im=$('img',masa),ac=$$('.ac');let n=0,W=1,H=1,o=1,enaz=1,x=0,y=0;const pt=new Map();
const ciz=()=>{const a=masa.clientWidth,b=masa.clientHeight,w=W*o,h=H*o;x=w<=a?(a-w)/2:Math.min(0,Math.max(a-w,x));y=h<=b?(b-h)/2:Math.min(0,Math.max(b-h,y));im.style.transform=`translate(${x}px,${y}px) scale(${o})`};
const sig=()=>{enaz=Math.min(masa.clientWidth/W,masa.clientHeight/H);o=enaz;x=y=0;ciz()};
const yak=(k,cx=masa.clientWidth/2,cy=masa.clientHeight/2)=>{const e=Math.min(Math.max(1.6,enaz),Math.max(enaz,o*k));x=cx-(cx-x)*e/o;y=cy-(cy-y)*e/o;o=e;ciz()};
function goster(i){n=(i+ac.length)%ac.length;const b=ac[n];W=+b.dataset.w;H=+b.dataset.h;im.width=W;im.height=H;im.src=$('img',b).currentSrc||$('img',b).src;im.alt=$('img',b).alt;$('header p',bu).textContent=`${n+1}/${ac.length}  ${$('h2',b.closest('figure')).textContent}`;sig();const c=n,g=new Image();g.onload=()=>{if(c===n)im.src=g.src};g.src=b.dataset.b}
ac.forEach((b,i)=>b.onclick=()=>{bu.showModal();document.documentElement.style.overflow='hidden';goster(i)});
bu.onclose=()=>{document.documentElement.style.overflow='';pt.clear();ac[n].focus({preventScroll:true});ac[n].scrollIntoView({block:'nearest'})};
$$('header button',bu).forEach(b=>b.onclick=()=>({'-':()=>yak(.6),'+':()=>yak(1.7),o:()=>goster(n-1),s:()=>goster(n+1),x:()=>bu.close()})[b.dataset.i]());
addEventListener('keydown',e=>{if(!bu.open)return;const f={ArrowLeft:()=>goster(n-1),ArrowRight:()=>goster(n+1),'+':()=>yak(1.4),'=':()=>yak(1.4),'-':()=>yak(.7)}[e.key];if(f){e.preventDefault();f()}});
const yer=e=>{const r=masa.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
masa.addEventListener('wheel',e=>{e.preventDefault();yak(Math.exp(-e.deltaY*.0016),...yer(e))},{passive:false});
masa.ondblclick=e=>{o>enaz*1.05?sig():yak(Math.max(2.6,1/o),...yer(e))};
masa.onpointerdown=e=>{masa.setPointerCapture(e.pointerId);pt.set(e.pointerId,yer(e));masa.classList.add('tut')};
masa.onpointermove=e=>{if(!pt.has(e.pointerId))return;const q=yer(e),p=pt.get(e.pointerId);if(pt.size===1){x+=q[0]-p[0];y+=q[1]-p[1];ciz()}else{const d=[...pt.entries()].find(([k])=>k!==e.pointerId)[1],u=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);yak(u(q,d)/Math.max(1,u(p,d)),(q[0]+d[0])/2,(q[1]+d[1])/2)}pt.set(e.pointerId,q)};
masa.onpointerup=masa.onpointercancel=e=>{pt.delete(e.pointerId);if(!pt.size)masa.classList.remove('tut')};addEventListener('resize',()=>bu.open&&sig());
}
