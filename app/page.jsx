'use client';

import { useState } from 'react';
import { Dashboard } from '@/src/components/Dashboard';
import { Generator } from '@/src/components/Generator';
import { InvPreview } from '@/src/components/InvPreview';
import { Clients } from '@/src/components/Clients';
import { Settings } from '@/src/components/Settings';

export default function Page() {
  const [view, setView] = useState('dashboard');
  const [invoice, setInvoice] = useState(null);
  const [notification, setNotification] = useState('');

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const views = {
    dashboard: <Dashboard setView={setView} />,
    generator: <Generator notify={notify} />,
    clients: <Clients />,
    settings: <Settings />,
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">InvoiceAI</div>
          <div className="logo-sub">Pro Edition</div>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${view === 'dashboard' ? 'active' : ''}`}
            onClick={() => setView('dashboard')}
          >
            <span className="nav-icon">📊</span>
            Dashboard
          </button>
          <button
            className={`nav-item ${view === 'generator' ? 'active' : ''}`}
            onClick={() => setView('generator')}
          >
            <span className="nav-icon">⚡</span>
            New Invoice
          </button>
          <button
            className={`nav-item ${view === 'clients' ? 'active' : ''}`}
            onClick={() => setView('clients')}
          >
            <span className="nav-icon">👥</span>
            Clients
          </button>
          <button
            className={`nav-item ${view === 'settings' ? 'active' : ''}`}
            onClick={() => setView('settings')}
          >
            <span className="nav-icon">⚙️</span>
            Settings
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="plan-badge">Premium</div>
          <div>© 2024 InvoiceAI</div>
        </div>
      </div>

      {/* Main */}
      <div className="main">
        <div className="topbar">
          <h1 className="topbar-title">
            {view === 'dashboard' && 'Dashboard'}
            {view === 'generator' && 'Generate Invoice'}
            {view === 'clients' && 'Clients'}
            {view === 'settings' && 'Settings'}
          </h1>
        </div>

        <div className="content">{views[view]}</div>
      </div>

      {notification && <div className="notif">{notification}</div>}
    </div>
  );
}
