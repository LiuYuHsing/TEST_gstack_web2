'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Upload, X, Loader2, Save, ArrowLeft } from 'lucide-react'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

interface ProductFormProps {
  initialData?: any
}

export default function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(initialData?.image_url || null)

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    price: initialData?.price?.toString() || '',
    stock: initialData?.stock?.toString() || '',
    category: initialData?.category || '',
    tags: initialData?.tags || {
      crop: [],
      cycle: [],
      symptom: []
    }
  })

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      let image_url = initialData?.image_url || ''

      // 1. Upload Image to Storage if a new one is selected
      if (image) {
        const fileExt = image.name.split('.').pop()
        const fileName = `${Math.random()}.${fileExt}`
        const filePath = `product-images/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('products')
          .upload(filePath, image)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('products')
          .getPublicUrl(filePath)
        
        image_url = publicUrl
      }

      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        image_url
      }

      if (initialData?.id) {
        // Update
        const { error } = await supabase
          .from('products')
          .update(payload)
          .eq('id', initialData.id)
        if (error) throw error
      } else {
        // Insert
        const { error } = await supabase
          .from('products')
          .insert([payload])
        if (error) throw error
      }

      router.push('/admin/products')
      router.refresh()
    } catch (err: any) {
      alert('儲存失敗: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <LiquidGlassCard className="p-10 border-white/20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Side: Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em] mb-3 ml-1">
                  典藏品名稱 ARTIFACT NAME
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-primary font-serif font-bold text-xl italic focus:ring-2 focus:ring-cta/30 focus:border-cta/50 outline-none transition-all placeholder:text-white/10"
                  placeholder="輸入精品標題..."
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em] mb-3 ml-1">
                  傳承描述 HERITAGE DESCRIPTION
                </label>
                <textarea
                  rows={6}
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-secondary leading-relaxed font-light focus:ring-2 focus:ring-cta/30 focus:border-cta/50 outline-none transition-all placeholder:text-white/10"
                  placeholder="詳細說明此項典藏品的農學價值與應用場景..."
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em] mb-3 ml-1">
                    典藏價值 VALUE (NT$)
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-primary font-serif font-bold text-xl focus:ring-2 focus:ring-cta/30 focus:border-cta/50 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em] mb-3 ml-1">
                    儲備總量 RESERVES
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={e => setFormData({...formData, stock: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-primary font-serif font-bold text-xl focus:ring-2 focus:ring-cta/30 focus:border-cta/50 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em] mb-3 ml-1">
                  屬性分類 CATALOG
                </label>
                <div className="relative">
                  <select
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-secondary font-bold appearance-none focus:ring-2 focus:ring-cta/30 focus:border-cta/50 outline-none transition-all cursor-pointer uppercase tracking-widest text-xs"
                  >
                    <option value="" className="bg-primary text-secondary">請選擇歸檔分類...</option>
                    <option value="茶葉專用" className="bg-primary text-secondary">茶葉專用 FOR TEA</option>
                    <option value="果樹專用" className="bg-primary text-secondary">果樹專用 FOR FRUIT</option>
                    <option value="救急液肥" className="bg-primary text-secondary">救急液肥 RAPID CARE</option>
                    <option value="土壤改良" className="bg-primary text-secondary">土壤改良 SOIL ENHANCE</option>
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-20 italic">SELECT</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Media */}
          <div className="space-y-6">
            <label className="block text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em] mb-3 ml-1">
              視覺呈現 VISUAL REPRESENTATION
            </label>
            <div className="relative aspect-square rounded-[2.5rem] border-2 border-dashed border-white/10 flex items-center justify-center overflow-hidden bg-white/5 group hover:border-cta/50 transition-all duration-700 cursor-pointer">
              {preview ? (
                <>
                  <div className="absolute inset-0 bg-primary/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                     <p className="text-[10px] text-cta font-bold uppercase tracking-widest bg-primary/80 px-4 py-2 rounded-full border border-cta/30">更換圖片 REPLACE</p>
                  </div>
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setPreview(null); setImage(null); }}
                    className="absolute top-6 right-6 p-3 bg-primary/80 backdrop-blur border border-white/10 rounded-full text-secondary hover:text-red-400 transition-all z-20"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 opacity-0 cursor-pointer z-30"
                  />
                </>
              ) : (
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10 group-hover:scale-110 group-hover:border-cta/50 transition-all duration-700">
                    <Upload className="w-8 h-8 text-white/20 group-hover:text-cta transition-colors" />
                  </div>
                  <p className="text-xs text-secondary/40 font-bold uppercase tracking-widest mb-2">上傳典藏影像</p>
                  <p className="text-[10px] text-white/10 italic">UPLOAD MASTERPIECE</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
              )}
            </div>
            <p className="text-[9px] text-secondary/40 font-light italic leading-relaxed text-center">
              建議上傳 1000x1000px 以上的高解析度影像，<br/>以展現商品的卓越質感。
            </p>
          </div>
        </div>
      </LiquidGlassCard>

      <div className="flex items-center justify-end gap-6 pb-20">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-10 py-4 text-secondary/60 font-black uppercase tracking-[0.3em] text-[10px] hover:text-primary transition-all flex items-center gap-2 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          取消放棄 DISCARD
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-primary hover:bg-cta text-white px-16 py-5 rounded-full font-black transition-all shadow-2xl shadow-primary/20 active:scale-95 disabled:opacity-50 flex items-center gap-3 uppercase tracking-[0.4em] text-[10px] group border border-white/5"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />}
          確認典藏入庫 COMMIT ARCHIVE
        </button>
      </div>
    </form>
  )
}
