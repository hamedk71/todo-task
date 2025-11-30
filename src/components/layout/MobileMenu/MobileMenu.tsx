import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SidebarItem } from '../Sidebar/SidebarItem'
import { SidebarNavItem } from '../Sidebar/SidebarNavItem'
import { SidebarHeader } from '../Sidebar/SidebarHeader'
import { SIDEBAR_NAV_ITEMS, SIDEBAR_BOTTOM_ITEMS } from '@/constants/sidebar'
import { Button } from '@/components'
import clsx from 'clsx'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const location = useLocation()

  // Close menu when route changes
  useEffect(() => {
    if (isOpen) {
      onClose()
    }
  }, [location.pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  return (
    <>
      {/* Backdrop */}
      <div
        className={clsx(
          'fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 lg:hidden',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Drawer */}
      <aside
        className={clsx(
          'fixed top-0 left-0 h-full w-[280px] max-w-[85vw]',
          'bg-bg-primary z-50',
          'flex flex-col',
          'shadow-xl',
          'transform transition-transform duration-300 ease-in-out lg:hidden',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Close Button */}
        <Button
          onClick={onClose}
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4 p-2"
          aria-label="Close menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </Button>

        <div className="flex-1 flex flex-col overflow-y-auto pt-8 pb-4 pl-4 pr-4">
          <SidebarHeader />
          
          <nav className="mt-6">
            {SIDEBAR_NAV_ITEMS.map(({ icon, name, path }) => (
              <div key={path} onClick={onClose}>
                <SidebarNavItem
                  icon={icon}
                  name={name}
                  path={path}
                  end={path === '/'}
                />
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-auto pb-6 pl-4 pr-4">
          {SIDEBAR_BOTTOM_ITEMS.map(({ icon: Icon, name, path }) => (
            <div key={path} onClick={onClose}>
              <Link 
                to={path} 
                className="block no-underline"
              >
                <SidebarItem icon={<Icon />} name={name} />
              </Link>
            </div>
          ))}
        </div>
      </aside>
    </>
  )
}

