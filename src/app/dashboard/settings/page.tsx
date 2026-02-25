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
  bio: 'Jogador competitivo de VALORANT e LoL. Sempre buscando melhorar e ganhar!',
  country: 'Brasil',
  twitch: '',
  twitter: '',
  discord: '',
}

const connectedGames = [
  { id: 'steam', name: 'Steam', connected: false, username: null },
  { id: 'riot', name: 'Riot Games', connected: true, username: 'Player123#BR1' },
]

export default function SettingsPage() {
  const session = useSession()
  const [formData, setFormData] = useState(userData)
  const [games, setGames] = useState(connectedGames)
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

  const connectGame = (gameId: string) => {
    if (gameId === 'steam') {
      window.location.href = '/games/cs2'
    } else if (gameId === 'riot') {
      window.location.href = '/games/valorant'
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col min-h-screen">
        <HeaderLogged userName={session.userName} discriminator={session.discriminator} nextLevelXp={session.nextLevelXp} xp={session.xp} level={session.level} />

        <main className="flex-1 px-6 py-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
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
                  <label className="block text-gray-400 text-sm mb-2">Sua Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500 resize-none"
                    placeholder="Conte um pouco sobre você..."
                  />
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

            {/* Social Links */}
            <Card className="p-6 mb-6">
              <h2 className="text-xl font-bold text-white mb-6">Minhas Redes Sociais</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Twitch</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.twitch}
                      onChange={(e) => handleInputChange('twitch', e.target.value)}
                      placeholder="seu_canal"
                      className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                    />
                    {formData.twitch && (
                      <Link
                        href={`https://twitch.tv/${formData.twitch}`}
                        target="_blank"
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-medium transition-colors"
                      >
                        Ver
                      </Link>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Twitter</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.twitter}
                      onChange={(e) => handleInputChange('twitter', e.target.value)}
                      placeholder="@seu_usuario"
                      className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                    />
                    {formData.twitter && (
                      <Link
                        href={`https://twitter.com/${formData.twitter.replace('@', '')}`}
                        target="_blank"
                        className="px-4 py-2 bg-sky-500 hover:bg-sky-600 rounded-lg text-white font-medium transition-colors"
                      >
                        Ver
                      </Link>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Discord</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.discord}
                      onChange={(e) => handleInputChange('discord', e.target.value)}
                      placeholder="seu_usuario#1234"
                      className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                    />
                    <Button
                      variant="outline"
                      onClick={() => alert('Funcionalidade de conexão com Discord em desenvolvimento')}
                    >
                      Conectar com Discord
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Game Accounts */}
            <Card className="p-6 mb-6">
              <h2 className="text-xl font-bold text-white mb-6">Contas de Jogos</h2>
              
              <div className="space-y-4">
                {games.map((game) => (
                  <div
                    key={game.id}
                    className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center">
                        {game.id === 'steam' ? '🎮' : '⚔️'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-white font-medium">{game.name}</p>
                          {game.connected ? (
                            <Badge variant="success">Conectado</Badge>
                          ) : (
                            <Badge variant="default">Não conectado</Badge>
                          )}
                        </div>
                        {game.connected && game.username && (
                          <p className="text-gray-400 text-sm mt-1">{game.username}</p>
                        )}
                      </div>
                    </div>
                    {game.connected ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300"
                        onClick={() => {
                          if (confirm(`Tem certeza que deseja desconectar ${game.name}?`)) {
                            setGames(games.map(g => g.id === game.id ? { ...g, connected: false, username: null } : g))
                          }
                        }}
                      >
                        Desconectar
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => connectGame(game.id)}
                      >
                        Conectar
                      </Button>
                    )}
                  </div>
                ))}

                {games.find(g => g.id === 'steam') && (
                  <p className="text-gray-500 text-xs mt-2">
                    Este site não está associado à Valve Corp.
                  </p>
                )}
                {games.find(g => g.id === 'riot') && (
                  <p className="text-gray-500 text-xs mt-2">
                    Ao conectar com Riot ID, você reconhece tornar seu perfil público para todos os usuários.
                  </p>
                )}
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
  )
}
