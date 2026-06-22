export default function BalanceHero({ total, income, expense, darkMode }) {
    const formatCurrency = (value) => {
        const sign = value < 0 ? "-" : value > 0 ? "+" : "";
        return `${sign}$${Math.abs(value).toFixed(2)}`;
    };

    return (
        <div className={`px-8 py-10 flex flex-col items-center justify-center text-center transition-colors ${darkMode ? "bg-primary/5" : "bg-slate-50/50"
            }`}>
            <p className={`text-sm font-medium uppercase tracking-widest mb-2 ${darkMode ? "text-primary/70" : "text-slate-500"
                }`}>
                Tu Balance
            </p>
            <h2 className="text-6xl font-black tracking-tighter">
                {total < 0 ? "-" : ""}${Math.abs(total).toFixed(2)}
            </h2>

            <div className="mt-6 flex gap-8">
                <div className="text-center">
                    <p className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold">Ingresos</p>
                    <p className="text-emerald-500 font-bold text-lg">{formatCurrency(income)}</p>
                </div>
                <div className="w-px bg-slate-200 dark:bg-primary/10"></div>
                <div className="text-center">
                    <p className="text-xs text-slate-400 dark:text-slate-500 uppercase font-bold">Gastos</p>
                    <p className="text-rose-500 font-bold text-lg">{formatCurrency(expense)}</p>
                </div>
            </div>
        </div>
    );
}