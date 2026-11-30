import {projectiveSurface} from './motion-surface.mjs';
import {toolCanvasSequence} from './components-tool-canvas.mjs';
import {clamp,ramp,ease,esc,text,rect,group,panel,lines,chip,check,media,cardMedia,enter,sourceDefs,neutralPerson,cameraMedia,motionKey} from './primitives.mjs';

// 源七个缩略格中的双方关系以离散姿态参数表达；是骨架近似，不宣称复原每个关节。
function previsFighter(x,y,color,index,opponent){
  const poses=[[-26,-47,25,-48,-21,47,22,49],[-30,-9,34,-33,-25,49,27,43],[-20,-36,38,-22,-20,50,34,29],[-32,-29,26,-50,-30,39,21,51],[-24,-48,38,-14,-15,51,35,23],[-35,-19,24,-39,-32,38,18,51],[-28,-44,32,-39,-20,50,27,46]];
  const q=poses[(index+(opponent?2:0))%poses.length],flip=opponent?-1:1;
  return group(`<circle cx="0" cy="-54" r="8" fill="${color}"/><path d="M0 -43L0 2 M0 -32L${q[0]} ${q[1]} M0 -32L${q[2]} ${q[3]} M0 2L${q[4]} ${q[5]} M0 2L${q[6]} ${q[7]}" stroke="${color}" stroke-width="7" fill="none" stroke-linecap="round"/>`,`data-previs-fighter="${opponent?'opponent':'lead'}" data-pose="${index}" transform="translate(${x} ${y}) scale(${flip} 1)"`);
}
export function mediaFocus(p,f,c){if(p.camera){const k=motionKey(f,p.camera.keys??[[0,0],[40,0],[105,1]]);let shot=panel(190,200,1540,640,cameraMedia(c,p.media,198,208,1524,624,p.camera,k));if(p.camera.entrance&&!p.surface){const e=p.camera.entrance,t=ease(ramp(f,e.start??0,e.duration??18)),z=(e.scale??1)+(1-(e.scale??1))*t;shot=group(shot,`data-camera-entrance="${t}" transform="translate(${(e.dx??0)*(1-t)} ${(e.dy??0)*(1-t)}) translate(960 520) scale(${z}) skewY(${(e.skewY??0)*(1-t)}) translate(-960 -520)"`)}return p.surface?projectiveSurface(shot,f,p.surface):enter(shot,f,0,{duration:p.entryDuration??16,scale:.88});}const k=ease(ramp(f,p.zoomAt??40,p.zoomDuration??65)),x=190-30*k,y=200-20*k,w=1540+130*k,h=640+20*k;let s=panel(x,y,w,h,media(c,p.media,x+8,y+8,w-16,h-16,{fit:'cover'}));if(p.callout&&f>130)s+=rect(x+350,y+175,410,300,'none',c.theme.red,3,'stroke-width="4"')+chip(x+350,y+132,p.callout,c.theme.red);return enter(s,f,0,{duration:p.entryDuration??16,scale:.88})}
export function identityLinks(p,f,c){const abs=p.absoluteFrame??f,at=p.at??[2775,2797,2831];let primary=cardMedia(c,p.media?.[0]??'costume',150,370,480,390,p.label??'林不凡 定妆照',true);if(p.primarySurface)primary+=rect(150,370,480,390,'none',c.theme.blue,12,'stroke-width="4"');let s=p.primarySurface?projectiveSurface(primary,f,p.primarySurface):primary;for(let i=0;i<3;i++){const x=880+(i===1?500:0),y=i===2?590:220;if(abs>=at[i])s+=`<path d="M630 520L${x} ${y+140}" stroke="${c.theme.green}" stroke-width="4"/>`+enter(cardMedia(c,p.media?.[i+1]??['identity-a','identity-b','identity-c'][i],x,y,430,300),abs,at[i],{duration:15,scale:.8,cx:x+215,cy:y+150})+check(x+410,y+20)}if(abs>2890)s+=panel(1380,590,430,300,text(1595,720,'?',110,'#c9cfd4','text-anchor="middle"')+text(1595,820,'模型自己乱画',32,c.theme.red,'text-anchor="middle"'),c.theme.red);return s}
export function endpointFill(p,f,c){const a=p.absoluteFrame??f,steps=p.steps??[2973,2991,3009,3027,3046,3063,3081,3098];let s=cardMedia(c,p.first??'endpoint-a',255,220,610,355);s+=chip(235,180,'首帧','#111619');if(a>=(p.lastAt??3001))s+=cardMedia(c,p.last??'endpoint-b',1080,220,610,355)+chip(1060,180,'尾帧','#111619');else s+=rect(1080,220,610,355,'#f6f8f9','#cbd1d6',10,'stroke-dasharray="10 8"')+text(1385,420,'尾帧待定',45,'#aeb5bb','text-anchor="middle"');s+=panel(240,670,1470,165);for(let i=0;i<10;i++){const on=i===0||i===9&&a>=(p.lastAt??3001)||i>0&&i<9&&a>=steps[i-1],x=260+i*143;s+=rect(x,690,125,120,on?(i===0||i===9?'#111619':c.theme.blue):'#f0f3f5',on?'none':'#cbd1d6',8,on?'':'stroke-dasharray="8 5"')+text(x+62,768,i===0?'首帧':i===9?'尾帧':`F0${i}`,27,on?'#fff':'#a8afb5','text-anchor="middle"')}s+=`<path d="M560 590L325 670 M1380 590L1610 670" stroke="#111" stroke-width="3"/>`;if(a>=steps.at(-1)+8)s+=chip(890,860,'AI 补动作 100%',c.theme.blue);return p.surface?projectiveSurface(s,f,p.surface):s}
export function candidateGrid(p,f,c){let s=mediaFocus({media:p.media??'angles-ui',zoomAt:p.fullPlane?1e9:15,zoomDuration:55,entryDuration:p.fullPlane?0:p.entryDuration},f,c);if(f>(p.selectionAt??105))s+=rect(640,260,620,270,'none',c.theme.red,3,'stroke-width="5"')+chip(650,213,p.label??'就选这一格',c.theme.red);return p.surface?projectiveSurface(s,f,p.surface):s}
export function referenceSlots(p,f,c){const a=p.absoluteFrame??f,at=p.at??[3579,3626,3652],imgs=p.images??['lobby','woman','keys'],labels=p.labels??['场景','人物','道具'];let s=panel(310,180,1300,95,text(345,240,'▰ 镜头 01 参考图',30,'#fff')+text(1550,240,`${at.filter(t=>a>=t).length} / ${imgs.length}`,30,'#fff','text-anchor="end"'),'#111619','#111619');imgs.forEach((id,i)=>{const x=320+i*450,on=a>=at[i];s+=cardMedia(c,id,x,345,365,480,'',on)+chip(x+20,360,`图片${i+1} · ${labels[i]}`,on?c.theme.blue:'#9ba2a8',undefined,22);if(a>=3725+i*13)s+=check(x+330,790)});return enter(s,f,0,{duration:p.entryDuration??18,dy:100})}
export function referencePrompt(p,f,c){
  const a=p.absoluteFrame??f,imgs=p.images??['lobby','woman','keys'],labels=p.labels??['酒店大堂','女主','那把钥匙'];
  const preview=p.previewTagAt??[3865,3900],reset=p.resetAt??3980;
  // 自定义旧示例的tagAt/at仍按原单调时间表；源参考显式分预输入、重置和正式输入。
  const staged=p.previewTagAt!=null||(p.tagAt==null&&p.at==null),isPreview=staged&&a<reset;
  const tagAt=p.tagAt??[3980,4094,4130],at=p.at??[3980,4094,4168],aliasAt=p.aliasAt??(p.at??[4000,4110,4184]);
  let s=panel(185,190,1550,220,text(215,235,'提示词 · 镜头01',23,'#a5adb4'),c.theme.blue);
  for(let i=0;i<3;i++){
    const show=isPreview?i<2&&a>=preview[i]:a>=tagAt[i],tx=230+i*490;
    if(show){
      const n=isPreview?0:Math.max(0,Math.min(labels[i].length,Math.floor((a-at[i])/5)+1));
      const tag=chip(tx,280,`▧ @图片${i+1}`,c.theme.blue)+text(tx+170,315,n?'是'+labels[i].slice(0,n):'',29);
      const link=`<path d="M${tx+60} 410L${375+i*590} 540" stroke="${c.theme.blue}" stroke-width="3"/>`;
      s+=group(tag+link,`data-reference-tag="${i+1}" data-input-phase="${isPreview?'preview':'final'}"`);
    }
    const x=240+i*590;
    s+=cardMedia(c,imgs[i],x,540,430,330)+chip(x+10,550,`图片${i+1}`,c.theme.blue,undefined,20);
    if(!isPreview&&a>=aliasAt[i])s+=group(chip(x+18,820,labels[i],'#111619',undefined,22),`data-reference-alias="${i+1}"`);
  }
  return s;
}
export function compositeResult(p,f,c){
  let s=cardMedia(c,p.media??'lobby-result',p.x??310,p.y??170,p.width??1300,p.height??690);
  // 连续案例内已有引用标签和选择框时只留一个媒体槽，避免同位重复。
  if(!p.boxesInMedia){
    s+=chip(330,185,'@图片1 酒店大堂',c.theme.blue);
    if(f>42)s+=rect(770,250,320,530,'none',c.theme.blue,3,'stroke-width="3"');
    if(f>85)s+=rect(820,530,300,120,'none',c.theme.red,2,'stroke-width="4"');
  }
  const keys=p.layoutXKeys;let dx=0;if(keys?.length){dx=keys.at(-1)[1];if(f<=keys[0][0])dx=keys[0][1];else for(let i=1;i<keys.length;i++)if(f<=keys[i][0]){const [a,x]=keys[i-1],[b,y]=keys[i];dx=x+(y-x)*clamp((f-a)/(b-a));break}}return group(enter(s,f,0,{duration:p.entryDuration??18,scale:.93}),`data-composite-layout-x="${dx}" transform="translate(${dx} 0)"`);
}
export function integrationCards(p,f,c){const a=p.absoluteFrame??f,at=p.at??[4392,4454];let center=cardMedia(c,p.media??'model-ui',655,180,610,660),s=p.centerSurface?projectiveSurface(center,f,p.centerSurface):center;const names=p.names??['Seedance 2.0','可灵 Omni'];for(let i=0;i<2;i++){const x=i?1430:120,body=panel(x,290,370,450,text(x+185,470,i?'O':'▲',130,i?'#111':c.theme.blue,'text-anchor="middle"')+text(x+185,580,names[i],37,c.theme.ink,'text-anchor="middle"')+chip(x+100,640,'多图参考','#edf2ff',c.theme.blue));s+=p.sideSurfaces?.[i]?projectiveSurface(body,f,p.sideSurfaces[i]):enter(body,f,i*13,{duration:18,dy:90});if(a>=at[i])s+=`<path d="M${i?1265:490} 580H${i?1430:655}" stroke="${c.theme.green}" stroke-width="7"/>`+chip(i?1130:670,545,'已接通',c.theme.green)}return s}
export function packageWindows(p,f,c){let s='';for(let i=0;i<2;i++){const x=170+i*820,y=260,at=p.entryAt?.[i]??i*35,d=p.entryDurations?.[i]??45,settle=p.settleDurations?.[i]??65,body=panel(x,y,770,500,rect(x,y,770,55,'#f0f2f4','#f0f2f4')+text(x+25,y+37,p.title??'本地短剧助手',25)+media(c,p.media??'package-ui',x+9,y+58,752,430,{fit:p.appFit??'cover'}))+chip(x+250,y+535,i?'macOS 安装包':'Windows 安装包','#111619');s+=p.windowSurfaces?.[i]?projectiveSurface(body,f,p.windowSurfaces[i]):enter(group(body,`transform="rotate(${(1-ease(ramp(f,at,settle)))*(i?5:-5)} ${x+385} ${y+250})"`),f,at,{duration:d,dy:350,scale:.65,cx:x+385,cy:y+250})}return s}
export function nodeCanvas(p,f,c){const a=p.absoluteFrame??f,at=p.at??[4854,4877,4908,4932],links=p.links??[5080,5121,5141],names=p.names??['剧本','角色','分镜','视频片段'],xy=[[160,450],[590,270],[1030,570],[1480,350]];let s=rect(120,160,1680,740,'#f8fafb','#e2e8eb',10)+rect(120,160,1680,740,'url(#dots)','none',10)+chip(150,180,p.canvasLabel??'BeefTV · 画布','#111619',undefined,22);for(let i=0;i<3;i++)if(a>=links[i]){const [x,y]=xy[i],[xx,yy]=xy[i+1];s+=`<path d="M${x+330} ${y+120} C${x+400} ${y+120},${xx-50} ${yy+120},${xx} ${yy+120}" stroke="#172738" stroke-width="3" fill="none"/>`}names.forEach((name,i)=>{if(a<at[i])return;const[x,y]=xy[i],selectAt=p.selectionAt?.[i]??at[i],selected=a>=selectAt&&a<selectAt+(p.selectionDurations?.[i]??40)||i===0&&a>=5186;let body=text(x+20,y+42,name,30,selected?c.theme.blue:c.theme.ink);if(i===0)body+=lines(x+20,y+93,p.script??['第1集 东宫遭遇','场1 松林小径 黄昏','场2 悬崖边 夜'],22);else if(i===1)for(let j=0;j<3;j++)body+=neutralPerson(x+45+j*90,y+125,28,[c.theme.blue,'#444',c.theme.orange][j]);else body+=media(c,i===2?(p.imageMedia??'node-landscape'):(p.videoMedia??'node-video'),x+15,y+60,300,150,{fit:'cover'});body+=`<circle cx="${x}" cy="${y+120}" r="10" fill="#fff" stroke="${c.theme.blue}" stroke-width="3"/><circle cx="${x+330}" cy="${y+120}" r="10" fill="${c.theme.blue}"/>`;let node=panel(x,y,330,240,body,selected?c.theme.blue:'#dce1e5');if(selected&&p.highlightStrokeWidth)node+=rect(x,y,330,240,'none',c.theme.blue,12,`stroke-width="${p.highlightStrokeWidth}"`);s+=p.nodeSurfaces?.[i]?projectiveSurface(node,a-at[i],p.nodeSurfaces[i]):enter(node,a,at[i],{duration:18,dy:50,scale:.85,cx:x+165,cy:y+120})});return p.surface?projectiveSurface(s,f,p.surface):s}
export function toolCanvas(p,f,c){
 if(p.sequence){
  let s='';const a=p.absoluteFrame??f+(p.surfaceClockStart??0),local=a-(p.surfaceClockStart??0),out=p.sequence.outgoingNodes;
  if(out&&local>=0&&local<out.duration)s+=group(projectiveSurface(nodeCanvas({...out.props,absoluteFrame:out.frame},out.frame-out.startFrame,c),local,out.surface),'data-tool-outgoing-node-layer="true"');
  return toolCanvasSequence(p,f,c)+s;
 }
 const a=p.absoluteFrame??f,at=p.at??[5250,5286,5367];let s=rect(500,170,940,720,'#f8fafb','#e3e9ed',12)+rect(500,170,940,720,'url(#dots)','none',10);
 ['生图','生视频','局部重绘'].forEach((n,i)=>{s+=chip(530+i*290,200,n,a>=at[i]?c.theme.blue:'#fff',a>=at[i]?'#fff':c.theme.ink,29);if(a>=at[i])s+=cardMedia(c,['node-landscape','node-video','node-redraw'][i],550+i*280,350+(i===1?190:0),255,240,n,true)+check(775+i*280,560+(i===1?190:0))});
 const away=ease(ramp(a,5425,70));
 for(let i=0;i<3;i++){
  const x=i===2?1520:120,y=i===1?570:295,line=p.strikeWindows?.[i],progress=line?clamp((a-line[0])/(line[1]-line[0])):a>5400?1:0;
  const strike=progress?`<path d="M${x+10} ${y+170}L${x+10+285*progress} ${y+170-160*progress}" stroke="${c.theme.red}" stroke-width="7"/>`:'';
  const window=panel(x,y,310,180,text(x+155,y+110,(p.external??['修图软件','剪辑软件','生图网站'])[i],30,c.theme.ink,'text-anchor="middle"'))+strike;
  if(p.externalSurfaces?.[i])s+=projectiveSurface(window,a-(p.surfaceClockStart??5249),p.externalSurfaces[i]);
  else s+=group(window,`opacity="${1-away}" transform="translate(${(i===2?1:-1)*away*360} ${away*500}) rotate(${i===1?-8:5} ${x+155} ${y+90})"`);
 }
 return p.surface?projectiveSurface(s,f,p.surface):s;
}
export function releaseFocus(p,f,c){let s=cardMedia(c,p.media??'release-ui',180,180,1560,640);if(f>70)s+=rect(180,180,1560,640,'#000','none',10,'opacity=".26"')+rect(430,270,330,490,'#fff',c.theme.red,2)+lines(450,310,p.versions??['BeefTV v1.6.22','BeefTV v1.6.21','BeefTV v1.6.20','BeefTV v1.6.19','BeefTV v1.6.18','BeefTV v1.6.17'],25,'#34383c',65)+chip(400,207,p.label??'10月1日 一天6个版本',c.theme.red,undefined,30);return p.surface?projectiveSurface(s,f,p.surface):enter(s,f,0,{duration:20,scale:.93})}
export function actionPrevis(p,f,c){
  const a=p.absoluteFrame??f,modeAt=p.modeAt??[6110,6143],mode=a<modeAt[0]?0:a<modeAt[1]?1:2;
  const preview=clamp(p.preview??(a-(p.previewStart??5936))/(p.previewDuration??91)*15,0,15);
  const n=Math.min(7,1+Math.floor(preview/2.5)),colors=['#7c858e',c.theme.orange,'#7d43ed'];
  let s=panel(240,190,1440,420,text(270,240,`动作预演 · 镜头12 · ${['写实','高燃','玄幻'][mode]}`,30,'#fff')+text(1630,240,`00:${String(Math.floor(preview)).padStart(2,'0')}`,42,'#ff8b67','text-anchor="end"'),'#202528','#202528');
  for(let i=0;i<n;i++){
    const x=300+i*190;
    let body=rect(x,280,175,250,'#30373c','none',6)+text(x+15,305,(i*2.5)+'s',20,'#aeb6bc');
    body+=previsFighter(x+52,448,colors[mode],i,false)+previsFighter(x+126,448,'#92999f',i,true);
    if(mode>0){
      const stroke=mode===1?'#fbbc42':'#ae8bff';
      body+=`<path d="M${x+55} 377 Q${x+97} ${mode===1?350:335} ${x+144} 379" stroke="${stroke}" stroke-width="4" fill="none"/>`;
      if(mode===2)body+=`<path d="M${x+33} 467 Q${x+3} 405 ${x+77} 361" stroke="${stroke}" stroke-width="3" fill="none"/>`;
    }
    s+=group(body,`data-previs-frame="${i}"`);
  }
  s+=rect(270,560,1380,7,'#555','none',0)+rect(270,560,1380*preview/15,7,'#f36a48','none',0);
  ['写实','高燃','玄幻'].forEach((name,i)=>{
    const x=300+i*480,on=a>=(i===0?(p.realisticAt??6080):modeAt[i-1]);
    s+=group(panel(x,680,390,170,text(x+185,750,name,44,on?'#fff':colors[i])+text(x+185,800,'强度 '+['●○○','●●○','●●●'][i],22,on?'#fff':c.theme.ink)+neutralPerson(x+60,777,28,on?'#fff':colors[i]),colors[i],on?colors[i]:'#fff'),`data-mode-tag="${i}" data-selected="${on}"`);
  });
  return enter(s,f,0,{duration:p.entryDuration??16,dy:90});
}
export function metricCards(p,f,c){
  const a=p.absoluteFrame??f,at=p.at??[6267,6337,6410],values=p.values??[23,9,11],labels=p.labels??['武学','剑法','杀招'],units=p.units??['门','套','环'];
  let s=text(260,200,p.title??'武学库',37);
  values.forEach((v,i)=>{
    const x=250+i*500,on=a>=at[i],col=i===2?c.theme.red:c.theme.blue,ink=on?'#fff':col;
    const body=text(x+220,360,'⚔',65,ink,'text-anchor="middle"')+text(x+220,500,String(v),120,ink,'text-anchor="middle"')+text(x+310,500,units[i]??'',34,ink)+text(x+220,610,labels[i],41,on?'#fff':c.theme.ink,'text-anchor="middle"');
    const card=panel(x,265,440,440,body,col,on?col:'#fff');
    s+=p.cardSurfaces?.[i]?projectiveSurface(card,f,p.cardSurfaces[i]):enter(card,f,i*(p.entryStagger??10),{duration:p.entryDuration??22,dy:150});
  });
  const tagAt=p.tagAt??[6380,6430];
  (p.tags??['兵器','轻功']).forEach((name,i)=>{
    const on=a>=tagAt[i];
    s+=group(chip(760+i*370,770,name,on?'#111':'#fff',on?'#fff':c.theme.ink,32),`data-metric-tag="${i}" data-selected="${on}"`);
  });
  return s;
}
export function fileEditor(p,f,c){const a=p.absoluteFrame??f,sel=a<6585?0:a<6639?1:2,files=p.files??['法宝.md','五行术法.md','对军清场.md'],contents=p.contents??[['护身灵器','飞剑与宝印','灵火护体'],['金 木 水 火 土 各一种攻势','出招前蓄力周身','先攻人再心神受损','争斗在视线里','收势回到掌中'],['先给敌阵全景','主角一招横扫','气浪一层层推开','残兵撤退留下不见血','最后拉远破阵线']];let s=panel(210,200,440,650,text(235,245,p.title??'修仙',26,'#929ba3'),'#dce3e8','#f1f5f7');files.forEach((n,i)=>{s+=rect(235,280+i*88,390,72,i===sel?c.theme.blue:'#fff','#e0e4e7',8)+text(255,330+i*88,'▧ '+n,29,i===sel?'#fff':c.theme.ink)});s+=panel(700,200,1020,600,rect(700,200,1020,55,'#f4f6f8','none',10)+text(725,237,files[sel],25));const start=[6496,6585,6639][sel];contents[sel].forEach((v,i)=>{if(a<start+i*9)return;s+=rect(720,273+i*62,975,50,i%3===1?'#e5f2f5':'#fff','none',0)+text(738,310+i*62,`${i+1}　${v}`,27)});return s}
export function translationBook(p,f,c){
  const a=p.absoluteFrame??f,open=ease(ramp(a,p.openAt??6860,p.openDuration??35)),x=350,y=250;
  // 默认完成时点位于已核源帧括界内；显式p.at保留旧示例的逐行即时替换合同。
  const at=p.at??[6954,6994,7049],start=p.replaceStartAt??(p.at?at:[6936,6984,7040]);
  const textDuration=p.replaceTextDuration??(p.at?0:[8,4,8]),options=p.options??['气浪震散','火花消散','重创定格'];
  const paper=p.paperFold?`<path data-fold-paper="true" d="M${x+130*(1-open)} ${y+240*(1-open)}H${x+620+open*690}V${y+580}H${x}Z" fill="#faf7ef" stroke="#ded9ce" filter="url(#shadow)"/>`:panel(x,y,620+open*690,580,rect(x,y,620+open*690,580,'#faf7ef','#ded9ce',12));
  const outgoing=p.outgoingEditor?group(fileEditor({...p.outgoingEditor,absoluteFrame:(p.enterAt??6723)-1},0,c),`data-outgoing-editor="true" opacity="${.55*(1-clamp((a-(p.enterAt??6723))/4))}"`):'';
  let s=paper;
  const paperTop=p.paperFold?y+240*(1-open):y;
  s+=`<path data-book-spine="true" d="M${x+620} ${paperTop+15}V${y+565}" stroke="#d1cbc0" stroke-width="3"/>`;
  const originalCard=group(panel(x+65,y+125,480,310,text(x+305,y+185,p.originalLabel??'原动作',25,'#999','text-anchor="middle"')+text(x+305,y+290,p.original??'血腥断肢',54,a>=6900?'#aaa':c.theme.ink,'text-anchor="middle"'),c.theme.red)+(p.originalStrokeWidth?rect(x+65,y+125,480,310,'none',c.theme.red,12,`stroke-width="${p.originalStrokeWidth}"`):''),`transform="rotate(-4 ${x+305} ${y+280})"`);
  s+=p.cardSurface?projectiveSurface(originalCard,a-(p.enterAt??6723),p.cardSurface):originalCard;
  if(a>=6768)s+=group(rect(x+315,y+55,280,90,'#fff',c.theme.red,5,'stroke-width="5"')+text(x+455,y+117,'过不了审',43,c.theme.red,'text-anchor="middle"'),'transform="rotate(8 805 335)"');
  if(a>=6900)s+=`<path d="M${x+175} ${y+279}H${x+465}" stroke="${c.theme.red}" stroke-width="5"/>`;
  // 完全闭合时不建立零宽折页；侧立文字/边框仍会留下超出纸面的细竖线。
  if(open>0){
    let right=text(x+670,y+65,p.title??'转译词典',30);
    for(let i=0;i<3;i++){
      const replacing=a>=start[i],done=a>=at[i];
      const duration=Array.isArray(textDuration)?textDuration[i]:textDuration;
      const count=!replacing?0:duration===0?options[i].length:Math.max(1,Math.ceil(clamp((a-start[i])/duration)*options[i].length));
      const value=replacing?'→ '+options[i].slice(0,count):'→ 换成？';
      right+=group(rect(x+660,y+120+i*140,600,115,'#fff',replacing?c.theme.green:'#e3dfd4',8)+text(x+680,y+192+i*140,value,37,replacing?c.theme.ink:'#a8a59e')+(done?check(x+1225,y+172+i*140):''),`data-translation-row="${i}" data-complete="${done}"`);
    }
    s+=group(p.foldSurface?projectiveSurface(right,a-(p.openAt??6860),p.foldSurface):group(right,`opacity="${open}" transform="translate(${(1-open)*-300} 0) scale(${open} 1)"`),'data-right-page="true"');
  }
  // absoluteFrame共用6723起的入场时钟；6886切scene时不能用局部f再次入场。
  return outgoing+(p.surface?projectiveSurface(s,a-(p.enterAt??6723),p.surface):enter(s,a,p.enterAt??6723,{duration:p.entryDuration??20,scale:.85}));
}
export function roleLineup(p,f,c){const roles=p.roles??['导演','编剧','摄影','灯光','美术','剪辑','场记','制片'];let s='';roles.forEach((v,i)=>{const x=180+i*220,w=p.wave,q=w?clamp((f-(w.start??3)-i*(w.stagger??3))/(w.duration??12)):0,dy=w?.mode==='rise-hold'?-(w.amplitude??36)*ease(q):w&&q>0&&q<1?-(w.amplitude??36)*Math.sin(Math.PI*q):0;s+=group(enter(chip(x-48,275,v,'#111619',undefined,25)+neutralPerson(x+20,555,58,[c.theme.orange,c.theme.blue,'#536f64'][i%3]),f,i*(p.entryStagger??5),{duration:p.entryDuration??22,dy:170}),`data-role-wave="${i}" data-wave-y="${dy}" transform="translate(0 ${dy})"`)});return s}
export function closingChecklist(p,f,c){
  const a=p.absoluteFrame??(p.closingStartFrame??7209)+f,exit=ramp(f,p.lineupExitDelay??0,p.lineupExitDuration??30);
  let s='';
  if(p.showOutgoingLineup!==false&&exit<1){
    const old=roleLineup({roles:p.roles,wave:p.lineupWave,absoluteFrame:a},a-(p.lineupStartFrame??7092),c);
    const projected=p.lineupExitSurface?projectiveSurface(old,f,p.lineupExitSurface):null;
    const clipped=projected&&p.lineupClipBottom?`<svg data-outgoing-clip="true" width="1920" height="${p.lineupClipBottom}" viewBox="0 0 1920 ${p.lineupClipBottom}" overflow="hidden">${projected}</svg>`:projected;
    s+=clipped?group(clipped,'data-outgoing-lineup="true"'):group(old,`data-outgoing-lineup="true" transform="translate(0 ${1100*exit})"`);
  }
  let list=panel(290,190,1340,290,text(325,240,p.title??'Codex 短剧 Skill 清单',30),c.theme.blue);
  (p.items??c.skillNames).forEach((name,i)=>{
    list+=rect(320+i%3*430,275+Math.floor(i/3)*90,410,72,'#f3f6f9','none',6)+text(335+i%3*430,321+Math.floor(i/3)*90,`${String(i+1).padStart(2,'0')} ${name}`,25);
  });
  s+=p.listSurface?projectiveSurface(list,f,p.listSurface):enter(list,f,0,{duration:20,dy:-120});
  if(f>38)s+=enter(neutralPerson(950,720,55,c.theme.orange)+rect(1130,620,145,130,'#7658ab','none',3)+`<path d="M1130 620l135 -45 15 40-135 45Z" fill="#8c74bf"/>`,f,38,{duration:18,dy:140});
  if(f>73)s+=group(chip(1290,610,p.action??'Action',c.theme.red,undefined,38),'transform="rotate(-8 1390 650)"');
  return s;
}
