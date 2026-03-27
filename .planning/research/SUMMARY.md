# Project Research Summary

**Project:** 肥料銷售與精準農學指導整合電商平台
**Domain:** 農業電子商務（AgriTech E-Commerce）
**Researched:** 2026-03-26
**Confidence:** HIGH

## Executive Summary

本平台是「農學知識服務型電商」，核心差異化在於動態施肥計算機（解決農民「買多少」痛點）、氣象連動防呆機制、與多維度農學分類系統。技術棧以 Next.js 14（App Router）+ Supabase 為主幹，沿用既有專案基礎，降低重建成本。

最高優先級風險有二：(1) 施肥計算機數值精度（農損賠償風險）；(2) 金流 Webhook 冪等性（重複訂單）。兩者均需在 v1 一次到位，不可留下技術債。

台灣目標市場（高山茶、柑橘、設施瓜果農）對行動端依賴度高且用戶年齡偏高，UX 設計必須以 48px 觸控目標、分步驟引導為基準。

## Key Findings

### Recommended Stack

Next.js 14 App Router + TypeScript 提供 SEO 友好的 SSR 與靈活的 Server/Client Components 架構，適合農業電商需要搜尋收錄的商品頁與高互動性的計算機工具共存的場景。Supabase 作為 BaaS 已在既有專案使用，提供 PostgreSQL（支援農地地理空間計算）、Auth（含已實作的 LINE OAuth）、Realtime（庫存更新）三位一體。

**Core technologies:**
- Next.js 14 (App Router)：全端框架，SEO + 互動兼顧
- Supabase (PostgreSQL + Auth + Realtime)：BaaS，既有基礎，降低重建成本
- TypeScript 5.x：農業計算邏輯強型別，防止數值誤差
- Zustand + TanStack Query：前端狀態（購物車、計算機）+ 伺服器狀態同步
- decimal.js：精確農業數值運算（避免 JS 浮點數問題）

### Expected Features

**Must have（table stakes）：**
- 商品瀏覽 + 多維度篩選（作物類型、生長週期、病徵）
- 購物車 + ECPay 金流
- LINE 登入（既有實作）
- 管理後台（既有部分）

**Should have（最強差異化）：**
- 動態施肥計算機（PPM 轉換 + 面積估算）
- 台灣高山茶 + 柑橘靜態施肥日曆
- Tankmix 混配警告（已知不相容組合）
- 氣象連動防呆機制

**Defer（v2+）：**
- ROI 財務最佳化計算（第三層）
- 農地地圖框選
- 訂閱制週期配送
- LINE 推播個人化日曆

### Architecture Approach

採 Next.js BFF 架構：氣象 API、TARI 資料等外部服務通過 API Routes 代理（保護 API Key、控制快取）。Supabase RLS 確保農民資料隔離。施肥計算邏輯封裝為純函數 (`lib/fertilizer-calc/`)，與 UI 解耦，便於單元測試。

**Major components:**
1. 商品目錄（Server Components + Supabase RLS）— SEO 友好的產品展示
2. 施肥計算機（Client Component + Zustand）— 核心差異化功能
3. 氣象整合（API Route BFF + 30 分鐘快取）— 降低外部 API 依賴
4. 金流 Webhook handler（API Route + 冪等設計）— 確保訂單正確性
5. 管理後台（受保護路由 + RLS admin role）— 既有基礎延伸

### Critical Pitfalls

1. **施肥計算機數值誤差** — 使用 `decimal.js`；所有計算函數必須有覆蓋邊界值的單元測試
2. **LINE OAuth 環境切換錯誤** — 三環境獨立 LINE Channel；既有問題的根本解法
3. **金流 Webhook 非冪等** — 先查 transaction ID 是否存在再執行訂單建立
4. **氣象 API 快取失效** — API Route 快取 30 分鐘，避免高流量時費用爆炸
5. **高齡農民 UX 障礙** — 最小觸控目標 48px，計算機步驟不超過 3 欄位

## Implications for Roadmap

### Phase 1：核心電商基礎（Foundation + Auth + Shop）
**Rationale:** 電商交易是平台收入的基礎，且既有 LINE Auth 和管理後台程式碼可最大化複用。
**Delivers:** 用戶登入、商品目錄多維度篩選、購物車、ECPay 金流、管理後台商品上架
**Addresses:** 所有 Table Stakes 功能
**Avoids:** LINE OAuth 環境切換錯誤（建立三環境設定）、金流 Webhook 非冪等

### Phase 2：施肥計算機與農學指導（Agronomy Engine）
**Rationale:** 施肥計算機是最強差異化護城河，必須在用戶建立後推出，驗證核心價值。
**Delivers:** PPM 轉換計算機、面積估算、台灣高山茶/柑橘靜態施肥日曆、Tankmix 已知警告
**Uses:** decimal.js 精確數值、Recharts 視覺化
**Avoids:** 施肥計算機數值誤差（單元測試 10+ 邊界值）、高齡農民 UX 障礙

### Phase 3：氣象整合與進階推薦（Smart Recommendation）
**Rationale:** 在基本計算機驗證後，導入氣象連動使產品建議更權威，創造差異化護城河。
**Delivers:** 中央氣象署 API 整合、氣象連動防呆警示、動態替代商品推薦
**Research needed:** 中央氣象署 API 地區碼 vs GPS 座標對應邏輯

### Phase Ordering Rationale

- Phase 1 先完成基礎電商是因為 Phase 2 計算機需要商品資料庫作為輸出目標（「加入購物車」）
- 施肥計算機（Phase 2）必須先驗證用戶是否真正使用，才有理由投資更複雜的 Phase 3 氣象整合
- 訂閱制和 LINE 推播延至確認用戶黏著度後推出，避免過早投資

### Research Flags

- **Phase 2（計算機）：** 農業 ROI 計算的作物反應函數公式需查詢台灣農業試驗所文獻
- **Phase 3（氣象整合）：** 中央氣象署 Open API 的 GPS → 鄉鎮市區代碼轉換層

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | 沿用既有 Supabase + Next.js 基礎；版本與整合方式已驗證 |
| Features | HIGH | 基於商業分析報告 + 競品分析；台灣市場缺口明確 |
| Architecture | HIGH | Next.js BFF + Supabase RLS 為業界標準模式 |
| Pitfalls | HIGH | 多個坑已在既有專案（LINE OAuth、金流）實際踩過 |

**Overall confidence:** HIGH

### Gaps to Address

- TARI 肥料資料庫對接方式：無正式 API，需評估手動匯入 vs. 爬蟲（法律風險需確認）
- 台灣農業試驗所作物反應函數：ROI 計算需引用正式農學公式，執行 Phase 2 前取得

## Sources

### Primary（HIGH confidence）
- 商業分析報告（.../docs/現代數位農業電子商務之架構重塑...報告.md）
- 既有專案程式碼（Supabase + LINE OAuth + 金流對帳功能）
- Next.js 14 App Router 官方文件

### Secondary（MEDIUM confidence）
- Yara、Scotts Miracle-Gro、Nutrien 官網功能分析
- 台灣農業部農業試驗所 TARI 肥料查詢系統 UI 分析
- 禾康 GFCL、微綠農業資材平台分析

---
*Research completed: 2026-03-26*
*Ready for roadmap: yes*
