import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=n=>JSON.parse(fs.readFileSync(path.join(root,n)));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
execFileSync(process.execPath,['--test','tests/public-components.test.mjs'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/build.mjs','--config','examples/neutral.json','--out','builds/neutral'],{cwd:root,stdio:'inherit'});
if(read('components/catalog.json').components.length!==34||read('风格.json').component_count!==34)throw Error('组件数量不符');
for(const entry of read('基线文件清单.json').files){const p=path.resolve(root,entry.path);if(!p.startsWith(root+path.sep)||sha(p)!==entry.sha256)throw Error('源码基线不符：'+entry.path);}
function scan(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){
 if(['builds','node_modules','.git','.hyperframes'].includes(e.name))continue;
 const p=path.join(d,e.name);if(e.isDirectory()){scan(p);continue;}
 if(/\.(png|jpe?g|webp|mp4|wav|mp3|m4a|otf|ttf)$/i.test(p))throw Error('公开source-only包不附带媒体：'+p);
 if(/\.(mjs|js|json|md|py|html|css)$/.test(p)){
  const t=fs.readFileSync(p,'utf8');
  if(t.includes(['/','Users','/'].join(''))||t.includes('codex'+':'+'//')||t.includes('data'+':'+'image/'))throw Error('发现私有路径或内嵌媒体：'+p);
 }
}}
scan(root);
console.log(JSON.stringify({status:'PASS_SOURCE_ONLY',components:34,tests:5,rendered:false,thirdPartyMediaIncluded:false}));
