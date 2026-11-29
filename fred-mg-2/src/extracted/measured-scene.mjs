import {drawObservedProjectiveImage} from './projective-image.mjs';
import {sourceDigitPlan} from './digits.mjs';

/**
 * 原片测量对象的独立 Canvas 组件。绝对坐标与源帧，不导入旧 renderer/motion。
 * 输入：{scenes:[{id,from,to,objects,motionGroups,stateVariants?}], ...} 或单个 scene。
 * bounds 为原像素 xywh；parent/parentId、z/zIndex 均可。素材只能由 images 独立换入。
 * 数字 alpha 才当作实测 alpha；未知曲线不拟合。相邻实测框的线性连接明确记为估计。
 * 字体使用已许可 Noto / Orbitron 近似，绝不声明认证了源字体。
 */

export const measuredLimitations = Object.freeze([
  'Noto 与 Orbitron 是许可近似；源字体身份、字距和原始字号未认证。',
  '墨迹框用于对齐；字体横纵适配、圆角/未知边色与图形路径均属于重建估计。',
  '默认仅在线性连接两个实测可见边界时插值，未知透明度不统一淡入。',
  '未观察的首显精确帧、弱态亮度和曲线保持未定；首次实测可见前保守隐藏属于重建估计。',
  '网页、软件截图和连续案例是独立输入槽，不会读取 sourceEvidence 或整幅源包装截图；平面图只按输入四角投影，已烘焙透视的原速案例不再叠加投影。',
  '引导页滚动、逐字标题、计数及未测内层状态不会由本组件凭空生成；技术模板不是全片 PASS。',
  'N01及独立绑定sceneId的平面条件拟合仅在useNativeAppearanceEstimates明确开启时逐原生帧应用；候选/未知不插值，不是原工程alpha或曲线恢复。',
]);

const identity = () => [1, 0, 0, 1, 0, 0];
const finite = n => typeof n === 'number' && Number.isFinite(n);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// text是可编辑展示值；verifiedText只在没有text时提供来源校验的回退值。
const textOf = o => String(o.text ?? o.verifiedText ?? '');
const kindOf = o => o.kind === 'shape' ? 'rect' : o.kind;
const parentOf = o => o.parentId ?? o.parent ?? null;
const rgb = a => Array.isArray(a) && a.length >= 3 && a.slice(0, 3).every(finite)
  ? `rgb(${a.slice(0, 3).map(n => Math.round(clamp(n, 0, 255))).join(',')})` : null;

export function measuredBounds(value) {
  const a = Array.isArray(value) ? value : value && [value.x, value.y, value.width ?? value.w, value.height ?? value.h];
  if (!a || a.length !== 4 || !a.every(finite) || a[2] < 0 || a[3] < 0) throw Error('对象 bounds 必须是有效的原像素 xywh');
  return [...a];
}

function multiply(a, b) {
  return [a[0]*b[0]+a[2]*b[1], a[1]*b[0]+a[3]*b[1], a[0]*b[2]+a[2]*b[3],
    a[1]*b[2]+a[3]*b[3], a[0]*b[4]+a[2]*b[5]+a[4], a[1]*b[4]+a[3]*b[5]+a[5]];
}
const boxMatrix = (a, b) => {
  const sx = a[2] ? b[2]/a[2] : 1, sy = a[3] ? b[3]/a[3] : 1;
  return [sx, 0, 0, sy, b[0]-a[0]*sx, b[1]-a[1]*sy];
};
const transformedBox = (b, m) => [b[0]*m[0]+b[1]*m[2]+m[4], b[0]*m[1]+b[1]*m[3]+m[5], b[2]*m[0], b[3]*m[3]];
const union = boxes => {
  const x=Math.min(...boxes.map(b=>b[0])), y=Math.min(...boxes.map(b=>b[1]));
  return [x,y,Math.max(...boxes.map(b=>b[0]+b[2]))-x,Math.max(...boxes.map(b=>b[1]+b[3]))-y];
};

export function normalizeMeasuredConfig(config) {
  const scenes = (config.scenes ?? [config]).map(s => {
    if (!finite(s.from) || !finite(s.to) || s.to <= s.from) throw Error('场景需要有效的 from/to 源帧时窗');
    const seen = new Set();
    const objects = (s.objects ?? []).map((o,i) => {
      if (!o.id || seen.has(o.id)) throw Error('对象 id 缺失或重复：'+o.id);
      seen.add(o.id);
      if (!['group','rect','text','media','line'].includes(kindOf(o))) throw Error('不支持对象种类：'+o.kind);
      return {...o,kind:kindOf(o),bounds:measuredBounds(o.bounds),parentId:parentOf(o),zIndex:o.zIndex ?? o.z ?? 0,role:o.source_role??o.role??o.style?.role,_order:i,style:{...(o.style??{})}};
    });
    const byId = new Map(objects.map(o=>[o.id,o]));
    for (const o of objects) {
      const path = new Set([o.id]); let p=o.parentId;
      while (p) {
        if (!byId.has(p)) throw Error('父对象不存在：'+p);
        if (path.has(p)) throw Error('父子分组循环：'+o.id);
        path.add(p); p=byId.get(p).parentId;
      }
    }
    for (const g of s.motionGroups??[]) for (const id of g.objectIds??[]) if (!byId.has(id)) throw Error('动作对象不存在：'+id);
    return {...s,objects,motionGroups:s.motionGroups??[]};
  }).sort((a,b)=>a.from-b.from);
  return {...config,scenes,width:config.width??config.source?.width??config.coordinateSpace?.width??1080,
    height:config.height??config.source?.height??config.coordinateSpace?.height??1920,
    fps:config.fps??config.source?.fps??config.coordinateSpace?.fps??30};
}

