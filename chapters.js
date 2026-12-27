(()=>{const root=document.querySelector('.dj');if(!root)return;
const CH=['home','ch-big','ch-careers','ch-where','ch-fans','ch-who','ch-next','notes'];let cur='home';
const chOf=id=>{const el=id&&document.getElementById(id);if(!el||!root.contains(el))return null;if(id==='genre-guide'||id==='history'||el.closest('#genre-guide,#history'))return 'ch-big';const c=el.closest('.dj-chapter,#notes');return c?c.id:'home'};
const set=id=>{cur=CH.includes(id)?id:'home';for(const c of CH)root.classList.toggle('dj-on-'+c,c===cur)};
const redraw=()=>{const sec=cur==='home'?document.getElementById('find'):document.getElementById(cur);if(!sec)return;const n=new Set([...sec.querySelectorAll('[data-draw]')].map(e=>e.getAttribute('data-draw')));for(const x of n){try{dash.draw(x)}catch(e){}}};
const go=(id,target)=>{root.classList.remove('dj-guide-on','dj-hist-on');set(id);if(cur==='notes'){const n=document.getElementById('notes');if(n)n.open=true}
 requestAnimationFrame(()=>{redraw();const t=document.getElementById(target||(cur==='home'?'top':cur));if(t){if(window.djScrollTo&&target!=='top')window.djScrollTo(t);else t.scrollIntoView({block:'start'})}if(window.djSpySet)window.djSpySet(cur==='home'?'find':cur)})};
window.djGo=go;window.djHome=()=>{const from=cur;root.classList.remove('dj-guide-on','dj-hist-on');if(cur!=='home'){set('home');redraw()}return from};
root.classList.add('dj-chmode');
const h0=decodeURIComponent((location.hash||'').slice(1));set(chOf(h0)||'home');setTimeout(redraw,60);
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href^="#"]');if(!a||!root.contains(a))return;const id=decodeURIComponent(a.getAttribute('href').slice(1));const ch=chOf(id);if(!ch)return;ev.preventDefault();ev.stopPropagation();go(ch,id===ch?null:id);if(window.dash&&dash.setLink)dash.setLink(id)},true);
document.addEventListener('click',ev=>{if(ev.target.closest&&ev.target.closest('.dj-gback,.dj-hback'))set('ch-big')},true);
window.addEventListener('hashchange',()=>{const id=decodeURIComponent((location.hash||'').slice(1));const ch=chOf(id);if(ch&&id!=='genre-guide'&&id!=='history'&&ch!==cur)go(ch,id===ch?null:id)});
})();
