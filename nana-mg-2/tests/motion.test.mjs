import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import * as A from'../src/motion.mjs';import{filmHtml}from'../src/components.mjs';const c=JSON.parse(fs.readFileSync(new URL('../config/original.json',import.meta.url)));
test('33段无缺口覆盖4047帧',()=>{assert(A.validateConfig(c));assert.equal(c.scenes.length,33);for(let f=0;f<4047;f++)assert(A.sceneAt(f,c));});
test('计数真实采样锚点恢复，结束固定',()=>{const s=c.scenes[0];for(const[f,n]of[[30,123.6],[36,137.8],[45,138.8]])assert.equal(A.posterState(f,s).count,n);assert.equal(A.posterState(80,s).count,138.8);});
test('文档一居中移左，二自画外入场',()=>{assert.equal(A.documentState(330).leftX,550);assert(A.documentState(366).leftX<A.documentState(330).leftX);assert(A.documentState(345).rightX>1920);assert.equal(A.documentState(420).rightX,1020);});
test('字幕按钮在识别前不生成轨道',()=>{assert.equal(A.editorState(1150).recognized,0);assert.equal(A.editorState(1180).recognized,1);assert.equal(A.editorState(1230).subtitleOut,0);assert.equal(A.editorState(1270).subtitleOut,1);});
test('导出分离中MP4退白与SRT移位单独计时',()=>{assert.equal(A.exportState(1577).mp4Opacity,0);assert.equal(A.exportState(1584).mp4Opacity,1);assert(A.exportState(1620).srtX>A.exportState(1650).srtX);assert.equal(A.exportState(1680).mp4Opacity,0);});
test('六卡真实公转并聚合，不使用整图旋转',()=>{const a=A.orbitState(1752,0),b=A.orbitState(1776,0);assert(a.x!==b.x&&a.y!==b.y);assert.equal(A.orbitState(1827,0).opacity,0);assert(A.orbitState(1836,0).ready>.99);});
test('附件先加纸页后收为徽标再交补充图',()=>{assert.equal(A.handoffState(2076).paper,0);assert(A.handoffState(2110).paper>.99);assert.equal(A.handoffState(2155).collapse,1);assert.equal(A.handoffState(2180).extra,1);});
test('环形路径节点分组与光束独立',()=>{assert.equal(A.pipelineState(2682).draw,0);const v=A.pipelineState(2700);assert(v.nodes[0]>v.nodes[3]);assert(A.pipelineState(2720).theta!==v.theta);});
test('返工曲线到直线有真实中间状态',()=>{assert.equal(A.reworkState(2990).beam,0);assert(A.reworkState(3012).beam>0&&A.reworkState(3012).beam<1);assert.equal(A.reworkState(3031).beam,1);assert(A.reworkState(3005).cross>0);});
test('源粒子确定性与任意时间可回跳',()=>{const a=A.particleState(2978,51);A.particleState(3000,51);assert.deepEqual(A.particleState(2978,51),a);assert.notDeepEqual(A.particleState(2978,50),a);});
test('风格墙有左右视差并非一张图平移',()=>{const a=A.wallState(3250),b=A.wallState(3270);assert(a.x!==b.x);assert(a.yaw!==b.yaw);const html=filmHtml(c);assert.equal((html.match(/class="wall-tile"/g)||[]).length,84);});
test('三选一抬B/压暗两侧，退回后恢复',()=>{assert(A.galleryState(3336,1).scale>1);assert(A.galleryState(3336,0).opacity<1);assert(A.galleryState(3360,1).reject);assert.equal(A.galleryState(3390,0).opacity,1);});
test('终端由右入并实际移左放大，截图是局部',()=>{const a=A.terminalState(3744),b=A.terminalState(3786);assert(b.x<a.x);assert(b.scale>a.scale);assert.equal(c.media.length,1);const m=c.media[0];assert.equal(m.sourceFrame,3795);assert(m.crop[2]-m.crop[0]<1000);});
test('全长HTML不含整源播放器或他人图像',()=>{const html=filmHtml(c);assert(!html.includes('<video'));assert(!html.includes('NANA'));assert(!html.includes('nana'));assert.equal((html.match(/class="scene clip/g)||[]).length,33);assert.equal((html.match(/id="caption"/g)||[]).length,1);});
test('源中Remotion仅内容标签，工程实际暂停GSAP/HF编排',()=>{assert(c.content.skills.includes('Remotion'));assert(!fs.readFileSync(new URL('../tools/build.mjs',import.meta.url),'utf8').includes('remotion'));});


test('独立HTML执行后把暂停时间线登记到真实组件ID',async()=>{
 const {mkdtempSync,readFileSync}=await import('node:fs');
 const {tmpdir}=await import('node:os');
 const {join}=await import('node:path');
 const {spawnSync}=await import('node:child_process');
 const {fileURLToPath}=await import('node:url');
 const output=mkdtempSync(join(tmpdir(),'mg-timeline-registration-'));
 const run=spawnSync(process.execPath,[fileURLToPath(new URL('../tools/build.mjs',import.meta.url)),'--out',output],{encoding:'utf8'});
 assert.equal(run.status,0,run.stderr);
 const html=readFileSync(join(output,'index.html'),'utf8');
 const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/^import[^;]+;/,'');
 const timeline={to(){return this;}};
 const win={addEventListener(){}};let initialDraws=0;
 const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 await new AsyncFunction('window','document','gsap','createRenderer',script)(win,{fonts:{ready:Promise.resolve()}},{timeline:()=>timeline},()=>()=>initialDraws++);
 assert.equal(win.__timelines[c.id],timeline);
 assert.equal(initialDraws,1);
});
