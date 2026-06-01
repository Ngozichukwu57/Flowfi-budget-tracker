import {
  selectBalance,
  selectTotalIncome,
  selectTotalExpenses,
  selectSavingsRate,
} from '../context/budgetReducer'

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

function StatPill({ label, value, color }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] uppercase tracking-widest" style={{ color: '#6B6B8A', fontFamily: 'DM Sans' }}>
        {label}
      </span>
      <span className={`font-num text-sm font-medium ${color}`}>{value}</span>
    </div>
  )
}

export default function Header({ transactions, loading }) {
  const balance  = selectBalance(transactions)
  const income   = selectTotalIncome(transactions)
  const expenses = selectTotalExpenses(transactions)
  const rate     = selectSavingsRate(transactions)
  const spendRatio = income > 0 ? Math.min((expenses / income) * 100, 100) : 0

  return (
    <header className="px-4 pt-10 pb-2">
      {/* Brand row */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #00E5BF 0%, #00B896 100%)' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 12 L5 7 L8 9 L11 4 L14 6" stroke="#0A0A0F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="14" cy="6" r="1.5" fill="#0A0A0F"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'Syne', fontSize: '1.1rem', color: '#E8E8F0', letterSpacing: '-0.02em' }}>
            FlowFi
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: '#1A1A26', border: '1px solid #2A2A3E' }}>
          <div className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: '#00E5BF' }} />
          <span className="font-num text-[10px] tracking-wider" style={{ color: '#6B6B8A' }}>LIVE</span>
        </div>
      </div>

      {/* Hero balance card */}
      <div className="rounded-2xl p-5 mb-2 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #1A1A26 0%, #161622 100%)', border: '1px solid #2A2A3E' }}>
        <div className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 20px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 20px)',
          }} />
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-10 blur-2xl"
          style={{ background: '#00E5BF' }} />
        <div className="relative">
          <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color: '#6B6B8A' }}>Net Balance</p>
          {loading ? (
            <div className="h-10 w-40 rounded-lg animate-pulse" style={{ background: '#2A2A3E' }} />
          ) : (
            <p className={`font-num text-4xl font-medium tracking-tight ${balance >= 0 ? 'text-light' : 'text-red-400'}`}>
              {formatCurrency(balance)}
            </p>
          )}
          <div className="mt-4 mb-3">
            <div className="flex justify-between text-[10px] mb-1.5" style={{ color: '#6B6B8A' }}>
              <span>Spend ratio</span>
              <span className="font-num">{Math.round(spendRatio)}% of income</span>
            </div>
            <div className="h-1 rounded-full overflow-hidden" style={{ background: '#2A2A3E' }}>
              <div className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${spendRatio}%`,
                  background: spendRatio > 80 ? '#FF4D6A' : spendRatio > 60 ? '#FFB830' : '#00E5BF',
                }} />
            </div>
          </div>
          <div className="shimmer-line h-px mb-4 rounded-full" />
          <div className="grid grid-cols-3 gap-2">
            <StatPill label="Income"   value={formatCurrency(income)}   color="text-accent" />
            <StatPill label="Expenses" value={formatCurrency(expenses)} color="text-danger" />
            <StatPill label="Savings"  value={`${rate}% rate`}          color="text-warn" />
          </div>
        </div>
      </div>
    </header>
  )
}
