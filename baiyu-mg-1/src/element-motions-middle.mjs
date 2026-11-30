// 中段逐元素来源轨。绝对源帧 / 30fps；参数为视觉阶段拟合，不冒称作者原参数。
// 无几何轨的对象沿用原主轨；子内容通过显式继承登记，禁止补默认淡入。
export const elementMotionsMiddle = [];
const add=(id,scene,selector,tracks,frames,observation,extra={})=>elementMotionsMiddle.push({id,scene,selector,tracks,evidence:{frames,observation},...extra});
const inherit=(id,scene,selector,frames,parent,observation='子内容与父体同面，原片没有独立进入/退出。')=>add(id,scene,selector,{},frames,observation,{status:'inherited',inherits:parent});
const cut=(id,scene,selector,frames,observation)=>add(id,scene,selector,{alpha:[[frames[0],1]]},frames,observation,{status:'hard_cut'});

// 36.8–43.2：编辑窗主推近/回落、指针及播放头已有真实分轨，勿叠加第二次相机运动。
const ef=[1104,1122,1134,1164,1176];
cut('mid-editor-heading','editor','.heading',ef,'1104切镜首帧标题已完整在场；退出随1296切镜，不补标题淡入。');
add('mid-editor-plane','editor','.editor',{},ef,'原有editorState推近、回落、再次贴近面板保留。',{status:'existing'});
cut('mid-editor-host','editor','.editor-host',ef,'右下自有角色槽随编辑镜头硬切建立，不另飞入。');
for(const [id,sel] of Object.entries({chrome:'.editor-bar',preview:'.edit-preview',panel:'.editor-content aside>b',recognize:'.recognize',film:'.film-track',wave:'.wave-track',labels:'.edit-timeline>small'}))inherit('mid-editor-'+id,'editor',sel,ef,'.editor');
add('mid-editor-playhead','editor','.playhead',{},ef,'沿用既有播放头位置轨，随编辑窗继承运动。',{status:'existing'});
add('mid-editor-pointer','editor','.editor-pointer',{},ef,'沿用既有操作指针轨，非透明度模拟操作。',{status:'existing'});
for(let i=0;i<3;i++){
 const t=1164+i*4;
 add('mid-editor-row-'+i,'editor',`[data-editor-row="${i}"]`,{alpha:[[1104,0],[t-1,0],[t,.16],[t+4,.8],[t+8,1]],clipBottom:[[1104,100],[t-1,100],[t+4,20],[t+8,0]]},[1164,1168,1172,1176],`识别后第${i+1}行独立建立；短显隐与行内揭示，继承编辑窗，不做整窗fade。`,{status:'needs_fix'});
}
add('mid-editor-subtitle-track','editor','.subtitle-track',{alpha:[[1104,0],[1163,0],[1164,.1],[1170,.8],[1176,1]],clipRight:[[1104,100],[1163,100],[1170,25],[1176,0]]},[1164,1168,1172,1176],'识别完成后字幕轨在既有时间线上从左到右建立。',{status:'needs_fix'});
inherit('mid-editor-subtitle-items','editor','.subtitle-track>span',[1164,1168,1172,1176],'.subtitle-track');
add('mid-editor-preview-caption','editor','.caption-preview',{alpha:[[1104,0],[1163,0],[1164,.1],[1172,1],[1263,1]]},[1164,1176,1240,1263],'字幕先出现，退出使用已有subtitleOut向画外下移；禁止以fade替换下移。',{status:'existing'});
cut('mid-editor-note','editor','.edit-note',[1104,1176,1200,1245,1290],'说明短句随状态替换，镜头首帧已有，离场随场景硬切。');

