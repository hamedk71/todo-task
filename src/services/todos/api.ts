import apiClient from '../api'
import type {
  CreateTodoRequest,
  UpdateTodoRequest,
  TodosResponse,
  TodoResponse,
  Todo,
} from './types'

// Helper to generate a unique ID for new todos
const generateId = (existingTodos: Todo[]): number => {
  const maxId =
    existingTodos.length > 0 ? Math.max(...existingTodos.map(t => t.id)) : 0
  return maxId + 1
}

// Todo API Service Functions
// Note: Persistence is now handled by Redux Persist
export const todoApi = {
  // GET all todos from DummyJSON API
  getAllTodos: async (): Promise<TodosResponse> => {
    const response = await apiClient.get<TodosResponse>('/todos')
    return response.data
  },

  // POST a new todo
  createTodo: async (
    data: CreateTodoRequest,
    existingTodos: Todo[] = []
  ): Promise<TodoResponse> => {
    try {
      // Make actual API call to create the todo
      const response = await apiClient.post<Todo>('/todos/add', {
        todo: data.todo,
        completed: data.completed || false,
        userId: data.userId || 1,
      })

      // Ensure the ID is unique - if API returns duplicate ID, generate a new one
      let todoId = response.data.id
      const maxExistingId = existingTodos.length > 0 
        ? Math.max(...existingTodos.map(t => t.id)) 
        : 0
      
      // If API returns an ID that already exists or is less than existing max, generate new one
      if (existingTodos.some(t => t.id === todoId) || todoId <= maxExistingId) {
        todoId = maxExistingId + 1
      }

      // Add color to the response since API doesn't return it
      const newTodo: Todo = {
        ...response.data,
        id: todoId,
        color: data.color || 'blue',
      }

      return {
        todo: newTodo,
      }
    } catch (error) {
      // Fallback: create locally if API call fails
      const newTodo: Todo = {
        id: generateId(existingTodos),
        todo: data.todo,
        completed: data.completed || false,
        userId: data.userId || 1,
        color: data.color || 'blue',
      }

      return {
        todo: newTodo,
      }
    }
  },

  // DELETE a todo
  deleteTodo: async (
    id: number,
    existingTodos: Todo[]
  ): Promise<TodoResponse> => {
    // Make actual API call to delete the todo
    await apiClient.delete(`/todos/${id}`)

    // Find the todo that was deleted
    const todoToDelete = existingTodos.find(t => t.id === id)

    if (!todoToDelete) {
      throw new Error(`Todo with id ${id} not found`)
    }

    return {
      todo: todoToDelete,
    }
  },

  // PATCH a todo (partial update)
  updateTodo: async (
    id: number,
    data: UpdateTodoRequest,
    existingTodos: Todo[]
  ): Promise<TodoResponse> => {
    try {
      // Make actual API call to update the todo (PATCH for partial updates)
      const response = await apiClient.patch<Todo>(`/todos/${id}`, data)

      // Return the updated todo from API
      return {
        todo: response.data,
      }
    } catch (error) {
      // Fallback: update locally if API call fails
      const todoIndex = existingTodos.findIndex(t => t.id === id)

      if (todoIndex === -1) {
        throw new Error(`Todo with id ${id} not found`)
      }

      const updatedTodo: Todo = {
        ...existingTodos[todoIndex],
        ...data,
      }

      return {
        todo: updatedTodo,
      }
    }
  },
}
