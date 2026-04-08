export function Settings() {
  return (
    <div className="content">
      <div className="section-title">Account Settings</div>
      <div className="gen-panel" style={{ maxWidth: 540 }}>
        <div className="gen-panel-title">🏢 Business Profile</div>
        {[["Business Name", "Rohit Freelance Studio"], ["GST Number", "27AABCU9603R1ZM"], ["Bank Account", "HDFC •••• 4444"], ["Default Currency", "₹ INR"], ["Default GST Rate", "18%"]].map(([l, v]) => (
          <div className="form-group" key={l}><label>{l}</label><input defaultValue={v} /></div>
        ))}
        <button className="btn btn-primary" style={{ marginTop: 8 }}>Save Changes</button>
      </div>
    </div>
  );
}
