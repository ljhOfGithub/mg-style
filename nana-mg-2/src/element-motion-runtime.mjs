// 逐元素轨道只执行已登记的来源状态；不为缺少轨道的元素补默认淡入。
export const supportedTracks = new Set(['x','y','z','rx','ry','rz','sx','sy','alpha','blur','clipLeft','clipRight','clipTop','clipBottom','highlight']);
const defaults={x:0,y:0,z:0,rx:0,ry:0,rz:0,sx:1,sy:1,alpha:1,blur:0,clipLeft:0,clipRight:0,clipTop:0,clipBottom:0,highlight:0};
export function sampleTrack(keys,frame){
 if(!Array.isArray(keys)||!keys.length)throw Error('元素轨道不能为空');
 if(frame<=keys[0][0])return keys[0][1];
 for(let i=1;i<keys.length;i++){const [b,v]=keys[i],[a,u]=keys[i-1];if(frame<=b)return u+(v-u)*(frame-a)/(b-a);}
 return keys.at(-1)[1];
}
export function elementState(spec,frame){
 const state={...defaults};for(const[key,track]of Object.entries(spec.tracks??{})){if(!supportedTracks.has(key))throw Error('未知元素轨道：'+key);state[key]=sampleTrack(track,frame);}
 return state;
}
export function validateElementMotions(specs,scenes){
 const ids=new Set(),sceneIds=new Set(scenes.map(s=>s.id));
 for(const spec of specs){
  if(ids.has(spec.id)||!spec.id)throw Error('元素ID缺失或重复');ids.add(spec.id);
  if(!sceneIds.has(spec.scene)||!spec.selector)throw Error('元素未绑定场景或选择器：'+spec.id);
  for(const[key,track]of Object.entries(spec.tracks??{})){
   if(!supportedTracks.has(key)||!Array.isArray(track)||!track.length)throw Error('非法元素轨道：'+spec.id+'/'+key);
   let prev=-Infinity;for(const pair of track){if(pair.length!==2||!pair.every(Number.isFinite)||pair[0]<=prev)throw Error('关键帧必须升序且有限：'+spec.id+'/'+key);prev=pair[0];}
  }
 }
 return true;
}
const properties=['transform','opacity','visibility','filter','clipPath','transformOrigin','boxShadow'];
export function createElementMotionRenderer(specs){
 let applied=[];
 return {
  reset(){for(const[el,styles]of applied.reverse())for(const name of properties)el.style[name]=styles[name];applied=[];},
  apply(root,scene,frame){
   for(const spec of specs){if(spec.scene!==scene)continue;
    const matches=[...root.querySelectorAll(spec.selector)];
    const elements=spec.index==null?matches:matches.slice(spec.index,spec.index+1);
    for(const el of elements){
     const styles=Object.fromEntries(properties.map(k=>[k,el.style[k]]));applied.push([el,styles]);
     const v=elementState(spec,frame),has=key=>key in(spec.tracks??{});
     const mask=el.dataset?.motionMask?el.querySelector(el.dataset.motionMask):el;
     const visual=mask||el;if(visual!==el)applied.push([visual,Object.fromEntries(properties.map(k=>[k,visual.style[k]]))]);
     const geometric=['x','y','z','rx','ry','rz','sx','sy'].some(has);
     if(geometric){
      const computed=el.ownerDocument?.defaultView?.getComputedStyle(el);
      const base=spec.mode==='replace'?'':(el.style.transform||computed?.transform||'');
      el.style.transform=`${base==='none'?'':base} perspective(${spec.perspective??1600}px) translate3d(${v.x}px,${v.y}px,${v.z}px) rotateX(${v.rx}deg) rotateY(${v.ry}deg) rotateZ(${v.rz}deg) scale(${v.sx},${v.sy})`;
     }
     if(spec.origin)el.style.transformOrigin=spec.origin;
     if(has('alpha')){el.style.opacity=String(v.alpha);el.style.visibility=v.alpha<=0?'hidden':'visible';}
     if(has('blur'))visual.style.filter=`${visual.style.filter||''} blur(${v.blur}px)`;
     if(['clipLeft','clipRight','clipTop','clipBottom'].some(has))visual.style.clipPath=`inset(${v.clipTop}% ${v.clipRight}% ${v.clipBottom}% ${v.clipLeft}%)`;
     if(has('highlight'))el.style.boxShadow=`${el.style.boxShadow?el.style.boxShadow+', ':''}inset 0 0 0 1px rgba(247,223,159,${v.highlight}), 0 0 ${10*v.highlight}px rgba(231,197,127,${v.highlight*.32})`;
    }
   }
  }
 };
}
