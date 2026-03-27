/**
 * Agronomy Utilities for Fertilizer Calculation
 * Based on standard Taiwan Agriculture Research Institute (TARI) guidelines.
 */

export interface NutrientRequirements {
  n: number // Nitrogen (kg per 100坪 or other unit)
  p: number // Phosphorus
  k: number // Potassium
  description: string
}

export const CROP_DATA: Record<string, Record<string, NutrientRequirements>> = {
  tea: {
    growth: { n: 10, p: 3, k: 5, description: '生長初期：促進枝葉茂盛' },
    production: { n: 15, p: 5, k: 10, description: '產量期：提升茶葉品質與厚度' },
    dormant: { n: 5, p: 5, k: 5, description: '休眠期：冬季基肥，維持地力' },
  },
  citrus: {
    flowering: { n: 8, p: 10, k: 6, description: '花芽分化期：著重磷肥提升著果' },
    fruit_expansion: { n: 10, p: 5, k: 15, description: '果實膨大期：高鉀肥增加甜度' },
    post_harvest: { n: 12, p: 4, k: 8, description: '採收後：恢復樹勢用肥' },
  },
  leafy_greens: {
    seedling: { n: 5, p: 3, k: 3, description: '幼苗期：氮肥為主' },
    rapid_growth: { n: 12, p: 4, k: 6, description: '快速生長期：均衡並側重氮肥' },
  }
}

/**
 * Area Conversion Units (Base unit: 坪)
 */
export const AREA_UNITS = {
  PING: 1, // 坪
  HECTARE: 3025, // 公頃 (approx 3025 坪)
  FEN: 293.4, // 分 (approx 293.4 坪)
  SQUARE_METER: 0.3025, // 平方公尺
}

/**
 * Calculate total nutrients needed based on area and crop requirements
 * @param crop 
 * @param stage 
 * @param areaSize 
 * @param unit 
 */
export function calculateNutrientDemand(
  crop: string,
  stage: string,
  areaSize: number,
  unit: keyof typeof AREA_UNITS = 'PING'
) {
  const baseReq = CROP_DATA[crop]?.[stage]
  if (!baseReq) return null

  const multiplier = (areaSize * AREA_UNITS[unit]) / 100 // Scale relative to 100 坪 standard

  return {
    n: Math.round(baseReq.n * multiplier * 10) / 10,
    p: Math.round(baseReq.p * multiplier * 10) / 10,
    k: Math.round(baseReq.k * multiplier * 10) / 10,
    description: baseReq.description,
  }
}

/**
 * Suggest fertilizer products based on N-P-K demand.
 * Calculates a similarity score based on the N-P-K ratio.
 */
export function matchProducts(demand: {n: number, p: number, k: number}, products: any[]) {
  const totalDemand = demand.n + demand.p + demand.k
  if (totalDemand === 0) return []

  const demandRatio = {
    n: demand.n / totalDemand,
    p: demand.p / totalDemand,
    k: demand.k / totalDemand,
  }

  return products.map(p => {
    // Extract N-P-K from tags (expected format: { npk: [20, 5, 10] })
    const npk = p.tags?.npk || [0, 0, 0]
    const totalNPK = npk[0] + npk[1] + npk[2]
    
    let score = 0
    if (totalNPK > 0) {
      const pRatio = {
        n: npk[0] / totalNPK,
        p: npk[1] / totalNPK,
        k: npk[2] / totalNPK,
      }

      // Calculate Euclidean distance between ratios (lower is better, so invert it)
      const distance = Math.sqrt(
        Math.pow(demandRatio.n - pRatio.n, 2) +
        Math.pow(demandRatio.p - pRatio.p, 2) +
        Math.pow(demandRatio.k - pRatio.k, 2)
      )
      
      score = Math.max(0, 100 - (distance * 200)) // Normalize to ~0-100
    }

    // Secondary boost based on category keywords
    if (demand.n > demand.p * 1.5 && p.category?.includes('氮')) score += 10
    if (demand.p > demand.n * 1.5 && p.category?.includes('磷')) score += 10
    if (demand.k > demand.n * 1.5 && p.category?.includes('鉀')) score += 10

    return { ...p, matchScore: Math.round(score) }
  }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3)
}

/**
 * PPM to Grams conversion for liquid fertilizers
 * Grams = (PPM * Volume in Liters) / (Nutrient % * 10)
 */
export function calculateLiquidDosage(targetPPM: number, volumeLiters: number, nutrientPercentage: number) {
  if (nutrientPercentage <= 0) return 0
  return Math.round((targetPPM * volumeLiters) / (nutrientPercentage * 10))
}
