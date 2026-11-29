import{createFrameRenderer}from'./frame-renderer.mjs';
const c=window.MG_STYLE_CONFIG,canvas=document.getElementById('stage'),renderer=createFrameRenderer(c,canvas),clock={t:0};
const paint=t=>{window.__hfProjectState={...renderer.renderAt(t),engine:'hyperframes'};};
const tl=gsap.timeline({paused:true});tl.to(clock,{t:c.duration,duration:c.duration,ease:'none',onUpdate:()=>paint(clock.t)},0);window.__timelines={film:tl};
window.addEventListener('hf-seek',e=>e.detail.waitUntil(renderer.ready.then(()=>{clock.t=e.detail.time;paint(clock.t);})));renderer.ready.then(()=>paint(0));
