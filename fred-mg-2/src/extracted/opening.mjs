// 仅以原视频0..59帧的观察生成结构；不导入任何已有MG风格或旧renderer。
// 未恢复的字体、模糊、阴影参数不在这里以默认预设冒充原值。
export function validateOpening(config){
 if(config.width!==1080||config.height!==1920||config.fps!==30||config.frames!==60)throw Error('本组件仅覆盖源1080×1920/30fps/[0,60)');
 if(config.pages.length!==12)throw Error('来源是12项快切');
 config.pages.forEach((page,i)=>{if(page.from!==i*5||page.to!==(i+1)*5)throw Error('换项须保持已核定5帧源时序');if(!page.id||!page.rank||!page.title||!page.image)throw Error('素材槽或文字缺失');if(page.affineFrames?.length!==5||page.affineFrames.some(a=>a.length!==3||!a.every(Number.isFinite)||a[0]<=0))throw Error('逐页仿射必须为5组有限测量');if(page.rankInkFrames?.length!==5||page.rankInkFrames[0]!==null||page.rankInkFrames.slice(1).some(a=>a?.length!==4||!a.every(Number.isFinite)||a[2]<=0||a[3]<=0))throw Error('排名墨迹框必须为缺席加4个有效框');});
 const edges=config.geometry.bandEdges;
 if(JSON.stringify(edges)!==JSON.stringify([0,320,640,960,1280,1600,1920]))throw Error('必须保留6条水平带');
 return true;
}

export function openingState(config,frame){
 validateOpening(config);
 if(!Number.isInteger(frame)||frame<0||frame>=60)throw Error('帧超出已核定快切；f60属于后续概览');
 const page=config.pages[Math.floor(frame/5)],phase=frame-page.from;
 const bands=config.geometry.exposure.map((row,index)=>{
  const offset=(index%2?1:-1)*row[phase];
  return {index,clip:[Math.max(0,offset),index*320,1080-Math.abs(offset),320],offset};
 });
 return {page,phase,bands,
  // 每一项均从自己的原生帧做特征对应；只称近似仿射，不冒充原工程曲线。
  pageAffine:page.affineFrames[phase],
  rankVisible:phase>=1,titleClear:phase>=2,
  rankBounds:page.rankInkFrames[phase]??page.rankInkFrames[4],
  goldLine:frame===0?null:[60,1470,frame*16,8],caption:(config.captionTracks??[]).find(x=>frame>=x.from&&frame<x.to)?.text??null,
  rankAppearance:phase===0?'absent':phase===1?'oversized-blurred-observed-parameters-unresolved':'clear',
  titleAppearance:phase===0?'absent':phase===1?'horizontal-smear-observed-parameters-unresolved':'clear',
  observationStatus:'NATIVE_FRAME_FIT_WITH_UNRESOLVED_FONT_BLUR_AND_SHADOW'};
}

