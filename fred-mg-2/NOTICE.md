# 来源与许可

参考作品：[FredTalk《11月GitHub十二大神级项目，三家大厂齐下场》](https://www.douyin.com/video/7712675882543975689)，[原分享链接](https://v.douyin.com/Uh1odKiCyaE/)。参考的是可见的对象分组、实际时序、入场、计数、排版与反馈，不是原作者工程。作品链接不授予原片、原声、人物或第三方网页案例的再分发许可。公开包不包含原视频、原音轨、原案例媒体或个人头像；真实原帧、案例映射及内部审片证据只保留在私有制作工程，不随本包分发。五处头像使用项目文字标识替换，不宣称是项目官方Logo。

历史旧实现的基础插值与对象相位改编自 [mg-styles-15 的 flat-vector 演示](https://github.com/Vincentwei1021/mg-styles-15/tree/3164c24e188899fd79b155124cfa7eefc7a906e9/demos/01-flat-vector)。固定版本为 `3164c24e188899fd79b155124cfa7eefc7a906e9`，保留 [MIT 许可](LICENSE-MG-styles-15.txt)。旧实现使用的是独立对象相位、线性插值与父子分组；没有直接搬用演示中的弹跳或不存在于参考片的循环。

当前重做选用Orbitron 900近似宽斜英文标题，正文采用NotoBold；没有认证原片使用了这些字体，也不声称取得原作者字体或工程。公开目录现有字体分别保留 [Noto OFL](assets/fonts/Noto-OFL.txt)、[Smiley Sans OFL](assets/fonts/SmileySans-OFL.txt)。公开包已附[Orbitron字体](assets/fonts/Orbitron-variable.ttf)与[对应OFL](assets/fonts/Orbitron-OFL.txt)，字体字节与当前实现绑定。GSAP 使用其发行包原许可；仓库的 MIT 不替代第三方许可。示例数值仅用于演示模板参数，不代表当前排行榜或使用效果。

2026-11-29纠正：以上mg-styles-15引用说明旧插值代码的实际出处，许可和历史记录继续保留；它不作为原视频MG风格或动作的提取依据。当前源视频提取尚未完成，后续只能以原片对象、分组、构图和真实变化为视觉依据。

本次1.1.0发布的是从同一原视频整理的31个可复用组件，入口为`src/style.mjs`，不调用旧`src/renderer.mjs`或其通用骨架。上述旧逐帧复刻状态不阻止新组件的独立使用，也不作为新组件的视觉验收结论。
