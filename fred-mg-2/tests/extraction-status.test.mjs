import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import{extractionBuildStatus}from'../src/extraction-status.mjs';
const meta=JSON.parse(fs.readFileSync(new URL('../风格.json',import.meta.url)));
test('当前被否决实现默认不能构建为合格原片提取',()=>{assert.equal(meta.extraction.status,'REJECTED_IMPLEMENTATION');assert.equal(meta.extraction.ready_for_recreation,false);assert.throws(()=>extractionBuildStatus(meta),/提取尚未完成/);});
test('显式历史预览也保留否决身份',()=>{assert.equal(extractionBuildStatus(meta,true),'REJECTED_LEGACY_PREVIEW');});
test('技术执行与候选减少不能替代原片提取核验',()=>{assert.throws(()=>extractionBuildStatus({automatic_review:{execution_exit:0},extraction:{status:'VERIFIED_SOURCE_EXTRACTION',ready_for_recreation:false}}),/提取尚未完成/);assert.equal(extractionBuildStatus({extraction:{status:'VERIFIED_SOURCE_EXTRACTION',ready_for_recreation:true}}),'BUILT_SOURCE_EXTRACTION');});
