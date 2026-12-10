# Magnetic Momentum 在线关卡设计器

- `index.html` 保留原有展示、拖动、逻辑连接、动态演示及导入导出功能。
- `layout.json` 是共享布局文件，初始内容来自 2026-12-11 上传的 JSON，保留全部对象、坐标、ID、连接和原设计说明。旧关卡顺序和旧规则字段仍是原始数据，实际玩法规则以团队 Google Docs 为准。
- 打开页面时读取 GitHub 最新文件，API 不可用时读取 Pages 的公开副本。浏览器自动保存未同步草稿；动态演示不写入正式布局。
- 正式同步：仓库所有者创建短期 fine-grained PAT，仅选中 swe305-game-design 仓库，Contents: Read and write。在网页共享同步窗口输入，点立即同步。凭据仅留在当前页面内存。不要提交或共享凭据。
- 自动同步默认关闭，可明确开启，每次编辑完成并停顿 10 秒后提交。文件 SHA 检查防止覆盖他人已提交的版本。冲突时保留草稿并停止自动同步；先导出草稿，协调后拉取最新版本。
- 仓库外部协作者的 fine-grained PAT 存在 GitHub 限制，组员建议导出 JSON 后交由组长同步；不要使用组长共享 token。
- 本仓库为公开 Pages；JSON 内容公开。Unity 私有游戏仓库中的 DesignReference 为独立旧快照，本页面不会自动修改 Unity 场景或游戏仓库。
- GitHub 文件提交成功与 Pages 静态网站部署完成是不同的状态。页面通过 API 获取最新 JSON，无须等待 Pages 部署。
