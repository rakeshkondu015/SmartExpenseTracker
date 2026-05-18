import React, { useEffect, useState } from 'react';
import { expenseService, incomeService, budgetService } from '../services/api';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import Sidebar from '../components/Sidebar';
import { AlertCircle } from 'lucide-react';

const DashboardPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expRes, incRes, budRes] = await Promise.all([
          expenseService.getAll(),
          incomeService.getAll(),
          budgetService.getAll(),
        ]);
        setExpenses(expRes.data);
        setIncomes(incRes.data);
        setBudgets(budRes.data);
      } catch (err) {
        console.error("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalIncome = incomes.reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const pieData = {
    labels: Object.keys(categoryTotals).length ? Object.keys(categoryTotals) : ['No Data'],
    datasets: [
      {
        data: Object.keys(categoryTotals).length ? Object.values(categoryTotals) : [1],
        backgroundColor: ['#6366f1', '#ec4899', '#22c55e', '#f59e0b', '#8b5cf6', '#ef4444'],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        labels: { color: '#f8fafc' }
      }
    }
  };

  // Budget Alert Logic
  const currentMonth = new Date().toISOString().slice(0, 7);
  const alerts = budgets.filter(b => b.month === currentMonth).map(budget => {
    const spent = categoryTotals[budget.category] || 0;
    const percentage = (spent / budget.limitAmount) * 100;
    if (percentage >= 90) {
      return { category: budget.category, spent, limit: budget.limitAmount, percentage };
    }
    return null;
  }).filter(Boolean);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="page-container animate-fade-in">
        <h1 style={{ marginBottom: '32px' }}>Dashboard</h1>

        {alerts.length > 0 && (
          <div style={{ marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {alerts.map((alert, idx) => (
              <div key={idx} style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderLeft: '4px solid var(--danger)', padding: '16px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <AlertCircle color="var(--danger)" />
                <div>
                  <strong>Budget Alert:</strong> You have spent ₹{alert.spent.toFixed(2)} ({alert.percentage.toFixed(1)}%) of your ₹{alert.limit.toFixed(2)} budget for <strong>{alert.category}</strong>.
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '14px', textTransform: 'uppercase' }}>Total Income</h3>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--success)' }}>₹{totalIncome.toFixed(2)}</div>
          </div>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '14px', textTransform: 'uppercase' }}>Total Expense</h3>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--danger)' }}>₹{totalExpense.toFixed(2)}</div>
          </div>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '14px', textTransform: 'uppercase' }}>Balance</h3>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: balance >= 0 ? 'var(--success)' : 'var(--danger)' }}>
              ₹{balance.toFixed(2)}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '24px' }}>Expenses by Category</h3>
            <div className="chart-container" style={{ display: 'flex', justifyContent: 'center' }}>
              <Pie data={pieData} options={chartOptions} />
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '24px' }}>Recent Transactions</h3>
            {loading ? <p>Loading...</p> : expenses.slice(0, 5).map((exp) => (
              <div key={exp.expenseId} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <div style={{ fontWeight: '500' }}>{exp.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{exp.category} • {exp.expenseDate}</div>
                </div>
                <div style={{ color: 'var(--danger)', fontWeight: 'bold' }}>-₹{exp.amount.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
