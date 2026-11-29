# 环形任务卡与中心两级强调

组件 `01-opening`，默认 8.3 秒。

独立导出：

```sh
node scripts/build.mjs --component 01-opening --output ./exports/01-opening
```

预览入口：`node components/01-opening/preview.mjs ./exports/01-opening`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：conflictCode、eyebrow、hook、managerText、punch、relayText、series、tasks、terminalCode、title、tools。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