function certainty(a, options) {
  // 明确是候选的布尔值不能自动升级为来源事实。
  return options.allowCandidateVisibility || !/候选|未知/.test(a.visibleDecision??'');
}
function anchorAction(group, frame, options, estimates) {
  const anchors=(group.anchors??[]).filter(a=>finite(a.frame)).slice().sort((a,b)=>a.frame-b.frame);
  if (!anchors.length) return {};
  const prior=anchors.filter(a=>a.frame<=frame), first=anchors[0];
  const known=anchors.filter(a=>typeof a.visible==='boolean' && certainty(a,options));
  const lastKnown=known.filter(a=>a.frame<=frame).at(-1);
  let visible=lastKnown?.visible;
  if (visible===undefined && known.length && frame<known[0].frame) {
    visible=false;
    estimates.add('首次实测可见/缺席锚点之前保守隐藏；首显精确帧未恢复');
  }
  const a=prior.at(-1);
  let bounds;
  const measured=anchors.filter(q=>Array.isArray(q.bounds) && q.bounds.length===4 && q.bounds.every(finite) && q.visible!==false);
  const left=measured.filter(q=>q.frame<=frame).at(-1), right=measured.find(q=>q.frame>frame);
  const hold=group.interpolation==='hold'||/不插值|阶跃|step|逐段增高/.test(group.precision??'');
  if (left) {
    bounds=[...left.bounds];
    if (right && !hold && options.interpolateMeasuredBounds!==false && visible!==false &&
        !anchors.some(q=>q.frame>left.frame && q.frame<right.frame && q.visible===false && certainty(q,options))) {
      const t=clamp((frame-left.frame)/(right.frame-left.frame),0,1);
      bounds=bounds.map((v,i)=>v+(right.bounds[i]-v)*t);
      if (bounds.some((v,i)=>v!==left.bounds[i])) estimates.add('相邻实际边界的线性连接是重建估计，未认证源缓动曲线');
    }
  } else if(measured.length && options.holdFirstMeasuredBounds!==false){bounds=[...measured[0].bounds];estimates.add('首个边界锚点前保持首个实测框属于重建估计，不是此前逐帧测量');}
  // 只用真实锚点给出的前缀；禁止依照完整字符串推造未观察的字符。
  const typed = prior.filter(q=>Object.hasOwn(q,'observedText')||Object.hasOwn(q,'text')).at(-1);
  const opacity=prior.filter(q=>finite(q.opacity)&&q.opacityIsProxy!==true&&!/proxy|亮度代理|brightness.proxy/.test(String(q.opacityKind??q.opacityMeasurement??''))).at(-1)?.opacity;
  const objectStates={};
  for(const q of prior)for(const [id,patch] of Object.entries(q.objectStates??{}))objectStates[id]={...objectStates[id],...patch,style:{...(objectStates[id]?.style??{}),...(patch.style??{})}};
  return {visible,bounds,opacity:finite(opacity)?clamp(opacity,0,1):undefined,
    text:typed ? typed.observedText??typed.text??'' : undefined,
    state:a?.observedState ?? a?.state, objectStates,
    sendState:a?.sendState,quad:prior.filter(q=>Array.isArray(q.quad??q.polygon)).at(-1)?.quad??prior.filter(q=>Array.isArray(q.polygon)).at(-1)?.polygon,
    activeOutlineBounds:a?.activeOutlineBounds,
    layoutOnly:/逐段增高|纸卡|height_extend|容器扩/.test((group.precision??'')+' '+(group.method??'')),
    unknownOpacity:anchors.some(q=>q.opacity===null || q.opacity==='unknown'),unknownVisibility:known.length===0,beforeFirst:frame<first.frame};
}

function stateClass(state) {
  const t=String(state??'');
  if (/缺席|absent|hidden/.test(t)) return 'hidden';
  if (/弱|weak|dim/.test(t)) return 'weak';
  if (/强|亮|bright|strong|highlight/.test(t)) return 'bright';
  return t;
}

/** 只接受拟合文件的明确结果字段；绝不读取 candidateOnly 作为回退。 */
export function appearanceEstimateAcceptance(row) {
  if(!row || !finite(row.frame))return {accepted:false,reason:'invalid-native-frame'};
  const status=String(row.status??'');
  const acceptedStatus=['estimated_under_stated_model','near_absence_under_model','estimated_under_scale_model'].includes(status)||status.startsWith('实帧确认缺席');
  if(!acceptedStatus)return {accepted:false,reason:'unknown-or-rejected-model-row'};
  if(!finite(row.alphaEstimate)||row.alphaEstimate<0||row.alphaEstimate>1.05)return {accepted:false,reason:'no-accepted-alphaEstimate'};
  return {accepted:true,reason:'accepted-conditional-reconstruction-estimate'};
}

/** 源轮廓只绑定实际绘制原文；改字、前缀或状态不匹配不能继续画旧字。 */
export function sourceTextOutline(registry,id,text) {
  const shape=(registry?.outlines??registry??{})[id];
  return shape&&shape.reviewStatus==='selected-after-source-outline-contact'&&shape.text===text&&shape.width>0&&shape.height>0&&
    shape.containsBackground===false&&shape.containsParentCard===false&&Array.isArray(shape.contours)&&shape.contours.length&&
    shape.contours.every(loop=>Array.isArray(loop)&&loop.length>=3&&loop.every(p=>Array.isArray(p)&&p.length===2&&p.every(finite)&&p[0]>=0&&p[0]<=shape.width&&p[1]>=0&&p[1]<=shape.height))?shape:null;
}

/** 未知渐隐不能拿已合成fillRGB当不透明平涂；估计独立保留。 */
export function observedGradientStops(object, estimates={}) {
  const raw=object.style?.alphaStops;
  const entry=Array.isArray(raw)?{alphaStops:raw,source:'explicit-object-stops'}:estimates.sourceGradients?.[object.id];
  if(!entry||!Array.isArray(entry.alphaStops)||entry.alphaStops.length<2)return null;
  if(!entry.alphaStops.every(p=>Array.isArray(p)&&p.length===2&&p.every(finite)&&p[1]>=0&&p[1]<=1))return null;
  return entry;
}

