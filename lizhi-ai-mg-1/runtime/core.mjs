import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const catalog=read(path.join(root,'components/catalog.json')).components;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const replaceTree=(v,m)=>typeof v==='string'?Object.entries(m).reduce((s,[a,b])=>s.split(a).join(b),v):Array.isArray(v)?v.map(x=>replaceTree(x,m)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,replaceTree(x,m)])):v;
export function componentInfo(id){const c=catalog.find(c=>c.id===id);if(!c)throw Error('未知组件 '+id);return c;}
export function textSlots(html){const result=[];let i=0;for(const m of html.matchAll(/>([^<>]+)</g)){if(!m[1].trim())continue;result.push({key:'txt_'+String(i++).padStart(3,'0'),default:m[1],maxLength:Math.max(80,m[1].length*2)});}return result;}
function textBind(html,text,allowed){let i=0;return html.replace(/>([^<>]+)</g,(m,txt)=>{if(!txt.trim())return m;const key='txt_'+String(i++).padStart(3,'0');if(!(key in text))return m;const rule=allowed.find(x=>x.key===key);if(!rule||typeof text[key]!=='string'||text[key].length>rule.maxLength)throw Error('文字字段无效或过长 '+key);return '>'+escape(text[key])+'<';});}
export async function buildComponent(input={}){
 const info=componentInfo(input.component);const defaults=read(path.join(root,'components',info.default));
 for(const key of Object.keys(input.content||{}))if(info.content_keys&&!info.content_keys.includes(key))throw Error('未知content字段 '+key);
 const spec={...defaults,...input,content:{...defaults.content,...input.content},text:{...input.text},data:{...input.data},media:{...defaults.media,...input.media},navigation:{...defaults.navigation,...input.navigation}};
 if(!Number.isFinite(spec.duration)||spec.duration<=0||spec.duration>600)throw Error('duration 必须在0至600秒之间');
 if(!Number.isFinite(spec.source_duration)||spec.source_duration<=0)throw Error('source_duration 必须为正数');
 if(spec.frame_count!==undefined&&(!Number.isInteger(spec.frame_count)||spec.frame_count<=0||Math.abs(spec.duration-spec.frame_count/30)>1/30+.0001))throw Error('frame_count 与 duration 不匹配');
 if(spec.motionKnots){let last=[-1,-1];for(const k of spec.motionKnots){if(k.length!==2||!k.every(Number.isFinite)||(k[0]<last[0]&&!(last[0]-k[0]<=1/30&&Math.abs(k[1]-last[1])<.00001))||k[1]<last[1])throw Error('motionKnots 必须单调');last=k;}if(Math.abs(last[0]-spec.duration)>.001||Math.abs(last[1]-spec.source_duration)>.001)throw Error('motionKnots 端点与时长不符');}
 const module=await import(new URL('../components/'+info.id+'/scene.mjs',import.meta.url));
 // 动作在源时钟构建；延长外部时长不会偷偷重配音或改变输入媒体速度。
 const sourceDuration=input.source_duration??spec.duration;
 spec.source_duration=sourceDuration;
 const definition=module.buildScene({kind:info.kind,id:spec.scene_id||info.id,index:spec.scene_index||0,duration:sourceDuration,content:spec.content});
 const slots=textSlots(definition.html);for(const k of Object.keys(spec.text))if(!slots.some(x=>x.key===k))throw Error('未知文字字段 '+k);
 definition.html=textBind(definition.html,spec.text,slots);
 for(const [key,value] of Object.entries(spec.data.typing||{})){const event=definition.events.find(e=>e.type==='typing'&&e.target===key);if(!event||typeof value!=='string')throw Error('无效 typing '+key);event.text=value;}
 for(const [key,value] of Object.entries(spec.data.counters||{})){const event=[...definition.events].reverse().find(e=>e.type==='counter'&&e.target===key);if(!event||!Number.isFinite(value))throw Error('无效 counter '+key);event.to=value;}
 for(const [key,value] of Object.entries(spec.data.bars||{})){const event=definition.events.find(e=>e.type==='bar'&&e.target===key);if(!event||!Number.isFinite(value)||value<0||value>1)throw Error('无效 bar '+key);event.to=value;}
 for(const [key,value] of Object.entries(spec.data.paths||{})){if(typeof value!=='string'||!/^[Mm]/.test(value))throw Error('无效 SVG path');const id=key.replace(/^#/,'');const rx=new RegExp('(data-mg-id="'+id+'"[^>]*? d=")[^"]*|(<path[^>]*?data-mg-id="'+id+'"[^>]*?d=")[^"]*');if(!definition.html.includes('data-mg-id="'+id+'"'))throw Error('路径不存在 '+key);definition.html=definition.html.replace(rx,(_m,a,b)=>(a||b)+escape(value));}
 // 显式调用者替换表用于旧内容迁移；不写入公开默认，不读取任何个人媒体。
 const replaced=replaceTree(definition,spec.replacements||{});
 return {spec,definition:replaced,css:replaceTree(module.sceneCSS,spec.replacements||{}),slots,info,sourceDuration};
}
function copy(src,dst){fs.mkdirSync(path.dirname(dst),{recursive:true});if(path.resolve(src)!==path.resolve(dst))fs.copyFileSync(src,dst);}
export async function exportComponent(output,input,options={}){
 const out=path.resolve(output);fs.mkdirSync(out,{recursive:true});
 const built=await buildComponent(input);const {definition,info,sourceDuration}=built;const spec=structuredClone(built.spec);
 const mediaRoot=path.resolve(options.mediaRoot||root);const mediaPaths={};
 for(const slot of ['actor','app-case','github-case']){const requested=spec.media[slot];if(typeof requested!=='string')throw Error('缺媒体槽 '+slot);const source=path.isAbsolute(requested)?requested:path.join(mediaRoot,requested);if(!fs.statSync(source).isFile())throw Error('媒体不存在 '+source);const ext=path.extname(source).toLowerCase();if(!['.png','.jpg','.jpeg','.webp','.svg'].includes(ext))throw Error('当前媒体槽需要图片 '+slot);const local='assets/media/'+slot+ext;copy(source,path.join(out,local));mediaPaths[slot]=local;spec.media[slot]=local;}
 for(const name of ['assets/vendor/gsap.min.js','assets/fonts/NotoSansCJKsc-Black.otf','runtime/motions.js','runtime/theme.css'])copy(path.join(root,name),path.join(out,name));
 let html=definition.html;let css=fs.readFileSync(path.join(root,'runtime/theme.css'),'utf8')+'\n'+built.css;
 for(const [slot,url] of Object.entries(mediaPaths)){html=html.split('{{'+slot+'}}').join(url);css=css.split('{{'+slot+'}}').join(url);}
 html=html.replace(/data-mg-id="([^"]+)"/g,'id="$1" data-mg-id="$1"');
 if(/\{\{[\w-]+\}\}/.test(html+css))throw Error('未解析媒体槽');
 const frameCount=spec.frame_count??Math.round(spec.duration*30);const duration=Number((frameCount/30).toFixed(10));const id=spec.scene_id||'component-'+info.id;const dark=info.kind==='behind';
 const nav=spec.navigation;const top=info.kind==='opening'?'':`<div class="nav-wrap"><div class="series">${escape(nav.series)}</div><div class="nav">${nav.items.map((n,i)=>`<span class="${i===nav.chapter?'current':''}">${escape(n)}</span>`).join('')}</div></div>`;
 const data={id,index:spec.scene_index||0,duration,motionDuration:sourceDuration,motionKnots:spec.motionKnots||[[0,0],[duration,sourceDuration]],events:definition.events};
 const code=`(function(){const root=document.getElementById('stage-${data.index}'),data=${JSON.stringify(data)},gsap=window.gsap;const tl=RefMG.build(gsap,[{id:data.id,domId:'stage-'+data.index,start:0,visibleEnd:data.motionDuration+.001,events:data.events}]);${definition.customSetup||''}
 function sourceAt(v){const k=data.motionKnots;if(v<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(v<=k[i+1][0])return k[i][1]+(k[i+1][1]-k[i][1])*(v-k[i][0])/(k[i+1][0]-k[i][0]);return k[k.length-1][1];}
 function renderAt(v){const t=sourceAt(v);tl.seek(t,false);${definition.customFrame||''}window.__lizhiSeek={voice:v,source:t};}const clock={v:0};const driver=gsap.timeline({paused:true});driver.fromTo(clock,{v:0},{v:${duration},duration:${duration},ease:'none',immediateRender:false,onUpdate:()=>renderAt(clock.v)},0);window.addEventListener('hf-seek',e=>renderAt(e.detail.time));renderAt(0);window.__timelines=window.__timelines||{};window.__timelines[${JSON.stringify(id)}]=driver;})();`;
 new vm.Script(code);
 fs.mkdirSync(path.join(out,'compositions'),{recursive:true});
 fs.writeFileSync(path.join(out,'compositions/scene.html'),`<template><style>@font-face{font-family:OrcaNotoBlack;src:url('assets/fonts/NotoSansCJKsc-Black.otf')}#root{position:absolute;inset:0;font-family:OrcaNotoBlack,sans-serif}${css}</style><div id="root" data-composition-id="${id}" data-width="1920" data-height="1080"><div class="scene-base ${dark?'dark':''}"><div class="stage clip" id="stage-${data.index}" data-start="0" data-duration="${duration}" data-track-index="1" data-track-kind="graphics">${html}</div>${top}</div></div><script>${code}</script></template>`);
 fs.writeFileSync(path.join(out,'index.html'),`<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><title>${escape(info.name)}</title><style>html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:${dark?'#10091f':'#f6f1fc'}}</style><script src="assets/vendor/gsap.min.js"></script><script src="runtime/motions.js"></script></head><body><div id="main" data-composition-id="main" data-duration="${duration}" data-fps="30" data-width="1920" data-height="1080"><div id="${id}" class="clip" data-composition-id="${id}" data-composition-src="compositions/scene.html" data-start="0" data-duration="${duration}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div></div><script>window.__timelines=window.__timelines||{};window.__timelines.main=gsap.timeline({paused:true});</script></body></html>`);
 fs.writeFileSync(path.join(out,'config.json'),JSON.stringify(spec,null,2));
 // 单模块导出仅携带该模块源码；不携带其他十九种场景。
 copy(path.join(root,'runtime/core.mjs'),path.join(out,'runtime/core.mjs'));
 for(const name of ['scene.mjs','default.json','schema.json','index.mjs','preview.mjs'])copy(path.join(root,'components',info.id,name),path.join(out,'components',info.id,name));
 fs.writeFileSync(path.join(out,'components/catalog.json'),JSON.stringify({format:'lizhi-catalog@1',components:[info]},null,2));
 for(const name of fs.readdirSync(path.join(root,'licenses')))copy(path.join(root,'licenses',name),path.join(out,'licenses',name));
 fs.writeFileSync(path.join(out,'package.json'),' {"type":"module","private":true}');
 fs.writeFileSync(path.join(out,'rebuild.mjs'),`import fs from 'node:fs';import {fileURLToPath} from 'node:url';import {exportComponent} from './runtime/core.mjs';const root=fileURLToPath(new URL('.',import.meta.url));console.log(await exportComponent(root,JSON.parse(fs.readFileSync(new URL('./config.json',import.meta.url))),{mediaRoot:root}));`);
 const result={component:info.id,scene_id:id,project:out,frame_count:frameCount,duration,source_duration:sourceDuration,status:'built',html_sha256:hash(path.join(out,'compositions/scene.html')),index_sha256:hash(path.join(out,'index.html')),runtime_sha256:hash(path.join(out,'runtime/motions.js'))};
 fs.writeFileSync(path.join(out,'build-manifest.json'),JSON.stringify(result,null,2));return result;
}
