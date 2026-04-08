// ─── WhatsApp share ───────────────────────────────────────────────────────────
export function shareWA({ form, grandTotal, currSymbol, gstEnabled, gstRate }) {
  const msg = `Hi ${form.clientName || "there"} 👋\n\nHere are your invoice details:\n\n📋 *${form.projectName || "Project"}*\n💰 Amount Due: *${currSymbol}${grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}*${gstEnabled ? ` _(incl. ${gstRate}% GST)_` : ""}\n📅 Due: ${form.dueDate || "15 days from receipt"}\n\nPlease let me know if you have any questions. Thank you!\n\n_Sent via InvoiceAI · invoiceai.in_`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
}
