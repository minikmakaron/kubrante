const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)],kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),yum=v=>v*v*(3-2*v);
// Hareket varsayilan olarak acik: bilgisayarinda animasyonu kapatmis ziyaretciye altta kapatma dugmesi cikar
let sakin=false;try{sakin=localStorage.sakin==='1'}catch{}document.documentElement.classList.toggle('sakin',sakin);
if(sakin||matchMedia('(prefers-reduced-motion:reduce)').matches){const b=document.createElement('button');b.type='button';b.className='az';b.dataset.en=sakin?'Turn motion on':'Turn motion off';b.textContent=sakin?'Hareketi aç':'Hareketi kapat';b.onclick=()=>{try{localStorage.sakin=sakin?'':'1'}catch{}location.reload()};$('footer').append(b)}
const pr=$$('.proje'),[mer,kar,sir]=pr,g=$('.gar'),k=$('.kesit'),oda=$$('.odalar button'),sal=$$('.salon'),lis=$$('.liste button'),yan=$$('.yanik'),kare=$$('.kareler>div:not(.renk)'),isi=$$('.renk i'),W=1.3,E=2.3,M=[.5179,.2577,.3436],gir_=$("#giris"),gim=$$(".gorseller img"),gbt=$$("li [data-g]");
const boy=()=>innerHeight,kok=document.documentElement;
// acilista tekerlek siradan kaydirmadir
// Sahneler proje sayfasindan acilir (index.html#sahne-karaoke). Sonuna gelince sayfa biter, siradaki projenin sayfasina baglantiyla gecilir. [bas, son, giris, ad]
const AR=[[0,5.08,1.3,'Mercek Hotel'],[5.8,8.74,6.35,'Japan Karaoke'],[9.6,12.9,10.1,'Sirkeci Garı']];
let tur=false,ara=AR[0];const turAc=(a=AR[0])=>{tur=true;ara=a;if(a===AR[0])setTimeout(yIndir);kok.classList.add('tur');$('#yol').style.setProperty('--tb',a[1]-a[0]);$$('.siradaki a').forEach((e,i)=>e.hidden=i!==AR.indexOf(a))},turKap=()=>{tur=false;kok.classList.remove('tur')};
const arHangi=t=>AR.find(a=>t<=a[1]+.05)||AR[2];
const git=t=>{const y=v=>scrollTo({top:v,behavior:sakin?'auto':'smooth'}),z=v=>scrollTo({top:v,behavior:'instant'});if(t>50){if(tur){turKap();z(0)}y(document.body.scrollHeight);return}if(t<=0){if(tur&&ara!==AR[0]){turKap();z(0)}else y(0);return}const a=arHangi(t);if(!tur||ara!==a){turAc(a);z(0)}y((t-a[0])*boy())};
// girisle sahne arasinda yarim kalinmaz
let sonY=0,yon=1,durT=0;addEventListener('scroll',()=>{yon=scrollY<sonY?-1:1;sonY=scrollY;clearTimeout(durT);if(tur&&ara===AR[0])durT=setTimeout(()=>{const h=scrollY/boy();if(h<.01)turKap();else if(h<1.27)git(yon<0?0:1.3)},180)},{passive:true});
// okuma sayfasindan geri donunce kalinan sahne
addEventListener('pagehide',()=>{try{sessionStorage.tur=tur?ara[0]+Math.min(scrollY/boy(),ara[1]-ara[0]):''}catch{}});
try{const n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='back_forward'&&+sessionStorage.tur){history.scrollRestoration='manual';const t=+sessionStorage.tur,a=arHangi(t);turAc(a);scrollTo({top:(t-a[0])*boy(),behavior:'instant'})}}catch{}
$$('[data-git]').forEach(b=>b.onclick=()=>git(+b.dataset.git));
// sarki sozu
const soz=$('.soz');let kel=[];function sozYaz(en){soz.innerHTML='<i class="top"></i>'+(en?soz.dataset.enSoz:soz.dataset.tr).split(' ').map(w=>`<b>${w}</b>`).join(' ');kel=$$('b',soz)}sozYaz(false);
function sozDol(p){const x=p*kel.length,i=Math.min(kel.length-1,Math.floor(x)),f=kis(x-i);kel.forEach((w,j)=>w.style.setProperty('--d',(j<i?100:j>i?0:f*100)+'%'));
const w=kel[i];$('.top').style.transform=`translate(${w.offsetLeft+w.offsetWidth*f-6}px,${w.offsetTop-10-Math.sin(f*Math.PI)*16}px)`}
// dil
const dil=$('#dil');$$('[data-en]').forEach(e=>e.dataset.tr=e.textContent);
const dilSec=en=>{document.documentElement.lang=en?'en':'tr';$$('[data-en]').forEach(e=>e.textContent=en?e.dataset.en:e.dataset.tr);sozYaz(en);dil.textContent=en?'TR':'EN';requestAnimationFrame(()=>odak());dil.setAttribute('aria-label',en?'Türkçeye geç':'Switch to English')};dil.onclick=()=>{const en=document.documentElement.lang==='tr';dilSec(en);try{localStorage.dil=en?'en':'tr'}catch{}};try{if(localStorage.dil==='en')dilSec(true)}catch{}
if(location.hash==='#projeler'){history.replaceState(null,'',location.pathname);history.scrollRestoration='manual';scrollTo(0,0);setTimeout(()=>history.scrollRestoration='auto',500)}
// imlec
let px=null,py=null,son=-1e9;const el=e=>{px=e.clientX;py=e.clientY;son=performance.now()};addEventListener('pointermove',el,{passive:true});addEventListener('pointerdown',el,{passive:true});
// odalar
let ustu=-1,ustuT=0,aktifOda=-1;function odaSec(i){if(i===aktifOda)return;aktifOda=i;oda.forEach((b,j)=>{b.classList.toggle('acik',j===i);b.setAttribute('aria-pressed',j===i)});kar.style.setProperty('--r',oda[i].dataset.renk)}
oda.forEach((b,i)=>{b.onpointerenter=e=>{if(e.pointerType==='mouse'){ustu=i;ustuT=t}};b.onclick=()=>git(W+E+2.75+(i+.5)*.5)});$('.odalar').onpointerleave=()=>ustu=-1;
// salonlar
let aktifS=-1;function sec(i){if(i===aktifS)return;aktifS=i;g.dataset.s=i;k.style.setProperty('--m',M[i]);[lis,yan,kare].forEach(l=>l.forEach((x,j)=>x.classList.toggle('acik',j===i)));[lis,sal].forEach(l=>l.forEach((x,j)=>x.setAttribute('aria-pressed',j===i)))}
[lis,sal].forEach(l=>l.forEach((x,i)=>x.onclick=()=>git(W+E+[7.75,8.35,9.05][i])));
function isik(){const a=g.getBoundingClientRect(),r=$('.kareler').getBoundingClientRect(),h=sal[aktifS].getBoundingClientRect(),y=aktifS===0&&innerWidth>800;$('.isik polygon').setAttribute('fill',aktifS===0?'url(#hr)':'url(#hz)');
$('.isik polygon').setAttribute('points',[[r.left+(y?2:0),y?r.top+2:r.bottom-2],[r.right,r.bottom-2],[h.right,h.top+4],[h.left,h.top+4]].map(q=>[q[0]-a.left,q[1]-a.top]).join(' '))}
// Mercek: kaydirdikca odada yurume. Dosya bir kez iner, sonra kare kare gezilir
const yv=$('.yuru');let yHazir=false,yIstek=false,yHedef=0;
async function yIndir(){if(yIstek)return;yIstek=true;try{const b=await(await fetch('video/mercek-yuruyus'+(innerWidth<900?'-k':'')+'.mp4')).blob();yv.src=URL.createObjectURL(b);yv.preload='auto';yv.onloadeddata=()=>{yHazir=true};yv.load()}catch(e){yIstek=false}}
let yo=-1;function yuru(o,p){o=yHazir?o:0;if(o!==yo){yo=o;mer.style.setProperty('--yo',o)}if(!yHazir||!o)return;yHedef=p*(yv.duration-.1);if(!yv.seeking&&Math.abs(yv.currentTime-yHedef)>.02)yv.currentTime=yHedef}
// donen videolar yalnizca gorunurken oynar
const oyna=(v,a)=>{if(!v)return;if(a&&!sakin){if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()};
// karsilama: harflerin icinden projeler gorunur, kaydirinca L harfinin icinden Mercek'e girilir
let gi=-1,gUst=-1,gZ=0;function gSec(i){if(i===gi)return;gi=i;[gim,gbt].forEach(l=>l.forEach((x,j)=>x.classList.toggle('acik',j===i)));const n=new Image();n.alt='';n.src=gim[i].src;n.decode().catch(()=>{}).then(()=>{if(i!==gi)return;pen.append(n);setTimeout(()=>{while(pen.firstChild!==n&&pen.contains(n))pen.firstChild.remove()},750)})}const pen=$('.pencere');gSec(0);
pen.onclick=()=>gbt[gi].click();pen.onpointerenter=()=>{gUst=gi};pen.onpointerleave=()=>{gUst=-1;gZ=performance.now()};
gbt.forEach((b,i)=>{b.onpointerenter=()=>{gUst=i;gSec(i)};b.onfocus=()=>{gUst=i;gSec(i)};b.onpointerleave=b.onblur=()=>{gUst=-1;gZ=performance.now()}});
let odX=0;const odak=()=>{$$('.giris-alt>p').forEach(p=>p.style.maxWidth=innerWidth>800?$('.ogrenci').offsetLeft-24+'px':'');const h=$('#giris h1'),a=$('.giris-alt'),u=$('.ust').offsetHeight,dar=innerWidth<=800,bos=innerHeight-u-a.offsetHeight-(dar?12:20),ara=dar?12:34,en=Math.min(innerWidth*(dar?.78:.44),Math.max(120,(bos-ara-6)*4.4)),pay=Math.max(4,(bos-ara-en/4.4)/2);h.style.width=en+'px';h.style.top=u+pay+'px';a.style.bottom=(dar?12:20)+(dar?0:pay*.6)+'px';odX=h.offsetLeft+h.offsetWidth*h.dataset.ox;const o=$('.ogrenci').getBoundingClientRect().top-u-22-26;$('.pencere').style.setProperty('--ph',(o<90?0:Math.min(o,$('.ogrenci').offsetWidth*.8))+'px')};odak();addEventListener('resize',odak);document.fonts.ready.then(odak);
let geldiZ=0,sv=.62,oH=0;const ses=$('.ses');
// ana dongu: butun sahneler kaydirmaya bagli
const goster=(e,v)=>{e.classList.toggle('var',v);e.inert=!v};
let H=scrollY/boy(),T=0,t=0,lx=.62,ly=.42,ix=600,iy=300,onY=false;const kap=$('.kapilar');
function don(z){const hedef=tur?Math.min(ara[1],ara[0]+scrollY/boy()):0;H=sakin||Math.abs(hedef-H)>3?hedef:H+(hedef-H)*.14;if(Math.abs(hedef-H)<.0004)H=hedef;T=H-W;t=T<1.4?Math.max(0,T):Math.max(1.4,T-E);
const giriste=H<W-.12;goster(gir_,giriste);if(giriste){const q=kis(H/(W-.12)),s=gir_.style;s.setProperty('--olcek',Math.pow(260,q*q*(1.6-.6*q)));s.setProperty('--tx',(innerWidth/2-odX)*yum(kis(q/.7))+'px');s.setProperty('--ga',1-kis(q/.28));s.setProperty('--go',1-kis((q-.5)/.3));$('.krem').style.opacity=1-kis((q-.86)/.14);$('.giris-alt').inert=q>.2;if(gUst<0&&q<.1&&z-gZ>2400){gZ=z;gSec((gi+1)%gim.length)}}
if(!geldiZ&&H>.72)geldiZ=z,mer.classList.add('geldi');if(geldiZ&&H<.3)geldiZ=0,mer.classList.remove('geldi');
yuru(kis((T-1.05)/.25),kis((T-1.2)/2.5));
const p=H<.75?'g':t<2.1?0:t<5.55?1:2;document.body.dataset.p=p;goster(mer,t<2.1);mer.inert=giriste||t>=2.1;goster(kar,t>=2.1&&t<6);goster(sir,t>=5.2);
const yy=yHazir&&T>=1.3;mer.classList.toggle('yuruyor',yy);if(t<2.1&&!yy){const a=$('.sahne',mer).getBoundingClientRect(),b=$('.kutu').getBoundingClientRect();let hx=.68+.17*Math.sin(z/2300),hy=.42+.2*Math.sin(z/1500);if(sakin)hx=.7,hy=.4;if(z-son<3000&&px!==null){hx=(px-a.left)/a.width;hy=(py-a.top)/a.height}
lx+=(hx-lx)*.09;ly+=(hy-ly)*.09;const X=lx*a.width,Y=ly*a.height,b0=yum(kis((t-.1)/1)),gir=sakin?1:yum((geldiZ?yum(kis((z-geldiZ-900)/1100)):0)),r=(Math.min(a.width,a.height)*.24+b0*Math.hypot(a.width,a.height)*1.05)*gir,s=mer.style;
s.setProperty('--rr',r+'px');s.setProperty('--hx',X+'px');s.setProperty('--hy',Y+'px');s.setProperty('--lx',X+a.left-b.left+'px');s.setProperty('--ly',Y+a.top-b.top+'px');s.setProperty('--buyut',1.16-.16*b0)}
const kd=t<2.1?1-yum(kis((t-1.5)/.5)):yum(kis((t-2.15)/.6));kap.style.visibility=t>1.5&&t<2.75?'visible':'hidden';kap.style.setProperty('--k',kd*104+'%');
if(t>=2.1&&t<6){const v=Math.min(1,Math.abs(H-oH)*42);sv+=((.62+.6*v)-sv)*(v>.1?.3:.04);ses.style.setProperty('--sv',sv);kar.classList.toggle('yandi',t>2.35);if(ustu>=0&&Math.abs(t-ustuT)>.12)ustu=-1;odaSec(ustu>=0?ustu:kis(Math.floor((t-2.75)/.5),0,4));sozDol(kis((t-2.6)/2.45))}
if(t>=5.2){sir.style.setProperty('--iris',yum(kis((t-5.2)/.75))*125+'%');sec(t<8?0:t<8.65?1:2);const f=1-yum(kis((t-6.85)/.65));g.style.setProperty('--f',f);if(f>0){const a=g.getBoundingClientRect(),m=z-son<4000&&px!==null,rx=m?(px-a.left)/a.width:.5+.3*Math.sin(z/1700),ry=m?(py-a.top)/a.height:.4+.2*Math.sin(z/1100),R=.2*a.width;ix+=(rx*a.width-ix)*.08;iy+=(ry*a.height-iy)*.08;isi.forEach((e,j)=>{const w=z/1900+j*2.094;e.style.transform=`translate(${ix+Math.cos(w)*R}px,${iy+Math.sin(w)*R*.7}px)`})}g.classList.toggle('tam',f>.999);isik();const q=k.getBoundingClientRect();let fx=q.left+q.width*(.5+.34*Math.sin(z/2600)),fy=q.top+q.height*.68;if(z-son<4000&&px!==null)fx=px,fy=py;k.style.setProperty('--fx',fx-q.left+'px');k.style.setProperty('--fy',fy-q.top+'px')}
oH=H;if(!onY&&t>3){onY=true;$$('.gar video').forEach(v=>v.preload='auto')}oyna($('.vitray'),t>=5.2&&t>6.8);kare.forEach((d,i)=>oyna($('video',d),t>=5.2&&i===aktifS));requestAnimationFrame(don)}requestAnimationFrame(don);
{const i=['#sahne-mercek','#sahne-karaoke','#sahne-sirkeci'].indexOf(location.hash);if(i>=0&&!tur){history.scrollRestoration='manual';const a=AR[i];turAc(a);scrollTo({top:(a[2]-a[0])*boy(),behavior:'instant'})}}
addEventListener('scroll',()=>kok.classList.toggle('inik',!tur&&scrollY>24),{passive:true});
