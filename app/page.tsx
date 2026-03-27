import Link from 'next/link'
import { ChevronRight, Leaf, Calculator, ArrowRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import AnimatedBackground from '@/components/luxury/AnimatedBackground'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen relative text-primary font-sans">
      <AnimatedBackground />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <LiquidGlassCard className="mb-12">
          <div className="relative z-10 py-4">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6 tracking-tight leading-tight">
              {user ? (
                <>歡迎回來, <span className="italic text-cta">專業農友</span></>
              ) : (
                <>歡迎來到 <span className="italic text-cta">Azure Aura Lux</span></>
              )}
            </h2>
            <p className="text-xl text-secondary mb-10 max-w-2xl font-light">
              {user 
                ? '系統已根據您的歷史紀錄與當前節氣，為您量身定制了精準的施肥處方箋。' 
                : '登入後即可取得專屬農地的精準施肥建議。將農業昇華為一門精確的藝術。'
              }
            </p>

            <div className="flex flex-wrap gap-5">
              <Link href="/products" className="bg-primary hover:bg-cta text-white px-10 py-4 rounded-full font-bold transition-all shadow-xl shadow-primary/10 active:scale-95 flex items-center gap-2 uppercase tracking-widest text-xs cursor-pointer">
                瀏覽精品目錄
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link href="/calculator" className="bg-white/20 backdrop-blur-md border border-white/30 text-primary hover:bg-white/40 px-10 py-4 rounded-full font-bold transition-all flex items-center gap-2 shadow-lg cursor-pointer uppercase tracking-widest text-xs">
                精準施肥計算
                <Calculator className="w-4 h-4" />
              </Link>
              
              {user && (
                <Link href="/admin/products" className="bg-transparent border border-primary/20 hover:border-cta hover:text-cta text-primary px-10 py-4 rounded-full font-bold transition-all flex items-center gap-2 uppercase tracking-widest text-xs cursor-pointer">
                  管理聖殿
                </Link>
              )}
            </div>
          </div>
        </LiquidGlassCard>

        {/* Feature Highlights */}
        <section className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { id: '01', title: '精準農學', desc: '基於作物類型與生長週期的科學化管理，追求極致效能。', icon: 'bg-cta/10 text-cta', color: 'border-cta/20' },
              { id: '02', title: '尊榮體驗', desc: 'LINE 快速登入與極簡支付流程，為您節省寶貴的時間。', icon: 'bg-primary/5 text-primary', color: 'border-white/10' },
              { id: '03', title: '智慧護航', desc: '監控肥料拮抗風險，確保您的每一寸土地都獲得最純粹的養分。', icon: 'bg-cta/5 text-cta', color: 'border-cta/10' }
            ].map((feature, i) => (
              <div key={i} className={`p-8 bg-white/5 backdrop-blur-lg rounded-3xl border ${feature.color} transition-all hover:scale-105 duration-300`}>
                <div className={`w-14 h-14 ${feature.icon} rounded-2xl flex items-center justify-center mb-6 font-serif text-xl font-bold`}>{feature.id}</div>
                <h3 className="font-serif font-bold text-2xl text-primary mb-3">{feature.title}</h3>
                <p className="text-secondary font-light leading-relaxed">{feature.desc}</p>
              </div>
            ))}
        </section>

        {/* Catalog Teaser */}
        <section className="py-12">
          <div className="flex items-end justify-between mb-12">
            <div className="space-y-2">
              <h3 className="text-4xl font-serif font-bold text-primary">頂級典藏系列 Signature Collection</h3>
              <p className="text-secondary font-light italic">精選全球頂尖農學配方</p>
            </div>
            <Link href="/products" className="text-cta font-bold tracking-widest uppercase text-xs hover:underline flex items-center gap-2 group transition-all cursor-pointer">
              查看全部 
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(i => (
              <LiquidGlassCard key={i} className="group p-0 overflow-hidden">
                <div className="aspect-square bg-white/5 rounded-t-2xl mb-4 overflow-hidden relative border-b border-white/10">
                   <Leaf className="w-16 h-16 absolute inset-0 m-auto text-primary/10 group-hover:text-cta/20 group-hover:scale-125 transition-all duration-700" />
                </div>
                <div className="px-6 pb-8 space-y-3">
                  <div className="h-5 bg-primary/5 rounded-full w-3/4"></div>
                  <div className="h-4 bg-cta/5 rounded-full w-1/2"></div>
                </div>
              </LiquidGlassCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