// 43.2–52.53：连续主镜头和输出说明；清晰框内媒体/人物统一继承画框。
for(const scene of ['clean','export-intro','outputs']){
 const fs=scene==='clean'?[1296,1335,1380,1410,1440]:scene==='export-intro'?[1450,1455,1470,1500]:[1511,1515,1525,1545,1565];
 cut('mid-'+scene+'-video',scene,'.export-video',fs,'镜头建立时主视频已在，不另加整窗淡入；媒体与边框同组。');
 inherit('mid-'+scene+'-contents',scene,'.export-video>.presenter, .export-video .curtain, .export-video .room-lamp, .export-video .desk, .export-video .avatar',fs,'.export-video');
}
add('mid-clean-label','clean','.export-label',{alpha:[[1296,0],[1326,0],[1332,.3],[1338,1],[1449,1]],y:[[1296,10],[1326,10],[1334,2],[1338,0]]},[1320,1335,1350,1410,1440],'左下清晰初剪标签短距离上提建立；后续文案变更由root处理，非换字号。',{status:'needs_fix'});
add('mid-export-intro-label','export-intro','.export-label',{alpha:[[1450,1]]},[1450,1455,1470,1500],'字幕另存SRT说明随落入画框后的镜头已在，无第二次延迟淡入。',{status:'needs_fix'});
for(const [sel,t,id]of [['.output-title h1',1514,'headline'],['.output-title p',1525,'subtitle']])add('mid-outputs-'+id,'outputs',sel,{alpha:[[1511,0],[t-1,0],[t,.15],[t+5,.85],[t+9,1]],y:[[1511,15],[t-1,15],[t+5,3],[t+9,0]]},[1511,1515,1525,1530,1565],'右侧两行先后建立，保留错峰而非整标题同时fade。',{status:'needs_fix'});
// 输出旧窗先真实退暗，随后换为有斜面的MP4窗。未见90度薄边，不伪造。
add('mid-outputs-old-window-out','outputs','.export-video',{alpha:[[1511,1],[1565,1],[1568,.55],[1570,.3],[1572,.08],[1575,0]]},[1565,1568,1570,1572,1575],'1565..1572原片确为旧窗退暗；标题仍在。该显隐有直接源帧依据。',{status:'needs_fix'});
add('mid-mp4-window','mp4-srt','.export-video',{x:[[1576,120],[1584,120],[1632,90],[1665,70],[1678,70]],y:[[1576,0]],ry:[[1576,-12],[1584,-12],[1632,-8]],rz:[[1576,-3],[1632,-3]],alpha:[[1576,.48],[1578,.74],[1580,.91],[1584,1],[1665,1],[1671,.28],[1677,.02],[1680,0]]},[1576,1578,1582,1632,1671],'斜面窗入场伴短显实，退出1665..1680源确为退暗；不补无源90度翻边。',{mode:'replace',origin:'50% 50%',status:'needs_fix'});
add('mid-mp4-old-title-out','mp4-srt','.output-title',{alpha:[[1576,1],[1582,1],[1584,.65],[1587,0]]},[1576,1578,1582,1584,1590],'右侧两份输出标题跨场景承接到新斜面已建立才退场，不应1576立刻被display:none硬消失。',{status:'needs_fix',integrationNote:'root需让mp4-srt的.output-title在1576..1586可显示，旧renderer在该场景会display:none。'});
inherit('mid-mp4-content','mp4-srt','.export-video>.presenter, .export-video .curtain, .export-video .room-lamp, .export-video .desk, .export-video .avatar',[1576,1584,1632,1665,1677],'.export-video');
add('mid-mp4-label','mp4-srt','.export-label',{alpha:[[1576,0],[1587,0],[1591,.4],[1599,1],[1680,1],[1695,1],[1696,0]]},[1584,1590,1599,1684,1703],'MP4标签晚于窗落位，窗退出后短暂保留，时码替换时再切掉；不得和窗同时消失。',{status:'needs_fix',integrationNote:'标签目前在export-video内；窗alpha归零会连带隐藏标签，root需独立承载该标签或补同位独立标签。'});
add('mid-srt-page','mp4-srt','.export-srt',{x:[[1576,1030],[1622,1030],[1623,1020],[1626,1000],[1632,990],[1677,990],[1684,990],[1690,1050],[1703,1060]],y:[[1576,0]],ry:[[1576,-3],[1622,-3],[1632,0]],alpha:[[1576,0],[1622,0],[1623,.28],[1624,.48],[1626,.76],[1632,1]],sx:[[1576,.96],[1622,.96],[1632,1],[1690,1.06],[1703,1.08]],sy:[[1576,.96],[1622,.96],[1632,1],[1690,1.06],[1703,1.08]]},[1622,1623,1626,1632,1703],'SRT页已在右侧附近短移显实，不从画外2000长飞入；MP4退场后页略向右上推进。',{mode:'replace',origin:'50% 50%',status:'needs_fix'});
for(const [id,sel]of Object.entries({header:'.export-srt .doc>small',title:'.export-srt .doc>h2',rows:'.export-srt [data-row]'}))inherit('mid-srt-'+id,'mp4-srt',sel,[1623,1626,1632,1684,1703],'.export-srt');
add('mid-srt-label','mp4-srt','.export-srt>b',{alpha:[[1576,0],[1641,0],[1644,.3],[1650,1]]},[1632,1641,1644,1650],'整页落位后底部SRT说明才出现；与页进入分开。',{status:'needs_fix'});
add('mid-srt-clock-main','mp4-srt','.srt-clock strong',{alpha:[[1576,0],[1693,0],[1694,.2],[1698,.75],[1703,1]],clipRight:[[1576,100],[1693,100],[1698,25],[1703,0]]},[1684,1690,1694,1698,1703],'左时码在MP4退出后独立建立，横向揭示主时间字段。',{status:'needs_fix'});
add('mid-srt-clock-copy','mp4-srt','.srt-clock p',{alpha:[[1576,0],[1702,0],[1703,.3],[1709,1]]},[1690,1703,1710,1725],'时码下一行晚于时间字段建立，保持源先后。',{status:'needs_fix'});
add('mid-srt-clock-container','mp4-srt','.srt-clock',{alpha:[[1576,1]]},[1690,1703,1710,1740],'子行各自控制显隐；取消父容器旧统一fade造成二次乘算。',{status:'needs_fix'});

