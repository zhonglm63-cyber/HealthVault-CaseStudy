---
page: product-story
title: Health Vault
subtitle: AI 驱动的个人健康数据底座
description: 将分散医疗资料转化为可追溯、可管理、可长期复用的个人健康档案。
status: Product-loop MVP
---

## hero

eyebrow: AI Healthcare Product MVP
meta: Product Design / AI Workflow / Independent Build
visualTitle: Longitudinal Health Record
visualDescription: 医疗资料不是一次性文件，而是持续进入个人健康档案的长期证据。
visualStatus: Concept model

### 2023 · 体检

kind: Physical exam
description: 原始报告进入资料层

### 2024 · 检验

kind: Lab result
description: 关键指标形成候选数据

### 2025 · 复查

kind: Follow-up
description: 经确认后沉淀为健康事实

### 长期 · 健康档案

kind: Health memory
description: 时间线、趋势与摘要持续复用

## scenarios

eyebrow: 01 / Context
title: Scenario Universe
description: 医疗资料的价值不会在一次就诊后结束。真正的问题，是个人能否在单次就诊结束之后持续使用自己的健康信息。
coreLabel: Core scenario
mvpLabel: MVP coverage
futureLabel: Future / Not implemented

### 跨院复诊

status: core
size: large

报告散落在不同医院与设备中，复诊时需要重新寻找、解释和组织既往资料。

### 就诊前资料准备

status: core
size: medium

用户需要在有限时间内整理关键病史、检查与检验资料，才能让医生快速理解上下文。

### 历年体检对比

status: mvp
size: large

单次体检只能解释当下；跨年度的可信数据，才有机会呈现变化方向。

### 检验结果回顾

status: mvp
size: medium

将已确认的检验指标按时间组织，帮助用户回看同一指标，而不是反复翻找 PDF。

### 多年资料归档

status: mvp
size: small

让原始文件、结构化数据和来源关系被长期保存，避免健康记录随设备迁移而丢失。

### 家庭成员档案

status: future
size: medium

为不同家庭成员建立独立健康档案，让家庭决策者更好关注成员健康情况；当前 MVP 未实现多档案管理。

### 穿戴设备数据

status: future
size: small

将连续设备数据纳入健康记录，可即时更新的健康数据让用户更愿意点开软件；当前 MVP 仅处理医疗文档来源。

### 跨机构连接

status: future
size: large

在授权与标准支持下接入多机构健康数据，统一沉淀至个人档案；Health Vault 负责用户侧管理，不作为机构间信息中转；当前 MVP 不包含机构系统集成。

## positioning

eyebrow: 02 / Positioning
title: What Health Vault is — and is not
description: 产品边界决定了 AI 能做什么，也决定了用户为什么可以信任被长期保存的数据。
callout: AI负责整理，用户负责确认，系统负责长期保存。

### Health Vault 不是

type: is-not

- AI问诊机器人
- 自动诊断工具
- 医疗决策系统

### Health Vault 是

type: is

- 个人健康数据底座
- AI辅助医疗资料结构化工具
- 长期健康信息沉淀系统
- 就诊资料准备基础设施

## solution

eyebrow: 03 / Solution
title: From medical files to health memory
description: Health Vault 将产品流程拆成证据、理解与长期复用三层，让 AI 输出在进入健康档案前经过校验与人工确认。
flowLabel: Product flow

### 01 Raw Evidence

subtitle: Medical files
description: 保留原始来源，让每条健康信息都能回到证据。

- PDF
- Image
- Records

### 02 Understanding & Trust

subtitle: Structured candidate data
description: AI 负责提取候选信息，但候选数据必须经过规则与用户确认。

- PDF Parser / OCR
- AI Extraction
- Schema Validation
- User Review

### 03 Health Memory

subtitle: Reusable health facts
description: 只有确认后的健康事实，才能支持后续时间线、趋势和摘要。

- Observation
- Timeline
- Trend
- Summary
- PDF Export

## mvp-today

eyebrow: 04 / MVP Today
title: The current product loop
description: 当前 MVP 验证的是一条可演示、可人工验收的产品闭环，而不是未经验证的自动医疗判断。

### Current MVP

status: current
note: Implemented product scope

- Medical Document Upload
- PDF Parsing / OCR Pipeline
- AI Extraction Architecture
- Schema Validation
- Human Review
- Observation
- Health Archive
- Timeline
- Trend
- Structured Summary
- PDF Export

### Validation Boundary

status: future
note: Explicitly outside current validation

- Real Ark medical-document validation is not complete
- Extraction quality still requires real-sample acceptance
- No diagnosis or medical decision automation

## roadmap

eyebrow: 05 / Roadmap
title: Build the trusted core before expanding the surface
description: Roadmap 按风险与依赖排序。先完成可信数据闭环，再扩展身份、来源与检索能力。
futureNotice: Future / Not implemented in current MVP

### Now

- Document → Extraction → Review → Observation 产品闭环
- Timeline / Trend / Summary 读取可信 Observation
- Structured PDF Export

### Next

- Real Ark Validation
- Medical Date Capture
- Patient Identity Verification
- Extraction Quality Optimization

### Later

- Family Profiles
- Wearables
- Multi-source Health Data
- Cross-institution Connection
- Health-aware Retrieval
