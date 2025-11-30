import type { InputHTMLAttributes } from 'react'

export type ColorOption = 'red' | 'green' | 'yellow' | 'orange' | 'blue' | 'violet' | 'pink'

export const DEFAULT_COLORS: ColorOption[] = ['red', 'green', 'yellow', 'orange', 'blue', 'violet', 'pink']

export interface ColorPickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  value?: ColorOption
  onChange?: (color: ColorOption) => void
  error?: string
  label?: string
  colors?: ColorOption[]
}

