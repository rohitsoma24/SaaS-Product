# InvoiceAI - API Documentation

## Base URL

```
http://localhost:3000/api
```

## Endpoints

### POST /api/generate

Generate AI content for invoices or proposals using Claude.

#### Request

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Write a professional invoice payment request for client ABC with amount ₹5000",
    "type": "invoice"
  }'
```

#### Request Body

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `prompt` | string | ✓ | The prompt to send to Claude AI |
| `type` | string | ✓ | Either `"invoice"` or `"proposal"` |

#### Response (Success)

```json
{
  "text": "Dear ABC,\n\nWe hope you enjoyed our collaboration...",
  "type": "invoice"
}
```

#### Response (Error)

```json
{
  "error": "ANTHROPIC_API_KEY not configured"
}
```

#### Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success - AI generation completed |
| 500 | Server Error - Missing API key or Anthropic API failure |

#### Error Scenarios

**Missing Environment Variable**
```json
{
  "error": "ANTHROPIC_API_KEY not configured",
  "status": 500
}
```

**Anthropic API Error**
```json
{
  "error": "Invalid authentication",
  "status": 401
}
```

**Invalid Request**
```json
{
  "error": "Request body must be valid JSON",
  "status": 400
}
```

---

## Implementation Details

### How It Works

1. **Client Request**: Frontend (`src/components/Generator.jsx`) calls `/api/generate`
2. **Backend Processing**: `app/api/generate/route.js` intercepts the request
3. **Authentication**: Server adds `ANTHROPIC_API_KEY` from `.env.local`
4. **Claude Call**: Backend calls Anthropic API with authenticated request
5. **Response**: Generated text returned to client

### Security Flow

```
Client (Browser)
    ↓ POST /api/generate {prompt, type}
    ↓
Next.js Backend (Server)
    ↓ Adds ANTHROPIC_API_KEY from environment
    ↓ POST https://api.anthropic.com/v1/messages
    ↓
Anthropic API
    ↓ Returns generated text
    ↓
Next.js Backend
    ↓ {text, type}
    ↓
Client (Browser) - Never sees API key
```

### Code Example

**Frontend (Client-side)**

```jsx
// src/components/Generator.jsx
const generate = async () => {
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: "Write a professional invoice cover note...",
      type: "invoice"
    })
  });
  
  const data = await res.json();
  setAiOutput(data.text);
};
```

**Backend (Server-side)**

```javascript
// app/api/generate/route.js
import { CLAUDE_MODEL } from "@/lib/constants";

export async function POST(request) {
  const { prompt, type } = await request.json();
  
  // API key never leaves the server
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY, // Server-only!
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }]
    })
  });
  
  const data = await response.json();
  return new Response(JSON.stringify({
    text: data.content[0].text,
    type
  }));
}
```

---

## Testing

### Using curl

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, write an invoice", "type": "invoice"}'
```

### Using JavaScript

```javascript
const response = await fetch('/api/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: 'Generate a professional proposal',
    type: 'proposal'
  })
});

const data = await response.json();
console.log(data.text);
```

### Using Postman

1. Create new POST request
2. URL: `http://localhost:3000/api/generate`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
```json
{
  "prompt": "Write an invoice for John Doe, amount $1000",
  "type": "invoice"
}
```

---

## Rate Limiting

No built-in rate limiting in current implementation. For production:

```javascript
// Add rate limiting middleware
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

// Apply middleware to API routes
```

---

## Environment Variables

### Required

| Variable | Description | Example |
|----------|-------------|---------|
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude access | `sk-ant-v0-...` |

### Optional

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_CLAUDE_MODEL` | Claude model used (for reference) | `claude-sonnet-4-20250514` |

---

## API Versioning

Current version: **1.0.0**

No versioning in place yet. For future versions:
```
/api/v1/generate
/api/v2/generate
```

---

## Future Endpoints (Planned)

```
POST   /api/generate      # Generate AI content
POST   /api/invoices      # Create invoice
GET    /api/invoices      # List invoices
GET    /api/invoices/:id  # Get invoice
PUT    /api/invoices/:id  # Update invoice
DELETE /api/invoices/:id  # Delete invoice
POST   /api/pdf           # Generate PDF
GET    /api/clients       # List clients
POST   /api/clients       # Create client
```

---

## Support

For issues or questions about the API:
1. Check `.env.local` has valid `ANTHROPIC_API_KEY`
2. Verify Next.js dev server is running (`npm run dev`)
3. Check Anthropic API dashboard for rate limits/errors
4. Review error message in response JSON

---

**Last Updated**: April 2026
**API Version**: 1.0.0
