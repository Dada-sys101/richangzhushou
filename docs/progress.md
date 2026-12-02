# 项目进度（派生摘要）

## 2026-12-01 — 百宝箱小游戏（本地）

- 用户端已接入四款小游戏，支持本机续玩、触屏和键盘操作。构建开关与现有登录守卫已通过浏览器检查。
- 使用模拟会话及同步接口，在 Chromium 的 375、390、430、768、1440 CSS 像素宽度验证了四款游戏的操作、页面返回、刷新续玩、存档损坏和浏览器禁写。已有有效离线会话且 Service Worker 已激活时，断网重开和继续游戏通过。离线时已有站点图标请求失败；首次安装接管时曾出现自动化导航等待超时，真机首装体验待确认。
- 原开发基线 `3b5e982` 的 40 项聚焦用例通过。以线上基线 `24daa129` 重建后，启用版和关闭版分别通过上述五档屏宽检查。依赖修复后 npm 11.18.0 锁定安装、Prisma generate、完整 `npm run quality`、30 项供应链治理测试和 1056 个 SBOM 组件验证通过。用户端 527/527；本地 API 495 通过、140 跳过，数据库覆盖由 CI 单独验证。正式依赖审计高危和严重均为零。
- 2026-12-02 用户授权依赖修复、提交、推送、创建 PR、CI 通过后合并，以及现有 alifei.xyz 私有预览部署。候选基于 `24daa129`，将 `cross-spawn` 更新至 7.1.2，将 `@prisma/config@7.9.1` 使用的 `effect` 更新至 3.22.5。数据模型及迁移目录无变动。发布结果以私有预览发布评估为准。

## 2026-10-27 — UI 候选已推送 / 实施 CI 通过

- 用户明确授权 commit/push/更新既有 PR；实施 f50d20c 已进入 Draft PR #83，尚未 Ready/合并/部署。
- PR CI 40458997179、Push CI 40458991356 三项 SUCCESS；MySQL 8.4.13 数据库 162/162、Chromium desktop/mobile 86/86、Linux Bootstrap 18/18。补齐下方本地检查点的对应 CI 缺口，保留 Windows 失败/DB skipped 事实。
- 本交付记录后续提交另核最终 HEAD CI；目标 release 构建、备份、部署和真机/真正离线验收尚待，canonical 不晋级。见 [候选记录](60-ui-release-candidate-20261027.md)。

## 2026-10-27 — 已确认 UI 的发布准备（DONE_LOCAL / UNCOMMITTED）

- 用户认可 UI 并要求推进上线准备；补齐安全依赖修复、E2E 更多/新增入口与发布回滚记录，不扩展新功能。
- 干净安装、完整 quality（1157 passed / 140 DB skipped）、治理 30/30、审计 0 High/Critical、SBOM 1056 通过；保留 6 Moderate、1 Low 及既有许可证待审核项。下方 UI 轮次的 High 阻塞已被本次修复替代。
- E2E 86 项仅收集及修改文件 TS 检查通过；Windows Bootstrap 3 passed / 15 failed，待 Linux CI。候选未提交、未部署；现有 d3db83b 服务正常，health 200。见 [候选记录](60-ui-release-candidate-20261027.md)。

## 2026-10-27 — 同类记录页面 UI 统一（DONE_LOCAL / UNCOMMITTED）

- 基于 Apple 提醒事项和 Microsoft To Do 官方界面，统一待办/日程/提醒详情与编辑、账单表单/行操作、行程详情/编辑与子项操作；移除待办专用样式，复用记录页样式与更多组件。无 API、数据库或依赖变更。
- 五档本地布局/错误/未保存保护、1157 项测试（Web 502，140 数据库测试 skipped）、构建与契约检查通过。完整 quality 在正式审计 FAIL_CLOSED：现有四项依赖含 High，替代此前超时的未知结果。真机/真实离线待验收，未提交或部署。
- 参考、范围、矩阵和发布阻塞见 [UI 统一记录](59-record-ui-system-20261027.md)。替代下方两轮单页样板，不推进 canonical 状态。

## 2026-10-26 — 待办详情操作排版（DONE_LOCAL / UNCOMMITTED）

- 编辑/完成改为并排主操作，取消/删除降为次级行；清理重复标题和卡片装饰，与待办编辑样板保持一致。请求、确认和状态逻辑不变。
- 45 项组件测试、Web Lint/类型/构建及五档浏览器布局检查通过；完成失败重试、删除恢复、长标题与返回流程有本地合成数据证据。真机/真实离线未验证，上一轮依赖审计超时缺口保留；未提交或部署。见 [详情操作区记录](58-task-detail-actions-20261026.md)。

## 2026-10-26 — Impeccable 待办编辑样板（本地完成，审计待验证）

- 安装固定版本 Impeccable，以现有暖白/紫色为基础精简待办编辑页：单一主标题、多行标题输入、扁平表单和文档流操作区；保留工作包 A 导航。无 API、数据库、依赖或全局设计系统变更。
- 定向 45 项测试及五档视口的布局/未保存返回保护通过；保存 503 后重试、无截止时间保存通过。首轮测试类型声明错误已修复，第二轮 quality 的格式、Lint、类型、1154 项测试（140 数据库测试 skipped）、构建及契约校验通过；最后依赖审计与单独重试均超时，完整 quality 未通过。真机与真实离线仍待测。
- 详细安装来源、实现、证据与边界见 [待办编辑样板](57-task-editor-impeccable-20261026.md)。未提交或部署，不推进 canonical 门禁。

## 2026-10-23 — 手机内页导航工作包 A（DONE_LOCAL / UNCOMMITTED）

- 基于 fbb9933 复用 #78 的内页底部导航，补全手机/桌面详情页所属栏目高亮及读屏标记；栏目沿现有路由父级解析，返回来源不改变栏目归属。未修改 API、数据库、依赖或运行配置。
- 五档宽度的待办编辑、新账单、日程/行程详情和快速新增回首页、未保存内容取消/确认离开、日程浏览器 Back、HTTP 503 错误页导航通过；使用本地合成接口，未验证真实设备、真实离线恢复或数据库 E2E。
- 完整 quality 重跑通过（首次 OpenAPI 校验成功后进程退出异常）：1153 passed / 140 数据库测试 skipped，Web 498/498，构建、Prisma、OpenAPI、离线 migration diff、审计无 High/Critical；context 与差异检查通过。详细结果与局限见 [工作包 A](56-mobile-navigation-a-20261023.md)。本次未提交或部署，不包含在既有 PR #83 CI 中；保留原 checkout 修改和 canonical 任务快照，未开始 B/C。

> 下方交付更新仅适用于 Vite 补丁，不适用于本次导航改动。

> 2026-10-23 交付更新：补丁 fb50097 已提交推送，Draft PR #83 已创建；PR CI 39916174760 SUCCESS（数据库 162 项、浏览器 86 项通过），Push CI 39916145898 也为 SUCCESS。后续文档提交的最终 HEAD/CI 以 PR 为准。详见 [交付快照](55-vite-security-patch-20261023.md)；以下未提交状态为早期检查点，未合并或部署。

