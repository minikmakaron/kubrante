// hakkimda: zaman plani
(()=>{// Bir oda ne kadar surduyse o kadar uzun. Suren odalarin duvari kagidin disina cikar. Renderlar yapildiklari yilda durur.
const S=1e3; // surenler icin yil (sonsuz)
const VERI=JSON.parse(document.querySelector('#planveri').textContent),MET=VERI.met;let L=0; // L: 0 TR, 1 EN
const ODA=VERI.oda.map(o=>[o[0],o[1],o[2],o[3],o[4],o[5]??S,o[6]]),PR=VERI.isler,oad=o=>o[1]?o[1][L]:'Kübrante',kac=t=>t.replace(/&/g,'&amp;');
const sv=document.querySelector('.sah svg'),sah=document.querySelector('.sah'),nt=document.querySelector('.nt'),az=(()=>{try{return localStorage.sakin==='1'}catch{return false}})(),BUGUN=9.98;let dur,mob,U,B,V0,vb,LG='',kr,ok,acik=null,ho=null;
const R=(t0,b0,t1,b1,c,e='')=>{const u=v=>Math.min(v*U,6000);const[x,y,w,h]=mob?[b0,u(t0),b1-b0,u(t1)-u(t0)]:[u(t0),b0,u(t1)-u(t0),b1-b0];return`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}" ${e}/>`};
const D=10; // duvar kalinligi
function H(b,t0,t1,bos=[],cam=[],c='w'){let s='',t=t0;const k=D/2/U;for(const[a,z,tip]of[...bos.map(q=>[...q,0]),...cam.map(q=>[...q,1])].sort((p,q)=>p[0]-q[0])){s+=R(t-(t===t0?k:0),b-D/2,a,b+D/2,c);if(tip&&c==='w'){s+=R(a,b-2.6,z,b+2.6,'c')+R(a,b,z,b,'c');for(let i=a+.5;i<z-.1;i+=.5)s+=R(i-.012,b-4,i+.012,b+4,'w')}t=z}return s+R(t-(t===t0?k:0),b-D/2,t1+(t1<S?k:0),b+D/2,c)}
function V(t,b0,b1,bos,c='w'){const k=D/2/U;return bos?R(t-k,b0,t+k,bos[0],c)+R(t-k,bos[1],t+k,b1,c):R(t-k,b0,t+k,b1,c)}
const duvar=c=>H(B[0],1,5,[],[[1.7,4.3]],c)+V(1,B[0],B[1],0,c)+V(5,B[0],B[1],0,c)+H(B[1],0,8,[[2.55,3.05]],[[5.5,7.6]],c)+V(0,B[1],B[2],[B[1]+(B[2]-B[1])*.62,B[1]+(B[2]-B[1])*.88],c)+V(8,B[1],B[2],0,c)+V(8.25,B[1],B[2],0,c)+H(B[1],8.25,S,[],[[8.8,30]],c)+H(B[2],0,S,[[1.35,1.9],[5.15,5.65],[9.1,9.6]],[],c)+V(1,B[2],B[3],0,c)+H(B[3],1,S,[[3.9,4.45]],[],c)+V(3,B[3],B[4],0,c)+H(B[4],3,S,[],[[3.6,5.8],[6.4,30]],c);
// render yeri: yarik (kapali) ve acik hali
function yer(p){const o=ODA.find(o=>o[0]===p[4]),b0=B[o[6]]+15,b1=B[o[6]+1]-15,m=p[2]-2017,n=p[6],i=p[5];const of=o[0]==='ofis';let x,y,w,h;
 if(!mob){const t=of?62:0,hh=(b1-b0-t-(n-1)*8)/n;x=m*U+7+(of?U*.25+13:0);w=U-14;y=b0+t+i*(hh+8);h=hh}else{const ww=(b1-b0-(n-1)*8)/n;x=b0+i*(ww+8);w=ww;y=m*U+7+(of?U*.92:0);h=U-14}
 let W=Math.max(w,h*16/9),HH=W*9/16;if(!mob&&n===1&&W<300){W=300;HH=W*9/16}if(!mob&&n>1){W=290;HH=163}if(mob){W=Math.max(W,420);HH=W*9/16}const cx=x+w/2,cy=y+h/2;return{x,y,w,h,X:cx-W/2,Y:cy-HH/2,W,H:HH}}
// planda proje yerine ana sayfadaki ikonu durur; uzerine gelince ya da tiklayinca render acilir
function ikon(p,q){const n=VERI.ik[p[8]||p[7]],s=Math.min(q.w,q.h,mob?112:92);return`<rect x="${q.x}" y="${q.y}" width="${q.w}" height="${q.h}" class="iz"/><svg x="${q.x+(q.w-s)/2}" y="${q.y+(q.h-s)/2}" width="${s}" height="${s}" viewBox="${n%5*84} ${(n/5|0)*84} 84 84"><image href="img/ikonlar.webp" width="420" height="336"/></svg>`}
function ciz(){mob=innerWidth<=800;U=mob?128:118;B=mob?[0,112,362,560,770]:[0,104,334,514,704];V0=mob?[-26,-40,826,1400]:[-34,-54,1316,800];vb=V0.slice();sah.classList.remove('i');nt.classList.remove('v');acik=ho=null;
 let s='<defs><clipPath id="sur"><rect id="sr" x="-3000" y="-3000" width="9000" height="9000"/></clipPath></defs>';
 let yl='';for(let i=0;i<=10;i++)yl+=mob?`<path class="yl" d="M-900 ${i*U}H2600"/>`+(i<10&&i?'':''):`<path class="yl" d="M${i*U} -30V760"/>`+(i<10?`<text class="yt" x="${i*U+6}" y="-22">${2017+i}</text>`:'');
 if(mob)for(let i=0;i<10;i++)if(i!==1)yl+='';
 s+=yl+`<g clip-path="url(#sur)"><g transform="translate(9 11)">${duvar('g')}</g>`;
 const od=ODA.map(o=>{const[k,,yy2,,t0,t1,b]=o,tam=kac(oad(o)),ad=mob&&L&&k==='atolye'?'Workshops':tam,y=yy2[L];const X=mob?B[b]:t0*U,Y=mob?t0*U:B[b],x=X+20,yy=Y+(mob?50:37),a=ad.split(' '),br=mob&&a.length>1&&k!=='ofis';let m;
  if(k==='kubrante')m=`<path transform="translate(${x} ${Y+(mob?24:18)}) scale(${mob?.145:.155})" fill-rule="evenodd" d="${LG}"/><text class="s" x="${x}" y="${Y+(mob?92:80)}">${y}</text>`;
  else if(mob&&k==='atolye')m=`<g transform="translate(${X+66} ${Y+4*U-24}) rotate(-90)"><text class="b" >${ad}</text><text class="s" x="${290}">${y}</text></g>`;
  else m=br?`<text class="b" x="${x}" y="${yy}">${a[0]}</text><text class="b" x="${x}" y="${yy+40}">${a[1]}</text><text class="s" x="${x}" y="${yy+76}">${y}</text>`:`<text class="b" x="${x}" y="${yy}" ${mob?'style="font-size:32px"':''}>${ad}</text><text class="s" x="${x}" y="${yy+(mob?32:25)}">${y}</text>`;
  return`<g class="od" tabindex="0" role="button" data-k="${k}" aria-label="${tam}, ${y}">${R(t0,B[b],t1,B[b+1],'al')}${m}</g>`}).join('');
 s=s.replace(`<g transform="translate(9 11)">`,od+`<g style="pointer-events:none" transform="translate(9 11)">`);
 s+=`<g style="pointer-events:none">${duvar('w')}</g>`+PR.map((p,i)=>{const q=yer(p);p.q=q;return`<g class="pr" tabindex="0" role="button" data-i="${i}" aria-label="${p[0][L]}, ${p[2]}">${ikon(p,q)}</g>`}).join('')+'</g>';
 if(mob)for(let i=0;i<10;i++){const x=i<1?B[0]:i<5?0:B[0];if(i===0||i>4)s+=`<text class="yt" x="${x}" y="${i*U+32}">${2017+i}</text>`}
 s+=`<g class="ac" style="pointer-events:none" visibility="hidden"><clipPath id="ak"><rect/></clipPath><image clip-path="url(#ak)" preserveAspectRatio="xMidYMid slice"/></g><g id="bg" style="pointer-events:none">${mob?`<path class="bu" d="M-40 0H900"/><text class="bt" x="0" y="38">${['bugün','today'][L]}</text>`:`<path class="bu" d="M0-30V760"/><text class="bt" x="8" y="-22">${['bugün','today'][L]}</text>`}</g>`;
 sv.innerHTML=s;yaz();sv.querySelectorAll('.od').forEach(g=>{const f=()=>oda(g.dataset.k);g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
 sv.querySelectorAll('.pr').forEach(g=>{const i=+g.dataset.i,f=()=>gir(i);g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}};g.onpointerenter=e=>e.pointerType==='mouse'&&acik===null&&ac(i);g.onpointerleave=e=>e.pointerType==='mouse'&&acik===null&&kapa();g.onfocus=()=>acik===null&&g.matches(':focus-visible')&&ac(i);g.onblur=()=>acik===null&&kapa()})}
const yaz=()=>sv.setAttribute('viewBox',vb.join(' ')),es=u=>u<.5?4*u**3:1-(-2*u+2)**3/2,ara=(a,b,k)=>a+(b-a)*k;
function kos(ms,f,son){let t0,id;const g=t=>{t0??=t;const u=az?1:Math.min(1,(t-t0)/ms);f(es(u));if(u<1)id=requestAnimationFrame(g);else son?.()};id=requestAnimationFrame(g);return()=>cancelAnimationFrame(id)}
// yarik acilir: yilindaki dar kesitten butun render'a
let k0=0;function ac(i,ms=420){const p=PR[i],q=p.q,g=sv.querySelector('.ac'),r=g.querySelector('rect'),im=g.querySelector('image');if(ho!==i){ho=i;k0=0;im.setAttribute('href',`img/${p[3]}.webp`)}g.setAttribute('visibility','visible');acil(1,ms)}
function acil(h,ms){ok?.();const q=PR[ho].q,g=sv.querySelector('.ac'),r=g.querySelector('rect'),im=g.querySelector('image'),b=k0;ok=kos(ms,u=>{k0=ara(b,h,u);const S0=Math.max(q.w/16*9,q.h)/9*16,W=ara(S0,q.W,k0),HH=W*9/16,cx=q.x+q.w/2,cy=q.y+q.h/2;for(const[a,v]of[['x',cx-W/2],['y',cy-HH/2],['width',W],['height',HH]])im.setAttribute(a,v);for(const[a,v]of[['x',ara(q.x,q.X,k0)],['y',ara(q.y,q.Y,k0)],['width',ara(q.w,q.W,k0)],['height',ara(q.h,q.H,k0)]])r.setAttribute(a,v)},()=>{if(!h)g.setAttribute('visibility','hidden')})}
const kapa=()=>ho!==null&&acil(0,300);
function kay(h,ms){kr?.();const a=vb.slice();kr=kos(ms,u=>{vb=a.map((v,i)=>ara(v,h[i],u));yaz()})}
function not(b,a,m){nt.querySelector('h2').innerHTML=b;nt.querySelector('h2+p').textContent=a;nt.children[1].innerHTML=m;nt.classList.add('v');sah.classList.add('i');scrollTo({top:sah.offsetTop-document.querySelector('.ust').offsetHeight})}
function gir(i){acik=i;const p=PR[i],o=ODA.find(o=>o[0]===p[4]);ac(i,900);not(p[0][L],`${p[1][L]}, ${p[2]}, ${oad(o)}`,`${(MET[p[7]]||['',''])[L]} <a href="${p[8]==='italya'?'italya.html':p[7]+'.html'+(p[8]?'#'+p[8]:'')}">${['Projeyi oku','Read the project'][L]}</a>`);const q=p.q,g=sah.clientWidth,b=sah.clientHeight,gb=b-nt.offsetHeight;let W=q.W,h=W*gb/g;if(h>q.H){h=q.H;W=h*g/gb}kay([q.X+(q.W-W)/2,q.Y+(q.H-h)/2,W,W*b/g],1200)}
function oda(k){acik='oda:'+k;kapa();const o=ODA.find(o=>o[0]===k);not(kac(oad(o)),o[2][L],kac(o[3][L]));const t1=Math.min(o[5],10.3),[x,y,w,h]=mob?[B[o[6]],o[4]*U,B[o[6]+1]-B[o[6]],(t1-o[4])*U]:[o[4]*U,B[o[6]],(t1-o[4])*U,B[o[6]+1]-B[o[6]]],g=sah.clientWidth,b=sah.clientHeight,gb=b-nt.offsetHeight,W=Math.max(w+90,(h+90)*g/gb),h2=W*gb/g;kay([x+w/2-W/2,y+h/2-h2/2,W,W*b/g],900)}
function cik(){if(acik===null)return;acik=null;nt.classList.remove('v');sah.classList.remove('i');kapa();kay(V0,900)}
const at=d=>gir(typeof acik==='number'?(acik+d+PR.length)%PR.length:d>0?0:PR.length-1),bt=nt.querySelectorAll('button');bt[0].onclick=()=>at(-1);bt[1].onclick=()=>at(1);bt[2].onclick=cik;
addEventListener('keydown',e=>{if(acik===null)return;if(e.key==='Escape')cik();if(e.key==='ArrowRight')at(1);if(e.key==='ArrowLeft')at(-1)});
// acilis: kirmizi cizgi 2017'den bugune yurur, gectigi yerde plan kurulur
function acilis(){const c=sv.querySelector('#sr'),b=sv.querySelector('#bg');dur=kos(3200,u=>{const v=u*BUGUN*U;b.setAttribute('transform',mob?`translate(0 ${v})`:`translate(${v} 0)`);c.setAttribute(mob?'height':'width',3000+v)},()=>dur=kos(700,u=>c.setAttribute(mob?'height':'width',3000+BUGUN*U+u*2600)))}
// yeniden kurma: ekran genisligi ya da dil degisince, acilis oynamadan
function yeni(){dur?.();kr?.();ok?.();ciz();sv.querySelector('#bg').setAttribute('transform',mob?`translate(0 ${BUGUN*U})`:`translate(${BUGUN*U} 0)`)}
let gn=innerWidth;addEventListener('resize',()=>{if(innerWidth===gn)return;gn=innerWidth;LG&&yeni()});
const etiket=()=>document.querySelectorAll('[data-aen]').forEach(e=>e.setAttribute('aria-label',L?e.dataset.aen:e.dataset.atr));
new MutationObserver(()=>{const y=document.documentElement.lang==='en'?1:0;if(y===L)return;const a=acik;L=y;etiket();if(!LG)return;yeni();if(typeof a==='number')gir(a);else if(a)oda(a.slice(4))}).observe(document.documentElement,{attributeFilter:['lang']});
L=document.documentElement.lang==='en'?1:0;etiket();
fetch('logo.svg').then(r=>r.text()).then(t=>{LG=t.match(/ d="([^"]+)"/)[1];ciz();sv.querySelector('#sr').setAttribute(mob?'height':'width',3000);const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();acilis()}},{threshold:mob?.12:.3});o.observe(sah)});Object.assign(window,{gir,oda,cik,ac});
})();
