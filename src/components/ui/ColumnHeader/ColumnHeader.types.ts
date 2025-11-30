export type ColumnId = 'todo' | 'done'

export interface ColumnHeaderProps {
  title: string
  count: number
  columnId?: ColumnId
  onPlusClick?: () => void
}

