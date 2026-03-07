import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger'
  children: React.ReactNode
}

const variantStyles = {
  primary:
    'bg-blue-600 text-white border-blue-600 hover:bg-blue-500 hover:border-blue-500 disabled:opacity-60 disabled:cursor-not-allowed',
  secondary:
    'bg-gray-200 text-gray-900 border-gray-300 hover:bg-gray-300 hover:border-gray-400 disabled:opacity-60 disabled:cursor-not-allowed dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-600 dark:hover:border-gray-500',
  danger:
    'bg-red-600 text-white border-red-600 hover:bg-red-500 hover:border-red-500 disabled:opacity-60 disabled:cursor-not-allowed',
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${variantStyles[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
