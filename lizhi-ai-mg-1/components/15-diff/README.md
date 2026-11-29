# 搜索到行级反馈

组件 `15-diff`，默认 8.2 秒。

独立导出：

```sh
node scripts/build.mjs --component 15-diff --output ./exports/15-diff
```

预览入口：`node components/15-diff/preview.mjs ./exports/15-diff`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：code、feedback、filename、searchLabel、title。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
