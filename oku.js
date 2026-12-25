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
function goster(i){n=(i+ac.length)%ac.length;const b=ac[n];W=+b.dataset.w;H=+b.dataset.h;im.width=W;im.height=H;im.src=$('img',b).currentSrc||$('img',b).src;im.alt=$('img',b).alt;$('header p',bu).textContent=(b=>{const q=b.closest('.is-blok');return `${$('.no',b).textContent}  ${q?$('h3',q).textContent+', ':''}${$('h2,h4',b).textContent}`})(b.closest('figure'));sig();const c=n,g=new Image();g.onload=()=>{if(c===n)im.src=g.src};g.src=b.dataset.b}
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
// videolar tiklaninca yuklenir
$$('.oynat').forEach(b=>b.onclick=()=>{let v;if(b.dataset.yt){v=document.createElement('iframe');v.src=`https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;v.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';v.allowFullscreen=true;v.referrerPolicy='strict-origin-when-cross-origin'}else{$$('video').forEach(q=>q.pause());v=document.createElement('video');v.src=b.dataset.mp4;v.controls=v.autoplay=v.muted=v.playsInline=true}v.title=b.getAttribute('aria-label');const d=document.createElement('div');d.className='oynat';d.append(v);b.replaceWith(d);v.focus()});
// Mercek kapagi
const mk=$('.mercekli');if(mk){let x=.68,y=.42,hx=x,hy=y,son=-1e9;mk.onpointermove=e=>{const r=mk.getBoundingClientRect();hx=(e.clientX-r.left)/r.width;hy=(e.clientY-r.top)/r.height;son=performance.now()};(function f(z){if(z-son>2500){hx=.6+.26*Math.sin(z/2600);hy=.45+.2*Math.sin(z/1700)}x+=(hx-x)*.1;y+=(hy-y)*.1;mk.style.setProperty('--mx',x*100+'%');mk.style.setProperty('--my',y*100+'%');requestAnimationFrame(f)})(0)}
$$('.kopya').forEach(b=>b.onclick=()=>{const en=()=>document.documentElement.lang==='en',s=getSelection(),r=document.createRange();r.selectNodeContents($('.mail'));s.removeAllRanges();s.addRange(r);let ok=false;try{ok=document.execCommand('copy')}catch{}const tamam=()=>{s.removeAllRanges();b.textContent=en()?'Copied':'Kopyalandı'};b.textContent=en()?'Address selected':'Adres seçildi';if(ok)tamam();else navigator.clipboard?.writeText('kubrante.art@gmail.com').then(tamam,()=>{});setTimeout(()=>b.textContent=en()?'Copy address':'Adresi kopyala',2200)});

// G&A ad seridi: hangi projedeysek adi isaretlenir ve seritte gorunur kalir
const gs=$('.ga-serit');if(gs){const ad=$$('a:not(.ga-ad)',gs).map(a=>[a,$(a.getAttribute('href'))]);let son=null,bek=0;const bak=()=>{bek=0;const y=$('.ust').offsetHeight+gs.offsetHeight+innerHeight*.3;let s=null;for(const q of ad)if(q[1].getBoundingClientRect().top<y)s=q[0];if(s===son)return;son?.classList.remove('acik');son?.removeAttribute('aria-current');son=s;if(s){s.classList.add('acik');s.setAttribute('aria-current','true')}gs.scrollTo({left:s?s.offsetLeft-gs.clientWidth/2+s.offsetWidth/2:0,behavior:'smooth'})};addEventListener('scroll',()=>bek||=requestAnimationFrame(bak),{passive:true});bak()}
