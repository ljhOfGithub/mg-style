import {projectiveSurface,samplePose} from './motion-surface.mjs';
import {clamp,text,rect,group,panel,media} from './primitives.mjs';

// 卡片的出生、长大和完成分别计时；替换内容不改变三个阶段之间的关系。
export function toolCanvasState(sequence,frame){
 return sequence.cards.map(card=>({
  visible:frame>=card.birthAt,
  pose:samplePose(frame-card.birthAt,card.growth.keys,card.growth.curve),
  complete:card.completeAt!=null&&frame>=card.completeAt,
  checkProgress:card.completeAt==null?0:clamp((frame-card.completeAt)/(card.checkDuration??4)),
  checkScale:card.completeScaleKeys?samplePose(frame-card.completeAt,card.completeScaleKeys.map(([f,s])=>[f,{sx:s}])).sx:Math.min(1,2*clamp((frame-card.completeAt)/(card.checkDuration??4))),
  selected:frame>=(card.selectedAt??card.birthAt)
 }));
}

function completion(x,y,scale,color){
 return group(`<circle r="15" fill="${color}"/><path d="M-7 0l5 5 9-11" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,`data-tool-check-scale="${scale}" transform="translate(${x} ${y}) scale(${scale})"`);
}

export function toolCanvasSequence(p,frame,c){
 const q=p.sequence,t=p.absoluteFrame==null?frame:p.absoluteFrame-(p.surfaceClockStart??0),states=toolCanvasState(q,t);
 const [cx,cy,cw,ch]=q.canvasRect??[500,170,940,720];
 let canvas=rect(cx,cy,cw,ch,'#f8fafb','#e3e9ed',12)+rect(cx,cy,cw,ch,'url(#dots)','none',12);
 const [tx,ty,tw,th]=q.toolbarRect??[cx+24,cy+22,cw-48,95],tabs=q.tabs??['生图','生视频','局部重绘'];
 let toolbar='';tabs.forEach((label,i)=>{const x=tx+16+i*(q.tabWidth??245),w=q.tabWidth??245,on=t>=(q.tabAt[i]??Infinity);toolbar+=rect(x,ty+12,w-14,th-24,on?c.theme.blue:'#f3f4f5',on?c.theme.blue:'#f3f4f5',10)+text(x+(w-14)/2,ty+th*.66,label,q.tabSize??32,on?'#fff':c.theme.ink,'text-anchor="middle"');});
 canvas+=panel(tx,ty,tw,th,toolbar,'#e1e5e9');
 q.cards.forEach((card,i)=>{
  const state=states[i];if(!state.visible)return;
  const [x,y,w,h]=card.rect,stroke=state.selected?(card.selectionColor??c.theme.blue):'#dfe3e6';
  let body=panel(x,y,w,h,media(c,card.media,x+10,y+10,w-20,h-73,{fit:'cover'})+text(x+16,y+h-24,card.label,card.labelSize??29,c.theme.ink),stroke);
  if(state.selected)body+=rect(x,y,w,h,'none',stroke,12,'stroke-width="4"');
  if(state.complete)body+=completion(x+w-36,y+h-35,state.checkScale,c.theme.green);
  const motion={...card.growth,origin:card.growth.origin??[x+w/2,y+h/2]};
  canvas+=group(projectiveSurface(body,t-card.birthAt,motion),`data-tool-card="${i}" data-tool-complete="${state.complete}"`);
 });
 let s=q.canvasSurface?projectiveSurface(canvas,t,q.canvasSurface):canvas;
 const order=q.externalOrder??[0,1,2];
 for(const i of order){
  const [x,y,w,h]=q.externalRects[i],strikeWindow=p.strikeWindows?.[i],a=t+(p.surfaceClockStart??0),strike=strikeWindow?clamp((a-strikeWindow[0])/(strikeWindow[1]-strikeWindow[0])):0;
  const titlebar=rect(x,y,w,32,'#eceff0','none',12)+rect(x,y+17,w,15,'#eceff0','none',0)+[0,1,2].map((j)=>`<circle cx="${x+18+j*17}" cy="${y+16}" r="5" fill="${['#f27065','#e6bd49','#48bd91'][j]}"/>`).join('');
  let body=panel(x,y,w,h,titlebar+text(x+w/2,y+h*.67,p.external?.[i]??['修图软件','剪辑软件','生图网站'][i],q.externalTextSize??34,c.theme.ink,'text-anchor="middle"'));
  if(strike)body+=`<path d="M${x+16} ${y+h-18}L${x+16+(w-32)*strike} ${y+h-18-(h-36)*strike}" stroke="${c.theme.red}" stroke-width="7"/>`;
  const trail=q.externalTrails?.[i];
  if(trail&&t<trail.until)for(const[lag,alpha]of trail.samples)s+=group(projectiveSurface(body,t-lag,p.externalSurfaces[i]),`data-tool-entry-trail="${i}" opacity="${alpha}"`);
  s+=group(projectiveSurface(body,t,p.externalSurfaces[i]),`data-tool-window="${i}"`);
 }
 s=q.stageSurface?projectiveSurface(s,t,q.stageSurface):s;
 if(q.clipRect){const[x,y,w,h]=q.clipRect;s=`<defs><clipPath id="tool-content-clip"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`+group(s,'clip-path="url(#tool-content-clip)"');}
 return s;
}
