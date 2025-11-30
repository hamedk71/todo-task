import React, { memo, useEffect, useCallback } from 'react'
import clsx from 'clsx'
import Button from '../Button'
import type { ModalProps } from './Modal.types'

const Modal = memo<ModalProps>(
  ({
    isOpen,
    onClose,
    onConfirm,
    title = 'Confirm Action',
    message,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    confirmVariant = 'primary',
    isLoading = false,
    children,
  }) => {
    // Handle ESC key to close modal
    useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && isOpen && !isLoading) {
          onClose()
        }
      }

      if (isOpen) {
        document.addEventListener('keydown', handleEscape)
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden'
      }

      return () => {
        document.removeEventListener('keydown', handleEscape)
        document.body.style.overflow = 'unset'
      }
    }, [isOpen, onClose, isLoading])

    // Handle backdrop click
    const handleBackdropClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget && !isLoading) {
          onClose()
        }
      },
      [onClose, isLoading]
    )

    if (!isOpen) return null

    return (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        onClick={handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300" />

        {/* Modal Content */}
        <div
          className={clsx(
            'relative w-full max-w-md',
            'bg-bg-secondary',
            'border border-dashed border-primary-border',
            'rounded-lg',
            'shadow-lg',
            'transition-all duration-300',
            'transform',
            isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4">
            {title && (
              <h2
                id="modal-title"
                className="text-lg sm:text-xl font-semibold text-text-focus mb-2"
              >
                {title}
              </h2>
            )}
            {message && (
              <p className="text-sm sm:text-base text-text-secondary">
                {message}
              </p>
            )}
            {children && <div className="mt-4">{children}</div>}
          </div>

          {/* Footer */}
          <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-3 sm:pt-4 flex flex-col sm:flex-row gap-2 sm:gap-3 justify-end border-t border-dashed border-primary-border">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              disabled={isLoading}
              fullWidth
            >
              {cancelText}
            </Button>
            <Button
              variant={confirmVariant}
              size="sm"
              onClick={onConfirm}
              disabled={isLoading}
              isLoading={isLoading}
              fullWidth
            >
              {confirmText}
            </Button>
          </div>
        </div>
      </div>
    )
  }
)

Modal.displayName = 'Modal'

export default Modal

