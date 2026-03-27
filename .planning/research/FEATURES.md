# Feature Research

**Domain:** 農業電子商務平台（肥料銷售 + 精準農學指導）
**Researched:** 2026-03-26
**Confidence:** HIGH

## Feature Landscape

### Table Stakes（使用者預設存在）

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| 商品瀏覽與搜尋 | 所有電商基本功能 | LOW | 需支援多維度篩選（作物類型、生長週期、病徵、成分） |
| 購物車 + 結帳 | 所有電商基本功能 | MEDIUM | 需含稅額計算、補貼自動扣除、發票開立 |
| 用戶帳號 + LINE 登入 | 台灣農民高度使用 LINE | MEDIUM | 既有 LINE OAuth 實作可沿用 |
| 訂單管理（用戶端） | 追蹤出貨狀態 | LOW | 購買歷史、配送進度 |
| 管理後台 | 上架商品、庫存管理 | MEDIUM | 既有部分後台實作 |
| 商品詳情頁 + 使用說明 | 農業電商必備教學資訊 | LOW | 靜態施肥說明、稀釋比例表 |
| 金流整合 | 信用卡、銀行轉帳 | MEDIUM | 台灣常用：綠界 ECPay、藍新 NewebPay |
| 行動裝置響應式設計 | 農民多用手機 | LOW | 需針對高齡使用者優化觸控區域 |
| 安全 HTTPS 連線 | 金流安全要求 | LOW | 已在既有專案實作 |

### Differentiators（差異化競爭優勢）

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| 動態施肥計算機 | 解決「買多少」的核心痛點；台灣市場無競爭者 | HIGH | PPM 轉換、面積估算、ROI 最佳化三層運算 |
| 氣象連動防呆機制 | 降低肥料誤用率，建立平台信任 | HIGH | 接中央氣象署 API，在商品頁動態彈出警示 |
| 多維度農學本體論分類 | 農民可用「症狀」找產品，降低專業門檻 | MEDIUM | 4 維度：作物類型 × 生長週期 × 病徵 × 化學成分 |
| Tankmix 數位混配檢測 | 防止農民誤混造成藥害、肥害 | HIGH | 結帳前自動比對購物車商品相容性 |
| 個人化施肥日曆 + LINE 推播 | 主動提醒農民施肥時機，創造高黏著度 | HIGH | 台灣高山茶、柑橘專屬作物日曆 |
| 訂閱制週期配送 | 農業施肥強週期性；創造穩定現金流 | MEDIUM | 季節性訂閱（10% 折扣）、年度訂閱（20% 折扣） |
| ROI 財務最佳化施肥計算 | 預算有限下的最大收益方案；幫農民賺錢 | HIGH | 基於作物反應函數的 ISFM 運算 |
| 農地面積地圖框選 | 精確計算所需肥料總量 | HIGH | Leaflet + 衛星圖，類 Yara Map My Farm |

### Anti-Features（看似好但有問題）

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| 即時肥料期貨價格追蹤 | 農民想掌握市場行情 | 金融監管複雜、資料維護成本高、偏離核心電商定位 | 提供每週人工更新的市場行情簡報 |
| 農民社群論壇 | 增加互動黏著度 | 內容管理人力成本高、假資訊風險，分散平台核心焦點 | LINE 官方帳號群組 + 農業專家 Q&A |
| 跨品牌肥料比價爬蟲 | 透明比價 | 法律灰色地帶、第三方網站反爬蟲、資料不準確 | 提供 TARI 官方登記資料的系內比較功能 |
| AR 農地掃描施肥指導 | 技術噱頭 | 開發成本極高、台灣農村網路覆蓋不穩定 | 基於 GPS 座標的文字版精準指導 |

## Feature Dependencies

