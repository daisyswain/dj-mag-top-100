(function(){
  const RAW=window.__DATA, calcs={}, cache={}, draws={}, dataHooks=[];
  const dash={};
  dash.colors=['#6ea8fe','#f2a541','#4cc38a','#e5649a','#a98bf5','#3fc5c9','#f06d5b','#c3c86a','#9aa4b2'];
  dash.data=function(id){
    if(cache[id]) return cache[id];
    if(RAW[id]){const r={status:'ok',data:RAW[id].data,message:null,refreshing:false,truncated:false,meta:null};r.data.columns=RAW[id].columns;return cache[id]=r;}
    const c=calcs[id];
    if(!c) return {status:'missing',data:[],message:'missing'};
    try{
      const ins=c.inputs.map(i=>{const d=dash.data(i);return d.data;});
      const v=c.fn(...ins);
      return cache[id]={status:'ok',data:v,refreshing:false,truncated:false};
    }catch(e){console.error('calc',id,e);return cache[id]={status:'error',data:null,message:String(e)};}
  };
  dash.calc=function(id,o){calcs[id]=o;};
  dash.loader=function(){};
  dash.params=()=>({});dash.setParams=()=>{};dash.resetParams=()=>{};dash.refresh=()=>{};
  dash.onData=function(fn){dataHooks.push(fn);try{fn()}catch(e){console.error(e)}};
  dash.setLink=function(name){try{history.replaceState(null,'','#'+encodeURIComponent(name))}catch(e){}};
  let ready=false;
  function run(name){
    const fn=draws[name]; if(!fn) return;
    for(const el of document.querySelectorAll(`[data-draw="${name}"]`)){
      try{ if(typeof fn==='function') fn(el); else { if(!el.__made){el.replaceChildren();el.__made=fn.mount?fn.mount(el):true;} fn.update&&fn.update(el,el.__made);} }
      catch(e){console.error('draw',name,e)}
    }
  }
  dash.draw=function(name,fn){
    if(fn){draws[name]=fn; if(ready) run(name); return;}
    run(name);
  };
  window.dash=dash;
  window.__dashStart=function(){
    ready=true;
    for(const n of Object.keys(draws)) run(n);
    let w=innerWidth,t=0;
    addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(Math.abs(innerWidth-w)<2)return;w=innerWidth;for(const n of Object.keys(draws)) if(n!=='fresults') run(n);dataHooks.forEach(f=>{try{f()}catch(e){}})},150)});
  };
})();
