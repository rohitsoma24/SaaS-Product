import { SAMPLE_INV } from "../constants";

export function Dashboard() {
  return (
    <div className="content">
      <div className="stats-grid">
        {[
          { l: "Total Billed",    v: "₹5,61,090", d: "↑ 18% vs last month", up: true },
          { l: "Collected",       v: "₹2,12,400", d: "↑ 8% vs last month",  up: true },
          { l: "Outstanding",     v: "₹3,48,690", d: "3 invoices pending" },
          { l: "Avg Days to Pay", v: "12.4",       d: "↓ 2.1 days",          up: true },
        ].map(s => (
          <div className="stat-card" key={s.l}>
            <div className="stat-label">{s.l}</div>
            <div className="stat-value">{s.v}</div>
            <div className={`stat-delta ${s.up ? "delta-up" : "delta-dn"}`}>{s.d}</div>
          </div>
        ))}
      </div>
      <div className="section-title">Recent Invoices</div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Invoice</th><th>Client</th><th>Amount (incl. GST)</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {SAMPLE_INV.map(i => (
              <tr key={i.id}>
                <td style={{ fontFamily: "DM Mono,monospace", color: "var(--gold)", fontSize: 12 }}>{i.id}</td>
                <td>{i.client}</td>
                <td style={{ fontFamily: "DM Mono,monospace" }}>{i.amount}</td>
                <td style={{ color: "var(--muted)" }}>{i.date}</td>
                <td><span className={`badge badge-${i.status}`}>{i.status[0].toUpperCase() + i.status.slice(1)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
