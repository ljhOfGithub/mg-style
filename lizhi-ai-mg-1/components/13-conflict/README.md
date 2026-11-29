# 共用目录冲突

组件 `13-conflict`，默认 3.2 秒。

独立导出：

```sh
node scripts/build.mjs --component 13-conflict --output ./exports/13-conflict
```

预览入口：`node components/13-conflict/preview.mjs ./exports/13-conflict`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：path、title、warning。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
