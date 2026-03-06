'use client'

import { useState } from 'react'
import Link from 'next/link'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import { useSession } from '../SessionProvider'

// Mock user data
const userData = {
  username: 'player123',
  email: 'player123@email.com',
  userId: '4769554309840896',
  country: 'Brasil',
}

export default function SettingsPage() {
  const session = useSession()
  const [formData, setFormData] = useState(userData)
  const [isSaving, setIsSaving] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordMessage, setPasswordMessage] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleChangePassword = async () => {
    setPasswordMessage('')
    setPasswordError('')

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Preencha todos os campos de senha.')
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('As senhas novas não coincidem.')
      return
    }

    if (newPassword.length < 8) {
      setPasswordError('A nova senha deve ter no mínimo 8 caracteres.')
      return
    }

    const hasUpperCase = /[A-Z]/.test(newPassword)
    const hasLowerCase = /[a-z]/.test(newPassword)
    const hasNumber = /[0-9]/.test(newPassword)

    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
      setPasswordError('A nova senha deve conter letras maiúsculas, minúsculas e números.')
      return
    }

    setIsChangingPassword(true)

    try {
      const response = await fetch('/api/account/changePassword', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      })

      const data = await response.json()

      if (!response.ok) {
        setPasswordError(data.error || 'Erro ao alterar senha.')
      } else {
        setPasswordMessage('Senha alterada com sucesso!')
        setCurrentPassword('')
        setNewPassword('')
        setConfirmPassword('')
      }
    } catch (error) {
      setPasswordError('Erro ao alterar senha.')
    } finally {
      setIsChangingPassword(false)
    }
  }

  const handleSave = () => {
    setIsSaving(true)
    // Simular salvamento
    setTimeout(() => {
      setIsSaving(false)
      alert('Configurações salvas com sucesso!')
    }, 1000)
  }

  const handleReset = () => {
    setFormData(userData)
  }

  return (
    <div className="flex-1 min-h-0 min-w-0 flex bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        <HeaderLogged
          userName={session.user_name}
          discriminator={session.discriminator}
          nextLevelXp={session.nextLevelXp}
          xp={session.nivelData.current_xp}
          level={session.nivelData.current_level}
        />        
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
        <main className="flex-1 px-4 py-4 sm:px-6 sm:py-6">
          <div className="container-responsive">
            {/* Email Verification Banner */}
            <div className="mb-6">
              <EmailVerificationBanner 
                email={session.email}
                isVerified={session.isVerified}
                onResendEmail={() => alert('Email de verificação reenviado!')}
              />
            </div>

            {/* Announcement Banner */}
            <div className="mb-6">
              <AnnouncementBanner items={demoAnnouncements} />
            </div>

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Configurações</h1>
              <p className="text-gray-400">
                Gerencie suas informações pessoais, contas conectadas e preferências.
              </p>
            </div>

            {/* My Details */}
            <Card className="p-6 mb-6">
              <h2 className="text-xl font-bold text-white mb-6">Meus Dados</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Nome de Usuário</label>
                  <input
                    type="text"
                    value={session.userName}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    value={session.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Deduce ID</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={session.userId}
                      readOnly
                      className="flex-1 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-gray-400 cursor-not-allowed"
                    />
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      Copiar
                    </Button>
                  </div>
                </div>

                {/* Alterar senha (somente logado) */}
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <h3 className="text-lg font-semibold text-white mb-4">Alterar Senha</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">Senha atual</label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                        placeholder="Digite sua senha atual"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">Nova senha</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                        placeholder="Nova senha"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">Confirmar nova senha</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                        placeholder="Repita a nova senha"
                      />
                    </div>

                    {passwordError && (
                      <p className="text-sm text-red-400 mt-1">{passwordError}</p>
                    )}
                    {passwordMessage && (
                      <p className="text-sm text-emerald-400 mt-1">{passwordMessage}</p>
                    )}

                    <Button
                      variant="outline"
                      onClick={handleChangePassword}
                      disabled={isChangingPassword}
                      className="mt-2"
                    >
                      {isChangingPassword ? 'Alterando...' : 'Salvar nova senha'}
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">País</label>
                  <select
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Brasil">Brasil</option>
                    <option value="Estados Unidos">Estados Unidos</option>
                    <option value="Argentina">Argentina</option>
                    <option value="Chile">Chile</option>
                    <option value="Colômbia">Colômbia</option>
                    <option value="México">México</option>
                    <option value="Portugal">Portugal</option>
                    <option value="Espanha">Espanha</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 sm:flex-none"
              >
                {isSaving ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
              <Button
                variant="outline"
                onClick={handleReset}
                className="flex-1 sm:flex-none"
              >
                Resetar
              </Button>
            </div>
          </div>
        </main>
        <Footer />
        </div>
      </div>
    </div>
  )
}
