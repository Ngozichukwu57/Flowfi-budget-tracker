let store = [
  { id: '1', description: 'Monthly Salary',    amount: 4500, type: 'income',  category: 'salary',      date: '2025-06-01' },
  { id: '2', description: 'Freelance Project', amount: 850,  type: 'income',  category: 'freelance',   date: '2025-06-05' },
  { id: '3', description: 'Rent Payment',      amount: 1200, type: 'expense', category: 'housing',     date: '2025-06-02' },
  { id: '4', description: 'Grocery Run',       amount: 180,  type: 'expense', category: 'food',        date: '2025-06-06' },
  { id: '5', description: 'Netflix & Spotify', amount: 28,   type: 'expense', category: 'lifestyle',   date: '2025-06-03' },
  { id: '6', description: 'Savings Transfer',  amount: 500,  type: 'savings', category: 'savings',     date: '2025-06-04' },
]

//  simulate async network delay 
const delay = (ms = 300) => new Promise(res => setTimeout(res, ms))

//  generate a unique id 
const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)


export async function getTransactions() {
  await delay(250)
  return [...store].sort((a, b) => new Date(b.date) - new Date(a.date))
}

export async function createTransaction(payload) {
  await delay(300)

  // Basic validation 
  if (!payload.description?.trim()) throw new Error('Description is required')
  if (!payload.amount || isNaN(payload.amount) || Number(payload.amount) <= 0)
    throw new Error('Amount must be a positive number')
  if (!['income', 'expense', 'savings'].includes(payload.type))
    throw new Error('Type must be income, expense, or savings')

  const newItem = {
    id: genId(),
    description: payload.description.trim(),
    amount: Number(payload.amount),
    type: payload.type,
    category: payload.category || 'other',
    date: payload.date || new Date().toISOString().slice(0, 10),
  }

  store = [newItem, ...store]
  return newItem
}


export async function updateTransaction(id, updates) {
  await delay(300)

  const index = store.findIndex(t => t.id === id)
  if (index === -1) throw new Error(`Transaction ${id} not found`)

  const updated = {
    ...store[index],
    ...updates,
    id, 
    amount: updates.amount !== undefined ? Number(updates.amount) : store[index].amount,
  }

  store = store.map(t => (t.id === id ? updated : t))
  return updated
}


export async function deleteTransaction(id) {
  await delay(250)

  const exists = store.some(t => t.id === id)
  if (!exists) throw new Error(`Transaction ${id} not found`)

  store = store.filter(t => t.id !== id)
  return { success: true, id }
}
