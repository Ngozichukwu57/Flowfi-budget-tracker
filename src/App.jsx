import { useReducer, useEffect, useMemo } from 'react'
import { budgetReducer, initialState } from './context/budgetReducer'
import { getTransactions } from './api/mockApi'

import Header        from './components/Header'
import FilterTabs    from './components/FilterTabs'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import Toast           from './components/Toast'

export default function App() {
  const [state, dispatch] = useReducer(budgetReducer, initialState)
  const { transactions, loading, error, editingId, filter } = state

  // Fetch all transactions on first render (GET /transactions) 
  useEffect(() => {
    async function loadData() {
      dispatch({ type: 'LOAD_START' })
      try {
        const data = await getTransactions()
        dispatch({ type: 'LOAD_SUCCESS', payload: data })
      } catch (err) {
        dispatch({ type: 'LOAD_ERROR', payload: err.message })
      }
    }
    loadData()
  }, []) 

  //  Filtered list 
  const filteredTransactions = useMemo(() => {
    if (filter === 'all') return transactions
    return transactions.filter(t => t.type === filter)
  }, [transactions, filter])

  //  Tab counts 
  const counts = useMemo(() => ({
    all:     transactions.length,
    income:  transactions.filter(t => t.type === 'income').length,
    expense: transactions.filter(t => t.type === 'expense').length,
    savings: transactions.filter(t => t.type === 'savings').length,
  }), [transactions])

  const editingItem = useMemo(
    () => transactions.find(t => t.id === editingId) ?? null,
    [transactions, editingId]
  )

  return (
    <div className="min-h-dvh max-w-md mx-auto" style={{ background: '#0A0A0F' }}>

      {/*  Balance overview  */}
      <Header transactions={transactions} loading={loading} />

      {/*  Filter tabs  */}
      <FilterTabs filter={filter} dispatch={dispatch} counts={counts} />

      {/* Add / Edit form  */}
      <div id="transaction-form">
        <TransactionForm
          dispatch={dispatch}
          editingItem={editingItem}
          onCancelEdit={() => dispatch({ type: 'CLEAR_EDITING' })}
        />
      </div>

      {/*  Transaction list  */}
      <TransactionList
        transactions={filteredTransactions}
        allCount={transactions.length}
        dispatch={dispatch}
        editingId={editingId}
        loading={loading}
      />

      {/*  Error toast  */}
      <Toast
        message={error}
        onClose={() => dispatch({ type: 'CLEAR_ERROR' })}
      />
    </div>
  )
}
