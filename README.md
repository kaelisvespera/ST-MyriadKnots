# 千千结 · 双端性能诊断试用

当前试用版 **2.1.1-tt-perf.48（构建 569）** 由 kaelisvespera 基于 [atonal519 的千千结 2.1.1](https://github.com/atonal519/ST-MyriadKnots/tree/v2.1.1) 制作和维护。真机表现待验证。

## 试用分支的更新和安装

已使用 `tt-perf-202` 的用户，请等生成、推敲改写和保存都结束后，在 TT 扩展管理中检查更新，更新后重载并确认版本为 `2.1.1-tt-perf.48`。手机和电脑分别更新。同一实例只启用一个千千结。

首次试用时，在 TT 扩展安装页填写仓库 `https://github.com/kaelisvespera/ST-MyriadKnots`，在「分支或标签」填写 `tt-perf-202`。更新前建议备份已有数据。

## 本次变化

- 新生成的回执能识别酒馆为前文单页回复补齐的第 0 页编号和相同正文。编辑当前 AI 回复后翻页，核对通过就沿用原选材。原生 ST 也能识别等待生成的空白新页。
- 前文实际换页、改文或时间资料变化时仍会核验。暂停提示和计时诊断会尽量说明哪些字段有差异，不显示聊天正文。普通翻页不会自动重新选材。
- 旧回执沿用原核验方式，已失效的楼层不保证恢复。需要重新选材时，先点「下次重新召回一次」，再手动重新生成，可能产生额外费用。

## 如何反馈

请优先观察更新后新生成的楼层。若只改当前 AI 回复后翻页仍被暂停，可在「记忆管理 → 详细诊断 → 复制加载与存储计时」查看「最近时间核验」和「最终时间项」。反馈时注明设备、宿主版本和差异类别即可，请勿提供聊天正文、存档或密钥。

按 TT v2.5.1 的 Windows、Android 环境和原生 ST 1.20.2 做了离线模拟，真机待验。详见[本版与上版更新说明](PERF-NOTES.md)。

[.47 试用回退点](https://github.com/kaelisvespera/ST-MyriadKnots/tree/92a924cfe951fcc643925ac5ae90e1b94796cd4a) 保留在提交 `92a924c`。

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
