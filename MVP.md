# FlashGenius MVP Document

> AI闪卡生成器 — 上传PDF/文章，AI自动生成可导入Anki的闪卡

**版本：** v1.0  
**日期：** 2026-04-07  
**状态：** 待开发  
**目标市场：** 北美、欧洲、印度

---

## 1. Product Overview

### 1.1 One-Liner
上传PDF/文章，AI自动生成可导入Anki的闪卡，告别手动制作学习卡片的繁琐。

### 1.2 Problem Statement
- **手动制作闪卡耗时**：制作一张高质量闪卡平均需要5-10分钟
- **记忆效率低**：没有间隔重复机制，遗忘曲线无法优化
- **学习资料分散**：PDF、网页、文章格式不一，无法统一处理
- **Anki门槛高**：需要手动输入，劝退大量用户

### 1.3 Solution
FlashGenius 通过 AI 自动识别关键概念，将 PDF/网页/文本一键转为结构化闪卡，支持 Anki 格式导出，让学习者专注于记忆而非制作。

### 1.4 Target Users

| 用户群 | 痛点 | 付费意愿 |
|--------|------|----------|
| SAT/ACT/GRE/GMAT 备考学生 | 大量词汇记忆需求 | 高 |
| 医学院/法学院学生 | 专业术语记忆量巨大 | 高 |
| 语言学习者 | 词汇/语法点记忆 | 中高 |
| 自学编程者 | API/概念记忆 | 中 |

**Primary Target：** GRE/GMAT 备考学生（美国）
**Secondary Target：** 医学院学生

---

## 2. Feature Specification

### 2.1 MVP Features (Must Have)

#### F1: PDF 导入
- 支持拖拽上传 PDF 文件
- 支持最大 50MB PDF
- 显示上传进度条
- 上传后自动解析文本内容
- 限制：付费版支持批量上传（最多10个）

#### F2: 文本/网页内容导入
- 支持粘贴纯文本
- 支持输入 URL 自动抓取网页内容
- 支持 Markdown 格式粘贴

#### F3: AI 闪卡生成
- 自动识别关键概念/术语
- 为每个概念生成 1-3 张问答闪卡
- 支持生成模式选择：
  - **基础模式**：术语 → 定义
  - **问答模式**：问题 → 答案
  - **填空模式**：带空格的句子

#### F4: 闪卡编辑
- 支持手动编辑 AI 生成的闪卡
- 支持添加/删除/合并闪卡
- 支持添加个人笔记

#### F5: Anki 格式导出
- 导出为 .apkg 文件（Anki 兼容格式）
- 导出后可直接导入 Anki
- 包含标签信息（可按主题分类）

#### F6: 用户体系
- 邮箱注册/登录
- Google OAuth 一键登录
- 访客模式（有限制：最多20张闪卡）

### 2.2 Post-MVP Features (Nice to Have)

| 功能 | 描述 | 优先级 |
|------|------|--------|
| 间隔重复追踪 | 内置 Spaced Repetition 算法 | P1 |
| 浏览器插件 | 一键生成当前页面的闪卡 | P2 |
| 闪卡分享 | 生成公开分享链接 | P3 |
| API 接口 | 供开发者接入 | P3 |

---

## 3. User Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        User Flow                                  │
└─────────────────────────────────────────────────────────────────┘

[ Landing Page ]
      │
      ▼
[ Upload PDF / Paste Text / Enter URL ]
      │
      ▼
[ AI Processing... (5-15秒) ]
      │
      ▼
[ Review Generated Flashcards ]
      │                    │
      ▼                    ▼
[ Edit Cards ]      [ Delete Cards ]
      │                    │
      └────────┬───────────┘
               ▼
      [ Export to Anki (.apkg) ]
               │
               ▼
      [ Download File ]
```

---

## 4. UI/UX Design

### 4.1 Page Structure

| 页面 | 路由 | 描述 |
|------|------|------|
| Landing Page | `/` | 产品介绍 + 立即开始 |
| Dashboard | `/dashboard` | 闪卡库管理 |
| Create | `/create` | 创建新闪卡组 |
| Flashcard Set | `/cards/[id]` | 查看/编辑单个闪卡组 |
| Settings | `/settings` | 账户设置 |

### 4.2 Color Palette

```
Primary:     #6366F1 (Indigo-500)
Secondary:   #8B5CF6 (Violet-500)
Accent:      #F59E0B (Amber-500)
Background:  #F9FAFB (Gray-50)
Surface:     #FFFFFF
Text:        #111827 (Gray-900)
Text-Muted:  #6B7280 (Gray-500)
Success:     #10B981 (Emerald-500)
Error:       #EF4444 (Red-500)
```

### 4.3 Typography

```
Font Family: Inter (Primary), system-ui (Fallback)
Heading 1:  48px / 700 weight
Heading 2:  32px / 600 weight
Heading 3:  24px / 600 weight
Body:       16px / 400 weight
Small:      14px / 400 weight
```

---

## 5. Technical Architecture

### 5.1 Tech Stack

```
Frontend:
  - Next.js 14 (App Router)
  - TypeScript
  - Tailwind CSS
  - Zustand (状态管理)
  - React Hook Form

Backend:
  - Next.js API Routes
  - Supabase (Auth + Database + Storage)

