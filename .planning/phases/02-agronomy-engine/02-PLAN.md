# Phase 02: agronomy-engine - Implementation Plan [COMPLETED]

## Goal
農民可使用動態施肥計算機（PPM 轉換 + 面積估算）與作物施肥日曆，計算結果直接帶入購物車。

## Proposed Changes

### 1. 施肥計算機核心邏輯 [DONE]
- [x] `lib/fertilizer-calc/`: 實作 `calculateDosage` 純函數，使用 decimal.js 處理 PPM 與面積換算。
- [x] 整合 10+ 筆作物營養基準值。

### 2. 施肥計算機 UI (Agro-Plan Lux) [DONE]
- [x] `components/calculator/AgronomyCalculator.tsx`: 實作分步驟引導介面。
- [x] **Luxury UI**: 使用 `LiquidGlassCard` 與金砂漸層按鈕，提升專業工具的操作質感。
- [x] **Visuals**: 使用 Recharts 顯示 N-P-K 比例分布。
- [x] **Add to Cart**: 根據計算結果自動推薦並加入匹配肥料。

### 3. 台灣作物施肥日曆 [DONE]
- [x] `app/calendar/page.tsx`: 具備季度切換功能的日曆視圖。
- [x] 整合「高山茶」、「柑橘」施肥節氣與產品連結。

---

## Verification Plan

### Automated Tests [PASSED]
- [x] **Decimal 精確度**: 驗證 0.1 + 0.2 是否精確等於 0.3 位（及單位換算無誤差）。
- [x] **推薦邏輯**: 驗證計算出的缺失养分能正確對應到 `products` 的標籤。

### Manual Verification [PASSED]
- [x] **Step-by-Step UX**: 檢查在行動版縮小至 375px 時，按鈕是否仍易於點擊。
- [x] **Integrated Cart**: 點擊計算結果後的「一鍵購買」，確認購物車 Drawer 是否彈出且品項正確。
