# 千千结 2.0.2 双端性能诊断试用

基于 [atonal519 的千千结 2.0.2](https://github.com/atonal519/ST-MyriadKnots/commit/6fa12442e24c07af9e0fa0bb768e6432a6e34739)。本分支由 kaelisvespera 提供，供隔离测试。原作者与许可见 [LICENSE](LICENSE)。

在 TT 安装扩展时填写仓库 `https://github.com/kaelisvespera/ST-MyriadKnots`，在「分支或标签」填写 `tt-perf-202`，重载后确认版本为 `2.0.2-tt-perf.5`。同一测试实例只启用一个千千结。建议使用独立测试资料和本地模拟服务，保留原有缓存。

1. 用同一份合成长聊天，分别在上一聊天的向量维护已结束和仍在运行时进入，首次生成后复制计时。每次切档前先复制，不必发送真实聊天或完整诊断。
2. 在「记忆管理」展开「详细诊断」，点「复制加载与存储计时」。优先看开头的计时摘要。若首发长时间停顿，可在停顿中另复制一次。
3. 起点按可观测范围取最近聊天点击、切档事件或插件开始。快照时间指首次可用的记忆快照。各阶段可能重叠。浏览器候选请求只能作为参考。

[本版和上版说明](PERF-NOTES.md) · [上游项目](https://github.com/atonal519/ST-MyriadKnots)
