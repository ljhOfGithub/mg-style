import {createFrameRenderer} from './frame-renderer.mjs';
const c=window.MG_CONFIG,host=document.querySelector('[data-drama-host]'),renderer=createFrameRenderer(c,host);
await renderer.ready;await renderer.renderAt(c.outputOffset??0);window.mgRenderTime=async t=>renderer.renderAt(t+(c.outputOffset??0));
const clock={time:0},tl=gsap.timeline({paused:true});tl.to(clock,{time:c.duration,duration:c.duration,ease:'none',onUpdate:()=>{window.mgFrameReady=window.mgRenderTime(clock.time)}},0);window.__timelines={main:tl};
window.addEventListener('hf-seek',e=>{window.mgFrameReady=window.mgRenderTime(e.detail.time)});
