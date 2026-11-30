// 原片 106.833–141.533 秒命令讲解段。仅依赖 DOM；所有时间均为原片秒数。
export function commandsMarkup(config = {}) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const defaults = {
    commands:['/plan','/grill-me','/goal','/learn'],
    labels:['先出方案','追问边界','自动闭环','沉淀技能'],
    planTitle:'需求没想清，怕它乱改？先',
    prompt:'帮我改一下这个功能吧…',
    plannedCommand:'/plan 优化用户登录流程并补全异常提示',
    steps:['拆解核心目标与改动范围','列出待修改文件清单（不动无关代码）','生成可视化实施方案，等你确认'],
    questions:['是否需要兼容旧版数据格式？','移动端布局需要同步适配吗？','接口超时报错如何给提示？'],
    answers:['仅保留新版','先做桌面端','弹窗支持重试'],
    goalTitle:'目标与验收明确？用',
    goalCommand:'/goal 完成登录页开发并通过全部端到端测试',
    deliverable:'页面组件 + 接口联调 + 打包产物',
    acceptance:'单测全绿 + 浏览器实测零报错',
    loopTitles:['自主编码实现','自动运行测试','失败自动修复','闭环验收交付'],
    loopDetails:['按规范改动目标文件','执行单测与浏览器检查','定位报错直到全部通过','TEST PASS 12/12 ✓'],
    warning:'跑 /goal 记得盯紧 5h / 每周额度哦！',
    learnTitle:'收工前敲',
    lessons:['PowerShell 路径转义报错','渲染前先跑 tsc 静帧校验','项目 MP4 产物统一独立归档'],
    outputs:['持久规则 Rule','专属技能 Skill'],
    outputDetails:['自动生效 · 同类低级错误永不再犯','一套成熟做法 · 跨项目一键复用']
  };
  const c = {...defaults, ...config};
  const cmd = c.commands.map(esc), color=['blue','yellow','green','purple'];
  const overview=c.commands.map((_,i)=>`<article class="command-card overview-card ${color[i]}"><b class="command-token">${cmd[i]}</b><strong>${esc(c.labels[i])}</strong></article>`).join('');
  const steps=c.steps.map((s,i)=>`<div class="step-row" data-step="${i}"><b>STEP 0${i+1}</b><strong>${esc(s)}</strong></div>`).join('');
  const questions=c.questions.map((s,i)=>`<div class="question-row" data-question="${i}"><strong>Q${i+1}: ${esc(s)}</strong><span>✓ ${esc(c.answers[i])}</span></div>`).join('');
  const loops=c.loopTitles.map((s,i)=>`<div class="loop-cell" data-loop="${i}"><small>LOOP 0${i+1}</small><span class="loop-status">↻</span><strong>${esc(s)}</strong><span>${esc(c.loopDetails[i])}</span></div>`).join('');
  const lessons=c.lessons.map((s,i)=>`<article class="lesson-card" data-lesson="${i}"><small>${['踩坑','经验','规范'][i]} #${i+1} · 本次会话教训</small><strong>${esc(s)}</strong></article>`).join('');
  const outputs=c.outputs.map((s,i)=>`<article class="output-card ${i===0?'purple':'green'}" data-output="${i}"><small>${i===0?'PERMANENT RULE':'REUSABLE SKILL'}</small><strong>${i===0?'▤':'ϟ'} ${esc(s)}</strong><span>${esc(c.outputDetails[i])}</span></article>`).join('');
  return `<div class="commands-root">
    <nav class="commands-nav"><span class="nav-brand">∧ SLASH COMMANDS</span><span data-nav="plan">01 ${cmd[0]} + ${cmd[1]}</span><span data-nav="goal">02 ${cmd[2]}</span><span data-nav="learn">03 ${cmd[3]}</span></nav>
    <div class="actor-slot" id="actor-slot">{{actor}}</div>
    <section class="commands-scene" data-scene="overview"><h1>最常用的 4 个原生斜杠指令</h1><div class="overview-row">${overview}</div><div class="workflow-strip"><small>RECOMMENDED WORKFLOW</small><span>${cmd[0]} 规划 → ${cmd[1]} 追问边界 → ${cmd[2]} 闭环交付 → ${cmd[3]} 沉淀规则</span></div></section>
    <section class="commands-scene" data-scene="plan"><h1>${esc(c.planTitle)} <b class="command-token blue">${cmd[0]}</b> 再 <b class="command-token yellow">${cmd[1]}</b></h1><div class="command-columns"><article class="command-card plan-panel"><div class="request-row"><strong>“${esc(c.prompt)}”</strong><b class="request-status">⚠ 直接改=容易跑偏</b></div><div class="terminal"><span class="typed-plan">› 输入 ${cmd[0]} 开始规划…</span><span class="typing-cursor">▌</span></div><div class="plan-steps">${steps}</div></article><article class="command-card question-panel"><header><b class="command-token yellow">${cmd[1]}</b><small>AI 反向追问边界条件</small></header><div class="question-list">${questions}</div><div class="confirm-row">✓ 修改计划确认锁定 → 安全动手！</div></article></div></section>
    <section class="commands-scene" data-scene="goal"><h1>${esc(c.goalTitle)} <b class="command-token green">${cmd[2]}</b> 全自动闭环跑完</h1><div class="goal-columns"><article class="command-card goal-brief"><div class="terminal"><span class="typed-goal">› ${cmd[2]} …</span></div><div class="brief-row deliverable"><small>DELIVERABLE · 明确交付物</small><strong>${esc(c.deliverable)}</strong></div><div class="brief-row acceptance"><small>ACCEPTANCE · 明确验收标准</small><strong>${esc(c.acceptance)}</strong></div><div class="effort-row">✦ 省心省力 · 放手交给 Agent</div></article><div class="goal-right"><article class="command-card loop-panel"><header><strong>自主闭环执行引擎</strong><small>AUTONOMOUS LOOP ●</small></header><div class="loop-grid">${loops}</div></article><article class="quota-panel"><div><b>⚠ 额度消耗预警</b><strong>${esc(c.warning)}</strong><span class="quota-number">100%</span><span>↘</span></div><div class="quota-track"><div class="quota-fill"></div></div></article></div></div></section>
    <section class="commands-scene" data-scene="learn"><h1>${esc(c.learnTitle)} <b class="command-token purple">${cmd[3]}</b> 把踩坑教训永久沉淀</h1><div class="learn-diagram"><svg class="learn-links" viewBox="0 0 1420 600"><g fill="none" stroke-width="4" stroke-dasharray="10 7"><path stroke="#9568cd" d="M450 60 L630 270 M450 204 L630 270 M450 348 L630 270"/><path stroke="#32bd8b" d="M810 270 L940 107 M810 270 L940 326"/></g></svg><div class="lessons">${lessons}</div><div class="learn-hub"><b>✦</b><strong>${cmd[3]}</strong><small>提炼沉淀</small></div><div class="learn-outputs">${outputs}</div><div class="learn-particles">${Array.from({length:16},(_,i)=>`<i data-particle="${i}"></i>`).join('')}</div></div></section>
  </div>`;
}