```
施肥計算機（ROI運算）
    └──requires──> 用戶農地面積資料
                       └──requires──> 地圖框選 OR 手動輸入面積

氣象連動防呆
    └──requires──> 用戶所在地資料（農地 GPS）
    └──requires──> 中央氣象署 API 整合

個人化施肥日曆
    └──requires──> 用戶作物選擇 + 種植日期
    └──enhances──> LINE 推播通知系統

Tankmix 混配檢測
    └──requires──> 購物車系統
    └──requires──> 肥料相容性資料庫

訂閱制配送
    └──requires──> 用戶帳號 + 支付系統
    └──requires──> 個人化施肥日曆（決定配送時機）

LINE 推播
    └──requires──> LINE Login 整合
    └──requires──> LINE Official Account + Messaging API
```

## MVP Definition

### Launch With（v1）

- [ ] 商品瀏覽 + 多維度篩選（作物類型、生長週期、病徵） — 核心電商入口
- [ ] 購物車 + 金流（ECPay）結帳 — 收入基礎
- [ ] LINE 登入 + 用戶帳號 — 已有既有實作，低成本
- [ ] 台灣高山茶 + 柑橘施肥日曆（靜態版） — 示範農學權威性
- [ ] 動態施肥計算機（PPM 轉換 + 面積估算兩層） — 最強差異化工具
- [ ] 商品頁靜態混配警告（Tankmix 簡化版） — 降低售後糾紛
- [ ] 管理後台（商品上架、訂單管理） — 營運必需

### Add After Validation（v1.x）

- [ ] 氣象連動防呆 — 驗證使用者是否真正使用計算機後再開發
- [ ] 個人化施肥日曆 + LINE 推播 — 確認訂閱轉換率後導入
- [ ] ROI 財務最佳化計算（第三層） — 確認農民願意輸入預算數據

### Future Consideration（v2+）

- [ ] 完整 Tankmix 動態資料庫 — 需建立龐大混配相容性知識庫
- [ ] IoT 感測器 API 接口 — 等待市場成熟度
- [ ] 農地面積地圖框選 — 高開發成本，驗證用戶需求後再做
- [ ] 肥料實名制補貼自動對接 — 政府 API 介接複雜，等法規穩定
- [ ] 訂閱制週期配送 — 確認用戶黏著度後推出

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| 商品瀏覽 + 多維度篩選 | HIGH | LOW | P1 |
| 購物車 + 金流 | HIGH | MEDIUM | P1 |
| LINE 登入 | HIGH | LOW（既有） | P1 |
| 施肥計算機（PPM + 面積） | HIGH | HIGH | P1 |
| 作物施肥日曆（靜態） | HIGH | MEDIUM | P1 |
| 管理後台 | HIGH | MEDIUM（既有部分） | P1 |
| 氣象連動防呆 | MEDIUM | HIGH | P2 |
| 個人化日曆 + LINE 推播 | HIGH | HIGH | P2 |
| ROI 財務最佳化計算 | HIGH | HIGH | P2 |
| 訂閱制配送 | MEDIUM | HIGH | P3 |
| 農地地圖框選 | MEDIUM | HIGH | P3 |
| IoT API 接口 | LOW | MEDIUM | P3 |

## Competitor Feature Analysis

| Feature | Scotts Miracle-Gro | 禾康 GFCL | 微綠農業資材 | 我們的方案 |
|---------|--------------------|-----------|------------|-----------|
| 施肥計算機 | 面積計算 + 年度排程 | 無 | 無 | PPM + 面積 + ROI 三層 |
| 情境式指導 | 訂閱推播 | 無 | 雨前/雨後情境 | 氣象 API 連動動態防呆 |
| 混配檢測 | 無 | 無 | 無 | Tankmix Checker |
| 訂閱制 | 有（季度/年度） | 無 | 無 | v1.x 導入 |
| 多維度分類 | 植物類型 + 季節 | 產品類別 | 情境分類 | 四維度農學本體論 |

## Sources

- 商業分析報告（Yara、Scotts、一庭農肥、禾康、微綠案例）
- 台灣農業部農業試驗所 TARI 肥料查詢系統
- Scotts Miracle-Gro 官網（scotts.com）施肥計算機功能分析

---
*Feature research for: 肥料電商 + 精準農學平台*
*Researched: 2026-03-26*
