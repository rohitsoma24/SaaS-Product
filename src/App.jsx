import { useState } from "react";
import { GlobalStyles } from "./styles/GlobalStyles";
import { Dashboard } from "./components/Dashboard";
import { Generator } from "./components/Generator";
import { Clients } from "./components/Clients";
import { Settings } from "./components/Settings";
import { NAV } from "./constants";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [notif, setNotif] = useState(null);
  const notify = msg => { setNotif(msg); setTimeout(() => setNotif(null), 2800); };

  return (
    <>
      <GlobalStyles />
      <div className="app">
        <nav className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-mark">InvoiceAI</div>
            <div className="logo-sub">For Freelancers</div>
          </div>
          <div className="sidebar-nav">
            {NAV.map(n => (
              <button key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
                <span className="nav-icon">{n.icon}</span>{n.label}
              </button>
            ))}
          </div>
          <div className="sidebar-footer">
            <div className="plan-badge">Pro Plan</div>
            <div>2,499 / month</div>
          </div>
        </nav>

        <div className="main">
          <div className="topbar">
            <div className="topbar-title">{NAV.find(n => n.id === page)?.icon} {NAV.find(n => n.id === page)?.label}</div>
            {page !== "generator" && <button className="btn btn-primary" onClick={() => setPage("generator")}>+ New Invoice</button>}
          </div>
          {page === "dashboard" && <Dashboard />}
          {page === "generator" && <Generator notify={notify} />}
          {page === "clients"   && <Clients />}
          {page === "settings"  && <Settings />}
        </div>
      </div>
      {notif && <div className="notif">? {notif}</div>}
    </>
  );
}
