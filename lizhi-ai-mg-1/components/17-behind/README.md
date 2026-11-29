# 深紫分工案例

组件 `17-behind`，默认 23.3 秒。

独立导出：

```sh
node scripts/build.mjs --component 17-behind --output ./exports/17-behind
```

预览入口：`node components/17-behind/preview.mjs ./exports/17-behind`。生成的 index.html 可由 Hyperframes preview/snapshot 打开；不会自动渲染。

[参数 schema](schema.json) · [默认配置](default.json) · [场景源码](scene.mjs)

语义参数：document、goal、manager、taskA、taskB、title、videoLabel、writerTask。text字段与动态数据目标见总 catalog；媒体槽由调用者提供。
