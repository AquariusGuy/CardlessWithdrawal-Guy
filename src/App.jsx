import React from 'react'
import Counter from './Counter'
import ProductList from './components/ProductList'
import CardlessWithdrawal from './components/CardlessWithdrawal'

const App = () => {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <CardlessWithdrawal />
    </main>
  )
}

export default App