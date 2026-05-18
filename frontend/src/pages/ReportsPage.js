import React, { useEffect, useState } from 'react';
import { expenseService } from '../services/api';
import Sidebar from '../components/Sidebar';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';
import { Download } from 'lucide-react';

const ReportsPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await expenseService.getAll();
        setExpenses(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchExpenses();
  }, []);

  // Prepare data for Bar Chart (Expenses over months or categories)
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const barData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: 'Total Expenses (₹)',
        data: Object.values(categoryTotals),
        backgroundColor: '#6366f1',
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#f8fafc' } }
    },
    scales: {
      y: { ticks: { color: '#94a3b8' }, grid: { color: '#334155' } },
      x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
    }
  };

  const handleExportPDF = () => {
    // In a real app, use jsPDF. Here we use window.print() for simplicity as a mockup.
    window.print();
  };

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Title,Category,Amount\n";
    expenses.forEach(e => {
      csvContent += `${e.expenseDate},${e.title},${e.category},${e.amount}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "expense_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="page-container animate-fade-in" id="printable-area">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1>Reports & Analytics</h1>
          <div style={{ display: 'flex', gap: '16px' }} className="no-print">
            <button className="btn btn-outline" onClick={handleExportPDF}>
              <Download size={16} /> Export PDF
            </button>
            <button className="btn btn-primary" onClick={handleExportCSV}>
              <Download size={16} /> Export Excel/CSV
            </button>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '24px' }}>Expense Analysis</h3>
          <div style={{ height: '400px', display: 'flex', justifyContent: 'center' }}>
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
