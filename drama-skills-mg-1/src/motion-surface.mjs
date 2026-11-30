import './vendor/mg-motion.js';
const defaults={x:0,y:0,z:0,rx:0,ry:0,rz:0,sx:1,sy:1,skewX:0,skewY:0,blur:0};
const mix=(a,b,t)=>a+(b-a)*t;
// 轨迹是生产参数；采样键可线性回放，人工段落沿用固定骨架的outCubic。
export function samplePose(frame,keys,curve='linear'){
 if(!keys?.length)return {...defaults};let a=keys[0],b=a;
 if(frame>=keys.at(-1)[0])a=b=keys.at(-1);else if(frame>a[0])for(let i=1;i<keys.length;i++)if(frame<=keys[i][0]){a=keys[i-1];b=keys[i];break}
 let t=a===b?0:Math.max(0,Math.min(1,(frame-a[0])/(b[0]-a[0])));if(curve==='outCubic')t=globalThis.BlackGoldMotion.ease.outCubic(t);
 return Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,mix(a[1][k]??v,b[1][k]??v,t)]));
}
const mul=(a,b)=>Array.from({length:9},(_,i)=>[0,1,2].reduce((s,k)=>s+a[Math.floor(i/3)*3+k]*b[k*3+i%3],0));
export function mapHomography(h,referenceRect,targetRect){
 if(!referenceRect||!targetRect)return h;
 const [x,y,w,t]=referenceRect,[xx,yy,ww,tt]=targetRect,sx=ww/w,sy=tt/t,tx=xx-sx*x,ty=yy-sy*y;
 return mul(mul([sx,0,tx,0,sy,ty,0,0,1],h),[1/sx,0,-tx/sx,0,1/sy,-ty/sy,0,0,1]);
}
export function sampleHomography(frame,keys){
 if(!keys?.length)return [1,0,0,0,1,0,0,0,1];
 if(frame<=keys[0][0])return keys[0][1];if(frame>=keys.at(-1)[0])return keys.at(-1)[1];
 for(let i=1;i<keys.length;i++)if(frame<=keys[i][0]){const[a,m]=keys[i-1],[b,n]=keys[i],t=(frame-a)/(b-a);return m.map((v,j)=>mix(v,n[j],t))}
}
export function projectiveSurface(body,frame,plan={}){
 const width=plan.width??1920,height=plan.height??1080,p=samplePose(frame,plan.keys,plan.curve),origin=plan.origin??[width/2,height/2];
 if(plan.ripple){const r=plan.ripple,k=r.keys?samplePose(frame,r.keys.map(([f,v])=>[f,{sx:v}])).sx:1,amplitude=(r.amplitude??10)*k;if(amplitude>0)body=`<defs><filter id="handoff-wave" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feImage href="${r.map}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="none" result="displacement"/><feDisplacementMap in="SourceGraphic" in2="displacement" scale="${amplitude*2}" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g data-handoff-ripple="${amplitude}" filter="url(#handoff-wave)">${body}</g>`;}
 let transform=`perspective(${plan.perspective??1500}px) translate3d(${p.x}px,${p.y}px,${p.z}px) rotateZ(${p.rz}deg) rotateY(${p.ry}deg) rotateX(${p.rx}deg) skew(${p.skewX}deg,${p.skewY}deg) scale(${p.sx},${p.sy})`;
 if(plan.homographyKeys){const h=mapHomography(sampleHomography(frame,plan.homographyKeys),plan.referenceRect,plan.targetRect),v=[h[0],h[3],0,h[6],h[1],h[4],0,h[7],0,0,1,0,h[2],h[5],0,h[8]];if(!v.every(Number.isFinite))throw Error('运动投影轨含非有限数');transform=`matrix3d(${v.join(',')})`;}
 const visible=(plan.visibleFrom==null||frame>=plan.visibleFrom)&&(plan.visibleUntil==null||frame<plan.visibleUntil);
 const opacity=plan.opacityKeys?samplePose(frame,plan.opacityKeys.map(([f,v])=>[f,{sx:v}])).sx:1;
 // FO内用真实DOM平面做投影；媒体、描边、亮边及阴影一起运动，不烘焙参考画面。
 return `<foreignObject data-motion-plane="true" x="0" y="0" width="${width}" height="${height}" overflow="visible"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:${width}px;height:${height}px;overflow:visible;visibility:${visible?'visible':'hidden'}"><div data-motion-pose="${frame}" style="width:100%;height:100%;opacity:${opacity};transform-origin:${plan.homographyKeys?'0px 0px':origin.map(n=>n+'px').join(' ')};transform:${transform};filter:blur(${p.blur}px)"><svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" overflow="visible">${body}</svg></div></div></foreignObject>`;
}
