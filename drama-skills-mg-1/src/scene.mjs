import {components,sourceDefs,rect,text} from './components.mjs';
import {projectiveSurface} from './motion-surface.mjs';
export function namespaceSvg(markup,prefix){const ids=[...markup.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);let out=markup;for(const id of new Set(ids)){const target=prefix+'-'+id;out=out.replaceAll('id="'+id+'"','id="'+target+'"').replaceAll('url(#'+id+')','url(#'+target+')').replaceAll('href="#'+id+'"','href="#'+target+'"');}return out;}
export function chapterRanges(c){if(c.chapterRanges)return c.chapterRanges;const ranges=[];for(const s of c.scenes){if(!s.chapter)continue;let q=ranges.at(-1);if(!q||q.number!==s.chapter.number){q={...s.chapter,startFrame:s.startFrame,endFrame:s.endFrame};ranges.push(q)}else q.endFrame=s.endFrame;}return ranges;}
export function renderScene(c,time,options={}){
 const frame=Math.max(0,Math.min(c.frames-1,Math.floor(time*c.fps+1e-7)));
 const scene=options.sceneId?c.scenes.find(s=>s.id===options.sceneId):c.scenes.find(s=>frame>=s.startFrame&&frame<s.endFrame)??c.scenes.at(-1);
 if(options.sceneId&&!scene)throw Error('未知场景 '+options.sceneId);
 const local=scene?frame-scene.startFrame:frame,origin=scene?.sourceStartFrame??scene?.startFrame??0;
 let markup=sourceDefs()+(options.paper===false?'':rect(0,0,1920,1080,c.theme.paper,'none',0));
 if(!options.sceneId&&!options.chapterOnly&&!options.captionsOnly){for(const old of c.scenes.filter(s=>s.id!==scene.id&&s.endFrame<=frame&&s.presentSpan?.[1]>frame))markup+=renderScene(c,time,{sceneId:old.id,paper:false,chapter:false,captions:false}).markup;}
 if(options.chapterOnly){const q=options.chapterOnly;markup+=components.chapterPill(q,frame-q.startFrame,c);}
 else if(!options.captionsOnly){
  if(options.chapter!==false&&scene.chapter){const q=chapterRanges(c).find(x=>x.number===scene.chapter.number);markup+=components.chapterPill(scene.chapter,frame-(q?.startFrame??scene.startFrame),c);}
  const p={...scene.props,absoluteFrame:origin+local};
  let body='';for(const layer of scene.layers??[{component:scene.component,props:{}}]){const fn=components[layer.component];if(!fn)throw Error('未知组件 '+layer.component);const lf=local-(layer.startFrame??0);if(lf<0||layer.endFrame!=null&&local>=layer.endFrame)continue;const content=fn({...p,...layer.props},lf,c);body+=layer.motion?projectiveSurface(content,lf,layer.motion):content;}
  body=scene.motion?projectiveSurface(body,local,scene.motion):body;
  const exitAt=scene.exitMotionFrom??scene.endFrame;markup+=scene.exitMotion&&frame>=exitAt?projectiveSurface(body,frame-exitAt,scene.exitMotion):body;
 }
 if(!options.sceneId&&!options.chapterOnly&&!options.captionsOnly){for(const next of c.scenes.filter(s=>s.startFrame>frame&&s.presentSpan?.[0]<=frame&&s.presentSpan[1]>frame))markup+=renderScene(c,time,{sceneId:next.id,paper:false,chapter:false,captions:false}).markup;}
 if(options.captions!==false&&!options.chapterOnly){const cue=c.captions?.find(x=>frame/c.fps>=x.start&&frame/c.fps<x.end);if(cue)markup+=text(960,1030,cue.text,c.captionSize??45,'#fff','text-anchor="middle" stroke="#15191c" stroke-width="5" paint-order="stroke fill" stroke-linejoin="round"');}
 const ns=('drama-'+(options.chapterOnly?'header-'+options.chapterOnly.number:options.captionsOnly?'captions':scene?.id??c.id)).replace(/[^\w-]/g,'-');
 return {frame,scene:scene?.id??null,localFrame:local,sourceFrame:origin+local,markup:namespaceSvg(markup,ns)};
}
