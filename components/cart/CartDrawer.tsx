'use client'

import { useCartStore } from '@/lib/cart-store'
import { ShoppingCart, X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore()

  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items,
          totalAmount: getTotalPrice(),
          shippingInfo: {
            address: '範例農場地址 (測試用)',
            receiver: '測試農友'
          }
        }),
      })

      const data = await response.json()

      if (data.error) throw new Error(data.error)

      // Create a hidden form and submit it to ECPay
      const form = document.createElement('form')
      form.method = 'POST'
      form.action = data.url

      for (const [key, value] of Object.entries(data.params)) {
        const input = document.createElement('input')
        input.type = 'hidden'
        input.name = key
        input.value = String(value)
        form.appendChild(input)
      }

      document.body.appendChild(form)
      form.submit()
    } catch (error: any) {
      alert(error.message || '結帳失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-primary/95 backdrop-blur-3xl shadow-[0_0_100px_rgba(0,0,0,0.8)] z-[60] flex flex-col border-l border-white/10"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-cta/10 flex items-center justify-center border border-cta/20">
                  <ShoppingBag className="w-6 h-6 text-cta" />
                </div>
                <div>
                  <h2 className="text-xl font-serif font-bold text-white italic">精選清單 Curated Collection</h2>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">
                    {items.reduce((acc, item) => acc + item.quantity, 0)} 件典藏品項 ARCHIVAL ITEMS
                  </p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-3 hover:bg-white/5 rounded-full transition-all group"
              >
                <X className="w-6 h-6 text-white/40 group-hover:text-cta transition-colors" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-thin scrollbar-thumb-white/5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <ShoppingCart className="w-10 h-10 text-white/20" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xl font-serif font-bold text-white italic">您的收藏室空無一物</p>
                    <p className="text-xs text-white/40 uppercase tracking-widest leading-relaxed">請在我們的經典系列中 <br/> 尋找卓越之選。</p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="text-cta text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors"
                  >
                    探索大地精粹 EXPLORE →
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-6 group relative">
                    <div className="w-28 h-28 bg-white/5 rounded-3xl overflow-hidden flex-shrink-0 border border-white/10 group-hover:border-cta/30 transition-all duration-500">
                      {item.image_url ? (
                        <img src={item.image_url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-cta/20">
                          <ShoppingBag className="w-8 h-8" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-serif font-bold text-white text-lg leading-tight italic">{item.name}</h3>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-white/20 hover:text-cta transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center bg-white/5 rounded-full border border-white/10 overflow-hidden">
                          <button 
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="px-3 py-1.5 hover:bg-white/10 text-white/40 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-4 py-1.5 text-[10px] font-bold text-white border-x border-white/10 min-w-[40px] text-center font-sans">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-1.5 hover:bg-white/10 text-white/40 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-serif font-bold text-cta text-lg">NT$ {item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-8 border-t border-white/5 bg-white/[0.02]">
                <div className="space-y-3 mb-8">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                    <span>商品小計 SUBTOTAL</span>
                    <span>NT$ {getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between items-end pt-4 border-t border-white/10">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-white">總結帳金額 TOTAL VALUE</span>
                    <span className="text-3xl font-serif font-bold text-cta italic">NT$ {getTotalPrice()}</span>
                  </div>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full bg-cta hover:bg-white hover:text-primary disabled:bg-white/10 disabled:text-white/20 text-white font-bold py-5 rounded-full shadow-2xl shadow-cta/20 transition-all active:scale-[0.98] flex items-center justify-center gap-4 uppercase tracking-[0.3em] text-[10px]"
                >
                  {loading ? '處理中 Processing...' : '安全隱私結帳 SECURE CHECKOUT'}
                  <div className="w-6 h-6 bg-black/20 rounded-full flex items-center justify-center text-[8px] font-black">
                    {items.length}
                  </div>
                </button>
                <div className="flex items-center justify-center gap-3 mt-6">
                   <div className="h-[1px] w-8 bg-white/5" />
                   <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">
                      頂級加密交易保障 ENCRYPTED TRANSACTION
                   </p>
                   <div className="h-[1px] w-8 bg-white/5" />
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
