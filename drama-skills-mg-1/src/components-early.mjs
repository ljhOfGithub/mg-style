import {projectiveSurface} from './motion-surface.mjs';
import {clamp,ramp,ease,esc,text,rect,group,panel,lines,chip,check,media,cardMedia,enter,sourceDefs,neutralPerson,cameraMedia,motionKey} from './primitives.mjs';
// 独立帧键插值：供增长、播放头和显示计时复用，不依赖宿主播放历史。
const keyed=(f,keys)=>{if(f<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++){if(f<=keys[i][0]){const [a,x]=keys[i-1],[b,y]=keys[i];return x+(y-x)*clamp((f-a)/(b-a));}}return keys.at(-1)[1]};
export function chapterPill(p,f,c){return enter(panel(110,30,Math.min(780,145+p.title.length*24),78,rect(110,30,95,78,c.theme.orange,c.theme.orange,9)+text(157,86,String(p.number).padStart(2,'0'),49,'#fff','text-anchor="middle"')+text(227,83,p.title,39)),f,0,{duration:12})}
export function typewriter(p,f,c){const n=p.steps?p.steps.filter(x=>f>=x[0]).at(-1)?.[1]??'':p.content.slice(0,Math.floor(ramp(f,p.start??0,p.duration??100)*p.content.length));return text(p.x??960,p.y??180,n,p.size??56,p.color??c.theme.ink,'text-anchor="middle"')+text((p.x??960)+n.length*(p.size??56)*.28,p.y??180,'│',p.size??56,c.theme.blue)}
export function phoneFan(p,f,c){
  const starts=p.phoneStarts??[0,18,36],durations=p.phoneDurations??[6,6,6];
  const titleSteps=p.titleSteps??[[6,''],[12,'用'],[18,'用 C'],[24,'用 Cod'],[30,'用 Code'],[36,'用 Codex'],[42,'用 Codex 做'],[54,'用 Codex 做 AI'],[66,'用 Codex 做 AI 短剧']];
  let s=typewriter({content:p.title??'用 Codex 做 AI 短剧',steps:p.title?undefined:titleSteps,x:960,y:210,size:54,start:8,duration:58},f,c);
  for(let i=0;i<3;i++){const x=570+i*260,y=305+(i===1?-40:10),z=cardMedia(c,p.images?.[i]??['story-b','story-a','story-b'][i],x,y,225,460);s+=group(enter(group(rect(x-6,y-6,237,472,'#131719','#131719',27)+z,`transform="rotate(${(i-1)*7} ${x+112} ${y+230})"`),f,starts[i],{duration:durations[i]??6,dy:p.phoneRise??120,scale:p.phoneStartScale??.9}),`data-phone="${i}" data-reveal="${ramp(f,starts[i],durations[i]??6)}"`)}return s;
}
export function skillList(p,f,c){const names=p.items??c.skillNames;let s=text(120,290,p.title??`${names.length} 个 Skill`,56);names.forEach((v,i)=>{const body=rect(120,330+i*73,510,61,'#fff','#15191c',8)+chip(133,340+i*73,String(i+1).padStart(2,'0'),c.theme.orange)+text(203,373+i*73,v,29),at=p.rowEntryAt?.[i]??i*13;s+=p.rowMotion?projectiveSurface(body,f-at,{...p.rowMotion,origin:[375,360+i*73],visibleFrom:0}):enter(body,f,at,{duration:12,dy:14})});return p.motion?projectiveSurface(s,f,p.motion):s}
export function mediaGrid(p,f,c){let s='';p.items.forEach((id,i)=>{const x=(p.x??720)+i%3*360,y=(p.y??245)+Math.floor(i/3)*185,body=cardMedia(c,id,x,y,330,160);s+=p.groupMotion?body:enter(body,f,i*5,{duration:16,scale:.94,cx:x+165,cy:y+80})});return p.groupMotion?projectiveSurface(s,f,p.groupMotion):s}
export function repoFocus(p,f,c){if(p.nativeWindow){const h=p.windowHighlight,k=h?motionKey(f,h.keys):0,body=cameraMedia(c,p.media,180,170,1560,670,{from:[0,0,1,1],to:[0,0,1,1],...(h??{}),focusScale:h?.scaleKeys?motionKey(f,h.scaleKeys):1},k);return p.surface?projectiveSurface(body,f,p.surface):body;}const isLive=!!p.liveMedia&&(p.absoluteFrame??f)>=(p.liveFrom??0);if(p.camera&&!isLive){const x=180,y=170,w=1560,h=670,k=motionKey(f,p.camera.keys??[[0,0],[p.focusStart??40,0],[76,1]]);let body=cameraMedia(c,p.media,x+15,y+100,w-30,h-115,p.camera,k)+rect(x,y,w,90,'#111619','#111619',6)+text(x+30,y+57,p.url??'github.com / '+p.name,25,'#fff');let shot=panel(x,y,w,h,body);if(p.laptop)shot+=`<path d="M${x-70} ${y+h+5} H${x+w+70} L${x+w+30} ${y+h+35} H${x-30}Z" fill="#c4cacd"/>`;return p.surface?projectiveSurface(shot,f,p.surface):enter(shot,f,0,{duration:p.entryDuration??20,dy:p.laptop?330:55,scale:.95});}const k=ease(ramp(f,p.focusStart??40,36))*(p.focusReturnStart===undefined?1:1-ease(ramp(f,p.focusReturnStart,p.focusReturnDuration??13))),x=180-35*k,y=170+5*k,w=1560+130*k,h=670;let body=media(c,isLive?p.liveMedia:p.media,x+15,y+100,w-30,h-115,{fit:'cover'});body+=rect(x,y,w,90,'#111619','#111619',6)+text(x+30,y+57,p.url??'github.com / '+p.name,25,'#fff');if(!isLive)body+=text(x+45,y+155,p.name,36,c.theme.blue);if(k>0&&!isLive)body+=rect(x+20,y+100,w-40,h-120,'#000','none',4,`opacity="${.25*k}"`)+rect(x+45,y+116,Math.min(w-90,p.name.length*22+20),53,'#fff',c.theme.red,2,`stroke-width="${2*k}"`)+text(x+57,y+155,p.name,33,c.theme.blue)+chip(x+70,y+67,p.label??'项目能力',c.theme.red);let s=panel(x,y,w,h,body);if(p.laptop)s+=`<path d="M${x-70} ${y+h+5} H${x+w+70} L${x+w+30} ${y+h+35} H${x-30}Z" fill="#c4cacd"/>`;return p.surface?projectiveSurface(s,f,p.surface):enter(s,f,0,{duration:p.entryDuration??20,dy:p.laptop?330:55,scale:.95})}
export function beatChart(p,f,c){
  const hs=p.values??[22,40,57,74,130,87,58,73,178,91,64,48,154,62,43,37,30,26,24,18];
  const chapters=p.chapters??['穿成太子小舅子','东宫夜谈','初见朱棣','书房对答','一语惊圣上','太子危局','暗中布局','朝堂反转','护住姐夫','圣心大悦'];
  // 蓝词、扫描背景与三柱是独立轨道；柱索引默认仅为章节语义近似。
  const numbers=p.chapterNumbers??chapters.map((_,i)=>i*2+1),wordIndices=p.highlightChapterIndices??[1,5,8],wordAt=p.wordAt??80;
  const peakIndices=p.highlightIndices??[2,10,16],windows=p.highlightWindows??[[79,86],[85,95],[94,104]],peakHeights=p.peakHeights??[340,375,350];
  const scanKeys=p.scanKeys??[[0,-1],[17,0],[35,1],[47,2],[65,3],[80,4],[86,5],[95,6],[101,7],[104,8]],scan=scanKeys.filter(([at])=>f>=at).at(-1)?.[1]??-1;
  let s=panel(190,210,560,570,rect(190,210,560,70,'#f3f6f8','#f3f6f8')+text(218,258,p.documentTitle??'小说原著.txt',28));
  chapters.forEach((name,i)=>{const blue=wordIndices.includes(i)&&f>=wordAt;s+=group(rect(215,298+i*42,510,39,i===scan?'#e9f0ff':'#fff','none',0)+text(235,328+i*42,`第${numbers[i]}章　${name}`,24,blue?c.theme.blue:c.theme.ink),`data-chapter-row="${i}" data-scan="${i===scan}" data-highlight="${blue}"`)});
  s+=panel(810,210,910,570,text(838,260,p.chartTitle??'drama-skills　爽点分析',27));
  hs.forEach((v,i)=>{const j=peakIndices.indexOf(i),win=windows[j],k=j<0?0:ease(ramp(f,win[0],win[1]-win[0])),growth=p.growthKeys?keyed(f,p.growthKeys)*(p.barStart!==undefined||p.barStagger!==undefined?ramp(f,(p.barStart??23)+i*(p.barStagger??1.5),p.barRevealDuration??4):1):p.growthStart!==undefined||p.growthDuration!==undefined?ease(ramp(f,p.growthStart??12,p.growthDuration??65)):keyed(f,[[0,0],[24,0],[37,.2],[47,.28],[60,.38],[77,1]])*ramp(f,(p.barStart??23)+i*(p.barStagger??1.5),p.barRevealDuration??4),base=v*growth*2,h=base+(Math.max(base,peakHeights[j]??base)-base)*k,x=855+i*40;
    s+=group(rect(x,720-base,26,base,'#cfd3d8','none',3),`data-gray-bar="${i}" data-growth="${growth}"`);if(k>0)s+=group(rect(x,720-h,26,h,c.theme.blue,'none',3)+enter(chip(x-22,670-h,p.peakLabel??'爽点',c.theme.red,undefined,18),f,win[0],{duration:win[1]-win[0],scale:.5,cx:x,cy:670-h}),`data-peak="${j}" data-progress="${k}"`);
  });return enter(s,f,0,{duration:p.entryDuration??16,scale:.94});
}
export function scriptBoard(p,f,c){
  const script=p.script??['剧本.md','第1集 书房对答','场1 御书房 夜','张安世 跪地','「臣有一计」','场2 东宫 夜'],prompt=p.prompt??['提示词.txt','shot 01','wide · 御书房','slow push in','warm lantern','shot 02','close-up · 张安世'];
  const scriptAt=p.scriptAt??[0,16,23,30,37,44],scriptDurations=p.scriptTypeDurations??[0,20,18,15,18,15];
  const scriptLines=script.map((line,i)=>{const at=scriptAt[i]??(16+i*7),duration=scriptDurations[i]??18;const n=f<at?0:duration===0?line.length:Math.floor(ramp(f,at,duration)*line.length);return group(text(155,310+i*37.2,line.slice(0,n),24),`data-script-line="${i}" data-character-count="${n}"`)}).join('');
  let left=panel(130,265,355,525,scriptLines),board=panel(530,250,790,545,text(550,295,'分镜',28)),s='';
  for(let i=0;i<6;i++){const x=550+i%3*250,y=330+Math.floor(i/3)*210;board+=rect(x,y,230,185,'#f3f6f7','#d8dce0',8)}
  (p.epAt??[16,49,70]).forEach((at,i)=>{const body=chip(700+i*210,170,p.episodes?.[i]??`✂ EP0${i+1}`,c.theme.blue,undefined,28);s+=p.epMotion?projectiveSurface(body,f-at,{...p.epMotion,origin:[780+i*210,190],visibleFrom:0}):enter(body,f,at,{duration:p.epDuration??16,dy:-35})});
  const at=p.promptAt??[0,24,33,42,51,60,69],visible=prompt.map((line,i)=>i===0&&f>=at[i]?line:f<at[i]?'':line.slice(0,Math.floor(ramp(f,at[i],p.promptTypeDuration??6)*line.length))).filter(Boolean);let right=panel(1370,250,420,545,lines(1395,300,visible,24,'#fff'),c.theme.ink,'#1b2023');
  if(f>=(p.boardAt??126))board+=media(c,p.media??'storyboard-ui',550,330,750,390);
  if(f>=(p.scriptDoneAt??126))left+=group(check(470,275),'data-complete="script"');
  if(f>=(p.boardDoneAt??145))board+=group(check(1300,275),'data-complete="board"');
  if(p.groupMotions)return s+[left,board,right].map((body,i)=>projectiveSurface(body,f,p.groupMotions[i]??{})).join('');
  return enter(left+board+s+right,f,0,{duration:p.entryDuration??20,dy:40});
}
export function editTimeline(p,f,c){
  const track=p.track??{},x=track.x??585,y=track.y??365,w=track.width??1120,h=track.thumbnailHeight??215;
  const phone=cardMedia(c,p.liveMedia??'story-a',150,215,320,590);let s=panel(560,250,1180,500,text(590,295,p.title??'▰ 第1集.mp4',30));
  // 真实源先给空视频/音频槽，再逐张从上方错峰落入；五张并非同时平铺。
  s+=group(rect(x,y-12,w,h+24,'#ecf1f3','none',5)+rect(x,620,w,95,'#eef2f4','none',5),'data-timeline-lanes="true"');
  const thumbs=p.thumbnails??['story-b','story-a','story-b','story-b','story-a'],ats=track.thumbnailAt??p.thumbnailAt??thumbs.map((_,i)=>8+i*18),gap=track.gap??12,tw=track.thumbnailWidth??(w-gap*(thumbs.length-1))/thumbs.length;
  thumbs.forEach((id,i)=>{const at=ats[i]??(8+i*18),k=ease(ramp(f,at,track.dropDuration??14)),opacity=ramp(f,at,track.fadeDuration??3);if(f>=at)s+=group(media(c,id,x+i*(tw+gap),y-(1-k)*(track.dropDistance??145),tw,h,{fit:'cover'}),`data-timeline-thumbnail="${i}" data-drop="${k}" opacity="${opacity}"`)});
  for(let i=0;i<=10;i++)s+=`<path d="M${x+i*w/10} 322v14" stroke="#c9ced2"/>`;
  let wave='';for(let i=0;i<165;i++){const amplitude=keyed(f,track.waveKeys??[[0,0],[12,0],[20,1]]),height=8+40*Math.abs(Math.sin(i*2.1)*Math.cos(i*.37))*amplitude;wave+=`M${x+5+i*(w-10)/164},${667-height}v${height*2} `}
  s+=group(`<path d="${wave}" stroke="#9eb4e8" stroke-width="2"/>`,`opacity="${ramp(f,p.waveAt??0,p.waveDuration??6)}"`);
  const playheadAt=track.playheadAt??p.playheadAt??100,progress=track.playheadKeys?keyed(f,track.playheadKeys):(track.playheadDuration??p.playheadDuration)!==undefined?ramp(f,playheadAt,track.playheadDuration??p.playheadDuration):keyed(f-playheadAt,[[0,0],[12,.06],[20,.15],[25,.2]]),headX=x+progress*w;
  const seconds=keyed(f,track.timeKeys??[[0,0],[100,0],[112,4],[120,10],[125,12]]),timecode=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
  s+=group(text(x+w-4,295,timecode,24,c.theme.ink,'text-anchor="end"'),`data-timeline-time="${timecode}"`);
  if(f>=playheadAt)s+=`<path data-playhead="${progress}" d="M${headX} 310V715" stroke="${c.theme.red}" stroke-width="4"/>`;
  if(f>=(p.completeAt??113))s+=check(1430,795);const dx=p.layoutXKeys?keyed(f,p.layoutXKeys):0;s=group(phone,`transform="translate(${(p.phoneX??150)-150} ${(p.phoneY??215)-215})"`)+group(s,`transform="translate(${(p.timelineX??560)-560} ${(p.timelineY??250)-250})"`);return group(enter(s,f,0,{duration:p.entryDuration??16,dy:35}),`data-edit-layout-x="${dx}" transform="translate(${dx} 0)"`);
}
export function approvalQueue(p,f,c){
  const a=p.absoluteFrame??f,stepAt=p.stepAt??[756,816,850],reviewAt=p.reviewAt??940,selectAt=p.selectAt??[984,1000,1018],seenAt=p.seenAt??[996,1012,1030],confirmAt=p.confirmAt??1040;
  const allSeen=seenAt.every(at=>a>=at),confirmed=a>=confirmAt&&allSeen,outputAt=p.outputAt??1068,step=confirmed&&a>=outputAt?4:stepAt.filter(at=>a>=at).length;
  let s='';for(let i=0;i<5;i++){const x=230+i*355;if(i<4)s+=`<path d="M${x} 220H${x+355}" stroke="${i<step-1?c.theme.green:'#d3d7db'}" stroke-width="7"/>`;s+=group(check(x,220,i<step),`data-approval-step="${i}" data-done="${i<step}"`)+text(x,275,(p.steps??['剧本','分镜','提示词','出图','出视频'])[i],27,c.theme.ink,'text-anchor="middle"')}
  if(a>=(p.pauseAt??840)&&!confirmed)s+=group(rect(1120,170,18,125,c.theme.red,'none',6)+[0,1,2].map(i=>rect(1123,190+i*34,12,15,'#fff','none',0)).join(''),'data-approval-pause="true"');if(step===4)s+=chip(1260,300,p.afterConfirmLabel??'确认后才计算',c.theme.blue);
  const review=a>=reviewAt;let queue=panel(480,370,990,400,text(515,425,review?'Ⅱ 生成前请你确认':'⌛ 待生成队列',35),review?'#d1aa60':'#dfe3e6');
  (p.rows??['镜头 01 御书房 全景','镜头 02 张安世 特写','镜头 03 朱棣 近景']).forEach((row,i)=>{const selected=review&&a>=selectAt[i],seen=review&&a>=seenAt[i];queue+=group(rect(520,458+i*62,905,51,'#f3f6f7',selected?c.theme.blue:'none',4)+text(560,495+i*62,row,27)+(seen?text(1310,495+i*62,'已看 ✓',24,c.theme.green):''),`data-review-row="${i}" data-selected="${selected}" data-seen="${seen}"`)});
  queue+=chip(1070,695,p.reviseLabel??'再改改','#fff',c.theme.ink,26)+group(chip(1265,695,confirmed?'✓ 已确认':'确认生成',confirmed?c.theme.green:c.theme.blue,'#fff',26),`data-confirmed="${confirmed}"`);
  if(confirmed&&p.confirmationEdge){const edge=p.confirmationEdge;queue+=rect(476,366,998,408,'none',edge.color??'#ddbc65',15,`stroke-width="${edge.width??3}"`);if(edge.spark!==false)queue+=`<path d="M1325 770l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="${edge.color??'#ddbc65'}"/>`;}
  s+=p.queueMotion?projectiveSurface(group(queue,'data-queue-card="true"'),a-(p.queueAt??756),{...p.queueMotion,visibleFrom:0}):enter(group(queue,'data-queue-card="true"'),a,p.queueAt??756,{duration:p.queueDuration??0,dy:p.queueDy??0});
  return enter(s,f,0,{duration:p.entryDuration??16,dy:35});
}
export function directorTable(p,f,c){
  const focus=f>=(p.rowFocusAt??76);let body='';
  if(p.media){body+=media(c,p.media,235,225,1450,525);if(focus&&p.rowMedia)body+=media(c,p.rowMedia,235,590,1450,65);}
  else {const names=p.items??[],descriptions=p.descriptions??[];body+=text(235,220,p.title??'Director style overlays',30);names.forEach((name,i)=>{const y=240+i*(p.rowHeight??44);body+=rect(235,y,1450,42,'#fafbfc','#e6e9eb',0)+text(260,y+30,String(i+1).padStart(2,'0')+'　'+name,23)+text(810,y+30,descriptions[i]??'',20,'#5d646b')});}
  let s=panel(200,180,1520,650,body);const y=focus?580:220,h=focus?85:525;
  // 使用分块遮罩留下真实源亮区，不能用白矩形把源文字盖掉后另造英文。
  const focusGain=p.focusGainKeys?keyed(f,p.focusGainKeys):1,maskOpacity=.23*focusGain;
  s+=group(rect(200,180,1520,Math.max(0,y-180),'#000','none',0)+rect(200,y+h,1520,Math.max(0,830-y-h),'#000','none',0)+rect(200,y,30,h,'#000','none',0)+rect(1685,y,35,h,'#000','none',0),`data-focus-mask="${focusGain}" opacity="${maskOpacity}"`);
  if(f>=(p.focusFrameAt??0)&&f<(p.focusFrameUntil??Infinity))s+=rect(230,y,1455,h,'none',c.theme.red,2);
  if(f>=(p.focusLabelAt??0)&&f<(p.focusLabelUntil??Infinity))s+=chip(250,focus?y-55:y+h+10,focus?(p.rowLabel??'都市孤独 霓虹 碎片记忆'):(p.label??(p.media?'20 位导演风格任选':p.items?.length?`${p.items.length} 位导演风格`:'导演风格')),c.theme.red);
  return group(p.motion?projectiveSurface(s,f,p.motion):enter(s,f,0,{duration:p.entryDuration??12,dy:35}),`data-partial-source="${!!p.partialSource}" data-focus="${focus?'row09':'top'}"`);
}
export function flipPair(p,f,c){
  const leftStart=p.leftFlipStart??p.flipStart??68,leftDuration=p.leftFlipDuration??p.flipDuration??18,rightStart=p.rightFlipStart??86,rightDuration=p.rightFlipDuration??12;
  const lk=clamp((f-leftStart)/leftDuration),rk=clamp((f-rightStart)/rightDuration),leftAfter=lk>.5,rightAfter=rk>.5;
  const left=cardMedia(c,leftAfter?(p.afterMedia??'corridor-neon'):(p.beforeMedia??'corridor-plain'),170,310,760,470,(p.leftLabel??'分镜 · 镜头03')+(leftAfter?' · '+(p.styleLabel??'王家卫'):''),leftAfter);
  const before=p.beforeLines??['· 走廊','· 中景','· 固定机位','· 自然光'],after=p.afterLines??['· 手持','· 霓虹','· 都市孤独','· 碎片记忆','· 旁白'],lineAt=p.afterLineAt??[96,98,104,110,116];
  const rightLines=rightAfter?after.filter((_,i)=>f>=lineAt[i]):before;
  const right=panel(1010,310,740,470,lines(1040,350,[(p.rightLabel??'提示词 · 镜头03')+(rightAfter?' · '+(p.styleLabel??'王家卫'):''),...rightLines],28,rightAfter?'#8aa9ff':'#e9edf1'),rightAfter?c.theme.blue:'#1b2023','#1b2023');
  const face=(body,k,cx,name,after)=>{
    if(p.projectiveFlip){
      // 源1424左侧近、右侧远；翻后近远关系反转。不能用相反Y符号。
      const angle=k*Math.PI,rawRy=k*180-(after?180:0),limit=90-(p.flipEdgeDegrees??.45),ry=Math.sign(rawRy)*Math.min(Math.abs(rawRy),limit);
      const x=name==='left'?170:1010,w=name==='left'?760:740;
      // 翻后描边属于卡面本身，和媒体/阴影一起投影；90°保留有限实体薄边。
      const edge=after?rect(x,310,w,470,'none',c.theme.blue,12,`data-flip-selected-edge="${name}" stroke-width="${p.flipEdgeWidth??4.5}"`):'';
      const shot=projectiveSurface(body+edge,0,{origin:[cx,545],perspective:p.flipPerspective??1600,keys:[[0,{ry,rz:(p.flipRoll??-.7)*Math.sin(angle)}]]});
      return group(shot,`data-flip="${name}" data-after="${after}" data-flip-angle="${ry}" data-flip-finite-edge="${Math.abs(rawRy)>limit}"`);
    }
    const sx=Math.max(.006,Math.abs(Math.cos(k*Math.PI))),skew=(p.skewDegrees??5)*Math.sin(k*Math.PI)*(after?-1:1);
    return group(body,`data-flip="${name}" data-after="${after}" transform="translate(${cx} 0) scale(${sx} 1) skewY(${skew}) translate(${-cx} 0)"`);
  };
  return chip(800,160,p.title??'王家卫风格','#111619')+face(left,lk,550,'left',leftAfter)+face(right,rk,1380,'right',rightAfter);
}
export function cameraLayers(p,f,c){
  const a=p.absoluteFrame??f,neonAt=p.neonAt??1604,base=p.beforeMedia??'corridor-plain',neon=p.afterMedia??'corridor-neon',id=a>=neonAt?neon:base;
  let s=cardMedia(c,id,210,190,1120,680),labels=p.labels??['狭窄走廊','手持','霓虹','框中框','抽格','独白'],at=p.parameterAt??[1520,1560,1604,1645,1740,1775];
  s+=panel(1390,190,360,680,text(1415,245,'镜头 03 参数',30));labels.forEach((v,i)=>{const on=a>=at[i];s+=text(1415,315+i*78,['场景','机位','光','构图','剪辑','声音'][i],22,'#abb1b6')+text(1510,315+i*78,on?v:'—',26)+(on?check(1710,306+i*78):'')});
  if(a>=(p.recAt??1552))s+=`<path d="M230 265V215H290 M1250 215H1310V265 M230 795V845H290 M1250 845H1310V795" stroke="#fff" stroke-width="6" fill="none"/>`+text(250,285,'● REC',24,'#fff');
  const nestAt=p.nestAt??1645;if(a>=nestAt){const k=ease(ramp(a,nestAt,p.nestDuration??24)),x=216+(470-216)*k,y=196+(280-196)*k,w=1108+(600-1108)*k,h=668+(480-668)*k;
    s+=group(rect(x,y,w,h,'#242221','#242221',0)+media(c,p.innerMedia??neon,x+24,y+24,w-48,h-48,{fit:'cover'}),`data-nested-case="1" opacity="${k}"`);
  }
  if(a>=(p.stripAt??1775)){const thumbs=p.thumbnails??Array(7).fill(neon),selected=p.thumbnailSelected??[2,5],w=1080/thumbs.length;s+=group(rect(235,800,1080,76,'#111','#111',0)+thumbs.map((key,i)=>media(c,key,241+i*w,806,w-12,64,{fit:'cover'})+(selected.includes(i)?rect(241+i*w,806,w-12,64,'none',c.theme.red,2,'stroke-width="3"'):'')).join(''),'data-thumbnail-strip="true"');}
  if(a>=(p.voiceAt??1775))s+=text(760,790,p.voiceText??'那',27,'#fff','text-anchor="middle"');return enter(s,f,0,{duration:p.entryDuration??14});
}
export function splitReveal(p,f,c){
  const a=p.absoluteFrame??f,k=ramp(a,p.revealAt??1832,p.revealDuration??27);let left=cardMedia(c,p.left??'corridor-neon',210,280,745,460);
  if(p.leftNested!==false)left+=group(rect(385,345,395,310,'#242221','#242221',0)+media(c,p.leftInner??p.left??'corridor-neon',403,363,359,274,{fit:'cover'}),'data-left-nested="true"');
  let right=media(c,p.right??'corridor-cold',0,0,745,460,{fit:'cover'});if(p.grid!==false)right+=`<path d="M248.33 0V460M496.67 0V460M0 153.33H745M0 306.67H745" fill="none" stroke="#e5eff2" stroke-opacity=".55" stroke-width="2"/>`;
  if(p.leftSurface)left=projectiveSurface(left,f,p.leftSurface);let s=text(220,235,p.labels?.[0]??'王家卫版',34)+left+`<svg x="1010" y="280" width="${745*k}" height="460" overflow="hidden"><g>${right}</g></svg>`;if(k>0)s+=text(1020,235,p.labels?.[1]??'芬奇版',34);
  for(let i=0;i<3;i++){s+=chip(240+i*190,775,(p.leftTags??['霓虹','手持','框中框'])[i],'#fff',c.theme.ink);if(a>(p.tagAt??[1858,1866,1873])[i])s+=chip(1030+i*220,775,(p.rightTags??['青绿琥珀','稳定机位','冷静对称'])[i],'#17675e')}return s;
}
export function portraitSelection(p,f,c){
  const n=p.names.length,w=n===3?390:330,gap=38,start=(1920-(w+gap)*n+gap)/2,first=p.firstSelectAt??(n===4?35:20),at=p.selectionAt??(p.interval!==undefined?p.names.map((_,i)=>first+i*p.interval):n===4?[35,65,110,165]:[20,57,100]);
  const active=at.filter(t=>f>=t).length-1;let s='';p.names.forEach((name,i)=>{const x=start+i*(w+gap),on=i===active,d=p.selectionDuration??7,lift=(p.selectionLift??14)*ease(ramp(f,at[i],d))*(at[i+1]===undefined?1:1-ease(ramp(f,at[i+1],d))),y=265-lift;const card=panel(x,y,w,550,media(c,p.images?.[i]??name,x+6,y+6,w-12,507,{fit:'cover'})+text(x+12,y+537,name,22,on?c.theme.ink:'#8b939a',on?'font-weight="700"':''),on?c.theme.blue:'#dfe3e6');s+=group(p.entrySurfaces?.[i]?projectiveSurface(card+(on?rect(x,y,w,550,'none',c.theme.blue,12,'stroke-width="3"'):''),f,p.entrySurfaces[i]):enter(card,f,i*(p.entryStagger??7),{duration:p.entryDuration??20,dy:70}),`data-portrait="${i}" data-selected="${on}"`)});return s;
}
export function commandApply(p,f,c){let s=panel(300,170,1320,95,typewriter({x:960,y:235,content:p.command??'用斯科塞斯的风格',size:34,duration:65},f,c),c.theme.blue);s+=cardMedia(c,p.media??'city-shot',310,340,700,470,'分镜 · 镜头07');for(let i=0;i<4;i++){const ok=f>=35+i*22;s+=panel(1080,335+i*120,530,93,text(1103,393+i*120,['运镜','色调','剪辑','声音'][i],25,'#8b939a')+text(1220,393+i*120,ok?(p.values??['跟拍长镜头','都市夜色','快节奏','旁白'])[i]:'待定',29)+(ok?check(1572,381+i*120):''))}if(f>95)s+=group(chip(810,760,'已套用',c.theme.green), 'transform="rotate(-9 870 785)"');return s}
