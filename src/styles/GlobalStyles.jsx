// ─── Global Styles ────────────────────────────────────────────────────────────
export const GlobalStyles = () => (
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
