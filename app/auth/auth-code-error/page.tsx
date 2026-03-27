import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center">
        <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-stone-900 mb-4">認證失敗</h1>
        <p className="text-stone-600 mb-8">
          抱歉，認證過程中出現問題。這可能是因為授權碼過期或設定錯誤。
        </p>
        <Link 
          href="/login" 
          className="inline-block bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3 rounded-xl font-bold transition-all"
        >
          返回登入
        </Link>
      </div>
    </div>
  )
}
