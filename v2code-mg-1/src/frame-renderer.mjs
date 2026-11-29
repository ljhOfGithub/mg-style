import {sceneAt,validate} from './motion.mjs';
import {createRenderer} from './render.mjs';

/** Hyperframes和Hypit共用的整数帧入口。每个canvas有独立状态。 */
export function createFrameRenderer(config,canvas){
  const c=validate(config),ctx=canvas.getContext('2d');
  if(!ctx)throw Error('需要有效的2D Canvas');
  const draw=createRenderer(ctx,c),fonts=canvas.ownerDocument?.fonts;
  // Canvas尚未绘字时fonts.ready不会主动加载字体，因此显式请求所用字重。
  const ready=fonts?Promise.all([fonts.load('500 28px NotoSC'),fonts.load('700 46px NotoSC')]):Promise.resolve();
  let state=null;
  function renderFrame(frame){
    if(!Number.isFinite(frame))throw Error('帧号必须为有限数字');
    const f=Math.min(c.frames-1,Math.max(0,Math.round(frame))),t=f/c.fps,s=sceneAt(c,t);
    draw(t,s);
    state={frame:f,pts:t,scene:s.id,localTime:t-s.start,sourcePixelsUsed:false};
    return state;
  }
  return {ready,renderFrame,renderAt:t=>renderFrame(t*c.fps),getState:()=>state};
}
