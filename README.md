# FlowFi — Budget Tracker

A fintech-style budget tracker built with **React 19 + Vite 7 + Tailwind CSS**.
Demonstrates CRUD operations, `useReducer` state management, and a clean component architecture.

---

## ✦ Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI components |
| Vite 7 | Build tool + dev server |
| Tailwind CSS 3 | Styling (utility-first) |
| `useReducer` | Centralised state management |
| Mock API layer | Simulated REST endpoints (in-memory) |

---

## ✦ Project Structure

```
src/
├── api/
│   └── mockApi.js          ← GET, POST, PUT, DELETE endpoints (in-memory)
├── context/
│   └── budgetReducer.js    ← useReducer logic + selector helpers
├── components/
│   ├── Header.jsx          ← Brand, balance hero, spend ratio
│   ├── FilterTabs.jsx      ← All / Income / Expenses / Savings tabs
│   ├── TransactionForm.jsx ← Add + Edit form (calls POST / PUT)
│   ├── TransactionList.jsx ← Grouped list with Edit + Delete actions
│   └── Toast.jsx           ← API error notification
├── App.jsx                 ← Root: holds state, wires components
├── main.jsx                ← Entry point
└── index.css               ← Tailwind + custom animations
```

---

## ✦ Mock API Endpoints

All endpoints live in `src/api/mockApi.js` and simulate real network latency.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/transactions` | Fetch all transactions |
| `POST` | `/transactions` | Create a new transaction |
| `PUT` | `/transactions/:id` | Update an existing transaction |
| `DELETE` | `/transactions/:id` | Delete a transaction |

```js
// Example usage (mirrors how you'd call a real REST API)
import { getTransactions, createTransaction, updateTransaction, deleteTransaction } from './api/mockApi'

// GET — fetch all
const data = await getTransactions()

// POST — create new
const newItem = await createTransaction({ description: 'Salary', amount: 4500, type: 'income', category: 'salary', date: '2025-06-01' })

// PUT — update
const updated = await updateTransaction('abc123', { amount: 5000 })

// DELETE — remove
await deleteTransaction('abc123')
```

---

## ✦ State Management (useReducer)

All state lives in `App.jsx` via `useReducer`. The reducer in `budgetReducer.js` handles:

```
LOAD_START / LOAD_SUCCESS / LOAD_ERROR   ← API lifecycle
ADD_TRANSACTION                          ← after POST
UPDATE_TRANSACTION                       ← after PUT
DELETE_TRANSACTION                       ← after DELETE
SET_EDITING / CLEAR_EDITING             ← edit mode
SET_FILTER                              ← tab switching
API_ERROR / CLEAR_ERROR                 ← toast messages
```

---

## ✦ Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## ✦ Deployment (Vercel — recommended, free)

This is a static Vite app — no backend needed.

```bash
# Option A: Vercel CLI
npm install -g vercel
vercel

# Option B: Vercel Dashboard
# 1. Push this folder to a GitHub repo
# 2. Go to https://vercel.com → New Project → Import your repo
# 3. Framework: Vite (auto-detected)
# 4. Click Deploy — done!
```

> **Netlify alternative**: Drag & drop the `dist/` folder to https://app.netlify.com/drop after running `npm run build`.

---

## ✦ Extending to a Real Backend

To swap the mock API for a real REST backend:

1. Replace functions in `mockApi.js` with `fetch()` calls:
```js
// Before (mock)
export async function getTransactions() {
  await delay(250)
  return [...store]
}

// After (real API)
export async function getTransactions() {
  const res = await fetch('https://your-api.com/transactions', {
    headers: { Authorization: `Bearer ${token}` }
  })
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}
```

2. The rest of the app stays exactly the same — components and reducer don't change.

---

## ✦ Skills Demonstrated

- React functional components + hooks (`useState`, `useEffect`, `useReducer`, `useMemo`)
- Centralised state management with `useReducer` (Redux pattern, no library needed)
- REST API CRUD operations (GET / POST / PUT / DELETE)
- Async/await with error handling
- Derived state via selectors (balance, totals, savings rate)
- Mobile-first responsive design with Tailwind CSS
- Component decomposition (single-responsibility principle)
- Form handling with controlled inputs
- Performance: `useMemo` prevents unnecessary recalculations
