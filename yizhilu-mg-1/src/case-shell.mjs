// 真实操作视频槽与独立说明卡；内容、时窗和角色均由调用方注入。
export const shellCSS = `
:scope{position:absolute;inset:0;background:#f7f6f0;color:#101820;font-family:inherit;overflow:hidden}
*{box-sizing:border-box}h1,h2,p{margin:0}.case-header{position:absolute;left:52px;top:18px;font-size:27px;font-weight:700;letter-spacing:1px}.case-header small{font-size:18px;color:#477568;margin-left:24px}.case-media{position:absolute;left:30px;top:68px;width:1860px;height:975px;overflow:hidden;border:2px solid #101820;border-radius:14px;box-shadow:6px 7px 0 #101820}.ip-replacement{position:absolute;left:1522px;top:70px;width:363px;height:381px;background:#f7f6f0;border:3px solid #101820;border-radius:56px;overflow:hidden;box-shadow:4px 6px 0 #101820}.ip-replacement .actor-slot{position:absolute;inset:0}.note-card{position:absolute;left:67px;bottom:117px;width:650px;padding:20px 25px;background:#fff;border:3px solid #101820;border-radius:17px;box-shadow:7px 8px 0 #101820;transform-origin:bottom left}.note-card h2{font-size:29px;line-height:1.25}.note-card .eyebrow{font-size:16px;color:#387f69;letter-spacing:1px;margin-bottom:8px}.note-card ul{margin:10px 0 0;padding:0;list-style:none}.note-card li{font-size:22px;line-height:1.55}.note-card li:before{content:'✓';display:inline-block;color:#20aa7d;width:28px}.note-card li.warn:before{content:'!';color:#c35a6b}.caption{position:absolute;left:260px;right:260px;bottom:0;min-height:36px;display:flex;justify-content:center;align-items:center;padding:3px 18px;font-size:30px;font-weight:700;line-height:1;background:#101820;color:white;border-radius:10px;text-align:center;z-index:100}.chapter{position:absolute;inset:0;background:#07181b;color:#f7f6f0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px}.chapter small{color:#66c5a7;font-size:20px;letter-spacing:5px}.chapter h1{font-size:78px}.chapter p{font-size:26px;color:#a5b9b5}.outro{position:absolute;left:210px;top:300px;width:1390px;min-height:290px;background:white;border:3px solid #101820;border-radius:35px;box-shadow:10px 12px 0 #101820;padding:50px 55px;transform-origin:center}.outro h1{font-size:61px;max-width:1080px}.outro p{font-size:30px;margin-top:24px}.outro .tag{display:inline-block;background:#f5d65b;padding:10px 22px;border:2px solid #101820;border-radius:50px;font-size:27px;margin-top:27px}.outro-tabs{position:absolute;left:100px;top:78px;display:flex;gap:25px}.outro-tabs span{padding:12px 20px;border:2px solid #101820;background:white;border-radius:30px;font-size:25px;box-shadow:3px 4px 0 #101820}
`;
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function shellMarkup(c) {
  if(c.kind==='chapter')return `<div class="chapter" id="chapter"><small>${esc(c.kicker||'ANTIGRAVITY · PRACTICAL GUIDE')}</small><h1>${esc(c.title)}</h1><p>${esc(c.subtitle||'')}</p></div>`;
  if(c.kind==='ending')return `<div class="outro-tabs">${['汉化与用量看板','外部浏览器','原生斜杠命令'].map(x=>`<span>${x} ✓</span>`).join('')}</div><div class="outro" id="outro"><h1>${esc(c.title||'让反重力真正顺手')}</h1><p>${esc(c.subtitle||'汉化、额度看板、浏览器与命令，按需组合使用。')}</p><span class="tag">继续探索 AI 实用技巧</span></div><div class="ip-replacement"><div class="actor-slot">{{actor}}</div></div>`;
  const n=c.note,s=1860/992;
  const boxStyle=b=>`left:${30+(b[0]-16)*s}px;top:${68+(b[1]-8)*s}px;width:${b[2]*s}px;height:${b[3]*s}px;bottom:auto;`;
  const actorBox=c.actorBox||[813,9,195,210];
  const noteStyle=n?.box?boxStyle(n.box)+'padding:15px 20px;':'';
  return `<div class="case-header">${esc(c.title)}<small>${esc(c.kicker||'原片真实操作 · 连续原速')}</small></div><div class="case-media">{{caseclip}}</div><div class="ip-replacement" id="actor-mask" style="${boxStyle(actorBox)}"><div class="actor-slot">{{actor}}</div></div>${(c.packagingCovers||[]).map((v,i)=>`<div id="cover${i}" style="position:absolute;${boxStyle(v.box)}background:#fff;border-radius:18px;visibility:hidden"></div>`).join('')}${n?`<div class="note-card" id="note" style="${noteStyle}"><div class="eyebrow">${esc(n.label||'操作要点')}</div><h2 style="font-size:${n.compact?25:27}px">${esc(n.title)}</h2><ul>${n.lines.map((x,i)=>`<li style="font-size:${n.compact?19:21}px" id="line${i}"${n.warn?' class="warn"':''}>${esc(x)}</li>`).join('')}</ul></div>`:''}`;
}
export function updateShell(root,t,c) {
  const clamp=x=>Math.min(1,Math.max(0,x));
  const phase=(a,b)=>clamp((t-a)/(b-a));
  if(c.kind==='chapter'){
    // 源章节页确有短暂显隐；文字轻微位移和对比增强只用于该类型。
    const e=root.querySelector('#chapter');const u=phase(c.start,c.start+.16);const v=phase(c.end-.17,c.end);
    e.style.opacity=String(u*(1-v));e.style.transform=`translateY(${12*(1-u)}px)`;
  }
  const boxAt=(rows,time)=>{let result=rows?.[0]?.box;for(const row of rows||[]){if(row.time>time)break;result=row.box;}return result;};
  const applyBox=(el,b)=>{if(!el||!b)return;const s=1860/992;el.style.left=(30+(b[0]-16)*s)+'px';el.style.top=(68+(b[1]-8)*s)+'px';el.style.width=b[2]*s+'px';el.style.height=b[3]*s+'px';};
  applyBox(root.querySelector('#actor-mask'),boxAt(c.actorBoxTrack,t));
  (c.packagingCovers||[]).forEach((v,i)=>{root.querySelector('#cover'+i).style.visibility=t>=v.start&&t<v.end?'visible':'hidden';});
  if(c.note){
    // 改编 nana-mg-1 Scene.animate 的 before/after/start/duration 动作骨架。
    // 入退场独立事件；只保留对应源说明卡的短移，不引入统一透明度轨。
    const sample=event=>{
      const u=clamp((t-event.start)/event.duration);
      const v=event.ease==='power2.in'?u*u:1-(1-u)*(1-u);
      return Object.fromEntries(Object.keys(event.before).map(k=>[k,event.before[k]+(event.after[k]-event.before[k])*v]));
    };
    const entry=c.note.enter||{start:c.note.at??c.start,duration:.25,before:{x:0,y:52,rotation:-2},after:{x:0,y:0,rotation:0},ease:'power2.out'};
    const a=sample(entry),b=c.note.exit?sample(c.note.exit):{x:0,y:0,rotation:0};
    const n=root.querySelector('#note');applyBox(n,boxAt(c.note.boxTrack,t));
    n.style.visibility=t>=entry.start?'visible':'hidden';n.style.transform=`translate(${a.x+b.x}px,${a.y+b.y}px) rotate(${a.rotation+b.rotation}deg)`;
    c.note.lines.forEach((_,i)=>{const e=root.querySelector('#line'+i);const at=c.note.lineTimes?.[i]??(c.note.at??c.start)+.15+i*.4;e.style.visibility=t>=at?'visible':'hidden';});
  }
  if(c.kind==='ending'){
    const u=phase(c.start+.08,c.start+.45);const e=root.querySelector('#outro');e.style.visibility=u>0?'visible':'hidden';e.style.transform=`translateY(${100*(1-u)}px) rotate(${3*(1-u)}deg)`;
  }
}
