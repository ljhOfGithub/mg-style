# 栗知AI mg 1

原视频来源：[栗知AI 原视频](https://www.douyin.com/video/7709356610077871403)，作者栗知AI。命名表示风格参考，不是原作者工程。

20个可独立导出的参数化MG组件，采用白紫卡片、环路任务、逐行反馈、翻面和深紫流程。目录全英文ASCII，文档使用简体中文。没有新增Skill或网页编辑器，也没有把完整复刻视频作为模板单轨使用。

## 使用

需要Node.js、FFmpeg和已安装的Hyperframes启动器；打包另需Python 3标准库。先修改组件default.json的副本，或提供自己的JSON。

```sh
node scripts/build.mjs --component 04-counter --output ./exports/count
node scripts/build.mjs --config ./my-config.json --media-root ./my-media --output ./exports/custom
node ./exports/custom/rebuild.mjs
node "$HOME/.agents/skills/hyperframes/scripts/plugin-cli.mjs" --cli-version 0.9.106 check ./exports/custom --json
node "$HOME/.agents/skills/hyperframes/scripts/plugin-cli.mjs" --cli-version 0.9.106 preview ./exports/custom --no-open
```

单组件入口也可调用 `components/04-counter/index.mjs` 的 build/exportTo；preview.mjs 只生成该模块预览工程。每次独立导出只有该场景源码、实际配置、共享运行库及所需素材，删除或移动原模板后仍能用导出目录的rebuild.mjs重建。

## 参数

- `content`：当前场景实际使用的语义字段；逐项见每组件schema与catalog.content_keys。
- `text`：静态文字槽，catalog记录默认文字与字段编号；替换会转义HTML，未知字段或过长内容拒绝。
- `data`：typing目标文字、counter终值、bar比例及既有SVG路径；事件类型、对象与变化过程保留，不统一替换为淡入。
- `duration`：外部播放长度；`source_duration`与`motionKnots`可单独定义动作到自然人声的映射。普通调用不填source_duration时动作按所选duration建立；指定frame_count则输出帧数优先，并只允许最多一帧的容器时长舍入差。
- `media`：actor、app-case、github-case图片槽，支持PNG/JPEG/WebP/SVG。公开默认是通用占位，换成真实案例须由调用者确认授权。
- `navigation`：系列标题、四个章节名与当前章节。BGM独立于无声组件，是合成项目可替换的音轨输入，不与画面动作绑定。

不是任何长文案都能自动适配。当前几何保留原风格，改动内容后须实际截图/OCR与边界复核，源码和技术测试不等于任意输入审美通过。

## 组件目录

| 组件 | 用途 | 默认秒数 | 动作 |
| --- | --- | --- | --- |
| `01-opening` | 环形任务卡与中心两级强调 | 8.3 | move, state, fade, style, mask, counter, typing, bar, draw |
| `02-brand` | ORCA字形纹理 | 1.3 | move, mask, state, fade, style |
| `03-screen-tease` | 软件截图分块揭示 | 1.7 | mask, move, fade |
| `04-counter` | 星数计数卡 | 2 | move, counter, fade |
| `05-timeline` | 缩略时间线与片尾地址 | 3.5 | move, bar, fade |
| `06-makers` | 三助手与成果卡 | 5.8 | move, draw |
| `07-switching` | 叠窗与传话路径 | 5.6 | move, state, draw |
| `08-gather` | 三窗收拢工作台 | 4.4 | move, draw, fade |
| `09-platforms` | 软件、MIT与三系统 | 4.6 | move |
| `10-feature-cloud` | 功能云筛出三卡 | 3.4 | move, style, fade, state, draw |
| `11-manager` | 总管与异常闭环 | 11.4 | move, fade, style, draw, bar |
| `12-worktrees` | 项目分出三工作区 | 3.7 | move, draw, mask |
| `13-conflict` | 共用目录冲突 | 3.2 | move, draw, fade, style |
| `14-isolated` | 独立目录并行修改 | 3.3 | move, mask |
| `15-diff` | 搜索到行级反馈 | 8.2 | move, style, fade, typing |
| `16-toggle` | 聊天与终端翻面 | 7.4 | move, fade |
| `17-behind` | 深紫分工案例 | 23.3 | move, draw, bar, fade, style, mask |
| `18-summary` | 三功能回收工作台 | 5.4 | move |
| `19-url` | 网址与留言 | 3.5 | move, typing, mask, fade |
| `20-outro` | 自有角色与三操作 | 4.767 | state, move, fade, style |

详见 [catalog](components/catalog.json)、各目录schema/default/index/preview入口。

## 验证

```sh
node tests/behavior.mjs
```

覆盖20种默认、换文案、加长，共60组；另有研究资料、计数数据、代码审查和终端任务4组实际参数替换，验证媒体槽、未知字段拒绝与单模块独立导出。结果见 [行为测试](docs/behavior-results.json)。这不是20条视频的动态审美结论。

## 公开范围

只包含代码、默认SVG、Noto/OFL、保留版权头的GSAP及通用占位示例。个人音轨、角色、原片和第三方案例均不在本仓库中。打包按package-files.json白名单，排除exports、dist及任何本地生成工程。详细许可见 [NOTICE](NOTICE.md)。

## 打包

```sh
node scripts/package.mjs
```

按package-files.json白名单生成dist/lizhi-ai-mg-1.zip与manifest，排除本地测试/导出目录，拒绝私有路径和符号链接。该命令不进行Git提交、发布或修改共享Skill。

## 仓库验证与音轨

在本风格目录运行 `node tools/verify.mjs`。从仓库根目录运行完整检查时，会通过风格元数据调用同一入口。验证覆盖组件数量、参数行为、20种独立导出、默认与替换配置、基线哈希、ASCII目录、文档链接和公开素材边界。生成工程进入exports，不混入源码。

公开仓库不附带任何音频。BGM与旁白由调用者通过合成工程指定，输入约定见 [audio-slots](examples/audio-slots.json)；组件构建器输出无声，不暗中选择或混入曲目。
