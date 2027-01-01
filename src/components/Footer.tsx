import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-900/70 backdrop-blur-sm border-t border-slate-800/60 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
          {/* Logo e descrição */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                ForFeit
              </span>
            </Link>
            <p className="text-gray-400 text-sm">
              A plataforma que transforma suas partidas em oportunidades.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-700 transition-colors text-sm">
                𝕏
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-700 transition-colors text-sm">
                📸
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-700 transition-colors text-sm">
                💬
              </a>
            </div>
          </div>
          
          {/* Jogos */}
          <div>
            <h4 className="text-white font-semibold mb-4">Jogos</h4>
            <ul className="space-y-2">
              <li><Link href="/games/valorant" className="text-gray-400 hover:text-white transition-colors text-sm">VALORANT</Link></li>
              <li><Link href="/games/lol" className="text-gray-400 hover:text-white transition-colors text-sm">League of Legends</Link></li>
              <li><Link href="/games/cs2" className="text-gray-400 hover:text-white transition-colors text-sm">Counter-Strike 2</Link></li>
              <li><Link href="/games" className="text-gray-400 hover:text-white transition-colors text-sm">Ver todos</Link></li>
            </ul>
          </div>
          
          {/* Plataforma */}
          <div>
            <h4 className="text-white font-semibold mb-4">Plataforma</h4>
            <ul className="space-y-2">
              <li><Link href="/how-it-works" className="text-gray-400 hover:text-white transition-colors text-sm">Como funciona</Link></li>
              <li><Link href="/ligas" className="text-gray-400 hover:text-white transition-colors text-sm">Ligas e Torneios</Link></li>
              <li><Link href="/auth/signup" className="text-gray-400 hover:text-white transition-colors text-sm">Criar conta</Link></li>
              <li><Link href="/auth/signin" className="text-gray-400 hover:text-white transition-colors text-sm">Entrar</Link></li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h4 className="text-white font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2">
              <li><Link href="/faq" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">Quem somos</Link></li>
              <li><a href="mailto:contato@forfeit.gg" className="text-gray-400 hover:text-white transition-colors text-sm">Contato</a></li>
              <li><a href="mailto:parcerias@forfeit.gg" className="text-gray-400 hover:text-white transition-colors text-sm">Parcerias</a></li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">Termos de Uso</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">Política de Privacidade</Link></li>
              <li><span className="text-gray-500 text-sm">CNPJ: XX.XXX.XXX/0001-XX</span></li>
            </ul>
          </div>
        </div>
        
        {/* Security Badges */}
        <div className="border-t border-slate-800/50 mt-6 sm:mt-8 pt-6 sm:pt-8">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-4 sm:mb-6">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="text-green-400">🔒</span>
              SSL Seguro
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="text-blue-400">⚡</span>
              PIX Instantâneo
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="text-purple-400">🎮</span>
              APIs Oficiais
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="text-yellow-400">⭐</span>
              +50K Jogadores
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800/50 pt-4 sm:pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © 2026 ForFeit. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-2">
              <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded">18+</span>
              <p className="text-gray-500 text-xs">
                Jogo responsável. Comprovação de idade obrigatória.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