/** 已烧录强调不得重复画；未知alpha也不得用合成后颜色涂成实块。 */
export function sourceAnnotationDecision(object,estimates={},policy={},media={}){
 if(media.annotationsBaked===true)return{status:'baked-media-no-double-overlay'};
 if(policy.rebuildSourceAnnotations!==true)return{status:'needs-explicit-reconstruction'};
 const e=estimates.sourceAnnotations?.[object.id];
 if(!e||e.compositeOperationEstimate!=='multiply'||!Array.isArray(e.fillRGBEstimate)||e.fillRGBEstimate.length!==3||!e.fillRGBEstimate.every(v=>finite(v)&&v>=0&&v<=255))return{status:'unknown-blend-estimate'};
 return{status:'ready',...e};
}

function applyAppearanceEstimates(scene,frame,states,options,estimates,unresolved) {
  const usage=[];
  for(const group of scene.reconstructionEstimateGroups??[]) {
    const row=(group.rows??[]).find(r=>r.frame===frame);
    if(!row)continue; // 不持有上个估计，也不在两个估计之间补曲线。
    const note={groupId:group.id,frame,kind:group.kind,sourceAlphaRecovered:false};
    if(options.useNativeAppearanceEstimates!==true){usage.push({...note,applied:false,reason:'explicit-policy-disabled'});continue;}
    const scopedPlane=group.kind==='accepted-source-plane-appearance-fit'&&group.scope?.sceneId===scene.id;
    if(!['N01-gateway','N01-routing'].includes(scene.id)&&!scopedPlane){usage.push({...note,applied:false,reason:'scene-outside-measured-N01-scope'});continue;}
    const acceptance=appearanceEstimateAcceptance(row);
    const manual=!acceptance.accepted&&options.useObservedWeakFallbacks===true?(group.weakVisibleFallbacks??[]).find(r=>r.frame===frame&&r.observedVisible===true&&finite(r.alphaChoice)&&r.alphaChoice>0&&r.alphaChoice<=1):null;
    if(!acceptance.accepted&&!manual){usage.push({...note,applied:false,reason:acceptance.reason,unknownReasons:row.unknownReasons??[]});unresolved.add('条件模型未接受此原生帧；未用candidateOnly/亮度代理：'+group.id+'@'+frame);continue;}
    const alpha=manual?manual.alphaChoice:row.alphaEstimate;
    const members=new Set((group.objectIds??[]).filter(id=>states.has(id)));
    const roots=[...members].filter(id=>!members.has(states.get(id).parentId));
    if(!roots.length){usage.push({...note,applied:false,reason:'no-matching-source-objects'});continue;}
    // 拟合R是该组的真实稳定外观；隐私R仍是灰态原字段，不能借此提前绿态/MASKED。
    const cache=options._appearanceReferenceCache??new Map(),cacheKey=scene.id+':'+group.referenceFrame;
    if(!cache.has(cacheKey))cache.set(cacheKey,resolveMeasuredScene(scene,group.referenceFrame,{...options,useNativeAppearanceEstimates:false}));
    const reference=new Map(cache.get(cacheKey).objects.map(o=>[o.id,o]));
    const affected=new Set(roots);let count=-1;
    while(count!==affected.size){count=affected.size;for(const o of states.values())if(affected.has(o.parentId))affected.add(o.id);}
    for(const id of affected){const o=states.get(id),r=reference.get(id);if(!r)continue;
      o.text=r.text;o.style={...r.style};o.visible=r.visible;o.opacity=1;o.ownState=r.ownState;o.bounds=[...(r.worldBounds??r.bounds)];
      // 参考帧已经解析过父级；从世界坐标统一重建，不能把nested pill再变换一次。
      o.boundsAreSourceObserved=false;o.boundsAreWorldResolved=true;
    }
    const stable=measuredBounds(group.referenceBounds??union(roots.map(id=>states.get(id).baseBounds)));
    const offset=Array.isArray(row.offsetEstimateXY)&&row.offsetEstimateXY.length===2&&row.offsetEstimateXY.every(finite)?row.offsetEstimateXY:null;
    let fitted=null;
    if(manual&&Array.isArray(manual.observedBoundsXYWH))fitted=measuredBounds(manual.observedBoundsXYWH);
    else if(group.kind==='accepted-source-pixel-scale-fit'&&finite(row.scaleEstimate)&&Array.isArray(row.fittedBoundsXYWH))fitted=measuredBounds(row.fittedBoundsXYWH);
    else if(offset)fitted=[stable[0]+offset[0],stable[1]+offset[1],stable[2],stable[3]];
    const matrix=fitted?boxMatrix(stable,fitted):identity();
    for(const id of affected)states.get(id).bounds=transformedBox(states.get(id).bounds,matrix);
    for(const id of roots){const o=states.get(id);o.opacity=clamp(alpha,0,1);o.visible=alpha>0;o._visibilityEstablished=true;
      o.reconstructionAppearanceEstimate={...note,alphaEstimate:alpha,manualWeakChoice:!!manual,offsetEstimateXY:offset,scaleEstimate:row.scaleEstimate??null,sourceFrameSHA256:row.sourceFrameSHA256};
    }
    estimates.add('明确opt-in的源条件像素拟合；alpha/y/scale是reconstruction estimate，原source opacity:null未修改');
    if(manual)estimates.add('实际已见但拟合拒绝的逐帧弱态alpha为明确人工重建选择，不是源alpha/拟合接受值：'+group.id+'@'+frame);
    usage.push({...note,applied:true,reason:manual?'manual-observed-weak-state-not-source-alpha':acceptance.reason,alphaApplied:true,alphaEstimate:alpha,alphaClamped:alpha>1,manualWeakAlphaApplied:!!manual,observedBoundsApplied:!!manual&&!!fitted,
      offsetApplied:!manual&&!!offset,scaleApplied:!manual&&group.kind==='accepted-source-pixel-scale-fit'&&!!fitted,
      offsetUnusedReason:offset?null:'low-alpha-or-nonidentifiable-offset-kept-unknown',candidateOnlyUsed:false});
  }
  return usage;
}

