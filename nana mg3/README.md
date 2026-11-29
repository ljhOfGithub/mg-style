# nana mg3

深蓝青紫讲解风格的6类可编辑MG组件。基于[参考视频](https://www.douyin.com/video/7670130339578183418)的可见运动分析自行实现，不包含原作者工程或第三方案例媒体。

## 使用

需要Node.js。进入本目录运行：

```sh
npm test
npm run build
npm run component -- stack
```

默认工程输出到`builds/remix-v2/`；独立组件输出到`builds/components-v2/组件名/`。用已安装的Hyperframes打开或渲染输出目录。`index.html`由源码生成，不单独修改。纯时间状态无需安装依赖；GSAP与字体已附各自许可。

| 组件 | 配置 | 行为 |
|---|---|---|
| 工作台 | [workbench](config/components-v2/workbench.json) | 窗口左推，底板先透明，消息与侧栏后交棒 |
| 八页叠栈 | [stack](config/components-v2/stack.json) | 八页保留身份，短时收拢后整组退出 |
| 数据双卡 | [metrics](config/components-v2/metrics.json) | 两卡错时建立，数字保持固定 |
| 拖动对比 | [comparison](config/components-v2/comparison.json) | 两层画面沿连续分割线显示 |
| 六宫格 | [grid](config/components-v2/grid.json) | 编号、短标题和说明整组建立 |
| 仪表盘切换 | [dashboard](config/components-v2/dashboard.json) | 全前、全后、回中间并继续拖动 |

[可播放的拖动对比预览](previews/comparison.mp4) · [组件目录](components/catalog.json) · [详细接口](组件接口.md)

## 可复用范围

全部6类组件都有独立配置与导出入口。默认换内容工程包含14段连续时间线，共981帧、32.7秒；固定1920×1080、30fps，尚不是任意比例或任意时长的自动排版器。独立导出使用局部时钟，内部保留`component.sourceStart`作为动作锚点。

公开示例为代码绘制的通用页面，`media`为空，`actorImage`为空；可以填入自己有权使用的图片。原片、原音、私人角色及529张真实UI裁片没有上传。完整内部Hypit主片、对比与验收记录继续留在原项目，公开包不冒称能重建缺少私有素材的原内容成片。

## 检查与差异

公开版只将角色图片改成可选插槽，运动函数、样式和全部场景实现保留。附带预览是既有Hyperframes真实输出，拖动对比场景不显示角色；校验逐帧比较可见场景HTML和分割线状态。其他5类提供源码配置，本次上传不另渲新视频。

对比组件的自动对比度检查曾混用遮罩两侧的隐藏文字与背景，完整默认检查有2个候选失败；保留可见画面的9个半秒及末帧OCR、实际画面复核和其余布局/运行检查结果，不声称所有默认检查全部通过。内部主片仍保留卡片遮脸及少量材质/弱阶段差异；认可与发布不改写为精确同效。

许可见[NOTICE](NOTICE.md)及[MIT](LICENSE)。
