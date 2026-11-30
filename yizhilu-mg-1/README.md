# yizhilu mg 1

原视频来源：[一只鹿的 Antigravity 汉化与使用技巧](https://www.douyin.com/video/7712309744517549362)。作者名依据用户分享文案；这是观察后重新实现的模板，不是原作者工程。“一只鹿”的完整拼音为 yizhilu，1 表示该作者的第 1 套模板。

包含 4 个基础组件：斜角卡片开场、命令讲解、真实媒体包装和要点承接。可替换文案、品牌素材、媒体、进入／退出动作及时间。精确角度、缓动和部分功能图标仍有近似，详见[来源与差异](docs/provenance.md)。

## 构建与使用

需要 Node.js、FFmpeg 和 Hyperframes。在本风格目录执行：

```sh
node build-example.mjs config/example.json
node tools/verify.mjs
npx --yes hyperframes@0.10.2 lint example
npx --yes hyperframes@0.10.2 inspect example --at 1.8,4.8,10,14.5,16.5
npx --yes hyperframes@0.10.2 render example --output exports/opening.mp4
```

生成的 [example/index.html](example/index.html) 由同一份组件源码构建，不单独手改。也可以复制配置后输出到独立目录：

```sh
node build-example.mjs config/commands.json exports/commands
node build-example.mjs config/brief.json exports/brief
node build-example.mjs config/chapter.json exports/chapter
```

生成器会复制字体、GSAP和通用人物槽。更换人物时替换输出目录的 `assets/actor.svg`，或在自己的组合工程中替换 `{{actor}}` 槽位。录屏包装需要 `media` 指向调用者自己的本地视频；生成器将其复制进输出目录，界面内容不重画。公开包不含个人角色、配音、参考原片、第三方案例与音乐文件。

## 组件与接口

| 源码 | HTML／CSS／逐帧接口 | 主要用途 |
| --- | --- | --- |
| [opening.mjs](src/opening.mjs) | `openingMarkup`／`openingCSS`／`updateOpening` | 双卡错峰旋入、甩出、暗场、斜向遮罩、恢复进度、四卡汇入中心 |
| [commands.mjs](src/commands.mjs) | `commandsMarkup`／`commandsCSS`／`updateCommands` | 计划与追问双栏、四格任务推进、额度提醒、经验转规则与 Skill |
| [case-shell.mjs](src/case-shell.mjs) | `shellMarkup`／`shellCSS`／`updateShell` | 真实媒体槽、人物替换区、独立说明卡、章节与结尾 |
| [brief.mjs](src/brief.mjs) | `briefMarkup`／`briefCSS`／`updateBrief` | 说明卡短移、斜角与条目完成；属于本次改编的承接组件 |

先调用 `Markup(config)`，插入对应 CSS，然后按秒调用 `update(root,t,config)`。开场原逻辑时窗是 0–17.9 秒，命令段是 106.833–141.533 秒；这些时窗只属于当前参考片。独立构建时用 `sourceStart` 选择原逻辑起点，`duration` 控制本次输出长度。

开场通过 `mainTool`、`partnerTool`、`leftTool`、`rightTool`、`features`、`featureDescriptions` 换内容；`brandLogos` 可覆盖 codex、openai、antigravity、gemini 的完整图像。默认使用留档的真实官方品牌素材，不用重画字母代替 Logo。商标权利及素材处理见[许可说明](NOTICE.md)。

`motion` 保留独立进入角度、退出位移与转角；`origins` 控制旋转中心。`timing` 是“原逻辑秒 → 当前输出秒”的递增映射，例如 `{"0":0,"4":6,"17.9":22}`。命令组件的文案与动作参数以源码中的默认配置为准，不承诺源码没有实现的字段。

说明卡的 `note.enter`、`note.exit` 分别含 `start`、`duration`、`before`、`after`、`ease`，其中 `x`、`y`、`rotation` 表示位移和角度。没有退出事件时按镜头硬切，不自动反向淡出。`actorBoxTrack`、`packagingCovers` 和 `note.boxTrack` 是当前原片时钟内的区域记录，必须按自己的真实素材核实，不能直接套用来覆盖未知界面数据。

## 配音、成果开场与配乐

先完成文案，再按完整语义段连续生成配音，让字幕、镜头和 MG 动作跟着实际语音走。禁止逐句拼接、补静音或变速去卡原片总时长；字幕分句不等于配音分句。真实软件操作仍保持原速。左右对比显示两侧自己的真实时码，并按对应讲解段落核对；短侧结束明确标记，比较等待不写入主片音轨。

用于实际视频时，开头需沿用本片模板，先讲清成果属于谁，再讲使用什么项目或工具、取得什么成果；金额和时间只填当集提供的事实。原逻辑短示例用于组件验证，不代替已落实口播与成果画面的成片。当前公开包没有附带收益钩子的专用构建器，使用方需在现有组件内容上编排，不能把未实现字段当作现成功能。

组件导出为无声视觉素材。制作完整视频时，由合成工程接入实际旁白和按本片节奏选定的 BGM；小幅修订通常沿用原曲。此包不自动选曲，也不把本地项目的个人音轨公开。

## 验证与已有对比

[运行记录](docs/validation.md)分别说明公开版本的构建检查和原工作区已有短示例，技术通过不代表所有动作逐帧一致。原项目 17.9 秒示例及左原片右模板的连续对比保留在工作区，包含个人角色与第三方参考片，没有自动加入公开仓库。当前发布只整理模板，不重做完整视频和配音。

从仓库根目录可执行 `python tools/verify_repository.py` 检查全部风格与文档链接。源码版本与哈希见[文件清单](docs/source-manifest.json)。
