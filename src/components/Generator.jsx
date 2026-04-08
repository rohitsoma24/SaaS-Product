import { useState, useRef } from "react";
import { CLAUDE_MODEL, GST_RATES, CURRENCIES } from "../constants";
import { exportPDF } from "../utils/pdfExport";
import { shareWA } from "../utils/waShare";
import { InvPreview } from "./InvPreview";

export function Generator({ notify }) {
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
