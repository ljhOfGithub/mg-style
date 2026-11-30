/* Time-only helpers adapted from mg-styles-15 @3164c24e, demos/22-hud/js/util.js.
 * Copyright (c) Vincentwei1021 contributors, MIT. See THIRD_PARTY.md. */
(function (host) {
  'use strict';
  const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const progress = (t, start, duration) => duration <= 0 ? +(t >= start) : clamp((t - start) / duration);
  const ease = {
    linear: x => x,
    inQuad: x => x*x,
    outQuad: x => 1-(1-x)*(1-x),
    inCubic: x => x*x*x,
    outCubic: x => 1 - (1 - x) ** 3,
    inOutCubic: x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2,
    outQuart: x => 1 - (1 - x) ** 4,
    outBack: x => 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2,
  };
  function phase(t, start, duration, curve = 'outCubic') { return ease[curve](progress(t, start, duration)); }
  // Explicit orthographic projection. Every point uses the same angle and scale.
  function iso(x, y, z = 0, scale = 1) { return [(x - y) * .866025403784 * scale, (x + y) * .5 * scale - z * scale]; }
  function normalize(values) {
    if (!Array.isArray(values) || !values.length || values.some(v => !Number.isFinite(v))) throw new TypeError('数据必须是非空有限数值数组');
    const min = Math.min(0, ...values), max = Math.max(0, ...values);
    return values.map(v => max === min ? 0 : (v - min) / (max - min));
  }
  // 只吸收数值误差，不把正常的任意时间提前量化到下一帧。
  function canonicalTime(seconds, fps = 30, epsilon = 1e-7) {
    if (!Number.isFinite(seconds) || !Number.isFinite(fps) || fps <= 0) throw new TypeError('时间和帧率必须为有限数');
    const nearest = Math.round(seconds * fps) / fps;
    return Math.abs(seconds - nearest) <= epsilon ? nearest : seconds;
  }
  function captionAt(captions, seconds, fps = 30) {
    const time = canonicalTime(seconds, fps);
    return captions?.find(c => time >= c.start && time < c.end);
  }
  // mg-styles-15 03-isometric/anim.js 的分段纯时间轨道，保留数组插值结构。
  function track(keys, time) {
    if (time <= keys[0][0]) return Array.isArray(keys[0][1]) ? keys[0][1].slice() : keys[0][1];
    for (let i=1;i<keys.length;i++) {
      const [end,value,curve= ease.inOutCubic]=keys[i], [start,previous]=keys[i-1];
      if (time <= end) { const k=curve((time-start)/(end-start));return Array.isArray(previous)?previous.map((v,j)=>lerp(v,value[j],k)):lerp(previous,value,k); }
    }
    const value=keys.at(-1)[1];return Array.isArray(value)?value.slice():value;
  }
  // 保持段间速度连续，避免每个采样锚点都重新缓入缓出造成停顿。
  function smoothTrack(keys,time){if(time<=keys[0][0])return Array.isArray(keys[0][1])?keys[0][1].slice():keys[0][1];if(time>=keys.at(-1)[0])return Array.isArray(keys.at(-1)[1])?keys.at(-1)[1].slice():keys.at(-1)[1];let j=1;while(time>keys[j][0])j++;const vector=Array.isArray(keys[0][1]),count=vector?keys[0][1].length:1,out=[];for(let c=0;c<count;c++){const y=keys.map(k=>vector?k[1][c]:k[1]),h=keys.slice(1).map((k,i)=>k[0]-keys[i][0]),d=h.map((v,i)=>(y[i+1]-y[i])/v),m=y.map((v,i)=>{if(i===0||i===y.length-1||d[i-1]*d[i]<=0)return 0;const a=(d[i-1]*h[i]+d[i]*h[i-1])/(h[i-1]+h[i]);return Math.sign(a)*Math.min(Math.abs(a),3*Math.min(Math.abs(d[i-1]),Math.abs(d[i])));}),u=(time-keys[j-1][0])/h[j-1];out.push((2*u**3-3*u*u+1)*y[j-1]+(u**3-2*u*u+u)*h[j-1]*m[j-1]+(-2*u**3+3*u*u)*y[j]+(u**3-u*u)*h[j-1]*m[j]);}return vector?out:out[0];}
  function schedule(scenes) {
    let cursor = 0;
    return scenes.map((scene, i) => {
      const duration = scene.duration ?? 6;
      if (!Number.isFinite(duration) || duration < 1/30 || duration > 30) throw new RangeError(`第${i + 1}镜时长须在1帧–30秒内`);
      const result = { ...scene, start: cursor, duration }; cursor = canonicalTime(cursor + duration); return result;
    });
  }
  function pointAt(points, amount) {
    const lengths=points.slice(1).map((b,i)=>Math.hypot(b[0]-points[i][0],b[1]-points[i][1]));
    let distance=lengths.reduce((a,b)=>a+b,0)*clamp(amount);
    for(let i=0;i<lengths.length;i++){
      if(distance<=lengths[i] || i===lengths.length-1){const k=lengths[i]?distance/lengths[i]:0;return [lerp(points[i][0],points[i+1][0],k),lerp(points[i][1],points[i+1][1],k)];}
      distance-=lengths[i];
    }
    return points[0].slice();
  }
  const api = { clamp, lerp, progress, phase, ease, iso, normalize, schedule, pointAt, canonicalTime, captionAt, track, smoothTrack };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else host.BlackGoldMotion = api;
})(typeof window !== 'undefined' ? window : globalThis);