## 2026-10-23 — Vite 安全依赖补丁（DONE_LOCAL / UNCOMMITTED）

- 承接更新准备后用户的继续指示；两个前端 Vite 最低版本提高至 ^8.2.4，锁文件统一修复版及所需 PostCSS/Rolldown 配套依赖。未改业务、数据库、API、运行配置或门禁。
- 干净安装、完整 quality、正式审计、依赖树和 SBOM PASS；治理 30/30，业务测试 1148 passed / 140 skipped。High/Critical 均为 0，仍有 8 Moderate。
- SBOM 1057 components；许可证清单 1176 packages，保留 8 missing/unresolved 和 25 manual review required；变化包均声明 MIT，无新增安装脚本。
- 本地基于 6cab22f，尚无补丁提交或远端 CI，预览仍为 d3db83b；未提交、推送、PR、部署或真实服务调用。原目录四项内容哈希保持不变。
- 详细范围、证据与后续见 [修复记录](55-vite-security-patch-20261023.md)。下方准备阶段的审计失败是修复前事实，未覆盖最新本地通过结果。

## 2026-10-23 — 最新基线对齐与私有预览更新准备

- 本轮 DONE_LOCAL / PREPARATION_COMPLETE；仅文档与验证，无业务实现、提交、推送、PR 或部署。
- Integration 6cab22f，PR #77～#82 已合并；历史 merged CI 38364527083 三项 SUCCESS，浏览器报告上传 SKIPPED。
- 服务器仍运行 d3db83b1-20260924T133437Z，API/Nginx/MySQL active；#78～#82 尚未部署，本轮未重跑业务/设备验收。
- 正式审计 FAIL_CLOSED：Vite 8.2.0 High；共 8 moderate、1 high。quality 仅最终审计失败；其余阶段通过，业务测试 1148 passed / 140 skipped、治理 30/30。
- 原目录四项未提交内容保留；独立分支 codex/preview-readiness-20261022。兼容性未发现 schema/migration/DTO/OpenAPI/运行配置/CORS 变更。
- 候选、验证、回滚及验收见 [准备清单](54-private-preview-update-plan-20261023.md)。

> 以下为历史阶段记录；当时的 DONE_LOCAL、未提交及旧“当前”版本不覆盖上面的核验。

## 2026-10-11 — V15-H7-PROPOSAL-FIELD-WHITELIST-FIX-001（DONE_LOCAL / NOT_COMMITTED）

- 两次 fetch 核对远端 Integration 均为 `10847ee123283bdb22a3a1f0fec5530fdbcc734b`；使用独立 Worktree 和 `codex/v15-h7-proposal-whitelist-fix-001`，原始 `work` 保持干净。
- 修复前，`SUCCESS` operation 在 `confidence="0.0000"` 且 clarification 非空时跳过全部领域字段校验。三个 Provider 路径 × 五类 operation × `userId`/`token` 的 30 项 mock 反例全部复现：请求返回 SUCCEEDED，非法字段进入 Proposal 创建结果。
- Proposal 持久化前现在逐项复用现有 Create DTO 校验；澄清路径仅允许省略未提供的必填事实，已提供值仍受 DTO 约束。未知字段、服务端专属字段和 DTO 转换会丢弃的特殊键均拒绝，不静默清洗后持久化；最终正式写入继续完整校验。
- 新增 212 项测试，覆盖 Fake 与使用 mock transport 的真实 DeepSeek/OpenAI Adapter、五类 operation、合法部分字段、合法 UNCERTAIN 空 fields、正常 SUCCESS、嵌套提醒字段和第二个 operation 非法的整组失败。断言 `aiProposal.create` 字段及调用次数、请求/attempt 的 FAILED / DOMAIN_INVALID 分类、`AI_DOMAIN_VALIDATION_ERROR`、单次 Provider 调用及零重试；原生 fetch 为零，Prisma 全部 mock。
- 定向 8 文件 317/317，API 全量 495 passed / 140 skipped，全仓 1148 passed / 140 skipped。完整 `quality`（context、format、lint、typecheck、tests、build、Prisma、OpenAPI、离线 migration diff、审计）通过；140 项数据库集成测试因未设置测试数据库而跳过。
- 审计 High/Critical 均为 0；既有六项 Moderate 为 `@nestjs/platform-express`、`@prisma/adapter-mariadb`、`fast-uri`、`mariadb`、`multer`、`postcss-selector-parser`，本轮未修改依赖、锁文件或审计门禁。
- 未连接真实数据库或 Provider，未使用生产凭据，未修改运行时开关、Preview、Cloud Environment 或 Live 评估 CLI；未 commit、push、PR、merge 或部署。历史 H7 CLOSED 记录保持原样，本轮仅形成独立 Commit Gate 前的本地候选。

## 2026-10-08 — V15-BUDGET-MONTH-FIXTURE-CLOUD-004（BUDGET_MONTH_FIXTURE_CLOUD_READY）

- Cloud 初始工作区干净；显式 fetch 并核对远端 Integration HEAD 为 `c19df9e4eac78ad8841b7e5386b4ca00f79b797b`，从该基线创建 `codex/budget-month-fixture-cloud-004`。
- Node `24.19.0`、隔离 npm `11.18.0` 执行 `install:locked`，安装脚本策略检查和 rebuild 通过；完成 config/contracts 共享包构建。
- BudgetsView 测试复现 `8 passed / 3 failed`：实际月份为十月，九月 fixture 被当前月筛选隐藏。仅在测试中固定 Date 为 `2026-09-15T04:00:00.000Z`，每项测试后恢复真实时间，并明确断言加载 `2026-09`。
- 验证通过：BudgetsView `11/11`；Web 全量 `61 files / 493 tests`；Web lint、typecheck、build；共享 config/contracts lint、typecheck、build 和测试（`8/8`、`151/151`）；修改文件格式检查与 `git diff --check`。
- 仅修改测试及两份进度文档；未修改生产代码、依赖、锁文件、AGENTS.md 或 Cloud setup script。未执行 audit，基线既有安全问题留给独立依赖修复；未连接真实数据库/AI Provider，未修改 Preview；未 commit、push、PR、merge、rebase 或部署。

## 2026-09-15 — UIR-02 私有预览候选（DEVICE_ACCEPTANCE_PASS）

- Luna 完成限定范围实现，候选提交 `05e4d696` 已推送至 PR #41；push/PR 两组 CI 的 quality、db-validation、browser-qa 全绿。
- 受保护备份后，私有预览切换至 `/opt/daily-assistant-preview/releases/05e4d696-20260915T091034Z`。用户端、改密页、管理端、PWA 资源、API liveness、服务和近期错误日志检查通过；旧 release 保留回滚。
- 用户已确认上述 iPhone/Android 真机项目均正常，UIR-02 更新为 `DEVICE_ACCEPTANCE_PASS`。
- PR #41 已合并为 Integration `d05b25cb`，合并 CI `34952298758` 的 quality、db-validation、browser-qa 全绿；公网未发布，未开始 UIR-03。

## 2026-09-15 — UI 重构规划移植（DONE_LOCAL / NOT_PUSHED）

