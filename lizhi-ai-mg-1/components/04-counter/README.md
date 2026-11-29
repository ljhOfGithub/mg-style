# 星数计数卡

组件 `04-counter`，默认 2 秒。

独立导出：

```sh
node scripts/build.mjs --component 04-counter --output ./exports/04-counter
```

预览入口：`node components/04-counter/preview.mjs ./exports/04-counter`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：brand、label、note。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
