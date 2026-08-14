import { create } from 'zustand'
import type { Expense, ExpenseInput, StatisticsPeriod } from '@/types'
import * as expenseService from '@/services/expenseService'

interface AppState {
  expenses: Expense[]
  loading: boolean
  currentPeriod: StatisticsPeriod
  fetchExpenses: () => Promise<void>
  addExpense: (input: ExpenseInput) => Promise<void>
  deleteExpense: (id: string) => Promise<void>
  setCurrentPeriod: (period: StatisticsPeriod) => void
}

export const useAppStore = create<AppState>((set, get) => ({
  expenses: [],
  loading: false,
  currentPeriod: 'month',

  fetchExpenses: async () => {
    set({ loading: true })
    try {
      const expenses = await expenseService.getExpenses()
      set({ expenses, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  addExpense: async (input) => {
    await expenseService.addExpense(input)
    await get().fetchExpenses()
  },

  deleteExpense: async (id) => {
    await expenseService.deleteExpense(id)
    await get().fetchExpenses()
  },

  setCurrentPeriod: (period) => set({ currentPeriod: period })
}))
