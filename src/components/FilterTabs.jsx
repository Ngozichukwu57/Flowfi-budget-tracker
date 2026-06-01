const TABS = [
  { key: 'all',     label: 'All' },
  { key: 'income',  label: 'Income' },
  { key: 'expense', label: 'Expenses' },
  { key: 'savings', label: 'Savings' },
]

// Color accent per type
const TAB_COLORS = {
  all:     '#E8E8F0',
  income:  '#00E5BF',
  expense: '#FF4D6A',
  savings: '#FFB830',
}

export default function FilterTabs({ filter, dispatch, counts }) {
  return (
    <div className="px-4 mb-4">
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
        style={{ scrollbarWidth: 'none' }}>
        {TABS.map(tab => {
          const isActive = filter === tab.key
          const color = TAB_COLORS[tab.key]
          const count = counts?.[tab.key] ?? 0

          return (
            <button
              key={tab.key}
              onClick={() => dispatch({ type: 'SET_FILTER', payload: tab.key })}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl whitespace-nowrap transition-all duration-200 flex-shrink-0"
              style={{
                background:   isActive ? `${color}18` : '#1A1A26',
                border:       `1px solid ${isActive ? color + '55' : '#2A2A3E'}`,
                color:        isActive ? color : '#6B6B8A',
                fontFamily:   'DM Sans',
                fontSize:     '13px',
                fontWeight:   isActive ? 500 : 400,
              }}
            >
              {tab.label}
              {/* Count badge */}
              {count > 0 && (
                <span
                  className="font-num text-[10px] px-1.5 py-0.5 rounded-full"
                  style={{
                    background: isActive ? `${color}28` : '#2A2A3E',
                    color:      isActive ? color : '#6B6B8A',
                  }}
                >
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
