import React from 'react'
import { Draggable } from 'react-beautiful-dnd'
import clsx from 'clsx'
import type { Todo } from '../../../services/todos'

interface TaskCardProps {
  todo: Todo
  index: number
}

export const TaskCard: React.FC<TaskCardProps> = ({
  todo,
  index,
}) => {
  const color = todo.color || 'blue'
  return (
    <Draggable draggableId={todo.id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={clsx(
            'mb-2 sm:mb-3 p-2.5 sm:p-3 rounded-lg border border-dashed',
            'bg-bg-secondary cursor-grab active:cursor-grabbing select-none',
            'transition-[box-shadow,opacity,border-color,background-color] duration-200',
            snapshot.isDragging && 'shadow-lg opacity-90',
            todo.completed && 'opacity-60'
          )}
        >
          <div className="flex items-start gap-2 mb-2">
            <div
              className={clsx(
                'w-3 h-3 rounded-full flex-shrink-0 mt-0.5',
                `bg-picker-${color}`
              )}
              aria-label={`${color} color indicator`}
            />
            <p
              className={clsx(
                'flex-1 text-xs sm:text-sm text-text-focus break-words',
                todo.completed && 'line-through text-text-blur'
              )}
            >
              {todo.todo}
            </p>
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default TaskCard

