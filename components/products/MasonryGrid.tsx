'use client'

import Masonry, { ResponsiveMasonry } from "react-responsive-masonry"
import ProductCard from "./ProductCard"

interface MasonryGridProps {
  products: any[]
  viewMode: 'grid' | 'list'
}

export default function MasonryGrid({ products, viewMode }: MasonryGridProps) {
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col gap-4">
        {products.map(p => (
          <ProductCard key={p.id} product={p} viewMode="list" />
        ))}
      </div>
    )
  }

  return (
    <ResponsiveMasonry
      columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}
    >
      <Masonry gutter="24px">
        {products.map(p => (
          <ProductCard key={p.id} product={p} viewMode="grid" />
        ))}
      </Masonry>
    </ResponsiveMasonry>
  )
}