export const commandsCSS = `
.commands-root{position:absolute;inset:0;width:1920px;height:1080px;background:#f7f6f0;color:#101820;font-family:Arial,"Noto Sans CJK SC","PingFang SC",sans-serif;overflow:hidden}
.commands-root *{box-sizing:border-box}.commands-root .blue{--accent:#608ed5;--tint:#e7f0ff}.commands-root .yellow{--accent:#ceb34b;--tint:#fff6cc}.commands-root .green{--accent:#32bd8b;--tint:#d9fff0}.commands-root .purple{--accent:#9568cd;--tint:#f0e5ff}
.commands-nav{position:absolute;left:80px;top:44px;display:flex;gap:15px;font-size:18px;font-weight:700;align-items:center}.commands-nav>span{padding:8px 16px;border:2px solid #d9d9d1;border-radius:24px;background:#fff}.commands-nav .nav-brand{background:#101820;color:#fff;border-color:#101820;letter-spacing:2px}.commands-nav [data-nav].active{color:white;border-color:#101820;box-shadow:4px 4px 0 #101820}.commands-nav [data-nav=plan].active{background:#608ed5}.commands-nav [data-nav=goal].active{background:#32bd8b}.commands-nav [data-nav=learn].active{background:#9568cd}
.commands-root .actor-slot{position:absolute;left:1540px;top:22px;width:352px;height:385px;z-index:8}.commands-scene{position:absolute;left:80px;top:126px;width:1420px;height:850px;display:none;transform-origin:50% 0}.commands-scene h1{margin:0;font-size:55px;line-height:1.5;font-weight:800;white-space:nowrap;letter-spacing:-1.5px}.command-token{display:inline-block;padding:4px 17px;border:2px solid var(--accent);border-radius:7px;background:var(--tint);color:var(--accent);font-family:monospace;font-weight:800;line-height:1.2}.command-card{background:#fff;border:3px solid #101820;border-radius:25px;box-shadow:10px 12px 0 #101820;overflow:hidden;transform-origin:50% 50%}
.overview-row{position:absolute;left:0;top:192px;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;width:1420px}.overview-card{height:198px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px}.overview-card .command-token{font-size:42px}.overview-card strong{font-size:31px}.workflow-strip{position:absolute;left:0;top:506px;width:1420px;padding:25px 32px;border:2px solid #e4e4da;background:#fff;border-radius:17px;display:flex;justify-content:space-between;align-items:center;font-size:24px}.workflow-strip small{font:15px monospace;color:#7f878b}
.command-columns{display:grid;grid-template-columns:670px 690px;gap:42px;margin-top:35px}.plan-panel,.question-panel{height:610px;padding:27px}.request-row{padding:17px;border:2px solid #d94e63;background:#fff5f6;border-radius:14px;display:flex;justify-content:space-between;align-items:center;font-size:22px;gap:10px}.request-status{padding:5px 10px;border-radius:15px;background:#dc4e64;color:white;font-size:15px}.terminal{margin-top:21px;padding:20px 22px;background:#101820;color:white;border:2px solid #608ed5;border-radius:11px;min-height:66px;font:700 22px monospace}.typing-cursor{color:#73a7f3}.plan-steps{display:grid;gap:15px;margin-top:21px}.step-row{padding:19px 16px;display:flex;gap:18px;align-items:center;background:#eff6ff;border:2px solid #608ed5;border-radius:11px;font-size:22px}.step-row b{background:#608ed5;color:#fff;border-radius:6px;padding:5px 7px;font:14px monospace;white-space:nowrap}.question-panel header{display:flex;justify-content:space-between;align-items:center;font-size:25px}.question-panel header small{font-size:19px;color:#747a7d}.question-list{display:grid;gap:17px;margin-top:30px}.question-row{padding:19px 20px;background:#fffbea;border:2px solid #ceb34b;border-radius:12px;display:grid;gap:7px;font-size:23px}.question-row span{color:#22a477;background:#d6ffeb;justify-self:start;padding:2px 7px;font-size:20px}.confirm-row{margin-top:26px;background:#24c98f;color:white;border:3px solid #101820;border-radius:11px;box-shadow:5px 6px 0 #101820;text-align:center;padding:17px;font-size:25px;font-weight:700}
.goal-columns{display:grid;grid-template-columns:505px 855px;gap:52px;margin-top:35px}.goal-brief{height:610px;padding:27px;position:relative}.goal-brief .terminal{margin-top:0;font-size:21px;border-color:#32bd8b;min-height:66px}.brief-row{margin-top:18px;padding:23px 20px;border:2px solid;border-radius:16px;display:grid;gap:16px}.brief-row small{font:15px monospace;font-weight:bold}.brief-row strong{font-size:26px}.brief-row.deliverable{border-color:#32bd8b;background:#e5fff3;color:#101820}.brief-row.deliverable small{color:#25795d}.brief-row.acceptance{border-color:#608ed5;background:#e8f2ff}.brief-row.acceptance small{color:#33659f}.effort-row{position:absolute;bottom:25px;left:27px;right:27px;background:#101820;color:#93f5b8;padding:17px;text-align:center;border-radius:12px;font-size:23px;font-weight:bold}.goal-right{position:relative;height:610px}.loop-panel{height:610px;padding:29px;transform-origin:50% 0}.loop-panel header{display:flex;align-items:center;justify-content:space-between;margin-bottom:30px}.loop-panel header strong{font-size:30px}.loop-panel header small{font:14px monospace;border:1px solid #32bd8b;border-radius:22px;background:#d9fff0;color:#29956b;padding:9px 13px}.loop-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}.loop-cell{position:relative;border:2px solid #ccd2d4;background:#f7fafb;border-radius:18px;padding:24px;display:grid;gap:10px;min-height:157px}.loop-cell small{font:14px monospace;color:#849397}.loop-cell strong{font-size:29px}.loop-cell>span:last-child{font-size:19px;color:#536166}.loop-status{position:absolute;right:22px;top:23px;color:#bdc9cd;font-size:24px}.loop-cell.done{border-color:#32bd8b;background:#e5fff2;box-shadow:0 0 16px #32bd8b33}.loop-cell.done .loop-status{color:#32bd8b}.quota-panel{position:absolute;left:0;right:0;bottom:0;height:186px;border:3px solid #cd5269;border-radius:23px;background:#fff0f3;box-shadow:9px 10px 0 #c67a88;padding:30px;transform-origin:50% 50%}.quota-panel>div:first-child{display:flex;align-items:center;gap:15px;font-size:24px;color:#a7475c}.quota-panel b{font-size:16px;background:#d96b81;color:white;padding:6px 9px;border-radius:20px;white-space:nowrap}.quota-panel strong{font-size:24px;flex:1}.quota-number{font-weight:800}.quota-track{height:27px;border:2px solid #ba7480;border-radius:20px;background:#eed9df;overflow:hidden;margin-top:31px}.quota-fill{width:100%;height:100%;background:linear-gradient(90deg,#d23d45,#f7a354)}
.learn-diagram{position:absolute;left:0;top:150px;width:1420px;height:600px}.learn-links{position:absolute;inset:0;width:100%;height:100%}.lessons{position:absolute;left:0;top:0;width:450px;display:grid;gap:24px}.lesson-card{height:120px;padding:17px 22px;border:3px solid #101820;border-radius:20px;background:#fffce8;box-shadow:9px 10px 0 #101820;display:grid;gap:9px;transform-origin:50% 50%}.lesson-card small{font-size:18px;color:#ae7b33;font-weight:700}.lesson-card strong{font-size:26px}.learn-hub{position:absolute;left:630px;top:180px;width:180px;height:180px;border:5px solid #9568cd;border-radius:45px;box-shadow:9px 10px 0 #9568cd;background:#101820;color:white;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px}.learn-hub>b{color:#85f4bd;font-size:44px;line-height:1}.learn-hub strong{font:italic 700 34px monospace}.learn-hub small{color:#c9b7ff;font-size:19px}.learn-outputs{position:absolute;left:940px;top:15px;width:480px;display:grid;gap:34px}.output-card{height:185px;padding:25px 28px;border:3px solid #101820;border-radius:25px;background:#fff;box-shadow:10px 12px 0 var(--accent);display:grid;gap:15px;transform-origin:50% 50%}.output-card small{font:15px monospace;background:var(--tint);color:var(--accent);justify-self:start;padding:4px 10px;border-radius:18px;font-weight:700}.output-card strong{font-size:37px}.output-card>span{font-size:23px;color:#5d666b}.learn-particles{position:absolute;inset:0;pointer-events:none}.learn-particles i{position:absolute;width:6px;height:6px;border-radius:50%;background:#9568cd;box-shadow:0 0 5px currentColor}
`;

