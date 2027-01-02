# 千千结 · 双端性能诊断试用

当前试用版 **2.1.0-tt-perf.46（构建 567）** 由 kaelisvespera 基于 [atonal519 的千千结 2.1.0](https://github.com/atonal519/ST-MyriadKnots/releases/tag/v2.1.0) 制作和维护。真机表现待验证。

## 试用分支的更新和安装

已使用 `tt-perf-202` 的用户，请等生成、推敲改写和保存都结束后，在 TT 扩展管理中检查更新，更新后重载并确认版本为 `2.1.0-tt-perf.46`。手机和电脑分别更新。同一实例只启用一个千千结。

首次试用时，在 TT 扩展安装页填写仓库 `https://github.com/kaelisvespera/ST-MyriadKnots`，在「分支或标签」填写 `tt-perf-202`。更新前建议备份已有数据。

## 本次变化

- 普通发送时，千千结会更快地处理常见中英文混排文本。长档评分时直接统计查询词命中次数，减少临时分词列表。仍统计全文长度，保留所有候选和原评分规则。生僻扩展字等复杂文本沿用原分词方式。
- 开档、向量请求、选材预算、翻页回执和时间核验沿用 .45。刷新后时间提醒数量的问题仍在等原作者确认。

## 如何反馈

1. 请优先记录同一长档刷新后第一次普通发送和随后普通发送的拦截、选材与向量耗时。翻页复用回执的耗时请单独记录。
2. 在「记忆管理 → 详细诊断 → 复制加载与存储计时」可查看「开档」「建图分项」「本轮发送」和「选材分项」。如刷新后翻页失效，请一并查看「最近时间核验」和「最终时间项」。
3. 反馈时注明设备、TT 版本及具体操作，提供相关耗时即可。请勿附上正文、身份信息、密钥或完整私人诊断。

基线为 TT v2.5.1，已做 Windows、Android 和原生 ST 离线模拟。详见[本版与上版更新说明](PERF-NOTES.md)。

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