- 以远端 Integration `77bedde231b11342e7bbec40234fc1ee5bcb6860` 为新基线，移植 UIR-00/01、实际 UI 审计、九项未决决策和 UIR-02 Luna 契约。
- 10 个重叠状态文档均逐项保留并合并 MOBILE-C4、PR #38/#39、Web Push H6/H8、当前私有预览 release 和最新 CI 事实。
- UIR-02 为 `NOT_STARTED / CONTRACT_READY_LOCAL / PLANNING_NOT_IN_INTEGRATION`；本轮不修改业务代码、不推送、不创建 PR、不部署。

## 2026-09-14 — 必填日期时间默认选中当天（PRIVATE_PREVIEW_DEPLOYED）

- 实机截图显示“今天”只有描边提示，空的必填提醒时间尚未真正选中，因而“确定”仍被禁用。日期时间选择器现在仅在打开空的必填字段时临时选中今天，确认可用；取消不写回表单。
- PR #38 已合入 Integration `8bbb302`，合并 CI `34823090430` 的 quality、db-validation、browser-qa 全绿。受保护备份 `daily_assistant_preview_20260914T084007Z.sql.gz` 后，私有预览已部署 `/opt/daily-assistant-preview/releases/8bbb3022-20260914T083606Z`，并通过入口、提醒深链接、Manifest、Service Worker、新资源、服务和日志检查；iPhone/Android 复验待执行。

## 2026-09-14 — R1.1 私有预览 Web Push 实机验收（DONE_LOCAL）

- 用户明确选择在现有私有预览使用应用外提醒，并确认 `web-push@3.6.7` 的 MPL-2.0 使用边界；H8 已关闭。
- 已在服务器生成并仅以 root `600` 权限保存 VAPID 与订阅加密密钥；Push 双开关已开启，API 重启后 active 且启动日志无异常。数据库预检确认 Push 表完整、无旧订阅/送达记录，受保护备份为 `daily_assistant_preview_20260914T063732Z.sql.gz`。
- 用户确认真实设备订阅、系统送达、通知点击、退订和重新开启均正常；H6 在本私有预览范围关闭，提醒调度器已恢复。密钥重写过程曾使一条既有到期提醒进入 `NOTIFICATION_UNAVAILABLE`，未创建 Push 送达记录，仍沿既有重试路径处理。

## 2026-09-14 — iPhone 当天日期时间确认修复（DONE_LOCAL）

- 提醒选择当天时，部分 iPhone 会把本地化日期字符串与 ISO 最小时间进行文本比较，导致“确定”不可用。组件现用 `formatToParts()` 组装 ISO 日期；专项回归测试和完整 `npm run quality` 均通过。PR #36 已合入 Integration `9ddc354`，合并 CI `34819073059` 全绿，并已部署私有预览。

## 2026-09-14 — REL-03 私有预览 readiness 收口（DONE_LOCAL）

- 只读复核确认 active release、API/Nginx/MySQL、健康检查、最新受保护备份和应用回滚目标均可用。
- 新增 `docs/50-rel-03-private-preview-runbook.md`，固化私有预览的预检查、受控发布、发布后验证、应用回滚与数据库恢复边界。
- 未创建资源、未更改服务器配置、未开放公网或生产环境；简化运营记录 PR #35 已合并为 Integration `6e3ba34`，合并 CI `34810670074` 的 quality、db-validation、browser-qa 全绿，私有预览进入持续使用与反馈修复。

## 2026-09-14 — MOBILE-C4 合入 Integration（DONE_INTEGRATION）

- iPhone/Android 私有预览实机验收已由用户确认通过。候选 `8e9f53e` 的 CI、发布后检查和设备验收证据完整；PR #34 已合并为 Integration `e407157`，合并 CI `34800440131` 全绿。

## 2026-09-14 — MOBILE-C4 私有预览部署（DEVICE_ACCEPTANCE_PENDING）

- 候选 HEAD `8e9f53e` 的 CI `34797681890` 全绿，已部署至 `/opt/daily-assistant-preview/releases/8e9f53e0-20260914T1007Z`。
- 部署前备份为 `/opt/daily-assistant-preview/shared/backups/daily_assistant_preview_20260914T020652Z.sql.gz`；回滚 release 为 `/opt/daily-assistant-preview/releases/b18b91d0-20260912T0735Z`。
- 私有入口主要页面、API 健康、Manifest 与 Service Worker 均返回 200，API/Nginx/MySQL 服务正常；下一步执行 iPhone/Android 实机验收。

## 2026-09-14 — MOBILE-C4 C4.4 AI 页面改版（DONE_LOCAL）

- 草稿、提案核对和 AI 生成页面已统一共享页面壳、确认层级、中文状态与窄屏操作区；未修改 AI 写入规则、接口或数据语义。
- 专项 48 tests 和完整 quality 通过；最终 CI `34797420362` 的 quality、db-validation、桌面/移动 browser-qa 全绿，设备验收待执行。

## 2026-09-14 — MOBILE-C4 C4.3 详情页面改版（DONE_LOCAL）

- 完成计划详情与行程详情的信息分区、编辑态、操作区和窄屏布局统一，并修复行程金额/节点分隔符异常字符。
- 五档 CSS 视口、PlannerDetail 12 项专项测试和完整 quality 通过；当前为 `UNCOMMITTED`。

## 2026-09-12 — MOBILE-C4 C4.2 日程、待办、提醒页面改版（DONE_LOCAL）

- `CalendarView.vue`、`TasksView.vue`、`RemindersView.vue` 已完成统一页面结构、响应式表单、状态列表和操作区改版。
- 375、390、430、768、1440 CSS px 真实页面渲染无横向溢出或越界控件；专项测试和完整 quality 通过。
- C4.2 当前为 `UNCOMMITTED`；下一切片为 C4.3 计划与行程详情页。

## 2026-09-12 — MOBILE-C4 C4.1 记账页面改版（DONE_LOCAL）

- 完成 `TransactionsView.vue` 与 `TransactionFormView.vue` 的信息层级、响应式布局、中文反馈和操作区统一，业务逻辑与路由行为保持不变。
- 五档 CSS 视口运行检查通过；Web 专项验证和完整 `npm run quality`、`git diff --check` 通过。
- 改动仍为 `UNCOMMITTED`；数据库支持的 browser-qa、CI、私有预览及手机实机验收留待交付门禁，下一切片为 C4.2 日程/待办/提醒。

## 2026-09-12 — MOBILE-C1 二级页面壳（FOURTH_FEEDBACK_FIX_DEPLOYED / DEVICE_RECHECK_PENDING）

