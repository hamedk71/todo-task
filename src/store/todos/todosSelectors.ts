import type { RootState } from '../index'

export const selectAllTodos = (state: RootState) => state.todos.items

