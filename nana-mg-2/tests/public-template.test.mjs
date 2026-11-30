import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {filmHtml} from '../src/components.mjs';
const config=JSON.parse(fs.readFileSync(new URL('../config/original.json',import.meta.url)));
test('公开模板移除新增开场，33段从源帧0开始且无额外时长',()=>{
 assert.equal(config.duration,134.9);assert.equal(config.frames,4047);assert.equal(config.outputFrames,4047);
 assert.equal(Object.hasOwn(config,'resultHook'),false);assert.equal(config.captions.length,0);
 const html=filmHtml(config);assert(!html.includes('id="result-hook"'));
 assert.match(html,/id="scene-poster" data-start="0"/);assert.equal((html.match(/class="scene clip/g)||[]).length,33);
 const remix=JSON.parse(fs.readFileSync(new URL('../config/remix.json',import.meta.url)));assert.equal(Object.hasOwn(remix,'resultHook'),false);assert.equal(remix.duration,134.9);
});
test('默认只构建独立组件，并声明不使用参考作者音轨',()=>{
 const pkg=JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url)));
 assert.match(pkg.scripts.build,/export-component\.mjs orbit/);
 assert.equal(config.narrationPolicy.referenceAuthorAudioAllowed,false);
 assert.equal(config.actor,'assets/template-placeholder.svg');assert(!filmHtml(config).includes('<audio'));
});

test('用户命名同步到风格、包名和全部组件配置',()=>{
 const meta=JSON.parse(fs.readFileSync(new URL('../风格.json',import.meta.url)));assert.equal(meta.name,'nana mg 2');assert.equal(meta.id,'nana-mg-2');
 const pkg=JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url)));assert.equal(pkg.name,meta.id);
 for(const name of ['original','remix','components/orbit','components/poster','components/handoff','components/confirmation']){
  const c=JSON.parse(fs.readFileSync(new URL('../config/'+name+'.json',import.meta.url)));assert(c.id.startsWith(meta.id+'-'));
 }
});
