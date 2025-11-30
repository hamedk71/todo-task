import React, { memo, useId } from 'react'
import clsx from 'clsx'
import type { ColorPickerProps, ColorOption } from './ColorPicker.types'
import { DEFAULT_COLORS } from './ColorPicker.types'

export const ColorPicker = memo<ColorPickerProps>(
  ({ value, onChange, error, label, colors = DEFAULT_COLORS, className = '', name, id, ...props }) => {
    const generatedId = useId()
    const colorPickerId = id || generatedId
    const errorId = `${colorPickerId}-error`

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedColor = e.target.value as ColorOption
      onChange?.(selectedColor)
    }

    return (
      <div className={clsx('pt-0.5 pb-2.5 box-border', className)}>
        {label && (
          <label htmlFor={colorPickerId} className="block mb-1 text-xs text-text-primary">
            {label}
          </label>
        )}
        <div
          className={clsx(
            'flex flex-wrap justify-start gap-2.5 p-1.5 w-full rounded-md transition-all duration-200 border border-dashed',
            error ? 'border-danger-solid' : 'border-transparent'
          )}
        >
          {colors.map((color) => {
            const inputId = `${colorPickerId}-${color}`
            const isSelected = value === color

            return (
              <div key={color} className="relative">
                <input
                  {...props}
                  type="radio"
                  name={name || colorPickerId}
                  id={inputId}
                  value={color}
                  checked={isSelected}
                  onChange={handleChange}
                  className="sr-only"
                  aria-invalid={!!error}
                  aria-describedby={error ? errorId : undefined}
                />
                <label
                  htmlFor={inputId}
                  className={clsx(
                    'block w-3.5 h-3.5 rounded-full cursor-pointer transition-all duration-200 ease-in-out',
                    `bg-picker-${color}`,
                    'hover:scale-110',
                    isSelected && 'ring-2 ring-offset-2 ring-gray-300'
                  )}
                  aria-label={`Select ${color} color`}
                />
              </div>
            )
          })}
        </div>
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

ColorPicker.displayName = 'ColorPicker'

export default ColorPicker

