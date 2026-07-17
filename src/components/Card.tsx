import type { ReactNode } from 'react'

interface CardProps {
  as?: 'div' | 'section'
  className?: string
  children: ReactNode
}

export default function Card({ as: Tag = 'div', className = '', children }: CardProps) {
  return <Tag className={`rounded-xl border border-slate-200 bg-white ${className}`}>{children}</Tag>
}
