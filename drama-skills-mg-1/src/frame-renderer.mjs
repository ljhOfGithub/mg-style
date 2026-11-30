import {renderScene} from './scene.mjs';
const assetCacheKey=Symbol.for('drama.immutable-assets');
export function createFrameRenderer(config,host,options={}){
 if(!host?.querySelector)throw Error('需要独立可查询宿主');const doc=host.ownerDocument??globalThis.document;
 const bank=host.querySelector('[data-drama-bank]'),art=host.querySelector('[data-drama-art]');if(!bank||!art)throw Error('缺少持久carrier bank或SVG根');
 const cache=doc[assetCacheKey]??(doc[assetCacheKey]=new Map());const cached=(key,fn)=>{if(!cache.has(key))cache.set(key,Promise.resolve().then(fn));return cache.get(key)};
 const font=cached('font:'+(options.fontUrl??'css-MG'),async()=>{if(options.fontUrl){const Face=doc.defaultView?.FontFace??globalThis.FontFace;if(!Face||!doc.fonts?.add)throw Error('宿主不能显式加载字体');const f=await new Face('MG',`url("${options.fontUrl}")`,{weight:'100 900'}).load();doc.fonts.add(f)}if(doc.fonts?.load)await Promise.all(['400 26px MG','700 45px MG'].map(x=>doc.fonts.load(x)))});
 const staticMedia=options.captionsOnly||options.chapterOnly?[]:Object.values(config.media??{}).filter(x=>x.type!=='video');
 const images=Promise.all(staticMedia.map(m=>cached('image:'+m.file,async()=>{const img=doc.createElement('img');img.src=m.file;if(img.decode)await img.decode();else await new Promise((yes,no)=>{img.onload=yes;img.onerror=no})})));
 const native=options.videoBackend==='hypit-typed';
 if(!native){for(const occ of config.videoOccurrences??[]){if(options.sceneId&&occ.sceneId!==options.sceneId)continue;const m=config.media[occ.clipId],carrier=doc.createElement('div'),video=doc.createElement('video');carrier.dataset.dramaCarrier=occ.key;Object.assign(carrier.style,{position:'relative',width:'100%',height:'100%'});video.src=m.file;video.muted=true;video.preload='auto';video.pause();Object.assign(video.style,{position:'absolute',inset:'0px',width:'100%',height:'100%',objectFit:'fill'});carrier.appendChild(video);bank.appendChild(carrier);}}
 const carriers=new Map([...bank.querySelectorAll('[data-drama-carrier]')].map(el=>[el.dataset.dramaCarrier,el]));const staticNodes=new Map();let state=null,pending=Promise.resolve();
 function renderFrame(value){if(!Number.isFinite(value))throw Error('帧号必须有限');const n=Math.max(0,Math.min(config.frames-1,Math.round(value))),result=renderScene(config,n/config.fps,options);
  for(const el of carriers.values())bank.appendChild(el);for(const q of staticNodes.values())bank.appendChild(q.image);art.innerHTML=result.markup;
  const seeks=[],counts=new Map();for(const slot of art.querySelectorAll('[data-drama-static-src]')){const src=slot.dataset.dramaStaticSrc,count=counts.get(src)??0;counts.set(src,count+1);const key=src+'#'+count;let q=staticNodes.get(key);if(!q){const image=doc.createElement('img');image.alt='';image.decoding='sync';Object.assign(image.style,{display:'block',width:'100%',height:'100%',objectFit:'fill'});image.src=src;q={image,ready:image.decode?image.decode():Promise.resolve()};staticNodes.set(key,q)}slot.appendChild(q.image);seeks.push(q.ready)}for(const slot of art.querySelectorAll('[data-drama-slot]')){const key=slot.dataset.dramaSlot,carrier=carriers.get(key);if(!carrier)throw Error('缺少稳定媒体carrier '+key);slot.appendChild(carrier);
   if(!native){const occ=(config.videoOccurrences??[]).find(o=>o.key===key),m=config.media[occ.clipId],video=carrier.querySelector('video'),fps=m.fps.numerator/m.fps.denominator,at=occ.sourceAtTargetStart.numerator/occ.sourceAtTargetStart.denominator+(n-occ.targetStart)*fps/config.fps,seconds=Math.max(0,Math.min(m.frameCount-1,at))/fps;if(Math.abs(video.currentTime-seconds)>1e-6)seeks.push(new Promise((yes,no)=>{video.addEventListener('seeked',yes,{once:true});video.addEventListener('error',no,{once:true});video.currentTime=seconds}));}
  }
  state={frame:n,pts:n/config.fps,scene:result.scene,localFrame:result.localFrame,sourceFrame:result.sourceFrame,mediaBackend:native?'hypit-exact-injected':'browser-preview-seek'};
  // native必须同步返回：provider在applyFrame后才注入本帧img，不能在这里等它。
  pending=seeks.length?Promise.all(seeks).then(()=>state):Promise.resolve(state);if(native)return state;return seeks.length?pending:state;
 }
 return {ready:Promise.all([font,images]),renderFrame,renderAt:t=>renderFrame(t*config.fps),getState:()=>state,settled:()=>pending};
}
