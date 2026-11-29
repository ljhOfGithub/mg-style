import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {execFileSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.resolve(process.argv[2]||path.join(root,'dist/lizhi-ai-mg-1.zip'));
const policy=JSON.parse(fs.readFileSync(path.join(root,'package-files.json')));
const files=[];function collect(relative){const f=path.join(root,relative);if(relative.split(path.sep).some(x=>policy.exclude.includes(x)))return;const stat=fs.lstatSync(f);if(stat.isSymbolicLink())throw Error('公开包拒绝符号链接 '+relative);if(stat.isDirectory())for(const name of fs.readdirSync(f))collect(path.join(relative,name));else files.push(relative);}
for(const entry of policy.include)collect(entry);
for(const file of files){if(path.dirname(file).split(path.sep).some(x=>!Array.from(x).every(c=>c.charCodeAt(0)<128)))throw Error('公开包路径必须ASCII '+file);if(/\.(mjs|md|json|html|css|txt)$/.test(file)){const text=fs.readFileSync(path.join(root,file),'utf8');if((/\/Users\/[^/]+\//.test(text)||['approved-'+'tight.png','本人完整'+'原速旁白','data:image/'+'png;base64'].some(s=>text.includes(s))))throw Error('公开包出现私有路径/媒体 '+file);}}
fs.mkdirSync(path.dirname(output),{recursive:true});
const py=`import json,zipfile,sys,pathlib\nr=pathlib.Path(sys.argv[1]);out=sys.argv[2];files=json.loads(sys.stdin.read())\nwith zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:\n for f in files:z.write(r/f,'lizhi-ai-mg-1/'+f)\n`;
execFileSync('python3',['-c',py,root,output],{input:JSON.stringify(files)});
fs.writeFileSync(path.join(path.dirname(output),'package-manifest.json'),JSON.stringify({format:'lizhi-public-package@1',files,contains_private_assets:false},null,2));console.log(JSON.stringify({output,files:files.length,privateAssets:false}));
