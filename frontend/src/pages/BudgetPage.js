import React, { useState, useEffect } from 'react';
import { budgetService } from '../services/api';
import Sidebar from '../components/Sidebar';

const BudgetPage = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    category: '',
    limitAmount: '',
    month: new Date().toISOString().slice(0, 7), // YYYY-MM
  });

  const fetchBudgets = async () => {
    try {
      const res = await budgetService.getAll();
      setBudgets(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await budgetService.add({ ...formData, limitAmount: parseFloat(formData.limitAmount) });
      setFormData({ ...formData, category: '', limitAmount: '' });
      fetchBudgets();
    } catch (err) {
      console.error(err);
      alert('Failed to add budget');
    }
  };

  const handleDelete = async (id) => {
    try {
      await budgetService.delete(id);
      fetchBudgets();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="page-container animate-fade-in">
        <h1 style={{ marginBottom: '32px' }}>Budget Management</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '24px', height: 'fit-content' }}>
            <h3 style={{ marginBottom: '24px' }}>Set New Budget</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Category</label>
                <select name="category" value={formData.category} onChange={handleChange} required>
                  <option value="">Select Category</option>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Health">Health</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Limit Amount (₹)</label>
                <input type="number" step="0.01" name="limitAmount" value={formData.limitAmount} onChange={handleChange} required placeholder="0.00" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Month</label>
                <input type="month" name="month" value={formData.month} onChange={handleChange} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Save Budget</button>
            </form>
          </div>

          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '24px' }}>Current Budgets</h3>
            {loading ? <p>Loading...</p> : budgets.length === 0 ? <p>No budgets set.</p> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {budgets.map(b => (
                  <div key={b.budgetId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: 'var(--surface-color)', borderRadius: '8px' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{b.category}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Month: {b.month}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--warning)' }}>₹{b.limitAmount.toFixed(2)}</div>
                      <button onClick={() => handleDelete(b.budgetId)} className="btn btn-outline" style={{ padding: '8px 12px', borderColor: 'var(--danger)', color: 'var(--danger)' }}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetPage;
