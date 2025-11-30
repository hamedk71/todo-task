import React from 'react'
import { NavLink } from 'react-router-dom'
import { SidebarItem } from './SidebarItem'
import { ComponentType } from 'react'

interface SidebarNavItemProps {
  icon: ComponentType
  name: string
  path: string
  end?: boolean
}

export const SidebarNavItem: React.FC<SidebarNavItemProps> = ({ icon: Icon, name, path, end }) => {
  return (
    <NavLink
      to={path}
      end={end}
      className={({ isActive }) =>
        `block no-underline group transition-all duration-200 ease-in-out hover:bg-bg-hover rounded-l-lg py-1 ${
          isActive ? 'bg-bg-active' : ''
        }`
      }
    >
      {({ isActive }) => (
        <SidebarItem icon={<Icon />} name={name} isActive={isActive} />
      )}
    </NavLink>
  )
}
