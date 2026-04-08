export function Clients() {
  const clients = [
    { name: "Acme Corp",     email: "billing@acme.com",    invoices: 4, billed: "₹3,77,600", status: "Active" },
    { name: "Veritas Labs",  email: "cfo@veritas.io",      invoices: 2, billed: "₹1,30,390", status: "Active" },
    { name: "NovaTech",      email: "accounts@nova.tech",  invoices: 1, billed: "₹2,47,800", status: "New"    },
    { name: "BlueStar Media",email: "pay@bluestar.co",     invoices: 3, billed: "₹1,00,260", status: "Active" },
  ];
  return (
    <div className="content">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div className="section-title">Clients</div>
        <button className="btn btn-primary">+ Add Client</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Invoices</th><th>Total Billed (incl. GST)</th><th>Status</th></tr></thead>
          <tbody>
            {clients.map(c => (
              <tr key={c.name}>
                <td style={{ fontWeight: 500, color: "var(--cream)" }}>{c.name}</td>
                <td style={{ color: "var(--muted)" }}>{c.email}</td>
                <td>{c.invoices}</td>
                <td style={{ fontFamily: "DM Mono,monospace" }}>{c.billed}</td>
                <td><span className={`badge ${c.status === "Active" ? "badge-paid" : "badge-pending"}`}>{c.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
