import Store from 'electron-store'
import type { Expense, ExpenseInput } from '../src/types'

interface StoreSchema {
  expenses: Expense[]
}

const store = new Store<StoreSchema>(
  {
    name: 'expenses-data',
    defaults: {
      expenses: []
    }
  } as any
)

export const expenseStore = {
  getExpenses(): Expense[] {
    return store.get('expenses', []) as Expense[]
  },

  addExpense(input: ExpenseInput): Expense {
    const now = new Date().toISOString()
    const expense: Expense = {
      ...input,
      id: generateId(),
      createdAt: now,
      updatedAt: now
    }
    const expenses = this.getExpenses()
    expenses.unshift(expense)
    store.set('expenses', expenses)
    return expense
  },

  updateExpense(id: string, input: ExpenseInput): Expense {
    const expenses = this.getExpenses()
    const index = expenses.findIndex((e) => e.id === id)
    if (index === -1) {
      throw new Error(`Expense not found: ${id}`)
    }
    const updated: Expense = {
      ...expenses[index],
      ...input,
      id,
      updatedAt: new Date().toISOString()
    }
    expenses[index] = updated
    store.set('expenses', expenses)
    return updated
  },

  deleteExpense(id: string): void {
    const expenses = this.getExpenses().filter((e) => e.id !== id)
    store.set('expenses', expenses)
  }
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
