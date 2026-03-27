import Link from 'next/link'
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, LogOut, ChevronRight, Leaf } from 'lucide-react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AnimatedBackground from '@/components/luxury/AnimatedBackground'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Strict check for admin role
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user?.id)
    .single()

  if (profile?.role !== 'admin') {
    redirect('/')
  }

  return (
    <div className="min-h-screen relative flex font-sans overflow-hidden">
      <AnimatedBackground />

      {/* Sidebar */}
      <aside className="w-80 bg-primary/20 backdrop-blur-3xl border-r border-white/10 relative z-20 flex flex-col shadow-2xl">
        <div className="p-10 mb-8">
          <Link href="/" className="flex items-center gap-3 group">
            <Leaf className="w-8 h-8 text-cta group-hover:rotate-12 transition-transform duration-500" />
            <h1 className="text-xl font-serif font-bold text-primary tracking-tight italic">
              Azure Aura Admin
            </h1>
          </Link>
          <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-bold mt-2 ml-1">Archive Management</p>
        </div>
        
        <nav className="flex-1 px-6 space-y-4">
          {[
            { href: '/admin', icon: LayoutDashboard, label: '樞紐總覽', sub: 'Core Hub' },
            { href: '/admin/products', icon: Package, label: '商品典藏', sub: 'Archive' },
            { href: '/admin/orders', icon: ShoppingBag, label: '訂單契據', sub: 'Covenants' },
            { href: '/admin/users', icon: Users, label: '成員名冊', sub: 'Guild' },
          ].map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className="flex items-center justify-between p-5 hover:bg-white/5 rounded-[1.5rem] border border-transparent hover:border-white/10 transition-all group"
            >
              <div className="flex items-center gap-4">
                <item.icon className="w-5 h-5 text-secondary group-hover:text-cta transition-colors" />
                <div>
                  <div className="text-sm font-bold text-primary tracking-wide">{item.label}</div>
                  <div className="text-[8px] text-white/20 uppercase tracking-widest font-black mt-0.5">{item.sub}</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-cta transition-all" />
            </Link>
          ))}
        </nav>

        <div className="p-8 border-t border-white/5">
          <Link href="/" className="flex items-center gap-4 p-5 hover:bg-white/5 rounded-2xl transition-all text-secondary hover:text-cta group">
            <LogOut className="w-5 h-5 text-white/20 group-hover:text-cta transition-colors" />
            <span className="text-[10px] font-black uppercase tracking-widest">返回前台 EXIT POINT</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-12 overflow-y-auto relative z-10">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
