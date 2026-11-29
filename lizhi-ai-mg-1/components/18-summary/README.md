# 三功能回收工作台

组件 `18-summary`，默认 5.4 秒。

独立导出：

```sh
node scripts/build.mjs --component 18-summary --output ./exports/18-summary
```

预览入口：`node components/18-summary/preview.mjs ./exports/18-summary`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：labels、title。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
