# InvoiceAI - Full-Stack Invoice Generator with AI

A professional full-stack invoice and proposal generator powered by Claude AI. Built with **Next.js** for a seamless server-side and client-side experience.

## 🎯 Features

- **AI-Powered Generation**: Generate professional invoice cover notes and proposals using Claude Sonnet
- **Full-Stack Architecture**: Next.js backend for secure API key management
- **PDF Export**: Convert invoices to PDF (client-side with jsPDF)
- **GST Support**: Built-in GST/Tax support with adjustable rates
- **WhatsApp Integration**: Share invoices directly via WhatsApp
- **Multi-Currency**: Support for INR, USD, EUR, GBP
- **Responsive Design**: Modern dark-themed UI with Tailwind CSS

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Anthropic API key ([get one here](https://console.anthropic.com))

### Installation

1. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Then edit `.env.local` and add your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-...your-key-here...
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
invoiceai/
├── app/                          # Next.js App Router
│   ├── api/
│   │   ├── generate/route.js     # Claude AI generation endpoint
│   │   └── pdf/route.js          # PDF generation placeholder
│   ├── layout.jsx                # Root layout
│   ├── page.jsx                  # Main page component
│   └── globals.css               # Global styles
├── lib/
│   └── constants.js              # Shared constants (client + server)
├── src/
│   ├── components/               # React components
│   ├── utils/                    # Utility functions
│   └── constants.js              # Re-exports lib/constants for client
├── public/                       # Static assets
├── next.config.js                # Next.js configuration
├── jsconfig.json                 # Path aliases (@/=root)
└── package.json
```

## 🔧 Architecture

### Backend

- **API Routes** (`app/api/*/`): Handle Claude API calls server-side
  - API keys are protected in environment variables (never exposed to client)
  - `/api/generate`: Accept prompt, return AI-generated text

### Frontend

- **React Components** (`src/components/`): UI pages (Dashboard, Generator, Clients, Settings)
- **Utils** (`src/utils/`): Helper functions for PDF export, WhatsApp sharing, etc.
- **Styles**: CSS-in-JS with global stylesheet

## 🔐 Security

- **API Key Protection**: Claude API key stored server-side in `.env.local`
- **No Client-Side Secrets**: Frontend never accesses sensitive credentials
- **Environment Variables**: Use `.env.local` (never commit to git)

## 📡 API Endpoints

### POST `/api/generate`

Generate AI content for invoices or proposals.

**Request**:
```json
{
  "prompt": "Write a professional invoice payment request for...",
  "type": "invoice" | "proposal"
}
```

**Response**:
```json
{
  "text": "Generated content here...",
  "type": "invoice" | "proposal"
}
```

## 📚 Component Guide

- **Dashboard**: Overview of invoices, stats, and recent activity
- **Generator**: Main form to create invoices/proposals with AI assistance
- **Clients**: Manage client information
- **Settings**: Configure account and business details
- **InvPreview**: Visual preview of generated invoices

## 🛠️ Troubleshooting

### Build fails with peer dependency warnings
```bash
npm install --legacy-peer-deps
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### "ANTHROPIC_API_KEY not configured"
- Make sure `.env.local` exists in the project root
- Verify `ANTHROPIC_API_KEY=sk-ant-...` is set with a valid key

## 📝 Development

### Add New Components
1. Create file in `src/components/ComponentName.jsx`
2. Use named exports: `export function ComponentName() {...}`
3. Import in `app/page.jsx`

### Add New API Routes
1. Create folder in `app/api/endpoint-name/`
2. Create `route.js` with export async function POST/GET
3. Access environment variables via `process.env.KEY`

### Migrate from Vite to Next.js
- Former `src/` files remain unchanged
- New routing via `app/` directory
- API routes handle backend logic
- CSS moved to `app/globals.css`

## 📦 Dependencies

**Core**:
- `next`: ^14.2.3 - React framework
- `react`: ^18.3.1 - UI library
- `react-dom`: ^18.3.1 - React DOM

**Utilities**:
- `jspdf`: ^2.5.1 - PDF generation

**Dev**:
- `eslint`: ^9.39.4 - Code linting
- `autoprefixer`, `postcss`, `tailwindcss`: CSS processing

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Add environment variables in Vercel dashboard:
- `ANTHROPIC_API_KEY`: Your Claude API key

### Other Platforms

Next.js is compatible with Node.js hosters (Heroku, Railway, etc.). Set environment variables in your platform's dashboard/console.

## 📄 License

MIT

## 🤝 Contributing

Pull requests welcome! For major changes, please open an issue first.

## ❓ Support

For issues, questions, or feature requests, please create an issue in the repository.

---

**Built with ❤️ using Next.js and Claude AI**
