# 项目分出三工作区

组件 `12-worktrees`，默认 3.7 秒。

独立导出：

```sh
node scripts/build.mjs --component 12-worktrees --output ./exports/12-worktrees
```

预览入口：`node components/12-worktrees/preview.mjs ./exports/12-worktrees`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：paths、project、title、workers。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
