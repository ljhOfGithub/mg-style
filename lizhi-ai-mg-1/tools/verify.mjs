import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';import {spawnSync} from 'node:child_process';
import {exportComponent} from '../runtime/core.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const assert=(ok,message)=>{if(!ok)throw Error(message);};
const meta=read('风格.json'),catalog=read('components/catalog.json').components;
assert(meta.id==='lizhi-ai-mg-1'&&meta.name==='栗知AI mg 1','风格命名不一致');
assert(meta.engine==='hyperframes'&&meta.component_count===20&&catalog.length===20,'组件数量或引擎不符');
assert(meta.distribution==='public-components','公开范围错误');
assert(new Set(catalog.map(x=>x.id)).size===20,'组件ID重复');
assert(meta.reference_source.url==='https://www.douyin.com/video/7709356610077871403','正式来源不一致');
assert(meta.reference_source.video_id==='7709356610077871403','作品号不符');
assert(fs.readFileSync(path.join(root,'README.md'),'utf8').includes(']('+meta.reference_source.url+')'),'README缺少正式来源');
const test=spawnSync(process.execPath,['tests/behavior.mjs'],{cwd:root,encoding:'utf8'});
process.stdout.write(test.stdout||'');process.stderr.write(test.stderr||'');assert(test.status===0,'行为测试失败');
let exportsCount=0;
for(const component of catalog){
 for(const file of ['scene.mjs','index.mjs','preview.mjs','schema.json','default.json','README.md'])assert(fs.existsSync(path.join(root,'components',component.id,file)),component.id+'缺少'+file);
 const result=await exportComponent(path.join(root,'exports','verify-'+component.id),{component:component.id});
 assert(result.frame_count>0&&result.source_duration>0,'无效导出');
 const modules=fs.readdirSync(path.join(result.project,'components')).filter(x=>x!=='catalog.json');
 assert(modules.length===1&&modules[0]===component.id,'单组件夹带其他场景');exportsCount++;
}
for(const example of ['default','alternate']){
 const result=await exportComponent(path.join(root,'exports','example-'+example),read('examples/'+example+'.json'));
 assert(result.frame_count>0,'示例导出失败');exportsCount++;
}
const previews=read('docs/previews.json');
for(const item of previews.images)assert(sha(path.join(root,item.path))===item.sha256,'通用预览哈希不符 '+item.path);
const ocr=read(previews.ocr);assert(ocr.length===previews.ocr_records&&!ocr.some(x=>'error'in x),'预览OCR不全');
const imageAllow=new Set(previews.images.map(x=>x.path));
const ignored=new Set(['exports','dist','.hyperframes','.git','node_modules']);const files=[];
function scan(directory){for(const ent of fs.readdirSync(directory,{withFileTypes:true})){if(ignored.has(ent.name))continue;const file=path.join(directory,ent.name),relative=path.relative(root,file).split(path.sep).join('/');assert(!ent.isSymbolicLink(),'公开包不可含符号链接');if(ent.isDirectory()){assert([...ent.name].every(c=>c.charCodeAt(0)<128),'目录不是ASCII '+relative);scan(file);continue;}
 files.push(relative);
 assert(!/\.(wav|mp3|flac|m4a|ogg|aac|aif|aiff|opus)$/i.test(file),'仓库不可包含音频 '+relative);
 if(/\.(png|jpe?g|webp)$/i.test(file))assert(imageAllow.has(relative),'未登记公开图片 '+relative);
 if(/\.(mjs|js|json|md|py|html|css|txt|svg)$/i.test(file)){
  const text=fs.readFileSync(file,'utf8'),homePrefix=['','Users',''].join('/'),windowsPrefix='C:'+String.fromCharCode(92)+'Users'+String.fromCharCode(92);
  assert(!text.includes(homePrefix)&&!text.includes(windowsPrefix),'含本机绝对路径 '+relative);
  assert(!['approved-'+'tight.png','本人完整'+'原速旁白','data:image/'+'png;base64'].some(x=>text.includes(x)),'含私人媒体标记 '+relative);
  if(file.endsWith('.md'))for(const match of text.matchAll(/\]\(([^)]+)\)/g)){const link=match[1];if(link.includes('://')||link.startsWith('#'))continue;assert(fs.existsSync(path.resolve(path.dirname(file),link.split('#')[0].replace(/^<|>$/g,''))),'失效本地链接 '+relative+' '+link);}
 }
}}
scan(root);
const baseline=path.join(root,'基线文件清单.json');if(fs.existsSync(baseline))for(const item of read('基线文件清单.json').files){const file=path.resolve(root,item.path);assert(file.startsWith(root+path.sep)&&fs.existsSync(file)&&sha(file)===item.sha256,'基线不符 '+item.path);}
const result={status:'PASS',scope:'源码、参数行为、独立导出及公开资源边界；非任意输入动态审美保证',components:20,independent_exports:20,example_exports:2,behavior_combinations:64,cta_pointer_regression:true,media_replacement:true,standalone_rebuild:true,public_audio_files:0,preview_ocr_records:ocr.length,files:files.filter(x=>!['基线文件清单.json','docs/public-validation.json','docs/package-audit.json'].includes(x)).length};
fs.writeFileSync(path.join(root,'docs/public-validation.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
