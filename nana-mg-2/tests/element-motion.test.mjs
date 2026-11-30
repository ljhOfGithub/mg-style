import test from 'node:test';
import assert from 'node:assert/strict';
import {elementState,sampleTrack,createElementMotionRenderer,validateElementMotions} from '../src/element-motion-runtime.mjs';
const scene=[{id:'cards',frames:[0,40]}];
test('元素独立轨同时改变角度、距离与遮罩，中态不是只有alpha',()=>{
 const a={id:'a',scene:'cards',selector:'.card',tracks:{x:[[0,-300],[8,0],[26,0],[35,240]],ry:[[0,-24],[8,0],[26,0],[35,17]],clipRight:[[0,100],[8,0]],alpha:[[0,0],[2,1],[34,1],[35,0]]}};
 const b={id:'b',scene:'cards',selector:'.label',tracks:{y:[[0,70],[12,70],[20,0],[32,-40]],alpha:[[0,0],[12,0],[13,1],[32,1],[33,0]]}};
 assert(validateElementMotions([a,b],scene));
 const mid=elementState(a,4);assert.equal(mid.x,-150);assert.equal(mid.ry,-12);assert.equal(mid.clipRight,50);assert.equal(mid.alpha,1);
 assert.equal(elementState(b,4).alpha,0);assert.equal(elementState(b,20).y,0);
 assert.equal(elementState(a,35).alpha,0);assert.equal(elementState(b,32).alpha,1);
 assert.deepEqual(elementState(a,4),mid); // 跳到退场后再回到进入中，状态不累计。
});
test('真实硬切与继承不自动获得淡入淡出',()=>{
 const a={id:'cut',scene:'cards',selector:'.card',tracks:{}};
 assert.equal(elementState(a,0).alpha,1);assert.equal(elementState(a,39).alpha,1);assert.equal(elementState(a,0).x,0);
});
test('同元素多个轨道逐帧恢复底层样式，不累积位移且保留原主轨',()=>{
 const style={transform:'translateX(100px)',opacity:'0.6',visibility:'visible',filter:'',clipPath:'',transformOrigin:'',boxShadow:''};
 const el={style,ownerDocument:{defaultView:{getComputedStyle:()=>({transform:'none'})}}};
 const root={querySelectorAll:()=>[el]};
 const specs=[{id:'a',scene:'cards',selector:'.card',tracks:{x:[[0,-40],[10,0]],alpha:[[0,1],[10,1]]}},{id:'b',scene:'cards',selector:'.card',tracks:{rz:[[0,-8],[10,0]]}}];
 const renderer=createElementMotionRenderer(specs);renderer.apply(root,'cards',5);const first=style.transform;assert(first.startsWith('translateX(100px)'));renderer.reset();assert.equal(style.transform,'translateX(100px)');assert.equal(style.opacity,'0.6');renderer.apply(root,'cards',5);assert.equal(style.transform,first);renderer.reset();
});
test('退出独立时序及非法轨道不会静默变为默认动画',()=>{
 assert.equal(sampleTrack([[12,1],[20,1],[26,0]],23),.5);
 assert.throws(()=>validateElementMotions([{id:'x',scene:'cards',selector:'.x',tracks:{x:[[1,0],[1,2]]}}],scene));
 assert.throws(()=>elementState({tracks:{unknown:[[0,1]]}},2));
});

import {elementMotions} from '../src/element-motions.mjs';
const motion=id=>elementMotions.find(x=>x.id===id);
test('全部33段绑定独立元素；返回旧时刻不会留下后段状态',()=>{
 assert.equal(new Set(elementMotions.map(x=>x.scene)).size,33);
 assert.equal(new Set(elementMotions.map(x=>x.id)).size,elementMotions.length);
 const spec=motion('late-rework-confirm');const before=elementState(spec,2949);elementState(spec,3030);assert.deepEqual(elementState(spec,2949),before);
});
test('先确认从模糊小态落稳；红叉在可见过程中真实缩小',()=>{
 const a=motion('late-rework-confirm');assert(elementState(a,2946).blur>elementState(a,2952).blur);assert(elementState(a,2946).sx<elementState(a,2952).sx);
 const b=motion('late-rework-cross');assert(elementState(b,3000).sx>elementState(b,3012).sx);assert(elementState(b,3012).alpha>.9);
});
test('终端保持旧侧到3771，3772切大窗；不伪造长滑移',()=>{
 const s=motion('late-terminal-window');assert.equal(elementState(s,3760).x,elementState(s,3771).x);assert(elementState(s,3772).x<elementState(s,3771).x);assert(elementState(s,3772).sx>elementState(s,3771).sx);
});
test('结尾第三行文字先到，完成勾后到，两个元素不是同一透明度',()=>{
 const row=motion('late-closing-step-2'),check=motion('late-closing-step-check-2');assert(elementState(row,3984).alpha>0);assert.equal(elementState(check,3984).alpha,0);assert.equal(elementState(check,3986).alpha,1);
});

test('媒体揭示只裁媒体，独立的下方标签不被父遮罩裁掉',()=>{
 const blank=()=>({transform:'',opacity:'',visibility:'',filter:'',clipPath:'',transformOrigin:'',boxShadow:''});
 const mask={style:blank()};const label={style:blank()};const style=blank();
 const parent={style,dataset:{motionMask:'.media'},querySelector:()=>mask,ownerDocument:{defaultView:{getComputedStyle:()=>({transform:'none'})}}};
 const root={querySelectorAll:()=>[parent]};const rig=createElementMotionRenderer([{id:'window',scene:'cards',selector:'.window',tracks:{clipRight:[[0,45],[5,0]],blur:[[0,5],[5,0]]}}]);
 rig.apply(root,'cards',0);assert.equal(parent.style.clipPath,'');assert(mask.style.clipPath.includes('45%'));assert.equal(label.style.clipPath,'');rig.reset();assert.equal(mask.style.clipPath,'');
});
test('源确认标题真正硬切离场；金束按源先抵达文件',()=>{
 const title=motion('late-closing-title');assert.equal(elementState(title,3882).alpha,1);assert.equal(elementState(title,3883).alpha,0);
});


import {handoffParticleState} from '../src/handoff-particles.mjs';
import {reworkParticleState} from '../src/rework-particles.mjs';
test('附件点阵形成横向矩形体并向右汇入，不再稀疏公转',()=>{
 const dots=Array.from({length:384},(_,i)=>handoffParticleState(2174,i));
 assert(Math.max(...dots.map(x=>x.x))-Math.min(...dots.map(x=>x.x))>590);
 assert(Math.max(...dots.map(x=>x.y))-Math.min(...dots.map(x=>x.y))>160);
 assert.deepEqual(handoffParticleState(2174,38),dots[38]);assert.equal(handoffParticleState(2192,38).opacity,0);
});
test('返工颗粒由两侧进入右云，所有粒子仍可按帧倒序求值',()=>{
 const a=Array.from({length:240},(_,i)=>reworkParticleState(2952,i));
 assert(a.some(x=>x.x<600)&&a.some(x=>x.x>1200));
 const b=Array.from({length:240},(_,i)=>reworkParticleState(2958,i));assert(b.filter(x=>x.x>1200).length>200);
 assert.deepEqual(reworkParticleState(2952,17),a[17]);assert.equal(reworkParticleState(3024,17).opacity,0);
});
