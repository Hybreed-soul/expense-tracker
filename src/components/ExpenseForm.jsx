import categories from "../data/categories";

function ExpenseForm({
  title,
  amount,
  setTitle,
  setAmount,
  addExpense,
  category,
  setCategory,
}) {
  return (
    <section>
      <div className="form-card">
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button onClick={addExpense}>Add Expense</button>
      </div>
    </section>
  );
}

export default ExpenseForm;
