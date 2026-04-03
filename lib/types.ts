export type EnvelopeKey = 'food' | 'transport' | 'shopping' | 'extrasavings'

export interface EnvelopeConfig {
  key: EnvelopeKey;
  label: string;
  icon: string;
  color: string;
  bgLight: string;
  border: string;
  barColor: string;
}
export interface Income {
  id: string
  amount: number
  description: string
  source: 'salary' | 'freelance' | 'gift' | 'business' | 'other'
  date: string
}

export const INCOME_SOURCES = [
  { key: 'salary',    label: 'Salary',     icon: '💼' },
  { key: 'freelance', label: 'Freelance',  icon: '💻' },
  { key: 'gift',      label: 'Gift',       icon: '🎁' },
  { key: 'business',  label: 'Business',   icon: '🏪' },
  { key: 'other',     label: 'Other',      icon: '🌸' },
]

export const ENVELOPES: EnvelopeConfig[] = [
  { key: 'food',         label: 'Food hopping',  icon: '🍱', color: '#e07090', bgLight: '#fff0f5', border: '#f5c8d4', barColor: '#e07090' },
  { key: 'transport',    label: 'Transport',      icon: '🚌', color: '#cc4466', bgLight: '#fff0f0', border: '#f5c8c8', barColor: '#cc4466' },
  { key: 'shopping',     label: 'Shopping',       icon: '🛍️', color: '#9b70d0', bgLight: '#f5f0ff', border: '#ddd0f5', barColor: '#9b70d0' },
  { key: 'extrasavings', label: 'Extra Savings',  icon: '🪙', color: '#e8a030', bgLight: '#fffbf0', border: '#f5e4b8', barColor: '#e8a030' },
]

// Only spendable envelopes — extrasavings is calculated
export const SPENDABLE_ENVELOPES: EnvelopeKey[] = ['food', 'transport', 'shopping']

export const DEFAULT_MONTHLY_INCOME = 45000  // 👈 change this to your salary

export const DEFAULT_ALLOCATIONS: Record<EnvelopeKey, number> = {
  food:         6000,
  transport:    4000,
  shopping:     3000,
  extrasavings: 0,   // always starts at 0 — calculated automatically
}

export interface Transaction {
  id: string;
  envelope: EnvelopeKey;
  amount: number;
  note: string;
  date: string;
}
export interface MonthData {
  monthKey: string
  monthlyIncome: number
  allocations: Record<EnvelopeKey, number>
  transactions: Transaction[]
  extraSavingsCarryOver: number
  incomes: Income[]          
  rollovers: Record<EnvelopeKey, number>
}