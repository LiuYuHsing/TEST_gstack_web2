import ProductForm from '@/components/admin/ProductForm'

export default function NewProductPage() {
  return (
    <div className="space-y-12">
      <div className="px-2">
        <span className="text-cta text-xs font-bold uppercase tracking-[0.4em]">館藏建立 · NEW ARTIFACT</span>
        <h2 className="text-4xl font-serif font-bold text-primary italic mt-2">新增典藏商品</h2>
        <p className="text-secondary/50 font-light text-sm mt-1">為您的農學聖殿建立新的傳承紀錄</p>
      </div>

      <ProductForm />
    </div>
  )
}
