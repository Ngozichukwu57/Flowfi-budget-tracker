import { useState, useEffect } from 'react'
import { createTransaction, updateTransaction } from '../api/mockApi'

// Categories per type
const CATEGORIES = {
  income:  ['salary', 'freelance', 'investment', 'bonus', 'other'],
  expense: ['housing', 'food', 'transport', 'health', 'lifestyle', 'utilities', 'other'],
  savings: ['savings', 'emergency fund', 'investment', 'other'],
}

// Empty form state
const emptyForm = {
  description: '',
  amount: '',
  type: 'income',
  category: 'salary',
  date: new Date().toISOString().slice(0, 10),
}

export default function TransactionForm({ dispatch, editingItem, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const isEditing = Boolean(editingItem)

  useEffect(() => {
    if (editingItem) {
      setForm({
        description: editingItem.description,
        amount:      String(editingItem.amount),
        type:        editingItem.type,
        category:    editingItem.category,
        date:        editingItem.date,
      })
    } else {
      setForm(emptyForm)
    }
    setError(null)
  }, [editingItem])

  function handleTypeChange(newType) {
    setForm(f => ({
      ...f,
      type: newType,
      category: CATEGORIES[newType][0], 
    }))
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      if (isEditing) {
        // PUT /transactions/:id
        const updated = await updateTransaction(editingItem.id, form)
        dispatch({ type: 'UPDATE_TRANSACTION', payload: updated })
      } else {
        // POST /transactions
        const created = await createTransaction(form)
        dispatch({ type: 'ADD_TRANSACTION', payload: created })
        setForm(emptyForm) 
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const typeColors = { income: '#00E5BF', expense: '#FF4D6A', savings: '#FFB830' }

  return (
    <div className="mx-4 mb-5 rounded-2xl p-4 fade-up"
      style={{ background: '#1A1A26', border: '1px solid #2A2A3E' }}>

      {/* Section label */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs uppercase tracking-widest" style={{ color: '#6B6B8A', fontFamily: 'DM Sans' }}>
          {isEditing ? '✏️  Edit Transaction' : '+ New Transaction'}
        </p>
        {isEditing && (
          <button onClick={onCancelEdit}
            className="text-xs px-2.5 py-1 rounded-lg transition-colors"
            style={{ color: '#6B6B8A', border: '1px solid #2A2A3E', background: 'transparent' }}>
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">

        {/* Type selector */}
        <div className="grid grid-cols-3 gap-2">
          {['income', 'expense', 'savings'].map(t => (
            <button
              key={t}
              type="button"
              onClick={() => handleTypeChange(t)}
              className="py-2 rounded-xl text-xs font-medium capitalize transition-all duration-150"
              style={{
                fontFamily: 'DM Sans',
                background: form.type === t ? `${typeColors[t]}18` : '#12121A',
                border:     `1px solid ${form.type === t ? typeColors[t] + '55' : '#2A2A3E'}`,
                color:      form.type === t ? typeColors[t] : '#6B6B8A',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Description */}
        <input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full px-3.5 py-2.5 rounded-xl text-sm transition-all"
          style={{
            background:  '#12121A',
            border:      '1px solid #2A2A3E',
            color:       '#E8E8F0',
            fontFamily:  'DM Sans',
          }}
          required
        />

        {/* Amount + Category row */}
        <div className="grid grid-cols-2 gap-2">
          <input
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
            className="px-3.5 py-2.5 rounded-xl text-sm font-num transition-all"
            style={{
              background: '#12121A',
              border:     '1px solid #2A2A3E',
              color:      '#E8E8F0',
            }}
            required
          />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="px-3.5 py-2.5 rounded-xl text-sm capitalize transition-all"
            style={{
              background: '#12121A',
              border:     '1px solid #2A2A3E',
              color:      '#E8E8F0',
              fontFamily: 'DM Sans',
            }}
          >
            {CATEGORIES[form.type].map(cat => (
              <option key={cat} value={cat} style={{ background: '#1A1A26' }}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Date */}
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className="w-full px-3.5 py-2.5 rounded-xl text-sm font-num transition-all"
          style={{
            background:   '#12121A',
            border:       '1px solid #2A2A3E',
            color:        '#E8E8F0',
            colorScheme:  'dark',
          }}
          required
        />

        {/* API error */}
        {error && (
          <p className="text-xs px-3 py-2 rounded-lg" style={{ color: '#FF4D6A', background: '#FF4D6A15', border: '1px solid #FF4D6A30' }}>
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl text-sm font-medium transition-all duration-200 relative overflow-hidden"
          style={{
            fontFamily:  'DM Sans',
            background:  submitting ? '#2A2A3E' : 'linear-gradient(135deg, #00E5BF 0%, #00B896 100%)',
            color:       submitting ? '#6B6B8A' : '#0A0A0F',
          }}
        >
          {submitting ? 'Saving…' : isEditing ? 'Save Changes' : 'Add Transaction'}
        </button>
      </form>
    </div>
  )
}
