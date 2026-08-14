import { contextBridge, ipcRenderer } from 'electron'
import type { Expense, ExpenseInput } from '../src/types'

const api = {
  getExpenses: (): Promise<Expense[]> => ipcRenderer.invoke('get-expenses'),
  addExpense: (expense: ExpenseInput): Promise<Expense> =>
    ipcRenderer.invoke('add-expense', expense),
  updateExpense: (id: string, expense: ExpenseInput): Promise<Expense> =>
    ipcRenderer.invoke('update-expense', id, expense),
  deleteExpense: (id: string): Promise<void> => ipcRenderer.invoke('delete-expense', id)
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.api = api
}

export type ElectronAPI = typeof api