export const gainText=value=>'+'+String(value).replace(/^\+/, '');
export function sourcePageBounds(page){
 const b=page.mediaBounds??[0,0,1080,1920];
 if(b.length!==4||!b.every(Number.isFinite)||b[2]<=0||b[3]<=0)throw Error('独立网页输入坐标无效');
 return b;
}
// 真实标题轮廓只绑定对应原文；不能让改字后仍显示旧标题或声称恢复了字体。
export function sourceTitleOutline(page,text){
 const shape=page.titleOutline;
 return shape&&shape.text===text&&shape.width>0&&shape.height>0&&typeof shape.path==='string'&&shape.path.length?shape:null;
}
export const sourceRankOutline=(page,text)=>sourceTitleOutline({titleOutline:page.rankOutline},text);
export const sourceStatsOutline=(page,field,text)=>sourceTitleOutline({titleOutline:page[field+'Outline']},text);
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function openingMarkup(config){
 validateOpening(config);
 const clips=config.pages.map(page=>{
  const gradient=(config.shade?.stops??[]).map(([y,a])=>`rgba(0,0,0,${a}) ${y/1920*100}%`).join(',');
  const layers=`<canvas id="${page.id}-background" class="page-background" width="1080" height="1920" data-var-src="${page.id}-image" src="${escape(page.image)}"></canvas>`;
  return `<section id="${page.id}" class="clip page" data-start="${page.from/30}" data-duration="${(page.to-page.from)/30}" data-track-index="0" data-track-kind="graphics" data-layout-allow-overlap="true">${layers}<div class="shade" style="background:linear-gradient(to bottom,${gradient})"></div><canvas id="${page.id}-rank" class="rank"></canvas><span hidden id="${page.id}-rank-input" data-var-text="${page.id}-rank">${escape(page.rank)}</span><canvas id="${page.id}-title" class="project-title"></canvas><span hidden id="${page.id}-title-input" data-var-text="${page.id}-title">${escape(page.title)}</span><canvas id="${page.id}-stats" class="stats"></canvas><span hidden id="${page.id}-gain-input" data-var-text="${page.id}-gain">${escape(gainText(page.gain))}</span></section>`;
 }).join('');
 const captions=(config.captionTracks??[]).map((row,i)=>`<div id="caption-${i}" class="clip caption" data-start="${row.from/30}" data-duration="${(row.to-row.from)/30}" data-track-index="1" data-track-kind="captions" data-var-text="caption-${i}">${escape(row.text)}</div>`).join('');
 return `<svg width="0" height="0"><defs><filter id="source-title-smear" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="18 2"/></filter></defs></svg>${clips}${captions}<div id="progress-track" class="clip progress-track" data-start="0" data-duration="2" data-track-index="2"><div id="progress-gold"></div></div>`;
}

