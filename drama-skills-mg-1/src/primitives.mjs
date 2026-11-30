import './vendor/mg-motion.js';const M=globalThis.BlackGoldMotion;
// 所有动作以原生帧求值，实际复用mg-styles-15固定3164c24e的phase/outCubic。
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const ramp=(f,s,d=18)=>M.phase(f,s,d,'linear');
export const ease=v=>M.ease.outCubic(M.clamp(v));
export const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function text(x,y,s,size=28,color='#15191c',extra=''){return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" ${extra}>${esc(s)}</text>`}
export function rect(x,y,w,h,fill='#fff',stroke='#dfe3e6',r=12,extra=''){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`}
export const group=(s,attrs='')=>`<g ${attrs}>${s}</g>`;
export const panel=(x,y,w,h,body='',stroke='#dfe3e6',fill='#fff')=>group(rect(x,y,w,h,fill,stroke)+body,'filter="url(#shadow)"');
export function lines(x,y,ss,size=23,color='#15191c',gap=size*1.55){return ss.map((s,i)=>text(x,y+i*gap,s,size,color)).join('')}
export const labelWidth=(s,size=23)=>[...String(s)].reduce((sum,ch)=>sum+size*(ch.codePointAt(0)>255?1:.63),24);
export const chip=(x,y,s,bg='#3765f3',color='#fff',size=23)=>rect(x,y,labelWidth(s,size),size+15,bg,bg,5)+text(x+12,y+size+3,s,size,color);
export const check=(x,y,ok=true)=>`<circle cx="${x}" cy="${y}" r="15" fill="${ok?'#20c493':'#e4e7e9'}"/>`+text(x,y+9,ok?'✓':'',23,'#fff','text-anchor="middle"');
export function media(c,id,x,y,w,h,opts={}){const a=c.media?.[id];if(a?.type==='video'){const key=opts.slotKey??a.slotKey;if(!key)throw Error('动态媒体缺稳定槽ID '+id);return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${a.width} ${a.height}" preserveAspectRatio="${opts.fit==='cover'?'xMidYMid slice':'xMidYMid meet'}"><foreignObject width="${a.width}" height="${a.height}"><div xmlns="http://www.w3.org/1999/xhtml" data-drama-slot="${esc(key)}" style="position:relative;width:100%;height:100%;overflow:hidden"></div></foreignObject></svg>`;}if(a)return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${a.width} ${a.height}" preserveAspectRatio="${opts.fit==='cover'?'xMidYMid slice':'xMidYMid meet'}"><foreignObject width="${a.width}" height="${a.height}"><div xmlns="http://www.w3.org/1999/xhtml" data-drama-static-src="${esc(a.file)}" style="width:100%;height:100%;overflow:hidden"></div></foreignObject></svg>`;return rect(x,y,w,h,c.theme?.soft??'#eff3f6','#dfe3e6',5)+`<path d="M${x+w*.1},${y+h*.8} L${x+w*.4},${y+h*.35} ${x+w*.6},${y+h*.6} ${x+w*.8},${y+h*.25}" fill="none" stroke="${c.theme?.blue??'#3765f3'}" stroke-width="3"/>`+text(x+w*.5,y+h*.88,id,Math.min(25,w*.11),'#586b80','text-anchor="middle"');}
export function cardMedia(c,id,x,y,w,h,label='',selected=false){return panel(x,y,w,h,media(c,id,x+6,y+6,w-12,h-(label?43:12),{fit:'cover'})+(label?text(x+12,y+h-13,label,22):''),selected?c.theme.blue:'#dfe3e6')}
export function enter(s,f,start=0,{duration=18,dy=0,scale=1,cx=960,cy=500,opacityMode='cut'}={}){const k=ease(ramp(f,start,duration)),z=scale+(1-scale)*k,alpha=opacityMode==='fade'?k:duration===0||f>start?1:0;return group(s,`opacity="${alpha}" transform="translate(0 ${(1-k)*dy}) translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})"`)}
export const sourceDefs=()=>`<defs><filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-opacity=".15"/></filter><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill="#d9e1e7"/></pattern></defs>`;
export function neutralPerson(x,y,r=40,color='#687581',pose=0){return `<g transform="translate(${x} ${y})"><circle cy="${-r*2.6}" r="${r*.45}" fill="${color}"/><path d="M0 ${-r*2}V${-r*.1}M0 ${-r*1.6}l${-r*(1+pose)} ${-r*.5}M0 ${-r*1.6}l${r*(1+pose)} ${-r*(pose+.2)}M0 ${-r*.1}l${-r} ${r*1.6}M0 ${-r*.1}l${r} ${r*1.6}" stroke="${color}" stroke-width="${r*.3}" fill="none" stroke-linecap="round"/></g>`}
// 参数化镜头轨：只改变画面内取景，外窗几何与字幕保持独立。
export function motionKey(frame,keys){if(frame<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++){const[a,x]=keys[i-1],[b,y]=keys[i];if(frame<=b)return x+(y-x)*ease(ramp(frame,a,b-a));}return keys.at(-1)[1]}
export function cameraMedia(c,id,x,y,w,h,camera={},progress=0){
 const a=c.media?.[id];if(!a)return media(c,id,x,y,w,h);const p=clamp(progress),from=camera.from??[0,0,1,1],to=camera.to??[0,0,.55,.55],v=from.map((n,i)=>n+(to[i]-n)*p),aw=a.width,ah=a.height;
 let body=media(c,id,0,0,aw,ah,{fit:'contain'});
 if(camera.focusRect&&p>0){const [nx,ny,nw,nh]=camera.focusRect,sx=nx*aw,sy=ny*ah,sw=nw*aw,sh=nh*ah,opacity=(camera.maskOpacity??.25)*p;
  body+=group(rect(0,0,aw,sy,'#000','none',0)+rect(0,sy+sh,aw,Math.max(0,ah-sy-sh),'#000','none',0)+rect(0,sy,sx,sh,'#000','none',0)+rect(sx+sw,sy,Math.max(0,aw-sx-sw),sh,'#000','none',0),`opacity="${opacity}"`);
  const size=camera.labelSize??26,lx=sx+(camera.labelOffsetX??0),ly=camera.labelAbove?sy-size-23:sy+sh+8,tag=camera.focusLabel?(camera.labelWidth?rect(lx,ly,camera.labelWidth,size+15,c.theme.red,c.theme.red,camera.labelRadius??5)+text(lx+camera.labelWidth/2,ly+size+3,camera.focusLabel,size,'#fff','text-anchor="middle"'):chip(lx,ly,camera.focusLabel,c.theme.red,undefined,size)):'',z=camera.focusScale??1;
  body+=group(rect(sx,sy,sw,sh,'none',c.theme.red,camera.focusRadius??2,`stroke-width="${camera.focusStrokeWidth??3}"`)+tag,`data-focus-emphasis="true" opacity="${p}" transform="translate(${sx+sw/2} ${sy+sh/2}) scale(${z}) translate(${-sx-sw/2} ${-sy-sh/2})"`);
 }
 return `<svg data-camera-media="${esc(id)}" data-camera-progress="${p}" x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${v[0]*aw} ${v[1]*ah} ${v[2]*aw} ${v[3]*ah}" preserveAspectRatio="xMidYMid meet" overflow="hidden">${body}</svg>`;
}
