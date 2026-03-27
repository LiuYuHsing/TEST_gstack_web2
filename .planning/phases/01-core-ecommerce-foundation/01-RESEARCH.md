# Phase 01: core-ecommerce-foundation - Research

**Researched:** 2026-03-26
**Confidence:** HIGH

## Domain Research

### 1. Pinterest-style Masonry Layout (Next.js 14)
- **Library Recommendation:** `react-responsive-masonry`
- **Rationale:** 支援響應式斷點與動態高度，與 Next.js 14 App Router 相容性佳。
- **Implementation:** 建立 `ProductGrid` 元件，串接 `Card` 元件，並透過一個全域狀態（Zustand）切換 `viewMode` (Grid/List)。

### 2. Supabase Auth (LINE OAuth + Email/Password)
- **Email/Password:** 使用 Supabase 內建 Auth。
- **LINE OAuth:** 
    - 需要在 LINE Developers Console 建立 Channel。
    - 在 Supabase Dashboard 啟用 LINE Provider 並填入 Channel ID/Secret。
    - 使用 `@supabase/ssr` 在 Next.js 中建立 Server/Client Client。
- **Session Management:** 使用 middleware 更新 session 並保護受限頁面（Admin）。

### 3. ECPay 金流整合 (Server Actions)
- **Flow:** 
    1. Client 點擊結帳 -> 觸發 Server Action。
    2. Server Action 計算金額，呼叫 ECPay SDK (或自建加密封包) 生成付款 Form 資料。
    3. 前端接收後自動 Submit 跳轉至 ECPay。
    4. ECPay 回傳 Webhook (`ReturnURL`) -> Next.js API Route (`/api/payment/webhook`)。
- **Security:** 務必在 Webhook 端驗證 CheckValue 指紋，確保資料來源。

### 4. Tankmix 簡化版警告邏輯
- **Data Source:** 基於常見肥料成分衝突矩陣（如：強酸 + 強鹼、鈣 + 磷酸鹽）。
- **Implementation:** 建立一個靜態映射表 `incompatiblePairs`。結帳前掃描購物車中所有商品的成分標籤，若命對衝突則在獨立頁面顯示 Banner。

## Codebase Patterns
- **Current State:** Greenfield.
- **Next Steps:** 需要初始化 Next.js 專案結構（`src/app`, `src/components`, `src/lib/supabase`）。

## Validation Architecture
- **Automated Tests:** 
    - Auth: 模擬登入/登出流程測試。
    - Payment: 模擬 ECPay Webhook POST 請求測試冪等性。
- **Manual UAT:** 
    - 驗證 Pinterest 佈局在不同斷點的視覺表現。
    - 測試 LINE OAuth 導向。

---
*Ready for planning: Yes*
