---
page: mvp-demo
title: Health Vault MVP Product Demo
subtitle: 从医疗文件上传开始，展示一份医疗资料如何经过 AI 结构化、用户确认，最终成为长期健康档案的一部分。
description: End-to-end Product Loop / Trust Boundary / Current Limitations
status: MVP Demo
videoStatus: placeholder
---

## video

eyebrow: 01 / Walkthrough
title: One document, one complete product loop
description: Demo 聚焦从原始证据到可信健康事实，再到时间线、趋势、摘要与导出的完整链路。
coverTitle: Health Vault MVP Walkthrough
coverDescription: A structured, reviewable path from medical file to reusable health record.
videoPath: /videos/healthvault-mvp-demo.mp4

- Upload
- Extraction
- Review
- Archive
- Timeline
- Export

## chapters

eyebrow: 02 / Chapters
title: Product walkthrough chapters
description: 视频准备完成后，章节时间将直接控制播放器进度；章节数量由 Markdown 内容决定。

### Product Overview

time: 00:00
description: Health Vault 的产品定位、信任边界与本次 Demo 范围。

### Upload Medical Document

time: 00:30
description: 上传医疗 PDF 或图片，并保存原始 Document 证据。

### AI Processing

time: 01:20
description: 展示 Parser / OCR、AI Extraction 与 Schema Validation 路径。

### Human Review

time: 02:10
description: 用户检查候选数据，并决定哪些内容可以成为 Observation。

### Health Archive

time: 03:00
description: 查看已确认健康事实如何保留来源并进入长期档案。

### Timeline & Trend

time: 03:40
description: 从 Observation 生成时间线和趋势，并保留数据不足状态。

### PDF Export

time: 04:30
description: 将结构化健康档案整理为可携带的 PDF 输出。

## demo-environment

eyebrow: 03 / Environment
title: A local MVP environment with explicit boundaries
description: Demo 环境用于验证产品闭环，不连接真实用户数据，也不代表生产部署架构。
dataLabel: Demo Data
dataValue: Synthetic / de-identified medical reports

### Frontend

description: React + TypeScript + Vite

### Backend API

description: FastAPI

### Data Layer

description: SQLite

### Document Processing

description: PaddleOCR processing path

### AI Provider

description: Volcengine Ark Provider architecture

### AI Mode

description: Mock / Real AI switchable

### File Storage

description: Local file storage

## capabilities

eyebrow: 04 / Validation Scope
title: What This Demo Validates
description: Demo 验证的是可信产品链路是否闭合，而不是模型能否独立做医疗判断。

- 医疗文件能够进入结构化健康数据链路。
- AI 输出与可信健康事实保持隔离。
- Human Review 成为候选数据进入 Observation 的可信边界。
- Observation 能继续支持 Timeline / Trend / Summary / PDF Export。

## limitations

eyebrow: 05 / Limitations
title: Current Limitations
description: 当前限制被保留为后续验证任务，不包装成已经完成的产品能力。
futureNotice: Future / Not implemented in current MVP

- Real LLM extraction accuracy still requires validation
- Medical date extraction
- Patient identity consistency
- Extraction item-level quality control
