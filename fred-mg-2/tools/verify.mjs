import fs from'node:fs';import{execFileSync}from'node:child_process';import{fileURLToPath}from'node:url';import path from'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),read=p=>JSON.parse(fs.readFileSync(path.join(root,p))),meta=read('风格.json'),library=read('components/library.json'),catalog=read('components/catalog.json');
if(meta.component_count!==library.components.length||catalog.components.length!==library.components.length)throw Error('组件索引与定义数量不一致');
if(new Set(library.components.map(c=>c.id)).size!==library.components.length)throw Error('组件ID重复');
if(library.source.url!==meta.reference_source.url)throw Error('来源索引不一致');
execFileSync(process.execPath,['--test','tests/style.test.mjs'],{cwd:root,stdio:'inherit'});
console.log(JSON.stringify({status:'REUSABLE_STYLE_STRUCTURE_CHECKED',components:library.components.length,source:library.source.url,fullVideoRequired:false,rendered:false}));
