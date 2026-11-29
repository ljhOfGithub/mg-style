# 功能云筛出三卡

组件 `10-feature-cloud`，默认 3.4 秒。

独立导出：

```sh
node scripts/build.mjs --component 10-feature-cloud --output ./exports/10-feature-cloud
```

预览入口：`node components/10-feature-cloud/preview.mjs ./exports/10-feature-cloud`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：features、numeral、selected、selectedEnglish、title。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
