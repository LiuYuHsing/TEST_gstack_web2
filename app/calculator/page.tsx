import { createClient } from '@/lib/supabase/server'
import AgronomyCalculator from '@/components/calculator/AgronomyCalculator'
import Link from 'next/link'
import { ChevronLeft, Info } from 'lucide-react'
import AnimatedBackground from '@/components/luxury/AnimatedBackground'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

export const metadata = {
  title: 'Precision Engine | Azure Aura Lux',
  description: 'AI-driven molecular nutrient prescriptions.',
}

export default async function CalculatorPage() {
  const supabase = await createClient()
  const { data: products } = await supabase.from('products').select('*')

  return (
    <div className="min-h-screen relative py-12 px-4 font-sans text-primary">
      <AnimatedBackground />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 text-secondary hover:text-cta transition-colors text-xs font-bold uppercase tracking-widest cursor-pointer group">
              <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              返回聖殿
            </Link>
            <h1 className="text-5xl font-serif font-bold text-primary tracking-tight">精準施肥<span className="italic text-cta underline decoration-cta/20 underline-offset-8">計算機</span></h1>
            <p className="text-secondary font-light text-lg">輸入作物資訊，由 <span className="font-medium text-primary">AI 農學引擎</span> 為您推算最佳養分需求量</p>
          </div>
          
          <div className="bg-cta/5 border border-cta/10 p-6 rounded-3xl flex items-start gap-4 max-w-md backdrop-blur-sm">
            <Info className="w-6 h-6 text-cta shrink-0 mt-0.5" />
            <p className="text-xs text-secondary leading-relaxed font-light">
              <strong className="text-primary font-bold uppercase tracking-tighter">農學提示：</strong> 本系統計算結果參考自農業試驗所 (TARI) 標準。施肥時請考量當前土壤 EC 值與即時氣象狀況進行微調。
            </p>
          </div>
        </div>

        {/* Main Calculator */}
        <AgronomyCalculator initialProducts={products || []} />

        {/* Footer Disclaimer */}
        <div className="mt-16 text-center">
            <p className="text-secondary/40 text-[10px] uppercase tracking-widest font-medium">
                © 2026 Azure Aura Lux | A Precision Agronomy Collective
            </p>
        </div>
      </div>
    </div>
  )
}
