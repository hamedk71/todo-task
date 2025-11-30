import React, { ReactNode } from 'react'
import clsx from 'clsx'

export interface SidebarItemProps {
  icon: ReactNode
  name: string
  isActive?: boolean
}

export const SidebarItem: React.FC<SidebarItemProps> = ({ icon, name, isActive = false }) => {
  return (
    <div className={clsx(
      'w-full h-8 sm:h-9 flex items-center mt-3 sm:mt-4 border-r-0 border-r-primary transition-[border-width,colors] duration-300 ease-in-out',
      isActive && 'border-r-[3px]'
    )}>
      <div className={clsx(
        'w-4 sm:w-5 mr-3 sm:mr-4 transition-colors duration-300 ease-in-out flex-shrink-0',
        isActive ? 'text-text-active' : 'text-text-blur group-hover:text-text-active'
      )}>
        {icon}
      </div>
      <span className={clsx(
        'text-xs sm:text-sm transition-colors duration-300 ease-in-out truncate',
        isActive ? 'text-text-active' : 'text-text-blur group-hover:text-text-active'
      )}>
        {name}
      </span>
    </div>
  )
}
