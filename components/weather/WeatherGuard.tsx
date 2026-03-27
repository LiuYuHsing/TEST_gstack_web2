'use client'

import { useState, useEffect } from 'react'
import { CloudRain, Sun, AlertTriangle, CheckCircle2, Cloud, Thermometer } from 'lucide-react'
import { getForecast, assessFertilizationRisk, type WeatherData, type FertilizationRisk } from '@/lib/weather-service'
import { motion, AnimatePresence } from 'framer-motion'

interface WeatherGuardProps {
  location?: string
  compact?: boolean
  onRiskAssessment?: (risk: FertilizationRisk) => void
}

import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

export default function WeatherGuard({ location = '南投縣', compact = false, onRiskAssessment }: WeatherGuardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [risk, setRisk] = useState<FertilizationRisk | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadWeather() {
      const data = await getForecast(location)
      const assessment = assessFertilizationRisk(data)
      setWeather(data)
      setRisk(assessment)
      setLoading(false)
      if (onRiskAssessment) onRiskAssessment(assessment)
    }
    loadWeather()
  }, [location, onRiskAssessment])

  if (loading) return (
    <div className="animate-pulse flex items-center gap-3 text-secondary/40 text-[10px] py-2 px-5 bg-white/5 border border-white/10 rounded-full uppercase tracking-widest font-bold">
      <Cloud className="w-3.5 h-3.5 animate-bounce" /> 大氣環境評估中 · ASSESSING...
    </div>
  )

  const isHighRisk = risk?.level === 'high'
  const isMediumRisk = risk?.level === 'medium'

  if (compact) {
    return (
      <div className={`
        inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-[9px] font-black tracking-[0.15em] uppercase border transition-all duration-700
        ${isHighRisk ? 'bg-red-500/10 text-red-400 border-red-500/30' : 
          isMediumRisk ? 'bg-cta/10 text-cta border-cta/30' : 
          'bg-cta/5 text-cta/60 border-cta/10'}
      `}>
        {isHighRisk ? <AlertTriangle className="w-3.5 h-3.5" /> : 
         isMediumRisk ? <AlertTriangle className="w-3.5 h-3.5" /> : 
         <CheckCircle2 className="w-3.5 h-3.5" />}
        {risk?.message}
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative"
    >
      <LiquidGlassCard className={`
        p-6 border transition-all duration-700
        ${isHighRisk ? 'border-red-500/30 bg-red-500/[0.02]' : 
          isMediumRisk ? 'border-cta/30 bg-cta/[0.02]' : 
          'border-white/10'}
      `}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 shadow-xl">
              {weather?.rainPoP && weather.rainPoP > 50 ? <CloudRain className="w-6 h-6 text-blue-400" /> : <Sun className="w-6 h-6 text-cta" />}
            </div>
            <div>
              <div className="text-sm font-serif font-bold text-primary italic">{weather?.location || location}</div>
              <div className="text-[9px] text-secondary/40 font-bold uppercase tracking-widest mt-0.5">{weather?.description || '即時同步中 SYNCHRONIZING...'}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end gap-2 text-primary font-serif font-bold text-xl tracking-tight">
              <Thermometer className="w-4 h-4 text-cta/40" />
              {weather?.minTemp}° <span className="text-secondary/20 text-sm font-sans mx-1">/</span> {weather?.maxTemp}°
            </div>
            <div className="text-[9px] font-bold text-cta/60 uppercase tracking-[0.2em] mt-1">
              降雨機率 PRECIPITATION {weather?.rainPoP || 0}%
            </div>
          </div>
        </div>

        <div className={`p-5 rounded-[1.5rem] flex items-start gap-4 border ${isHighRisk ? 'bg-red-500/5 border-red-500/10' : isMediumRisk ? 'bg-cta/5 border-cta/10' : 'bg-white/5 border-white/10'}`}>
          <div className={`mt-0.5 p-1.5 rounded-full shadow-lg ${isHighRisk ? 'bg-red-500 shadow-red-500/20' : isMediumRisk ? 'bg-cta shadow-cta/20' : 'bg-primary shadow-primary/20'}`}>
            <AlertTriangle className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <div className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${isHighRisk ? 'text-red-400' : isMediumRisk ? 'text-cta' : 'text-primary'}`}>
              時序施肥建議 · CHRONOLOGICAL ADVISORY: {risk?.level === 'low' ? '最佳契合 OPTIMUM' : risk?.level === 'medium' ? '微幅偏差 DEVIATION' : '關鍵異動 VARIANCE'}
            </div>
            <p className="text-sm text-secondary leading-relaxed font-light italic font-serif">
              「{risk?.action}」
            </p>
          </div>
        </div>
      </LiquidGlassCard>
    </motion.div>
  )
}
