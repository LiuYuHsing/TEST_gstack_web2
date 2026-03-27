'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { LogIn, Mail, Lock, Loader2 } from 'lucide-react'
import { Provider } from '@supabase/supabase-js'
import AnimatedBackground from '@/components/luxury/AnimatedBackground'
import LiquidGlassCard from '@/components/luxury/LiquidGlassCard'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
    } else {
      window.location.href = '/'
    }
    setLoading(false)
  }

  const handleLineLogin = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'line' as Provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) setError(error.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      <AnimatedBackground />
      
      <div className="max-w-md w-full">
        <LiquidGlassCard className="p-0">
          <div className="text-center mb-10 pt-4">
            <h1 className="text-4xl font-serif font-bold text-primary mb-2 italic">Azure Aura Lux</h1>
            <p className="text-secondary font-light text-sm uppercase tracking-widest">尊榮會員入口 · MEMBER ACCESS</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 text-red-600 rounded-xl text-xs border border-red-500/20 backdrop-blur-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleLineLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-[#00B900] hover:bg-[#00A000] text-white py-4 px-4 rounded-full font-bold transition-all mb-8 shadow-xl shadow-[#00B900]/10 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
          >
            <span className="text-lg font-black tracking-tighter">LINE</span>
            快速登入
          </button>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
              <span className="px-4 bg-transparent text-secondary font-medium">或使用會員帳號登入 CREDENTIALS</span>
            </div>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-primary mb-2 ml-1">電子郵件 EMAIL</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary group-focus-within:text-cta transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-full focus:ring-2 focus:ring-cta/30 focus:border-cta/50 outline-none transition-all text-sm font-sans"
                  placeholder="antigravity@aura.lux"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-primary mb-2 ml-1">隱私密碼 PRIVATE CIPHER</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary group-focus-within:text-cta transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-full focus:ring-2 focus:ring-cta/30 focus:border-cta/50 outline-none transition-all text-sm font-sans"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-cta text-white py-4 px-4 rounded-full font-bold transition-all mt-8 shadow-2xl shadow-primary/20 active:scale-[0.98] disabled:opacity-50 cursor-pointer uppercase tracking-widest text-xs"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
              進入聖殿 ENTER SANCTUARY
            </button>
          </form>

          <p className="text-center mt-10 text-secondary text-[10px] uppercase tracking-tighter opacity-60">
            登入即代表您同意我們的 <span className="underline cursor-pointer">服務條款</span> 與 <span className="underline cursor-pointer">隱私政策</span>。
          </p>
        </LiquidGlassCard>
      </div>
    </div>
  )
}
