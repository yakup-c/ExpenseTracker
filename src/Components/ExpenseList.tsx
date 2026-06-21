import type { Expense } from "../Interfaces/Pages/Expense";

interface ExpenseListProps {
  expenses: Expense[];
  deleteExpense: (id: number) => void;
  onTitleUpdate: (id: number, value: string) => void;
  onAmountUpdate: (id: number, value: number) => void;
}

function ExpenseList({ expenses, deleteExpense, onTitleUpdate, onAmountUpdate }: Readonly<ExpenseListProps>) {
  return (
    <div className="mt-10">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="px-2 py-1.5 bg-gray-100 border border-gray-200 flex justify-between mb-2 rounded-lg"
        >
          <div>
            <input type="text" value={expense.title} onChange={(e) => onTitleUpdate(expense.id, e.target.value)} />
            ₺<input type="text" value={expense.amount} onChange={(e) => onAmountUpdate(expense.id, parseFloat(e.target.value))} />
          </div>
          <button
            onClick={() => deleteExpense(expense.id)}
            className="px-1.5 py-0.5 bg-red-500 rounded-lg text-white"
          >
            Sil
          </button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;