export function updateCommands(root, t, config = {}) {
  // helper 均在函数内，允许调用方将函数序列化到 Hypit 或 Hyperframes。
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const ease=p=>1-Math.pow(1-clamp(p),3);
  const prog=(a,b)=>clamp((t-a)/(b-a));
  const one=s=>root.querySelector(s);
  const all=s=>Array.from(root.querySelectorAll(s));
  const style=(el,values)=>{if(el)Object.assign(el.style,values);};
  const phase=t<109.55?'overview':t<121.05?'plan':t<135.1?'goal':'learn';
  all('[data-scene]').forEach(el=>style(el,{display:el.dataset.scene===phase?'block':'none',opacity:'1',transform:'none'}));
  all('[data-nav]').forEach(el=>el.classList.toggle('active',el.dataset.nav===(phase==='overview'?'':phase)));
  const c={commands:['/plan','/grill-me','/goal','/learn'],plannedCommand:'/plan 优化用户登录流程并补全异常提示',goalCommand:'/goal 完成登录页开发并通过全部端到端测试',...config};
  // 原片106.833起四张卡按顺序进入；不再钳制到108秒后静态全显。
  all('.overview-card').forEach((el,i)=>{const q=ease(prog(106.84+i*.16,107.18+i*.16));style(el,{visibility:q>0?'visible':'hidden',opacity:String(q),transform:`translateY(${(1-q)*16}px)`});});
  // 页面退场：原片 109.5/121.0/135.0 附近确实为短透明度叠化；非通用动作。
  const exits={overview:[109.42,109.63],plan:[120.92,121.13],goal:[134.92,135.18]};
  if(exits[phase])style(one(`[data-scene="${phase}"]`),{opacity:String(1-prog(...exits[phase]))});
  // plan 两个面板：旧低对比状态仍占原位置，激活后短促上移落位与清晰化。
  const p=ease(prog(109.55,109.88));
  style(one('[data-scene="plan"]'),{transform:`translateY(${(1-p)*-12}px)`});
  const typed=String(c.plannedCommand);const tp=prog(112.37,113.12);
  const typedNode=one('.typed-plan');if(typedNode)typedNode.textContent=tp>0?'› '+typed.slice(0,Math.max(1,Math.floor(tp*typed.length))):`› 输入 ${c.commands[0]} 开始规划…`;
  const cursor=one('.typing-cursor');style(cursor,{visibility:Math.floor(t*2)%2?'hidden':'visible'});
  const status=one('.request-status');if(status){status.textContent=t<112.37?'⚠ 直接改=容易跑偏':'已明确修改';status.style.background=t<112.37?'#dc4e64':'#e1e7ea';status.style.color=t<112.37?'#fff':'#697780';}
  all('[data-step]').forEach((el,i)=>{let q=ease(prog(112.85+i*.43,113.16+i*.43));style(el,{opacity:String(.12+.88*q),transform:`translateX(${(1-q)*-17}px)`});});
  const qpanel=ease(prog(115.2,115.46));
  style(one('.question-panel'),{opacity:String(.12+.88*qpanel),transform:`translateY(${(1-qpanel)*18}px)`});
  all('[data-question]').forEach((el,i)=>{let q=ease(prog(115.43+i*.63,115.73+i*.63));style(el,{opacity:String(q),transform:`translateY(${(1-q)*13}px)`});});
  const conf=ease(prog(118.12,118.43));style(one('.confirm-row'),{opacity:String(conf),transform:`translateY(${(1-conf)*18}px) scale(${.96+.04*conf})`});
  const goalStr=String(c.goalCommand);const gp=prog(121.95,123.0);if(one('.typed-goal'))one('.typed-goal').textContent='› '+(gp>0?goalStr.slice(0,Math.max(1,Math.floor(gp*goalStr.length))):c.commands[2]+' …');
  // 四项闭环依次变为完成态，方框在原位，禁止给整组添加漂移。
  const starts=[125.05,126.13,126.9,127.65];
  all('[data-loop]').forEach((el,i)=>{const done=t>=starts[i];el.classList.toggle('done',done);const status=el.querySelector('.loop-status');if(status)status.textContent=done?'✓':'↻';const pulse=done&&t<starts[i]+.35?Math.sin(prog(starts[i],starts[i]+.35)*Math.PI):0;el.style.boxShadow=done?`0 0 ${16+10*pulse}px #32bd8b33`:'none';});
  // 额度警示进入时，右侧执行引擎向上压缩，为下方条形卡留出空间。
  const quota=ease(prog(131.1,131.53));
  style(one('.loop-panel'),{height:`${610-205*quota}px`});
  all('.loop-cell').forEach(el=>style(el,{minHeight:`${157-38*quota}px`,padding:`${24-8*quota}px 24px`}));
  style(one('.quota-panel'),{opacity:String(quota),transform:`translateY(${(1-quota)*32}px) scale(${.97+.03*quota})`});
  const remain=100-66*ease(prog(131.1,134.1));if(one('.quota-number'))one('.quota-number').textContent=Math.round(remain)+'%';style(one('.quota-fill'),{width:remain+'%'});
  // learn：三张经验卡按既有小斜角依次自左落位；右侧结果卡晚于汇入节点激活。
  const angles=[-2,1.1,-1.2];
  all('[data-lesson]').forEach((el,i)=>{const q=ease(prog(135.05+i*.15,135.35+i*.15));style(el,{opacity:String(q),transform:`translateX(${(1-q)*-46}px) rotate(${angles[i]}deg)`});});
  const hub=ease(prog(135.08,135.39));style(one('.learn-hub'),{opacity:String(hub),transform:`scale(${.9+.1*hub})`});
  all('[data-output]').forEach((el,i)=>{const q=ease(prog(137.55+i*.87,137.91+i*.87));style(el,{opacity:String(.13+.87*q),transform:`translateX(${(1-q)*24}px)`});});
  all('[data-particle]').forEach((el,i)=>{const angle=(i*137.5)*Math.PI/180;const life=((t-135.1)*.25+i*.061)%1;const r=120+life*380;style(el,{left:`${720+Math.cos(angle)*r}px`,top:`${270+Math.sin(angle)*r*.65}px`,opacity:String(t>=135.1?(1-life)*.55:0),background:i%2?'#32bd8b':'#9568cd'});});
  // 原片 141.5 后直接切回录屏，出场不捏造反向飞散。
  style(root.classList?.contains('commands-root')?root:one('.commands-root'),{visibility:t>=106.833&&t<141.533?'visible':'hidden'});
}
