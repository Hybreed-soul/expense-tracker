function InsightCard({ expenses }) {
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );
  let message = "You're off to a disciplined start.";

  if (total > 10000) message = " Monitor spending closely this week.";

  if (total > 5000) message = "Spending is accelerating. Review your budget.";
  return (
    <div className="card">
      <h3>💡Spending Insight</h3>
      <p>{message}</p>
    </div>
  );
}
export default InsightCard;
