import React, { useState } from 'react';
import styles from './expense.module.css';

const Expense = () => {
  const [expenses, setExpenses] = useState([
    { amount: '', paymentType: '', reason: '' }
  ]);
  const [showSummary, setShowSummary] = useState(false);
  const [summary, setSummary] = useState({ cash: 0, digital: 0, total: 0 });

  const handleChange = (idx, field, value) => {
    setExpenses(prev => prev.map((exp, i) => i === idx ? { ...exp, [field]: value } : exp));
  };

  const handleSave = (idx) => {
    // Optionally handle per-row save logic
  };

  const handleAddMore = () => {
    setExpenses(prev => [...prev, { amount: '', paymentType: '', reason: '' }]);
  };

  const handleTotalSubmit = () => {
    let cash = 0, digital = 0, total = 0;
    expenses.forEach(exp => {
      const amt = parseFloat(exp.amount) || 0;
      if (exp.paymentType === 'cash') cash += amt;
      if (exp.paymentType === 'digital') digital += amt;
      total += amt;
    });
    setSummary({ cash, digital, total });
    setShowSummary(true);
  };

  return (
    <div className={styles.container}>
      <h1>Add Expenses</h1>
      {expenses.map((expense, idx) => (
        <div key={idx} className={styles.expenseRow}>
          <input
            type="number"
            min="0"
            className={styles.input}
            placeholder="Expense Amount"
            value={expense.amount}
            onChange={e => handleChange(idx, 'amount', e.target.value)}
          />
          <input
            type="text"
            className={styles.input}
            placeholder="Reason"
            value={expense.reason}
            onChange={e => handleChange(idx, 'reason', e.target.value)}
          />
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={expense.paymentType === 'cash'}
              onChange={e => handleChange(idx, 'paymentType', e.target.checked ? 'cash' : (expense.paymentType === 'cash' ? '' : expense.paymentType))}
            />
            Cash
          </label>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={expense.paymentType === 'digital'}
              onChange={e => handleChange(idx, 'paymentType', e.target.checked ? 'digital' : (expense.paymentType === 'digital' ? '' : expense.paymentType))}
            />
            Digital
          </label>
          <button className={styles.saveButton} onClick={() => handleSave(idx)}>
            Save
          </button>
        </div>
      ))}
      <button className={styles.addMoreButton} onClick={handleAddMore}>
        Add More
      </button>
      <button className={styles.totalButton} onClick={handleTotalSubmit}>
        Submit All
      </button>
      {showSummary && (
        <div className={styles.summaryBox}>
          <h2>Expense Summary</h2>
          <p><strong>Total Expense:</strong> ₹{summary.total}</p>
          <p><strong>Cash Expense:</strong> ₹{summary.cash}</p>
          <p><strong>Digital Expense:</strong> ₹{summary.digital}</p>
          <div className={styles.simpleExplanation}>

          </div>
        </div>
      )}
    </div>
  );
};

export default Expense;