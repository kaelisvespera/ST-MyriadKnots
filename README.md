# 千千结 · 双端性能诊断试用

本地试用版 **2.1.0-tt-perf.43（构建 564）** 由 kaelisvespera 基于 [atonal519 的千千结 2.1.0](https://github.com/atonal519/ST-MyriadKnots/releases/tag/v2.1.0) 制作和维护。公开试用分支目前为 .42，.43 尚未推送，真机表现待验证。

## 试用分支的更新和安装

已在使用 `tt-perf-202` 的用户，请等生成、推敲改写和保存都结束后，在 TT 扩展管理中检查更新，更新后重载。手机和电脑分别更新。同一实例只启用一个千千结。

首次试用时，在 TT 扩展安装页填写仓库 `https://github.com/kaelisvespera/ST-MyriadKnots`，在「分支或标签」填写 `tt-perf-202`。更新前建议备份已有数据。

## 本次变化

- TT 里召回已成功，手动停止正文后，翻页时即使旧回复已被移除或新页还没有文字，也可以继续使用同一轮的召回。连续翻页和重新生成沿用原内容，不重复选材。原引用已改动或缺失时仍会提示。
- 打开长档时，前台可连续整理两个耗时很短的显示批次。每 128 楼仍会检查是否已切换聊天。
- 普通发送时，长档选材的各个阶段沿用本次已测得的定时器等待时间，减少重复等待。大索引评分减少短批次等待，保留逐维计算、原来的候选范围、顺序和预算。

## 如何反馈

1. 使用本地构建 564 时，重载后确认显示 `2.1.0-tt-perf.43`。若遇正文超时后手动停止，请留意同一轮翻页或重新生成是否沿用已成功的召回。
2. 在「记忆管理 → 详细诊断 → 复制加载与存储计时」可查看「开档」「建图分项」「本轮发送」和「选材分项」。如翻页或重新生成时出现重复选材，可一并查看「旧回执核对」。
3. 反馈时注明设备、TT 版本及具体操作，提供相关耗时即可。请勿附上正文、身份信息、密钥或完整私人诊断。

基线为 TT v2.5.1，已做 Windows、Android 和原生 ST 离线模拟。详见[本版与上版更新说明](PERF-NOTES.md)。

[.42 试用回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/00df69445aa63ad1dad5a0aae3d5673f1d50f111) 保留在提交 00df694。

[.41 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/51b89e1112c3d28c33347075b36ee1691b7aea99) 保留在提交 `51b89e1`。

[.40 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/5dce3406ebac82282a4de852167f2aac42545322) 保留在提交 `5dce340`。

[.39 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/0ac07870558b7bf1bc21fd4ac1ce8aae762c8358) 保留在提交 `0ac0787`。

[.38 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/6089a2653642f245fbd689f1f7b4117dd853278a) 保留在提交 `6089a26`。

[.33 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/rollback/2.0.8-tt-perf.33) 保留在提交 `77119ab`。回退前请核实数据格式兼容性并备份，避免覆盖新数据。

[项目许可](LICENSE) · [旧版许可](docs/LICENSE-MITNC-1.0.txt) · [第三方声明](docs/third-party-notices.md)
