// 只使用原帧测量矩阵和物理容器；不导入既有MG样式、旧网格入场或旧renderer。
export function validateOverview(c){
 if(c.width!==1080||c.height!==1920||c.fps!==30||c.from!==60||c.to!==325)throw Error('本组件保持源总览60..325时窗');
 if(c.cards.length!==12||new Set(c.cards.map(x=>x.rank)).size!==12)throw Error('总览必须有12个独立输入');
 for(const card of c.cards){
  if(card.states.length!==30||card.states.some((r,i)=>r.frame!==60+i))throw Error('每卡必须保留60..89的原生记录，包括未知');
  if(!card.labelSizeConstant)throw Error('原片标签不能随整页同比缩放');
  if(card.states.some(r=>r.matrix!==null&&(r.matrix.length!==2||r.matrix.some(a=>a.length!==3||!a.every(Number.isFinite)))))throw Error('内容矩阵损坏');
  if(card.states.some(r=>r.matrix&&Math.abs(r.matrix[0][0]*r.matrix[1][1]-r.matrix[0][1]*r.matrix[1][0])<1e-5))throw Error('退化内容矩阵，不能以低残差冒充页面跟踪');
  for(const row of card.states)if(row.reconstruction){const e=row.reconstruction,m=e.matrix;if(row.matrix!==null||e.certainty!=='reconstruction-estimate'||!e.nonUnique)throw Error('重建估计不能覆盖可信原矩阵或冒称测量');if(!m||m.length!==2||m.some(a=>a.length!==3||!a.every(Number.isFinite))||Math.abs(m[0][0]*m[1][1]-m[0][1]*m[1][0])<1e-5)throw Error('重建估计矩阵损坏');}
 }
 return true;
}
const mix=(a,b,t)=>a.map((v,i)=>Array.isArray(v)?mix(v,b[i],t):v+(b[i]-v)*t);
function estimateAt(rows,frame,key){
 const exact=rows.find(x=>x.frame===frame)?.[key];if(exact)return{value:exact,estimated:false};
 const prev=rows.filter(x=>x.frame<frame&&x[key]).at(-1),next=rows.find(x=>x.frame>frame&&x[key]);
 if(!prev||!next){const known=rows.filter(x=>x[key]);const pair=!prev?known.slice(0,2):known.slice(-2);if(pair.length!==2)return{value:null,estimated:false};const[a,b]=pair;return{value:mix(a[key],b[key],(frame-a.frame)/(b.frame-a.frame)),estimated:true};}
 return{value:mix(prev[key],next[key],(frame-prev.frame)/(next.frame-prev.frame)),estimated:true};
}
function alignEstimatedVisiblePart(matrix,size,envelope){
 const m=matrix.map(r=>[...r]),[w,h]=size;
 const points=[[0,0],[w,0],[w,h],[0,h]].map(([x,y])=>[m[0][0]*x+m[0][1]*y+m[0][2],m[1][0]*x+m[1][1]*y+m[1][2]]);
 const lo=[0,1].map(i=>Math.min(...points.map(p=>p[i]))),hi=[0,1].map(i=>Math.max(...points.map(p=>p[i]))),limit=[1080,1920];
 for(let i=0;i<2;i++){const targetLo=envelope[i],targetHi=envelope[i]+envelope[i+2];const delta=lo[i]<0?targetHi-hi[i]:hi[i]>limit[i]?targetLo-lo[i]:targetLo-lo[i];m[i][2]+=delta;}
 return m;
}
export function overviewState(c,frame,{allowEstimatedGaps=false}={}){
 validateOverview(c);if(!Number.isInteger(frame)||frame<60||frame>=325)throw Error('总览帧超出来源范围');
 const focus=c.focus.filter(x=>frame>=x.from).at(-1)?.ranks??[];
 return c.cards.map(card=>{
  const settled=frame>=84,b=card.finalBounds;
  if(frame<card.firstIdentifiableFrame)return{card,visible:false};
  let matrix,container,estimated=false;const native=card.states.find(r=>r.frame===frame),partial=native?.partialVisibility;
  if(settled){matrix=[[1,0,b[0]],[0,1,b[1]]];container=b;}
  else{
   const m=estimateAt(card.states,frame,'matrix'),box=estimateAt(card.states,frame,'container');matrix=m.value;container=box.value;estimated=m.estimated||box.estimated;
   if(estimated&&!allowEstimatedGaps)throw Error(`源f${frame}/${card.id}有矩阵缺口；需明确启用估计重建，不可改写原值`);
   if(!matrix)return{card,visible:false,unknown:true};
  }
  // 只有早期未可信矩阵才用实际画内包络校正估计位置；不是以包络冒充完整卡框。
  if(native?.matrix===null&&native.reconstruction){if(!allowEstimatedGaps)throw Error('源边缘重建只能显式启用估计');matrix=native.reconstruction.matrix;estimated=true;}
  else if(estimated&&partial?.envelope&&native?.matrix===null)matrix=alignEstimatedVisiblePart(matrix,card.inputSize,partial.envelope);
  // 第1卡稳定后仍保留长页内容平面，不把长页压扁到213高。
  if(card.rank===1&&settled)matrix=card.states.find(x=>x.frame===84).matrix;
  return{card,visible:true,matrix,container,estimated,partialClip:native?.matrix===null&&native?.reconstruction?.clip?native.reconstruction.clip:partial?.clip??null,partialClipEstimated:!!(native?.matrix===null&&native?.reconstruction?.clip),partialBoundsUnknown:!!partial&&!partial.clip,alpha:focus.length&&!focus.includes(card.rank)?.55:1,highlight:focus.includes(card.rank),labelFontSize:28,method:native?.matrix===null&&native?.reconstruction?'explicit-source-edge-constrained-reconstruction':estimated?'explicit-linear-reconstruction-between-observations':'source-native-observation'};
 });
}

