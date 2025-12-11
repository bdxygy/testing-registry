import { Component, JSX, splitProps } from 'solid-js'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-button-primary-bg text-white hover:bg-button-primary-bg_hover focus:bg-button-primary-bg focus:ring-4 focus:ring-ring-brand ',
        primary: 'bg-button-primary-bg text-white hover:bg-button-primary-bg_hover focus:bg-button-primary focus:ring-4 focus:ring-brand ',
        destructive: 'bg-button-primary-error-bg text-white hover:bg-button-primary-error-bg_hover focus:bg-button-primary-error-bg focus:ring-4 focus:ring-error-50 ',
        'outline-primary': 'border border-brand-solid text-button-secondary-color-fg bg-transparent hover:bg-gray-100 focus-visible:ring-gray-200',
        outline: 'border border-button-secondary-border text-button-secondary-fg bg-transparent hover:bg-button-secondary-bg_hover focus:ring-4 focus:ring-gray',
        secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus-visible:ring-gray-200', 
        ghost: 'hover:bg-gray-100 bg-transparent text-gray-700 focus-visible:ring-gray-400',
        link: 'text-gray-700'
      },
      size: {
        default: 'px-3 py-2',
        sm: 'px-3 py-1',
        md: 'px-9 py-2',
        lg: 'px-9 py-3',
        icon: 'h-10 w-10'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

export interface ButtonProps
  extends JSX.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  children?: JSX.Element
}

export const Button: Component<ButtonProps> = (props) => {
  const [local, others] = splitProps(props, ['variant', 'size', 'class', 'children'])

  return (
    <button
      class={cn(buttonVariants({ variant: local.variant, size: local.size }), local.class)}
      {...others}
    >
      {local.children}
    </button>
  )
}
