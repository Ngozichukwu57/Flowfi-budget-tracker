export const initialState = {
  transactions: [],   
  loading: false,     
  error: null,       
  editingId: null,    
  filter: 'all',      
}

export function budgetReducer(state, action) {
  switch (action.type) {

    //  Loading states 
    case 'LOAD_START':
      return { ...state, loading: true, error: null }

    case 'LOAD_SUCCESS':
      return { ...state, loading: false, transactions: action.payload }

    case 'LOAD_ERROR':
      return { ...state, loading: false, error: action.payload }

    //  CRUD actions 
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      }

    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        editingId: null,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      }

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      }

    //  Edit mode 
    case 'SET_EDITING':
      return { ...state, editingId: action.payload }

    case 'CLEAR_EDITING':
      return { ...state, editingId: null }

    //  Filter tab 
    case 'SET_FILTER':
      return { ...state, filter: action.payload }

    //  Error handling 
    case 'API_ERROR':
      return { ...state, loading: false, error: action.payload }

    case 'CLEAR_ERROR':
      return { ...state, error: null }

    default:
      console.warn(`[budgetReducer] Unknown action: "${action.type}"`)
      return state
  }
}

export function selectBalance(transactions) {
  return transactions.reduce((sum, t) => {
    if (t.type === 'income')  return sum + t.amount
    if (t.type === 'expense') return sum - t.amount
    return sum 
  }, 0)
}

/** Sum of all income entries */
export function selectTotalIncome(transactions) {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
}

/** Sum of all expense entries */
export function selectTotalExpenses(transactions) {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
}

/** Sum of all savings entries */
export function selectTotalSavings(transactions) {
  return transactions
    .filter(t => t.type === 'savings')
    .reduce((sum, t) => sum + t.amount, 0)
}

/** Savings rate as a percentage of total income */
export function selectSavingsRate(transactions) {
  const income  = selectTotalIncome(transactions)
  const savings = selectTotalSavings(transactions)
  if (income === 0) return 0
  return Math.round((savings / income) * 100)
}
