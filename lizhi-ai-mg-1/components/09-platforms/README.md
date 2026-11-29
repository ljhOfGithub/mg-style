# 软件、MIT与三系统

组件 `09-platforms`，默认 4.6 秒。

独立导出：

```sh
node scripts/build.mjs --component 09-platforms --output ./exports/09-platforms
```

预览入口：`node components/09-platforms/preview.mjs ./exports/09-platforms`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：freeLabel、license、licenseLabel、platformIcons、platforms。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