- MOBILE-B PR #30 已合并为 Integration `5d6c5c5`，合并后 CI run `34667321147` 的三个任务全部通过。
- 新增 `SecondaryPageShell`、`SectionCard`、`FormActions`，统一二级页面宽度、分区、间距、安全区和移动端操作尺寸。
- 首批迁移资金账户、分类管理、月度预算、同步冲突、修改密码；保留原路由、返回策略和业务逻辑。
- 完整 quality 与差异检查通过：Web 28 files/132 tests、API 34 files/281 tests；提交 `91c4fed` 已推送到 PR #31，两组 CI 的 quality、db-validation、browser-qa 全绿，等待私有预览部署授权和实机视觉验收。
- 已在备份后部署 `/opt/daily-assistant-preview/releases/91c4fed0-20260912T0238Z`；入口、API 健康、Manifest、Service Worker、五个页面深链接、新构建资源与服务日志检查通过，等待实机视觉验收。
- 实机反馈发现标题区域遮挡和按钮重叠；共享样式已取消移动端错误页头偏移，修正预算卡片纵向布局，并收紧 375–520px 表单、资源行和双按钮操作区的换行规则。完整 quality 与差异检查通过，待候选 CI 和预览更新。
- 修复提交 `32c44e0` 的两组 CI 全绿；备份后已部署 `/opt/daily-assistant-preview/releases/32c44e00-20260912T0313Z`，部署后入口、API、PWA 资源、五个深链接和服务日志检查通过，等待设备复验。
- 第二轮实机截图反馈后，账单页手机筛选区调整为稳定的两列字段和独立复选行，工具按钮等宽排列；返回操作扩大触控区并增加与标题间距。完整 quality 与差异检查通过，等待候选 CI 和预览更新。
- 修复提交 `4ffd32d` 的两组 CI 全绿；备份后已部署 `/opt/daily-assistant-preview/releases/4ffd32d0-20260912T0332Z`，API、账单深链接、PWA 资源与服务日志检查通过，等待设备复验。
- 第三轮反馈确认设备仍未命中 520px 布局；线上 CSS 已核对无部署遗漏。账单页强制分行规则现扩展至 768px 移动端断点，完整 quality 和差异检查通过，等待候选 CI 与预览更新。
- 第四轮浏览器反馈确认原生月份控件仍可能溢出；账单筛选在移动端改为严格单列，并按用户要求以“开始日期/结束日期”替代单月筛选。列表和 CSV 使用同一范围及类型，默认当月首日至当天；旧 `month` API 参数继续兼容，预算月份保留为业务周期。专项 API 8 tests、Web build、完整 quality 与差异检查通过，等待提交、CI 和预览部署。
- 第四轮提交 `9a99120` 的 push/PR CI runs `34672356593`、`34672358704` 全绿；部署前备份 `daily_assistant_preview_20260912T041524Z.sql.gz`，私有预览已切换至 release `9a991200-20260912T0415Z`，部署后检查通过，等待设备复验。
- 修复提交 `8c3e9e7` 的两组 CI 全绿；备份后已部署 `/opt/daily-assistant-preview/releases/8c3e9e70-20260912T0346Z`，API、账单入口、新 CSS、SW 与服务日志检查通过，等待设备复验。

## 2026-09-11 — MOBILE-B PWA 生命周期（PRIVATE_PREVIEW_DEPLOYED / DEVICE_ACCEPTANCE_PENDING）

- 增加 180/192/512/maskable 图标和完整中文 standalone Manifest。
- 将安装入口从同步徽标移至“我的”：Android 调用原生安装提示，iPhone 展示中文添加到主屏幕步骤，并识别已安装模式。
- Service Worker 改为用户确认更新；检测到新版本时提供“稍后/更新”，存在未保存表单或同步活动时暂缓刷新。
- 完整 `npm run quality` 通过：Web 25 files/129 tests、API 34 files/281 tests，构建、Prisma、OpenAPI、migration diff 与依赖审计通过。
- 提交 `4d86f90` 已推送至 PR #30，两组 CI 矩阵全绿；私有预览已部署 `/opt/daily-assistant-preview/releases/4d86f900-20260911T0846Z` 并通过入口、健康、静态资源与日志检查，等待 iPhone/Android 安装版生命周期验收。
- 根据实机反馈增加页面恢复前台时的版本检查，并让退出后重新登录返回首页；提交 `aebc257` 的两组 CI 最终全绿，修复版已部署至 `/opt/daily-assistant-preview/releases/aebc2570-20260911T0946Z` 并通过部署后复检。
- 第二轮反馈修复 `927dea3` 为更新按钮增加“更新中”和中文失败反馈，重新获取 Service Worker registration，并在 iOS 未触发 controllerchange 时兜底刷新；计划中心默认明确选中当天。本地完整 quality 与两组 CI 全绿，已部署 release `927dea30-20260912T0129Z`，部署后检查通过。
- `d7860cd` 新增 MOBILE-C 草案，将二级页面整理、统一弹窗、日期时间控件和复杂页面迁移拆成四阶段；MOBILE-B 验收前不启动实施。
- 用户于 2026-09-12 接受将旧安装实例更新按钮仍不完全可靠、iOS 根页面系统边缘手势无法完全关闭作为非阻塞已知限制暂时搁置；MOBILE-B 进入 `ACCEPTED_WITH_DEFERRED_LIMITATIONS`，等待 PR #30 独立合并授权后再启动 MOBILE-C1。
- `e756c0b`/`727cb60` 让新 Worker 后台接管、用户按钮只负责安全刷新，并兼容精简 Service Worker 接口；首次 CI 暴露并修复测试桩兼容问题，最终两组 CI 全绿，release `727cb600-20260912T0203Z` 部署检查通过。根页面增加横向过度滚动抑制，下级页面返回历史不变。

## 2026-09-11 — MOBILE-A 导航与移动端壳（ACCEPTED / READY_TO_MERGE）

- 建立统一 Navigation Policy，根 Tab 使用 replace，业务列表/详情保留 Browser History；`returnTo` 只表达直接父级并过滤外部或递归值。
- 直接打开详情时写入可预测的业务 fallback，使应用内返回与浏览器/系统返回采用同一浏览器历史来源。
- 20 轮根 Tab 互切硬性场景、深链接返回、未保存表单保护在 375/390/430/768/1440 与 WebKit mobile 自动化中通过；用户已确认真实 iPhone/Android 验收通过。
- 当前已推送并创建 PR #29；认证数据库就绪与全中文错误修复 `77718a0`、未登录缓存隔离修复 `fa0ee53` 的本地质量和两组 CI 全绿，已部署至 `/opt/daily-assistant-preview/releases/fa0ee530-20260911T0738Z`。发布前备份、目标顺序构建、公开数据库健康、中文登录错误响应与日志检查通过，等待实机验收。

## 2026-09-09 — R1.1 Web Push 本地候选

- `codex/web-push-reminders` 已完成订阅/送达模型、字段加密、用户隔离 API、PWA
  Service Worker、提醒页开关、真实 Web Push 适配器、重试与失效处理。
- 临时 MySQL 8.4.9 完成 13 migrations、schema zero-diff 和 18 files/161 tests；Chromium
  受控 Push API 的订阅、刷新恢复、退订、权限拒绝及五档宽度验证通过。
- 最终完整 `npm run quality` 与 audit 0 通过；真实 Push/系统通知/设备送达、远端 CI、部署和启用仍未执行。

## 2026-09-09 — R1.1 Web Push 本地候选

- `codex/web-push-reminders` 已完成订阅/送达模型、字段加密、用户隔离 API、PWA
  Service Worker、提醒页开关、真实 Web Push 适配器、重试与失效处理。
