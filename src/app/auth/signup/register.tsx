'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from '@/hooks/useForm'
import { UserRegister } from '@/types/users'
import { validateEmail, validatePassword, validateCPF, validatePhone, validateUsername, validateAge, formatCPF, formatPhone } from '@/utils/userRegisterValidate'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import { register } from './actions/register'

export default function RegisterPage() {
  const router = useRouter()
  const [message, setMessage] = useState('')

  const { values, errors, isSubmitting, setValue, handleSubmit, setErrors } = useForm({
    initialValues: {
      email: '',
      password: '',
      confirmPassword: '',
      username: '',
      fullName: '',
      age: '',
      cpf: '',
      phone: '',
      acceptTerms: false
    },
    validate: (values) => {
      const errors: Record<string, string> = {}
      
      // Email validation
      if (!values.email) {
        errors.email = 'Email é obrigatório'
      } else if (!validateEmail(values.email)) {
        errors.email = 'Email inválido'
      }
      
      // Password validation
      if (!values.password) {
        errors.password = 'Senha é obrigatória'
      } else {
        const passwordValidation = validatePassword(values.password)
        if (!passwordValidation.isValid) {
          errors.password = passwordValidation.errors[0]
        }
      }
      
      // Confirm password validation
      if (!values.confirmPassword) {
        errors.confirmPassword = 'Confirmação de senha é obrigatória'
      } else if (values.password !== values.confirmPassword) {
        errors.confirmPassword = 'As senhas não coincidem'
      }
      
      // Username validation
      if (!values.username) {
        errors.username = 'Nome de usuário é obrigatório'
      } else {
        const usernameValidation = validateUsername(values.username)
        if (!usernameValidation.isValid) {
          errors.username = usernameValidation.errors[0]
        }
      }
      
      // Full name validation
      if (!values.fullName) {
        errors.fullName = 'Nome completo é obrigatório'
      } else if (values.fullName.length < 2) {
        errors.fullName = 'Nome deve ter pelo menos 2 caracteres'
      }
      
      // Age validation
      const age = parseInt(values.age)
      if (!values.age) {
        errors.age = 'Idade é obrigatória'
      } else if (!validateAge(age)) {
        errors.age = 'Você deve ter pelo menos 18 anos'
      }
      
      // CPF validation
      if (!values.cpf) {
        errors.cpf = 'CPF é obrigatório'
      } else if (!validateCPF(values.cpf)) {
        errors.cpf = 'CPF inválido'
      }
      
      // Phone validation
      if (!values.phone) {
        errors.phone = 'Telefone é obrigatório'
      } else if (!validatePhone(values.phone)) {
        errors.phone = 'Telefone inválido'
      }
      
      // Terms validation
      if (!values.acceptTerms) {
        errors.acceptTerms = 'Você deve aceitar os termos de uso'
      }
      
      return errors
    },
    onSubmit: async (values) => {
      setMessage('')
      try {
        const result = await register(
          values.email,
          values.password,
          values.username,
          values.fullName,
          parseInt(values.age),
          values.cpf,
          values.phone
        )

        if (result.success) {
          router.push('/dashboard?welcome=1')
        } else {
          setMessage(result.message)
        }
      } catch (error) {
        setMessage('Erro ao registrar usuário')
      }
    }
  })

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value)
    setValue('cpf', formatted)
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value)
    setValue('phone', formatted)
  }

  const inputClassName = "w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Criar sua <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">conta</span>
            </h1>
            <p className="text-lg text-gray-400">
              Junte-se à melhor plataforma de apostas em jogos
            </p>
          </div>

          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {message && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <p className="text-red-400 text-center">{message}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={values.fullName}
                    onChange={(e) => setValue('fullName', e.target.value)}
                    className={inputClassName}
                    placeholder="Seu nome completo"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                    Nome de Usuário *
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={values.username}
                    onChange={(e) => setValue('username', e.target.value)}
                    className={inputClassName}
                    placeholder="seu_usuario"
                  />
                  {errors.username && (
                    <p className="mt-1 text-sm text-red-400">{errors.username}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  value={values.email}
                  onChange={(e) => setValue('email', e.target.value)}
                  className={inputClassName}
                  placeholder="seu@email.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                    Senha *
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={values.password}
                    onChange={(e) => setValue('password', e.target.value)}
                    className={inputClassName}
                    placeholder="Mínimo 6 caracteres"
                  />
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-400">{errors.password}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                    Confirmar Senha *
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    value={values.confirmPassword}
                    onChange={(e) => setValue('confirmPassword', e.target.value)}
                    className={inputClassName}
                    placeholder="Confirme sua senha"
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-400">{errors.confirmPassword}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-300 mb-2">
                    Idade *
                  </label>
                  <input
                    type="number"
                    id="age"
                    value={values.age}
                    onChange={(e) => setValue('age', e.target.value)}
                    className={inputClassName}
                    placeholder="25"
                    min="18"
                    max="120"
                  />
                  {errors.age && (
                    <p className="mt-1 text-sm text-red-400">{errors.age}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cpf" className="block text-sm font-medium text-gray-300 mb-2">
                    CPF *
                  </label>
                  <input
                    type="text"
                    id="cpf"
                    value={values.cpf}
                    onChange={handleCPFChange}
                    className={inputClassName}
                    placeholder="000.000.000-00"
                    maxLength={14}
                  />
                  {errors.cpf && (
                    <p className="mt-1 text-sm text-red-400">{errors.cpf}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="text"
                    id="phone"
                    value={values.phone}
                    onChange={handlePhoneChange}
                    className={inputClassName}
                    placeholder="(11) 99999-9999"
                    maxLength={15}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-400">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  checked={values.acceptTerms}
                  onChange={(e) => setValue('acceptTerms', e.target.checked)}
                  className="w-4 h-4 text-sky-500 bg-slate-800 border-slate-600 rounded focus:ring-sky-500 focus:ring-2 mt-1"
                />
                <label htmlFor="acceptTerms" className="ml-2 text-sm text-gray-300">
                  Eu aceito os{' '}
                  <Link href="/terms" className="text-sky-400 hover:text-sky-300 transition-colors">
                    Termos de Uso
                  </Link>{' '}
                  e a{' '}
                  <Link href="/privacy" className="text-sky-400 hover:text-sky-300 transition-colors">
                    Política de Privacidade
                  </Link>
                </label>
              </div>
              {errors.acceptTerms && (
                <p className="text-sm text-red-400">{errors.acceptTerms}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-sky-400 hover:to-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Criando conta...' : 'Criar Conta'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-400">
                Já tem uma conta?{' '}
                <Link
                  href="/auth/signin"
                  className="text-sky-400 hover:text-sky-300 font-semibold transition-colors"
                >
                  Fazer login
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