function applyNativeLeadSamples(scene,frame,states,unresolved) {
  const usage=[];
  for(const group of scene.motionGroups??[]){
    const role=group.role;if(!['number','title','monthlyCount'].includes(role))continue;
    const prior=(group.anchors??[]).filter(a=>a.frame<=frame).sort((a,b)=>a.frame-b.frame),latest=prior.at(-1);
    if(!latest)continue;
    const textObjects=(group.objectIds??[]).map(id=>states.get(id)).filter(o=>o?.kind==='text').sort((a,b)=>a.baseBounds[0]-b.baseBounds[0]);
    const note={groupId:group.id,role,sampleFrame:latest.frame,sourceFrame:frame,holdingSample:latest.frame!==frame,interpolation:'step-observed-only'};
    if(role==='monthlyCount'){
      const known=prior.filter(a=>Number.isSafeInteger(a.actualCount)&&a.visible!==false).at(-1);
      for(const o of textObjects){
        if(!known){o.text='';o.visible=false;o.leadNative={...note,displayCount:null,observedActualCount:latest.actualCount??null};continue;}
        const reference=o.referenceText,formatted=String(known.actualCount).replace(/\B(?=(\d{3})+(?!\d))/g,',');
        o.text=typeof known.observedText==='string'?known.observedText.replace(/^[★*\s]+(?=[+\-\d])/,''):reference.replace(/[+\-]?[\d,]+/, (reference.includes('+')?'+':'')+formatted);
        o.textMode='native-count-step';o.leadNative={...note,rawObservedText:known.observedText??null,adjacentStarIsSeparateObject:true,displayCount:known.actualCount,observedActualCount:latest.actualCount??null,valueFromFrame:known.frame,unknown:Number.isSafeInteger(latest.actualCount)===false};
      }
      if(!Number.isSafeInteger(latest.actualCount))unresolved.add('月增数字本锚点未知；仅保持此前实际数值，未补终值/ease：'+group.id+'@'+latest.frame);
      usage.push({...note,displayCount:known?.actualCount??null,valueFromFrame:known?.frame??null,unknown:!Number.isSafeInteger(latest.actualCount)});
    }else if(role==='number'){
      const known=prior.filter(a=>typeof a.observedText==='string'&&a.visible!==false).at(-1);
      for(const o of textObjects){o.text=known?.observedText??'';if(!known)o.visible=false;o.leadNative={...note,textFromFrame:known?.frame??null,unknown:typeof latest.observedText!=='string'};}
      usage.push({...note,textFromFrame:known?.frame??null,unknown:typeof latest.observedText!=='string'});
    }else{
      const reference=textObjects.map(o=>o.referenceText).join(' '),prefix=typeof latest.observedPrefix==='string'?latest.observedPrefix:null;
      const prefixAccepted=prefix!==null;
      if(prefixAccepted&&!reference.startsWith(prefix))unresolved.add('已观测前缀与稳定参考串字面不同，按实际记录原样显示，未静默纠正：'+group.id+'@'+latest.frame);
      const edge=prior.filter(a=>finite(a.revealRightEdge)).at(-1),right=edge?.revealRightEdge;
      let offset=0;
      for(const o of textObjects){
        if(prefixAccepted){o.text=prefix.slice(offset,offset+o.referenceText.length);o.textMode='native-observed-prefix';o.textDisclosure='observed-native-prefix';}
        else if(finite(right)){o.text='';o.renderText=o.referenceText;o.textMode='native-observed-prefix';o.textDisclosure='reference-glyphs-clipped-to-observed-ink-edge-prefix-unknown';}
        else{o.text='';o.visible=false;o.textDisclosure='unknown-prefix-and-edge-not-invented';}
        if(finite(right))o.leadRevealRightEdge=right;
        o.leadNative={...note,observedPrefix:prefixAccepted?prefix:null,revealRightEdge:right??null,edgeFromFrame:edge?.frame??null,unknown:!prefixAccepted};
        offset+=o.referenceText.length+1;
      }
      if(!prefixAccepted)unresolved.add('标题字符序列未核实；只用实际白墨迹前缘clip或省略，未平均切字：'+group.id+'@'+latest.frame);
      usage.push({...note,observedPrefix:prefixAccepted?prefix:null,revealRightEdge:right??null,edgeFromFrame:edge?.frame??null,unknown:!prefixAccepted});
    }
  }
  return usage;
}

