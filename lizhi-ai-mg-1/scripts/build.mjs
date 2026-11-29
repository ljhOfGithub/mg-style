import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {exportComponent} from '../runtime/core.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2),get=k=>args[args.indexOf(k)+1];
const output=get('--output');if(!args.includes('--output')||!output)throw Error('请提供 --output 输出目录');
let spec,mediaRoot=root;
if(args.includes('--config')){const f=path.resolve(get('--config'));spec=JSON.parse(fs.readFileSync(f));mediaRoot=path.dirname(f);}
else{if(!args.includes('--component'))throw Error('请提供 --component 或 --config');spec={component:get('--component')};}
if(args.includes('--media-root'))mediaRoot=path.resolve(get('--media-root'));
console.log(JSON.stringify(await exportComponent(output,spec,{mediaRoot}),null,2));
