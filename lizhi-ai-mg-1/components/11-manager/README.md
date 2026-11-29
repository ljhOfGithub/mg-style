# 总管与异常闭环

组件 `11-manager`，默认 11.4 秒。

独立导出：

```sh
node scripts/build.mjs --component 11-manager --output ./exports/11-manager
```

预览入口：`node components/11-manager/preview.mjs ./exports/11-manager`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：goal、manager、tasks、title、workers。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