- 临时 MySQL 8.4.9 完成 13 migrations、schema zero-diff 和 18 files/161 tests；Chromium
  受控 Push API 的订阅、刷新恢复、退订、权限拒绝及五档宽度验证通过。
- 最终完整 `npm run quality` 与 audit 0 通过；真实 Push/系统通知/设备送达、远端 CI、部署和启用仍未执行。

## 2026-09-08 — Prisma override 正式兼容性验证（FORMAL_COMPATIBILITY_VERIFIED_LOCAL）

- 复核仓库外最小复现并验证哈希：旧 SBOM `invalid` 根因是 npm 11.13.0 未跨 workspace/file link 传播根 overrides，不是 patched 依赖天然不兼容。
- 本地候选保留 Prisma 7.9.1，精确 override `deepmerge-ts@8.0.2`、`mariadb@3.4.7`、`mysql2@3.24.3`，并以 packageManager、精确 engine、engine-strict 与 CI 断言固定 npm 11.18.0；过期 deepmerge 例外已清空。
- 外部 clean install、npm ls、audit 0、两类 SBOM、治理 30/30、license inventory、完整 quality、一次性 MySQL 8.4.11 18 files/160 tests 和真实数据库 Chromium smoke 44/44 均通过。license 仍有 8 项 missing/unresolved、24 项人工复核。
- 候选仅为本地未提交审阅材料；新候选 CI 未运行，未提交、推送、修改 PR 或部署，远端 PR #25 仍显示旧 quality 失败与旧 db/browser 成功。R1 继续 `BLOCKED / NOT_READY`。证据目录：`D:\daily-assistant-prisma-override-compat-20260908-093516`。

## 2026-09-07 — 执行规则本地同步（DONE_LOCAL / UNCOMMITTED）

- 根据用户要求，将共享审阅对话中的规则澄清落实到本地 AGENTS.md、PLANS.md 与 tasks/PR19.md：常规本地任务无需独立契约，只读任务无需写状态，按影响范围验证，已有有效授权不重复申请，历史限制保持原适用范围。
- 保留提交、推送、PR、合并、迁移、真实服务与部署的独立授权及完整集成/发布门禁。R1 仍为 BLOCKED / NOT_READY；未修改依赖、业务、数据库或部署配置。
- 核查个人 deepseek-direct-worker 和 product-architecture-planner 的相关规则：已支持范围内自主执行，固定 Git 操作保护无需放宽；未修改个人技能或系统/插件技能，也未调用 DeepSeek。
- 原有 12 份未提交文档修改保留；本次只新增规则与进度记录，不创建提交、不推送。下一项建议仍是独立 override/SBOM 最小复现调查。
- 验证：Prettier、npm run check:context 与 git diff --check 均通过；没有重跑业务测试或完整 quality，现有 PR #25 quality 失败、db-validation/browser-qa 成功不因规则调整改变。

> 当前发布候选代码：`b7734d0`（PR #25，已提交/已推送，尚未部署）；当前分支 HEAD 为 `1b83545`（既有 package-lock 安全补丁），本轮稳定矩阵复核没有新增依赖提交。Integration `299b1f71` 的私有预览继续作为运行基线，但按用户要求未视为达到正式预览标准。PR #25 及本轮质量复核的 `db-validation`、`browser-qa` 已通过，`quality` 仍在依赖审计处 fail-closed。后续新功能另开分支/PR。

updatedAt: 2026-09-03 10:32 +08:00

## Current

- 当前已有 Alibaba 私有预览服务器按 Integration `299b1f71debbd5a3140d1ee19f9781372e67134b` 运行；发布包、服务、健康检查、数据库迁移、备份和临时库恢复均已复核通过，但这些证据只证明现有版本可运行，不能替代正式发布门禁。真实 iPhone 按用户决定跳过，状态为 `WAIVED_FOR_PRIVATE_PREVIEW / UNVERIFIED`；公网域名仍等待审批。每日备份定时器已配置为北京时间约 03:30 执行，保留 7 天并自动清理，手动执行和清理逻辑复验通过。用户已明确允许当前私有预览开启 live AI，服务器环境与数据库开关已与当前决定一致。
- `REL-01-DECISION-RECORD-01` 已将 D1-D8 按推荐值全部批准并固化到 `docs/48-r1-approval-decision-pack.md`；REL-01 为
  `APPROVED / REL-02_AUTHORIZATION_PENDING`。该决策不改变 `R1 Quality Gate = BLOCKED / NOT_READY` 或依赖候选的 `CANDIDATE_REJECTED` 状态。
- `SYNC-E2E-01` 已使用 C: 盘之外的 `D:\daily-assistant-runtime` 一次性 MySQL 8.4.11 环境完成真实 API 集成和双浏览器验收（API 17 个文件、155 项通过）。
  两个真实浏览器已完成待办创建、编辑、删除/恢复传播、离线恢复、版本冲突处理和第二用户隔离；五种 viewport 也已完成检查。
- `QUALITY-R1-GOVERNANCE-RECONCILIATION` 的 post-write review 已通过：既有 commit `6adc111492dcbeb35e79475a3d69f6a63007e5bb` 的父提交为 `d53f84a...`，只改 21 个授权 Markdown 文件，治理 worktree clean，Integration 已包含该提交。
- `SYNC-01` 在当前 Web 工作区已实现统一同步协调器：登录、路由进入、focus、visibility 恢复、联网恢复主动拉取，在线可见页面每 7 秒轮询，
  pull/flush 请求去重、游标并发保护、受影响 planner/finance/drafts/trips store 刷新，以及最近同步/待同步/失败/冲突状态展示。
- `SYNC-API-01` 已修正 `/sync/changes`：非空页（包括非空末页）返回最后一条 `(updatedAt,id)` 对应的非空不透明游标；空页返回 `null`。
  前端仍保持 fail-closed，不解码、拼接或伪造游标；未修改 Prisma、数据库 schema 或同步基础设施。
- 当前工作区为 `codex/v15-v2-ui-visual-freeze`；发布候选业务代码仍为 `b7734d0`，本轮仅新增独立 package-lock 安全补丁并已提交推送；后续新功能不混入 PR #25，另开分支/PR。
- `WEB-UX-03` 已完成 Web 核心功能闭环的本地实现：PlannerDetailView 操作、精确 dirty 快照、动态
  returnTo/返回文案、入口语义、错误重试和前端测试。
- `WEB-UX-03.1` 已完成删除确认、服务端删除后重读、Planner store 同步，以及日程/提醒编辑、删除、恢复、失败重试测试。
- `PR20 Live Provider Validation` 已完成本机受控 H7 验证并达到 `DONE_LOCAL / H7_CLOSED`：DeepSeek
  `deepseek-v4-flash` 对可重复数据集 `h7-adr027-fixed-v1` 的 200 条合成数据产生 199/200 schema-valid（99.5%），
  effect proxy 为 199/200（99.5%），服务端/客户端 p95 为 1589/1644 ms；仅使用 D: 盘一次性 MySQL，
  `v15.ai.businessWrite=false`，评估用户正式业务表无增长。
- H7 已为 `CLOSED`，脱敏报告为 `docs/43-pr20-h7-live-provider-validation.md`；Dada 已确认当前阶段暂定 DeepSeek、
  接受条款和评估结果；本轮未启用生产 Provider、未使用真实用户数据、未执行 Qwen/OpenAI 对照。
