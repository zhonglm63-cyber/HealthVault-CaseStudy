---
page: build-process
title: Build Process
subtitle: Health Vault 不是一次性由 AI 生成的原型，而是通过阶段化 Scope、ADR、测试和人工验收逐步完成的 MVP。
description: Phased Delivery / AI Coding Governance / Manual Acceptance
status: MVP Polish Complete
---

## phases

eyebrow: 01 / Phased Build
title: Phase 0–5
description: 每个阶段只解决一组明确问题；完成测试与人工验收后建立 Git Baseline，再进入下一阶段。
phaseLabel: Phase
goalLabel: Goal
outcomesLabel: Outcomes
decisionLabel: Key Decision

### Foundation

id: 0
subtitle: Product and architecture baseline
goal: 建立产品边界、数据分层、仓库结构和阶段化交付规则。
decision: 先冻结 Design Docs 与 ADR，再允许 AI 进入实现。
status: Complete

- 明确 MVP 产品闭环
- 建立 Document / Extraction / Observation 边界
- 建立测试与 Git Baseline 规则

### Document Module

id: 1
subtitle: Evidence intake and storage
goal: 让医疗文档能够被上传、保存、查看并保持来源可追溯。
decision: 原始 Document 不被后续提取结果覆盖。
status: Complete

- Medical Document Upload
- Local file storage
- Document metadata and source reference

### AI Processing Pipeline

id: 2
subtitle: Candidate extraction workflow
goal: 建立 PDF Parser / OCR、AI Extraction 与 Schema Validation 的处理链路。
decision: AI 输出只进入 Extraction，不直接创建 Observation。
status: Complete

- PDF parsing path
- PaddleOCR processing path
- Provider adapter architecture
- Extraction schema validation

### Health Data Layer

id: 3
subtitle: Trusted observation model
goal: 通过 Human Review 将候选数据转化为可追溯的可信健康事实。
decision: Observation 必须记录来源并经过用户确认。
status: Complete

- Human Review flow
- Observation persistence
- Health archive organization

### Health Understanding Layer

id: 4
subtitle: Derived health views
goal: 验证 Observation 能否继续支持时间线、趋势、摘要和导出。
decision: Timeline / Trend / Summary 只能读取 Observation。
status: Technical Validation Passed

- Timeline from medical dates
- Trend insufficient-data handling
- Structured summary
- PDF Export

### Demo Polish

id: 5
subtitle: Product-loop acceptance
goal: 整理可重复演示路径，并完成产品闭环的人工验收。
decision: Demo 只展示已实现范围，并明确真实 AI 验证边界。
status: MVP Polish Complete

- End-to-end walkthrough
- Demo data boundary
- Current limitations documentation

## ai-coding-management

eyebrow: 02 / AI Coding Governance
title: How I Managed AI Coding
description: AI 是实现协作者，不是架构决策者；每次实现都被 Scope、测试和人工验收约束。
callout: 我不是一次性让 AI 自由生成产品，而是让每个阶段都拥有可检查、可回退的边界。

### Design Docs

description: 先定义产品目标、数据职责与验收标准。

### Scope

description: 将当前阶段限制在明确文件与能力范围内。

### AI Implementation

description: 让 AI 在已确定架构和任务边界内实现。

### Automated Tests

description: 用自动检查验证类型、接口与关键产品规则。

### Manual Acceptance

description: 按真实操作路径检查 UI、数据状态与失败边界。

### Git Freeze

description: 阶段通过后建立可恢复的稳定基线。

### Next Phase

description: 只有当前阶段完成验收，才扩大下一阶段 Scope。

## architecture-conflict

eyebrow: 03 / Conflict Protocol
title: Architecture conflicts stop implementation
description: 当实现需求与既有架构发生冲突时，流程先暂停，再通过 ADR 做出显式决策。
callout: 不允许 AI 在没有产品确认的情况下自动选择一个架构版本。

### Architecture Conflict

description: 识别实现需求与 Design Docs、Schema 或既有边界的冲突。

### Stop

description: 暂停相关代码变更，避免错误方向继续扩散。

### Report

description: 明确冲突位置、影响范围和待决定问题。

### ADR

description: 记录候选方案、取舍和不可逆影响。

### Decision

description: 由产品目标与信任边界决定采用方案。

### Implementation

description: 仅在决策被确认后继续实现和验证。

## validation-findings

eyebrow: 04 / Validation Findings
title: Findings, not invented success metrics
description: 验收记录真实系统行为，并把已观察结果与尚未完成的验证明确分开。
observedLabel: Observed finding
futureValidationLabel: Observed + Future validation
resultLabel: Result

### 医疗日期缺失

id: Finding 01
classification: observed
summary: 当文档没有可用医疗日期时，Observation 可以存在，但时间派生能力不会猜测日期。
result: Observation exists · Timeline = 0 · Trend = insufficient_data

- 系统没有使用 upload_time 冒充医疗时间。
- 缺失数据被显式保留，而不是为了完整界面自动补值。

### Mock Extraction ≠ Real AI Quality

id: Finding 02
classification: observed-with-future-validation
summary: Mock 阶段曾出现非健康事实文本，但这不能直接证明真实 LLM 会出现相同问题。
result: 当前结论仅适用于 Mock；Real Ark Validation 尚未完成。

- 通过真实样本验证后再调整 Prompt。
- 根据结果决定 Schema 约束与 Review Granularity。
- 将验证发现转化为明确 Product Rules。

## current-status

eyebrow: 05 / Current Status
title: MVP loop complete; real AI quality is next
description: 阶段状态来自同一组 Phase 数据，下一步重点不是增加功能，而是验证真实提取质量并迭代产品规则。
phaseLabel: Delivery status
nextLabel: Next

- Real AI Validation
- Product Iteration