// 58.3–63.2：六对象各有独立公转轨，内容随卡不自转；已有位移不二次叠加。
const of=[1752,1764,1788,1812,1824];
for(let i=0;i<6;i++){
 add('mid-orbit-card-'+i,'orbit',`[data-orbit="${i}"]`,{alpha:[[1749,1],[1800,.93],[1812,.52],[1820,.12],[1824,0]]},of,`第${i+1}卡保留orbitState独立正向公转/半径收拢/缩小；透明度为原片聚合尾段辅助，卡未围绕自身旋转。`,{status:'existing',integrationNote:'六对象源类型不同，现有两套重复类型不属于轨道参数，需root替换内容槽时保留独立索引。'});
 inherit('mid-orbit-content-'+i,'orbit',`[data-orbit="${i}"]>*`,of,`[data-orbit="${i}"]`);
}
add('mid-orbit-center','orbit','.orbit-center',{alpha:[[1749,1],[1800,.8],[1812,.25],[1820,0]],sx:[[1749,1],[1800,1],[1812,.83],[1820,.7]],sy:[[1749,1],[1800,1],[1812,.83],[1820,.7]]},of,'中心资料页保持到聚合，稍缩后向成功标记交棒，不随六卡公转。',{origin:'50% 50%',status:'needs_fix'});
for(const [id,sel]of Object.entries({title:'.orbit-center .doc>h2',header:'.orbit-center .doc>small',rows:'.orbit-center [data-row]'}))inherit('mid-orbit-center-'+id,'orbit',sel,of,'.orbit-center');
add('mid-orbit-ready-icon','orbit','.ready-badge',{alpha:[[1749,0],[1814,0],[1815,.2],[1820,.82],[1824,1]],sx:[[1749,.7],[1814,.7],[1819,1.08],[1824,1]],sy:[[1749,.7],[1814,.7],[1819,1.08],[1824,1]]},[1800,1812,1824,1836,1850],'中心聚合后图标先建立，短尺度收定，文字稍后出现。',{status:'needs_fix',origin:'50% 50%'});
add('mid-orbit-ready-title','orbit','.ready-badge b',{alpha:[[1749,0],[1840,0],[1844,.25],[1850,1]],clipRight:[[1749,100],[1840,100],[1845,30],[1850,0]]},[1824,1836,1844,1850,1890],'成功图标先在，右侧就绪文字后建立。',{status:'needs_fix'});
add('mid-orbit-tools','orbit','.orbit-tools',{alpha:[[1749,0],[1800,0],[1806,.25],[1812,1]]},[1788,1800,1806,1812,1836],'工具名在聚合阶段下方建立，原片非全程常亮。',{status:'needs_fix'});

