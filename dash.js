// Runs the page without the dashboard service: data comes from data.js.
(()=>{
const calcs={},cache={},fns={};let ready=false;
const data=id=>{
 if(cache[id])return cache[id];
 if(__D[id])return cache[id]={status:'ok',data:__D[id]};
 const c=calcs[id];if(!c)return{status:'missing',data:[]};
 try{return cache[id]={status:'ok',data:c.fn(...c.inputs.map(i=>data(i).data))}}
 catch(e){console.error('calc '+id,e);return{status:'error',data:null}}
};
const run=n=>{if(fns[n])for(const el of document.querySelectorAll('[data-draw="'+n+'"]'))try{fns[n](el)}catch(e){console.error('draw '+n,e)}};
const all=()=>{for(const n in fns)run(n)};
const root=document.documentElement,sys=matchMedia('(prefers-color-scheme: dark)');
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':sys.matches;
const C={light:['#257de0','#f47230','#00b894','#f2a600','#ee7fac','#008a17','#6a4ce2','#ec4647'],dark:['#338ced','#e76624','#00a888','#d28e05','#e24d8b','#0aac23','#9887ef','#eb6263']};
const colors=[];const paint=()=>colors.splice(0,8,...C[dark()?'dark':'light']);paint();
window.dash={calc:(n,o)=>{calcs[n]=o},data,colors,draw:(n,f)=>{if(f){fns[n]=f;if(ready)run(n)}else run(n)},
 setLink:id=>{try{history.replaceState(history.state,'','#'+id)}catch(e){}},
 start:()=>{ready=true;all()}};
const theme=()=>{paint();if(ready)all()};
sys.addEventListener('change',theme);new MutationObserver(theme).observe(root,{attributes:true,attributeFilter:['data-theme']});
let w=innerWidth,t=0;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;clearTimeout(t);t=setTimeout(all,150)});
})();
