import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {openingMarkup,openingCSS,updateOpening} from './src/opening.mjs';
import {commandsMarkup,commandsCSS,updateCommands} from './src/commands.mjs';
import {shellMarkup,shellCSS,updateShell} from './src/case-shell.mjs';
import {briefMarkup,briefCSS,updateBrief} from './src/brief.mjs';
export const base=path.dirname(fileURLToPath(import.meta.url));
const choices={opening:[openingMarkup,openingCSS,updateOpening],commands:[commandsMarkup,commandsCSS,updateCommands],shell:[shellMarkup,shellCSS,updateShell],brief:[briefMarkup,briefCSS,updateBrief]};
export function build(config,output=path.join(base,'example')){
  const duration=config.duration??17.9,sourceStart=config.sourceStart??0;
  const [markup,css,update]=choices[config.scene||'opening']??[];
  if(!markup)throw Error('scene 必须为 opening、commands、shell 或 brief');
  if(!Number.isFinite(duration)||duration<=0||duration>180)throw Error('duration 必须在 0–180 秒之间');
  if(!Number.isFinite(sourceStart))throw Error('sourceStart 必须为有限秒数');
  const knots=Object.entries(config.timing||{}).map(([s,t])=>[Number(s),t]).sort((a,b)=>a[0]-b[0]);
  if(knots.some(([s,t],i)=>!Number.isFinite(s)||!Number.isFinite(t)||(i>0&&t<=knots[i-1][1])))throw Error('timing 必须按原片秒数与输出秒数同时递增');
  let body=markup(config).replaceAll('{{actor}}','<img class="actor-image" src="assets/actor.svg" alt="可替换人物素材槽"/>');
  fs.mkdirSync(path.join(output,'assets'),{recursive:true});
  for(const f of ['actor.svg','cn.otf','Noto-OFL.txt','gsap.min.js']){
    const from=path.join(base,'example/assets',f),to=path.join(output,'assets',f);
    if(path.resolve(from)!==path.resolve(to))fs.copyFileSync(from,to);
  }
  if(body.includes('{{caseclip}}')){
    if(!config.media)throw Error('真实操作槽需要 media 指向自有本地视频');
    const media=path.resolve(base,config.media);
    if(!fs.statSync(media).isFile())throw Error('media 不是文件');
    const name='case-media'+path.extname(media);
    fs.copyFileSync(media,path.join(output,'assets',name));
    body=body.replaceAll('{{caseclip}}',`<video class="clip" style="width:100%;height:100%;object-fit:contain" data-start="0" data-duration="${duration}" data-track-index="1" src="assets/${name}" muted playsinline></video>`);
  }
  const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><script src="assets/gsap.min.js"></script><style>@font-face{font-family:CN;src:url(assets/cn.otf)}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#f7f6f0}#root{position:absolute;inset:0;width:1920px;height:1080px;font-family:CN}${shellCSS}${css}.actor-image{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="${duration}" data-width="1920" data-height="1080">${body}</div><script>const config=${JSON.stringify(config).replaceAll('<','\\u003c')};const root=document.getElementById('root');const update=${update.toString()};const clock={t:0};const tl=gsap.timeline({paused:true});tl.to(clock,{t:${duration},duration:${duration},ease:'none',onUpdate(){update(root,${sourceStart}+clock.t,config)}},0);window.__timelines={main:tl};update(root,${sourceStart},config);</script></body></html>`;
  for(const f of ['hyperframes.json','DESIGN.md'])if(path.resolve(output)!==path.join(base,'example'))fs.copyFileSync(path.join(base,'example',f),path.join(output,f));
  fs.writeFileSync(path.join(output,'index.html'),html);
  return {html,duration,scene:config.scene||'opening'};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const config=JSON.parse(fs.readFileSync(path.resolve(process.argv[2]||path.join(base,'config/example.json')),'utf8'));
  const result=build(config,process.argv[3]?path.resolve(process.argv[3]):undefined);
  console.log(JSON.stringify({scene:result.scene,duration:result.duration,status:'已构建，尚未渲染'}));
}
