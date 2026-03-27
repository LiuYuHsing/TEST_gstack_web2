# ROADMAP — 肥料銷售與精準農學指導整合電商平台

**Generated:** 2026-03-26
**Granularity:** Coarse（3 phases，廣泛覆蓋 v1）
**Total Requirements:** 21 REQ-IDs
**Coverage:** 100% v1 requirements mapped

---

## Overview

| # | Phase | Goal | Requirements | Success Criteria |
|---|-------|------|--------------|-----------------|
| 1.1 | 基礎架構與認證 | [已完成] 初始化專案與實作 LINE/帳密雙登入 | AUTH-01~03 | 2 |
| 1.2 | 商品目錄與管理後台 | [已完成] Masonry 佈局商品頁與 Admin CRUD | CAT-01~05, ADMIN-01~03 | 3 |
| 1.3 | 購物流程與金流 | [已完成] 獨立購物車頁與 ECPay 串接 | CART-01~04, ORDER-01~02 | 3 |
| 2 | 農學智能引擎 | [已完成 - 驗證通過] 施肥計算機 + 作物日曆 | CALC-01~05, CAL-01~03 | 4 |
| 3 | 氣象智能整合 | [已完成 - 驗證通過] 氣象連動防呆 + 進階推薦 | WEATHER-01~03 | 3 |

---

## Phase 1.1：基礎架構與認證 (Setup & Identity)

**Goal:** 建立專案骨架，完成資料庫 Schema 與 LINE/帳密雙認證系統。

**Requirements:**
- AUTH-01, AUTH-02, AUTH-03（用戶認證）

**Plans:**
1. **Next.js + Supabase 初始化** — 專案結構、Tailwind CSS、pnpm 設定、Supabase SDK 配置
2. **LINE OAuth + Auth Flow** — 建立登入頁、三環境 Channel 設定、登入回呼 (Callback)
3. **資料庫基礎 Schema** — `profiles` 表建立與 RLS 設定

**Success Criteria:**
1. 可透過 LINE 帳號完成登入並跳轉回首頁
2. 支援 Email/密碼登入，登出後狀態確實清除

---

## Phase 1.2：商品目錄與管理後台 (Product CMS)

**Goal:** 實作具備 Pinterest 佈局的商品目錄，以及供管理員增刪改查的後台介面。

**Requirements:**
- CAT-01, CAT-02, CAT-03, CAT-04, CAT-05（商品目錄）
- ADMIN-01, ADMIN-02, ADMIN-03（管理後台）

**Plans:**
1. **Masonry 商品目錄** — `react-responsive-masonry` 整合、Grid/List 切換功能
2. **多維度篩選器** — 作物/週期/病徵各維度過濾邏輯
3. **管理員 CRUD 介面** — `/admin/products` 路徑、商品圖片上傳 (Supabase Storage)

**Success Criteria:**
1. 商品頁面預設顯示 Masonry 佈局，且可切換為列表視圖
2. 篩選器可正確連動 Supabase 查詢產品
3. 管理員可在後台完整新增一個包含多維度標籤的商品

---

## Phase 1.3：購物流程與金流 (Transaction)

**Goal:** 實作獨立購物車頁面與 ECPay 金流串接，實現完整的購買與訂單管理。

**Requirements:**
- CART-01, CART-02, CART-03, CART-04（購物車結帳）
- ORDER-01, ORDER-02（訂單管理）

**Plans:**
1. **獨立購物車頁面** — `/cart` 路由、Zustand 持久化存儲
2. **Tankmix 警告與 ECPay 串接** — 靜態衝突檢查、付款 Token 生成、Webhook 冪等處理
3. **訂單歷史紀錄** — 用戶端訂單列表、後台訂單管理

**Success Criteria:**
1. 購物車資料在重新整理頁面後依然存在
2. 可完成測試信用卡支付，且訂單狀態由 pending 自動轉為 paid
3. 訂單號碼具備防重處理，不因重複 Webhook 產生多張訂單

**UI hint:** yes（商品目錄、結帳流程、管理後台均為前端密集）

---

## Phase 2：農學智能引擎（Agronomy Engine）

**Goal:** 農民可使用動態施肥計算機（PPM 轉換 + 面積估算）與作物施肥日曆，計算結果直接帶入購物車。

**Requirements:**
- CALC-01, CALC-02, CALC-03, CALC-04, CALC-05（施肥計算機）
- CAL-01, CAL-02, CAL-03（作物施肥日曆）

**Plans:**
1. **施肥計算機核心邏輯** — `lib/fertilizer-calc/` 純函數（decimal.js 精確運算）、PPM 換算、面積換算、單元測試 10+ 邊界值
2. **施肥計算機 UI + 行動端優化** — 分步驟 3 欄位引導介面、結果頁 Recharts 視覺化、「加入購物車」快捷按鈕、48px 觸控目標
3. **台灣作物施肥日曆** — 高山茶、柑橘靜態日曆內容（資料庫驅動）、季節對應商品連結

**Success Criteria:**
1. 用戶輸入面積（0.5 分地）與作物（柑橘），系統產出具體肥料包數建議，計算結果可被農業專家人工驗算確認
2. 用戶輸入 PPM 濃度（500 ppm）與水量（10 公升），系統換算出正確毫升數（decimal.js 精度，無浮點誤差）
3. 計算結果頁面在 375px 螢幕寬度下，所有按鈕觸控目標 >= 48px，5 位測試用戶可在 3 分鐘內獨立完成計算
4. 高山茶農可在日曆頁看到「冬茶採收後施基肥」的明確指引，並直接跳轉至對應商品購買

**UI hint:** yes（計算機為前端互動核心功能）

---

## Phase 3：氣象智能整合（Weather & Smart Rec）

**Goal:** 整合中央氣象署 API，在商品頁動態顯示氣象警示，並提供情境式替代商品推薦。

**Note:** Phase 3 在 Phase 2 用戶使用率驗證後推進。若計算機用戶留存率 < 30%，優先分析原因而非直接執行 Phase 3。

**Requirements:** （v2 gate — 基於 Phase 2 驗收結果決定）
- 氣象 API 整合（中央氣象署 Open API）
- 商品頁氣象防呆警示（未來 3 天降雨 > 20mm 顯示警告）
- 情境式替代商品推薦（「雨後養護配方」動態 upsell）

**Plans:**
1. **氣象 API BFF 層** — Next.js API Route 代理、30 分鐘伺服器快取、GPS → 鄉鎮市區代碼轉換
2. **商品頁氣象警示 UI** — Client Component 動態警示 Banner、非阻斷式設計、替代商品推薦

**Success Criteria:**
1. 在連續降雨前，商品頁頂部自動顯示「建議雨後施用」警告，且 API 高流量時不因快取失效而重複呼叫
2. 100 並發請求測試中，氣象 API Route 最多發出 1 次外部 API 呼叫（快取生效）
3. 農民在警示後可一鍵替換為「雨後養護配方」商品

---

## Milestone 1 Boundary

Phases 1-2 構成 Milestone 1。完成後以 `/gsd-complete-milestone` 歸檔，並以 Phase 3 + 氣象整合為 Milestone 2 起始點。

---
*Ready for: `/gsd-discuss-phase 1`*
