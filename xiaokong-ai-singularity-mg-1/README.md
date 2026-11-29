# 小孔的 Ai 奇异点 mg 1

从[原视频](https://www.douyin.com/video/7682753169402760498)提取13组可配置动作：手机开场、标志聚焦、五行清单、头像转场、章节横条、六类案例槽、资料卡和片尾。作者名来自原片实际署名，不是账号身份认证。

每组参数位于 [components](components/)，索引见 [目录](components/catalog.json)。默认示例为 [default.json](examples/default.json)，替换示例见 [alternate.json](examples/alternate.json)。本风格通过JSON配置编辑，无独立可视化编辑器。

在此文件夹运行 `node tools/build.mjs` 生成 exports/default；单组件运行 `node tools/build.mjs --component 04-identity --out exports/identity`。用已安装Hyperframes渲染该目录，导出的index.html注册确定性暂停时间线。`node tools/verify.mjs`核对组件、参数、公开资源和默认导出。

公开示例使用通用AI图标与素材槽。media可填自有图片或视频的相对路径；视频保持1倍速，只有MG图形按组件duration映射源动作时间。原始案例的真实软件操作依赖输入视频，本包不重画或冒充该软件。

默认配乐为vitalezzz的Plains of Luminescence，许可CC0；来源与下载文件见 [许可说明](NOTICE.md)。声画完整实例及私人素材包单独交付，不把私人媒体加入公开仓库。

支持Node.js、FFmpeg及Hyperframes。字体与GSAP分别保留原许可，不受仓库MIT许可替代。长视频有旁白时，使用 tools/add-bgm.py 对原片做视频流复制混音；人声增益1、速度1，音乐增益单独可调，默认不做声音听审。

![公开组件示例](docs/contact-sheet-1.jpg)

[查看其余组件](docs/contact-sheet-2.jpg)

[查看39秒通用组件预览](docs/public-preview.mp4)
