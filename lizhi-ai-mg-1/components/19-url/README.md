# 网址与留言

组件 `19-url`，默认 3.5 秒。

独立导出：

```sh
node scripts/build.mjs --component 19-url --output ./exports/19-url
```

预览入口：`node components/19-url/preview.mjs ./exports/19-url`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：button、question、title、url。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
