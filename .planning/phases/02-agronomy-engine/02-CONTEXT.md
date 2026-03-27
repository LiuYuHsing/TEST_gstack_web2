# Phase 02: agronomy-engine - Context

## Objective
提供農民具備專業指導意義的「施肥計算機」與「作物日曆」，並確保計算結果與商品目錄無縫整合。

## Primary Requirements
- **CALC-01~05**: PPM 轉換、面積換算、專業單位（分地/公頃）支持、精確運算（decimal.js）、結果可加入購物車。
- **CAL-01~03**: 台灣主要作物（茶葉、柑橘）施肥指引、日曆驅動、產品推薦整合。

## Technical Stack Integration
- **Frontend**: Framer Motion for step-by-step wizardry, Recharts for nutrient profiling.
- **Logic**: decimal.js for N-P-K nutrient matching accuracy.
- **Data**: Supabase `products` table augmented with nutrient metadata.

## Success Criteria
- [x] 計算結果精確度符合農業專家驗證（無 JS 浮點誤差）。
- [x] 作物日曆提供具體時間點與配對商品。
- [x] 行動端觸控友善（>= 48px target size）。
