// 基本平面投影数学。四角来自原帧，函数不提供任何风格、入场轨迹或默认透视。
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);
export function orderObservedQuad(points){
 if(!Array.isArray(points)||points.length!==4||points.some(p=>p.length!==2||!p.every(Number.isFinite)))throw Error('投影需要4个有限原像素角点');
 const center=[0,1].map(i=>points.reduce((n,p)=>n+p[i],0)/4),p=points.map(p=>[...p]).sort((a,b)=>Math.atan2(a[1]-center[1],a[0]-center[0])-Math.atan2(b[1]-center[1],b[0]-center[0]));
 const start=p.reduce((best,q,i)=>q[0]+q[1]<p[best][0]+p[best][1]?i:best,0),q=[...p.slice(start),...p.slice(0,start)];
 const signs=q.map((_,i)=>cross(q[i],q[(i+1)%4],q[(i+2)%4]));if(signs.some(x=>x<1e-6))throw Error('角点退化或不是凸四边形，不能猜造画面');return q;
}
export function homographyFromObservedQuad(points){
 const q=orderObservedQuad(points),[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3;
 let g=0,h=0;if(Math.abs(dx3)+Math.abs(dy3)>1e-9){const det=dx1*dy2-dx2*dy1;if(Math.abs(det)<1e-9)throw Error('角点投影不可逆');g=(dx3*dy2-dx2*dy3)/det;h=(dx1*dy3-dx3*dy1)/det;}
 return{x:[x1-x0+g*x1,x3-x0+h*x3,x0],y:[y1-y0+g*y1,y3-y0+h*y3,y0],z:[g,h,1],quad:q};
}
export function projectUnitPoint(m,u,v){const d=m.z[0]*u+m.z[1]*v+m.z[2];if(Math.abs(d)<1e-9)throw Error('点投影到无穷远');return[(m.x[0]*u+m.x[1]*v+m.x[2])/d,(m.y[0]*u+m.y[1]*v+m.y[2])/d];}
function triangleTransform(s,d){
 const det=s[0][0]*(s[1][1]-s[2][1])+s[1][0]*(s[2][1]-s[0][1])+s[2][0]*(s[0][1]-s[1][1]);if(Math.abs(det)<1e-9)return null;
 const row=k=>[(d[0][k]*(s[1][1]-s[2][1])+d[1][k]*(s[2][1]-s[0][1])+d[2][k]*(s[0][1]-s[1][1]))/det,(d[0][k]*(s[2][0]-s[1][0])+d[1][k]*(s[0][0]-s[2][0])+d[2][k]*(s[1][0]-s[0][0]))/det,(d[0][k]*(s[1][0]*s[2][1]-s[2][0]*s[1][1])+d[1][k]*(s[2][0]*s[0][1]-s[0][0]*s[2][1])+d[2][k]*(s[0][0]*s[1][1]-s[1][0]*s[0][1]))/det];
 const a=row(0),b=row(1);return[a[0],b[0],a[1],b[1],a[2],b[2]];
}
const projectionLayers=new WeakMap();
export function drawObservedProjectiveImage(ctx,image,quad,{crop,subdivisions=12,createLayer,alphaIsolated=false}={}){
 // 内部三角形有防接缝重叠。半透明时必须先画完整不透明层，再合成一次，避免每条重叠边增亮。
 if(!alphaIsolated&&Number.isFinite(ctx.globalAlpha)&&ctx.globalAlpha<1){
  const q=orderObservedQuad(quad),x=Math.floor(Math.min(...q.map(p=>p[0])))-1,y=Math.floor(Math.min(...q.map(p=>p[1])))-1;
  const w=Math.ceil(Math.max(...q.map(p=>p[0])))-x+1,h=Math.ceil(Math.max(...q.map(p=>p[1])))-y+1;
  let layer=projectionLayers.get(ctx);
  if(!layer){layer=createLayer?.(w,h)??(typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):typeof document!=='undefined'?document.createElement('canvas'):null);if(!layer)throw Error('半透明透视需要独立合成层，不能重复叠加三角网格');projectionLayers.set(ctx,layer);}
  layer.width=w;layer.height=h;const lc=layer.getContext('2d');lc.globalAlpha=1;lc.setTransform(1,0,0,1,-x,-y);
  const result=drawObservedProjectiveImage(lc,image,quad,{crop,subdivisions,alphaIsolated:true});ctx.drawImage(layer,x,y);
  return{...result,alphaCompositing:'whole-layer-once'};
 }
 const matrix=homographyFromObservedQuad(quad),w=image.naturalWidth??image.videoWidth??image.width,h=image.naturalHeight??image.videoHeight??image.height,rect=crop??[0,0,w,h];
 if(rect.length!==4||!rect.every(Number.isFinite)||rect[2]<=0||rect[3]<=0)throw Error('独立媒体的裁区必须有效');
 if(!Number.isInteger(subdivisions)||subdivisions<1||subdivisions>64)throw Error('投影网格数量无效');
 ctx.save();ctx.beginPath();matrix.quad.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.clip();
 let triangles=0;
 for(let y=0;y<subdivisions;y++)for(let x=0;x<subdivisions;x++){
  const uv=[[x/subdivisions,y/subdivisions],[(x+1)/subdivisions,y/subdivisions],[(x+1)/subdivisions,(y+1)/subdivisions],[x/subdivisions,(y+1)/subdivisions]],dest=uv.map(([u,v])=>projectUnitPoint(matrix,u,v)),src=uv.map(([u,v])=>[rect[0]+rect[2]*u,rect[1]+rect[3]*v]);
  for(const ids of[[0,1,2],[0,2,3]]){const s=ids.map(i=>src[i]),d=ids.map(i=>dest[i]),m=triangleTransform(s,d);if(!m)continue;const center=[0,1].map(i=>d.reduce((n,p)=>n+p[i],0)/3),overlap=d.map(p=>{const dx=p[0]-center[0],dy=p[1]-center[1],r=Math.hypot(dx,dy)||1;return[p[0]+dx/r*.6,p[1]+dy/r*.6];});
   // 内部三角片微重叠防接缝；外层源四边形仍严格裁切，不能扩出真实外边界。
   ctx.save();ctx.beginPath();overlap.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.clip();ctx.transform(...m);ctx.drawImage(image,0,0);ctx.restore();triangles++;
  }
 }
 ctx.restore();return{triangles,quad:matrix.quad,method:'observed-corners-projective-mesh',approximation:'平面投影网格是数值绘制近似；轨迹与四角来自输入，不从预设产生'};
}
