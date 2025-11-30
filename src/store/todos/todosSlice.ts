import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Todo } from '../../services/todos/types'

type ColumnId = 'todo' | 'done'

interface TodosState {
  items: Todo[]
}

const initialState: TodosState = {
  items: [],
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Set todos from React Query - merge with existing todos instead of replacing
    setTodos: (state, action: PayloadAction<Todo[]>) => {
      // Merge new todos with existing ones, deduplicating by ID
      const existingIds = new Set(state.items.map(t => t.id))
      const newTodos = action.payload.filter(todo => !existingIds.has(todo.id))
      
      // Combine existing todos with new ones, then deduplicate
      const allTodos = [...state.items, ...newTodos]
      const uniqueTodos = allTodos.filter(
        (todo, index, self) => index === self.findIndex(t => t.id === todo.id)
      )
      
      // Only update if there are actually new todos to avoid unnecessary updates
      if (newTodos.length > 0 || state.items.length === 0) {
        state.items = uniqueTodos
      }
    },
    // Add a new todo
    addTodo: (state, action: PayloadAction<Todo>) => {
      // Check if todo already exists
      const exists = state.items.some(todo => todo.id === action.payload.id)
      if (!exists) {
        state.items.unshift(action.payload)
      }
    },
    // Update a todo
    updateTodo: (state, action: PayloadAction<Todo>) => {
      const index = state.items.findIndex((todo) => todo.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = action.payload
      }
    },
    // Delete a todo
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload)
    },
    // Reorder todos (for drag and drop)
    reorderTodos: (
      state,
      action: PayloadAction<{
        sourceIndex: number
        destinationIndex: number
        sourceDroppableId: ColumnId
        destinationDroppableId: ColumnId
      }>
    ) => {
      const { sourceIndex, destinationIndex, sourceDroppableId, destinationDroppableId } =
        action.payload

      // Create copies of arrays
      const todoItems = [...state.items.filter((todo) => !todo.completed)]
      const doneItems = [...state.items.filter((todo) => todo.completed)]

      if (sourceDroppableId === destinationDroppableId) {
        // Moving within the same column
        const items = sourceDroppableId === 'todo' ? todoItems : doneItems
        const [movedTodo] = items.splice(sourceIndex, 1)
        items.splice(destinationIndex, 0, movedTodo)
      } else {
        // Moving between different columns
        const sourceArray = sourceDroppableId === 'todo' ? todoItems : doneItems
        const destinationArray = destinationDroppableId === 'todo' ? todoItems : doneItems
        
        // Remove from source
        const [movedTodo] = sourceArray.splice(sourceIndex, 1)
        
        // Update completed status
        movedTodo.completed = destinationDroppableId === 'done'
        
        // Add to destination
        destinationArray.splice(destinationIndex, 0, movedTodo)
      }

      // Rebuild items array
      state.items = [...todoItems, ...doneItems]
    },
  },
})

export const { setTodos, addTodo, updateTodo, deleteTodo, reorderTodos } = todosSlice.actions
export default todosSlice.reducer

