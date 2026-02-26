'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function DownloadPage() {
  const router = useRouter()

  const handleClose = () => router.back()

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />

      {/* Fundo desfocado + overlay escuro */}
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-40" aria-hidden />

      {/* Modal de confirmação */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="relative w-full max-w-md rounded-2xl bg-slate-800/95 border border-slate-600/50 shadow-2xl shadow-black/50 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          {/* Botão fechar */}
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/80 transition-colors"
            aria-label="Fechar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="p-8 pt-12 text-center">
            {/* Logo Deduce Tracker */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-sky-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 ring-2 ring-cyan-400/40">
                <span className="text-3xl font-bold text-white">D</span>
              </div>
            </div>
            <p className="text-slate-300 text-sm font-medium mb-1">Deduce Tracker</p>

            {/* Ícone + título */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <h1 id="download-modal-title" className="text-2xl font-bold text-white">
                Download iniciado
              </h1>
            </div>

            {/* Informações com checkmarks */}
            <ul className="space-y-3 text-left mb-8">
              <li className="flex items-start gap-3 text-slate-300">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center mt-0.5">
                  <svg className="w-3 h-3 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <span>Compatível com <strong className="text-white">Windows</strong>, <strong className="text-white">Linux</strong> e <strong className="text-white">macOS</strong></span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center mt-0.5">
                  <svg className="w-3 h-3 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <span>Leve e rápido</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center mt-0.5">
                  <svg className="w-3 h-3 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <span>Não afeta a performance do jogo</span>
              </li>
            </ul>

            {/* Texto + botão de download */}
            <p className="text-slate-400 text-sm mb-4">
              O download deve iniciar automaticamente. Se não iniciar, clique no botão abaixo.
            </p>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); /* TODO: link real do instalador */ }}
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-sky-600 text-white font-semibold hover:from-cyan-500 hover:to-sky-500 transition-all shadow-lg shadow-cyan-500/25"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Baixar Deduce Tracker
            </a>
          </div>
        </div>
      </div>

      {/* Conteúdo da página (só para layout; fica atrás do modal) */}
      <main className="flex-1" />
      <Footer />
    </div>
  )
}
