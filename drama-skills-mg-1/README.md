# 短剧工作流 MG 1

34个可独立调用的MG组件：窗口、队列、翻卡、透视节点、工具画布、斜入页面、指标卡、书页与清单。代码来自已验证r6源码；公开配置使用通用文字和纯代码媒体占位，不包含原片、原声、作者UI、人物照片或渲染SDK。

作者账号未重新核实，因此先按题材命名。可见动作参考 [原视频](https://www.douyin.com/video/7692813125939278035)，来源链接不表示第三方媒体可再分发。

## 使用

需要Node.js 20或更新版本，不需要安装npm依赖。

```bash
npm test
npm run build
node tools/component.mjs --name toolCanvas --props examples/toolCanvas.props.json --duration 5 --out builds/tool-canvas
node tools/component.mjs --name flipPair --duration 4 --out builds/flip
npm run verify
```

构建输出为HTML和相对路径资源，可用HTTP静态服务预览。`builds/`属于临时产物，不纳入发布；实际视频仍需在自行安装的Hyperframes或Hypit中渲染。**本公开包没有已经实渲的纯通用短例**，不把本地含源UI的r6视频混入公开预览，也不把构建成功说成视觉验收通过。

## 组件调用

```js
import {components} from './src/components.mjs';
// config至少提供theme和media；localFrame按60fps求值。
const svg = components.toolCanvas(props, localFrame, config);
```

所有入口为 `component(props, localFrame, config) -> SVG字符串`。完整列表见 [组件目录](components/catalog.json)，默认参数见 [组件参数](examples/component-catalog.json)。没有提供媒体的槽以代码占位显示，替换自有媒体时在 `config.media` 中登记相对文件、类型和宽高。

[24秒通用配置](examples/neutral.json)用于组合示例；[通用r6回归配置](examples/generic-r6.json)保留38段动作时钟，只用于接口和接点回归，未实渲。`sourceStartFrame`是已有动作曲线的求值原点，换时长时应一起调整各事件时钟，不能只改场景起止。

## 优先复用的动作参数

- `surface` / `externalSurfaces`：独立进入与退出轨、x/y/z、rx/ry/rz、sx/sy、skew、旋转中心、透视及显隐时刻；边框、阴影与主体同组运动。
- `toolCanvas.sequence`：`stageSurface`是共同镜头，`canvasSurface`是画布，三外窗分别保留错峰下落。每张卡的 `birthAt`、`growth.keys`、`selectedAt`、`completeAt`、`completeScaleKeys`分别控制出生、长大、选中和圆底与勾共同成长；不要合并成统一淡入。
- `surfaceClockStart`与`absoluteFrame`：连接跨镜头状态；`presentSpan`允许旧组退到底层后由新组接住。r6接点示例保留旧nodes清除与release延后进入，不拖后续强调和退出。
- `flipPair`：两面旋转方向、90度薄边和翻后蓝轮廓跟随实体；`translationBook`保留斜入、打开与逐行替换的独立时序。

换内容后需检查自己的进入、中态、退出与遮挡。本包技术检查只确认可调用、可构建及公开内容范围，不宣称与参考视频逐像素相同或新内容视觉通过。许可与依赖见 [NOTICE](NOTICE.md)。
