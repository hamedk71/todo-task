import type { ColorOption } from '../../components/ui/ColorPicker'

// Todo API Types
export interface Todo {
  id: number
  todo: string
  completed: boolean
  userId: number
  color?: ColorOption
}

export interface CreateTodoRequest {
  todo: string
  completed?: boolean
  userId?: number
  color?: ColorOption
}

export interface UpdateTodoRequest {
  todo?: string
  completed?: boolean
  color?: ColorOption
}

export interface TodosResponse {
  todos: Todo[]
  total: number
  skip: number
  limit: number
}

export interface TodoResponse {
  todo: Todo
}

