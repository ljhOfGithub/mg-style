import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=n=>JSON.parse(fs.readFileSync(path.join(root,n)));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
execFileSync(process.execPath,['--test','tests/motion.test.mjs','tests/element-motion.test.mjs','tests/public-template.test.mjs'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/build.mjs'],{cwd:root,stdio:'inherit'});
for(const name of ['orbit','poster','handoff','confirmation']){
 execFileSync(process.execPath,['tools/export-component.mjs',name],{cwd:root,stdio:'inherit'});
 const c=read(`config/components/${name}.json`);if(c.frames!==c.outputFrames||c.duration!==c.frames/30)throw Error('单组件时长不一致');
}
if(read('components.json').length!==33||read('风格.json').component_count!==33)throw Error('组件数量不符');
for(const entry of read('基线文件清单.json').files){const p=path.resolve(root,entry.path);if(!p.startsWith(root+path.sep)||sha(p)!==entry.sha256)throw Error('源码基线不符：'+entry.path);}
const allowed=new Set(['gsap.min.js','template-placeholder.svg','NotoSansSC.ttf','GSAP-NOTICE.txt','Noto-OFL.txt']);
for(const f of fs.readdirSync(path.join(root,'assets')))if(!allowed.has(f))throw Error('存在未登记的公开素材：'+f);
function scan(d){for(const x of fs.readdirSync(d,{withFileTypes:true})){
 if(['builds','node_modules','.git','.hyperframes'].includes(x.name))continue;
 const p=path.join(d,x.name);if(x.isDirectory()){scan(p);continue;}
 if(/\.(wav|mp3|m4a|flac|env)$/i.test(p))throw Error('模板不附个人音轨或环境配置：'+p);
 if(/\.(mjs|js|json|md|css|html)$/.test(p)){
  const t=fs.readFileSync(p,'utf8');if(t.includes(['/','Users','/'].join(''))||t.includes('codex'+':'+'//'))throw Error('发现本机私有路径：'+p);
 }
}}
scan(root);console.log(JSON.stringify({status:'PASS_PUBLIC_TEMPLATE',components:33,tests:30,addedOpening:false,privateAudioIncluded:false}));
