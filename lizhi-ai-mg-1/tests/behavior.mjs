import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {execFileSync} from 'node:child_process';
import {buildComponent,exportComponent} from '../runtime/core.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const catalog=JSON.parse(fs.readFileSync(root+'/components/catalog.json')).components;
const rows=[];
for(const c of catalog){
 const base=await buildComponent({component:c.id});assert(base.definition.events.length>0);
 const slot=base.slots[0];assert(slot);const marker='自定义内容'+c.id.slice(0,2);
 const text=await buildComponent({component:c.id,text:{[slot.key]:marker}});assert(text.definition.html.includes(marker));assert.equal(text.definition.events.length,base.definition.events.length);
 const longer=await buildComponent({component:c.id,duration:c.duration*1.35});assert.equal(longer.sourceDuration,c.duration*1.35);assert.notDeepEqual(longer.definition.events,base.definition.events);
 await assert.rejects(()=>buildComponent({component:c.id,text:{not_a_field:'拒绝未知字段'}}));
 rows.push({component:c.id,default:true,text_variant:true,duration_variant:true,reject_unknown:true});
}
// 四种不同任务资料与动态数据组合，不能仅替换Orca标题。
const cases=[
 {component:'01-opening',content:{title:'多人协作新方案',hook:'多路任务一起推进',punch:'把修改范围分清',managerText:'目标：整理研究资料\n拆成四个任务',tools:['资料总管','版本冲突','检索助手','并行任务','核对清单','写作助手','修改记录','资料目录']},data:{counters:{'#orbit-count':4}},expect:'整理研究资料'},
 {component:'04-counter',content:{brand:'DataLab',note:'278K+ 示例计数'},data:{counters:{'#star-value':278}},expect:'DataLab'},
 {component:'15-diff',content:{filename:'src/analysis.ts',feedback:'这里请保留置信区间',code:[['01','const result = analyse(data);','plain'],['02 −','return result.mean;','delete'],['02 +','return result.interval;','insert']]},expect:'result.interval'},
 {component:'16-toggle',content:{question:'帮我整理实验记录',answer:'收到，先核对表格再整理',terminal:['$ lab organise records','✓ 已核对表格','● 整理中','$ ▌']},expect:'整理实验记录'}
];
for(const spec of cases){const b=await buildComponent({...spec,duration:14});assert(JSON.stringify(b.definition).includes(spec.expect));if(spec.data?.counters)for(const [target,value] of Object.entries(spec.data.counters))assert(b.definition.events.some(e=>e.type==='counter'&&e.target===target&&e.to===value));}
const outro=await buildComponent({component:'20-outro'});const pointer=outro.definition.events.find(e=>e.target==='#s-pointer');assert.equal(pointer.type,'move');assert.equal(pointer.from.x,389);assert.equal(pointer.from.y,558);assert.equal(pointer.to.x,389);assert.equal(pointer.to.y,558);assert.equal(pointer.from.opacity,0);assert.equal(pointer.to.opacity,1);
// 媒体是真实输入槽；单组件导出仅含所选模块，且可独立重建。
const out=root+'/exports/test-standalone';const built=await exportComponent(out,{component:'06-makers',content:{brand:'Data'},media:{actor:'assets/placeholders/actor-alt.svg','app-case':'assets/placeholders/media.svg','github-case':'assets/placeholders/media.svg'}});
assert(fs.readFileSync(out+'/assets/media/actor.svg','utf8').includes('#287bb6'));assert.equal(fs.readdirSync(out+'/components').filter(x=>x!=='catalog.json').length,1);assert(fs.readFileSync(out+'/compositions/scene.html','utf8').includes('Data'));assert(!fs.readFileSync(out+'/compositions/scene.html','utf8').includes('{{actor}}'));
execFileSync(process.execPath,[out+'/rebuild.mjs'],{cwd:out});assert(fs.readFileSync(out+'/compositions/scene.html','utf8').includes('Data'));
await assert.rejects(()=>exportComponent(root+'/exports/test-bad',{component:'06-makers',media:{actor:'not-existing.png'}}));
const results={components:20,default_text_duration_combinations:60,task_data_variants:cases.length,standalone_export:true,rows};
fs.mkdirSync(root+'/docs',{recursive:true});fs.writeFileSync(root+'/docs/behavior-results.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results));
