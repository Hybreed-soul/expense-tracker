function SummaryCard({ expenses }) {
  const totalAmount = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );
  return (
    <div className="summary-card">
      <h3>Total Spending</h3>
      <h1>₦{totalAmount.toLocaleString()}</h1>
      <p>{expenses.length} Transaction(s)</p>
    </div>
  );
}
export default SummaryCard;
