# 叠窗与传话路径

组件 `07-switching`，默认 5.6 秒。

独立导出：

```sh
node scripts/build.mjs --component 07-switching --output ./exports/07-switching
```

预览入口：`node components/07-switching/preview.mjs ./exports/07-switching`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：forEach、models、relayLabel、request、userLabel。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