export function mountOpening(config,document,images={}){
 validateOpening(config);
 // 字体是许可近似；始终以源墨迹框对齐实际栅格，不把字号当墨迹尺寸。
 function ink(text,family='SlotText',fill='#e7bf61',display=false){
  const raw=document.createElement('canvas');raw.width=4500;raw.height=600;
  const ctx=raw.getContext('2d',{willReadFrequently:true});ctx.font=`${display?'italic ':''}900 160px ${family}`;ctx.fillStyle=fill;ctx.strokeStyle=fill;ctx.lineWidth=display?2.5:0;
  if(display)ctx.strokeText(text,100,400);ctx.fillText(text,100,400);
  const rgba=ctx.getImageData(0,0,raw.width,raw.height).data;let left=raw.width,top=raw.height,right=0,bottom=0;
  for(let y=0;y<raw.height;y++)for(let x=0;x<raw.width;x++)if(rgba[(y*raw.width+x)*4+3]>0){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
  const glyph=document.createElement('canvas');glyph.width=right-left+1;glyph.height=bottom-top+1;glyph.getContext('2d').drawImage(raw,left,top,glyph.width,glyph.height,0,0,glyph.width,glyph.height);return glyph;
 }
 function titleInk(page,text){
  const outline=sourceTitleOutline(page,text);
  if(!outline)return ink(text,'SlotDisplay','#faf9f1',true);
  const glyph=document.createElement('canvas');glyph.width=outline.width;glyph.height=outline.height;
  const ctx=glyph.getContext('2d');ctx.fillStyle='#faf9f1';ctx.fill(new Path2D(outline.path),'evenodd');return glyph;
 }
 function rankInk(page,text){
  const outline=sourceRankOutline(page,text);if(!outline)return ink(text);
  const glyph=document.createElement('canvas');glyph.width=outline.width;glyph.height=outline.height;
  const ctx=glyph.getContext('2d');ctx.fillStyle='#e7bf61';ctx.fill(new Path2D(outline.path),'evenodd');return glyph;
 }
 function statsInk(page,field,text,fill){
  const outline=sourceStatsOutline(page,field,text);if(!outline)return ink(text,'SlotText',fill);
  const glyph=document.createElement('canvas');glyph.width=outline.width;glyph.height=outline.height;
  const ctx=glyph.getContext('2d');ctx.fillStyle=fill;ctx.fill(new Path2D(outline.path),'evenodd');return glyph;
 }
 const glyphs=new Map(config.pages.map(page=>[page.id,{
  rank:rankInk(page,document.getElementById(`${page.id}-rank-input`).textContent),
  title:titleInk(page,document.getElementById(`${page.id}-title-input`).textContent),
  gain:statsInk(page,'gain',document.getElementById(`${page.id}-gain-input`).textContent,'#e7bf61'),month:statsInk(page,'month','11月','#bcbcbc'),star:page.starOutline?statsInk(page,'star','star','#e7bf61'):null
 }]));
 function paint(canvas,glyph,bounds,{alpha=1,blur=0,smear=false,offsetX=0,shadow=true}={}){
  const pad=32;canvas.width=bounds[2]+pad*2;canvas.height=bounds[3]+pad*2;canvas.style.left=(bounds[0]-pad+offsetX)+'px';canvas.style.top=(bounds[1]-pad)+'px';canvas.style.width=canvas.width+'px';canvas.style.height=canvas.height+'px';canvas.style.opacity=alpha;canvas.style.filter=smear?'url(#source-title-smear)':'none';
  const ctx=canvas.getContext('2d');ctx.filter=blur?`blur(${blur}px)`:'none';if(shadow){ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowOffsetX=4;ctx.shadowOffsetY=8;ctx.shadowBlur=5;}ctx.drawImage(glyph,pad,pad,bounds[2],bounds[3]);
 }
 return {renderFrame(frame){
  const state=openingState(config,frame);
  for(const page of config.pages){
   const element=document.getElementById(page.id),active=page.id===state.page.id;
   element.style.opacity=active?'1':'0';
   if(!active)continue;
   const [scale,tx,ty]=state.pageAffine;
   const background=document.getElementById(`${page.id}-background`),bg=background.getContext('2d'),image=images[page.id+'@'+state.phase]??images[page.id];
   if(!image)throw Error('独立网页输入尚未加载：'+page.id);
   bg.clearRect(0,0,1080,1920);
   const underlay=config.geometry.sourceUnderlay;
   if(underlay){const gradient=bg.createLinearGradient(0,0,1080,0);gradient.addColorStop(0,`rgb(${underlay.leftRGB.join(',')})`);gradient.addColorStop(1,`rgb(${underlay.rightRGB.join(',')})`);bg.fillStyle=gradient;bg.fillRect(0,0,1080,1920);}
   for(const band of state.bands){
    bg.save();bg.beginPath();bg.rect(...band.clip);bg.clip();bg.transform(scale,0,0,scale,tx+band.offset,ty);bg.drawImage(image,...sourcePageBounds(page));bg.restore();
   }
   const rank=document.getElementById(`${page.id}-rank`),title=document.getElementById(`${page.id}-title`),stats=document.getElementById(`${page.id}-stats`);
   const appearance=config.appearanceEstimate,glyph=glyphs.get(page.id),phase=state.phase;
   paint(rank,glyph.rank,state.rankBounds,{alpha:appearance.rankAlpha[phase],blur:appearance.rankBlur[phase]});
   paint(title,glyph.title,page.titleInk,{alpha:appearance.titleAlpha[phase],smear:phase===1,offsetX:phase===1?appearance.titleSmearOffsetX:0});
   stats.width=550;stats.height=140;stats.style.left='30px';stats.style.top=(page.gainInk[1]-30)+'px';stats.style.width='550px';stats.style.height='140px';stats.style.opacity=phase===0?'0':phase===1?'.15':'1';
   const ctx=stats.getContext('2d'),[gx,gy,gw,gh]=page.gainInk,[sx,sy,sw,sh]=page.starInk;ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowOffsetY=5;ctx.shadowBlur=4;ctx.drawImage(glyph.gain,gx-30,30,gw,gh);const monthBox=page.monthOutline?.bounds??[118,gy+10,66,34];ctx.drawImage(glyph.month,monthBox[0]-30,monthBox[1]-gy+30,monthBox[2],monthBox[3]);
   if(glyph.star){ctx.drawImage(glyph.star,sx-30,sy-gy+30,sw,sh);continue;}
   ctx.fillStyle='#e7bf61';ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.45:1;const x=sx-30+sw/2+Math.cos(a)*sw/2*r,y=sy-gy+30+sh/2+Math.sin(a)*sh/2*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();
  }
  (config.captionTracks??[]).forEach((row,i)=>{document.getElementById(`caption-${i}`).style.opacity=frame>=row.from&&frame<row.to?'1':'0';});
  document.getElementById('progress-gold').style.width=(state.goldLine?.[2]??0)+'px';
  return state;
 }};
}