// 63.2–69.2：左气泡从顶部向下展出，右文档先在；逐行框选沿用已独立状态。
add('mid-prompt-bubble','prompt','.prompt-bubble',{clipBottom:[[1896,100],[1900,72],[1904,36],[1912,0]],alpha:[[1896,1]],y:[[1896,-8],[1904,-2],[1912,0]]},[1896,1900,1904,1912,2070],'左提示词从顶部白色窄条向下展开，不从整段正文统一fade；末端局部模糊沿用旧blur。',{status:'needs_fix'});
cut('mid-prompt-document','prompt','.prompt-doc',[1896,1900,1904,1912,2070],'右流程文档在切镜首态已在，后续行框选；退出随2076硬切。');
inherit('mid-prompt-document-head','prompt','.prompt-doc small, .prompt-doc h2',[1896,1912,1995,2030,2070],'.prompt-doc');
for(let i=0;i<3;i++)add('mid-prompt-row-'+i,'prompt',`[data-row="${i}"]`,{},[1896,1995+i*17,2012+i*17,2070],'行本身继承文档；沿用focus选中框阶段，不给整行另外造进出。',{status:'existing',inherits:'.prompt-doc'});
add('mid-prompt-foot','prompt','.prompt-foot',{alpha:[[1896,0],[2002,0],[2007,.5],[2014,1]],clipRight:[[1896,100],[2002,100],[2008,20],[2014,0]]},[1995,2002,2008,2014,2040],'第一行脚注独立揭示。',{status:'needs_fix'});
add('mid-prompt-confirm','prompt','.prompt-foot>b',{alpha:[[1896,0],[2038,0],[2041,.3],[2047,1]]},[2014,2038,2041,2047,2070],'确认后开始整片是第二阶段，不随第一行提前出现。',{status:'needs_fix'});

// 69.2–73.5：前后两页独立透视；源确有尾部退暗，缩入不可代以单组长fade。
add('mid-handoff-group','handoff','.handoff-panels',{ry:[[2076,8],[2094,5],[2140,3],[2146,0]],x:[[2076,0],[2145,0],[2146,40],[2147,160],[2148,520],[2149,1120],[2150,1450]],alpha:[[2076,1],[2140,1],[2145,.65],[2146,.48],[2147,.3],[2148,.18],[2149,.03],[2150,0]]},[2145,2146,2147,2148,2149],'原生2146..2149确认两页并未缩成小卡，而是保持大幅尺寸、退暗并快速向右退出，2148已叠入附件徽标；取消旧慢缩，不虚构缩入。',{mode:'replace',origin:'50% 50%',status:'needs_fix'});
inherit('mid-handoff-video','handoff','.handoff-video',[2076,2082,2088,2140,2145],'.handoff-panels');
inherit('mid-handoff-video-content','handoff','.handoff-video>*',[2076,2088,2140,2145],'.handoff-video');
add('mid-handoff-paper','handoff','.handoff-paper',{x:[[2076,160],[2083,160],[2085,85],[2088,18],[2094,0]],ry:[[2076,-18],[2083,-18],[2088,-5],[2094,0]],alpha:[[2076,0],[2083,0],[2084,.15],[2088,1]],z:[[2076,0],[2084,20],[2088,45],[2094,0]]},[2076,2082,2088,2094,2106],'SRT纸页晚于竖视频，从右前方短移并转入，保持与视频分离的前景层。追加在旧3度rz+60z基础，不再整组同进。',{origin:'0% 50%',status:'needs_fix'});
for(const [id,sel]of Object.entries({header:'.handoff-paper small',title:'.handoff-paper h2',rows:'.handoff-paper [data-row]'}))inherit('mid-handoff-paper-'+id,'handoff',sel,[2082,2088,2094,2140,2145],'.handoff-paper');
add('mid-handoff-word','handoff','.handoff-word, .handoff-sub',{alpha:[[2076,1],[2140,1],[2145,.4],[2150,0]]},[2076,2088,2106,2140,2150],'左侧状态词按原有文字切换，2145退暗后不残留到附件阶段。',{status:'needs_fix'});
add('mid-handoff-attachment','handoff','.attachment',{alpha:[[2076,0],[2147,0],[2148,.5],[2149,.9],[2150,1],[2166,1],[2170,.2],[2172,0]],sx:[[2076,.94],[2147,.94],[2150,1]],sy:[[2076,.94],[2147,.94],[2150,1]]},[2147,2148,2149,2155,2174],'2148徽标叠入尚未完全退出的大页，2150全实；不是等大页彻底消失再出现。',{origin:'50% 50%',status:'needs_fix'});
inherit('mid-handoff-attachment-copy','handoff','.attachment small',[2150,2155,2166,2174],'.attachment');
add('mid-handoff-extra','handoff','.extra-card',{alpha:[[2076,0],[2170,0],[2171,.35],[2174,.9],[2182,1]],x:[[2076,70],[2170,70],[2174,18],[2182,0]],ry:[[2076,-7],[2170,-7],[2174,-2],[2182,0]]},[2160,2166,2174,2182,2200],'右侧补充截图在附件之后、点阵交接时出现；避免2160就提前整卡fade。',{origin:'50% 50%',status:'needs_fix'});
inherit('mid-handoff-extra-picture','handoff','.extra-card>div',[2170,2174,2182,2200],'.extra-card');
add('mid-handoff-extra-label','handoff','.extra-card>b',{alpha:[[2076,0],[2173,0],[2174,.3],[2182,1]]},[2170,2174,2182,2200],'补充说明跟随截图出现，略晚于图片。',{status:'needs_fix'});
add('mid-handoff-particle-layer','handoff','.particles',{alpha:[[2076,0],[2170,0],[2171,1],[2184,1],[2192,0]]},[2166,2174,2182,2192],'点阵只在徽标到截图的交棒阶段存在，保留既有逐粒子位置轨，父层限制真实时窗。',{status:'needs_fix',integrationNote:'旧particleState从2160开始，2171后轨已进入中段；root可把该场景particleState start改2170、duration24以完整保留点阵进出，属于真实时序修复。'});

