'use client'

import { useUIStore } from '@/lib/store'
import { Filter, Grid, List, Search, ChevronRight } from 'lucide-react'

const categories = ['全部', '茶葉專用', '果樹專用', '救急液肥', '土壤改良']

export default function CatalogControls() {
  const { viewMode, setViewMode, selectedCategory, setSelectedCategory } = useUIStore()

  return (
    <div className="bg-white/5 backdrop-blur-xl border-b border-white/10 sticky top-16 z-30 transition-all shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col mb-4 md:mb-0">
             <span className="text-cta text-[10px] font-bold uppercase tracking-[0.3em] mb-1">系列典藏 · SIGNATURE</span>
             <h2 className="text-3xl font-serif font-bold text-primary italic">專家精選收藏 Curated Archive</h2>
          </div>
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/60" />
            <input 
              type="text" 
              placeholder="搜尋聖殿收藏、作物或養分需求..."
              className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-full focus:ring-2 focus:ring-cta/30 outline-none transition-all text-sm font-sans placeholder:text-secondary/40 text-primary"
            />
          </div>

          <div className="flex items-center p-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm self-end md:self-auto">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2.5 rounded-full transition-all ${viewMode === 'grid' ? 'bg-cta text-white shadow-lg shadow-cta/20' : 'text-secondary/60 hover:text-primary hover:bg-white/5'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2.5 rounded-full transition-all ${viewMode === 'list' ? 'bg-cta text-white shadow-lg shadow-cta/20' : 'text-secondary/60 hover:text-primary hover:bg-white/5'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
          <Filter className="w-4 h-4 text-cta/60 flex-shrink-0" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat === '全部' ? null : cat)}
              className={`
                flex-shrink-0 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all duration-300
                ${(selectedCategory === cat || (cat === '全部' && !selectedCategory))
                  ? 'bg-primary border-primary text-white shadow-lg'
                  : 'bg-transparent border-white/10 text-secondary/60 hover:border-cta/50 hover:text-cta'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
