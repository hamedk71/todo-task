import React from 'react'
import { Link } from 'react-router-dom'
import { SidebarItem } from './SidebarItem'
import { SidebarNavItem } from './SidebarNavItem'
import { SidebarHeader } from './SidebarHeader'
import { SIDEBAR_NAV_ITEMS, SIDEBAR_BOTTOM_ITEMS } from '@/constants/sidebar'
import clsx from 'clsx'

export const Sidebar: React.FC = () => {
  return (
    <aside
      className={clsx(
        'flex-col',
        'w-[20%] max-w-72',
        'h-screen',
        'bg-bg-primary pt-8 sm:pt-12 pb-4 lg:pb-0 pl-4 sm:pl-6',
        'border-r border-border-light',
        'hidden lg:flex',
        'flex-shrink-0'
      )}
    >
      <div className="flex-1 flex flex-col overflow-y-auto">
        <SidebarHeader />
        
        <nav className="mt-4 sm:mt-6">
          {SIDEBAR_NAV_ITEMS.map(({ icon, name, path }) => (
            <SidebarNavItem
              key={path}
              icon={icon}
              name={name}
              path={path}
              end={path === '/'}
            />
          ))}
        </nav>
      </div>

      <div className="mt-auto pb-4 sm:pb-6">
        {SIDEBAR_BOTTOM_ITEMS.map(({ icon: Icon, name, path }) => (
          <Link 
            key={path} 
            to={path} 
            className="block no-underline"
          >
            <SidebarItem icon={<Icon />} name={name} />
          </Link>
        ))}
      </div>
    </aside>
  )
}
