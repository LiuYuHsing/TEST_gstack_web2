'use client'

import { useUIStore } from '@/lib/store'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import MasonryGrid from '@/components/products/MasonryGrid'
import CatalogControls from '@/components/products/CatalogControls'
import { Loader2, Leaf } from 'lucide-react'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

export default function ProductView() {
  const { viewMode, selectedCategory } = useUIStore()
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      let query = supabase.from('products').select('*')
      
      if (selectedCategory) {
        query = query.eq('category', selectedCategory)
      }

      const { data, error } = await query.order('created_at', { ascending: false })
      
      if (!error && data) {
        setProducts(data)
      }
      setLoading(false)
    }

    fetchProducts()
  }, [selectedCategory, supabase])

  return (
    <div className="min-h-screen bg-transparent">
      <CatalogControls />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-primary/40">
            <Loader2 className="w-12 h-12 animate-spin mb-6" />
            <p className="font-serif font-medium tracking-widest uppercase text-xs">正在為您挑選優質肥料...</p>
          </div>
        ) : products.length > 0 ? (
          <MasonryGrid products={products} viewMode={viewMode} />
        ) : (
          <LiquidGlassCard className="flex flex-col items-center justify-center py-24">
            <Leaf className="w-16 h-16 text-cta/20 mb-6" />
            <p className="text-primary font-serif font-bold text-2xl mb-2 italic">暫時找不到相關商品</p>
            <p className="text-secondary font-light text-sm uppercase tracking-widest">請嘗試切換其他分類或清除篩選條件</p>
          </LiquidGlassCard>
        )}
      </main>
    </div>
  )
}
