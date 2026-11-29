# 自有角色与三操作

组件 `20-outro`，默认 4.767 秒。

独立导出：

```sh
node scripts/build.mjs --component 20-outro --output ./exports/20-outro
```

预览入口：`node components/20-outro/preview.mjs ./exports/20-outro`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：actions、bye、channel、first、url。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
