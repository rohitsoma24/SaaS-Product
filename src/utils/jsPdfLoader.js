// ─── jsPDF loader ─────────────────────────────────────────────────────────────
export function loadJsPDF() {
  if (document.getElementById("jspdf-script")) return Promise.resolve();
  return new Promise((res) => {
    const s = document.createElement("script");
    s.id = "jspdf-script";
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    s.onload = res;
    document.head.appendChild(s);
  });
}
