export interface Expense {
  id: string
  amount: number
  categoryLevel1: string
  categoryLevel2: string
  date: string
  note: string
  createdAt: string
  updatedAt: string
}

export interface ExpenseInput {
  amount: number
  categoryLevel1: string
  categoryLevel2: string
  date: string
  note: string
}

export interface Category {
  id: string
  name: string
  level: 1 | 2
  parentId: string | null
  icon?: string
}

export type StatisticsPeriod = 'day' | 'week' | 'month' | 'year'

export interface CategorySummary {
  name: string
  amount: number
  percentage: number
}

export interface StatisticsResult {
  total: number
  count: number
  categorySummaries: CategorySummary[]
}

declare global {
  interface Window {
    api: {
      getExpenses: () => Promise<Expense[]>
      addExpense: (expense: ExpenseInput) => Promise<Expense>
      updateExpense: (id: string, expense: ExpenseInput) => Promise<Expense>
      deleteExpense: (id: string) => Promise<void>
    }
  }
}
