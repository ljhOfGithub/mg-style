import test from 'node:test';
import assert from 'node:assert/strict';
import {entryState,closingCard} from '../src/components.mjs';
import {inputWorkbench,audioOverview,continuousReceipt} from '../src/refined-components.mjs';
import {frameTime,sceneAt} from '../src/scene.mjs';
const theme={blue:'#4898e6',gold:'#e5b534',green:'#36a170',ink:'#151719'};
test('六位小数时钟仍逐帧前进，裁段第7帧准确落到原片1634而非1633',()=>{
 const c={sourceFps:30,outputOffset:1627/30,timings:{scenes:[['test',0,3984]]}};
 for(let f=0;f<60;f++)assert.equal(sceneAt(c,frameTime(c,Number((f/30).toFixed(6)))).frame,1627+f);
 const z={...c,outputOffset:0};assert.equal(sceneAt(z,frameTime(z,.033333)).frame,1);
});
test('工作板起步保持弱态，第14帧清楚；换内容不跳成统一快速淡入',()=>{
 const p={at:100,items:['资料','处理','结果']};
 assert.equal(entryState('inputWorkbench',p,104).alpha,.15);
 assert.equal(entryState('inputWorkbench',p,114).alpha,1);
 assert.equal(entryState('inputWorkbench',p,104).y,12);
 assert(inputWorkbench(p,104,theme).includes('资料'));
});
test('音频板与波形同组建立，左擦只有显式选择才启用',()=>{
 const p={at:0,reveal:[[0,0],[8,1]],w:560};
 const mask=html=>html.match(/<clipPath id="audioReveal"><rect[^>]*width="([^"]+)"/)[1];
 assert.equal(mask(audioOverview(p,2,theme)),'560');
 assert.equal(mask(audioOverview({...p,revealMode:'wipe'},2,theme)),'140');
 assert.equal(entryState('audioOverview',p,8).alpha,1);
});
test('账单交接在第五帧仍保留一半旧层，章后显且不加弹跳',()=>{
 const p={at:0,stampAt:38,lines:[['额度','120']],total:'80',stamp:'已核对'};
 assert.equal(entryState('continuousReceipt',p,5).alpha,.5);
 const a=continuousReceipt(p,5,theme),b=continuousReceipt(p,46,theme);
 assert(a.includes('translate(383 -11)'));assert(b.includes('translate(383 -11)'));assert(b.includes('rotate(-9)'));
});
test('四个组件进入前隐藏，独立退出时硬切，不套反向淡出',()=>{
 const cases=[[inputWorkbench,{items:['一','二','三']}],[audioOverview,{reveal:[[0,0],[8,1]]}],[continuousReceipt,{lines:[],total:'80',stamp:'完成'}],[closingCard,{title:'完成',subtitle:'查看结果'}]];
 for(const [fn,props]of cases){const p={...props,at:10,exitAt:70};assert.equal(fn(p,9,theme),'');assert(fn(p,69,theme).length>0);assert.equal(fn(p,70,theme),'');}
 assert(entryState('closingCard',{at:10},10).alpha>0);assert(entryState('closingCard',{at:10},11).alpha>=.75);
});
test('自定义进入曲线与退出时刻独立，能选择无透明度的几何进入',()=>{
 const p={at:0,opacityKeys:[[0,0],[10,.2],[20,1]],offsetKeys:[[0,50],[20,0]],exitAt:40};
 assert.equal(entryState('inputWorkbench',p,10).alpha,.2);assert.equal(entryState('inputWorkbench',{...p,opacityMode:'cut'},10).alpha,1);assert.equal(entryState('inputWorkbench',p,40).visible,false);
});