- 提示词补强后的 3 条真实 Provider 定向回归通过：两条模糊任务返回 `confidence=0.0000`/空字段，
  一条具体任务生成正常字段；完整 200 条评估已重跑，唯一异常 `case-146` 为一次 HTTP 502 / `SCHEMA_INVALID`，
  另行 3/3 复测成功；Dada 已确认接受该评估结果和当前阶段的暂定 DeepSeek。
- 当前远端 Integration HEAD 已通过只读 `git ls-remote` 重核为 `299b1f71debbd5a3140d1ee19f9781372e67134b`；候选分支已在 `b7734d093072c400ca9ae9d44b60abb95a45a725` 对齐该基线。
- `WEB-SMOKE-01` 已修复本地真实数据库 Web smoke 的 AI 提案开关、草稿返回 query、账号关闭后的导航守卫、删除确认及精确状态选择器问题；
  Chromium 桌面/移动项目完整 smoke `44/44 PASS`。
- R1 依赖审计复核已完成：Prisma 7.10.0 与修复版传递依赖候选因 SBOM 将 Prisma 精确依赖声明标为 invalid 而撤回；随后仅更新 `fast-uri` `3.1.5 -> 3.1.7` 和 `qs` `6.15.3 -> 6.16.0`，核心 Prisma 链仍阻塞，详见 `docs/44-r1-dependency-audit-review.md`。
- H1/H2 iPhone Safari、PWA 与离线验收记录模板已补齐：`docs/45-r1-manual-device-evidence-template.md`。
- 已直接运行 WebKit `iPhone 13` 本机模拟：真实 API 下 H1 登录、首页、待办/日程/提醒列表与详情、返回、Back、刷新通过；H2 PWA/Service Worker、缓存离线重开、离线新增、联网自动同步和服务端单条收敛通过，但离线重开期间出现 WebKit 资源错误。结果记录于 `docs/46-r1-webkit-emulation-validation.md`，不替代真机门禁。
- 在 R1 仍被阻塞且不补充真实记录的前提下，按 PLANS.md 允许的提前路径形成并批准 `REL-01` Staging 设计稿
  `docs/47-rel-01-staging-architecture-decision.md`：推荐单实例 API、私网 MySQL 8.4、私有 OSS、HTTPS 入口、最小权限、备份/RPO-RTO、发布与回滚边界；不创建资源、不修改部署配置。
- `REL-01-DECISION-RECORD-01` 同时在 `docs/48` 记录了 REL-02 执行前清单；没有补充真实业务记录、真实用户数据、云资源、凭据或部署动作。
- 本轮仅留下已审查的 package-lock 安全补丁，未改 package 声明、Prisma/migration 或生产部署配置；已按用户授权提交并推送，既有治理提交 `6adc111...` 不作历史改写；候选代码未部署。
- 本任务正式复验未找到完整稳定的 Prisma 兼容版本：稳定三件套 `7.10.0` 仍精确锁定 `deepmerge-ts@7.1.5`、`mariadb@3.4.5`、`mysql2@3.15.3`。`npm ci`、`npm ls`、SBOM、license、治理通过；`npm audit`（1 moderate/5 high）、`audit:dependencies` 和 `quality` fail-closed，`npm run audit` 脚本不存在；依赖、CI、部署均未变更。

## Evidence

- Web lint、typecheck、unit test（21 files / 116 tests）、build、Web sync 定向测试（2 files / 15 tests）、Prettier、
  `git diff --check` 与 `npm run check:context` 均 PASS。
- `REL-01-DECISION-RECORD-01` 本轮限定检查：`npm run check:context`、`npm run format:check`、`git diff --check` 均 PASS；未重复业务测试。
- API lint、typecheck、build、unit（32 files / 277 tests）与 OpenAPI lint、契约测试（151/151）PASS；真实 MySQL WP7 集成
  `17 files / 155 tests PASS`。
- 根 `npm run quality` 未全绿：格式、lint、typecheck、test、build、Prisma、OpenAPI 和 migration 均通过，dependency audit 仍 fail-closed；过期 `deepmerge-ts` 例外及 Prisma/MariaDB/MySQL2 相关高风险依赖尚未有兼容批准修复。
- 锁文件补丁后 `npm ci`、`npm ls`、治理测试 `14/14`、CycloneDX SBOM 生成/校验（1044 components）和 license inventory（1163 packages）PASS；`npm audit` 由 `2 moderate / 6 high` 降为 `1 moderate / 5 high`。
- SYNC-01 真实浏览器仅完成本地登录页加载/刷新/390px/控制台冒烟 PASS；不等同于真实同步验证。
- 本地 Vite + 浏览器内 API mock 的真实浏览器检查 PASS：详情操作、来源返回、刷新、浏览器 Back、非法
  returnTo、控制台和 375/390/430/768/1440 宽度无横向溢出。
- 真实数据库 API 集成已通过；`WEB-SMOKE-01` 真实数据库驱动完整 Web smoke 为 `44/44 PASS`，前述 AI Proposal、草稿确认、账号删除和 navigation-shell 失败均已收口。
- 两个真实浏览器此前在初始拉取阶段触发 429；状态/变更事件拆分与 Web 退避修复后，真实后端传播闭环已补跑通过；清理日志后无 console error/warning，相关 sync/task 请求均返回 200。
- 离线创建先产生本地 pending ID，重连后收敛为服务端 ID，另一浏览器可见；同时离线编辑触发真实 `VERSION_CONFLICT`，在冲突页选择保留服务端后完成收口。
- Playwright 1.62.1 可用；验收服务已在本轮清理，MySQL runtime、数据库和 `output/playwright/sync-e2e-01` 证据保留在 D: 盘。
- 治理复核：`npm run check:context`、`git diff --check` PASS；stash `36039201...` 未变化；没有注册的独立 `pr20-03a` worktree，历史旧路径无法从当前文件系统独立复核。
- H7 安全证据：200 条评估中 1 条 `SCHEMA_INVALID` 失败且原始输入保留；`case-146` 另行 3/3 复测成功；最终确认
  在 `businessWrite=false` 下返回 403 `AI_DISABLED`；评估用户正式业务表均为 0，raw Provider response 未持久化。
- H7 follow-up：提示词已禁止模糊输入生成“待定任务”等占位字段；本机 3 条代表性复测和 `case-146` 三次复测通过，
  服务已停止；评估器入口为 `apps/api/src/cli/h7-live-provider-evaluation.ts`。
- WebKit `iPhone 13` 模拟记录：H1 核心流程通过；H2 离线新增与恢复联网同步收敛到真实服务端对象且无重复，但离线重开出现
  `WebKit encountered an internal error`（页面、manifest 与离线 API 资源），需由物理 iPhone 进一步确认。
