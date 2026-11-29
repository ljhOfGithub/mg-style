# 缩略时间线与片尾地址

组件 `05-timeline`，默认 3.5 秒。

独立导出：

```sh
node scripts/build.mjs --component 05-timeline --output ./exports/05-timeline
```

预览入口：`node components/05-timeline/preview.mjs ./exports/05-timeline`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：actions、addressLabel、count、thumbnails。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
