'use client'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import type { UserLogin } from '@/types/users'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { login as loginAction } from './action/login'

export default function LoginPage() {
  const router = useRouter()
  const [message, setMessage] = useState('')
  const [values, setValues] = useState<UserLogin>({ email: '', password: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    setIsSubmitting(true)

    try {
      const result = await loginAction(values.email, values.password)

      if (result.success) {
        if (result.deepLink) {
          window.location.href = result.deepLink
          return
        }
        router.push('/dashboard')
      } else {
        setMessage(result.message || 'Erro ao fazer login')
      }
    } catch (error) {
      setMessage('Erro ao autenticar')
    }

    setIsSubmitting(false)
  }

  const setValue = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Entrar na sua <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">conta</span>
            </h1>
            <p className="text-lg text-gray-400">
              Acesse sua conta para começar a jogar valendo
            </p>
          </div>
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {message && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <p className="text-red-400 text-center">{message}</p>
                </div>
              )}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={values.email}
                  onChange={(e) => setValue('email', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Senha
                </label>
                <input
                  type="password"
                  id="password"
                  value={values.password}
                  onChange={(e) => setValue('password', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                  placeholder="Sua senha"
                />
              </div>
              <div className="flex items-center justify-end">
                <Link
                  href="/auth/signin/recover/request"
                  className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
                >
                  Esqueceu sua senha?
                </Link>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-sky-400 hover:to-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Entrando...' : 'Entrar'}
              </button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-gray-400">
                Não tem uma conta?{' '}
                <Link
                  href="/auth/signup"
                  className="text-sky-400 hover:text-sky-300 font-semibold transition-colors"
                >
                  Criar conta
                </Link>
              </p>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
