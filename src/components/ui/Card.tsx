import type { HTMLAttributes, ReactNode } from 'react'

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  glass?: boolean
  interactive?: boolean
}

export function Card({ children, glass, interactive, className = '', ...rest }: Props) {
  return (
    <div
      className={[
        'rounded-2xl border',
        glass
          ? 'bg-white/5 border-white/10 backdrop-blur-sm'
          : 'bg-surface-1 border-surface-2/50',
        interactive ? 'cursor-pointer active:scale-[0.98] transition-transform duration-150 hover:border-surface-2' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </div>
  )
}
