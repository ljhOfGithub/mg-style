// 返工粒子：按已见原帧2946/2952/2958/2964/2997/3000/3003/3012有限拟合。
// 两侧下沿先出现，再聚到右侧云团并朝文件退散；不使用极坐标公转。
// 原作者逐颗种子、速度未知。这里固定种子，只恢复空间流向与阶段，不声称逐粒一致。
const clamp = x => Math.max(0, Math.min(1, x));
const mix = (a,b,t) => a+(b-a)*t;
const smooth = t => { t=clamp(t); return t*t*(3-2*t); };
function random(index,salt){
  let n=Math.imul((index+1)^Math.imul(salt+17,0x45d9f3b),0x27d4eb2d);
  n^=n>>>15;n=Math.imul(n,0x85ebca6b);n^=n>>>13;
  return (n>>>0)/4294967296;
}
function cloudNoise(i,salt){
  // 固定的中心密、外沿疏的点云；不形成等距圆环。
  return (random(i,salt)+random(i,salt+1)+random(i,salt+2)-1.5)/1.5;
}
function pointAt(frame,points){
  if(frame<=points[0][0])return points[0].slice(1);
  for(let k=1;k<points.length;k++){
    const [b,x,y]=points[k],[a,px,py]=points[k-1];
    if(frame<=b){const t=smooth((frame-a)/(b-a));return [mix(px,x,t),mix(py,y,t)];}
  }
  return points.at(-1).slice(1);
}
export function reworkParticleState(f,index,count=240){
  if(!Number.isFinite(f)||!Number.isInteger(index)||index<0||index>=count)
    return {x:0,y:0,opacity:0,size:1};
  const left=index%2===0,r0=random(index,1),r1=random(index,4);
  const nx=cloudNoise(index,10),ny=cloudNoise(index,20);
  const size=.8+random(index,30)*1.8;
  // 2952仍在左右画边，不能一开始就在画面中央绕圈。
  const startX=left?mix(-55,180,r0):mix(1770,1975,r0);
  const startY=mix(875,1095,r1);
  const sideX=startX+(left?75:-95)*random(index,35);
  const sideY=startY-80*random(index,36);
  const cloudX=1510+nx*440,cloudY=785+ny*315;
  const birth=2946+random(index,40)*5;
  const position=pointAt(f,[
    [birth,startX,startY],
    [2952,sideX,sideY],
    [2958,cloudX,cloudY],
    [2964,1480+nx*490,690+ny*320],
    [2978,1320+nx*430,490+ny*310],
    [2994,1110+nx*220,240+ny*200]
  ]);
  let opacity=clamp((f-birth)/2.5)*(1-clamp((f-(2978+random(index,43)*8))/12));
  // 少量后续颗粒沿左下发光起点向文件散去；与先确认的右云之间留空档，避免跳点。
  // 不是再造一场中央旋涡，也不令全部240颗都重生。
  if(index%10===0&&f>=2994){
    const lateBirth=2997+random(index,50)*3;
    const u=clamp((f-lateBirth)/18),spread=8+u*45;
    const [x,y]=pointAt(f,[
      [lateBirth,160+nx*20,850+ny*20],
      [3003,260+nx*spread,780+ny*spread],
      [3012,620+nx*80,535+ny*70],
      [3020,1040+nx*65,250+ny*65]
    ]);
    return {x,y,opacity:clamp((f-lateBirth)/2)*(1-clamp((f-3010)/10))*(.3+.5*r0),size};
  }
  if(f<birth||f>=3000)opacity=0;
  return {x:position[0],y:position[1],opacity:clamp(opacity)*(.45+.55*random(index,60)),size};
}
