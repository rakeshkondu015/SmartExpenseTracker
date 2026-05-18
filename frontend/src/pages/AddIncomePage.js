import React, { useState } from 'react';
import { incomeService } from '../services/api';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';

const AddIncomePage = () => {
  const [formData, setFormData] = useState({
    source: '',
    amount: '',
    incomeDate: new Date().toISOString().split('T')[0],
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
      await incomeService.add({ ...formData, amount: parseFloat(formData.amount) });
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to add income');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="page-container animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className="glass-panel" style={{ padding: '40px', width: '100%', maxWidth: '500px' }}>
          <h2 style={{ color: 'var(--success)', marginBottom: '24px', margin: 0 }}>Add New Income</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Source of Income</label>
              <input type="text" name="source" value={formData.source} onChange={handleChange} required placeholder="E.g., Salary, Freelance" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Amount (₹)</label>
              <input type="number" step="0.01" name="amount" value={formData.amount} onChange={handleChange} required placeholder="0.00" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Date</label>
              <input type="date" name="incomeDate" value={formData.incomeDate} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '16px', background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>
              {loading ? 'Adding...' : 'Add Income'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddIncomePage;
