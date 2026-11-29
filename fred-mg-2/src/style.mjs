// 本风格只使用原视频提取的分组/几何/状态；实例按局部时间运行，不要求重放整片。
import{createMeasuredRenderer}from'./extracted/measured-scene.mjs';
import{openingMarkup,mountOpening}from'./extracted/opening.mjs';
import{mountOverview}from'./extracted/overview.mjs';
const clone=x=>JSON.parse(JSON.stringify(x));
export function instantiate(library,id,parameters={}){
 const recipe=library.components.find(c=>c.id===id);if(!recipe)throw Error('没有这个组件：'+id);
 const config=clone(recipe.definition),texts=parameters.texts??{},sourceTexts=new Map();
 if(recipe.kind==='body')for(const o of config.scenes[0].objects)if(o.kind==='text')sourceTexts.set(o.id,o.text??o.verifiedText??'');
 const rewrite=(v,key='')=>{
  if(Array.isArray(v))return v.map(x=>rewrite(x,key));
  if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,rewrite(x,k)]));
  if(typeof v!=='string')return v;
  if(Object.hasOwn(texts,v))return String(texts[v]);
  if(['observedText','observedPrefix','text','renderText'].includes(key))for(const [old,replacement]of Object.entries(texts))if(v&&old.startsWith(v))return String(replacement).slice(0,Math.round(v.length/old.length*String(replacement).length));
  return v;
 };
 const result=rewrite(config);
 if(recipe.kind==='body'){
  for(const o of result.scenes[0].objects)if(o.kind==='text'&&Object.hasOwn(texts,o.id))o.text=String(texts[o.id]);
  result.palette={...result.palette,...parameters.palette};
  if(parameters.growth!==undefined){
   if(!Number.isSafeInteger(parameters.growth)||parameters.growth<0)throw Error('growth须为非负整数');
   for(const g of result.scenes[0].motionGroups??[])if(g.role==='monthlyCount'){
    const final=g.anchors.filter(a=>Number.isSafeInteger(a.actualCount)).at(-1)?.actualCount;if(!final)continue;
    for(const a of g.anchors)if(Number.isSafeInteger(a.actualCount)){a.actualCount=Math.round(a.actualCount/final*parameters.growth);a.observedText='+'+a.actualCount.toLocaleString('en-US');}
   }
  }
 }else if(parameters.items){
  const rows=result.pages??result.cards;if(parameters.items.length!==rows.length)throw Error('该来源组件保留十二项分组，请提供12个items');
  rows.forEach((row,i)=>{for(const k of['title','label','gain','rank'])if(parameters.items[i][k]!==undefined)row[k]=parameters.items[i][k];});
 }
 const frames=parameters.frames??recipe.sourceRange[1]-recipe.sourceRange[0];if(!Number.isInteger(frames)||frames<1)throw Error('frames须为正整数');
 return{id,kind:recipe.kind,name:recipe.name,config:result,frames,fps:30,sourceRange:[...recipe.sourceRange],media:{...parameters.media},source:library.source};
}
export function sourceFrameAt(instance,localFrame){
 if(!Number.isFinite(localFrame))throw Error('局部帧必须为数字');const [a,b]=instance.sourceRange;
 return a+Math.min(b-a-1,Math.floor(Math.max(0,Math.min(instance.frames-1,localFrame))*(b-a-1)/Math.max(1,instance.frames-1)));
}
function placeholder(document,id,size=[1080,1920]){
 const c=document.createElement('canvas');c.width=size[0];c.height=size[1];const x=c.getContext('2d');x.fillStyle='#eee9dc';x.fillRect(0,0,c.width,c.height);x.fillStyle='#26251e';x.font=`700 ${Math.max(18,c.width/24)}px sans-serif`;x.fillText('独立素材槽',c.width*.06,c.height*.12);x.font=`400 ${Math.max(14,c.width/36)}px sans-serif`;x.fillText(id,c.width*.06,c.height*.18);return c;
}
export function mountComponent(container,instance,media={},document=container.ownerDocument){
 let renderer;
 if(instance.kind==='opening'){
  container.innerHTML=openingMarkup(instance.config);const images={};for(const p of instance.config.pages)images[p.id]=media[p.id]?.image??media[p.id]??placeholder(document,p.id);renderer=mountOpening(instance.config,{createElement:document.createElement.bind(document),getElementById:id=>container.querySelector('[id=\"'+id+'\"]')},images);
 }else{
  const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;container.replaceChildren(canvas);
  if(instance.kind==='overview'){const images={};for(const c of instance.config.cards)images[c.id]=media[c.id]?.image??media[c.id]??placeholder(document,c.id,c.inputSize);renderer=mountOverview(instance.config,canvas,images,document,{allowEstimatedGaps:true});}
  else renderer=createMeasuredRenderer(canvas,instance.config,media);
 }
 return{instance,renderFrame(localFrame){return renderer.renderFrame(sourceFrameAt(instance,localFrame));}};
}
