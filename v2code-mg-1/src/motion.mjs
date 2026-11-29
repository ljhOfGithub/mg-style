// Deterministic clamp/lerp, per-object cues and scene groups adapt mg-styles-15 01-flat-vector.
// Entry actions and timings come from this reference; no borrowed overshoot, wipes or characters.
export const clamp=(p,a=0,b=1)=>Math.max(a,Math.min(b,p));
export const lerp=(a,b,p)=>a+(b-a)*p;
export const smooth=p=>(p=clamp(p))*p*(3-2*p);
export const inv=(a,b,x)=>clamp((x-a)/(b-a));
export const cue=(t,at,d=.25)=>smooth(inv(at,at+d,t));
export function keyedValue(keys,frame){if(frame<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++){const[a,x]=keys[i-1],[b,y]=keys[i];if(frame<=b)return lerp(x,y,smooth(inv(a,b,frame)));}return keys.at(-1)[1];}
export function mixColor(a,b,p){p=clamp(p);const rgb=h=>h.replace('#','').match(/../g).map(x=>parseInt(x,16));return '#'+rgb(a).map((x,i)=>Math.round(lerp(x,rgb(b)[i],p)).toString(16).padStart(2,'0')).join('');}
const curveCache=new Map();
function cubicAt(q,t){const u=1-t;return [0,1].map(i=>u*u*u*q[i]+3*u*u*t*q[i+2]+3*u*t*t*q[i+4]+t*t*t*q[i+6]);}
function curveParameter(q,p){const key=q.join(','),n=80;let table=curveCache.get(key);if(!table){let last=cubicAt(q,0),length=0;table=[0];for(let i=1;i<=n;i++){const next=cubicAt(q,i/n);length+=Math.hypot(next[0]-last[0],next[1]-last[1]);table.push(length);last=next;}curveCache.set(key,table);}const length=table.at(-1);if(!length)return 0;const distance=clamp(p)*length;let i=1;while(i<n&&table[i]<distance)i++;return ((i-1)+(distance-table[i-1])/(table[i]-table[i-1]||1))/n;}
/** 按弧长比例裁出三次曲线；不同长度都保留同样的中间进度。 */
export function revealCurve(q,p){const t=curveParameter(q,p),a=[lerp(q[0],q[2],t),lerp(q[1],q[3],t)],b=[lerp(q[2],q[4],t),lerp(q[3],q[5],t)],d=[lerp(q[4],q[6],t),lerp(q[5],q[7],t)],e=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],f=[lerp(b[0],d[0],t),lerp(b[1],d[1],t)];return[q[0],q[1],...a,...e,lerp(e[0],f[0],t),lerp(e[1],f[1],t)];}
export function curvePoint(q,p){return cubicAt(q,curveParameter(q,p));}
export function sceneAt(c,t){return c.scenes.find(s=>t>=s.start&&t<s.end)||c.scenes.at(-1);}
export function hookState(t,o={}){return{oldNumber:Math.round((o.oldValue??3)*cue(t,.18,.7)),oldAlpha:cue(t,.16,.25),strike:cue(t,1.75,.35),codex:cue(t,2.32,.3),icons:[0,1,2,3].map(i=>cue(t,2.82+i*.16,.25)),newAlpha:cue(t,o.newCardAt??4.18,o.newCardDuration??.3),branches:[0,1,2,3].map(i=>cue(t,6.05+i*.1,.4)),tag:cue(t,6.3,.25)};}
export function storyboardState(t,o={}){const inputAt=o.inputAt??1.45,start=o.cardsAt??2.5;return{input:cue(t,inputAt,.24),links:(o.shots||[1,2,3,4]).map((_,i)=>cue(t,(o.linksAt??start)+i*(o.cardStagger??.21),o.linkDuration??.28)),cards:(o.shots||[1,2,3,4]).map((_,i)=>cue(t,start+i*(o.cardStagger??.21),o.cardDuration??.28)),timeline:cue(t,o.timelineAt??4.5,.25),segments:(o.shots||[1,2,3,4]).map((_,i)=>cue(t,(o.timelineAt??4.5)+.15+i*.2,.25)),check:cue(t,(o.timelineAt??4.5)+1.0,.2)};}
export function voiceState(t,o={}){const text=o.draft||'',progress=cue(t,o.typeAt??2.05,o.typeDuration??.75),frame=Math.round(t*30);return{typed:progress===1?text.length:Math.floor(text.length*progress),textAlpha:cue(t,o.textAt??1.95,.25),cursor:Math.floor(t*3)%2===0,wave:cue(t,o.waveAt??2.7,.3),phase:t*2.4,sliders:[0,1,2].map(i=>cue(t,o.sliderStarts?.[i]??(3.15+i*.22),o.sliderDuration??.25)),sliderX:[0,1,2].map(i=>o.sliderFrameKeys?.[i]?clamp(keyedValue(o.sliderFrameKeys[i],frame)):(o.sliderBase||[.62,.55,.35])[i]+(o.sliderSwing||[.10,.06,.05])[i]*Math.sin(Math.max(0,t-4)*[1.1,.9,1.3][i])),result:cue(t,5.9,.25)};}
export function waveform(t,i,{count=75,amplitude=55}={}){const u=i/(count-1),carrier=Math.abs(Math.sin(u*28+t*1.4)*Math.cos(u*12-t*.8));return 4+amplitude*(.15+.85*carrier);}
export function codeState(t,o={}){const text=(o.lines||[]).join('\n'),q=cue(t,1.15,1.2);return{block:cue(t,1,.25),characters:q===1?text.length:Math.floor(text.length*q),assetBox:cue(t,o.assetBoxAt??2.5,o.assetBoxDuration??.3),assets:[0,1,2].map(i=>cue(t,(o.assetsAt??2.5)+i*(o.assetStagger??.25),o.assetDuration??.3)),render:cue(t,4.65,.25),progress:cue(t,4.8,1.3)};}
export function captionState(t,o={}){const tokens=o.tokens||[],f=Math.round(t*30);return{wave:cue(t,1.45,.3),words:tokens.map((_,i)=>o.wordFrameStarts?cue(f,o.wordFrameStarts[i],o.wordFrames??8):cue(t,2.95+i*.09,.24)),highlight:tokens.map((_,i)=>o.highlightFrameStarts?(o.highlightFrameStarts[i]===null?0:cue(f,o.highlightFrameStarts[i],o.highlightFrames??7)):(i===2?cue(t,4.1,.2):i>=4?cue(t,4.3+(i-4)*.12,.2):0)),playhead:o.playheadFrames?inv(...o.playheadFrames,f):clamp((t-2.9)/2.8),result:cue(t,5.15,.25)};}
export function hubState(t,o={}){const f=Math.round(t*30),thumbnails=Array.from({length:o.batchCount??12},(_,i)=>o.birthFrames?cue(f,o.birthFrames[i],o.settleFrames??6):cue(t,5.25+i*(2/(o.batchCount??12)),.18));return{oldNodes:[0,1,2,3,4].map(i=>cue(t,.2+i*.19,.22)),oldLinks:cue(t,1,.8),oldAlpha:1-cue(t,3.1,.45),hub:cue(t,3.15,.3),tools:[0,1,2,3].map(i=>cue(t,(o.toolsAt??3.45)+i*(o.toolStagger??.13),o.toolDuration??.25)),linked:[0,1,2,3].map(i=>cue(t,(o.linksAt??3.65)+i*(o.linkStagger??.14),o.linkDuration??.4)),markers:[0,1,2,3].map(i=>({opacity:o.markerPeriod?cue(t,o.markersAt??4.1,.2):0,progress:1-((Math.max(0,t-(o.markersAt??4.1))/(o.markerPeriod??1)+(o.markerPhases?.[i]??i*.25))%1)})),count:o.birthFrames?thumbnails.filter(p=>p>0).length:Math.floor(clamp((t-5.25)/2)*(o.batchCount??12)),thumbnails,thumbnailY:thumbnails.map(p=>p===1?0:-(o.entryDy??0)*(1-p)),showCount:t>=(o.countAt??5.2)};}
export function calloutState(t,o={}){const word=o.keyword||'我要',q=cue(t,2.0,.45),f=Math.round(t*30);return{icons:[0,1,2,3].map(i=>cue(t,.15+i*.12,.25)),card:cue(t,1.9,.25),typed:o.characterFrames?o.characterFrames.filter(n=>f>=n).length:(q===1?word.length:Math.floor(word.length*q)),save:cue(t,3.0,.3),starFill:cue(t,o.starAt??3.9,o.starDuration??.2),starRings:(o.starPulseFrames||[]).map(n=>({progress:inv(n,n+(o.starPulseDuration??18),f),opacity:f>n&&f<n+(o.starPulseDuration??18)?1-inv(n,n+(o.starPulseDuration??18),f):0}))};}
export function validate(c) {
  if (!c.scenes?.length || !Number.isInteger(c.frames) || c.frames < 1 || !Number.isFinite(c.duration) || c.fps !== 30) throw Error('Missing or invalid frames/scenes');
  if (c.width !== 720 || c.height !== 1280 || c.tools?.length !== 4) throw Error('This source layout needs 720x1280 and four tool slots');
  if (Math.abs(c.frames / c.fps - c.duration) > 1e-6) throw Error('Frame/duration mismatch');
  let end = 0;
  const kinds = ['hook', 'storyboard', 'voice', 'code', 'captions', 'pipeline', 'outro'];
  for (const s of c.scenes) {
    if (!kinds.includes(s.kind)) throw Error('Unknown component');
    if (Math.abs(s.start - end) > 1e-6 || s.end <= s.start) throw Error('Timeline gap/overlap');
    if (s.kind === 'storyboard' && (s.shots?.length !== 4 || s.shots.some(q => !(q.duration > 0)))) throw Error('Need four positive shot durations');
    if (s.kind === 'voice' && s.controls?.length !== 3) throw Error('Need three control labels');
    if (s.kind === 'code' && s.assets?.length !== 3) throw Error('Need three material labels');
    if (s.kind === 'captions' && s.tokens?.length !== 6) throw Error('Need six timed tokens');
    if (s.kind === 'pipeline' && (s.oldNodes?.length !== 5 || !Number.isInteger(s.batchCount) || s.batchCount < 1 || s.batchCount > 12)) throw Error('Need five old nodes and 1..12 output cards');
    end = s.end;
  }
  if (Math.abs(end - c.duration) > 1e-6) throw Error('Wrong duration');
  return c;
}
