# STATE — 肥料銷售與精準農學指導整合電商平台

## Project Reference

See: .planning/PROJECT.md (updated 2026-03-26)

**Core value:** 農民登入平台後立即取得為其專屬農田量身打造的「一鍵購買施肥處方」，實質降低施肥誤用率並提升作物經濟效益。
**Current milestone:** Milestone 1 COMPLETE — Phase 3 Finalizing
**Current focus:** Phase 3（氣象智能整合）

## Current Status

| Field | Value |
|-------|-------|
| Status | MILESTONE 1 COMPLETE — Phase 3 Finalizing |
| Active Phase | Phase 3（氣象智能整合） |
| Last Action | Refactored Order/Admin pages to luxury style & fixed hydration |
| Next Action | Finalize situational product recommendations for Phase 3 |

## Phase Completion Log

| Phase | Status | Completed | Notes |
|-------|--------|-----------|-------|
| 1 — 核心電商基礎 | ✅ Completed | 2026-03-26 | AUTH + 商品目錄 + 金流 + 管理後台 |
| 2 — 農學智能引擎 | ✅ Completed | 2026-03-26 | 施肥計算機 + 作物日曆 |
| 3 — 氣象智能整合 | ⚡ In Progress | — | 氣象 API + 商品頁警示 + 智能推薦 |

## Key Context for Agents

- **既有程式碼：** 已有 LINE OAuth、金流對帳（OCR）、管理後台部分功能
- **Tech stack：** Next.js + Supabase（PostgreSQL + Auth + Storage）
- **Target users：** 台灣高山茶農、柑橘農、設施瓜果種植者（行動端為主，高齡使用者多）
- **Critical pitfalls：**
  1. 施肥計算機必須使用 decimal.js 避免浮點誤差
  2. LINE OAuth 三環境分開設定（dev/staging/production 各自獨立 Channel）
  3. ECPay Webhook handler 必須冪等（先查 transaction ID 再建立訂單）

---
*Initialized: 2026-03-26*
