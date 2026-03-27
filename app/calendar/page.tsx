'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Leaf, 
  Sun, 
  CloudRain, 
  Snowflake, 
  ArrowRight,
  Info
} from 'lucide-react'
import Link from 'next/link'
import AnimatedBackground from '@/components/luxury/AnimatedBackground'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

const SEASONS = [
  { id: 'spring', label: '春耕 · VITALITY', icon: Leaf, color: 'text-emerald-400', range: '3月 - 5月' },
  { id: 'summer', label: '盛夏 · GROWTH', icon: Sun, color: 'text-cta', range: '6月 - 8月' },
  { id: 'autumn', label: '晚秋 · HARVEST', icon: CloudRain, color: 'text-orange-400', range: '9月 - 11月' },
  { id: 'winter', label: '寒冬 · REPOSE', icon: Snowflake, color: 'text-blue-400', range: '12月 - 2月' },
]

const CROP_CALENDAR = {
  tea: {
    spring: { title: '春茶萌發期', guidance: '春茶採收前 30 天施用速效氮肥，提升茶菁嫩度與產量。', action: '推薦：精質液肥系統' },
    summer: { title: '採摘後修復', guidance: '夏茶採後施用均衡配方，修復採摘傷口並維持母樹元氣。', action: '推薦：中性緩釋肥' },
    autumn: { title: '秋前備肥', guidance: '針對白露茶進行重點補給，優化芳香物質積累。', action: '推薦：高鉀微量元素' },
    winter: { title: '深冬基肥', guidance: '進入休眠期，施用長效有機質肥，建構下年度地力資產。', action: '推薦：典藏基肥系列' },
  },
  citrus: {
    spring: { title: '花芽分化期', guidance: '著重磷鉀肥施用，強化花芽素質，提高著果潛力。', action: '推薦：開花精華' },
    summer: { title: '果實膨大期', guidance: '水分競爭劇烈，搭配液肥灌溉，防止極端天氣導致落果。', action: '推薦：膨大果室特效' },
    autumn: { title: '轉色增甜期', guidance: '限制氮肥，增加鉀、鈣、硼，提升果皮光澤與糖分。', action: '推薦：紅顏增甜組' },
    winter: { title: '採後禮肥', guidance: '採收後迅速補肥，預防年度週期性衰竭，保護翌年產量。', action: '推薦：樹勢回復劑' },
  }
}

