# 千千结 · 双端性能诊断试用

当前试用版 **2.1.1-tt-perf.47（构建 568）** 由 kaelisvespera 基于 [atonal519 的千千结 2.1.1](https://github.com/atonal519/ST-MyriadKnots/tree/v2.1.1) 制作和维护。真机表现待验证。

## 试用分支的更新和安装

已使用 `tt-perf-202` 的用户，请等生成、推敲改写和保存都结束后，在 TT 扩展管理中检查更新，更新后重载并确认版本为 `2.1.1-tt-perf.47`。手机和电脑分别更新。同一实例只启用一个千千结。

首次试用时，在 TT 扩展安装页填写仓库 `https://github.com/kaelisvespera/ST-MyriadKnots`，在「分支或标签」填写 `tt-perf-202`。更新前建议备份已有数据。

## 本次变化

- 跟进原版 2.1.1。重新生成、翻页、提醒和上下文容量核验均沿用原版规则。资料变化导致暂停时，可按提示选择「下次重新召回一次」，随后手动重新生成才可能产生额外请求和费用。
- 保留试用版的开档、选材、向量与提交计时。首次发送的选材让行按尝试单独保存。手停后重新生成、连续翻页或再次发送，仍能在「复制加载与存储计时」中查看首发等待和分项。切换开档或刷新前请先复制。
- 本版沿用原版的长档和缓存优化。合成测试中，刷新后前文选页信息变化仍可能触发暂停。手工摘要变长、超出原预算时，提醒仍可能被裁减。真机表现待验证。

## 如何反馈

1. 请优先记录同一长档刷新后第一次普通发送和随后普通发送的拦截、选材与向量耗时。重新生成或翻页后，请查看「首发选材让行」「首发阶段内让行」和最近一次回执分项。
2. 在「记忆管理 → 详细诊断 → 复制加载与存储计时」可查看「开档」「建图分项」「本轮发送」和「选材分项」。如刷新后翻页失效，请一并查看「最近时间核验」和「最终时间项」。
3. 反馈时注明设备、TT 版本及具体操作，提供相关耗时即可。请勿附上正文、身份信息、密钥或完整私人诊断。

基线为 TT v2.5.1，已做 Windows、Android 和原生 ST 离线模拟。详见[本版与上版更新说明](PERF-NOTES.md)。

[.46 试用回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/c6b125f9434e71edaf30727a700578611429c0f6) 保留在提交 `c6b125f`。

[.45 试用回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/89127d0fc39e6a2c66dfb7dcf705c8b024e3e5df) 保留在提交 `89127d0`。

[.44 试用回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/6d595fd2d6723b983f3fe7e72d56e16edc15528d) 保留在提交 `6d595fd`。

[.43 试用回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/c3586f9fc66d065c6be5399ec7dec3058730993c) 保留在提交 `c3586f9`。

[.42 试用回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/00df69445aa63ad1dad5a0aae3d5673f1d50f111) 保留在提交 00df694。

[.41 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/51b89e1112c3d28c33347075b36ee1691b7aea99) 保留在提交 `51b89e1`。

[.40 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/5dce3406ebac82282a4de852167f2aac42545322) 保留在提交 `5dce340`。

[.39 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/0ac07870558b7bf1bc21fd4ac1ce8aae762c8358) 保留在提交 `0ac0787`。

[.38 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/6089a2653642f245fbd689f1f7b4117dd853278a) 保留在提交 `6089a26`。

[.33 回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/rollback/2.0.8-tt-perf.33) 保留在提交 `77119ab`。回退前请核实数据格式兼容性并备份，避免覆盖新数据。

[项目许可](LICENSE) · [旧版许可](docs/LICENSE-MITNC-1.0.txt) · [第三方声明](docs/third-party-notices.md)
