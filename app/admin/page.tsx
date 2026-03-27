import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'
import { Package, ShoppingBag, Users, TrendingUp } from 'lucide-react'

export default function AdminDashboard() {
  const stats = [
    { label: '典藏總數', value: '12', sub: 'Stocks', icon: Package, color: 'text-cta' },
    { label: '成交契據', value: '1,280', sub: 'Sealed', icon: ShoppingBag, color: 'text-blue-400' },
    { label: '活躍成員', value: '450', sub: 'Cultivators', icon: Users, color: 'text-emerald-400' },
    { label: '智能建議', value: 'High', sub: 'Risk Level', icon: TrendingUp, color: 'text-orange-400' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <span className="text-cta text-xs font-bold uppercase tracking-[0.4em]">樞紐總覽 · CORE HUB</span>
        <h2 className="text-4xl font-serif font-bold text-primary italic mt-2">典藏管理儀表板</h2>
        <p className="text-secondary/50 font-light text-sm mt-1">監控您的農學聖殿即時數據與資產流向</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <LiquidGlassCard key={i} className="p-8 border-white/10 hover:border-cta/30 transition-all group">
            <div className="flex items-center justify-between mb-6">
              <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-700 shadow-xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-right">
                <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">{stat.sub}</p>
              </div>
            </div>
            <p className="text-3xl font-serif font-bold text-primary italic mb-1">{stat.value}</p>
            <p className="text-[10px] text-secondary/40 font-bold uppercase tracking-[0.2em]">{stat.label}</p>
          </LiquidGlassCard>
        ))}
      </div>

      <LiquidGlassCard className="p-12 border-white/10 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-8">
           <Package className="w-8 h-8 text-cta/40 animate-pulse" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-primary italic mb-4">歡迎回到管理中樞</h3>
        <p className="max-w-md text-secondary/50 font-light leading-relaxed">
           從左側選單進入商品典藏庫、訂單清單或成員名冊。<br/>
           您現在正以最高權限（Archives Master）進行操作。
        </p>
      </LiquidGlassCard>
    </div>
  )
}
