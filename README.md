# 制度文件编审台

起草和审读管理制度文件，对照前后版本并记录部门分工。

界面使用 Vue 3 + Vite + TypeScript。业务数据由
`frontend/src/data/` 下的本地数据层提供：首次打开用示例数据播种，之后的登记、筛选与状态流转
结果都持久化在浏览器 `localStorage` 里，刷新或重开浏览器都还在。dev server 已关掉自动打开页面，
启动后按终端打印的地址手工打开。

## 目录结构

```text
.
├── frontend/                 Vue 3 + Vite + TypeScript 前端（唯一运行单元）
│   ├── src/views/WorkbenchView.vue|tsx  全部模块共享工作台
│   ├── src/domain/           每个模块独立数据计算与状态逻辑
│   ├── src/api/local-service.ts   本地数据服务：列表、筛选、动作流转、导出
│   ├── src/data/             模块元数据 / 示例数据 / localStorage 持久化
│   └── vite.config.ts        dev server 配置（open: false，无 /api 代理）
├── .gitignore
└── docker-compose.yml
```

## 启动

```bash
cd frontend
npm ci
npm run dev
```

前端默认监听 `http://127.0.0.1:5173/`，dev server 不会自动打开浏览器，需要自己访问。

生产构建：

```bash
cd frontend
npm run build
```

## 业务模块

| 模块 | 目录 | 业务对象 | 主要字段 |
| --- | --- | --- | --- |
| 制度文件 | `policy` | 制度文件 | 文件编号、适用范围、生效日期 |
| 条款索引 | `clause` | 条款索引 | 条款编号、条款摘要、所属章次 |
| 草稿版本 | `draft_ver` | 草稿版本 | 版本编号、修改范围、拟稿人 |
| 合规审查 | `legal_rev` | 合规审查 | 审查编号、审查意见、引用法规 |
| 意见征集 | `stkh_input` | 意见征集 | 征集编号、反馈单位、反馈摘要 |
| 新旧对照 | `comparison` | 新旧对照 | 对照编号、旧条款、新条款 |
| 施行通知 | `enact_notice` | 施行通知 | 通知编号、施行日期、过渡安排 |
| 培训计划 | `training_plan` | 培训计划 | 计划编号、培训对象、培训主题 |
| 案例汇编 | `case_study` | 案例汇编 | 案例编号、案例类型、适用条款 |
| 修订台账 | `amend_log` | 修订台账 | 修订编号、修订事由、修订日期 |
| 部门分工 | `dept_assign` | 部门分工 | 分工编号、责任部门、承接条款 |
| 效力核查 | `valid_check` | 效力核查 | 核查编号、核查结果、失效日期 |
| 条文解释 | `interpret` | 条文解释 | 解释编号、解释机关、解释内容摘要 |
| 关联文件 | `cross_ref` | 关联文件 | 文件编号、关联类型、版本号 |
| 发布审签 | `publish_rev` | 发布审签 | 审签编号、审签环节、发布日期 |
| 归档版本 | `archive_ver` | 归档版本 | 归档编号、归档日期、密级 |
| 格式模板 | `template_doc` | 格式模板 | 模板名称、适用文件类型、排版要求 |
| 审读周期 | `review_cycle` | 审读周期 | 周期编号、起止日期、审读范围 |

## 约定

- 所有模块共享 `frontend/src/views/WorkbenchView.vue|tsx`，读写统一走
  `frontend/src/api/local-service.ts`。
- 字段、状态、动作与流转目标集中在 `frontend/src/data/modules.ts`；示例数据在
  `frontend/src/data/seed.ts`。
- 状态流转由 `local-service.ts` 统一落盘，模块级字段校验和动作规则在
  `frontend/src/domain/<模块>.ts`，共享页面不写业务判断。
- 想回到初始数据：清掉浏览器里 `policydoc-desk:entries` 这一项，或调用 `resetModule(模块)`。

## 条文会签与施行

在条文编订里选择版次和条目，保存对照用稿。会签案卷可从该版装入指定条目并提交部门意见。施行复审读取已会签通过的案卷，登记日期、复审决定，并下载独立登记件。三个页面的示例件保存在当前浏览器内。