- 私有预览远端复核：Integration `299b1f71` 发布包完整性、API/用户端/管理端/Nginx、数据库迁移、受保护备份和临时库恢复校验均 `PASS`；每日备份定时器、7 天保留、过期清理和清理逻辑复验均 `PASS`。
- 私有预览配置复核：环境 `V15_AI_ALLOWED=true`、`V15_LIVE_AI_ALLOWED=true`，数据库 `v15.ai.liveProvider=true`；用户已明确允许当前私有预览开启，不等同于扩大公网 Provider 使用范围或完成生产 Provider 授权。
- 发布候选门禁：PR #25 的 `db-validation`、`browser-qa` `PASS`，`quality` `FAIL_CLOSED`（仅依赖审计）；本地 `npm run quality` 得到相同结果。
- 本轮 CI 与候选部署条件未满足，均为 `NOT_RUN / HELD`；现有 PR #25 的上次远端结果保持不变。

## Open Gates

- `SYNC-E2E-01`：`DONE_LOCAL / API_INTEGRATION_VERIFIED / CROSS_BROWSER_VERIFIED / OFFLINE_RECOVERY_VERIFIED / CONFLICT_VERIFIED / VIEWPORT_VERIFIED`。
- 真实后端双浏览器跨设备验证：创建、编辑、删除/恢复、离线恢复、冲突解决和第二用户隔离均通过；同步后端协议未在本任务中继续修改。
- 完整 Web smoke：`44 passed / 44 tests`（Chromium desktop/mobile），已达到当前本地 Web smoke 验收门禁。
- PR20 Live Provider Validation：`DONE_LOCAL / H7_CLOSED`；提示词变更后的完整评估已完成并达到 provisional schema/effect
  目标；Dada 已确认 DeepSeek、条款和结果，并批准 ADR-029 自然月/暂不设金额上限的临时策略。Provider enablement、REL-04
  和 R1 advancement 仍受独立门禁约束。
- R1 依赖门禁：`BLOCKED`；需要依赖负责人批准上游兼容版本或完整经过兼容性/SBOM/license/发布审查的正式修复，不能用不兼容 override 或自动延长过期例外代替。
- 本轮 commit/push/PR/Integration 冲突收口已获用户明确授权并完成；候选部署仍因 dependency audit fail-closed 暂缓，后续新功能另开分支/PR。
- H1/H2：按用户决定跳过真实 iPhone，状态为 `WAIVED_FOR_PRIVATE_PREVIEW / UNVERIFIED`；WebKit `iPhone 13` 模拟仅为辅助证据，离线重开资源错误作为已知限制保留。
- 私有预览运营配置：live AI 已按用户决定保留开启；每日备份和 7 天清理已完成，跨位置备份与周期性隔离恢复演练尚未配置，属于公网正式运营增强项。
- REL-01：设计稿已完成跨文档自检，D1-D8 已按推荐值批准，状态为 `APPROVED / REL-02_AUTHORIZATION_PENDING`；具体执行参数、资源/费用授权和验收证据仍未具备，不得进入 REL-02。
- `REL-01-DECISION-RECORD-01`：审批记录和 REL-02 执行前清单已形成；REL-01 批准与 REL-02 资源创建授权仍是两个独立决策。

## Next

R1 Quality Gate 已更新为 `APPROVED / DONE`；H1/H2 对本次 R1 advancement 为 `WAIVED_FOR_R1 / UNVERIFIED`。独立 Staging 已豁免，当前 canonical task 为 `REL-03 Private Preview Readiness / READY`。当前私有预览运行 Integration `6515b8f`，评估记录见 `docs/49-private-preview-release-assessment.md`。
下一步在现有私有预览补充轻量 readiness 并固化发布/回滚流程。live AI 与每日备份/7 天清理保持现状；域名审批后再配置公网 HTTPS、精确 CORS 并复验。扩大公网 Provider 使用范围、REL-04 和生产发布仍按独立门禁执行。
ADR-029 的无金额上限策略不等于生产预算 enforcement。后续新功能另开分支/PR，不回写 PR #25。

## 2026-09-08 — Prisma candidate delivery authorization

- 用户明确授权继续候选提交、推送及 CI；不包含 merge、部署或 R1 门禁关闭。
- 本次交付仅包含 15 个已审阅的依赖、工具链、安装治理、CI、测试及 README 文件；原有 15 个混合 Markdown 修改保留本地，不混入候选提交。
- 提交前治理测试 30/30、git diff --check 与 staged diff 检查通过。许可证人工结论和发布环境证据仍待完成。
- Delivery: DONE_COMMITTED / DONE_PUSHED / CI_PASS；commit 1e8bd5fe2d5e7312993f7e8b618a098eaa74b69e，parent 1b8354575cc195584af5ee3b1fe8882eda8c3bdd；PR #25 已自动更新；PR CI 34181552275、push CI 34181550054 均 SUCCESS；各自 quality、db-validation、browser-qa 全部 PASS。此条覆盖前文候选 UNCOMMITTED / CI_NOT_RUN 的历史快照；R1 仍 BLOCKED / NOT_READY。

## 2026-09-08 — PR25 merge and scoped license decision

- 用户明确接受本次许可证处理方案：保留第三方许可证和版权声明，不修改第三方库源码，按实际交付内容核对工具链组件；对外分发后端包/容器或修改库时重新评审。此为当前范围的人工决定，不是对任意未来分发的法律批准。
- 用户独立授权合并 PR #25；已匹配 candidate HEAD 1e8bd5fe2d5e7312993f7e8b618a098eaa74b69e，并核验 PR/push 两轮 quality、db-validation、browser-qa 全绿。
- PR #25 于 2026-09-08T03:00:13Z MERGED；merge commit 6515b8fd0f13969a0e434d3d8223f60a82cb0310，远端 codex/v15-integration-foundation HEAD 已一致核验。Candidate delivery: DONE_INTEGRATION。合并后 CI 34181985716 SUCCESS，quality、db-validation、browser-qa 全部 PASS：https://github.com/Dada-sys101/richangzhushou/actions/runs/34181985716 。
- 本记录覆盖前文 PR_OPEN、候选 UNCOMMITTED/CI_NOT_RUN 和 LICENSE_APPROVAL_PENDING 的历史快照；本地原有 15 个混合 Markdown 修改保留，当前工作分支不切换，不额外提交记录。
- R1 仍 BLOCKED / NOT_READY：实际发布包许可证声明、目标环境差异与部署验收尚未完成。本次未授权或执行部署、真实数据库迁移、公网切换或发布门禁关闭。

## 2026-09-08 — Release bundle preparation

- 基于已合并且 CI 全绿的 6515b8fd0f13969a0e434d3d8223f60a82cb0310，在 D:/daily-assistant-release-6515b8f 导出精确源码并完成独立 npm 11.18.0 安装（audit 0）、Prisma generate、全部 workspace build/PWA、SBOM 1043 components 校验和许可证清单。
- 准备包：D:/daily-assistant-release-6515b8f/daily-assistant-6515b8f-preparation.tar.gz；说明与逐文件校验：bundle/RELEASE-README.md、bundle/SHA256SUMS.txt。LOCAL_BUNDLE_PREPARED / TARGET_ENVIRONMENT_UNVERIFIED / NOT_DEPLOYED。
- 许可证原文收集覆盖 Windows 已安装包中的 1051/1083；32 包无顶层许可证文件，不能推定无许可或替换通用文本。Linux 原生依赖未打包，最终 Linux 包须按锁文件重建并核对实际交付 notices。
- 相比原服务器基线 299b1f71，Prisma schema/migrations 无变化。未操作服务器、读取真实凭据、执行数据库迁移或部署。下一步只读核对目标路径、Node/npm、数据库实际 transport、代理和备份；不要为未使用的 TLS/代理构造额外门禁。
- 原有 15 个 Markdown 修改保留，当前源码包不含它们；本次无新提交或推送。R1 保持 BLOCKED / NOT_READY。
## 2026-09-08 — 私有预览部署在切换前暂停

