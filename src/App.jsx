import { useState } from "react";
import BalanceHero from "./components/BalanceHero";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const addTransaction = (text, amount) => {
    const newTransaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount)
    };
    setTransactions([...transactions, newTransaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const total = transactions.reduce((acc, t) => acc + t.amount, 0);

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className={`min-h-screen font-sans flex items-center justify-center p-6 transition-colors duration-300 ${darkMode ? "bg-bg-dark text-slate-100" : "bg-bg-light text-slate-900"
      }`}>
      <div className={`max-w-4xl w-full rounded-xl shadow-2xl overflow-hidden border transition-colors ${darkMode ? "bg-card-dark border-primary/10" : "bg-white border-slate-200"
        }`}>

        {/* Header */}
        <header className="flex items-center justify-between px-8 py-6 border-b border-slate-100 dark:border-primary/10">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg text-white flex items-center justify-center">
              <span className="font-icons select-none text-2xl block">account_balance_wallet</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">React Wallet</h1>
          </div>
        </header>

        <BalanceHero total={total} income={income} expense={expense} darkMode={darkMode} />

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-t border-slate-100 dark:border-primary/10 dark:divide-primary/10">
          <TransactionForm onAdd={addTransaction} darkMode={darkMode} />
          <TransactionList
            transactions={transactions}
            onDelete={deleteTransaction}
            darkMode={darkMode}
          />
        </div>
      </div>

      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 border cursor-pointer ${darkMode ? "bg-card-dark text-primary border-primary/20" : "bg-white text-slate-500 border-slate-100"
            }`}
        >
          <span className="font-icons select-none text-xl">
            {darkMode ? "light_mode" : "dark_mode"}
          </span>
        </button>
      </div>
    </div>
  );
}