AI:
  - MiniMax M2.7 (文本理解 + 闪卡生成)

Export:
  - apkg (生成 .apkg 文件)

Infrastructure:
  - Vercel (Frontend + API)
  - Supabase (Database)
```

### 5.2 Data Model

```
┌─────────────────┐     ┌──────────────────┐
│     User        │     │   FlashcardSet    │
├─────────────────┤     ├──────────────────┤
│ id: uuid        │────<│ id: uuid         │
│ email: string   │     │ user_id: uuid    │
│ name: string   │     │ title: string    │
│ created_at      │     │ source_type      │
└─────────────────┘     │ source_content   │
                        │ card_count       │
                        │ created_at       │
                        │ updated_at       │
                        └──────────────────┘
                                 │
                                 │
                        ┌──────────────────┐
                        │    Flashcard     │
                        ├──────────────────┤
                        │ id: uuid         │
                        │ set_id: uuid     │
                        │ front: string    │
                        │ back: string     │
                        │ notes: string    │
                        │ tags: string[]   │
                        │ created_at       │
                        └──────────────────┘
```

### 5.3 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/flashcards/generate` | AI生成闪卡 |
| GET | `/api/flashcards/[id]` | 获取闪卡组 |
| PUT | `/api/flashcards/[id]` | 更新闪卡组 |
| DELETE | `/api/flashcards/[id]` | 删除闪卡组 |
| POST | `/api/export/anki/[id]` | 导出 Anki 格式 |
| GET | `/api/content/extract` | 提取 URL 内容 |

### 5.4 AI Prompt Design

**闪卡生成 Prompt (MiniMax M2.7):**

```
你是一个专业的学习卡片生成助手。用户的输入是学习材料，请从中提取关键概念并生成问答闪卡。

要求：
1. 每个概念生成 1-3 张闪卡
2. 闪卡格式：正面=问题/术语，背面=答案/定义
3. 使用清晰、简洁的语言
4. 适当使用例子帮助理解
5. 输出的JSON格式：
{
  "cards": [
    {"front": "问题/术语", "back": "答案/定义", "tags": ["标签1", "标签2"]}
  ]
}

以下是学习材料：
{input_text}
```

---

## 6. Monetization

### 6.1 Pricing Model

| Plan | Price | Features |
|------|-------|----------|
| Free | $0 | 每月20张闪卡，单文件上传 |
| Pro | $4.99/月 | 无限闪卡，批量上传，优先AI处理 |
| Team | $12.99/月 | 5个成员，团队闪卡库 |

### 6.2 Payment Integration
- **Stripe** for payment processing
- **Subscription** model (monthly/annual)
- Annual discount: 20%

---

## 7. Development Timeline

### Phase 1: MVP (4-6 weeks)

| Week | Tasks |
|------|-------|
| Week 1 | 项目初始化 + PDF上传 + 文本解析 |
| Week 2 | AI 闪卡生成 API 集成 |
| Week 3 | 闪卡编辑界面 + 用户认证 |
| Week 4 | Anki 导出功能 |
| Week 5 | UI/UX 优化 + 移动端适配 |
| Week 6 | 测试 + Bug修复 + 部署 |

### Phase 2: Growth (4-8 weeks)

| Feature | Timeline |
|---------|----------|
| 间隔重复追踪 | Week 7-8 |
| 浏览器插件 | Week 9-10 |
| 批量上传 | Week 11-12 |

---

## 8. Launch Checklist

### Pre-Launch
- [ ] 域名注册 (flashgenius.ai)
- [ ] Vercel 部署
- [ ] Supabase 项目配置
- [ ] Stripe 支付集成
- [ ] 环境变量配置

### Marketing
- [ ] Product Hunt 提交
- [ ] Twitter/X 账号创建
- [ ] Reddit (r/Anki, r/GRE, r/medicalchool) 推广
- [ ] IndieHackers 文章

### Post-Launch
- [ ] 用户反馈收集
- [ ] 核心指标监控 (注册率、转化率、留存)
- [ ] AI 质量优化

---

## 9. Success Metrics

| Metric | Target (Month 1) |
|--------|------------------|
| 注册用户 | 500 |
| 活跃用户 (MAU) | 100 |
| 付费转化率 | 3% |
| 用户满意度 | >4.5/5 |

---

## 10. Risk Analysis

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| AI 闪卡质量不佳 | 中 | 高 | 用户可编辑，收集反馈迭代 |
| Anki 格式兼容问题 | 低 | 高 | 充分测试，Anki 2.1 兼容性 |
| 竞争对手 | 高 | 中 | 专注体验，快速迭代 |
| API 成本超预期 | 中 | 中 | 设置用量限制，监控成本 |

---

## Appendix

### A.竞争对手分析

| 产品 | 优点 | 缺點 |
|------|------|------|
| Anki | 功能强大，开源 | 无AI，需手动制作 |
| Quizlet | 知名，用户多 | AI功能弱，付费墙 |
| Cram | 简单 | 无AI，无导出 |

### B. 技术参考

- [Anki Manual](https://docs.ankiweb.net/)
- [apkg format](https://github.com/patarapolwor/anki21)
- [MiniMax API Docs](https://www.minimaxi.com/document)

---

*本文档由 AI 生成 · FlashGenius MVP Team*
