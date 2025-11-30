import React from 'react'
import clsx from 'clsx'

export interface MenuProps {
  className?: string
  width?: number | string
  height?: number | string
}

const Menu: React.FC<MenuProps> = ({ 
  className, 
  width = 24, 
  height = 24 
}) => {
  return (
    <svg 
      className={clsx(className)} 
      width={width} 
      height={height} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M3 12H21M3 6H21M3 18H21" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Menu

