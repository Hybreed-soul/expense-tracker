function ExpenseItem({ expense, deleteExpense }) {
  return (
    <div className="expense-item">
      <div>
        <h4>{expense.title}</h4>

        <p>{expense.category}</p>

        <p>₦{Number(expense.amount).toLocaleString()}</p>
      </div>

      <button className="delete-btn " onClick={() => deleteExpense(expense.id)}>
        Delete
      </button>
    </div>
  );
}

export default ExpenseItem;
