# 三助手与成果卡

组件 `06-makers`，默认 5.8 秒。

独立导出：

```sh
node scripts/build.mjs --component 06-makers --output ./exports/06-makers
```

预览入口：`node components/06-makers/preview.mjs ./exports/06-makers`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：approval、brand、caseLabel、leftRole、managerRole、models、rightRole、userRole。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
