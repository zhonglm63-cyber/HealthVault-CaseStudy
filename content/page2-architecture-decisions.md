---
page: architecture-decisions
title: Architecture & Decisions
subtitle: Health Vault 的重点不是“让 AI 读懂 PDF”，而是让 AI 提取出的医疗信息保持可信、可追溯、可长期复用。
description: MVP Product Architecture / Trust Boundary / AI Decisions
status: MVP Architecture
---

## product-loop

eyebrow: 01 / Product Loop
title: From medical document to reusable health memory
description: MVP 闭环不是一次 AI 调用，而是一条从原始证据、候选数据到可信健康事实的可追溯链路。

### Medical Document

description: 用户上传 PDF、图片或既有医疗资料，作为处理流程的入口。

### Document

description: 系统保存原始文件及其来源，让后续数据能够回到证据。

### PDF Parser / PaddleOCR

description: 文本型 PDF 进入解析路径，扫描件与图片进入 OCR 路径。

### AI Extraction

description: AI 从文档内容中生成结构化候选数据，而不是健康事实。

### Schema Validation

description: 固定 Schema 检查候选数据的结构、字段和允许值。

### User Review

description: 用户对来源、数值和上下文进行确认或修正。

### Observation

description: 只有经过确认的数据才能成为可被长期读取的可信健康事实。

### Timeline / Trend / Summary

description: 派生视图只读取 Observation，用于组织理解而不创造新事实。

### PDF Export

description: 将可信健康档案整理为可携带、可复用的结构化输出。

## trust-architecture

eyebrow: 02 / Trust Architecture
title: Trust is a product layer, not an AI promise
description: 数据分层让用户清楚知道什么是原始证据、什么是 AI 候选结果、什么才是可信健康事实，只有用户确认过的健康事实会被保存到个人数据库中。
statement: AI Output ≠ Health Fact
trustedNote: Observation 是用户确认后的唯一可信健康事实来源。

### Document

id: 01
label: Raw Evidence
status: evidence
description: 保存原始医疗资料与来源关系，提供可回溯的证据基础。

### Extraction

id: 02
label: Candidate Data
status: candidate
description: AI 生成的结构化候选数据；可能不完整，也可能需要修正。

### Observation

id: 03
label: Trusted Health Fact
status: trusted
description: 经 Schema 校验与用户确认后写入，是后续产品能力唯一读取的可信层。

### Timeline / Trend / Summary

id: 04
label: Derived Understanding
status: derived
description: 基于 Observation 形成的派生展示，用于组织理解，不产生新的医疗事实。

## technical-architecture

eyebrow: 03 / Technical Architecture
title: Keep provider choices behind product boundaries
description: 技术架构刻意保持简单，重点不是云服务数量，而是每一层只承担清晰职责。
dataLabel: Data Layer
dataValue: SQLite for MVP
dataDescription: MVP 使用本地关系型存储验证产品闭环；数据模型边界先于规模化基础设施。
boundariesLabel: Responsibility boundaries
boundaries: Frontend 不直接调用 LLM; Router 不直接调用 Provider; AI 不直接创建 Observation; AI Provider 被 AI Service Layer 隔离

### Frontend

technology: React + TypeScript + Vite
description: 负责上传、Review、健康档案与派生视图的用户交互。

### Backend API

technology: FastAPI
description: 提供稳定 API 边界，接收请求并转交业务服务。

### Business Service Layer

technology: Product Rules
description: 编排 Document、Extraction、Review 与 Observation 的产品流程。

### AI Service Layer

technology: Extraction Contract
description: 管理 Prompt、Schema、解析结果和 Provider 调用边界。

### Provider Adapter

technology: Replaceable Interface
description: 将具体模型供应商与核心产品逻辑隔离。

### Volcengine Ark

technology: AI Provider
description: 作为当前 Provider 架构目标；真实医疗文档质量仍需单独验证。

## decisions

eyebrow: 04 / Product Decisions
title: Decisions that protect the product loop
description: ADR 将关键取舍变成可追溯的产品约束，避免 AI Coding 在实现过程中悄悄改变边界。
problemLabel: Problem
decisionLabel: Decision
reasonLabel: Reason
impactLabel: Impact

### 为什么 AI 不能直接写健康档案？

id: Decision 01
problem: LLM 输出具有不确定性，直接写入会把候选结果伪装成已确认医疗事实。
decision: AI 只能创建 Extraction，Observation 必须经过 Schema Validation 与 User Review。
reason: 可信健康档案需要明确的人类确认点，并保留从事实回到原始证据的路径。
impact: 自动化速度受到约束，但错误不会绕过确认流程进入长期健康记录。

### 为什么分 Document / Extraction / Observation？

id: Decision 02
problem: 单一数据对象无法同时表达原始证据、AI 候选结果和用户确认事实。
decision: 使用三个职责独立、来源关系明确的数据层。
reason: 分层让重跑提取、人工修正和事实追溯互不覆盖。
impact: 数据模型更清晰，也为未来更换模型或优化提取提供稳定边界。

### 为什么 MVP 不做 RAG / Agent？

id: Decision 03
problem: RAG 与 Agent 会扩大检索、工具调用和回答可靠性的验证范围。
decision: MVP 先验证 Document → Extraction → Review → Observation 的最小可信闭环。
reason: 当前核心风险是医疗资料能否安全转化为可信数据，而不是对话能力是否丰富。
impact: 产品范围更窄，但每个阶段可以测试、验收并冻结。

### 为什么 Timeline / Trend / Summary 只读取 Observation？

id: Decision 04
problem: 如果派生视图读取未确认 Extraction，候选错误会被放大成长期趋势或摘要。
decision: 所有健康理解层能力只读取 Observation。
reason: 派生展示必须继承同一可信事实来源，不能为补全体验自行创造数据。
impact: 缺少医疗日期时允许 Timeline 为空、Trend 返回 insufficient_data，而不是使用替代时间伪造结论。

## ai-safety-boundary

eyebrow: 05 / AI Safety Boundary
title: AI assists structure; people confirm facts
description: Health Vault 将 AI 限定在可检查的候选数据生成范围内，不把模型包装成医疗决策者。

### AI can

type: can

- Document structured extraction
- Generate candidate Extraction data

### AI cannot

type: cannot

- Automatically write Observation
- Automatically confirm medical facts
- Diagnose
- Predict medical risk
- Provide autonomous treatment decisions
- Modify trusted health records directly
