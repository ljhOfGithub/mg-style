# 软件截图分块揭示

组件 `03-screen-tease`，默认 1.7 秒。

独立导出：

```sh
node scripts/build.mjs --component 03-screen-tease --output ./exports/03-screen-tease
```

预览入口：`node components/03-screen-tease/preview.mjs ./exports/03-screen-tease`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：label。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