// 73.5–75.2：三条线与接收面板先在，表格推入面板覆盖接收状态。
cut('mid-received-heading','received','.heading',[2205,2210,2220,2228,2236],'标题随新镜头硬切出现，无通用heading fade。');
cut('mid-received-panel','received','.received-panel',[2205,2210,2220,2228,2236],'接收面板首态完整，内容变化不驱动外框淡入。');
inherit('mid-received-panel-title','received','.received-panel>b',[2205,2210,2220,2228],'.received-panel');
for(let i=0;i<3;i++)add('mid-received-line-'+i,'received','.received-lines path',{},[2205,2210,2220,2228],'三条曲线沿已有strokeDashoffset绘制，独立路径继承场景，不补alpha。',{index:i,status:'existing'});
add('mid-received-rows','received','.received-rows',{alpha:[[2205,1],[2209,1],[2214,.3],[2218,0]]},[2205,2210,2214,2220],'接收状态在新分镜表覆盖时退出，不能拖到旧board phase尾。',{status:'needs_fix'});
add('mid-received-board','received','.received-board',{alpha:[[2205,0],[2208,0],[2209,.3],[2214,.8],[2220,1]],x:[[2205,170],[2208,170],[2214,45],[2220,0]],sx:[[2205,.84],[2208,.84],[2214,.96],[2220,1]],sy:[[2205,.84],[2208,.84],[2214,.96],[2220,1]]},[2205,2210,2214,2220,2228],'逐句分镜页从面板右侧缩略态移入并展开，2210已在，不应等2220才开始fade。',{origin:'100% 50%',status:'needs_fix'});
inherit('mid-received-board-elements','received','.received-board small, .received-board h2, .received-board [data-row]',[2210,2214,2220,2228],'.received-board');
add('mid-received-footer','received','.received-foot',{alpha:[[2205,0],[2216,0],[2220,.5],[2225,1]]},[2210,2220,2228,2236],'文件收齐说明晚于表格开入。',{status:'needs_fix'});

