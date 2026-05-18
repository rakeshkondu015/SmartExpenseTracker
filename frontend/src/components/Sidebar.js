import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Home, PieChart, PlusCircle, LogOut, FileText, Target, TrendingUp } from 'lucide-react';

const Sidebar = () => {
  const { logout, user } = useContext(AuthContext);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <Home size={20} /> },
    { name: 'Transactions', path: '/expenses', icon: <FileText size={20} /> },
    { name: 'Add Expense', path: '/add-expense', icon: <PlusCircle size={20} /> },
    { name: 'Add Income', path: '/add-income', icon: <TrendingUp size={20} /> },
    { name: 'Budgets', path: '/budgets', icon: <Target size={20} /> },
    { name: 'Reports', path: '/reports', icon: <PieChart size={20} /> },
  ];

  return (
    <div className="glass-panel no-print" style={{ width: '250px', display: 'flex', flexDirection: 'column', height: '100vh', padding: '24px', borderRadius: '0' }}>
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ color: 'var(--primary-color)', fontSize: '20px' }}>Smart Expense</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '8px',
              textDecoration: 'none',
              color: location.pathname === item.path ? 'white' : 'var(--text-secondary)',
              backgroundColor: location.pathname === item.path ? 'var(--primary-color)' : 'transparent',
              transition: 'all 0.3s ease',
            }}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--surface-hover)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold' }}>
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <div style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{user?.name}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{user?.email}</div>
          </div>
        </div>
        <button onClick={logout} className="btn btn-outline" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
