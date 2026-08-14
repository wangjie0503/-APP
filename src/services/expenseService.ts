import type { Expense, ExpenseInput } from '@/types'

export async function getExpenses(): Promise<Expense[]> {
  return window.api.getExpenses()
}

export async function addExpense(expense: ExpenseInput): Promise<Expense> {
  return window.api.addExpense(expense)
}

export async function updateExpense(id: string, expense: ExpenseInput): Promise<Expense> {
  return window.api.updateExpense(id, expense)
}

export async function deleteExpense(id: string): Promise<void> {
  return window.api.deleteExpense(id)
}
