import { useState } from "react";

export default function TransactionForm({ onAdd, darkMode }) {
    const [text, setText] = useState("");
    const [amount, setAmount] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim() || !amount) return;

        onAdd(text, amount);
        setText("");
        setAmount("");
    };

    return (
        <section className="p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="font-icons select-none text-primary text-xl">add_circle</span>
                Nueva Transacción
            </h3>
            <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Concepto</label>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Ej. Alquiler o Pago Nómina"
                        className={`w-full h-12 px-4 rounded-lg border outline-none transition-all focus:ring-2 focus:ring-primary focus:border-transparent ${darkMode ? "border-primary/20 bg-input-dark text-white" : "border-slate-200 bg-white text-slate-900"
                            }`}
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Monto</label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 font-bold">$</span>
                        <input
                            type="number"
                            step="0.01"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                            className={`w-full h-12 pl-8 pr-4 rounded-lg border outline-none transition-all focus:ring-2 focus:ring-primary focus:border-transparent ${darkMode ? "border-primary/20 bg-input-dark text-white" : "border-slate-200 bg-white text-slate-900"
                                }`}
                        />
                    </div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 italic">
                        (Positivo = ingreso, negativo = gasto)
                    </p>
                </div>

                <button
                    type="submit"
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
                >
                    <span className="font-icons select-none text-xl">add</span>
                    Agregar Transacción
                </button>
            </form>
        </section>
    );
}