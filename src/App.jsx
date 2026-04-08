import { useState, useRef } from "react";

const CLAUDE_MODEL = "claude-sonnet-4-20250514";

// ─── jsPDF loader ─────────────────────────────────────────────────────────────
function loadJsPDF() {
  if (document.getElementById("jspdf-script")) return Promise.resolve();
  return new Promise((res) => {
    const s = document.createElement("script");
    s.id = "jspdf-script";
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    s.onload = res;
    document.head.appendChild(s);
  });
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --bg:#0c0c0f;--surface:#13131a;--card:#1a1a24;--border:#2a2a3a;
      --gold:#c9a84c;--gold-lt:#e8c97a;--cream:#f5eed8;
      --muted:#6b6b80;--text:#e8e8f0;--green:#4caf7d;--red:#e05c5c;--wa:#25D366;
    }
    html,body,#root{height:100%}
    body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;font-size:14px;line-height:1.6;-webkit-font-smoothing:antialiased}
    ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}

    .app{display:flex;height:100vh;overflow:hidden}

    /* sidebar */
    .sidebar{width:240px;min-width:240px;background:var(--surface);border-right:1px solid var(--border);display:flex;flex-direction:column}
    .sidebar-logo{padding:28px 24px 20px;border-bottom:1px solid var(--border)}
    .logo-mark{font-family:'DM Serif Display',serif;font-size:20px;color:var(--gold);letter-spacing:-.5px}
    .logo-sub{font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:2px;margin-top:2px}
    .sidebar-nav{flex:1;padding:16px 12px;display:flex;flex-direction:column;gap:2px}
    .nav-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:500;color:var(--muted);transition:all .15s;border:none;background:none;width:100%;text-align:left}
    .nav-item:hover{color:var(--text);background:var(--card)}
    .nav-item.active{color:var(--gold);background:rgba(201,168,76,.10)}
    .nav-icon{font-size:16px;width:20px;text-align:center}
    .sidebar-footer{padding:16px 24px;border-top:1px solid var(--border);font-size:11px;color:var(--muted)}
    .plan-badge{display:inline-block;background:linear-gradient(135deg,var(--gold),#a07830);color:#000;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:2px 7px;border-radius:20px;margin-bottom:4px}

    /* main */
    .main{flex:1;display:flex;flex-direction:column;overflow:hidden}
    .topbar{height:60px;min-height:60px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 32px;gap:16px}
    .topbar-title{font-family:'DM Serif Display',serif;font-size:18px;color:var(--cream);flex:1}

    /* buttons */
    .btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:500;cursor:pointer;border:none;transition:all .15s;white-space:nowrap}
    .btn-primary{background:var(--gold);color:#000}.btn-primary:hover{background:var(--gold-lt)}
    .btn-ghost{background:transparent;color:var(--muted);border:1px solid var(--border)}.btn-ghost:hover{color:var(--text);border-color:var(--muted)}
    .btn-wa{background:var(--wa);color:#fff}.btn-wa:hover{background:#1fb855}
    .btn:disabled{opacity:.45;cursor:not-allowed}

    .content{flex:1;overflow-y:auto;padding:32px}

    /* stats */
    .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:32px}
    .stat-card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px 24px}
    .stat-label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px}
    .stat-value{font-family:'DM Mono',monospace;font-size:26px;color:var(--cream)}
    .stat-delta{font-size:12px;margin-top:4px}
    .delta-up{color:var(--green)}.delta-dn{color:var(--red)}
    .section-title{font-family:'DM Serif Display',serif;font-size:15px;color:var(--cream);margin-bottom:16px}

    /* table */
    .table-wrap{background:var(--card);border:1px solid var(--border);border-radius:12px;overflow:hidden}
    table{width:100%;border-collapse:collapse}
    th{padding:12px 20px;text-align:left;font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;background:var(--surface);border-bottom:1px solid var(--border)}
    td{padding:14px 20px;border-bottom:1px solid var(--border);font-size:13px}
    tr:last-child td{border-bottom:none}
    tr:hover td{background:rgba(255,255,255,.02)}
    .badge{display:inline-block;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:600}
    .badge-paid{background:rgba(76,175,125,.15);color:var(--green)}
    .badge-pending{background:rgba(201,168,76,.12);color:var(--gold)}
    .badge-draft{background:rgba(107,107,128,.15);color:var(--muted)}

    /* generator */
    .gen-layout{display:grid;grid-template-columns:1fr 1fr;gap:24px}
    .gen-panel{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:24px}
    .gen-panel-title{font-family:'DM Serif Display',serif;font-size:16px;color:var(--cream);margin-bottom:20px;display:flex;align-items:center;gap:10px}
    .form-group{margin-bottom:16px}
    label{display:block;font-size:12px;color:var(--muted);margin-bottom:6px;letter-spacing:.5px}
    input,textarea,select{width:100%;background:var(--surface);border:1px solid var(--border);border-radius:8px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:13px;padding:10px 14px;outline:none;resize:none;transition:border-color .15s}
    input:focus,textarea:focus,select:focus{border-color:var(--gold)}
    select option{background:var(--card)}

    /* line items */
    .line-items{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}
    .line-item{display:grid;grid-template-columns:1fr 56px 86px 32px;gap:8px;align-items:center}
    .li-remove{background:none;border:none;cursor:pointer;color:var(--muted);font-size:15px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;border-radius:6px;transition:all .15s}
    .li-remove:hover{background:rgba(224,92,92,.12);color:var(--red)}

    /* GST box */
    .gst-box{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:14px 16px;margin-top:14px}
    .gst-row{display:flex;justify-content:space-between;font-size:12px;padding:3px 0;color:var(--muted)}
    .gst-row.grand{border-top:1px solid var(--border);margin-top:8px;padding-top:8px;color:var(--gold);font-family:'DM Mono',monospace;font-size:17px}
    .gst-tag{display:inline-block;background:rgba(201,168,76,.12);color:var(--gold);font-size:9px;padding:1px 6px;border-radius:4px;margin-left:6px;vertical-align:middle;text-transform:uppercase;letter-spacing:.5px}

    /* toggle */
    .toggle-row{display:flex;align-items:center;gap:10px;margin-bottom:12px}
    .toggle{position:relative;display:inline-block;width:36px;height:20px;flex-shrink:0}
    .toggle input{opacity:0;width:0;height:0}
    .toggle-slider{position:absolute;cursor:pointer;inset:0;background:var(--border);border-radius:20px;transition:.2s}
    .toggle-slider:before{content:'';position:absolute;height:14px;width:14px;left:3px;bottom:3px;background:#fff;border-radius:50%;transition:.2s}
    .toggle input:checked+.toggle-slider{background:var(--gold)}
    .toggle input:checked+.toggle-slider:before{transform:translateX(16px)}
    .toggle-label{font-size:12px;color:var(--muted);flex:1}

    /* ai output */
    .ai-output{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:16px;font-size:13px;line-height:1.8;white-space:pre-wrap;min-height:120px;font-family:'DM Mono',monospace;color:var(--text);overflow-y:auto;max-height:280px;flex:1}
    .ai-placeholder{color:var(--muted);font-style:italic;font-family:'DM Sans',sans-serif}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    .cursor{display:inline-block;width:2px;height:14px;background:var(--gold);animation:blink 1s infinite;vertical-align:middle;margin-left:2px}

    /* invoice preview */
    .inv-preview{background:#fff;color:#111;border-radius:10px;padding:36px 44px;font-family:'DM Sans',sans-serif;overflow-y:auto;max-height:500px}
    .inv-hdr{display:flex;justify-content:space-between;margin-bottom:28px}
    .inv-logo{font-family:'DM Serif Display',serif;font-size:22px;color:#c9a84c}
    .inv-lbl{font-size:10px;color:#999;text-transform:uppercase;letter-spacing:1px;margin-bottom:2px}
    .inv-val{font-size:13px;color:#222}
    .inv-tbl{width:100%;border-collapse:collapse;margin:18px 0}
    .inv-tbl th{background:#f5f5f5;padding:8px 12px;font-size:10px;color:#666;text-transform:uppercase;letter-spacing:1px;text-align:left}
    .inv-tbl td{padding:8px 12px;border-bottom:1px solid #eee;font-size:12px}
    .inv-gst-r{display:flex;justify-content:flex-end;gap:48px;font-size:11px;color:#777;padding:2px 0}
    .inv-total-r{display:flex;justify-content:flex-end;padding-top:10px;border-top:2px solid #c9a84c;margin-top:6px}
    .inv-total-lbl{font-size:10px;color:#999;text-align:right}
    .inv-total-val{font-size:24px;font-family:'DM Mono',monospace;color:#c9a84c;text-align:right;margin-top:2px}
    .inv-foot{margin-top:28px;padding-top:14px;border-top:1px solid #eee;font-size:10px;color:#bbb;text-align:center}

    /* action bar */
    .action-bar{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
    .action-bar .btn{flex:1}

    /* notification */
    .notif{position:fixed;bottom:24px;right:24px;background:var(--card);border:1px solid var(--gold);color:var(--cream);padding:12px 20px;border-radius:10px;font-size:13px;box-shadow:0 8px 32px rgba(0,0,0,.4);z-index:9999;animation:slideIn .3s ease}
    @keyframes slideIn{from{transform:translateY(14px);opacity:0}to{transform:translateY(0);opacity:1}}
  `}</style>
);

// ─── PDF export ───────────────────────────────────────────────────────────────
async function exportPDF({ form, lines, subtotal, gstAmt, grandTotal, currSymbol, gstEnabled, gstRate, note }) {
  await loadJsPDF();
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, pad = 20;

  doc.setFillColor(201, 168, 76);
  doc.rect(0, 0, W, 18, "F");
  doc.setFont("helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(0, 0, 0);
  doc.text("InvoiceAI", pad, 12);
  doc.setFontSize(8); doc.setTextColor(60, 40, 0);
  doc.text("Professional Invoice", W - pad, 12, { align: "right" });

  doc.setTextColor(30, 30, 30); doc.setFont("helvetica", "bold"); doc.setFontSize(18);
  doc.text(form.projectName || "Invoice", pad, 34);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(140, 140, 140);
  doc.text(`INV-${Date.now().toString().slice(-6)}`, pad, 40);

  doc.setFontSize(8); doc.setTextColor(160, 160, 160);
  doc.text("BILLED TO", W - pad - 60, 26);
  doc.setTextColor(30, 30, 30); doc.setFont("helvetica", "bold"); doc.setFontSize(10);
  doc.text(form.clientName || "—", W - pad - 60, 32);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(140, 140, 140);
  if (form.clientEmail) doc.text(form.clientEmail, W - pad - 60, 38);
  if (form.dueDate) doc.text(`Due: ${form.dueDate}`, W - pad - 60, 44);

  doc.setDrawColor(220, 220, 220); doc.line(pad, 50, W - pad, 50);

  let y = 58;
  doc.setFillColor(245, 245, 245); doc.rect(pad, y - 6, W - pad * 2, 10, "F");
  doc.setFont("helvetica", "bold"); doc.setFontSize(8); doc.setTextColor(110, 110, 110);
  doc.text("DESCRIPTION", pad + 2, y);
  doc.text("QTY", 128, y, { align: "right" });
  doc.text("RATE", 155, y, { align: "right" });
  doc.text("AMOUNT", W - pad, y, { align: "right" });
  y += 8;

  doc.setFont("helvetica", "normal"); doc.setTextColor(30, 30, 30);
  lines.filter(l => l.desc).forEach(l => {
    const amt = (parseFloat(l.qty) || 0) * (parseFloat(l.rate) || 0);
    doc.setFontSize(9);
    doc.text(String(l.desc).slice(0, 55), pad + 2, y);
    doc.text(String(l.qty), 128, y, { align: "right" });
    doc.text(`${currSymbol}${parseFloat(l.rate || 0).toLocaleString("en-IN")}`, 155, y, { align: "right" });
    doc.text(`${currSymbol}${amt.toLocaleString("en-IN")}`, W - pad, y, { align: "right" });
    y += 8; doc.setDrawColor(235, 235, 235); doc.line(pad, y - 2, W - pad, y - 2);
  });

  y += 6;
  const tRow = (label, val, bold = false, rgb = [30, 30, 30]) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(bold ? 11 : 9); doc.setTextColor(...rgb);
    doc.text(label, 138, y); doc.text(val, W - pad, y, { align: "right" }); y += 7;
  };

  if (gstEnabled) {
    tRow("Subtotal", `${currSymbol}${subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`);
    tRow(`GST (${gstRate}%)`, `${currSymbol}${gstAmt.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`);
    doc.setDrawColor(201, 168, 76); doc.line(138, y - 1, W - pad, y - 1); y += 3;
  }
  tRow("TOTAL DUE", `${currSymbol}${grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`, true, [180, 130, 0]);

  if (note) {
    y += 8; doc.setDrawColor(220, 220, 220); doc.line(pad, y, W - pad, y); y += 6;
    doc.setFont("helvetica", "bold"); doc.setFontSize(8); doc.setTextColor(90, 90, 90);
    doc.text("NOTE", pad, y); y += 5;
    doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(130, 130, 130);
    const noteLines = doc.splitTextToSize(note.slice(0, 500), W - pad * 2);
    doc.text(noteLines, pad, y);
  }

  doc.setFontSize(7); doc.setTextColor(190, 190, 190);
  doc.text("Generated by InvoiceAI · invoiceai.in", W / 2, 287, { align: "center" });
  doc.save(`invoice-${(form.clientName || "client").replace(/\s+/g, "-")}-${Date.now().toString().slice(-6)}.pdf`);
}

// ─── WhatsApp share ───────────────────────────────────────────────────────────
function shareWA({ form, grandTotal, currSymbol, gstEnabled, gstRate }) {
  const msg = `Hi ${form.clientName || "there"} 👋\n\nHere are your invoice details:\n\n📋 *${form.projectName || "Project"}*\n💰 Amount Due: *${currSymbol}${grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}*${gstEnabled ? ` _(incl. ${gstRate}% GST)_` : ""}\n📅 Due: ${form.dueDate || "15 days from receipt"}\n\nPlease let me know if you have any questions. Thank you!\n\n_Sent via InvoiceAI · invoiceai.in_`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
const SAMPLE_INV = [
  { id: "INV-001", client: "Acme Corp",       amount: "₹1,41,600", date: "2026-03-28", status: "paid" },
  { id: "INV-002", client: "Veritas Labs",     amount: "₹1,00,890", date: "2026-04-01", status: "pending" },
  { id: "INV-003", client: "NovaTech",         amount: "₹2,47,800", date: "2026-04-05", status: "draft" },
  { id: "INV-004", client: "BlueStar Media",   amount: "₹70,800",   date: "2026-03-15", status: "paid" },
];

function Dashboard() {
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

// ─── Invoice Preview ──────────────────────────────────────────────────────────
function InvPreview({ form, lines, subtotal, gstAmt, grandTotal, currSymbol, gstEnabled, gstRate, note }) {
  return (
    <div className="inv-preview">
      <div className="inv-hdr">
        <div>
          <div className="inv-logo">InvoiceAI</div>
          <div style={{ fontSize: 11, color: "#999", marginTop: 2 }}>{form.projectName || "Invoice"}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="inv-lbl">Billed To</div>
          <div className="inv-val" style={{ fontWeight: 600 }}>{form.clientName || "—"}</div>
          <div style={{ fontSize: 11, color: "#888" }}>{form.clientEmail}</div>
          {form.dueDate && <><div className="inv-lbl" style={{ marginTop: 8 }}>Due Date</div><div className="inv-val">{form.dueDate}</div></>}
        </div>
      </div>
      <table className="inv-tbl">
        <thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>
          {lines.filter(l => l.desc).map((l, i) => {
            const amt = (parseFloat(l.qty) || 0) * (parseFloat(l.rate) || 0);
            return (
              <tr key={i}>
                <td>{l.desc}</td><td>{l.qty}</td>
                <td>{currSymbol}{parseFloat(l.rate || 0).toLocaleString("en-IN")}</td>
                <td>{currSymbol}{amt.toLocaleString("en-IN")}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {gstEnabled && <>
        <div className="inv-gst-r"><span>Subtotal</span><span>{currSymbol}{subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span></div>
        <div className="inv-gst-r"><span>CGST ({gstRate / 2}%) + SGST ({gstRate / 2}%)</span><span>{currSymbol}{gstAmt.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span></div>
      </>}
      <div className="inv-total-r">
        <div>
          <div className="inv-total-lbl">TOTAL DUE</div>
          <div className="inv-total-val">{currSymbol}{grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</div>
        </div>
      </div>
      {note && <div style={{ marginTop: 18, fontSize: 11, color: "#555", lineHeight: 1.7, borderTop: "1px solid #eee", paddingTop: 14 }}>
        <strong style={{ color: "#333" }}>Note: </strong>{note.slice(0, 500)}{note.length > 500 ? "…" : ""}
      </div>}
      <div className="inv-foot">Generated by InvoiceAI · invoiceai.in · Thank you for your business</div>
    </div>
  );
}

// ─── Generator ────────────────────────────────────────────────────────────────
const GST_RATES = [0, 5, 12, 18, 28];
const CURRENCIES = ["₹ INR", "$ USD", "€ EUR", "£ GBP"];

function Generator({ notify }) {
  const [tab, setTab]               = useState("invoice");
  const [form, setForm]             = useState({ clientName: "", clientEmail: "", projectName: "", currency: "₹ INR", dueDate: "", notes: "" });
  const [lines, setLines]           = useState([{ desc: "", qty: 1, rate: "" }]);
  const [gstEnabled, setGstEnabled] = useState(true);
  const [gstRate, setGstRate]       = useState(18);
  const [aiPrompt, setAiPrompt]     = useState("");
  const [aiOutput, setAiOutput]     = useState("");
  const [loading, setLoading]       = useState(false);
  const [pdfBusy, setPdfBusy]       = useState(false);
  const [preview, setPreview]       = useState(false);
  const outRef = useRef(null);

  const sf = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const sl = (i, k, v) => setLines(ls => ls.map((l, idx) => idx === i ? { ...l, [k]: v } : l));

  const sym      = form.currency.split(" ")[0];
  const subtotal = lines.reduce((s, l) => s + (parseFloat(l.qty) || 0) * (parseFloat(l.rate) || 0), 0);
  const gstAmt   = gstEnabled ? subtotal * gstRate / 100 : 0;
  const grand    = subtotal + gstAmt;
  const fmt      = n => n.toLocaleString("en-IN", { minimumFractionDigits: 2 });

  const generate = async () => {
    setLoading(true); setAiOutput(""); setPreview(false);
    const prompt = tab === "invoice"
      ? `Write a professional, warm invoice payment request for: Client: ${form.clientName || "Client"}, Project: ${form.projectName || "Project"}, Subtotal: ${sym}${fmt(subtotal)}${gstEnabled ? `, GST ${gstRate}%: ${sym}${fmt(gstAmt)}` : ""}, Grand Total: ${sym}${fmt(grand)}, Due: ${form.dueDate || "15 days"}. Notes: ${form.notes || "none"}. Keep it concise and professional.`
      : `Write a compelling freelance project proposal for: Client: ${form.clientName || "Client"}, Project: ${form.projectName || "Project"}, Budget: ${sym}${fmt(grand)}${gstEnabled ? ` incl. ${gstRate}% GST` : ""}. Context: ${aiPrompt || "A freelance web/design project"}. Include: executive summary, scope of work, deliverables, timeline, pricing, and a clear call-to-action.`;
    try {
      const res  = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: CLAUDE_MODEL, max_tokens: 1000, messages: [{ role: "user", content: prompt }] })
      });
      const data = await res.json();
      const text = data.content?.find(b => b.type === "text")?.text || "Unable to generate. Please try again.";
      let i = 0;
      const iv = setInterval(() => {
        setAiOutput(text.slice(0, i)); i += 8;
        if (i >= text.length) { setAiOutput(text); clearInterval(iv); setLoading(false); }
        if (outRef.current) outRef.current.scrollTop = outRef.current.scrollHeight;
      }, 16);
    } catch { setAiOutput("Connection error. Please retry."); setLoading(false); }
  };

  const handlePDF = async () => {
    setPdfBusy(true);
    try {
      await exportPDF({ form, lines, subtotal, gstAmt, grandTotal: grand, currSymbol: sym, gstEnabled, gstRate, note: aiOutput });
      notify("PDF downloaded! ✓");
    } catch { notify("PDF failed — try again."); }
    setPdfBusy(false);
  };

  const pvProps = { form, lines, subtotal, gstAmt, grandTotal: grand, currSymbol: sym, gstEnabled, gstRate, note: aiOutput };

  return (
    <div className="content">
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {["invoice", "proposal"].map(t => (
          <button key={t} className={`btn ${tab === t ? "btn-primary" : "btn-ghost"}`}
            onClick={() => { setTab(t); setAiOutput(""); setPreview(false); }}>
            {t === "invoice" ? "⚡ Invoice" : "📄 Proposal"}
          </button>
        ))}
      </div>

      <div className="gen-layout">
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="gen-panel">
            <div className="gen-panel-title">🧾 Details</div>
            {[["Client Name", "clientName", "Acme Corp", "text"], ["Client Email", "clientEmail", "cfo@acme.com", "email"], ["Project Name", "projectName", "Brand Website Redesign", "text"]].map(([lbl, key, ph, type]) => (
              <div className="form-group" key={key}>
                <label>{lbl}</label>
                <input type={type} value={form[key]} onChange={e => sf(key, e.target.value)} placeholder={ph} />
              </div>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="form-group">
                <label>Currency</label>
                <select value={form.currency} onChange={e => sf("currency", e.target.value)}>
                  {CURRENCIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <input type="date" value={form.dueDate} onChange={e => sf("dueDate", e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea rows={2} value={form.notes} onChange={e => sf("notes", e.target.value)} placeholder="Payment via NEFT. GST applicable." />
            </div>
          </div>

          <div className="gen-panel">
            <div className="gen-panel-title">📦 Line Items</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 56px 86px 32px", gap: 8, marginBottom: 8 }}>
              {["Description", "Qty", "Rate", ""].map((h, i) => (
                <span key={i} style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>{h}</span>
              ))}
            </div>
            <div className="line-items">
              {lines.map((l, i) => (
                <div key={i} className="line-item">
                  <input value={l.desc} onChange={e => sl(i, "desc", e.target.value)} placeholder="Design / Dev work" />
                  <input type="number" value={l.qty} min={1} onChange={e => sl(i, "qty", e.target.value)} />
                  <input type="number" value={l.rate} onChange={e => sl(i, "rate", e.target.value)} placeholder="0" />
                  <button className="li-remove" onClick={() => setLines(ls => ls.filter((_, idx) => idx !== i))}>✕</button>
                </div>
              ))}
            </div>
            <button className="btn btn-ghost" style={{ width: "100%" }}
              onClick={() => setLines(ls => [...ls, { desc: "", qty: 1, rate: "" }])}>+ Add Line</button>

            {/* ── GST Box ── */}
            <div className="gst-box">
              <div className="toggle-row">
                <label className="toggle">
                  <input type="checkbox" checked={gstEnabled} onChange={e => setGstEnabled(e.target.checked)} />
                  <span className="toggle-slider" />
                </label>
                <span className="toggle-label">GST / Tax <span className="gst-tag">India</span></span>
                {gstEnabled && (
                  <select value={gstRate} onChange={e => setGstRate(Number(e.target.value))}
                    style={{ width: "auto", padding: "4px 10px", fontSize: 12 }}>
                    {GST_RATES.map(r => <option key={r} value={r}>{r}%</option>)}
                  </select>
                )}
              </div>
              <div className="gst-row"><span>Subtotal</span><span style={{ fontFamily: "DM Mono,monospace" }}>{sym}{fmt(subtotal)}</span></div>
              {gstEnabled && <>
                <div className="gst-row"><span>CGST ({gstRate / 2}%)</span><span style={{ fontFamily: "DM Mono,monospace" }}>{sym}{fmt(gstAmt / 2)}</span></div>
                <div className="gst-row"><span>SGST ({gstRate / 2}%)</span><span style={{ fontFamily: "DM Mono,monospace" }}>{sym}{fmt(gstAmt / 2)}</span></div>
              </>}
              <div className="gst-row grand"><span>Grand Total</span><span>{sym}{fmt(grand)}</span></div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div>
          <div className="gen-panel" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <div className="gen-panel-title">✨ AI {tab === "invoice" ? "Cover Note" : "Proposal"}</div>

            {tab === "proposal" && (
              <div className="form-group">
                <label>Additional context (optional)</label>
                <textarea rows={3} value={aiPrompt} onChange={e => setAiPrompt(e.target.value)}
                  placeholder="React SaaS app, 3 user roles, Stripe billing, 6-week timeline…" />
              </div>
            )}

            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={generate} disabled={loading}>
                {loading ? "Generating…" : `✨ Generate ${tab === "invoice" ? "Note" : "Proposal"}`}
              </button>
              {aiOutput && (
                <button className="btn btn-ghost" onClick={() => setPreview(p => !p)}>
                  {preview ? "✏️ Edit" : "👁 Preview"}
                </button>
              )}
            </div>

            {!preview
              ? <div className="ai-output" ref={outRef}>
                  {!aiOutput && !loading && <span className="ai-placeholder">Fill in the details and click Generate — Claude writes a professional {tab === "invoice" ? "payment request" : "proposal"} for you.</span>}
                  {aiOutput}{loading && <span className="cursor" />}
                </div>
              : <InvPreview {...pvProps} />
            }

            <div className="action-bar">
              <button className="btn btn-ghost" disabled={!aiOutput}
                onClick={() => { navigator.clipboard.writeText(aiOutput); notify("Copied!"); }}>
                📋 Copy
              </button>
              <button className="btn btn-wa" onClick={() => { shareWA({ form, grandTotal: grand, currSymbol: sym, gstEnabled, gstRate }); notify("Opening WhatsApp…"); }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </button>
              <button className="btn btn-primary" onClick={handlePDF} disabled={pdfBusy}>
                {pdfBusy ? "…" : "⬇ PDF"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Clients ──────────────────────────────────────────────────────────────────
function Clients() {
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

// ─── Settings ─────────────────────────────────────────────────────────────────
function Settings() {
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

// ─── Shell ────────────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", icon: "◈", label: "Dashboard" },
  { id: "generator", icon: "✦", label: "Generator" },
  { id: "clients",   icon: "◎", label: "Clients"   },
  { id: "settings",  icon: "⊙", label: "Settings"  },
];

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
            <div>₹2,499 / month</div>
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
      {notif && <div className="notif">✓ {notif}</div>}
    </>
  );
}