/** 纯状态解析可在 Node 中单测；不会读任何图片路径。 */
export function resolveMeasuredScene(scene, sourceFrame, options={}) {
  const frame=Math.floor(sourceFrame), estimates=new Set(), unresolved=new Set();
  const states=new Map(scene.objects.map(o=>[o.id,{...o,bounds:[...o.bounds],baseBounds:[...o.bounds],text:textOf(o),referenceText:textOf(o),
    visible:true,opacity:1,state:null,ownState:null,ancestorMatrix:identity()}]));
  const behaviorGroups=scene.objects.flatMap(o=>{
    const n=o.observedBehaviorNote;if(!n?.anchors?.length)return [];
    const appearance=/sent_comment_appearance/.test(n.type??'');
    const anchors=appearance?[{frame:scene.from,visible:false},...n.anchors.map(a=>({...a,visible:true}))]:n.anchors.filter(a=>a.bounds || typeof a.visible==='boolean');
    // 仅取已测几何/显式可见性，不从“向上/逐字”等文字描述发明数值。
    return anchors.length?[{objectIds:[o.id],anchors,method:n.type,precision:n.precision,interpolation:'hold'}]:[];
  });
  for (const group of [...(scene.motionGroups??[]),...behaviorGroups]) {
    const members=new Set(group.objectIds??[]);
    const roots=[...members].filter(id=>!members.has(states.get(id).parentId));
    if (!roots.length) continue;
    const action=anchorAction(group,frame,options,estimates);
    const base=union(roots.map(id=>states.get(id).baseBounds));
    const m=action.bounds?boxMatrix(base,action.bounds):identity();
    for (const id of roots) {
      const o=states.get(id);
      if (typeof action.visible==='boolean') {o.visible=action.visible;o._visibilityEstablished=true;}
      else if(action.unknownVisibility&&!o._visibilityEstablished&&!o.parentId){o.visible=false;unresolved.add('仅有未知可见性锚点的根组未自动显示未来终态：'+o.id);}
      if (action.bounds) {o.bounds=transformedBox(o.baseBounds,m);o.boundsAreSourceObserved=true;}
      if (finite(action.opacity)) o.opacity=action.opacity;
      if (action.text!==undefined && o.kind==='text') {o.text=String(action.text);if(o.referenceText.startsWith(o.text))o.textMode='native-prefix';}
      if (action.state!==undefined) o.ownState=stateClass(action.state);
      if(action.sendState!==undefined && /send.button|send_button/.test(o.id+' '+(o.role??''))){o.visible=true;o.ownState=stateClass(action.sendState);}
      if(action.quad)o.quad=action.quad.map(p=>[...p]);
      if(action.activeOutlineBounds)o.activeOutlineBounds=[...action.activeOutlineBounds];
      if(action.layoutOnly)o.layoutOnly=true;
    }
    if (action.objectStates) for (const [id,patch] of Object.entries(action.objectStates)) {
      const o=states.get(id);if(!o)continue;
      if(patch.bounds){o.bounds=measuredBounds(patch.bounds);o.boundsAreSourceObserved=true;}
      if(patch.text!==undefined)o.text=String(patch.text);
      if(typeof patch.visible==='boolean')o.visible=patch.visible;
      if(finite(patch.opacity))o.opacity=clamp(patch.opacity,0,1);
      if(patch.style)o.style={...o.style,...patch.style};
    }
    if (action.unknownOpacity) unresolved.add('锚点 alpha 未测：'+(group.id??roots.join(',')));
  }
  const nativeLeadUsage=applyNativeLeadSamples(scene,frame,states,unresolved);
  // 后插入行的数据适配：优先通用 objectStates；兼容已测终端 clearBounds。
  const variant=(scene.stateVariants??[]).filter(v=>v.frame<=frame).sort((a,b)=>a.frame-b.frame).at(-1);
  if (variant) {
    for (const [id,patch] of Object.entries(variant.objectStates??{})) {
      const o=states.get(id);if(!o)continue;
      if(patch.bounds)o.bounds=measuredBounds(patch.bounds);
      if(patch.text!==undefined)o.text=String(patch.text);
      if(typeof patch.visible==='boolean')o.visible=patch.visible;
    }
    if (variant.clearBounds) {
      const clear=[...states.values()].find(o=>o.kind==='text' && /^CLEAR\b/.test(textOf(o)));
      if (clear) clear.bounds=measuredBounds(variant.clearBounds);
      estimates.add('终端行重排按实际 stateVariants 锚点阶跃；中间首变帧未恢复');
    }
  }
  const appearanceUsage=applyAppearanceEstimates(scene,frame,states,options,estimates,unresolved);
  const done=new Set();
  function inherit(id) {
    if(done.has(id))return;
    const o=states.get(id),p=states.get(o.parentId);
    if(p) {
      inherit(p.id);
      o.visible=o.visible&&p.visible;
      o.opacity*=p.opacity;
      o.state=o.ownState??p.state;
      const parentMatrix=p.layoutOnly?[1,0,0,1,p.bounds[0]-p.baseBounds[0],p.bounds[1]-p.baseBounds[1]]:boxMatrix(p.baseBounds,p.bounds);
      o.ancestorMatrix=(o.boundsAreSourceObserved||o.boundsAreWorldResolved)?identity():multiply(p.ancestorMatrix,parentMatrix);
      if(p.layoutOnly && o.kind==='rect' && o.baseBounds.every((v,i)=>Math.abs(v-p.baseBounds[i])<3))o.bounds=[o.baseBounds[0],o.baseBounds[1],p.bounds[2],p.bounds[3]];
      if(p.quad && o.kind==='rect' && o.baseBounds.every((v,i)=>Math.abs(v-p.baseBounds[i])<3))o.quad=p.quad;
      if(o.role==='focus-outline') {
        o.visible=o.visible&&Array.isArray(p.activeOutlineBounds);
        if(o.visible){o.bounds=[...p.activeOutlineBounds];o.ancestorMatrix=identity();}
      }
    } else o.state=o.ownState;
    if(o.state==='hidden')o.visible=false;
    o.worldBounds=transformedBox(o.bounds,o.ancestorMatrix);
    done.add(id);
  }
  for(const o of scene.objects)inherit(o.id);
  return {sceneId:scene.id,sourceFrame:frame,objects:[...states.values()].sort((a,b)=>a.zIndex-b.zIndex||a._order-b._order),
    estimates:[...estimates],unresolved:[...unresolved],appearanceUsage,nativeLeadUsage};
}

