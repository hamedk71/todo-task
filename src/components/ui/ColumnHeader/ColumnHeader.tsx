import { Button } from '@/components'
import React from 'react'
import { Plus } from '@/assets/icons'
import type { ColumnHeaderProps } from './ColumnHeader.types'

export const ColumnHeader: React.FC<ColumnHeaderProps> = ({ title, count, columnId, onPlusClick }) => {
  const isTodoSection = columnId === 'todo'
  
  return (
    <div className="mb-3 sm:mb-4 flex justify-between items-center">
      <div>
        <h3 className="text-sm sm:text-base font-normal text-text-focus mb-0 sm:mb-1">{title}</h3>
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2">
        <div className="bg-primary/20 text-primary py-1 sm:py-1.5 px-1.5 sm:px-2 text-xs rounded-md font-medium">
          {count}
        </div>
        {isTodoSection && (
          <Button className="!p-1.5 sm:!p-2" variant="fade" size="sm" onClick={onPlusClick}>
            <Plus className="w-3 h-3 text-primary" />
          </Button>
        )}
      </div>
    </div>
  )
}

export default ColumnHeader
