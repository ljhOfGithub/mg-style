# fred mg2

从[FredTalk《11月GitHub十二大神级项目，三家大厂齐下场》](https://www.douyin.com/video/7712675882543975689)提取的可复用 MG 风格模板。包含31个独立组件，按需选用和换内容，不需要重放原片，也不绑定整条视频的逐帧复刻。

[抖音分享链接](https://v.douyin.com/Uh1odKiCyaE/) · [组件目录与全部可替换文字/素材槽](components/catalog.json) · [风格规则](docs/style-guide.md) · [来源与许可](NOTICE.md)

## 风格与动作

暖黑背景、暖金强调、米白粗体；绿色表示完成，红色表示风险。文字、标题、卡片、状态、媒体各自分层。动作来自该原视频：六条水平切片快切、散卡归位、编号/项目名/统计分批出现、卡片依次接入、额度状态替换、标签换色加勾、逐字输入、压缩条、纸卡分段增高、透视板、四屏焦点、聊天与评论状态。

复用的是对象关系、几何和动作顺序。字体为附许可的近似字体；未能确定的原始曲线、模糊和透明度仍按估计处理。本包不宣称像素级还原，不再把整片审片当作使用模板的前提。

## 选一个组件并换内容

在仓库根目录执行，需要 Node.js：

```sh
node fred-mg-2/tools/build-style.mjs --list
node fred-mg-2/tools/build-style.mjs --config fred-mg-2/examples/reuse-gateway.json
```

第二条输出`fred-mg-2/.build/style/index.html`，只构建一个组件的HTML，不渲染视频。也可使用`--out`指定输出目录。现有例子是[工作流卡片](examples/reuse-gateway.json)、[纸卡展开](examples/reuse-paper.json)、[项目与计数](examples/reuse-intro.json)。

配置文件：

```json
{
  "component": "plan-gateway",
  "frames": 240,
  "texts": {
    "Claude 套餐": "资料输入",
    "ChatGPT 套餐": "模型服务",
    "本地统一网关": "统一任务入口"
  }
}
```

`texts`以原标签为键替换内容，也接受对象ID；`frames`设本组件时长（30fps），`palette`替换显式颜色。项目引导组件还可用`growth`替换计数目标。`media`将目录中登记的素材槽ID映射到图片文件路径，路径相对配置文件；不提供图片时显示明确占位槽。

开场和散卡组件的`items`可替换12项的标题/标签/数值，保留原有十二项分组。它们也可独立使用，不要求前后拼接原片。这个版本不提供任意卡片数量或自动横版重排。

## 接入自己的时间线

```js
import {instantiate, mountComponent} from './src/style.mjs';
const library = await fetch('./components/library.json').then(r => r.json());
const instance = instantiate(library, 'plan-gateway', {
  frames: 240,
  texts: {'本地统一网关': '统一任务入口'}
});
const renderer = mountComponent(container, instance, loadedImages);
renderer.renderFrame(90); // 当前组件内的局部帧
```

`loadedImages`按素材槽ID提供已加载图片，或`{image, kind:'case', sourcePackaging:false}`。同一风格可以实例化多次，参数互不污染；位置适配由使用方的外层布局负责。HTML构建器带Hyperframes时间线接口，也可作为后续剪辑使用的独立组件工程。

## 文件与来源边界

- `components/library.json`：提取后整理的组件定义，保留各组件的原片来源时窗。
- `components/catalog.json`：组件名、参数、文字槽和素材槽。
- `src/style.mjs`：统一实例化和局部时间入口。
- `src/extracted/`：由原片对象/分组/几何整理的绘制函数，不调用旧风格绘制器。
- `examples/reuse-*.json`：换内容示例。

公开包不含原视频、原声、私人角色、软件案例截图或本机路径。案例媒体由使用者另行提供；抖音来源链接不等于第三方素材再分发许可。

`examples/source-timeline.json`及旧`src/renderer.mjs`属于历史逐帧复刻，当前默认命令不调用。历史否决记录保留，不把旧整片检查或尚未渲染的修订当作这个模板的验收结果。本次仅整理模板、接口、说明并验证构建/链接，没有追加视频渲染。
