# Pitfalls Research

**Domain:** 農業電子商務平台（肥料銷售 + 精準農學指導）
**Researched:** 2026-03-26
**Confidence:** HIGH

## Critical Pitfalls

### Pitfall 1：施肥計算機數值誤差導致農損賠償風險

**What goes wrong:**
PPM 換算、面積乘積出現浮點數精度問題，導致使用者施用量偏差 10% 以上，造成實際農損。

**Why it happens:**
JavaScript 浮點數運算（如 `0.1 + 0.2 !== 0.3`）在農業計算中被低估；計算邏輯未隔離純函數進行單元測試。

**How to avoid:**
- 使用 `decimal.js` 或 `big.js` 處理精確度要求高的農業數值運算
- 所有計算函數必須有單元測試，覆蓋邊界值（0 面積、最大 N-P-K 比例）
- 頁面顯示加入免責聲明：「本計算機提供參考數值，請依實際土壤檢測結果調整」

**Warning signs:**
用戶回報「系統建議用量比包袋標示值差很多」；測試時計算結果有奇數小數位。

**Phase to address:** Phase 1（施肥計算機核心）

---

### Pitfall 2：LINE OAuth Redirect URI 環境切換錯誤

**What goes wrong:**
開發環境與正式環境 LINE Login Redirect URI 設定混用，導致正式環境登入失敗（invalid_redirect_uri）。

**Why it happens:**
LINE Developer Console 只允許有限數量的 Redirect URI；開發、測試、正式三環境共用設定容易出錯（既有專案已有此問題紀錄）。

**How to avoid:**
- 建立三個獨立的 LINE Channel（dev/staging/production）
- `.env.local`、`.env.staging`、`.env.production` 分別設定 `NEXT_PUBLIC_LINE_CLIENT_ID`
- Supabase Auth 設定也需對應三個環境的 Redirect URL

**Warning signs:**
登入後瀏覽器顯示 `400 Bad Request` 或 `redirect_uri_mismatch`。

**Phase to address:** Phase 1（AUTH 功能）

---

### Pitfall 3：未實作 Tankmix 相容性資料庫就推出混配警告

**What goes wrong:**
Tankmix Checker 資料不完整時，對使用者顯示「相容」卻實際不相容，導致農民信任損害。

**Why it happens:**
建立完整的肥料混配相容性資料庫（含數千種市售肥料×肥料組合）工程量巨大，容易以「部分資料」上線後忘記補全。

**How to avoid:**
- v1 只做「已知不相容組合警告」（有警告 = 確定有問題），對未知組合顯示「資料不足，請諮詢農業顧問」
- 資料庫不完整前，明確 UI 標示「相容性資料持續更新中」
- 不要顯示「已確認相容」，只顯示「已知警告」或「資料不足」

**Warning signs:**
資料庫 coverage 低於 30%；用戶開始詢問特定組合是否安全。

**Phase to address:** Phase 2（Tankmix Checker）

---

### Pitfall 4：氣象 API 成本失控與快取策略失效

**What goes wrong:**
每個商品頁面載入都對中央氣象署 API 發出請求，當日流量高時 API 呼叫次數爆炸。

**Why it happens:**
氣象資料以為可以直接在 Client Component 呼叫，未設計伺服器端快取層。

**How to avoid:**
- 氣象資料快取 30 分鐘（農業精度足夠）在 Next.js API Route 層
- 使用 `unstable_cache` 或 Redis（生產環境）避免重複請求
- 中央氣象署 API 限制請求頻率 check 是否有 quota 上限

**Warning signs:**
API Route 回應時間超過 2 秒；收到 API rate limit 錯誤。

**Phase to address:** Phase 2（氣象連動）

---

### Pitfall 5：高齡農民 UX 設計低估觸控使用障礙

**What goes wrong:**
按鈕過小（低於 44px）、表單欄位標籤不清楚、計算機輸入步驟過多，導致目標用戶放棄使用。

**Why it happens:**
開發者以桌機瀏覽器為主要測試介面，忽略台灣農民（平均年齡 61 歲）使用手機時的觸控精度限制。

**How to avoid:**
- 最小觸控目標 48×48px（iOS Human Interface Guidelines）
- 每個表單步驟不超過 3 個欄位，分步驟導引
- 計算機結果頁面字型不小於 16px
- 早期進行 5 位農民用戶的可用性測試

**Warning signs:**
行動端跳出率遠高於桌機；用戶回報「不知道怎麼算」。

**Phase to address:** Phase 1（前端施肥計算機）

---

### Pitfall 6：金流 Webhook 未冪等設計導致重複訂單

**What goes wrong:**
ECPay 因網路問題重複發送 Webhook，訂單被建立兩次。

**Why it happens:**
Webhook handler 未檢查交易 ID 是否已處理，直接執行訂單建立邏輯。

**How to avoid:**
- Webhook handler 必須先查 `transactions` 表是否已存在該交易 ID（冪等 check）
- 使用 Supabase transaction（`BEGIN/COMMIT`）確保原子性
- 每筆 Webhook 記錄處理時間戳與結果

