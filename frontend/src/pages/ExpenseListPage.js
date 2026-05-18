import React, { useState, useEffect } from 'react';
import { expenseService } from '../services/api';
import Sidebar from '../components/Sidebar';
import { Filter } from 'lucide-react';

const ExpenseListPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [dateFilter, setDateFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [amountFilter, setAmountFilter] = useState('');

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await expenseService.getAll();
        setExpenses(res.data);
        setFilteredExpenses(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchExpenses();
  }, []);

  useEffect(() => {
    let result = expenses;
    if (dateFilter) {
      result = result.filter(e => e.expenseDate === dateFilter);
    }
    if (categoryFilter) {
      result = result.filter(e => e.category === categoryFilter);
    }
    if (amountFilter) {
      // e.g. amountFilter = "high" (>500), "low" (<500)
      if (amountFilter === 'high') result = result.filter(e => e.amount >= 500);
      if (amountFilter === 'low') result = result.filter(e => e.amount < 500);
    }
    setFilteredExpenses(result);
  }, [dateFilter, categoryFilter, amountFilter, expenses]);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="page-container animate-fade-in">
        <h1 style={{ marginBottom: '32px' }}>All Transactions</h1>

        <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Filter size={20} color="var(--primary-color)" />
          <span style={{ fontWeight: '500' }}>Filters:</span>
          
          <input 
            type="date" 
            value={dateFilter} 
            onChange={(e) => setDateFilter(e.target.value)} 
            style={{ width: 'auto', padding: '8px 12px' }}
          />

          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)} 
            style={{ width: 'auto', padding: '8px 12px' }}
          >
            <option value="">All Categories</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Utilities">Utilities</option>
            <option value="Health">Health</option>
            <option value="Other">Other</option>
          </select>

          <select 
            value={amountFilter} 
            onChange={(e) => setAmountFilter(e.target.value)} 
            style={{ width: 'auto', padding: '8px 12px' }}
          >
            <option value="">All Amounts</option>
            <option value="high">₹500 and above</option>
            <option value="low">Under ₹500</option>
          </select>

          <button className="btn btn-outline" onClick={() => { setDateFilter(''); setCategoryFilter(''); setAmountFilter(''); }} style={{ padding: '8px 12px' }}>
            Clear Filters
          </button>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          {loading ? <p>Loading...</p> : filteredExpenses.length === 0 ? <p>No transactions found.</p> : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>Date</th>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>Title</th>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>Category</th>
                  <th style={{ padding: '12px 8px', color: 'var(--text-secondary)', textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map(exp => (
                  <tr key={exp.expenseId} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '12px 8px' }}>{exp.expenseDate}</td>
                    <td style={{ padding: '12px 8px', fontWeight: '500' }}>{exp.title}</td>
                    <td style={{ padding: '12px 8px' }}>
                      <span style={{ backgroundColor: 'var(--surface-hover)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                        {exp.category}
                      </span>
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', color: 'var(--danger)', fontWeight: 'bold' }}>
                      -₹{exp.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseListPage;
