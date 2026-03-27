import { createClient } from '@/lib/supabase/server'
import ProductForm from '@/components/admin/ProductForm'
import Link from 'next/link'
import { ChevronLeft, Edit3 } from 'lucide-react'
import { notFound } from 'next/navigation'

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  
  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', params.id)
    .single()

  if (error || !product) {
    notFound()
  }

  return (
    <div className="space-y-12">
      <div className="flex items-center gap-6 px-2">
        <Link href="/admin/products" className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-secondary">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <div>
          <span className="text-cta text-xs font-bold uppercase tracking-[0.4em]">館藏編修 · EDIT MODE</span>
          <h1 className="text-4xl font-serif font-bold text-primary italic mt-1 flex items-center gap-4">
             編輯典藏品項
             <Edit3 className="w-6 h-6 text-cta/40" />
          </h1>
          <p className="text-secondary/50 font-light text-sm mt-1">更新「{product.name}」的屬性、價格或儲備狀態</p>
        </div>
      </div>

      <ProductForm initialData={product} />
    </div>
  )
}
