import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`
        bg-slate-900/80 backdrop-blur-sm rounded-xl border border-slate-800
        ${hover ? 'hover:border-sky-500/60 hover:shadow-lg hover:shadow-sky-500/10 transition-all duration-300 cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
