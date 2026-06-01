import { useState } from 'react'
import { deleteTransaction } from '../api/mockApi'
import { formatCurrency } from './Header'

// Type visual config 
const TYPE_CONFIG = {
  income:  { color: '#00E5BF', bg: '#00E5BF12', sign: '+', icon: '↑' },
  expense: { color: '#FF4D6A', bg: '#FF4D6A12', sign: '-', icon: '↓' },
  savings: { color: '#FFB830', bg: '#FFB83012', sign: '',  icon: '⊕' },
}

//  Category emoji map 
const CAT_EMOJI = {
  salary: '💼', freelance: '💻', investment: '📈', bonus: '🎯',
  housing: '🏠', food: '🛒', transport: '🚗', health: '❤️',
  lifestyle: '✨', utilities: '⚡', savings: '🏦',
  'emergency fund': '🛡️', other: '•',
}

//  Format date label 
function formatDateLabel(dateStr) {
  const d     = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  const yest  = new Date(today); yest.setDate(yest.getDate() - 1)

  if (d.toDateString() === today.toDateString()) return 'Today'
  if (d.toDateString() === yest.toDateString())  return 'Yesterday'
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// Group transactions by date 
function groupByDate(transactions) {
  const groups = {}
  transactions.forEach(t => {
    if (!groups[t.date]) groups[t.date] = []
    groups[t.date].push(t)
  })
  // Return sorted dates (newest first)
  return Object.entries(groups).sort(([a], [b]) => new Date(b) - new Date(a))
}

//  Skeleton loader 
function SkeletonItem() {
  return (
    <div className="flex items-center gap-3 p-3">
      <div className="w-10 h-10 rounded-xl animate-pulse" style={{ background: '#2A2A3E' }} />
      <div className="flex-1 flex flex-col gap-1.5">
        <div className="h-3 w-32 rounded animate-pulse" style={{ background: '#2A2A3E' }} />
        <div className="h-2.5 w-20 rounded animate-pulse" style={{ background: '#1A1A26' }} />
      </div>
      <div className="h-4 w-16 rounded animate-pulse" style={{ background: '#2A2A3E' }} />
    </div>
  )
}

//  Single transaction row 
function TransactionItem({ transaction, dispatch, isEditing }) {
  const [deleting, setDeleting] = useState(false)
  const cfg = TYPE_CONFIG[transaction.type]

  async function handleDelete() {
    if (!window.confirm(`Delete "${transaction.description}"?`)) return
    setDeleting(true)
    try {
      // DELETE /transactions/:id
      await deleteTransaction(transaction.id)
      dispatch({ type: 'DELETE_TRANSACTION', payload: transaction.id })
    } catch {
      setDeleting(false)
    }
  }

  function handleEdit() {
    dispatch({ type: 'SET_EDITING', payload: transaction.id })
    document.getElementById('transaction-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      className={`card-hover flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${deleting ? 'opacity-40' : ''} ${isEditing ? 'ring-1' : ''}`}
      style={{
        background: isEditing ? '#1A2A26' : 'transparent',
        ringColor:  '#00E5BF',
        border:     isEditing ? '1px solid #00E5BF33' : '1px solid transparent',
      }}
    >
      {/* Icon */}
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-base flex-shrink-0"
        style={{ background: cfg.bg }}>
        {CAT_EMOJI[transaction.category] || '•'}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: '#E8E8F0', fontFamily: 'DM Sans' }}>
          {transaction.description}
        </p>
        <p className="text-[11px] capitalize" style={{ color: '#6B6B8A' }}>
          {transaction.category}
        </p>
      </div>

      {/* Amount + actions */}
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span className="font-num text-sm font-medium" style={{ color: cfg.color }}>
          {cfg.sign}{formatCurrency(transaction.amount)}
        </span>
        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="text-[10px] px-2 py-0.5 rounded-md transition-colors"
            style={{ color: '#6B6B8A', background: '#2A2A3E' }}
          >
            edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-[10px] px-2 py-0.5 rounded-md transition-colors"
            style={{ color: '#FF4D6A', background: '#FF4D6A15' }}
          >
            {deleting ? '…' : 'del'}
          </button>
        </div>
      </div>
    </div>
  )
}

//  Main Component 
export default function TransactionList({ transactions, allCount, dispatch, editingId, loading }) {
  if (loading) {
    return (
      <div className="mx-4 rounded-2xl overflow-hidden" style={{ background: '#1A1A26', border: '1px solid #2A2A3E' }}>
        {[...Array(4)].map((_, i) => <SkeletonItem key={i} />)}
      </div>
    )
  }

  if (transactions.length === 0) {
    return (
      <div className="mx-4 rounded-2xl p-8 text-center" style={{ background: '#1A1A26', border: '1px solid #2A2A3E' }}>
        <p className="text-2xl mb-2">{allCount === 0 ? '📭' : '🔍'}</p>
        <p className="text-sm" style={{ color: '#6B6B8A', fontFamily: 'DM Sans' }}>
          {allCount === 0 ? 'No transactions yet. Add your first one!' : 'No results for this filter.'}
        </p>
      </div>
    )
  }

  const grouped = groupByDate(transactions)

  return (
    <div className="mx-4 mb-24 fade-up">
      <p className="text-[10px] uppercase tracking-widest mb-3" style={{ color: '#6B6B8A' }}>
        Transactions · {transactions.length}
      </p>

      <div className="flex flex-col gap-4">
        {grouped.map(([date, items]) => (
          <div key={date}>
            {/* Date group header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-medium" style={{ color: '#6B6B8A', fontFamily: 'DM Sans' }}>
                {formatDateLabel(date)}
              </span>
              <div className="flex-1 h-px" style={{ background: '#2A2A3E' }} />
            </div>

            {/* Items for this date */}
            <div className="rounded-2xl overflow-hidden flex flex-col gap-0.5"
              style={{ background: '#1A1A26', border: '1px solid #2A2A3E' }}>
              {items.map((t, idx) => (
                <div key={t.id}>
                  <TransactionItem
                    transaction={t}
                    dispatch={dispatch}
                    isEditing={editingId === t.id}
                  />
                  {/* Divider (not after last item) */}
                  {idx < items.length - 1 && (
                    <div className="mx-3 h-px" style={{ background: '#2A2A3E' }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
