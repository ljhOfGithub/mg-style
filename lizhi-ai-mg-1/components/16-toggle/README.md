# 聊天与终端翻面

组件 `16-toggle`，默认 7.4 秒。

独立导出：

```sh
node scripts/build.mjs --component 16-toggle --output ./exports/16-toggle
```

预览入口：`node components/16-toggle/preview.mjs ./exports/16-toggle`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：answer、question、terminal、title。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
