# Architecture Research

**Domain:** 農業電子商務平台（肥料銷售 + 精準農學指導）
**Researched:** 2026-03-26
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌──────────────────────────────────────────────────────────────┐
│                    Next.js Frontend（App Router）              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │ 商品目錄  │  │ 計算機    │  │ 購物車    │  │ 用戶中心 │     │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘     │
├───────┴────────────┴────────────┴────────────┴──────────────┤
│               Next.js API Routes（BFF 層）                     │
│  ┌───────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ 施肥計算邏輯   │  │ 氣象 API 代理 │  │ 金流 Webhook 處理 │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│                    Supabase（BaaS 層）                          │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐  ┌──────────┐  │
│  │PostgreSQL│  │  Auth    │  │  Storage   │  │Realtime  │  │
│  │（肥料DB） │  │(LINE/OTP)│  │（產品圖片） │  │（庫存更新）│  │
│  └──────────┘  └──────────┘  └────────────┘  └──────────┘  │
├─────────────────────────────────────────────────────────────┤
│                    外部服務整合層                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ 中央氣象署 │  │ TARI 肥料│  │ ECPay 金流│  │ LINE API │   │
│  │ Open API │  │  查詢 API│  │ Webhook  │  │ Msg/LIFF │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| 商品目錄（Product Catalog） | 多維度分類、搜尋、篩選 | Server Components + Supabase RLS |
| 施肥計算機（Fertilizer Calculator） | PPM 轉換、面積估算、ROI 最佳化 | Client Component + Zustand state |
| 購物車（Shopping Cart） | 加購、Tankmix 檢查、結帳 | Client state（Zustand）+ Server action |
| 施肥日曆（Crop Calendar） | 生長階段追蹤、提醒觸發 | Supabase + Edge Functions 定時任務 |
| 氣象整合（Weather Engine） | API 快取、地區對應、警示判斷 | Next.js API Route（代理層） |
| 金流（Payment） | ECPay/藍新 Webhook 驗簽、訂單狀態更新 | API Route + Supabase transaction |
| 管理後台（Admin） | 商品上架、訂單審核、庫存管理 | Next.js 受保護路由 + Supabase RLS |

## Recommended Project Structure

```
src/
├── app/                        # Next.js App Router
│   ├── (shop)/                 # 購物相關（公開路由群）
│   │   ├── products/           # 商品目錄
│   │   ├── cart/               # 購物車
│   │   └── checkout/           # 結帳
│   ├── (calculator)/           # 施肥計算機
│   │   └── fertilizer-calc/    # 計算工具
│   ├── (account)/              # 用戶中心（需登入）
│   │   ├── orders/             # 訂單歷史
│   │   └── calendar/           # 個人施肥日曆
│   ├── admin/                  # 管理後台（需 admin role）
│   └── api/                    # API Routes（BFF）
│       ├── weather/            # 氣象 API 代理
│       ├── payment/            # 金流 Webhook
│       └── tankmix/            # 混配相容性查詢
├── components/
│   ├── ui/                     # 通用 UI 元件（Button、Card 等）
│   ├── calculator/             # 施肥計算機模組
│   ├── product/                # 商品相關元件
│   └── calendar/               # 施肥日曆元件
├── lib/
│   ├── supabase/               # Supabase client 與 helpers
│   ├── weather/                # 氣象 API 整合
│   ├── line/                   # LINE API 整合
│   └── fertilizer-calc/        # 施肥計算核心邏輯（純函數）
├── store/                      # Zustand stores
│   ├── cart.ts                 # 購物車 store
│   └── calculator.ts           # 計算機 store
└── types/                      # TypeScript 型別定義
    ├── product.ts
    ├── order.ts
    └── fertilizer.ts
```

## Architectural Patterns

### Pattern 1：Server Components + Client Islands

**What:** 商品頁使用 Server Components 做 SSR 降低 TTI；互動元件（計算機、購物車）使用 Client Components。
**When to use:** 農業電商需要 SEO 與快速初始載入（商品頁），但也需要即時互動（計算機）。
**Trade-offs:** Server/Client 邊界需仔細設計，避免過度傳遞 props。

### Pattern 2：BFF（Backend for Frontend）API Routes