export function mountOverview(c,canvas,images,document,{allowEstimatedGaps=false}={}){
 validateOverview(c);const x=canvas.getContext('2d');canvas.width=1080;canvas.height=1920;
 function label(state){
  const {card,matrix:m,container}=state;let px,py,angle;
  if(card.rank===1){px=container[0];py=container[1]+container[3]-42;angle=0;}
  else{const h=card.inputSize[1];px=m[0][0]*0+m[0][1]*(h-42)+m[0][2];py=m[1][0]*0+m[1][1]*(h-42)+m[1][2];angle=Math.atan2(m[1][0],m[0][0]);}
  x.save();x.translate(px,py);x.rotate(angle);x.font='900 28px NativeBody';const number=String(card.rank).padStart(2,'0'),nw=x.measureText(number+' ').width,w=nw+x.measureText(card.label).width+20;x.fillStyle='rgba(10,10,9,.88)';x.fillRect(0,0,w,42);x.textBaseline='alphabetic';x.fillStyle='#e7bf61';x.fillText(number,10,32);x.fillStyle='#f7f7f1';x.fillText(card.label,10+nw,32);x.restore();
 }
 return{renderFrame(frame){
  const states=overviewState(c,frame,{allowEstimatedGaps});x.clearRect(0,0,1080,1920);x.fillStyle='#151410';x.fillRect(0,0,1080,1920);
  // 源标题在卡片后；主字幕及来源行在卡前。
  x.textBaseline='alphabetic';x.font='italic 900 60px NativeBody';x.fillStyle='#f7f7f1';x.fillText(c.titleParts[0],145,335);x.font='italic 900 58px NativeDisplay';x.fillStyle='#e7bf61';x.fillText(c.titleParts[1],325,335);x.font='italic 900 60px NativeBody';x.fillStyle='#f7f7f1';x.fillText(c.titleParts[2],650,335);
  for(const s of states){
   if(!s.visible)continue;const {card,matrix:m,container}=s,im=images[card.id];x.save();if(s.partialClip){x.beginPath();x.rect(...s.partialClip);x.clip();}x.globalAlpha=s.alpha;
   if(card.rank===1){if(!container){x.restore();continue;}x.beginPath();x.roundRect(...container,8);x.clip();x.transform(m[0][0],m[1][0],m[0][1],m[1][1],m[0][2],m[1][2]);x.drawImage(im,0,0,...card.inputSize);}
   else{x.transform(m[0][0],m[1][0],m[0][1],m[1][1],m[0][2],m[1][2]);x.beginPath();x.roundRect(0,0,...card.inputSize,8);x.clip();x.drawImage(im,0,0,...card.inputSize);}
   x.restore();x.save();if(s.partialClip){x.beginPath();x.rect(...s.partialClip);x.clip();}x.globalAlpha=s.alpha;label(s);x.restore();
   if(s.highlight){x.save();x.strokeStyle='#e7bf61';x.lineWidth=3;const b=card.finalBounds;x.strokeRect(b[0]+1.5,b[1]+1.5,b[2]-3,b[3]-3);x.restore();}
  }
  x.textAlign='center';x.font='900 48px NativeBody';x.fillStyle='#faf9f1';x.fillText((c.captionTracks??[]).find(t=>frame>=t.from&&frame<t.to)?.text??c.caption??'',540,1390);x.font='400 22px NativeBody';x.fillStyle='#918f88';x.fillText(c.footer,540,1502);x.textAlign='left';return states;
 }};
}
