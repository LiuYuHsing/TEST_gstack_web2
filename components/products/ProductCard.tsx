import { Leaf, Sprout, AlertCircle, Check, Plus, MoreHorizontal } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { useState } from 'react'
import WeatherGuard from '@/components/weather/WeatherGuard'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'
import { motion } from 'framer-motion'

interface ProductCardProps {
  product: any
  viewMode: 'grid' | 'list'
}

export default function ProductCard({ product, viewMode }: ProductCardProps) {
  const isGrid = viewMode === 'grid'
  const addItem = useCartStore((state) => state.addItem)
  const [added, setAdded] = useState(false)
  const [isWeatherRecommended, setIsWeatherRecommended] = useState(false)

  const handleRiskAssessment = (risk: any) => {
    // If it's a "救急液肥" (Emergency Liquid Fertilizer) and weather is rainy/high risk
    if ((risk.level === 'high' || risk.level === 'medium') && product.category === '救急液肥') {
      setIsWeatherRecommended(true)
    } else {
      setIsWeatherRecommended(false)
    }
  }

  const handleAddToCart = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <LiquidGlassCard 
      className={`
        group overflow-hidden border-white/10 hover:border-cta/30 transition-all duration-700
        ${isGrid ? 'flex flex-col p-0' : 'flex flex-row items-center gap-8 p-6'}
        ${isWeatherRecommended ? 'ring-2 ring-cta/50 bg-cta/[0.03] animate-pulse-subtle' : ''}
      `}
    >
      {/* Image Container */}
      <div className={`
        relative overflow-hidden bg-primary/5
        ${isGrid ? 'aspect-[4/5] w-full' : 'w-56 h-56 rounded-3xl flex-shrink-0'}
      `}>
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-cta/20">
            <Leaf className="w-16 h-16" />
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-blur-[2px]">
           <button 
             onClick={handleAddToCart}
             className="bg-white text-primary px-6 py-3 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] transform translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-100 shadow-2xl"
           >
             立即收藏 · QUICK ADD
           </button>
        </div>

        {/* Dynamic Tags Overlay (Grid only) */}
        {isGrid && (
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {product.category && (
              <span className="bg-primary/80 backdrop-blur-md text-cta text-[8px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.2em] border border-cta/20">
                {product.category}
              </span>
            )}
            {isWeatherRecommended && (
              <span className="bg-cta text-white text-[8px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-cta/20 border border-white/20">
                雨後首選 · WEATHER REC
              </span>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`flex-1 flex flex-col ${isGrid ? 'p-8' : ''}`}>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-2xl font-serif font-bold text-primary group-hover:text-cta transition-colors duration-500 italic">
              {product.name}
            </h3>
            <button className="text-secondary/40 hover:text-cta transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          
          <p className="text-xs text-secondary/60 font-light leading-relaxed line-clamp-2 mb-6 font-sans">
            {product.description || 'A meticulously curated agronomic essential, engineered for the most discerning cultivators. Part of our signature heritage collection.'}
          </p>

          {/* Metadata Badges */}
          <div className="flex flex-wrap gap-3 mb-6">
            <WeatherGuard 
              compact 
              location="南投縣" 
              onRiskAssessment={handleRiskAssessment}
            />
            <div className="flex items-center gap-2 text-[9px] font-bold bg-white/5 text-secondary/60 px-3 py-1.5 rounded-full border border-white/10">
              <Sprout className="w-3 h-3 text-cta" />
              生長核心優化 · VEGETATIVE
            </div>
            {product.stock <= 5 && (
              <div className="flex items-center gap-2 text-[9px] font-bold bg-cta/5 text-cta px-3 py-1.5 rounded-full border border-cta/20 animate-pulse">
                <AlertCircle className="w-3 h-3" />
                限量典藏 · LIMITED
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
          <div>
            <span className="text-[10px] text-secondary/40 font-bold uppercase tracking-[0.2em] block mb-1">典藏價值 ARCHIVAL VALUE</span>
            <span className="text-2xl font-serif font-bold text-primary tracking-tight">NT$ {product.price}</span>
          </div>
          <button 
            onClick={handleAddToCart}
            disabled={added}
            className={`
              w-12 h-12 rounded-full transition-all duration-700 active:scale-90 shadow-2xl flex items-center justify-center group/btn
              ${added ? 'bg-cta text-white scale-110' : 'bg-primary hover:bg-cta text-white'}
            `}
          >
            {added ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5 transition-transform group-hover/btn:rotate-90" />}
          </button>
        </div>
      </div>
    </LiquidGlassCard>
  )
}