**Warning signs:**
訂單表出現重複記錄；客戶回報被扣款兩次。

**Phase to address:** Phase 1（購物車 + 金流）

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| TARI 資料手動匯入（不做 API 對接） | 三週省去 API 整合 | 資料每季老化、需人力維護 | MVP 階段可接受，v1.5 前補齊 |
| 靜態 hardcode 台灣作物施肥矩陣 | 快速上線示範農學功能 | 作物增加時需改程式碼 | v1 可接受，v2 改資料庫驅動 |
| 跳過 Tankmix 動態資料庫 | 省去知識庫建立工程 | 長期平台農學權威受損 | MVP 可做「已知警告」，不做「已確認相容」 |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| LINE OAuth | 在非 HTTPS 環境測試會失敗 | 開發環境使用 ngrok 或 localhost HTTPS 模擬 |
| ECPay Webhook | 用 `req.body` 直接取資料，忘記驗簽 | 必須驗 SHA-256 簽章，否則假訂單可被偽造 |
| 中央氣象署 API | API 回傳格式會因地區碼不同而異 | 建立 GPS 座標 → 鄉鎮市區代碼的轉換層 |
| Supabase Storage | 上傳商品圖片後 URL 直接暴露 | 設定 Bucket Policy，私有資源透過 signed URL 存取 |
| Leaflet in Next.js | 直接 `import L from 'leaflet'` 會在 SSR 報錯 | 使用 `dynamic(() => import(...), { ssr: false })` |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| 商品頁未分頁就載入全部肥料 | 頁面載入 > 5 秒，JS bundle 過大 | Infinite scroll 或分頁邏輯，每次 20 筆 | 商品超過 100 項 |
| 施肥計算機在 useEffect 中重複運算 | 用戶輸入時 CPU 飆升，UI 卡頓 | useMemo 包裹計算函數，避免無謂重渲染 | 計算複雜度高時 |
| 所有農地圖片未壓縮直接上傳 | Storage 費用高，圖片載入慢 | 上傳時 Server Action 壓縮至 WebP 格式，max 400KB | 商品超過 50 項 |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Admin 路由只靠前端 redirect 保護 | 攻擊者繞過，直接存取後台 API | Supabase RLS 強制 `role = 'admin'`，API Route 伺服器端驗證 |
| 施肥計算機輸入未驗證 | 超大面積輸入導致計算超時（DoS） | Zod schema 限制最大面積（如 1000 公頃），最大預算上限 |
| ECPay 金額未再次核對 | 前端傳入惡意低金額被接受 | Webhook 收到後從 DB 重新查詢訂單金額，與 ECPay 回傳金額比對 |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| 計算機結果顯示專業化學術語（如「每公頃施用 N 45 kg/ha」） | 農民看不懂，放棄使用 | 轉換為「每分地需要 X 包 Y 肥料」的日常語言 |
| 訂閱制付款頁面複雜 | 高齡農民放棄訂閱 | 三步驟精簡：選方案 → 確認 → 付款，無需填寫卡號以外資料 |
| 混配警告彈窗強制中斷結帳流程 | 使用者感到被「扣分」 | 非阻斷式設計：警告以 inline banner 顯示，使用者確認後可繼續 |

## "Looks Done But Isn't" Checklist

- [ ] **LINE 登入：** 確認在全新瀏覽器（非已登入 LINE）也能完成 OAuth 流程
- [ ] **施肥計算機：** 確認面積 = 0 時有明確錯誤提示，不顯示 NaN 或 Infinity
- [ ] **購物車：** 確認登出後購物車清空（避免 A 用戶看到 B 用戶的購物車）
- [ ] **Webhook：** 確認 ECPay 測試環境驗簽通過，並模擬重複 Webhook 測試冪等性

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------| 
| 施肥計算機數值誤差 | Phase 1 | 單元測試 10+ 邊界值；人工驗算 3 組真實農民用例 |
| LINE OAuth 環境混用 | Phase 1 | 在正式環境（非 localhost）執行完整登入流程 |
| Tankmix 資料不完整 | Phase 2 | 資料庫 coverage 報表；UI 有「資料不足」提示 |
| 氣象 API 快取失效 | Phase 2 | 壓力測試：100 並發請求，確認後端只發出 1 次 API 呼叫 |
| 高齡農民 UX | Phase 1 | 5 位農民（含 50 歲以上）完成計算機 + 結帳流程可用性測試 |
| 金流 Webhook 冪等 | Phase 1 | 發送重複 Webhook 驗證訂單不重複建立 |

## Sources

- 既有專案 LINE OAuth 問題紀錄（invalid_grant、missing provider id 錯誤）
- 既有專案金流對帳 OCR 功能開發紀錄
- ECPay 官方 Webhook 安全驗簽文件
- Next.js App Router 已知問題（Leaflet SSR、Supabase Client 初始化）

---
*Pitfalls research for: 肥料電商 + 精準農學平台*
*Researched: 2026-03-26*