// 75.2–84.4：表格行独立建立；右候选直接换内容，命令条不是整场景fade。
cut('mid-story-heading','storyboard','.heading',[2256,2260,2265,2274,2282],'新章节标题首帧已在。');
add('mid-story-table','storyboard','.story-table',{alpha:[[2256,0],[2257,0],[2258,.45],[2260,1]],y:[[2256,10],[2260,0]]},[2256,2260,2265,2274,2282],'2256尚无表壳，2260表壳已建立；行内容之后逐行建立。',{status:'needs_fix'});
inherit('mid-story-table-header','storyboard','.story-table .doc>small, .story-table .doc>h2',[2260,2265,2274,2282],'.story-table');
for(let i=0;i<3;i++){
 const t=2263+i*8;
 add('mid-story-row-'+i,'storyboard',`[data-row="${i}"]`,{alpha:[[2256,0],[t-1,0],[t,.2],[t+5,1]],clipRight:[[2256,100],[t-1,100],[t+3,40],[t+5,0]]},[2260,2265,2274,2282],`第${i+1}行从表壳内独立建立；后续选中沿旧selection，离场随2532硬切。`,{status:'needs_fix'});
}
cut('mid-story-preview','storyboard','.story-preview',[2256,2306,2313,2434,2442],'右侧首候选首帧已在；2313切编辑示例，2442切三图参考，不能给每次换媒体补整组fade。');
inherit('mid-story-preview-picture','storyboard','.preview-kind',[2256,2306,2313,2434,2442],'.story-preview');
inherit('mid-story-preview-title','storyboard','.story-preview>b',[2256,2306,2313,2442],'.story-preview');
add('mid-story-preview-note','storyboard','.story-preview>p',{alpha:[[2256,0],[2312,0],[2313,.3],[2320,1]]},[2306,2313,2320,2442],'第二候选后建立辅助说明，不能首帧提前存在。',{status:'needs_fix'});
add('mid-story-command','storyboard','.story-command',{alpha:[[2256,0],[2404,0],[2405,.25],[2410,1]],clipRight:[[2256,100],[2404,100],[2407,50],[2410,0]]},[2404,2410,2416,2442,2492],'命令条在2404之后横向建立，之后内容状态替换；空条首帧不可见。',{status:'needs_fix'});

// 84.4–89.4：近景内容硬切，窄亮边独立扫过，非crossfade。
cut('mid-boards-label','boards','.technical-label',[2532,2538,2546,2608,2620],'黑底技术框标题首态即在，随镜头硬切。');
add('mid-boards-close','boards','.board-close',{alpha:[[2532,1],[2607,1],[2608,0]],sx:[[2532,1],[2546,1.015],[2606,1.04]],sy:[[2532,1],[2546,1.015],[2606,1.04]]},[2532,2546,2598,2606,2608],'分镜页有轻微近景推进，到2608内容切换；不与三图交叉淡化。',{origin:'50% 50%',status:'needs_fix'});
inherit('mid-boards-close-elements','boards','.board-close small, .board-close h2, .board-close [data-row]',[2532,2546,2598,2606],'.board-close');
add('mid-boards-thumbs','boards','.board-thumbs',{alpha:[[2532,0],[2607,0],[2608,1]]},[2606,2608,2610,2616,2620],'2608三图同时切入；内部三图无错峰进场，继承同一整图切换。',{status:'hard_cut'});
for(let i=0;i<3;i++)inherit('mid-boards-thumb-'+i,'boards',`.board-thumbs>div:nth-child(${i+1})`,[2608,2610,2612,2616,2620],'.board-thumbs');
add('mid-boards-scan','boards','.boards-scan',{x:[[2532,0],[2611,0],[2612,50],[2614,470],[2616,900],[2618,1320],[2620,1700]],sx:[[2532,1],[2611,1],[2612,12],[2614,15],[2616,15],[2618,12],[2620,9]],blur:[[2532,0],[2611,0],[2612,3],[2614,4],[2616,4],[2618,3],[2620,2]],alpha:[[2532,0],[2611,0],[2612,.72],[2616,.9],[2618,.5],[2620,0]]},[2610,2612,2614,2616,2618],'三图切入后，独立金色宽软光带从左到右扫过。源2614/2616亮带约200—280逻辑像素，18px基宽乘12—15并配3—4px局部软化；不再用仅18px细线冒充光束。扫描层不携带内容，不能用该层当翻页。',{status:'needs_fix',origin:'50% 50%'});
