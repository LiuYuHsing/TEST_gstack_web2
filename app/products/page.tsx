import ProductView from './ProductView'
import AnimatedBackground from '@/components/luxury/AnimatedBackground'

export const metadata = {
  title: 'Signature Collection | Azure Aura Lux',
  description: 'Exquisite nutrients for the refined cultivator.',
}

export default function ProductsPage() {
  return (
    <div className="flex flex-col min-h-screen relative font-sans">
      <AnimatedBackground />
      <ProductView />
    </div>
  )
}
