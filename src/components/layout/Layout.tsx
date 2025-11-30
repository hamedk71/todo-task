import React, { ReactNode, useState } from 'react'
import { Sidebar } from './Sidebar'
import { MobileMenu } from './MobileMenu'
import { Menu } from '@/assets/icons'
import { Button } from '@/components'

interface LayoutProps {
  children: ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Mobile Menu Button - only visible on mobile */}
      <Button
        onClick={() => setIsMobileMenuOpen(true)}
        variant="ghost"
        size="sm"
        className="lg:hidden fixed top-4 left-4 z-50 p-2 border border-border-light shadow-sm"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6 text-text-focus" />
      </Button>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <Sidebar />

      {/* Main content */}
      <main className="flex-1 w-full lg:w-auto overflow-y-auto min-w-0 pt-16 lg:pt-0">
        {children}
      </main>
    </div>
  )
}
