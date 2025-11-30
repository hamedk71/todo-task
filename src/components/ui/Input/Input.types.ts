import { z } from 'zod'
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

export type InputVariant = 'input' | 'textarea'

export interface BaseInputProps {
  label?: string
  error?: string
  validationSchema?: z.ZodSchema<string>
  onChange?: (value: string, isValid: boolean) => void
  onValidation?: (isValid: boolean, error?: string) => void
}

export interface InputVariantProps
  extends BaseInputProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  variant?: 'input'
  rows?: never
}

export interface TextareaVariantProps
  extends BaseInputProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  variant: 'textarea'
  rows?: number
}

export type InputProps = InputVariantProps | TextareaVariantProps

export interface ValidationResult {
  isValid: boolean
  error: string
}

export interface InputRef {
  input: HTMLInputElement | HTMLTextAreaElement | null
  focus: () => void
  blur: () => void
  validate: () => ValidationResult
}

