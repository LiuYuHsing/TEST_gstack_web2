<!-- GSD:project-start source:PROJECT.md -->
## Project

**肥料銷售與精準農學指導整合電商平台**

一個深度整合「肥料銷售購物車」與「動態施肥說明」的現代農業電子商務平台，針對台灣小農與高經濟作物種植戶設計。平台將多維度農學知識（作物生長週期、即時氣象數據）與電商交易流程無縫融合，提供精準施肥處方箋與一鍵購買體驗。目標受眾為台灣高山茶農、柑橘農、蔬果種植者及設施農業業者。

**Core Value:** 農民登入平台後，能立即取得為其專屬農田量身打造的「一鍵購買施肥處方」，實質降低施肥誤用率並提升作物經濟效益。

### Constraints

- **Tech Stack**: 沿用既有程式碼技術棧（Supabase、Next.js 或現有前端框架）
- **Market**: 初期聚焦台灣市場，繁體中文介面，需合規台灣農業法規
- **Integration**: 需對接中央氣象署 API、TARI 肥料查詢系統、LINE 登入
- **UX**: 需考量台灣農民（含高齡使用者）的數位使用習慣，介面需極度直觀
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
### Core Technologies
| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Next.js | 14.x (App Router) | 全端框架（前端 + API Routes） | SSR/SSG 支援 SEO，App Router 提供 Server Components 減少 client bundle；農業電商需要良好的搜尋引擎收錄 |
| Supabase | 2.x | BaaS（PostgreSQL + Auth + Storage + Realtime） | 已在既有專案使用；內建 LINE OAuth、Row Level Security、即時訂閱，適合農業訂閱制場景 |
| TypeScript | 5.x | 靜態型別 | 複雜業務邏輯（施肥計算機、ROI 運算）強型別可防止計算錯誤 |
| PostgreSQL | 15.x（via Supabase） | 主資料庫 | 地理空間擴充（PostGIS）支援農地面積計算；JSONB 支援彈性的肥料成分結構 |
| Prisma | 5.x | ORM（備選） | 若需直連 DB 進行複雜查詢；與 Supabase 並用時需注意連線池用 PgBouncer |
### Supporting Libraries
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zustand | 4.x | 前端全域狀態管理 | 購物車、施肥計算機狀態；比 Redux 輕量，適合中型複雜度 |
| React Query (TanStack Query) | 5.x | 伺服器狀態同步 | 肥料庫存即時更新、氣象 API 快取；自動 revalidation 降低 API 呼叫 |
| Zod | 3.x | Schema 驗證 | 施肥計算機輸入驗證、API 回應型別保護 |
| Recharts | 2.x | 圖表視覺化 | 施肥甘特圖、ROI 回報圖表；比 D3 易整合 React |
| date-fns | 3.x | 日期運算 | 作物施肥日曆、季節週期計算 |
| @line/liff | 2.x | LINE LIFF SDK | LINE 內建瀏覽器整合、Flex Message 推播 |
| Leaflet / react-leaflet | 4.x | 地圖與農地面積繪製 | 農地邊界框選、面積計算（Yara Map My Farm 功能） |
| next-intl | 3.x | 國際化 | 繁體中文介面，未來擴展英日語版本 |
### Development Tools
| Tool | Purpose | Notes |
|------|---------|-------|
| pnpm | 套件管理（比 npm/yarn 快） | monorepo 場景效能優異 |
| ESLint + Prettier | 程式碼品質 | 農業計算邏輯複雜，強制一致格式降低審查負擔 |
| Playwright | E2E 測試 | 購物車流程、計算機結果驗證 |
| Husky + lint-staged | Git hooks | 提交前自動 lint，防止錯誤進入 main |
## Installation
# Core (Next.js App Router + TypeScript)
# Supabase client
# State & Data Fetching
# UI & Charts
# LINE Integration
# i18n
# Dev
## Alternatives Considered
| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Next.js App Router | Pages Router | 若既有程式碼已深度使用 Pages Router，避免混用；遷移成本需評估 |
| Supabase | Firebase | 若需 Firestore 的靈活 NoSQL 結構；但農業資料高度關聯性，PostgreSQL 更適合 |
| Zustand | Redux Toolkit | 若狀態邏輯已超過 10 個 reducer，Redux DevTools 更完整 |
| Leaflet | Google Maps API | 若需要較精確的台灣地籍圖套疊；但 Google Maps 有成本且需 API Key |
## What NOT to Use
| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Moment.js | 停止維護、bundle 過大 | date-fns 或 Day.js |
| jQuery | 與 React 渲染機制衝突 | React 原生 DOM 操作 |
| MySQL/MongoDB | 缺乏 PostGIS 地理空間支援，農地面積計算困難 | PostgreSQL via Supabase |
| REST-only 設計 | 農業訂閱推播需即時更新 | Supabase Realtime + WebSocket |
## Stack Patterns by Variant
- 整合 Taiwan e-Atlas 或 國土測繪圖資服務雲（NLSC API）
- Leaflet + EPSG:3826（TWD97/TM2）坐標系
- 使用 LINE Messaging API（非 LIFF）+ Webhook
- Supabase Edge Functions 處理定時推播觸發
## Sources
- Next.js 14 官方文件（app router）
- Supabase 官方文件（LINE OAuth 配置）
- 既有專案程式碼（已確認使用 Supabase + LINE OAuth）
- 台灣農業資訊系統 API 文件（中央氣象署、TARI）
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
