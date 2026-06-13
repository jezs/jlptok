import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  size?: 'sm' | 'md'
}

export function Badge({ children, className = '', size = 'sm' }: Props) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full font-medium leading-none',
        size === 'sm' ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1.5',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
