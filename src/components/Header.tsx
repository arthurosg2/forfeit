'use client'

import Link from 'next/link'
import { useState, useRef } from 'react'
import Button from './ui/Button'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleMouseEnter = (label: string) => {
    // Cancela qualquer timeout pendente
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current)
      dropdownTimeoutRef.current = null
    }
    setActiveDropdown(label)
  }

  const handleMouseLeave = () => {
    // Adiciona delay de 300ms antes de fechar
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null)
    }, 300)
  }

  const navLinks = [
    { href: '/games', label: 'Jogos' },
    { href: '/dashboard/bet', label: 'Bet' },
    { href: '/how-it-works', label: 'Como Funciona' },
    { 
      label: 'Sobre', 
      dropdown: [
        { href: '/about', label: 'Quem Somos' },
        { href: '/faq', label: 'FAQ' },
        { href: '/terms', label: 'Termos de Uso' },
        { href: '/privacy', label: 'Privacidade' },
      ]
    },
  ]

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/60">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-sky-500/25 group-hover:shadow-sky-500/40 transition-all">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              ForFeit
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              'dropdown' in link ? (
                <div 
                  key={index} 
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(link.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button className="px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-gray-800/50 transition-colors flex items-center gap-1">
                    {link.label}
                    <svg className={`w-4 h-4 transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {activeDropdown === link.label && 'dropdown' in link && link.dropdown && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-slate-800 rounded-xl shadow-xl border border-slate-700 overflow-hidden">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-slate-700/50 transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  key={link.href}
                  href={link.href} 
                  className="px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-gray-800/50 transition-colors"
                >
                  {link.label}
                </Link>
              )
            ))}
            
            {/* Demo Link */}
            <Link 
              href="/demo" 
              className="px-4 py-2 text-cyan-400 hover:text-cyan-300 rounded-lg hover:bg-cyan-500/10 transition-colors flex items-center gap-1"
            >
              <span className="text-sm">✨</span>
              Demo
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/auth/signin">
              <Button variant="ghost" size="sm">Entrar</Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="primary" size="sm">Criar Conta</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800/50">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link, index) => (
                'dropdown' in link && link.dropdown ? (
                  <div key={index} className="space-y-1">
                    <p className="px-4 py-2 text-gray-500 text-sm font-medium">{link.label}</p>
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-6 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link 
                    key={link.href}
                    href={link.href} 
                    className="px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-gray-800/50 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              ))}
              
              {/* Demo Link Mobile */}
              <Link 
                href="/demo" 
                className="px-4 py-2 text-cyan-400 hover:text-cyan-300 rounded-lg hover:bg-cyan-500/10 transition-colors flex items-center gap-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>✨</span>
                Ver Demo (Área Logada)
              </Link>

              <div className="pt-4 border-t border-gray-800/50 space-y-2">
                <Link href="/auth/signin" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full">Entrar</Button>
                </Link>
                <Link href="/auth/signup" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">Criar Conta</Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
