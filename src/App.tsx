import ExpenseForm from "./Components/ExpenseForm";
import ExpenseList from "./Components/ExpenseList";
import { useState, useEffect } from "react";
import { type Expense } from "./Interfaces/Pages/Expense";
import ExpenseErrorState from "./Components/ExpenseErrorState";

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("expenses");
    if (data) setExpenses(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const showError = (msg: string) => {
    setError(msg);
    setTimeout(() => setError(null), 1500);
  };

  const addExpense = () => {
    // if (!title || !amount) return; // early return yapmak yerine kullaniciyi uyarmak gerekir.

    if (!title || title.length < 1 || title.trim().length < 1 || !amount) {
      showError("Lutfen degerleri kontrol ediniz.");
      return;
    }
    // return alert("Lutfen degerleri kontrol ediniz.");

    console.log(typeof amount !== "number" || isNaN(parseFloat(amount)));

    if (isNaN(parseFloat(amount))) {
      showError("Tutar bir sayi olmalidir.");
      return;
      // return alert("Tutar bir sayi olmalidir.");
    }

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
      },
    ]);

    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const updateItemTitle = (id: number, value: string) => {
    setExpenses(
      expenses.map((expense) => {
        if (expense.id === id) {
          return {
            ...expense,
            title: value,
          };
        }
        return expense;
      }),
    );
  };

  const updateItemAmount = (id: number, value: number) => {
    setExpenses(
      expenses.map((expense) => {
        if (expense.id === id) {
          return {
            ...expense,
            amount: value,
          };
        }
        return expense;
      }),
    );
  };

  // if (error) return <ExpenseErrorState error={error} />

  return (
    <div className="p-20">
      <h1 className="text-center text-3xl">Expense Tracker 💰</h1>

      <ExpenseForm
        title={title}
        amount={amount}
        setTitle={setTitle}
        setAmount={setAmount}
        addExpense={addExpense}
      />

      {error ? <ExpenseErrorState error={error} /> : null}

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
        onAmountUpdate={(id, v) => updateItemAmount(id, v)}
        onTitleUpdate={(id, v) => updateItemTitle(id, v)}
      />
    </div>
  );
}

export default App;
