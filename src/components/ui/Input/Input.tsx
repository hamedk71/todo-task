import React, { memo, forwardRef, useMemo, useCallback, useId } from 'react'
import type { ChangeEvent } from 'react'
import { z } from 'zod'
import clsx from 'clsx'
import type { InputProps, ValidationResult } from './Input.types'

const INPUT_DEFAULT_ROWS = 3

const validateInput = (
  value: string,
  schema?: z.ZodSchema<string>
): ValidationResult => {
  if (!schema) {
    return { isValid: true, error: '' }
  }

  const result = schema.safeParse(value)
  if (result.success) {
    return { isValid: true, error: '' }
  }
  return {
    isValid: false,
    error: result.error.errors[0]?.message || 'Invalid input',
  }
}

const Input = memo(
  forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
    (
      {
        label,
        error,
        validationSchema,
        onChange,
        onValidation,
        variant = 'input',
        rows,
        className = '',
        id,
        ...props
      },
      ref
    ) => {
      const generatedId = useId()
      const inputId = id || generatedId
      const errorId = `${inputId}-error`
      const isTextarea = variant === 'textarea'

      const handleChange = useCallback(
        (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          const value = e.target.value
          const validation = validateInput(value, validationSchema)

          onChange?.(value, validation.isValid)
          onValidation?.(validation.isValid, validation.error)
        },
        [validationSchema, onChange, onValidation]
      )

      const inputClasses = useMemo(
        () =>
          clsx(
            // Base classes
            'outline-none',
            'bg-transparent',
            'border',
            'border-dashed',
            'rounded-md',
            'transition-all',
            'duration-300',
            'ease-linear',
            'px-3',
            'py-2',
            'text-tiny',
            'text-text-focus',
            'font-sans',
            'box-border',
            'hover:border-primary',
            'focus:border-primary',
            'w-full',
            // Conditional border color
            error ? 'border-danger-solid' : 'border-primary-border',
            // Variant-specific classes
            variant === 'input'
              ? ''
              : 'mt-1.5 resize-none',
            // Custom className
            className
          ),
        [variant, error, className]
      )

      const commonProps = {
        id: inputId,
        className: inputClasses,
        onChange: handleChange,
        'aria-invalid': !!error,
        'aria-describedby': error ? errorId : undefined,
      }

      return (
        <div className="pt-0.5 pb-2.5 box-border">
          {label && (
            <label htmlFor={inputId} className="block mb-1 text-xs text-text-primary">
              {label}
            </label>
          )}
          {isTextarea ? (
            <textarea
              {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
              {...commonProps}
              rows={rows || INPUT_DEFAULT_ROWS}
              ref={ref as React.ForwardedRef<HTMLTextAreaElement>}
            />
          ) : (
            <input
              {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
              {...commonProps}
              ref={ref as React.ForwardedRef<HTMLInputElement>}
            />
          )}
          {error && (
            <p
              id={errorId}
              role="alert"
              className="mt-1 text-xs text-danger-solid"
              aria-live="polite"
            >
              {error}
            </p>
          )}
        </div>
      )
    }
  )
)

Input.displayName = 'Input'

export default Input
