import "./globals.css";

export const metadata = {
  title: "InvoiceAI - Professional Invoice Generator",
  description: "Create professional invoices with AI-powered cover notes",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
