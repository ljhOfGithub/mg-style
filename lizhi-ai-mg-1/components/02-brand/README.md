# ORCA字形纹理

组件 `02-brand`，默认 1.3 秒。

独立导出：

```sh
node scripts/build.mjs --component 02-brand --output ./exports/02-brand
```

预览入口：`node components/02-brand/preview.mjs ./exports/02-brand`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：brand、subtitle。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
