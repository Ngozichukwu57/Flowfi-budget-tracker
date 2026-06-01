import { useEffect } from 'react'

export default function Toast({ message, onClose }) {
  // Auto-dismiss
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [message, onClose])

  if (!message) return null

  return (
    <div
      className="fixed bottom-6 left-4 right-4 z-50 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl fade-up"
      style={{
        background: '#1A1A26',
        border:     '1px solid #FF4D6A44',
        boxShadow:  '0 8px 32px rgba(0,0,0,0.6)',
      }}
    >
      <div className="flex items-center gap-2">
        <span style={{ color: '#FF4D6A' }}>⚠</span>
        <p className="text-sm" style={{ color: '#E8E8F0', fontFamily: 'DM Sans' }}>
          {message}
        </p>
      </div>
      <button
        onClick={onClose}
        className="text-xs flex-shrink-0"
        style={{ color: '#6B6B8A' }}
      >
        ✕
      </button>
    </div>
  )
}
