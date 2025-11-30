import React from 'react'
import clsx from 'clsx'

export interface PlusProps {
  className?: string
  width?: number | string
  height?: number | string
}

const Plus: React.FC<PlusProps> = ({
  className,
  width = 24,
  height = 24,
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.5 2C10.5 1.44772 10.9477 1 11.5 1H12.5C13.0523 1 13.5 1.44772 13.5 2V10.5H22C22.5523 10.5 23 10.9477 23 11.5V12.5C23 13.0523 22.5523 13.5 22 13.5H13.5V22C13.5 22.5523 13.0523 23 12.5 23H11.5C10.9477 23 10.5 22.5523 10.5 22V13.5H2C1.44772 13.5 1 13.0523 1 12.5V11.5C1 10.9477 1.44772 10.5 2 10.5H10.5V2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default Plus