- 已获授权并完成服务器只读 preflight；上传 `6515b8f` 源码并创建隔离 preparing 目录，目录内 npm 11.18.0 安装成功。
- Linux 依赖安装期间 SSH banner 超时，无法确认构建完成，故在版本切换前暂停。公网首页与 API health 保持 200；未切换版本、重启服务或执行数据库变更。

## 2026-09-08 — 私有预览部署后业务 smoke

- 新 release 上登录、首次改密、待办、日程、账单和刷新持久化均通过，浏览器阻塞错误为 0。
- 一次性 `qa_release_*` 用户及其级联业务数据已定向删除，结果为 `deleted=1 / remaining=0`。
- API 服务保持 active/health 200，切换后 warning/error 日志为空；下一步转为 readiness 与正式/公网发布清单复核。

## 2026-09-08 — R1/readiness 门禁复核

- 依赖、当前范围许可证决定、合并 CI、目标 Linux audit/SBOM/build、私有预览部署和真实业务 smoke 均已完成，不再是当前阻塞项。
- `/api/v1/health` 仅为 liveness，认证后的 `/api/v1/admin/health` 检查数据库；REL-01 D7 已将非敏感 readiness/受控运维组合归入 REL-03，故不作为 REL-02 前置条件。当前私有预览已有启动前数据库检查、liveness 和真实业务 smoke 组合证据。
- 用户已明确批准 H1/H2 对本次 R1 advancement 豁免；H1/H2 保持 `WAIVED_FOR_R1 / UNVERIFIED`，不记为真机通过。R1 Quality Gate 更新为 `APPROVED / DONE`。
- 用户明确决定不建设独立 Staging；REL-02 为 `CANCELLED / SEPARATE_STAGING_WAIVED`，现有 Alibaba 私有预览作为验证环境。当前转入 `REL-03 Private Preview Readiness / READY`；公网 DNS/HTTPS/CORS、Provider 扩展、REL-04 和生产发布分别保留在其适用门禁。
## 2026-09-12 — MOBILE-C2 应用内弹窗与反馈（VERIFYING / DONE_LOCAL / QUALITY_PASS）

- MOBILE-C1 PR #31 已合并为 Integration `7ce7805`，合并后 CI run `34675913987` 三项全绿。
- 从该基线创建独立分支 `codex/mobile-c2-app-dialogs` 与任务契约 `tasks/MOBILE-C2.md`。
- 已建立应用内弹窗、确认服务、操作表和 Toast 基础组件，并替换日程、待办、提醒、计划详情、Proposal 拒绝和未保存内容离开的业务原生确认框。
- 专项组件/确认服务 3 tests、受影响页面 59 tests、完整 quality 与差异检查通过；Web 总计 30 files/135 tests。当前等待独立提交、推送和 PR 授权，五档浏览器检查由候选 CI 和预览验收完成。
- 提交 `4b873f5` 与 E2E 修正提交 `999426f` 已推送到 PR #32；push run `34676910173`、PR run `34676911672` 的 quality、db-validation、browser-qa 全部通过，等待私有预览部署授权。
- PR #32 HEAD `3a07d28` 已在受保护备份后部署至 `/opt/daily-assistant-preview/releases/3a07d280-20260912T0608Z`；入口、健康、PWA 资源与服务日志检查通过，旧 release `9a991200-20260912T0415Z` 保留回滚，等待实机验收。
- 实机反馈确认移动端弹窗仍贴底且背景透明度不足；本地已修正为居中、不透明面板和高对比度内容，完整 quality 通过，等待提交、推送及重新部署授权。日期时间控件的非原生实现保留给 MOBILE-C3。
- 修正提交 `b620850` 两组 CI 全绿；备份后已部署 `/opt/daily-assistant-preview/releases/b6208500-20260912T0627Z`，公开入口、新 CSS、API、PWA 资源与日志复核通过，等待设备复验。
- PR #32 已合并为 Integration `e4b6567`，合并后 CI run `34678903476` 三项全绿；后继 MOBILE-C3 已从该精确基线建立独立分支与任务契约。

## 2026-09-12 — MOBILE-C3 自定义日期时间控件（VERIFYING / PRIVATE_PREVIEW_DEPLOYED）

- 已建立共享日期、月份和日期时间选择器，并迁移账单、预算、行程列表、日程、待办和提醒页面。
- 组件和 Planner 列表专项测试、Web lint/typecheck 通过；随后完成复杂详情与 AI 卡片迁移。
- 计划详情、行程详情和 AI 草稿/操作卡片已迁移；用户端不再残留原生日期类型。完整 quality 通过：Web 31 files/137 tests、API 34 files/283 tests、contracts 5 files/151 tests、config 1 file/8 tests。
- PR #33 HEAD `7ec404d` 已推送；E2E 已改为真实操作自定义时间选择器。CI runs `34680683732`、`34680685271` 的 quality、db-validation、browser-qa 全绿。
- PR #33 当前 HEAD `b18b91d` 已在备份 `daily_assistant_preview_20260912T074830Z.sql.gz` 后部署至 `/opt/daily-assistant-preview/releases/b18b91d0-20260912T0735Z`。既有 Web Push migration 补齐成功；用户端、深链接、API、管理端、Manifest、Service Worker、新日期控件资源和启动日志检查通过；用户随后确认 iPhone/Android 实机验收通过，PR #33 等待独立合并授权。

- 2026-09-12 用户确认 iPhone/Android 实机日期、月份和日期时间控件验收通过；MOBILE-C3 更新为 `ACCEPTED / READY_TO_MERGE`，PR #33 合并仍需独立授权。
- 用户随后授权合并；PR #33 已合并为 Integration `5a0dc52`。合并 CI run `34683019629` 的 quality、db-validation 通过，browser-qa 首次出现一个详情重载时序断言失败，未改代码重跑后 job `103525654367` 通过，最终矩阵全绿。MOBILE-C3 状态更新为 `DONE_INTEGRATION / MERGED_CI_PASS`。

## 2026-09-12 — MOBILE-C4 复杂二级页面契约冻结

- 新增 `tasks/MOBILE-C4.md`，将复杂页面迁移冻结为四个严格顺序切片：记账表单、日程/待办/提醒、计划/行程详情、AI 草稿/提案。
- 契约限制为布局、信息层级、响应式、可访问性和应用内反馈；路由、Navigation Policy、store、API、数据库、同步、认证、SW、Push 和业务语义均禁止修改。
- 当前状态为 `FROZEN / READY / IMPLEMENTATION_NOT_STARTED`；下一步只执行 C4.1 TransactionFormView。
