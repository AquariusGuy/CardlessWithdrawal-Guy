import { useState } from 'react'

function CardlessWithdrawal() {
  const INITIAL_BALANCE = 10000
  const amounts = [100, 500, 1000, 2000, 5000, 10000]

  const [balance, setBalance] = useState(INITIAL_BALANCE)
  const [amount, setAmount] = useState(0)
  const [totalWithdrawn, setTotalWithdrawn] = useState(0)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const handleSelectAmount = (value) => {
    setAmount(value)
    setMessage('')
    setIsError(false)
  }

  const handleCancel = () => {
    setAmount(0)
    setMessage('')
    setIsError(false)
  }

  const handleReset = () => {
    setBalance(INITIAL_BALANCE)
    setAmount(0)
    setTotalWithdrawn(0)
    setMessage('')
    setIsError(false)
  }

  const handleWithdraw = () => {
    if (amount <= 0) {
      setIsError(true)
      setMessage('Please select a withdrawal amount')
      return
    }

    if (amount > balance) {
      setIsError(true)
      setMessage('Insufficient balance')
      return
    }

    setBalance((prev) => prev - amount)
    setTotalWithdrawn((prev) => prev + amount)
    setIsError(false)
    setMessage(`Withdrew ฿${amount.toLocaleString()} successfully`)
    setAmount(0)
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-6">

      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-emerald-800">
            Smart Bank
          </h1>
          <p className="text-slate-500">
            Cardless Withdrawal
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="text-sm border border-slate-300 text-slate-600 rounded-lg px-3 py-1.5 font-medium hover:bg-slate-100"
        >
          Reset
        </button>
      </div>

      <div className="bg-emerald-900 text-white rounded-xl p-6 mb-4">
        <p className="text-emerald-200 text-sm">
          Available Balance
        </p>
        <p className="text-3xl font-bold my-2">
          ฿{balance.toLocaleString()}
        </p>
        <p className="text-emerald-200 text-sm">
          Savings Account •••• 1234
        </p>
      </div>

      <div className="flex justify-between items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mb-6">
        <span className="text-sm text-slate-600">
          Total Withdrawn
        </span>
        <span className="text-lg font-bold text-emerald-800">
          ฿{totalWithdrawn.toLocaleString()}
        </span>
      </div>

      <h2 className="font-semibold mb-3">
        Select Withdrawal Amount
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {amounts.map((value) => {
          const isSelected = amount === value
          return (
            <button
              key={value}
              type="button"
              onClick={() => handleSelectAmount(value)}
              className={`border rounded-lg p-4 font-semibold transition ${isSelected
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
            >
              ฿{value.toLocaleString()}
            </button>
          )
        })}
      </div>

      <div className="flex justify-between border-t mt-6 pt-4">
        <span>Selected Amount</span>
        <span className="text-xl font-bold">
          ฿{amount.toLocaleString()}
        </span>
      </div>

      {message !== '' && (
        <p
          className={`text-center text-sm font-medium my-4 ${isError ? 'text-red-600' : 'text-emerald-700'
            }`}
        >
          {message}
        </p>
      )}

      <div className="flex gap-3 mt-4">
        <button
          type="button"
          onClick={handleCancel}
          className="w-1/3 border border-slate-300 text-slate-700 rounded-lg py-3 font-semibold hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleWithdraw}
          className="w-2/3 bg-emerald-700 text-white rounded-lg py-3 font-semibold hover:bg-emerald-800"
        >
          Confirm Withdrawal
        </button>
      </div>
    </div>
  )
}

export default CardlessWithdrawal