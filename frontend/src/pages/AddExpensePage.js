import React, { useState } from 'react';
import { expenseService } from '../services/api';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';

const AddExpensePage = () => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    description: '',
    expenseDate: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await expenseService.add({ ...formData, amount: parseFloat(formData.amount) });
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to add expense');
    } finally {
      setLoading(false);
    }
  };

  const handleAIScan = () => {
    alert("AI Bill Scanner initializing...");
    setTimeout(() => {
      setFormData({
        ...formData,
        title: 'Supermarket Bill',
        amount: '1240.50',
        category: 'Food',
        description: 'Auto-extracted from bill',
      });
    }, 1500);
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="page-container animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '500px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>Add New Expense</h2>
            <button type="button" onClick={handleAIScan} className="btn btn-outline" style={{ fontSize: '12px', padding: '6px 12px' }}>✨ AI Bill Scan</button>
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="E.g., Groceries" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Amount (₹)</label>
              <input type="number" step="0.01" name="amount" value={formData.amount} onChange={handleChange} required placeholder="0.00" />
            </div>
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
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Date</label>
              <input type="date" name="expenseDate" value={formData.expenseDate} onChange={handleChange} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows="3" placeholder="Optional notes..."></textarea>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '16px' }}>
              {loading ? 'Adding...' : 'Add Expense'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddExpensePage;
