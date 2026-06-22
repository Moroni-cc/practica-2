export default function TransactionList({ transactions, onDelete, darkMode }) {
    return (
        <section className="p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="font-icons select-none text-primary text-xl">history</span>
                    Historial
                </div>
            </h3>

            <div className="space-y-3">
                {transactions.length === 0 ? (
                    <div className="border-2 border-dashed border-slate-200 dark:border-primary/10 rounded-lg p-8 flex flex-col items-center justify-center text-center text-slate-400 dark:text-slate-500">
                        <span className="font-icons select-none text-5xl mb-2 text-slate-300 dark:text-slate-600">receipt_long</span>
                        <p className="text-sm font-medium">No hay movimientos registrados. ¡Agrega uno!</p>
                    </div>
                ) : (
                    transactions.map((transaction) => {
                        const isIncome = transaction.amount > 0;

                        return (
                            <div
                                key={transaction.id}
                                className={`group relative flex items-center justify-between p-4 rounded-lg border-l-4 transition-all ${isIncome ? "border-emerald-500" : "border-rose-500"
                                    } ${darkMode ? "bg-primary/5 hover:bg-primary/10" : "bg-slate-50 hover:bg-slate-100"
                                    }`}
                            >
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold">{transaction.text}</span>
                                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">Reciente</span>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className={`font-black tracking-tight ${isIncome ? "text-emerald-500" : "text-rose-500"}`}>
                                        {isIncome ? "+" : "-"}${Math.abs(transaction.amount).toFixed(2)}
                                    </span>

                                    <button
                                        onClick={() => onDelete(transaction.id)}
                                        className="w-6 h-6 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 hover:bg-rose-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                                    >
                                        <span className="font-icons select-none text-sm">close</span>
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
}