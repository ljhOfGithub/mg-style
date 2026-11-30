import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {build,base} from '../build-example.mjs';
const read=f=>JSON.parse(fs.readFileSync(path.join(base,f),'utf8'));
const meta=read('风格.json');assert.equal(meta.component_count,4);
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'yizhilu-mg-verify-'));
let checked=0;
for(const file of ['example','commands','brief','chapter']){
  const config=read(`config/${file}.json`);
  const out=path.join(temporary,file),r=build(config,out);
  assert(!r.html.includes('{{actor}}'));assert(!r.html.includes('{{caseclip}}'));
  assert(fs.existsSync(path.join(out,'assets/actor.svg')));
  assert(!r.html.includes('/Users/'));checked++;
}
const defaultHTML=build(read('config/example.json'),path.join(temporary,'default')).html;
assert.equal(defaultHTML,fs.readFileSync(path.join(base,'example/index.html'),'utf8'));
const changed=build({...read('config/example.json'),mainTool:'另一个工具 <测试>',features:['项目A','项目B','项目C','项目D'],motion:{codexEnterAngle:-25},timing:{0:0,4:6,17.9:22}},path.join(temporary,'changed')).html;
assert(changed.includes('另一个工具 &lt;测试&gt;'));assert(changed.includes('项目D'));assert(changed.includes('"codexEnterAngle":-25'));
for(const input of [{scene:'missing'},{scene:'opening',duration:0},{scene:'opening',sourceStart:'invalid'},{scene:'opening',timing:{0:2,4:1}},{scene:'shell',kind:'case',duration:2,title:'自有案例'}])assert.throws(()=>build(input,path.join(temporary,'invalid')));
for(const row of read('docs/source-manifest.json').files){
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(base,row.path))).digest('hex'),row.sha256,row.path);
}
console.log(JSON.stringify({status:'PASS',components:4,example_builds:checked,content_and_timing_replacement:true,invalid_inputs_rejected:5,default_html:'identical',personal_media_included:false}));