function color(value,palette) {
  if(Array.isArray(value))return rgb(value);
  if(typeof value!=='string' || !value || value==='unknown')return null;
  return palette[value] ?? (/^(#|rgb|hsl|transparent|white$|black$)/.test(value)?value:null);
}
const DEFAULT_PALETTE=Object.freeze({gold:'rgb(233,181,89)',green:'rgb(132,210,172)',red:'rgb(235,86,66)',
  blue:'rgb(88,170,233)',white:'rgb(249,247,240)',off_white:'rgb(240,235,221)',gray:'rgb(150,145,132)',dark:'rgb(20,18,14)'});

function roundPath(ctx,b,r=0) {
  const [x,y,w,h]=b;r=clamp(Number(r)||0,0,Math.min(w,h)/2);
  ctx.beginPath();
  if(r && ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);
}

function primitiveOf(o) {
  if(o.style.primitive)return o.style.primitive;
  if(/五角星/.test(o.geometry??''))return 'star';
  if(o.kind==='group' && /(?:-|:)check$/.test(o.id))return 'audit-check';
  return null;
}

/**
 * images[id] = ImageBitmap/HTMLImageElement，或 {image, kind:'case'|'independent-webpage'}。
 * 默认是标明用途的素材槽。禁止用 kind:'source-composite' 或 sourcePackaging:true 传入整幅作者包装。
 * config.objectOverrides[id] 可换文案/边界/样式；config.palette 可换显式近似调色。
 */
export function createMeasuredRenderer(canvas, config, images={}) {
  const normalized=normalizeMeasuredConfig(config),ctx=canvas.getContext('2d');
  if(!ctx)throw Error('需要可用的 Canvas 2D context');
  const palette={...DEFAULT_PALETTE,...(config.palette??{})};
  const diagnostics={fontStatus:'licensed-Noto-Orbitron-approximation-not-source-certified',limitations:[...measuredLimitations],mediaSlots:[],projectiveMedia:[],estimates:[],unresolved:[]};
  const slotCanvases=new Map();
  const appearanceReferenceCache=new Map();
  const outlinePaths=new WeakMap();
  function fillContours(shape){
    if(typeof Path2D!=='undefined'){
      if(!outlinePaths.has(shape)){const p=new Path2D();for(const pts of shape.contours){p.moveTo(...pts[0]);for(const q of pts.slice(1))p.lineTo(...q);p.closePath();}outlinePaths.set(shape,p);}
      ctx.fill(outlinePaths.get(shape),'evenodd');
    }else{ctx.beginPath();for(const pts of shape.contours){ctx.moveTo(...pts[0]);for(const p of pts.slice(1))ctx.lineTo(...p);ctx.closePath();}ctx.fill('evenodd');}
  }
  const sourceColor=(o,isText=false)=>color(o.style[isText?'textColor':'fill'],palette)??rgb(o.style[isText?'foregroundPixelMedianRGB':'fillRGB'])??
    rgb(o.style[isText?'sourceInkBrightMedianRGB':'sourcePixelMedianRGB'])??(!isText?rgb(o.style.centerPixelRGB):null);
  const record=(s)=>{if(!diagnostics.estimates.includes(s))diagnostics.estimates.push(s);};
  const fonts={body:config.fonts?.body??'MeasuredNoto',display:config.fonts?.display??'MeasuredOrbitron',mono:config.fonts?.mono??'monospace'};
  for (const s of normalized.scenes) for(const o of s.objects) {
    const patch=config.objectOverrides?.[o.id];if(patch){const oldStyle=o.style;Object.assign(o,patch);o.style={...oldStyle,...(patch.style??{})};if(patch.bounds)o.bounds=measuredBounds(patch.bounds);}
  }
  function paintText(o) {
    const paintedText=o.renderText??o.text;
    if(!paintedText)return;
    const [x,y,w,h]=o.bounds,role=o.role??o.style.role??'';
    const clippedNativeTitle=o.textMode==='native-observed-prefix'&&finite(o.leadRevealRightEdge)&&o.referenceText.startsWith(o.text);
    const outline=sourceTextOutline(config.textOutlines,o.id,paintedText)??(clippedNativeTitle?sourceTextOutline(config.textOutlines,o.id,o.referenceText):null);
    if(outline){
      ctx.save();if(finite(o.leadRevealRightEdge)){ctx.beginPath();ctx.rect(x,y,clamp(o.leadRevealRightEdge-x,0,w),h);ctx.clip();}
      ctx.translate(x,y);ctx.scale(w/outline.width,h/outline.height);ctx.fillStyle=sourceColor(o,true)??palette.white;
      if(typeof Path2D!=='undefined'){
        if(!outlinePaths.has(outline)){const path=new Path2D();for(const pts of outline.contours){path.moveTo(...pts[0]);for(const p of pts.slice(1))path.lineTo(...p);path.closePath();}outlinePaths.set(outline,path);}
        ctx.fill(outlinePaths.get(outline),'evenodd');
      }else{ctx.beginPath();for(const pts of outline.contours){ctx.moveTo(...pts[0]);for(const p of pts.slice(1))ctx.lineTo(...p);ctx.closePath();}ctx.fill('evenodd');}
      ctx.restore();diagnostics.sourceTextOutlinesUsed.push(o.id);return;
    }
    const digits=o.textMode==='native-count-step'?sourceDigitPlan(config.digitAtlas,o.id,paintedText,o.bounds):null;
    if(digits){ctx.save();ctx.fillStyle=sourceColor(o,true)??palette.gold;for(const g of digits.glyphs){ctx.save();ctx.translate(g.x,g.y);ctx.scale(g.scaleX,g.scaleY);fillContours(g.shape);ctx.restore();}ctx.restore();diagnostics.sourceDigitAtlasUsed.push(o.id);return;}
    if((config.textOutlines?.outlines??config.textOutlines??{})[o.id])diagnostics.sourceTextOutlineFallbacks.push({id:o.id,text:paintedText,reason:'原文/状态不匹配或轮廓未通过独立选择，回许可字体'});
    const code=/terminal|command|masked-key|typing/.test(o.id+' '+role) && !/header/.test(role);
    const display=o.style.fontRole==='display' || (!code && /^[\x20-\x7e]+$/.test(paintedText) && h>=40);
    const size=Number(o.style.fontSize??o.style.fontSizePxEstimate??h)||30;
    const family=o.style.fontFamily && o.style.fontFamily!=='unknown'?o.style.fontFamily:code?fonts.mono:display?fonts.display:fonts.body;
    ctx.font=`${o.style.fontStyle??''} ${o.style.fontWeight??900} ${size}px ${family}`.trim();
    ctx.textBaseline='alphabetic';ctx.textAlign='left';
    const numeric=t=>/^[\d+\-,$.%万亿\s]+$/.test(t)&&/\d/.test(t);
    const fixedPrefix=(o.textMode==='native-prefix'&&o.referenceText.startsWith(o.text))||o.textMode==='native-observed-prefix';
    const fixedNumeric=(numeric(o.text)&&numeric(o.referenceText))||o.textMode==='native-count-step';
    const metricText=fixedPrefix||fixedNumeric?o.referenceText:paintedText;
    const metrics=ctx.measureText(metricText),left=metrics.actualBoundingBoxLeft??0,right=metrics.actualBoundingBoxRight??metrics.width??w;
    const asc=metrics.actualBoundingBoxAscent??size*.8,desc=metrics.actualBoundingBoxDescent??size*.2;
    const iw=Math.max(1,left+right),ih=Math.max(1,asc+desc);
    const referenceBounds=fixedPrefix||fixedNumeric?o.baseBounds:o.bounds;
    ctx.save();
    if(finite(o.leadRevealRightEdge)){ctx.beginPath();ctx.rect(x,y,clamp(o.leadRevealRightEdge-x,0,w),h);ctx.clip();}
    ctx.translate(x,y);ctx.scale(referenceBounds[2]/iw,referenceBounds[3]/ih);
    ctx.fillStyle=sourceColor(o,true)??palette.white;
    ctx.fillText(paintedText,left,asc);ctx.restore();
    record('文字按实测墨迹框适配许可字体，原字体/字距未认证');
  }
  function paintSymbol(o,all) {
    const binding=config.sourceSymbols?.bindings?.[o.id],shape=config.sourceSymbols?.symbols?.[binding?.symbol];
    if(shape?.reviewStatus==='selected-after-actual-source-contact'){
      const [x,y,w,h]=o.bounds;ctx.save();ctx.translate(x,y);ctx.scale(w/shape.width,h/shape.height);ctx.fillStyle=rgb(shape.fillRGB)??palette.gold;fillContours(shape);ctx.restore();return;
    }
    const p=primitiveOf(o);if(!p)return;
    const [x,y,w,h]=o.bounds;ctx.save();
    ctx.fillStyle=color(o.style.fill,palette)??(o.state==='weak'?palette.gray:palette.gold);
    if(p==='star') {
      ctx.beginPath();for(let i=0;i<10;i++){const r=(i%2?.22:.5)*Math.min(w,h),a=-Math.PI/2+i*Math.PI/5;
        const xx=x+w/2+Math.cos(a)*r,yy=y+h/2+Math.sin(a)*r;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}
      ctx.closePath();ctx.fill();record('来源星形按实测边界重建，精确矢量路径未知');
    } else if(p==='audit-check') {
      ctx.beginPath();ctx.arc(x+w/2,y+h/2,Math.min(w,h)/2,0,Math.PI*2);ctx.fill();
      const peers=all.filter(q=>primitiveOf(q)==='audit-check').sort((a,b)=>a.baseBounds[1]-b.baseBounds[1]);
      const glyph=o.state==='weak'?String(peers.findIndex(q=>q.id===o.id)+1):'✓';
      ctx.font=`900 ${h*.7}px ${fonts.body}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=palette.dark;
      ctx.fillText(glyph,x+w/2,y+h/2);record('已观察的审计圆形序号/勾按测量框重建，图形路径近似');
    }
    ctx.restore();
  }
  function paintMedia(o) {
    const key=o.mediaKey??o.id,entry=images[key]??images[o.id];
    if(entry?.sourcePackaging || entry?.kind==='source-composite')throw Error('媒体槽拒绝整幅源作者包装：'+key);
    let image=entry?.image??entry;
    const [x,y,w,h]=o.bounds;
    if(o.quad && !entry?.nativePerspective && !image){
      const keySize=key+':'+o.baseBounds[2]+':'+o.baseBounds[3];
      if(!slotCanvases.has(keySize)){
        const sw=Math.max(1,Math.round(o.baseBounds[2])),sh=Math.max(1,Math.round(o.baseBounds[3]));
        const slot=config.createMediaSlotCanvas?.(sw,sh)??(typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(sw,sh):typeof document!=='undefined'?document.createElement('canvas'):null);
        if(slot){slot.width=sw;slot.height=sh;const c=slot.getContext('2d');c.fillStyle=palette.dark;c.fillRect(0,0,sw,sh);c.fillStyle=palette.gray;c.font=`700 ${Math.min(28,sh/5)}px ${fonts.body}`;c.textAlign='center';c.textBaseline='middle';c.fillText('媒体素材槽 · '+key,sw/2,sh/2);}
        slotCanvases.set(keySize,slot);
      }
      image=slotCanvases.get(keySize);
      if(!diagnostics.mediaSlots.includes(key))diagnostics.mediaSlots.push(key);
      if(!image)diagnostics.unresolved.push('当前绘制环境不能创建独立投影槽canvas：'+key);
    }
    if(image && o.quad && !entry?.nativePerspective){
      ctx.save();ctx.setTransform(canvas.width/normalized.width,0,0,canvas.height/normalized.height,0,0);
      const result=drawObservedProjectiveImage(ctx,image,o.quad,{crop:entry?.crop,subdivisions:config.projectiveSubdivisions??12});ctx.restore();
      diagnostics.projectiveMedia.push({id:key,quad:result.quad,triangles:result.triangles,method:result.method});record(result.approximation);return;
    }
    if(image && (finite(image.width)||finite(image.videoWidth))) {
      const drawBox=entry?.nativePerspective?o.baseBounds:o.bounds;
      ctx.save();roundPath(ctx,drawBox,o.style.radiusPxEstimate??o.style.cornerRadius??0);ctx.clip();
      const crop=entry?.crop;
      if(crop)ctx.drawImage(image,...measuredBounds(crop),...drawBox);else ctx.drawImage(image,...drawBox);
      ctx.restore();return;
    }
    ctx.fillStyle=color(o.style.fill,palette)??palette.dark;ctx.fillRect(x,y,w,h);
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle=palette.gray;ctx.font=`700 ${Math.min(28,h/5)}px ${fonts.body}`;
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('媒体素材槽 · '+key,x+w/2,y+h/2);ctx.restore();
    if(!diagnostics.mediaSlots.includes(key))diagnostics.mediaSlots.push(key);
  }
  function renderFrame(sourceFrame) {
    diagnostics.estimates=[];diagnostics.unresolved=[];diagnostics.mediaSlots=[];diagnostics.projectiveMedia=[];diagnostics.appearanceUsage=[];diagnostics.nativeLeadUsage=[];diagnostics.sourceTextOutlinesUsed=[];diagnostics.sourceTextOutlineFallbacks=[];diagnostics.sourceDigitAtlasUsed=[];
    const scene=normalized.scenes.find(s=>sourceFrame>=s.from && sourceFrame<s.to);
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
    if(!scene){ctx.restore();return {sceneId:null,sourceFrame,objects:[],diagnostics:{...diagnostics}};}
    const state=resolveMeasuredScene(scene,sourceFrame,{...(config.reconstructionPolicy??{}),_appearanceReferenceCache:appearanceReferenceCache});
    diagnostics.estimates.push(...state.estimates);diagnostics.unresolved.push(...state.unresolved);
    diagnostics.appearanceUsage=state.appearanceUsage;
    diagnostics.nativeLeadUsage=state.nativeLeadUsage;
    const scaleX=canvas.width/normalized.width,scaleY=canvas.height/normalized.height;
    for(const o of state.objects) {
      if(!o.visible || o.opacity<=0 || (config.suppressEmbeddedCaptions===true&&[o.role,o.style?.role].some(role=>['caption','subtitle'].includes(role))))continue;
      ctx.save();ctx.setTransform(scaleX,0,0,scaleY,0,0);ctx.transform(...o.ancestorMatrix);ctx.globalAlpha=o.opacity;
      if(o.state==='weak' && o.style?.observedCompositeStateColors!==true) {
        const weak=config.reconstructionEstimates?.weakOpacity;
        if(finite(weak)){ctx.globalAlpha*=clamp(weak,0,1);record('弱态 alpha='+weak+' 是显式 reconstruction estimate，不是源透明度实测');}
        else diagnostics.unresolved.push('弱态亮度未恢复：'+o.id);
      }
      if(o.kind==='text')paintText(o);
      else if(o.kind==='media')paintMedia(o);
      else if(o.kind==='group')paintSymbol(o,state.objects);
      else if(o.kind==='line') {
        ctx.fillStyle=color(o.style.stroke??o.style.fill,palette)??rgb(o.style.sourcePixelMedianRGB)??palette.gold;
        ctx.fillRect(...o.bounds);
      } else if(o.kind==='rect') {
        let annotation=null;
        if(o.role==='burned_in_case_annotation_do_not_double_overlay'){
          annotation=sourceAnnotationDecision(o,config.reconstructionEstimates,config.reconstructionPolicy,images[o.annotationMediaId]??{});
          if(annotation.status!=='ready'){
            if(annotation.status==='baked-media-no-double-overlay')record('输入原案例已烧录此强调，不重复叠加：'+o.id);
            else diagnostics.unresolved.push('源强调混合仍需显式独立估计；未画不透明占位：'+o.id+' '+annotation.status);
            ctx.restore();continue;
          }
          ctx.globalCompositeOperation=annotation.compositeOperationEstimate;
          record('源黄色强调采用有效multiply通道增益重建；原CSS/alpha仍未知：'+o.id);
        }
        if(o.style.fillType==='vertical-gradient'){
          const entry=observedGradientStops(o,config.reconstructionEstimates);
          if(entry){const [x,y,w,h]=o.bounds,gradient=ctx.createLinearGradient(x,y,x,y+h);
            for(const [absoluteY,a] of entry.alphaStops)gradient.addColorStop(clamp((absoluteY-y)/h,0,1),`rgba(0,0,0,${a})`);
            ctx.fillStyle=gradient;ctx.fillRect(x,y,w,h);record('独立源渐隐重建估计：'+o.id+'；'+(entry.basis??entry.source));
          }else diagnostics.unresolved.push('源渐隐alpha未知，未用已合成fillRGB烘焙成不透明平涂：'+o.id);
          ctx.restore();continue;
        }
        const fill=annotation?rgb(annotation.fillRGBEstimate):sourceColor(o),stroke=color(o.style.stroke,palette)??rgb(o.style.strokeRGB);
        const radius=o.style.radiusPxEstimate??(finite(o.style.cornerRadius)?o.style.cornerRadius:0);
        if(o.quad){ctx.setTransform(scaleX,0,0,scaleY,0,0);ctx.beginPath();o.quad.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();}
        else roundPath(ctx,o.bounds,radius);
        if(fill){ctx.fillStyle=fill;ctx.fill();}
        if(stroke){
          const sw=o.style.strokeWidth??o.style.strokeWidthPxEstimate??2;
          if(!o.quad)roundPath(ctx,[o.bounds[0]+sw/2,o.bounds[1]+sw/2,Math.max(0,o.bounds[2]-sw),Math.max(0,o.bounds[3]-sw)],Math.max(0,radius-sw/2));
          ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.stroke();
        }
        if(!fill&&!stroke)diagnostics.unresolved.push('未测填色/边色，框保留几何而未涂猜测颜色：'+o.id);
      }
      ctx.restore();
    }
    ctx.restore();return {...state,diagnostics:{...diagnostics,estimates:[...new Set(diagnostics.estimates)],unresolved:[...new Set(diagnostics.unresolved)]}};
  }
  return {renderFrame,config:normalized,diagnostics};
}
