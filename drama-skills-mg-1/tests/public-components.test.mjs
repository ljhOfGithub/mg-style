import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {components} from '../src/components.mjs';
import {renderScene} from '../src/scene.mjs';
import {toolCanvasState} from '../src/components-tool-canvas.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL('../'+n,import.meta.url)));
const neutral=read('examples/neutral.json'),catalog=read('examples/component-catalog.json'),r6=read('examples/generic-r6.json');

test('34个组件在多个中间阶段可确定性调用，缺媒体时使用代码占位',()=>{
 assert.equal(Object.keys(components).length,34);
 assert.deepEqual(new Set(Object.keys(catalog)),new Set(Object.keys(components)));
 for(const[name,fn]of Object.entries(components))for(const f of[0,8,20,60,180]){
  const props={...catalog[name],absoluteFrame:(catalog[name].sourceStartFrame??0)+f};
  const a=fn(props,f,neutral);assert.equal(a,fn(props,f,neutral));
  assert(!/NaN|undefined|<image\b|<video\b/.test(a),`${name}@${f}`);
 }
});

test('通用组合无原片媒体、音轨与口播字幕',()=>{
 for(const c of[neutral,r6]){assert.deepEqual(c.media,{});assert.deepEqual(c.captions,[]);assert(!c.audio);}
 for(const f of[0,239,240,719,960,1439])assert(!/NaN|undefined/.test(renderScene(neutral,f/60).markup));
});

test('r6前端旧nodes仅保留5249帧，5250由新卡接住',()=>{
 assert(renderScene(r6,5249/60).markup.includes('data-tool-outgoing-node-layer'));
 assert(!renderScene(r6,5250/60).markup.includes('data-tool-outgoing-node-layer'));
 assert(renderScene(r6,5251/60).markup.includes('data-tool-card="0"'));
});

test('r6版本窗不抢入，旧tools承接两个帧再斜入',()=>{
 for(const f of[5525,5526]){
  assert(renderScene(r6,f/60,{sceneId:'releases',paper:false,chapter:false,captions:false}).markup.includes('visibility:hidden'));
  assert(renderScene(r6,f/60).markup.includes('data-tool-card="2"'));
 }
 assert(!renderScene(r6,5527/60,{sceneId:'releases',paper:false,chapter:false,captions:false}).markup.includes('visibility:hidden'));
});

test('卡片出生、选中、完成独立，完成圆与勾共同缩放',()=>{
 const p=catalog.toolCanvas,q=p.sequence;
 const at=f=>toolCanvasState(q,f-(p.surfaceClockStart??0));
 assert(!at(5339)[2].complete);assert(at(5342)[2].complete);
 assert(at(5342)[2].checkScale<at(5352)[2].checkScale);
 assert(at(5352)[2].checkScale>at(5360)[2].checkScale);
 assert(at(5296)[1].selected);assert(!at(5296)[1].complete);
 assert(at(5300)[1].complete);
});
