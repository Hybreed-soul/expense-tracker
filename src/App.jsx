import { useState, useEffect } from "react";

import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import categories from "./data/categories";
import InsightCard from "./components/InsightCard";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  // Load saved expenses

  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];

    setExpenses(savedExpenses);
  }, []);

  // Save expenses automatically

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function addExpense() {
    if (!title || !amount || !category) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount,
      category,
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
    setCategory("");
  }

  function deleteExpense(id) {
    const filteredExpenses = expenses.filter((expense) => expense.id !== id);

    setExpenses(filteredExpenses);
  }

  return (
    <div className="app">
      <Header />

      <SummaryCard expenses={expenses} />
      <InsightCard expenses={expenses} />

      <ExpenseForm
        title={title}
        amount={amount}
        category={category}
        setTitle={setTitle}
        setAmount={setAmount}
        setCategory={setCategory}
        addExpense={addExpense}
      />

      <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
    </div>
  );
}

export default App;
