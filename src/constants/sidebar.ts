import { Home, Calendar, Task, Settings, Logout } from '@/assets/icons'
import { ComponentType } from 'react'

export interface SidebarNavItem {
  icon: ComponentType
  name: string
  path: string
}

export const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = [
  {
    icon: Home,
    name: 'Home',
    path: '/',
  },
  {
    icon: Task,
    name: 'Tasks',
    path: '/tasks',
  },
  {
    icon: Calendar,
    name: 'Calendar',
    path: '/calendar',
  },
]

export const SIDEBAR_BOTTOM_ITEMS: SidebarNavItem[] = [
  {
    icon: Settings,
    name: 'Settings',
    path: '/settings',
  },
  {
    icon: Logout,
    name: 'Log out',
    path: '/logout',
  },
]

