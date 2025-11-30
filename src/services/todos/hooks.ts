import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { todoApi } from './api'
import { todoQueryKeys } from './queryKeys'
import type { CreateTodoRequest, UpdateTodoRequest, Todo } from './types'

// Get all todos
export const useGetTodos = () => {
  return useQuery({
    queryKey: todoQueryKeys.all,
    queryFn: async () => {
      const response = await todoApi.getAllTodos()
      return response.todos
    },
    // Ensure the query refetches when cache is updated
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  })
}

// Create a new todo
export const useCreateTodo = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateTodoRequest & { existingTodos?: Todo[] }) => {
      // Use provided existingTodos (from Redux) or fallback to React Query cache
      const existingTodos = data.existingTodos || queryClient.getQueryData<Todo[]>(todoQueryKeys.all) || []
      // Extract todoData without existingTodos
      const todoData: CreateTodoRequest = {
        todo: data.todo,
        completed: data.completed,
        userId: data.userId,
        color: data.color,
      }
      const response = await todoApi.createTodo(todoData, existingTodos)
      return response.todo
    },
    onSuccess: (newTodo) => {
      // Optimistically add to cache, ensuring no duplicates
      queryClient.setQueryData<Todo[]>(todoQueryKeys.all, (old = []) => {
        // Check if todo already exists
        const exists = old.some(todo => todo.id === newTodo.id)
        if (exists) {
          return old // Don't add duplicate
        }
        return [newTodo, ...old]
      })
    },
  })
}

// Update a todo
export const useUpdateTodo = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdateTodoRequest }) => {
      const existingTodos = queryClient.getQueryData<Todo[]>(todoQueryKeys.all) || []
      const response = await todoApi.updateTodo(id, data, existingTodos)
      return response.todo
    },
    onSuccess: (updatedTodo) => {
      // Optimistically update in cache
      queryClient.setQueryData<Todo[]>(todoQueryKeys.all, (old = []) => {
        return old.map((todo) =>
          todo.id === updatedTodo.id ? updatedTodo : todo
        )
      })
    },
  })
}

// Delete a todo
export const useDeleteTodo = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      const existingTodos = queryClient.getQueryData<Todo[]>(todoQueryKeys.all) || []
      await todoApi.deleteTodo(id, existingTodos)
      return id
    },
    onSuccess: (deletedId) => {
      // Optimistically remove from cache
      queryClient.setQueryData<Todo[]>(todoQueryKeys.all, (old = []) => {
        return old.filter((todo) => todo.id !== deletedId)
      })
    },
  })
}

