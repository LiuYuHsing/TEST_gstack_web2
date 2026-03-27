import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { CheckCircle2, Clock, Package, Receipt, MapPin, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import AnimatedBackground from '@/components/luxury/AnimatedBackground'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

export default async function OrderPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  const { data: order, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        products (
          name,
          image_url,
          category
        )
      )
    `)
    .eq('id', params.id)
    .single()

  if (error || !order) {
    notFound()
  }

  const isPaid = order.payment_status === 'paid'

  return (
    <div className="min-h-screen relative py-20 px-4 overflow-hidden">
      <AnimatedBackground />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-cta text-[10px] font-bold uppercase tracking-[0.3em] mb-12 hover:text-primary transition-all group">
          <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" /> 返回精品門市 RETURN TO ARCHIVE
        </Link>

        {/* Status Header */}
        <LiquidGlassCard className="mb-12 p-12 text-center border-white/20">
          <div className="flex justify-center mb-8">
            <div className={`p-6 rounded-full border shadow-2xl ${isPaid ? 'bg-cta/10 border-cta/30 shadow-cta/20' : 'bg-primary/10 border-primary/30 shadow-primary/20'}`}>
              {isPaid ? (
                <CheckCircle2 className={`w-16 h-16 ${isPaid ? 'text-cta' : 'text-primary'} animate-pulse`} />
              ) : (
                <Clock className="w-16 h-16 text-primary animate-pulse" />
              )}
            </div>
          </div>
          <div className="space-y-4">
            <span className="text-cta text-xs font-bold uppercase tracking-[0.4em]">傳承紀錄 · ARCHIVAL RECORD</span>
            <h1 className="text-5xl font-serif font-bold text-primary leading-tight italic">
              {isPaid ? '訂單支付成功 · SUCCESS' : '訂單處理中 · PROCESSING'}
            </h1>
            <p className="text-secondary/60 max-w-xl mx-auto font-light leading-relaxed">
              {isPaid 
                ? '我們已收到您的款項，專家團隊正以最高規格為您安排發貨，確保每件典藏品完美抵達。' 
                : '請確認支付狀態，或稍後重新整理。如有疑問，請聯繫您的屬性顧問。'
              }
            </p>
          </div>
        </LiquidGlassCard>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-10">
            <LiquidGlassCard className="p-10">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <h2 className="text-2xl font-serif font-bold text-primary italic flex items-center gap-3">
                  <Package className="w-6 h-6 text-cta" />
                  購買清單 CURATED LIST
                </h2>
                <span className="text-[10px] font-bold text-secondary/40 uppercase tracking-widest">{order.order_items.length} 件典藏品</span>
              </div>
              
              <div className="space-y-8">
                {order.order_items.map((item: any) => (
                  <div key={item.id} className="flex items-center gap-8 group transition-all">
                    <div className="w-24 h-24 bg-white/5 rounded-2xl border border-white/10 overflow-hidden group-hover:border-cta/30 transition-all p-0.5">
                      {item.products.image_url ? (
                        <img src={item.products.image_url} alt={item.products.name} className="w-full h-full object-cover rounded-[0.9rem]" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-3xl opacity-20">🧪</div>
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                       <div className="text-[9px] text-cta font-bold uppercase tracking-widest">{item.products.category}</div>
                       <h3 className="text-xl font-serif font-bold text-primary italic">{item.products.name}</h3>
                       <p className="text-[10px] text-secondary/40 font-bold uppercase tracking-[0.1em]">數量: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-serif font-bold text-primary tracking-tight">NT$ {item.unit_price * item.quantity}</div>
                      <div className="text-[9px] text-secondary/40 uppercase tracking-widest mt-1">單價 NT$ {item.unit_price}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-end">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-secondary/40 uppercase tracking-[0.2em] block">總計金額 TOTAL</span>
                  <p className="text-sm text-secondary/60 font-light italic">包含所有尊榮服務與配送費用</p>
                </div>
                <div className="text-5xl font-serif font-bold text-cta tracking-tighter italic">NT$ {order.total_amount}</div>
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard className="p-10">
              <h2 className="text-2xl font-serif font-bold text-primary italic mb-8 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-cta" />
                配送資訊 LOGISTICS
              </h2>
              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-secondary/40 uppercase tracking-widest block mb-2">收件人 RECIPIENT</span>
                    <p className="text-xl font-serif font-bold text-primary">{order.shipping_info?.receiver || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-secondary/40 uppercase tracking-widest block mb-2">聯絡電話 CONTACT</span>
                    <p className="text-sm font-sans text-secondary/80 tracking-widest font-medium">{order.shipping_info?.phone || '未提供'}</p>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-secondary/40 uppercase tracking-widest block mb-2">配送地址 ARCHIVAL DESTINATION</span>
                  <p className="text-sm text-secondary/80 leading-relaxed font-serif italic">
                    {order.shipping_info?.address || 'N/A'}
                  </p>
                </div>
              </div>
            </LiquidGlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <LiquidGlassCard className="p-8">
              <h2 className="text-xl font-serif font-bold text-primary italic mb-8 flex items-center gap-3 pb-4 border-b border-white/5">
                <Receipt className="w-5 h-5 text-cta" />
                訂單憑證 VOUCHER
              </h2>
              <div className="space-y-8">
                <div>
                  <label className="text-[9px] font-black text-secondary/30 uppercase tracking-[0.3em]">訂單編號 ARCHIVE ID</label>
                  <p className="text-[10px] font-mono text-secondary/60 break-all mt-2 bg-white/5 p-3 rounded-xl border border-white/10">{order.id}</p>
                </div>
                <div>
                  <label className="text-[9px] font-black text-secondary/30 uppercase tracking-[0.3em]">下單時間 CHRONOLOGY</label>
                  <p className="text-sm text-primary font-serif italic mt-1">{new Date(order.created_at).toLocaleString('zh-TW', { dateStyle: 'long', timeStyle: 'short' })}</p>
                </div>
                <div>
                  <label className="text-[9px] font-black text-secondary/30 uppercase tracking-[0.3em] mb-3 block">支付狀態 STATUS</label>
                  <div className={`
                    inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[10px] font-black tracking-[0.15em] uppercase border transition-all duration-700
                    ${isPaid ? 'bg-cta/10 text-cta border-cta/30 shadow-lg shadow-cta/10' : 'bg-primary/10 text-primary border-primary/30'}
                  `}>
                    <div className={`w-2 h-2 rounded-full ${isPaid ? 'bg-cta animate-pulse' : 'bg-primary'}`}></div>
                    {isPaid ? '已入帳 · PAID' : '待確認 · PENDING'}
                  </div>
                </div>
              </div>
            </LiquidGlassCard>

            <Link 
              href="/" 
              className="block w-full text-center bg-primary hover:bg-cta text-white font-bold py-6 rounded-full transition-all shadow-2xl shadow-primary/20 uppercase tracking-[0.3em] text-[10px] active:scale-[0.98]"
            >
              返回精品門市 RETURN
            </Link>
            
            <p className="text-center text-[9px] text-secondary/40 font-bold uppercase tracking-widest leading-loose px-4">
              感謝您選擇 Azure Aura Lux <br/>
              期待再次為您服務
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
