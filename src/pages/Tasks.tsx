import React, { useState, useEffect } from 'react'
import {
  DragDropContext,
  Droppable,
  type DropResult,
  type DragUpdate,
} from 'react-beautiful-dnd'
import { z } from 'zod'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { ColorPicker, type ColorOption } from '../components/ui/ColorPicker'
import { TaskColumn, TaskCard } from '../features/tasks'
import { ColumnHeader, type ColumnId } from '../components/ui/ColumnHeader'
import { useAppDispatch, useAppSelector } from '../store/storeHooks'
import {
  selectAllTodos,
  setTodos,
  addTodo,
  reorderTodos,
  deleteTodo,
} from '../store/todos'
import {
  useGetTodos,
  useCreateTodo,
  useUpdateTodo,
  useDeleteTodo,
} from '../services/todos'
import type { Todo } from '../services/todos'
import { Delete } from '../assets/icons'
import { Modal } from '../components/ui/Modal'
import clsx from 'clsx'

export const Tasks: React.FC = () => {
  const [title, setTitle] = useState('')
  const [titleError, setTitleError] = useState('')
  const [isFormValid, setIsFormValid] = useState(false)
  const [showTodoForm, setShowTodoForm] = useState(false)
  const [todoColor, setTodoColor] = useState<ColorOption>('blue')
  const [isDragging, setIsDragging] = useState(false)
  const [deleteZoneHovered, setDeleteZoneHovered] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [todoToDelete, setTodoToDelete] = useState<Todo | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Redux state management
  const dispatch = useAppDispatch()
  const todos = useAppSelector(selectAllTodos)

  // React Query for API fetching
  const { data: apiTodos, isLoading, error } = useGetTodos()
  const { mutate: createTodoApi, isPending: isCreating } = useCreateTodo()
  const { mutate: updateTodoApi } = useUpdateTodo()
  const { mutate: deleteTodoApi, isPending: isDeleting } = useDeleteTodo()

  // Sync React Query data to Redux - only sync when there are actual changes
  useEffect(() => {
    if (apiTodos && apiTodos.length > 0) {
      // Only sync if Redux is empty (initial load) or if there are new todos
      const hasNewTodos = apiTodos.some(
        apiTodo => !todos.some(todo => todo.id === apiTodo.id)
      )

      if (todos.length === 0 || hasNewTodos) {
        dispatch(setTodos(apiTodos))
      }
    }
  }, [apiTodos, todos, dispatch])

  const titleSchema = z.string().min(1, 'Title cannot be empty')

  const handleTodoFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isFormValid && title.trim()) {
      const todoTitle = title.trim()
      // Reset form immediately to prevent double submission
      setTitle('')
      setTitleError('')
      setIsFormValid(false)
      setShowTodoForm(false)
      const colorToUse = todoColor
      setTodoColor('blue')

      createTodoApi(
        { todo: todoTitle, color: colorToUse, existingTodos: todos },
        {
          onSuccess: newTodo => {
            // React Query cache is already updated optimistically
            // Also add to Redux immediately for instant UI update
            dispatch(addTodo(newTodo))
          },
          onError: () => {
            // Error handled silently - form already reset
          },
        }
      )
    }
  }

  const handlePlusClick = () => {
    if (!showTodoForm) {
      // Reset form state when opening
      setTitle('')
      setTitleError('')
      setIsFormValid(false)
      setTodoColor('blue')
    }
    setShowTodoForm(!showTodoForm)
  }

  const handleDragStart = () => {
    setIsDragging(true)
  }

  const handleDragUpdate = (update: DragUpdate) => {
    if (update.destination?.droppableId === 'delete-zone') {
      setDeleteZoneHovered(true)
    } else {
      setDeleteZoneHovered(false)
    }
  }

  const handleDragEnd = (result: DropResult) => {
    setIsDragging(false)
    setDeleteZoneHovered(false)

    if (!result.destination) return

    const { source, destination } = result

    // Handle delete zone drop
    if (destination.droppableId === 'delete-zone') {
      const isValidColumnId = (id: string): id is ColumnId => {
        return id === 'todo' || id === 'done'
      }

      if (!isValidColumnId(source.droppableId)) {
        return
      }

      const currentTodoItems = todos.filter(todo => !todo.completed)
      const currentDoneItems = todos.filter(todo => todo.completed)
      const sourceItems =
        source.droppableId === 'todo' ? currentTodoItems : currentDoneItems
      const draggedTodo = sourceItems[source.index]

      // Show delete confirmation modal
      setTodoToDelete(draggedTodo)
      setShowDeleteModal(true)

      return
    }

    if (
      source.index === destination.index &&
      source.droppableId === destination.droppableId
    ) {
      return
    }

    // Type guard to ensure droppableId is a valid ColumnId
    const isValidColumnId = (id: string): id is ColumnId => {
      return id === 'todo' || id === 'done'
    }

    if (
      !isValidColumnId(source.droppableId) ||
      !isValidColumnId(destination.droppableId)
    ) {
      return
    }

    // Update Redux state for reordering
    dispatch(
      reorderTodos({
        sourceIndex: source.index,
        destinationIndex: destination.index,
        sourceDroppableId: source.droppableId,
        destinationDroppableId: destination.droppableId,
      })
    )

    // If moving between columns, also update via API
    if (source.droppableId !== destination.droppableId) {
      const currentTodoItems = todos.filter(todo => !todo.completed)
      const currentDoneItems = todos.filter(todo => todo.completed)
      const sourceItems =
        source.droppableId === 'todo' ? currentTodoItems : currentDoneItems
      const draggedTodo = sourceItems[source.index]

      updateTodoApi(
        {
          id: draggedTodo.id,
          data: { completed: destination.droppableId === 'done' },
        },
        {
          onSuccess: () => {
            // Todo status updated successfully
          },
          onError: () => {
            // Error handled silently
          },
        }
      )
    }
  }

  const handleConfirmDelete = () => {
    if (!todoToDelete) return

    // Delete via API (React Query handles optimistic updates)
    deleteTodoApi(todoToDelete.id, {
      onSuccess: () => {
        // Delete from Redux state after successful API call
        dispatch(deleteTodo(todoToDelete.id))
        setShowDeleteModal(false)
        setTodoToDelete(null)
      },
      onError: () => {
        // Error handled silently
        setShowDeleteModal(false)
        setTodoToDelete(null)
      },
    })
  }

  const handleCloseDeleteModal = () => {
    if (!isDeleting) {
      setShowDeleteModal(false)
      setTodoToDelete(null)
    }
  }

  // Filter todos based on search query
  const filteredTodos = todos.filter(todo => {
    if (!searchQuery.trim()) return true
    return todo.todo.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const todoItems = filteredTodos.filter(todo => !todo.completed)
  const doneItems = filteredTodos.filter(todo => todo.completed)

  const columns: Array<{ id: ColumnId; title: string; items: Todo[] }> = [
    { id: 'todo', title: 'Todo', items: todoItems },
    { id: 'done', title: 'Done', items: doneItems },
  ]

  return (
    <div className="p-4 sm:p-6 lg:p-8 h-full flex flex-col">
      <div className="flex items-center justify-between max-md:flex-col max-md:gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-focus mb-4 sm:mb-6 lg:mb-8">
          Tasks
        </h1>

        <div className="mb-4 sm:mb-6 max-w-md w-full">
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={val => setSearchQuery(val)}
          />
        </div>
      </div>

      {/* Search Input */}

      {error && (
        <div className="mb-4 sm:mb-6 bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4">
          <p className="text-sm sm:text-base text-red-600">
            {error instanceof Error ? error.message : 'An error occurred'}
          </p>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-8">
          <p className="text-sm sm:text-base text-text-secondary">
            Loading todos...
          </p>
        </div>
      ) : (
        <DragDropContext
          onDragStart={handleDragStart}
          onDragUpdate={handleDragUpdate}
          onDragEnd={handleDragEnd}
        >
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 justify-start items-stretch sm:items-start flex-1 min-h-0">
            {columns.map((column, columnIndex) => (
              <React.Fragment key={column.id}>
                <TaskColumn className="relative">
                  <ColumnHeader
                    title={column.title}
                    count={column.items.length}
                    columnId={column.id}
                    onPlusClick={
                      column.id === 'todo' ? handlePlusClick : undefined
                    }
                  />
                  {column.id === 'todo' && (
                    <div
                      className={clsx(
                        'mb-4 overflow-hidden transition-all duration-700 ease-in-out',
                        showTodoForm ? 'max-h-[600px]' : 'max-h-0'
                      )}
                    >
                      <div
                        className={clsx(
                          'rounded-lg transition-all duration-700 ease-in-out',
                          showTodoForm ? 'opacity-100' : 'opacity-0'
                        )}
                      >
                        <form
                          onSubmit={handleTodoFormSubmit}
                          className="space-y-3 sm:space-y-4"
                          key={showTodoForm ? 'form-open' : 'form-closed'}
                        >
                          <Input
                            key={`todo-input-${showTodoForm}`}
                            label="Todo Title"
                            placeholder="Enter todo title"
                            value={title}
                            error={titleError}
                            validationSchema={titleSchema}
                            onChange={val => {
                              setTitle(val)
                            }}
                            onValidation={(valid, err) => {
                              setIsFormValid(valid)
                              setTitleError(err || '')
                            }}
                            required
                          />
                          <ColorPicker
                            label="Color"
                            value={todoColor}
                            onChange={setTodoColor}
                          />
                          <div className="flex flex-col sm:flex-row gap-2">
                            <Button
                              fullWidth
                              type="submit"
                              size="sm"
                              variant="primary"
                              disabled={!isFormValid || isCreating}
                              isLoading={isCreating}
                            >
                              {isCreating ? 'Adding...' : 'Add Todo'}
                            </Button>
                            <Button
                              fullWidth
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setShowTodoForm(false)
                                setTitle('')
                                setTitleError('')
                                setIsFormValid(false)
                                setTodoColor('blue')
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={clsx(
                          'flex-1 rounded-xl border border-dashed overflow-y-auto overflow-x-hidden transition-all duration-300 min-h-0',
                          snapshot.isDraggingOver
                            ? 'border-primary-border'
                            : 'border-transparent',
                          '[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'
                        )}
                      >
                        {column.items.length === 0 ? (
                          <p className="text-sm text-text-blur text-center py-8 px-2">
                            No {column.title.toLowerCase()} items
                          </p>
                        ) : (
                          column.items.map((todo, index) => (
                            <TaskCard
                              key={`${column.id}-${todo.id}-${index}`}
                              todo={todo}
                              index={index}
                            />
                          ))
                        )}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </TaskColumn>
                {/* Delete zone between columns */}
                {columnIndex < columns.length - 1 && (
                  <div className="relative flex-shrink-0 w-full h-4 sm:w-0 sm:h-full">
                    <Droppable droppableId="delete-zone">
                      {(provided, snapshot) => (
                        <>
                          <div
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            className={clsx(
                              'absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2',
                              'w-16 sm:w-20 h-16 sm:h-20 flex items-center justify-center',
                              'transition-opacity duration-200 z-50',
                              isDragging
                                ? 'opacity-100 pointer-events-auto'
                                : 'opacity-0 pointer-events-none',
                              snapshot.isDraggingOver &&
                                'bg-red-500/30 rounded-full'
                            )}
                          >
                            <div
                              className={clsx(
                                'w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-200',
                                'origin-center',
                                snapshot.isDraggingOver
                                  ? 'bg-red-500/30 scale-110'
                                  : 'bg-transparent scale-100',
                                deleteZoneHovered && 'bg-red-500/30'
                              )}
                            >
                              <Delete
                                className={clsx(
                                  'transition-colors duration-200',
                                  snapshot.isDraggingOver || deleteZoneHovered
                                    ? 'text-red-500'
                                    : 'text-red-400'
                                )}
                                width={28}
                                height={28}
                              />
                            </div>
                          </div>
                          <div className="hidden">{provided.placeholder}</div>
                        </>
                      )}
                    </Droppable>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </DragDropContext>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        title="Delete Task"
        message={
          todoToDelete
            ? `Are you sure you want to delete "${todoToDelete.todo}"? This action cannot be undone.`
            : 'Are you sure you want to delete this task? This action cannot be undone.'
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        isLoading={isDeleting}
      />
    </div>
  )
}