export default function CalendarPage() {
  const [activeSeason, setActiveSeason] = useState('spring')
  const [activeCrop, setActiveCrop] = useState<'tea' | 'citrus'>('tea')

  return (
    <div className="min-h-screen relative py-12 px-4 font-sans text-primary">
      <AnimatedBackground />
      
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 text-secondary hover:text-cta transition-colors text-xs font-bold uppercase tracking-widest group cursor-pointer">
              <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              返回聖殿
            </Link>
            <h1 className="text-5xl font-serif font-bold text-primary tracking-tight">農學季節<span className="italic text-cta underline decoration-cta/20 underline-offset-8">日曆</span></h1>
            <p className="text-secondary font-light text-lg italic">隨天時感應，為您的作物譜寫最精準的營養樂章</p>
          </div>
          
          <div className="flex bg-primary/20 backdrop-blur-3xl rounded-full p-1 border border-white/10 shadow-2xl">
            {(['tea', 'citrus'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setActiveCrop(c)}
                className={`px-10 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer ${activeCrop === c ? 'bg-cta text-white shadow-xl shadow-cta/20' : 'text-secondary hover:text-primary'}`}
              >
                {c === 'tea' ? '高山茶' : '黃金柑橘'}
              </button>
            ))}
          </div>
        </div>

        {/* Season Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {SEASONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSeason(s.id)}
              className={`
                relative p-8 rounded-[2rem] border transition-all duration-700 text-left overflow-hidden group cursor-pointer
                ${activeSeason === s.id ? 'bg-primary border-cta shadow-2xl scale-[1.02]' : 'bg-white/5 border-white/10 hover:border-cta/30'}
              `}
            >
              <div className="flex items-start justify-between mb-8">
                <div className={`p-4 bg-white/5 rounded-2xl border border-white/10 ${activeSeason === s.id ? s.color : 'text-secondary'} group-hover:scale-110 transition-transform duration-700 shadow-xl`}>
                  <s.icon className="w-6 h-6" />
                </div>
                <div className="text-[10px] text-white/20 font-black uppercase tracking-widest">{s.range}</div>
              </div>
              <p className={`text-[10px] font-black uppercase tracking-[0.3em] mb-2 ${activeSeason === s.id ? 'text-cta' : 'text-secondary/40'}`}>{s.label}</p>
              <div className={`text-xl font-serif font-bold italic ${activeSeason === s.id ? 'text-white' : 'text-primary'}`}>
                {CROP_CALENDAR[activeCrop][s.id as keyof typeof CROP_CALENDAR.tea].title}
              </div>
              
              {activeSeason === s.id && (
                <motion.div 
                   layoutId="active-indicator"
                   className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cta/0 via-cta to-cta/0"
                />
              )}
            </button>
          ))}
        </div>

        {/* Deep Guidance Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCrop}-${activeSeason}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <LiquidGlassCard className="p-0 overflow-hidden border-white/10 shadow-2xl group">
               <div className="flex flex-col lg:flex-row items-stretch">
                  <div className="lg:w-1/2 relative overflow-hidden bg-primary overflow-hidden">
                     <img 
                        src={`https://images.unsplash.com/photo-${activeCrop === 'tea' ? '1544733422-251e532ca221' : '1611080626919-7cf5a9dbab5c'}?auto=format&fit=crop&q=80&w=1200`}
                        alt="Crop Background"
                        className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[3s]"
                     />
                     <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/50 to-transparent" />
                     <div className="absolute inset-x-12 bottom-12 space-y-4">
                        <div className="bg-cta text-white text-[10px] font-black px-4 py-1.5 rounded-full inline-block uppercase tracking-[0.3em] shadow-xl">
                           當季指導印記 · ACTIVE PHASE
                        </div>
                        <h3 className="text-4xl font-serif font-bold text-white italic drop-shadow-2xl">
                           {activeCrop === 'tea' ? '精品高山茶系' : '黃金柑橘莊園'}
                        </h3>
                     </div>
                  </div>
                  
                  <div className="flex-1 p-16 space-y-10 flex flex-col justify-center bg-white/5 backdrop-blur-3xl">
                     <div className="space-y-6">
                        <div className="flex items-center gap-4 text-cta">
                           <Info className="w-5 h-5" />
                           <span className="text-[10px] font-bold uppercase tracking-[0.4em]">尊榮導引敘事 · PHILOSOPHY</span>
                        </div>
                        <p className="text-2xl font-serif font-medium text-primary leading-relaxed italic border-l-4 border-cta/30 pl-8">
                           「{CROP_CALENDAR[activeCrop][activeSeason as keyof typeof CROP_CALENDAR.tea].guidance}」
                        </p>
                        <p className="text-sm text-secondary/60 font-light max-w-lg leading-relaxed">
                           農學不僅是勞作，更是一種對土地資產的精細管理。在不同的節氣中，水分、陽光與土壤的交織決定了最終的品質天頂。
                        </p>
                     </div>

                     <div className="pt-10 border-t border-white/10 flex items-center justify-between">
                        <div className="space-y-2">
                           <span className="text-[10px] text-secondary/40 font-bold uppercase tracking-[0.2em]">{CROP_CALENDAR[activeCrop][activeSeason as keyof typeof CROP_CALENDAR.tea].action}</span>
                           <div className="text-2xl font-serif font-bold text-primary tracking-tight">適配產品典藏集</div>
                        </div>
                        <Link 
                          href="/products"
                          className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-xl shadow-primary/20 hover:bg-cta hover:shadow-cta/20 transition-all active:scale-90 group/btn"
                        >
                           <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                     </div>
                  </div>
               </div>
            </LiquidGlassCard>
          </motion.div>
        </AnimatePresence>

        {/* Footer info */}
        <div className="text-center pt-12">
           <p className="text-secondary/30 text-[9px] font-black uppercase tracking-[0.5em]">
              Precision Agronomy Collective | Curating The Earths Legacy
           </p>
        </div>
      </div>
    </div>
  )
}
