'use client'

import Link from 'next/link'
import { ShoppingCart, LogOut, User, Leaf, Menu } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/lib/cart-store'
import CartDrawer from '@/components/cart/CartDrawer'

interface NavbarProps {
  user: any
}

export default function Navbar({ user }: NavbarProps) {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const items = useCartStore((state) => state.items)
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <>
      <header className="bg-white/5 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <Leaf className="w-8 h-8 text-cta group-hover:rotate-12 transition-transform duration-500" />
              <span className="text-xl font-serif font-bold text-primary tracking-tight hidden sm:block">
                Azure Aura Lux
              </span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8 text-sm font-sans font-medium">
              <Link href="/products" className="text-secondary hover:text-cta transition-colors">
                所有產品
              </Link>
              <Link href="/recommendations" className="text-secondary hover:text-cta transition-colors">
                專家建議
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {/* Cart Trigger */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 hover:bg-white/10 rounded-full transition-all group cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5 text-primary group-hover:text-cta transition-colors" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 bg-cta text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white/20">
                  {totalItems}
                </span>
              )}
            </button>

            <div className="h-6 w-px bg-white/10 mx-1 hidden sm:block"></div>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden lg:flex flex-col items-end">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest leading-none">{user.email?.split('@')[0]}</span>
                  <span className="text-[9px] text-cta font-medium uppercase tracking-tighter">金級會員 GOLD MEMBER</span>
                </div>
                <Link href="/admin/products" className="p-2.5 hover:bg-white/10 rounded-full transition-all text-primary cursor-pointer">
                  <User className="w-5 h-5" />
                </Link>
                <form action="/auth/signout" method="post" className="hidden sm:block">
                  <button className="bg-primary hover:bg-cta text-white px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-primary/5">
                    <LogOut className="w-3.5 h-3.5" />
                    登出
                  </button>
                </form>
              </div>
            ) : (
              <Link href="/login" className="bg-primary hover:bg-cta text-white px-7 py-2.5 rounded-full font-bold transition-all shadow-xl shadow-primary/10 text-xs uppercase tracking-widest cursor-pointer">
                登入
              </Link>
            )}
          </div>
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
