'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sprout, 
  ChevronRight, 
  ChevronLeft, 
  Calculator, 
  Droplet, 
  Map, 
  ArrowRight,
  CheckCircle2,
  ShoppingCart,
  Plus
} from 'lucide-react'
import { 
  CROP_DATA, 
  AREA_UNITS, 
  calculateNutrientDemand, 
  matchProducts 
} from '@/lib/agronomy-utils'
import { useCartStore } from '@/lib/cart-store'
import WeatherGuard from '@/components/weather/WeatherGuard'
import { FertilizationRisk } from '@/lib/weather-service'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

interface CalculatorProps {
  initialProducts?: any[]
}

export default function AgronomyCalculator({ initialProducts = [] }: CalculatorProps) {
  const [step, setStep] = useState(1)
  const [crop, setCrop] = useState('')
  const [stage, setStage] = useState('')
  const [area, setArea] = useState<number>(100)
  const [unit, setUnit] = useState<keyof typeof AREA_UNITS>('PING')
  const [results, setResults] = useState<any>(null)
  const [recommendations, setRecommendations] = useState<any[]>([])
  
  const addItem = useCartStore((state) => state.addItem)

  const handleNext = () => setStep(s => s + 1)
  const handleBack = () => setStep(s => s - 1)

  useEffect(() => {
    if (step === 4 && crop && stage) {
      const demand = calculateNutrientDemand(crop, stage, area, unit)
      setResults(demand)
      if (demand) {
        setRecommendations(matchProducts(demand, initialProducts || []))
      }
    }
  }, [step, crop, stage, area, unit, initialProducts])

  const steps = [
    { title: '精選作物', icon: Sprout },
    { title: '生命週期', icon: Calculator },
    { title: '大地面積', icon: Map },
    { title: '獲得處方', icon: CheckCircle2 },
  ]

  return (
    <LiquidGlassCard className="p-0 overflow-hidden max-w-5xl mx-auto border-white/20 shadow-2xl">
      <div className="flex flex-col lg:flex-row h-full">
        {/* Sidebar / Progress */}
        <div className="bg-primary lg:w-72 p-10 text-white relative flex flex-col font-sans">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-3 text-cta">
              <Sprout className="w-7 h-7" />
              <span className="font-serif font-bold tracking-tight text-2xl italic">Azure 專業植保</span>
            </div>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">分子級農學計算引擎</p>
          </div>

          <div className="space-y-8 flex-1">
            {steps.map((s, i) => (
              <div key={i} className={`flex items-center gap-5 transition-all duration-700 ${step > i ? 'opacity-100 translate-x-2' : 'opacity-20'}`}>
                <div className={`w-9 h-9 rounded-full border border-white/20 flex items-center justify-center font-serif text-sm ${step > i ? 'bg-cta border-cta shadow-lg shadow-cta/30' : ''}`}>
                  {step > i + 1 ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                </div>
                <span className={`text-sm font-bold uppercase tracking-widest ${step === i + 1 ? 'text-cta' : 'text-white'}`}>{s.title}</span>
              </div>
            ))}
          </div>

          <div className="hidden lg:block absolute bottom-10 left-10">
            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full flex items-center gap-3 backdrop-blur-md">
              <div className="w-1.5 h-1.5 bg-cta rounded-full animate-pulse shadow-[0_0_8px_rgba(202,138,4,0.8)]" />
              <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest">Engine Active</span>
            </div>
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-1 p-10 lg:p-16 min-h-[550px] flex flex-col bg-white/5">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <span className="text-cta text-xs font-bold uppercase tracking-[0.3em]">初步諮詢 · INITIAL INQUIRY</span>
                  <h2 className="text-4xl font-serif font-bold text-primary leading-tight">請問您目前的<span className="italic text-cta">主作物</span>是？</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[
                    { id: 'tea', label: '高山精品茶', icon: '🍵', desc: '頂級高山茶系列' },
                    { id: 'citrus', label: '黃金柑橘', icon: '🍊', desc: '優質柑橘品種' },
                    { id: 'leafy_greens', label: '極上葉菜', icon: '🥬', desc: '精選時令葉菜' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setCrop(item.id); handleNext(); }}
                      className={`
                        p-8 rounded-3xl border border-white/10 text-left transition-all group relative overflow-hidden bg-white/5 hover:bg-white/10
                        ${crop === item.id ? 'border-cta/50 bg-cta/5 shadow-xl shadow-cta/5' : 'hover:border-cta/30'}
                      `}
                    >
                      <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110">{item.icon}</div>
                      <div className="font-serif font-bold text-primary text-xl mb-1">{item.label}</div>
                      <div className="text-[10px] text-secondary/40 uppercase tracking-widest group-hover:text-cta transition-colors font-bold">{item.desc}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <button onClick={handleBack} className="flex items-center gap-2 text-secondary/60 hover:text-cta transition-all text-[10px] font-bold uppercase tracking-widest group">
                  <ChevronLeft className="w-3 h-3 transition-transform group-hover:-translate-x-1" /> 返回選擇
                </button>
                <div className="space-y-2">
                  <span className="text-cta text-xs font-bold uppercase tracking-[0.3em]">生長階段 · DEVELOPMENT PHASE</span>
                  <h2 className="text-4xl font-serif font-bold text-primary leading-tight">目前作物處於什麼<span className="italic text-cta">生命契機</span>？</h2>
                </div>
                <div className="grid gap-5">
                  {Object.entries(CROP_DATA[crop] || {}).map(([id, info]) => (
                    <button
                      key={id}
                      onClick={() => { setStage(id); handleNext(); }}
                      className={`
                        p-8 rounded-3xl border border-white/10 text-left transition-all flex items-center justify-between group bg-white/5 hover:bg-white/10
                        ${stage === id ? 'border-cta/50 bg-cta/5 shadow-xl shadow-cta/5' : 'hover:border-cta/30'}
                      `}
                    >
                      <div>
                        <div className="font-serif font-bold text-primary text-2xl mb-2">{id === 'growth' ? '生長期' : id === 'production' ? '產量期' : id === 'dormant' ? '休眠期' : id === 'flowering' ? '開花期' : id === 'fruit_expansion' ? '膨大期' : id === 'post_harvest' ? '採收後' : '一般期'}</div>
                        <div className="text-sm text-secondary font-light max-w-md">{info.description}</div>
                      </div>
                      <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cta/50 group-hover:bg-cta/5 transition-all">
                        <ArrowRight className="w-5 h-5 text-cta group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10"
              >
                <button onClick={handleBack} className="flex items-center gap-2 text-secondary/60 hover:text-primary transition-all text-[10px] font-bold uppercase tracking-widest group">
                  <ChevronLeft className="w-3 h-3 transition-transform group-hover:-translate-x-1" /> 返回階段
                </button>
                <div className="space-y-2">
                  <span className="text-cta text-xs font-bold uppercase tracking-[0.3em]">空間評估 · SPATIAL ASSESSMENT</span>
                  <h2 className="text-4xl font-serif font-bold text-primary leading-tight">輸入您的<span className="italic text-cta underline decoration-cta/20 underline-offset-8">耕作面積</span></h2>
                </div>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="flex-1 relative">
                      <input 
                        type="number" 
                        value={area}
                        onChange={(e) => setArea(Number(e.target.value))}
                        className="w-full text-6xl font-serif font-bold bg-transparent border-b-2 border-white/10 py-6 focus:border-cta outline-none transition-all text-primary placeholder:text-primary/10"
                      />
                      <div className="absolute right-0 bottom-8 text-secondary/40 font-bold uppercase tracking-widest text-[10px]">數值輸入 VALUE INPUT</div>
                    </div>
                    <select 
                      value={unit}
                      onChange={(e) => setUnit(e.target.value as any)}
                      className="bg-primary text-white p-7 rounded-3xl font-bold appearance-none px-10 cursor-pointer shadow-xl shadow-primary/20 border border-white/10 focus:ring-2 focus:ring-cta/50 transition-all uppercase tracking-[0.2em] text-xs"
                    >
                      <option value="PING">坪 (Ping)</option>
                      <option value="公頃">公頃 (Hectare)</option>
                      <option value="FEN">分 (Fen)</option>
                    </select>
                  </div>

                  <div className="text-xs text-secondary/60 flex items-center gap-3 font-medium uppercase tracking-[0.1em]">
                    <div className="w-8 h-[1px] bg-white/10" />
                    約等於 {Math.round(area * AREA_UNITS[unit] * 0.3025)} 平方公尺
                  </div>
                </div>

                <button 
                  onClick={handleNext}
                  className="w-full bg-primary hover:bg-cta text-white font-bold py-6 rounded-full shadow-2xl shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 uppercase tracking-[0.3em] text-xs cursor-pointer group"
                >
                  生成植保處方箋
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}

            {step === 4 && results && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-10"
              >
                <div className="relative p-10 rounded-[2.5rem] bg-gradient-to-br from-primary to-stone-900 text-white overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Calculator className="w-48 h-48" />
                  </div>
                  <div className="relative z-10 space-y-8">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-serif font-bold italic flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-cta/20 flex items-center justify-center border border-cta/30">
                          <CheckCircle2 className="w-6 h-6 text-cta" />
                        </div>
                        頂級營養配方處方箋
                      </h3>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">參照 TARI 標準規範 v2.1</span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-6">
                      {[
                        { label: 'Nitrogen (N)', val: results.n, color: 'text-cta' },
                        { label: 'Phosphorus (P)', val: results.p, color: 'text-orange-400' },
                        { label: 'Potassium (K)', val: results.k, color: 'text-blue-400' }
                      ].map((n, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl group hover:bg-white/10 transition-all">
                          <div className={`text-[10px] uppercase tracking-widest font-bold mb-2 transition-colors group-hover:${n.color}`}>{n.label === 'Nitrogen (N)' ? '氮肥 (N)' : n.label === 'Phosphorus (P)' ? '磷肥 (P)' : '鉀肥 (K)'}</div>
                          <div className="text-4xl font-serif font-bold tracking-tight">{n.val} <span className="text-sm font-light opacity-40 ml-1 italic font-sans">公斤</span></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-10">
                  <WeatherGuard onRiskAssessment={(risk: FertilizationRisk) => console.log('Current Risk:', risk)} />

                  <div className="space-y-6">
                    <div className="flex items-end justify-between px-1">
                      <div className="space-y-1">
                        <span className="text-cta text-[10px] font-bold uppercase tracking-[0.3em]">專家選品 · CURATION</span>
                        <h4 className="font-serif font-bold text-2xl text-primary italic">契合典藏系列</h4>
                      </div>
                      <p className="text-[10px] text-secondary/40 font-bold uppercase tracking-widest">由 AI 演算法精選</p>
                    </div>

                    <div className="grid gap-4">
                      {recommendations.length > 0 ? (
                        recommendations.map((prod, i) => (
                          <div key={i} className="group relative bg-white/5 rounded-[2rem] border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-500">
                            <div className="flex items-center justify-between p-6">
                              <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-white/5 rounded-2xl border border-white/10 p-0.5 overflow-hidden group-hover:border-cta/30 transition-all">
                                  {prod.image_url ? (
                                    <img src={prod.image_url} alt={prod.name} className="w-full h-full object-cover rounded-[0.8rem]" />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center text-2xl bg-primary/5">🧪</div>
                                  )}
                                </div>
                                <div className="space-y-1">
                                  <div className="font-serif font-bold text-primary text-xl">{prod.name}</div>
                                  <div className="flex items-center gap-3">
                                    <div className="text-[9px] text-cta font-bold uppercase tracking-widest bg-cta/10 px-2 py-0.5 rounded-full border border-cta/20">{prod.category}</div>
                                    <div className="text-[9px] text-secondary/40 font-bold uppercase tracking-widest italic">
                                      Match Precision: {prod.matchScore}%
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-8">
                                <div className="text-right">
                                  <div className="text-lg font-serif font-bold text-primary tracking-tight">NT$ {prod.price} <span className="text-[10px] font-sans font-light opacity-40">/ 每單位</span></div>
                                  <div className="text-[9px] text-secondary font-medium uppercase tracking-[0.2em] mt-1">
                                    比例: {prod.tags?.npk?.join('-') || 'N/A'}
                                  </div>
                                </div>
                                <button 
                                  onClick={() => addItem(prod)}
                                  className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-xl shadow-primary/20 hover:bg-cta hover:shadow-cta/20 transition-all active:scale-90 cursor-pointer group/btn"
                                >
                                  <Plus className="w-5 h-5 transition-transform group-hover/btn:rotate-90" />
                                </button>
                              </div>
                            </div>
                            {i === 0 && prod.matchScore > 80 && (
                              <div className="px-6 py-3 bg-cta/5 border-t border-white/5 flex items-center justify-between">
                                 <div className="flex items-center gap-4 flex-1 max-w-xs">
                                    <span className="text-[8px] font-black uppercase text-secondary/40">Molecular Map</span>
                                    <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden flex">
                                       <div className="h-full bg-cta" style={{ width: `${prod.tags?.npk?.[0] || 0}%` }} />
                                       <div className="h-full bg-orange-400" style={{ width: `${prod.tags?.npk?.[1] || 0}%` }} />
                                       <div className="h-full bg-blue-500" style={{ width: `${prod.tags?.npk?.[2] || 0}%` }} />
                                    </div>
                                 </div>
                                 <span className="text-[9px] font-bold text-cta uppercase tracking-[0.2em] italic">Optimum Molecular Alignment</span>
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <p className="text-secondary/40 text-xs italic text-center py-8 font-light tracking-widest">No perfect alignment found in current archives. Consult our Agronomy Council.</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* ROI Insight */}
                <div className="bg-white/5 rounded-[2.5rem] p-10 border border-white/10 relative overflow-hidden group hover:bg-white/10 transition-all duration-700">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-cta/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px] group-hover:bg-cta/10 transition-all duration-700" />
                  <div className="flex items-start gap-8 relative z-10">
                    <div className="bg-primary/5 p-5 rounded-[1.5rem] border border-white/10 shadow-lg backdrop-blur-md group-hover:border-cta/20 transition-all">
                      <Droplet className="w-8 h-8 text-cta animate-pulse" />
                    </div>
                    <div className="flex-1 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="text-cta text-[10px] font-bold flex items-center gap-2 uppercase tracking-[0.3em]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> 經濟效益分析 (ROI)
                        </div>
                        <span className="text-[9px] text-secondary/40 uppercase tracking-widest font-bold">預期影響力</span>
                      </div>
                      <div className="space-y-6">
                        <p className="text-xl text-primary font-serif font-medium leading-relaxed italic">
                          執行此處方預計可減少養分流失約 <span className="text-cta text-3xl font-bold not-italic">15-22%</span>，極致優化您的地塊生態帳目。
                        </p>
                        <div className="grid grid-cols-2 gap-6 pt-2">
                          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm group-hover:border-white/20 transition-all">
                            <div className="text-[10px] text-secondary/40 font-bold uppercase tracking-widest mb-2">產量極致化</div>
                            <div className="text-cta text-2xl font-serif font-bold">+12.5% <span className="text-[10px] font-sans font-light opacity-40 italic">預估</span></div>
                          </div>
                          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm group-hover:border-white/20 transition-all">
                            <div className="text-[10px] text-secondary/40 font-bold uppercase tracking-widest mb-2">處方省肥預算</div>
                            <div className="text-cta text-2xl font-serif font-bold">NT$ {Math.round(area * 0.8)} <span className="text-[10px] font-sans font-light opacity-40 italic">每週期</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-6">
                  <button 
                    onClick={() => setStep(1)}
                    className="flex-1 bg-transparent border border-white/10 text-secondary hover:text-primary hover:border-primary px-8 py-5 rounded-full font-bold transition-all uppercase tracking-[0.2em] text-[10px] cursor-pointer"
                  >
                    重新計算
                  </button>
                  <button className="flex-1 bg-primary hover:bg-cta text-white px-8 py-5 rounded-full font-bold transition-all shadow-2xl shadow-primary/20 flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-[10px] cursor-pointer group">
                    獲取官方文件
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </LiquidGlassCard>
  )
}
