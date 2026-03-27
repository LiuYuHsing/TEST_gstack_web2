import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Plus, Edit, Trash2, Tag, Box, DollarSign, Database } from 'lucide-react'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

export default async function AdminProductsPage() {
  const supabase = await createClient()
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-12">
      <div className="flex items-end justify-between px-2">
        <div className="space-y-2">
          <span className="text-cta text-xs font-bold uppercase tracking-[0.4em]">館藏管控 · ARCHIVE CONTROL</span>
          <h2 className="text-4xl font-serif font-bold text-primary italic">商品典藏管理產品</h2>
          <p className="text-secondary/50 font-light text-sm">精確管理您的頂級農學配方與庫存紀錄</p>
        </div>
        <Link 
          href="/admin/products/new"
          className="bg-primary hover:bg-cta text-white px-10 py-4 rounded-full flex items-center gap-3 font-bold transition-all shadow-2xl shadow-primary/20 uppercase tracking-widest text-[10px] group"
        >
          <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
          新增典藏品項
        </Link>
      </div>

      <LiquidGlassCard className="p-0 overflow-hidden border-white/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-10 py-8 text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em]">
                   <div className="flex items-center gap-3"><Box className="w-3.5 h-3.5" /> 商品資訊 ARTIFACT</div>
                </th>
                <th className="px-10 py-8 text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em]">
                   <div className="flex items-center gap-3"><Tag className="w-3.5 h-3.5" /> 分體分類 CATEGORY</div>
                </th>
                <th className="px-10 py-8 text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em]">
                   <div className="flex items-center gap-3"><DollarSign className="w-3.5 h-3.5" /> 典藏價值 VALUE</div>
                </th>
                <th className="px-10 py-8 text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em]">
                   <div className="flex items-center gap-3"><Database className="w-3.5 h-3.5" /> 庫存總量 RESERVES</div>
                </th>
                <th className="px-10 py-8 text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em] text-right">管理操作 ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products?.map((product) => (
                <tr key={product.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <div className="absolute inset-0 bg-cta/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        {product.image_url ? (
                          <img src={product.image_url} alt={product.name} className="w-16 h-16 rounded-2xl object-cover bg-white/5 border border-white/10 relative z-10" />
                        ) : (
                          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 border border-white/10 relative z-10">
                            <Tag className="w-6 h-6" />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-serif font-bold text-primary text-xl italic">{product.name}</div>
                        <div className="text-[10px] font-mono text-white/20 tracking-tighter mt-1 uppercase">ARCHIVE-ID: {product.id.slice(0, 8)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="px-4 py-1.5 bg-white/5 text-cta text-[10px] rounded-full font-black tracking-widest border border-white/10 uppercase">
                      {product.category || '未分類'}
                    </span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="text-xl font-serif font-bold text-primary tracking-tight">NT$ {product.price}</div>
                  </td>
                  <td className="px-10 py-8">
                    <span className={`text-sm font-bold tracking-widest ${product.stock > 10 ? 'text-secondary/60' : 'text-red-400 font-black'}`}>
                      {product.stock} <span className="text-[9px] font-sans opacity-40 ml-1">UNITS</span>
                    </span>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex items-center justify-end gap-4">
                      <Link 
                        href={`/admin/products/${product.id}`}
                        className="w-10 h-10 flex items-center justify-center bg-white/5 text-secondary hover:text-cta hover:bg-white/10 rounded-full border border-white/10 transition-all"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={async () => {
                          if (confirm('確定要從典藏庫中永久刪除此項商品嗎？')) {
                            const { error } = await supabase.from('products').delete().eq('id', product.id)
                            if (error) alert('刪除失敗')
                            else window.location.reload()
                          }
                        }}
                        className="w-10 h-10 flex items-center justify-center bg-white/5 text-secondary hover:text-red-400 hover:bg-red-400/10 rounded-full border border-white/10 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {(!products || products.length === 0) && (
                <tr>
                  <td colSpan={5} className="px-10 py-24 text-center">
                    <div className="space-y-4">
                      <div className="w-20 h-20 bg-white/5 rounded-full mx-auto flex items-center justify-center border border-white/10">
                        <Database className="w-8 h-8 text-white/10" />
                      </div>
                      <p className="text-secondary/40 text-sm font-light italic tracking-widest">目前藏品庫存為空，請開始建立您的農學聖殿。</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </LiquidGlassCard>
    </div>
  )
}
