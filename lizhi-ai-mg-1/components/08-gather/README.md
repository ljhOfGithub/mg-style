# 三窗收拢工作台

组件 `08-gather`，默认 4.4 秒。

独立导出：

```sh
node scripts/build.mjs --component 08-gather --output ./exports/08-gather
```

预览入口：`node components/08-gather/preview.mjs ./exports/08-gather`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：brand、label、models。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
