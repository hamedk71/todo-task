import React, { memo, forwardRef, useMemo, useCallback } from 'react'
import clsx from 'clsx'
import { Spinner } from '@/assets/icons'
import type { ButtonProps } from './Button.types'

const Button = memo(
  forwardRef<HTMLButtonElement, ButtonProps>(
    (
      {
        children,
        variant = 'primary',
        size = 'md',
        isLoading = false,
        leftIcon,
        rightIcon,
        fullWidth = false,
        disabled,
        className = '',
        onClick,
        type = 'button',
        ...props
      },
      ref
    ) => {
      const isDisabled = disabled || isLoading

      const handleClick = useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => {
          if (isDisabled || !onClick) return
          onClick(e)
        },
        [onClick, isDisabled]
      )

      const buttonClasses = useMemo(
        () =>
          clsx(
            // Base classes
            'inline-flex',
            'items-center',
            'justify-center',
            'gap-2',
            'font-sans',
            'font-medium',
            'transition-all',
            'duration-200',
            'ease-in-out',
            'rounded-md',
            'outline-none',
            'focus:outline-none',
            'disabled:opacity-50',
            'disabled:cursor-not-allowed',
            'disabled:pointer-events-none',
            // Size variants
            {
              'px-3 py-1.5 text-sm': size === 'sm',
              'px-4 py-2 text-base': size === 'md',
              'px-6 py-3 text-lg': size === 'lg',
            },
            // Variant styles
            {
              // Fade variant
              'bg-primary/20 text-primary hover:bg-primary/30 active:bg-primary/40':
                variant === 'fade',
              // Primary variant
              'bg-primary text-white hover:bg-primary/90 active:bg-primary/80':
                variant === 'primary',
              // Secondary variant
              'bg-secondary text-white hover:bg-secondary/90 active:bg-secondary/80':
                variant === 'secondary',
              // Danger variant
              'bg-danger-solid text-white hover:bg-danger-solid/90 active:bg-danger-solid/80':
                variant === 'danger',
              // Ghost variant
              'bg-transparent text-primary hover:bg-primary-light active:bg-primary/30':
                variant === 'ghost',
            },
            // Full width
            fullWidth && 'w-full',
            // Custom className
            className
          ),
        [variant, size, fullWidth, className]
      )

      const iconClasses = useMemo(
        () =>
          clsx('flex-shrink-0', {
            'w-4 h-4': size === 'sm',
            'w-5 h-5': size === 'md',
            'w-6 h-6': size === 'lg',
          }),
        [size]
      )

      return (
        <button
          ref={ref}
          type={type}
          disabled={isDisabled}
          className={buttonClasses}
          onClick={handleClick}
          aria-busy={isLoading}
          {...props}
        >
          {isLoading ? (
            <Spinner size={size} />
          ) : (
            <>
              {leftIcon && <span className={iconClasses}>{leftIcon}</span>}
              {children && <span>{children}</span>}
              {rightIcon && <span className={iconClasses}>{rightIcon}</span>}
            </>
          )}
        </button>
      )
    }
  )
)

Button.displayName = 'Button'

export default Button

