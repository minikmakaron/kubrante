// plandaki parca, okunan bolumle birlikte yanar
(()=>{const L=[...document.querySelectorAll('.v-plan svg a')],P=[...document.querySelectorAll('.parca')];let son,bek=0;
const sec=()=>{bek=0;const c=innerHeight*.45;let s=P[0];for(const p of P)if(p.getBoundingClientRect().top<=c)s=p;if(s.id===son)return;son=s.id;L.forEach(a=>{const o=a.getAttribute('href')==='#'+son;a.classList.toggle('acik',o);o?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};
addEventListener('scroll',()=>{bek=bek||requestAnimationFrame(sec)},{passive:true});addEventListener('resize',sec);sec()})();