**What:** 氣象 API、TARI API 等外部服務透過 Next.js API Routes 代理，避免前端洩漏 API key。
**When to use:** 任何需要保護 API key 的外部服務整合。
**Trade-offs:** 增加一層延遲，但安全性與快取控制大幅改善。

### Pattern 3：Supabase RLS 資料授權

**What:** 資料庫層直接用 Row Level Security 控制用戶只能存取自己的訂單、日曆資料。
**When to use:** 多租戶資料隔離（農民 A 不得看到農民 B 的農地資料）。
**Trade-offs:** RLS 規則複雜時難以除錯，需搭配充足的整合測試。

## Data Flow

### 施肥計算機請求流程

```
用戶輸入（作物種類、面積、預算）
    ↓
Client Component（驗證 via Zod）
    ↓ POST
API Route /api/fertilizer-calc
    ↓ query
Supabase（肥料化學成分 DB）+ 作物反應函數
    ↓
ROI 最佳化運算（純函數 lib/fertilizer-calc）
    ↓
JSON 回應（推薦肥料組合 + 預期收益）
    ↓
Client Component（渲染結果 + 加入購物車按鈕）
```

### 氣象連動防呆流程

```
用戶瀏覽商品頁（Server Component）
    ↓
Client Component 取得用戶農地 GPS（localStorage/Profile）
    ↓ GET（快取 30 分鐘）
API Route /api/weather → 中央氣象署 API
    ↓
若未來 3 天降雨 > 20mm → 觸發警示 Toast
    ↓
推薦「雨後養護配方」替代商品（動態 upsell）
```

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-5k 月活用戶 | Supabase Free/Pro Tier；Next.js Vercel Hobby；無需額外調整 |
| 5k-50k 月活用戶 | Supabase Pro + PgBouncer 連線池；Vercel Pro；Redis 快取氣象 API |
| 50k+ 月活用戶 | 考慮 Supabase 自建部署；施肥計算機獨立微服務；CDN 邊緣快取產品頁 |

## Anti-Patterns

### Anti-Pattern 1：在前端直接呼叫外部農業 API

**What people do:** 直接在 useEffect 中呼叫中央氣象署或 TARI API。
**Why it's wrong:** API Key 洩漏風險；無法控制快取；跨域（CORS）問題。
**Do this instead:** 透過 Next.js API Routes 代理，並在伺服器端快取。

### Anti-Pattern 2：將施肥計算邏輯放在 UI 元件中

**What people do:** 在 React component 內寫 PPM 換算、ROI 公式。
**Why it's wrong:** 難以測試、難以跨元件複用、數學邏輯與 UI 耦合。
**Do this instead:** 純函數隔離至 `lib/fertilizer-calc/`，只接受輸入回傳輸出，用 Jest 單元測試。

### Anti-Pattern 3：忽略 Supabase RLS 依賴服務端驗證

**What people do:** 只在 API Route 驗證用戶，假設 Supabase 查詢本身安全。
**Why it's wrong:** 若有 SQL injection 或 RLS 設定漏洞，農民資料會互相洩漏。
**Do this instead:** API Route 驗證 + RLS 雙重保護，定期使用 Supabase Inspector 審查 RLS 規則。

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| 中央氣象署 Open API | REST GET + 伺服器快取 30 分鐘 | 免費 API，需申請 API Key，資料格式：JSON |
| TARI 肥料查詢系統 | HTML 解析（非正式 API）或手動匯入 | 無官方 API，建議每季手動匯入至自有 DB |
| LINE Login（OAuth） | Supabase Auth Provider + PKCE | 已在既有專案實作，需驗證 redirect URI |
| LINE Messaging API | Webhook（POST）+ Supabase Edge Function | 推播需 LINE Official Account（月費） |
| ECPay 綠界 | Webhook 收款通知 + SHA-256 驗簽 | 測試環境與正式環境分開設定 |
| Leaflet（農地地圖） | Client-only import（Next.js dynamic import） | SSR 時 Leaflet 會報錯，需用 `ssr: false` |

## Sources

- Next.js App Router 官方文件（Server/Client Components 邊界）
- Supabase Row Level Security 文件
- 中央氣象署開放資料平台 API 規格
- 既有專案程式碼分析（Supabase + LINE OAuth）

---
*Architecture research for: 肥料電商 + 精準農學平台*
*Researched: 2026-03-26*
