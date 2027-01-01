# 千千结 · 双端性能诊断试用

本地试用版 **2.1.0-tt-perf.42（构建 563）** 由 kaelisvespera 基于 [atonal519 的千千结 2.1.0](https://github.com/atonal519/ST-MyriadKnots/releases/tag/v2.1.0) 制作和维护。真机表现仍待验证。

## 试用分支的更新和安装

本地构建尚未推送。以下入口目前提供 .41，等 .42 发布后再用它更新到本版。

已在使用 `tt-perf-202` 的用户，请等生成、推敲改写和保存都结束后，在 TT 扩展管理中检查更新，更新后重载。手机和电脑分别更新。同一实例只启用一个千千结。

首次试用时，在 TT 扩展安装页填写仓库 `https://github.com/kaelisvespera/ST-MyriadKnots`，在「分支或标签」填写 `tt-perf-202`。更新前建议备份已有数据。

## 本次变化

- TT 打开长档时，若本机缓存精确命中，且本次扫描的同位置正文逐字相同，就沿用刚算出的正文指纹。覆盖检查仍逐楼核对选页、归属和排除状态。
- 普通发送时，常用中英文分词和人物变化查找少做重复计算。在支持任务调度的 TT 前台窗口，选材时多次短等待累计到 8 毫秒，就在本阶段切换到普通任务队列。长档检查和大索引向量评分也减少定时器等待，仍分段让行。
- 选材范围、顺序、预算和原文引用规则不变。翻页、有正文和没有正文时的重新生成仍先核对同一轮回执，核对通过后沿用原内容。

## 如何反馈

1. 更新重载后确认显示 `2.1.0-tt-perf.42`。按平常习惯打开长档、发送消息即可，无需为测试专门生成正文。
2. 在「记忆管理 → 详细诊断 → 复制加载与存储计时」可查看「开档」「建图分项」「本轮发送」和「选材分项」。如翻页或重新生成时出现重复选材，可一并查看「旧回执核对」。
3. 反馈时注明设备、TT 版本及具体操作，提供相关耗时即可。请勿附上正文、身份信息、密钥或完整私人诊断。

基线为 TT v2.5.1，已做 Windows、Android 和原生 ST 离线模拟。详见[本版与上版更新说明](PERF-NOTES.md)。

[.41 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/51b89e1112c3d28c33347075b36ee1691b7aea99) 保留在提交 `51b89e1`。

[.40 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/5dce3406ebac82282a4de852167f2aac42545322) 保留在提交 `5dce340`。

[.39 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/0ac07870558b7bf1bc21fd4ac1ce8aae762c8358) 保留在提交 `0ac0787`。

[.38 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/6089a2653642f245fbd689f1f7b4117dd853278a) 保留在提交 `6089a26`。

[.33 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/rollback/2.0.8-tt-perf.33) 保留在提交 `77119ab`。回退前请核实数据格式兼容性并备份，避免覆盖新数据。

[项目许可](LICENSE) · [旧版许可](docs/LICENSE-MITNC-1.0.txt) · [第三方声明](docs/third-party-notices.md)
