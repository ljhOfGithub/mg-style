# 独立目录并行修改

组件 `14-isolated`，默认 3.3 秒。

独立导出：

```sh
node scripts/build.mjs --component 14-isolated --output ./exports/14-isolated
```

预览入口：`node components/14-isolated/preview.mjs ./exports/14-isolated`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：paths、title、workers。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
