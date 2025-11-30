import React from 'react'
import clsx from 'clsx'

interface TaskColumnProps {
  children: React.ReactNode
  className?: string
}

export const TaskColumn: React.FC<TaskColumnProps> = ({ children, className }) => {
  return (
    <div
      className={clsx(
        'w-full sm:max-w-96 lg:max-w-96 h-[40vh] sm:h-full flex flex-col pb-2 rounded-lg',
        'bg-column-gradient',
        className
      )}
    >
      <div className="px-3 sm:px-4 pt-3 sm:pt-4 flex-1 flex flex-col min-h-0">{children}</div>
    </div>
  )
}

export default TaskColumn

